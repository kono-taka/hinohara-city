// 子どもの 目で 単元を 歩く(npm run kodomo)。docs/manabi-kodomo-review.md
//
// 単元・ばめんを スマホ幅(390px)で 開き、「つぎへ」だけで おしまいまで 進む。1画面ごとに
//   1) 機械の 目: 見れば 分かる 型を 数える
//      ✗ 写真・絵が 出ない(読みこめず「?」や 空白に なる)
//      ✗ 図の 中の 文字が かさなる・画面から はみ出す(じゅんかんの 円図の 文字かぶり、2026-12-15 たか)
//      △ 図の 文字が よこに スクロールしないと 見えない
//      △ スマホで 絵・図が 小さい(画面の はばの 半分 未満)
//      △ 図の 中の 字が 小さい(9px 未満)
//      △ 絵も 図も ない 文だけの 画面(読む 単元は 1画面に 1つ 図、manabi-ui-rules-3)
//   2) --shots DIR を つけると 画面の 写真を DIR/<course>-<unit>/NN.png に、文字を screens.json に 書き出す。
//      これを コードも 意図も 知らない 子ども役レビュー係(.claude/agents/kodomo-review.md)に 見せる。
//      たしかめの 問題が ある 画面は、わざと 1つ目の えらびを 押した あとも 撮る(まちがえた ときの ヒントを 見るため)。
//
// 使い方: npm run build && npx next start -p 3100 を 別に 立ててから
//   node scripts/kodomo.mjs [--base http://localhost:3100] [--only shakai6/kenpou,sansu1] [--shots /tmp/kodomo] [--conc 4] [--json out.json]
//   --only は「教科+学年」か「教科+学年/単元」。ばめんは bamen/<slug>。
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { createJiti } from "jiti";
import { inspect } from "./wrap-inspect.mjs";

const args = Object.fromEntries(process.argv.slice(2).reduce((acc, a, i, arr) => {
  if (a.startsWith("--")) acc.push([a.slice(2), arr[i + 1]?.startsWith("--") || arr[i + 1] === undefined ? "1" : arr[i + 1]]);
  return acc;
}, []));
const BASE = args.base ?? "http://localhost:3100";
const ONLY = args.only ? args.only.split(",") : null;
const SHOTS = args.shots && args.shots !== "1" ? args.shots : null;
const CONC = Number(args.conc ?? 4);
const MAX_SCREENS = 120;
const W = 390;

const ROOT = new URL("..", import.meta.url).pathname;
const jiti = createJiti(import.meta.url, { alias: { "@": join(ROOT, "src") } });
const { courses } = await jiti.import("../src/lib/manabi/courses.ts");
const { BAMEN } = await jiti.import("../src/lib/manabi/bamen.ts");
const { findMichiUnit, michiOf } = await jiti.import("../src/lib/manabi/michi.ts");

/** 3つの力(道すじ)の 単元: 学年は めやす、習った ことは 道すじの「前に やって おく 単元」を さかのぼった もの */
const michiBefore = (c, u) => {
  const m = michiOf(c.slug, u.slug);
  if (!m) return [];
  const seen = new Set();
  const walk = (code) => { for (const x of findMichiUnit(code)?.mae ?? []) if (!seen.has(x)) { seen.add(x); walk(x); } };
  walk(m.x.code);
  return [...seen].map((code) => findMichiUnit(code)).filter(Boolean).map((x) => `${x.code} ${plain(x.title)}(めやす${x.meyasu}年)`);
};

