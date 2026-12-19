// まなびの「1本道」を歩いて点検する(npm run check:flow)。
//
// 決まり(src/lib/manabi/design.ts の flow、/manabi/design#susumu、docs/manabi-hensan.md 4.6)
//   学びの流れを始めたら、おしまいまで 押して進むものは「つぎへ」1つだけ。ほかのページへの入口は おしまいに まとめる。
//
// 見る ページ(/manabi からリンクをたどって集め、中身で 種類を 決める。ページの種類の名前では 決めない)
//   流れ   : .mn-flow を持つページ(単元・ばめん・えいご など)。「つぎへ」だけで おしまいまで 歩き、
//            1画面ごとに「見えている つぎへ が 1つ」「流れの外に 押せる入口が 出ていない」を 数える。
//            Steps・Practice・Erabu があるのに .mn-flow が無い ページも ✗(1本道に のっていない)。
//   ひと回り: ページの中で始める 練習(ドリル・漢字の思い出す練習・50音の練習。.mx-run)。
//            はじめるボタンを押し、練習が出ている間に、練習の外に 押せる入口が 出ていないかを 見る。
//
// 「押せる入口」に 数えないもの: ヘッダー・フッター・ページの頭(パンくず)・おうちのかたへ(大人の欄)・
//   流れの中の「よりみち」(.bm-yorimichi と 単元側の .bm-back。わからないときに単元へ行って、もどってくる道)
//   よりみちは 行って もどれるかも 確かめる(単元に「〜に もどる」が出て、もとの コマに 着く)
//
// 使い方: npm run build && npx next start -p 3100 を別に立ててから
//   node scripts/check-flow.mjs [--base http://localhost:3100] [--only /manabi/bamen] [--conc 4] [--limit 2000]
import { chromium } from "playwright";

const args = Object.fromEntries(process.argv.slice(2).reduce((acc, a, i, arr) => {
  if (a.startsWith("--")) acc.push([a.slice(2), arr[i + 1]?.startsWith("--") || arr[i + 1] === undefined ? "1" : arr[i + 1]]);
  return acc;
}, []));
const BASE = args.base ?? "http://localhost:3100";
const ONLY = args.only ? args.only.split(",") : null;
const CONC = Number(args.conc ?? 4);
const LIMIT = Number(args.limit ?? 2000);
const MAX_SCREENS = 200;