const plain = (x) => String(x).replace(/\{[^}]*\}/g, "");
const targets = [
  ...courses.flatMap((c) => c.units.map((u, i) => c.extra ? ({
    id: `${c.slug}/${u.slug}`, grade: u.meyasu ?? c.grade, title: `めやす${u.meyasu ?? c.grade}年 ${c.subject}「${plain(u.title)}」`, term: u.term,
    before: [`道すじで 前に やって おく 単元: ${michiBefore(c, u).join("、") || "なし"}`],
  }) : ({
    id: `${c.slug}/${u.slug}`, grade: c.grade, title: `${c.grade}年 ${c.subject}「${plain(u.title)}」`, term: u.term,
    // この 単元 までに 習った 単元(同じ 教科の 前の 学年と、この 学年の 前の 単元)。レビュー係が「知って いる こと」を 決める ために 使う
    before: [
      ...courses.filter((d) => d.key === c.key && d.grade < c.grade).map((d) => `${d.grade}年: ${d.units.map((v) => plain(v.title)).join("、")}`),
      ...(i ? [`${c.grade}年(この 単元の 前): ${c.units.slice(0, i).map((v) => plain(v.title)).join("、")}`] : []),
    ],
  }))),
  ...BAMEN.map((b) => ({ id: `bamen/${b.slug}`, grade: b.grade, title: `${b.grade}年 ばめん「${plain(b.title)}」`, term: b.term, before: [] })),
].filter((t) => !ONLY || ONLY.some((o) => t.id === o || t.id.startsWith(o.endsWith("/") ? o : o + "/")));

/** 画面の ようすを 見る(page.evaluate で 動かす) */
function look(vw) {
  const vis = (el) => {
    if (el.closest("[hidden]")) return false;
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) return false;
    for (let e = el; e && e !== document.body; e = e.parentElement) {
      const cs = getComputedStyle(e);
      if (cs.display === "none" || cs.visibility === "hidden" || cs.opacity === "0") return false;
    }
    return true;
  };
  // よこに スクロールする 入れものの 中(長い 数の線 など、わざと はみ出させて いる もの)
  const scrolls = (el) => {
    for (let e = el.parentElement; e && e !== document.body; e = e.parentElement) {
      const ox = getComputedStyle(e).overflowX;
      if ((ox === "auto" || ox === "scroll") && e.scrollWidth > e.clientWidth + 1) return true;
    }
    return false;
  };
  const stage = document.querySelector(".mn-flow .mn-stage:not([hidden])") ?? document.querySelector("main");
  const out = { error: [], warn: [] };
  const name = (el) => (el.getAttribute("aria-label") || el.getAttribute("alt") || el.closest("[aria-label]")?.getAttribute("aria-label") || el.className?.baseVal || el.className || el.tagName).toString().slice(0, 40);
  // アイコン・顔・ボタンの 中の 小さな 絵は 見ない
  const ICON = ".mx-talk-icon, .mx-logo, .hp-icon, button, .mn-choice, .mx-btn, .mn-say-who, .mn-steps-bar, [class*=icon], [class*=face]";

  // 1) 写真・絵が 出ない
  for (const img of stage.querySelectorAll("img")) {
    if (!vis(img)) continue;
    if (img.complete && img.naturalWidth === 0) out.error.push(`写真・絵が 出ない: ${img.getAttribute("src")?.slice(0, 60)}`);
  }
  // 2) 図の 中の 文字が かさなる / 字が 小さい
  for (const svg of stage.querySelectorAll("svg")) {
    if (!vis(svg) || svg.closest(ICON)) continue;
    const texts = [...svg.querySelectorAll("text")].filter((t) => vis(t) && t.textContent.trim() && getComputedStyle(t).fillOpacity !== "0" && t.getAttribute("fill") !== "transparent" && t.getAttribute("fill") !== "none").map((t) => ({ t, r: t.getBoundingClientRect() }));
    for (let i = 0; i < texts.length; i++) {
      const a = texts[i].r;
      if (a.width > 0 && (a.left < -1 || a.right > vw + 1))
        (scrolls(svg) ? out.warn : out.error).push(`${scrolls(svg) ? "図の 文字が よこに スクロールしないと 見えない" : "図の 文字が 画面から はみ出す"}: ${name(svg)}「${texts[i].t.textContent.trim().slice(0, 12)}」`);
      if (a.height > 0 && a.height < 9) { out.warn.push(`図の 字が 小さい(${a.height.toFixed(1)}px): ${name(svg)}「${texts[i].t.textContent.trim().slice(0, 12)}」`); }
      for (let j = i + 1; j < texts.length; j++) {
        const b = texts[j].r;
        const ix = Math.min(a.right, b.right) - Math.max(a.left, b.left);
        const iy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
        if (ix <= 0 || iy <= 0) continue;
        const small = Math.min(a.width * a.height, b.width * b.height);
        // ふりがな(上に のる 小さい 字)と 親の 字は ふつうに 近いので、3割 以上 かさなる ものだけ
        if (small > 0 && (ix * iy) / small > 0.3 && !texts[i].t.contains(texts[j].t) && !texts[j].t.contains(texts[i].t))
          out.error.push(`図の 文字が かさなる: ${name(svg)}「${texts[i].t.textContent.trim().slice(0, 10)}」と「${texts[j].t.textContent.trim().slice(0, 10)}」`);
      }
    }
  }
  // 3) 絵・図が 小さい / 4) 図の ない 画面
  let figs = 0;
  for (const el of stage.querySelectorAll("img, svg")) {
    if (!vis(el) || el.closest(ICON) || el.closest("svg svg") || (el.tagName === "svg" && el.parentElement?.closest("svg"))) continue;
    const r = el.getBoundingClientRect();
    const big = el.tagName === "IMG" ? el.naturalWidth >= 400 : (el.viewBox?.baseVal?.width ?? 0) >= 240;
    if (r.width >= 150) figs++;
    if (big && r.width < vw * 0.5 && r.width >= 40) out.warn.push(`スマホで 絵・図が 小さい(${Math.round(r.width)}px): ${name(el)}`);
  }
  // 図(HTML で 組んだ 図 .dg・表 も)・写真
  for (const el of stage.querySelectorAll(".dg, .mn-photo, canvas, figure, table")) if (vis(el) && el.getBoundingClientRect().width >= 150) figs++;
  // 見えて いる 文の 字数(ふりがな・大人の 欄・ボタンは 数えない)
  const len = (els) => els.filter(vis).reduce((n, e) => n + (e.innerText || "").replace(/\s+/g, "").length, 0);
  const sel = (q) => [...stage.querySelectorAll(q)];
  const words = len([stage]) - len(sel("rt")) - len(sel(".mx-adult, .mx-adult-zone, .mn-pager, .mn-steps-bar, button"));
  if (!figs && words > 150) out.warn.push(`絵も 図も ない 文だけの 画面(${words}字)`);
  // ふりがなの 書き方「漢字{よみ}」が 文字の まま 出て いる(図の 中・ふりがなを 通さない 所。2026-12-15 レビュー係)
  const raw = (stage.innerText || "").match(/[^\s{}]{1,6}\{[ぁ-んァ-ヶー]+\}/);
  if (raw) out.error.push(`ふりがなの 書き方が そのまま 出て いる: 「${raw[0]}」`);

  // 5) おす ものが 小さい(44px)・字が 小さい(子どもの 文 14px)。文の 中の リンク・ふりがな・大人の 欄は 見ない
  const ADULT = ".mx-adult, .mx-adult-zone, .mx-kome, rt, svg";
  const flow = stage.closest(".mn-flow") ?? stage;
  // 上の 進みぐあい(.mn-steps-bar など)は 見る ための 印を かねるので、押せない(disabled)ものは 見ない
  for (const el of flow.querySelectorAll("button:not(:disabled), a[href], [role=button], input, summary")) {
    if (!vis(el) || el.closest(ADULT) || el.closest(".mn-stage[hidden]")) continue;
    const r = el.getBoundingClientRect();
    // 2px より 小さい ものは 読み上げ用に かくして ある ボタン(.sg-sr など)。目で 見て 押す ものでは ない
    if (getComputedStyle(el).display === "inline" || r.width < 2 || r.height < 2) continue;
    if (r.width < 43.5 || r.height < 43.5) out.warn.push(`おす ものが 小さい(${Math.round(r.width)}×${Math.round(r.height)}px): .${(el.closest("[class]")?.getAttribute("class") ?? el.tagName).split(" ")[0]}「${(el.innerText || name(el)).trim().slice(0, 14)}」`);
  }
  const small = new Map();
  const tw = document.createTreeWalker(stage, NodeFilter.SHOW_TEXT);
  for (let t = tw.nextNode(); t; t = tw.nextNode()) {
    const p = t.parentElement;
    if (!t.nodeValue.trim() || !p || p.closest(ADULT) || !vis(p)) continue;
    const fs = parseFloat(getComputedStyle(p).fontSize);
    if (fs > 0 && fs < 13.5) small.set(`${fs.toFixed(1)}px .${(p.closest("[class]")?.getAttribute("class") ?? p.tagName).split(" ")[0]}`, t.nodeValue.trim().slice(0, 14));
  }
  for (const [k, v] of small) out.warn.push(`字が 小さい(${k}): 「${v}」`);
  // 6) つぎへの 場所(画面の 下からの 長さ・はば)。画面ごとに 動かない ことを あとで くらべる
  const nb = [...document.querySelectorAll(".mn-pager-next")].find(vis)?.getBoundingClientRect();
  const pager = nb ? { left: Math.round(nb.left), width: Math.round(nb.width), bottom: Math.round(innerHeight - nb.bottom), height: Math.round(nb.height) } : null;

  const at = stage.id || "";
  const step = [...document.querySelectorAll(".mn-stage:not([hidden]) [aria-current=step] span")].map((e) => e.textContent).join(".");
  const nexts = [...document.querySelectorAll(".mn-pager-next")].filter(vis);
  const end = !!document.querySelector(".mn-flow-pager.end") && nexts.length === 0;
  return { ...out, pager, at: `${at}${step ? `#${step}` : ""}`, end, nexts: nexts.length, hasChoice: [...stage.querySelectorAll(".mn-choice:not([disabled])")].some(vis), text: (stage.innerText || "").replace(/\n{3,}/g, "\n\n").trim() };
}