async function crawl(prefix) {
  const seen = new Set([prefix]);
  const queue = [prefix];
  while (queue.length && seen.size < LIMIT) {
    const path = queue.shift();
    const html = await (await fetch(BASE + path)).text().catch(() => "");
    // ?k=2 は 単元の こま(koma.ts)。こまごとに べつの 1本道なので べつに 歩く
    for (const m of html.matchAll(/href="(\/[^"#?]*)(\?k=\d+)?/g)) {
      const href = (m[1].replace(/\/$/, "") || "/") + (m[2] ?? "");
      if (href.startsWith(prefix) && !seen.has(href) && !/\.(png|jpg|webp|svg|pdf|json|xml|txt)$/.test(href)) { seen.add(href); queue.push(href); }
    }
  }
  return [...seen].filter((p) => !ONLY || ONLY.some((o) => p.startsWith(o)));
}

/**
 * ページを ひらく。CI で ページが ふえると(こま ?k= で 約1200ページ)、まれに networkidle が 30秒で そろわず
 * 点検できなかった ことに なる(2026-12-17 PR 177 で 2回、毎回 べつの ページ)。そのときは load まで 待って、少し おいて つづける
 */
async function open(page, url) {
  try {
    await page.goto(url, { waitUntil: "networkidle", timeout: 30000 });
  } catch (e) {
    if (!String(e).includes("Timeout")) throw e;
    await page.goto(url, { waitUntil: "load", timeout: 60000 });
    await page.waitForTimeout(1500);
  }
}

// ---------- ページの中で 動かす ----------

/** いま 画面に 出ている ようすを 数える(page.evaluate で 動かす) */
function look() {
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
  const main = document.querySelector("main");
  const OUT = ".mx-hero, .mx-adult-zone, .mx-adult, .mx-footer, header, .bm-yorimichi, .bm-back, .mn-trail";
  const label = (el) => (el.getAttribute("aria-label") || el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 30);
  const exits = main
    ? [...main.querySelectorAll("a[href], button, [role=button], summary")]
        .filter((el) => vis(el) && !el.closest(OUT))
        .filter((el) => {
          // 練習の 間は、練習の 外の 押せるもの すべてが 入口
          if (document.querySelector(".mx-run")) return !el.closest(".mx-run");
          if (el.closest(".mn-pager")) return false;
          // 表示の 切りかえ(えいごの もじを だす など)は 入口では ない
          if (el.hasAttribute("aria-pressed")) return false;
          // 流れの 中の ボタンは その画面の 中の しかけ。ページを 出る リンクだけが 入口
          if (el.closest(".mn-flow")) return el.tagName === "A" && !(el.getAttribute("href") ?? "").startsWith("#");
          return true;
        })
        .map((el) => `${el.tagName.toLowerCase()}「${label(el)}」${el.tagName === "A" ? ` ${el.getAttribute("href")}` : ""}`)
    : [];
  const nexts = [...document.querySelectorAll(".mn-pager-next")].filter(vis);
  const end = !!document.querySelector(".mn-flow .mn-stage:not([hidden]) .mn-flow-pager.end, .mn-flow-pager.end") && nexts.length === 0;
  const stage = document.querySelector(".mn-flow .mn-stage:not([hidden])")?.id ?? "";
  const step = [...document.querySelectorAll(".mn-stage:not([hidden]) [aria-current=step] span")].map((e) => e.textContent).join(".");
  return { flow: !!document.querySelector(".mn-flow"), unflowed: !!document.querySelector(".mn-steps, .mn-practice-wrap, .mn-erabu") && !document.querySelector(".mn-flow"), nexts: nexts.length, exits, end, at: `${stage}${step ? `#${step}` : ""}` };
}

async function walkFlow(page, path, out) {
  let last = "";
  let same = 0;
  for (let n = 0; n < MAX_SCREENS; n++) {
    const s = await page.evaluate(look);
    const where = s.at || `画面${n + 1}`;
    if (s.end || (s.nexts === 0 && n > 0)) {
      if (!s.end) out.push(`${path} ${where}: おしまいに 着く前に「つぎへ」が なくなった`);
      return n;
    }
    if (s.nexts !== 1) out.push(`${path} ${where}: 見えている「つぎへ」が ${s.nexts}こ`);
    if (s.exits.length) out.push(`${path} ${where}: 流れの 途中に 入口 ${s.exits.length}こ(${s.exits.slice(0, 4).join(" / ")})`);
    const key = `${where}|${await page.evaluate(() => document.querySelector(".mn-flow")?.innerText.length ?? 0)}`;
    same = key === last ? same + 1 : 0;
    last = key;
    if (same > 3) {
      out.push(`${path} ${where}: 「つぎへ」を 押しても 進まない`);
      return n;
    }
    // ready の アニメを 待たずに 押す
    await page.evaluate(() => {
      const vis = (el) => !el.closest("[hidden]") && el.getBoundingClientRect().width > 0;
      [...document.querySelectorAll(".mn-pager-next")].find(vis)?.click();
    });
    await page.waitForTimeout(30);
  }
  out.push(`${path}: ${MAX_SCREENS}画面 歩いても おしまいに 着かない`);
  return MAX_SCREENS;
}

/** ページの中で 始める 練習(ドリル・漢字・50音)。はじめるボタンの 見つけ方 */
const STARTERS = [".dr-pick", ".kj-go", ".ym-card:not(.ym-start)"];

async function walkRuns(page, path, out) {
  let runs = 0;
  for (const sel of STARTERS) {
    const count = await page.locator(sel).count();
    for (let i = 0; i < count; i++) {
      await open(page, BASE + path);
      await page.waitForTimeout(300); // 押せるように なるまで(hydration)
      const btn = page.locator(sel).nth(i);
      if (!(await btn.isVisible().catch(() => false))) {
        await page.waitForTimeout(500);
        if (!(await btn.isVisible())) continue; // スマホ幅で 出ない はじめるボタン
      }
      await btn.evaluate((el) => el.click());
      await page.waitForSelector(".mx-run", { timeout: 3000 }).catch(() => {});
      const s = await page.evaluate(look);
      if (!(await page.locator(".mx-run").count())) {
        out.push(`${path}: ${sel} で 始めた 練習が .mx-run に なっていない`);
        continue;
      }
      runs++;
      if (s.exits.length) out.push(`${path} 練習${runs}: 練習の 外に 入口 ${s.exits.length}こ(${s.exits.slice(0, 4).join(" / ")})`);
    }
  }
  return runs;
}

/** よりみち: 単元へ 行って、「〜に もどる」で もとの コマへ もどれるか */
async function walkYorimichi(page, path, out) {
  const hrefs = await page.evaluate(() => [...document.querySelectorAll(".bm-yorimichi a[href]")].map((a) => a.getAttribute("href")));
  for (const href of [...new Set(hrefs)]) {
    await open(page, BASE + href);
    const back = await page.waitForSelector(".bm-back", { timeout: 3000 }).catch(() => null);
    if (!back) {
      out.push(`${path}: よりみち ${href} に「もどる」が 出ない`);
      continue;
    }
    const to = await back.getAttribute("href");
    if (!to?.startsWith(path)) out.push(`${path}: よりみち ${href} の「もどる」が ${to} を さしている`);
    await open(page, BASE + to);
    await page.waitForTimeout(200);
    const step = Number(/#step-(\d+)/.exec(to)?.[1] ?? 0);
    if (step) {
      const at = await page.evaluate(() => document.querySelector(".mn-stage:not([hidden]) .mn-steps-bar [aria-current=step] span")?.textContent);
      if (Number(at) !== step) out.push(`${path}: よりみちから もどると その${at ?? "?"} が ひらく(その${step} の はず)`);
    }
  }
  return hrefs.length;
}

// ---------- 走らせる ----------

const paths = await crawl("/manabi");
const browser = await chromium.launch();
const problems = [];
const stats = { flow: 0, runs: 0, screens: 0, yorimichi: 0 };
let k = 0;
async function worker() {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  while (k < paths.length) {
    const path = paths[k++];
    try {
      await open(page, BASE + path);
      await page.evaluate(() => localStorage.clear());
      const s = await page.evaluate(look);
      if (s.unflowed) problems.push(`${path}: ステップ・れんしゅう・えらぶ が あるのに 1本道(.mn-flow)に のっていない`);
      if (s.flow) {
        stats.flow++;
        stats.yorimichi += await walkYorimichi(page, path, problems);
        await open(page, BASE + path);
        const n = await walkFlow(page, path, problems);
        stats.screens += n;
        if (args.verbose) console.log(path, n);
      }
      const r = await walkRuns(page, path, problems);
      stats.runs += r;
      if (args.verbose && r) console.log(path, "練習", r);
    } catch (e) {
      problems.push(`${path}: 点検できなかった(${String(e).split("\n")[0]})`);
    }
  }
  await ctx.close();
}
await Promise.all(Array.from({ length: CONC }, worker));
await browser.close();

problems.splice(0, problems.length, ...new Set(problems));
console.log(`まなびの 1本道: ${paths.length}ページ / 流れ ${stats.flow}ページ・${stats.screens}画面 / よりみち ${stats.yorimichi}本 / 練習 ${stats.runs}回`);
if (problems.length) {
  console.log(`✗ ${problems.length}件`);
  for (const p of problems) console.log(`  ✗ ${p}`);
  process.exit(1);
}
console.log("✓ 0件");