async function settle(page) {
  await page.evaluate(async () => {
    document.querySelectorAll("img[loading=lazy]").forEach((i) => (i.loading = "eager"));
    document.querySelectorAll(".mx-reveal").forEach((e) => e.classList.add("in"));
    await Promise.all([...document.images].filter((i) => !i.complete).map((i) => new Promise((r) => { i.onload = i.onerror = r; setTimeout(r, 3000); })));
  });
  await page.waitForTimeout(150);
}

async function shoot(page, dir, name) {
  // 上に はりつく ヘッダーが 写真に かぶらない ように、撮る 間だけ ふつうの 位置に する
  await page.evaluate(() => {
    const st = document.createElement("style");
    st.id = "kodomo-shot";
    st.textContent = ".mx-header, .mn-steps-bar { position: static !important; }";
    document.head.append(st);
  });
  const box = await page.evaluate(() => {
    const el = document.querySelector(".mn-flow .mn-stage:not([hidden])") ?? document.querySelector("main");
    const r = el.getBoundingClientRect();
    return { y: r.top + window.scrollY, h: r.height };
  });
  // 長い 画面は 1200px ずつ 切る(縮めると 字が 読めなく なる)
  const files = [];
  for (let y = 0, k = 0; y < box.h; y += 1200, k++) {
    const f = `${name}${box.h > 1200 ? `-${k + 1}` : ""}.png`;
    await page.screenshot({ path: join(dir, f), fullPage: true, clip: { x: 0, y: box.y + y, width: W, height: Math.min(1200, box.h - y) } });
    files.push(f);
  }
  await page.evaluate(() => document.getElementById("kodomo-shot")?.remove());
  return files;
}

async function walk(page, t, report) {
  const dir = SHOTS ? join(SHOTS, t.id.replace("/", "-")) : null;
  if (dir) mkdirSync(dir, { recursive: true });
  await page.goto(`${BASE}/manabi/${t.id}`, { waitUntil: "networkidle" });
  await page.evaluate(() => localStorage.clear());
  await page.reload({ waitUntil: "networkidle" });
  await settle(page);
  const screens = [];
  // はじめの 画面(題・はじめの 絵)
  if (dir) screens.push({ n: 0, at: "はじめ", files: await page.screenshot({ path: join(dir, "00.png"), clip: { x: 0, y: 0, width: W, height: 844 } }).then(() => ["00.png"]) });
  let last = "";
  let pager = null;
  for (let n = 1; n <= MAX_SCREENS; n++) {
    await settle(page);
    const s = await page.evaluate(look, W);
    for (const e of s.error) report.push({ level: "error", id: t.id, at: s.at || `画面${n}`, msg: e });
    for (const w of s.warn) report.push({ level: "warn", id: t.id, at: s.at || `画面${n}`, msg: w });
    // 改行(check:wrap と 同じ 見方)。check:wrap は 最初の 画面だけなので、進んだ あとの 画面は ここで 見る
    if (n > 1) for (const x of await page.evaluate(inspect)) report.push({ level: "warn", id: t.id, at: s.at || `画面${n}`, msg: `改行が おかしい(${x.kind}): ${x.text}` });
    if (s.pager && pager && Object.keys(pager).some((k) => Math.abs(pager[k] - s.pager[k]) > 2))
      report.push({ level: "warn", id: t.id, at: s.at || `画面${n}`, msg: `つぎへの 場所が 前の 画面と ちがう: ${JSON.stringify(pager)} → ${JSON.stringify(s.pager)}` });
    pager = s.pager ?? pager;
    const key = `${s.at}|${s.text.length}`;
    if (key === last) break;
    last = key;
    if (dir) {
      const nn = String(n).padStart(2, "0");
      const entry = { n, at: s.at, text: s.text, files: await shoot(page, dir, nn) };
      if (s.hasChoice) {
        // わざと 1つ目を 押して、まちがえた ときの 出方(ヒント)も 見せる
        await page.evaluate(() => [...document.querySelectorAll(".mn-flow .mn-stage:not([hidden]) .mn-choice:not([disabled])")].find((e) => !e.closest("[hidden]") && e.getBoundingClientRect().width > 0)?.click());
        await page.waitForTimeout(250);
        entry.after = await shoot(page, dir, `${nn}b`);
        entry.afterText = await page.evaluate(() => (document.querySelector(".mn-flow .mn-stage:not([hidden])")?.innerText || "").trim());
      }
      screens.push(entry);
    }
    if (s.end || s.nexts === 0) break;
    await page.evaluate(() => {
      const vis = (el) => !el.closest("[hidden]") && el.getBoundingClientRect().width > 0;
      [...document.querySelectorAll(".mn-pager-next")].find(vis)?.click();
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(60);
  }
  if (dir) writeFileSync(join(dir, "screens.json"), JSON.stringify({ id: t.id, grade: t.grade, term: t.term, title: t.title, before: t.before, url: `/manabi/${t.id}`, screens }, null, 1));
  return screens.length;
}

const browser = await chromium.launch();
const report = [];
let k = 0;
async function worker() {
  const ctx = await browser.newContext({ viewport: { width: W, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  while (k < targets.length) {
    const t = targets[k++];
    try {
      const n = await walk(page, t, report);
      if (args.verbose) console.log(t.id, n);
    } catch (e) {
      report.push({ level: "error", id: t.id, at: "", msg: `歩けなかった(${String(e).split("\n")[0]})` });
    }
  }
  await ctx.close();
}
await Promise.all(Array.from({ length: CONC }, worker));
await browser.close();

if (SHOTS) {
  mkdirSync(SHOTS, { recursive: true });
  writeFileSync(join(SHOTS, "kikai.json"), JSON.stringify(report, null, 1));
}
// 同じ 単元の 同じ ことは 1回だけ(ステップの 中で 画面が すすむ たびに 同じ 上の 印を 数えない)
const once = new Set();
for (let i = report.length - 1; i >= 0; i--) {
  const key = `${report[i].id}|${report[i].msg}`;
  if (once.has(key)) report.splice(i, 1);
  once.add(key);
}
if (args.json) writeFileSync(args.json, JSON.stringify(report, null, 1));
const groups = new Map();
for (const r of report) {
  const name = r.msg.replace(/[(:].*$/, "").trim();
  const g = `${r.level}\t${name}`;
  if (!groups.has(g)) groups.set(g, []);
  groups.get(g).push(r);
}
console.log(`子どもの目(機械): ${targets.length}ページ`);
let errors = 0;
for (const [g, xs] of groups) {
  const [level, name] = g.split("\t");
  if (level === "error") errors += xs.length;
  console.log(`${level === "error" ? "✗" : "△"} ${name}: ${xs.length}件`);
  for (const x of xs.slice(0, level === "error" || args.verbose ? 60 : 8)) console.log(`    ${x.id} ${x.at}  ${x.msg}`);
}
process.exit(errors ? 1 : 0);
