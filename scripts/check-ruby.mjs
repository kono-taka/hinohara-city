// まなび(/manabi)の ふりがなの 置き場を 点検する(npm run check:ruby)。
//
// ふりがな(ruby.mx-rb の ::before)は 漢字の 上に うかせて 出し、行の 高さを ふやさない(src/app/manabi/note.css、DS #furigana)。
// そのかわり、上に 読みの 入る すきまが ない 所では 読みが ほかの 物に かぶる。それを 見つける。
//   文字に かぶる: 前の 行の 字・となりの 読みと 重なる
//   絵に かぶる:   写真・アイコン(img / svg)と 重なる
//   わくから 出る: ボタン・カードなど ふちや 地の色の ある 箱の 上の 辺より 上に 出る
//   切れる:       overflow で かくれる
// かくした 読み(習った 漢字。タップで 出る)も 出た ときの 位置で 見る。
//
// 使い方: npm run build && npx next start -p 3100 を別に立ててから
//   node scripts/check-ruby.mjs [--base http://localhost:3100] [--width 390] [--only /manabi/nen] (末尾 $ で その ページだけ: --only "/manabi$") [--json out.json]
import { chromium } from "playwright";
import { writeFileSync } from "node:fs";

const args = Object.fromEntries(process.argv.slice(2).reduce((acc, a, i, arr) => {
  if (a.startsWith("--")) acc.push([a.slice(2), arr[i + 1]?.startsWith("--") || arr[i + 1] === undefined ? "1" : arr[i + 1]]);
  return acc;
}, []));
const BASE = args.base ?? "http://localhost:3100";
const WIDTHS = (args.width ?? "390").split(",").map(Number);
const ONLY = args.only ? args.only.split(",") : null;
const CONC = Number(args.conc ?? 4);
const LIMIT = Number(args.limit ?? 2000);

async function crawl(prefix) {
  const seen = new Set([prefix]);
  const queue = [prefix];
  while (queue.length && seen.size < LIMIT) {
    const path = queue.shift();
    const html = await (await fetch(BASE + path)).text().catch(() => "");
    for (const m of html.matchAll(/href="(\/[^"#?]*)/g)) {
      const href = m[1].replace(/\/$/, "") || "/";
      if (href.startsWith(prefix) && !seen.has(href) && !/\.(png|jpg|webp|svg|pdf|json|xml|txt)$/.test(href)) { seen.add(href); queue.push(href); }
    }
  }
  return [...seen];
}

function inspect() {
  const T = 1; // これより 小さい 重なりは 見ない(px)
  const hit = (a, b) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > T && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > T;
  const shown = (el) => { const r = el.getBoundingClientRect(); if (!r.width || !r.height) return false; for (let e = el; e; e = e.parentElement) { const s = getComputedStyle(e); if (s.display === "none" || s.opacity === "0") return false; } return true; };
  const srOnly = (el) => { for (let e = el; e; e = e.parentElement) { const s = getComputedStyle(e); if (s.clip !== "auto" || s.clipPath !== "none") return true; const r = e.getBoundingClientRect(); if (s.overflow === "hidden" && r.width <= 1 && r.height <= 1) return true; } return false; };
  // 読みは ruby.mx-rb の ::before(note.css DS #furigana)。見せない 読みも、出た ときの 位置で 見る
  const rts = [...document.querySelectorAll(".mx ruby.mx-rb")].filter((rb) => getComputedStyle(rb, "::before").display !== "none" && shown(rb) && !srOnly(rb));
  if (!rts.length) return [];
  // ページの 字の 箱(1行ずつ)。読み そのものと、まだ 閉じた details の 中は のぞく
  const glyphs = [];
  const range = document.createRange();
  const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = tw.nextNode(); n; n = tw.nextNode()) {
    if (!(n.nodeValue ?? "").trim()) continue;
    const p = n.parentElement;
    if (!p || p.closest("rt,script,style,noscript,[aria-hidden='true'],.mx-sr,.sr-only") || p.closest("details:not([open]) > :not(summary)")) continue;
    if (srOnly(p)) continue; // 読み上げ だけの 字(clip で かくした 物)は 画面に 出ない
    const ps = getComputedStyle(p);
    if (ps.visibility === "hidden" || ps.opacity === "0") continue;
    range.selectNodeContents(n);
    // 字の 箱は フォントの 上下の よゆうを のぞいた 1em(行の 高さや フォントの ascent では 見ない)
    const fs = parseFloat(ps.fontSize) || 16;
    for (const r of range.getClientRects()) if (r.width > 0 && r.height > 0) { const c = (r.top + r.bottom) / 2; glyphs.push({ r: { left: r.left, right: r.right, top: c - fs * 0.5, bottom: c + fs * 0.5 }, ruby: p.closest("ruby"), node: n }); }
  }
  // 絵は、overflow で 切られて 見えて いる ぶんだけ(カードの 写真は 箱より 大きく 置いて 切る ことが ある)
  const seen = (e) => {
    const b = e.getBoundingClientRect();
    let r = { left: b.left, top: b.top, right: b.right, bottom: b.bottom };
    for (let a = e.parentElement; a && a !== document.body; a = a.parentElement) {
      const s = getComputedStyle(a);
      if (/hidden|clip|auto|scroll/.test(s.overflowY + s.overflowX)) { const c = a.getBoundingClientRect(); r = { left: Math.max(r.left, c.left), top: Math.max(r.top, c.top), right: Math.min(r.right, c.right), bottom: Math.min(r.bottom, c.bottom) }; }
    }
    return r;
  };
  const pics = [...document.querySelectorAll(".mx img, .mx svg, .mx picture, .mx canvas, .mx video")].filter((e) => !e.closest("svg svg") && shown(e)).map((e) => ({ e, r: seen(e) }));
  const boxed = (el) => {
    const s = getComputedStyle(el);
    const bg = s.backgroundColor !== "rgba(0, 0, 0, 0)" && s.backgroundColor !== "transparent";
    return parseFloat(s.borderTopWidth) > 0 || bg || s.backgroundImage !== "none" || s.boxShadow !== "none";
  };
  const label = (rb) => [...rb.childNodes].filter((c) => c.nodeType === 3).map((c) => c.nodeValue).join("") + "{" + rb.dataset.r + "}";
  const ctx = (rb) => (rb.closest("p,li,h1,h2,h3,h4,button,a,label,dd,dt,figcaption,td,th,div")?.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 24);
  const where = (el) => { const c = el.closest("[class]"); return c ? `${c.tagName.toLowerCase()}.${String(c.className).split(" ")[0]}` : el.tagName.toLowerCase(); };
  // 固定の バー(position: fixed / sticky)と その下を 流れる 物は かさなって あたりまえなので、同じ 層どうしだけ くらべる
  const layerOf = (el) => { for (let e = el; e && e !== document.body; e = e.parentElement) { const p = getComputedStyle(e).position; if (p === "fixed" || p === "sticky") return e; } return null; };
  for (const g of glyphs) g.layer = layerOf(g.node.parentElement);
  for (const x of pics) x.layer = layerOf(x.e);
  // 読みが まるごと 入って いる、背景を ぬった いちばん 近い 親(なければ null)
  const ownFace = (rb, r) => {
    for (let e = rb.parentElement; e && e !== document.body; e = e.parentElement) {
      const bg = getComputedStyle(e).backgroundColor;
      if (bg === "rgba(0, 0, 0, 0)" || bg === "transparent") continue;
      const b = e.getBoundingClientRect();
      return r.left >= b.left && r.right <= b.right && r.top >= b.top && r.bottom <= b.bottom ? e : null;
    }
    return null;
  };
  const issues = [];
  // 読みも 字の 形の ぶん(かなの 上下の よゆう 0.1em を のぞく)
  // ::before の 箱は ruby の 箱と、left / bottom / 幅 / 高さ(px に なった 値)から 出す
  const inked = (rb) => {
    const b = rb.getBoundingClientRect(); const c = getComputedStyle(rb, "::before");
    const w = parseFloat(c.width), h = parseFloat(c.height), f = parseFloat(c.fontSize) || 8;
    const cx = b.left + parseFloat(c.left), bottom = b.bottom - parseFloat(c.bottom);
    return { left: cx - w / 2, right: cx + w / 2, top: bottom - h + f * 0.1, bottom: bottom - f * 0.1 };
  };
  const rtRects = rts.map((rt) => ({ rt, r: inked(rt), layer: layerOf(rt) }));
  for (const { rt, r, layer } of rtRects) {
    const ruby = rt;
    const out = (kind, extra = "") => issues.push({ kind, word: label(rt), ctx: ctx(rt), at: where(ruby), extra });
    // 文字に かぶる
    const g = glyphs.find((x) => x.ruby !== ruby && x.layer === layer && hit(x.r, r));
    if (g) { out("文字に かぶる", g.node.nodeValue.trim().slice(0, 8)); continue; }
    const o = rtRects.find((x) => x.rt !== rt && x.layer === layer && hit(x.r, r));
    if (o) { out("読みが かさなる", label(o.rt)); continue; }
    // 絵の 上に かさねた 部品(地図の 上の ボタンなど)は、自分の 面(ぬった 背景)の 中に 読みが おさまって いれば 絵に かぶらない
    const face = ownFace(ruby, r);
    const pic = pics.find((x) => !x.e.contains(ruby) && x.layer === layer && hit(x.r, r) && !(face && !face.contains(x.e)));
    if (pic) { out("絵に かぶる", pic.e.tagName.toLowerCase()); continue; }
    // わくから 出る・切れる
    let done = false;
    for (let e = ruby.parentElement; e && e !== document.body && !done; e = e.parentElement) {
      const s = getComputedStyle(e);
      const br = e.getBoundingClientRect();
      const inner = br.top + parseFloat(s.borderTopWidth);
      if (/hidden|clip|auto|scroll/.test(s.overflowY) || /hidden|clip/.test(s.overflowX)) {
        if (r.top < inner - T || r.left < br.left - T || r.right > br.right + T) { out("切れる", where(e)); done = true; break; }
      }
      if (boxed(e) && r.top < inner - T) { out("わくから 出る", where(e)); done = true; }
      if (/^(BUTTON|A|LABEL|SECTION|ARTICLE|MAIN)$/.test(e.tagName)) break;
    }
  }
  return issues;
}

const browser = await chromium.launch();
const list = (await crawl("/manabi")).filter((p) => !ONLY || ONLY.some((o) => (o.endsWith("$") ? p === o.slice(0, -1) : p.startsWith(o))));
const results = [];
let next = 0;
async function worker() {
  while (next < list.length * WIDTHS.length) {
    const k = next++;
    const path = list[k % list.length];
    const width = WIDTHS[Math.floor(k / list.length)];
    const ctx = await browser.newContext({ viewport: { width, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, reducedMotion: "reduce" });
    const page = await ctx.newPage();
    try {
      await page.goto(BASE + path, { waitUntil: "load", timeout: 45_000 });
      await page.waitForFunction(() => document.documentElement.dataset.phrase === "done", null, { timeout: 15_000 }).catch(() => {});
      await page.addStyleTag({ content: "*,*::before,*::after{animation:none!important;transition:none!important}[data-reveal],[data-enter]{opacity:1!important;transform:none!important}" });
      if (args.css) await page.addStyleTag({ content: args.css });
      await page.waitForTimeout(150);
      results.push({ path, width, issues: await page.evaluate(inspect) });
    } catch (e) {
      results.push({ path, width, issues: [], error: String(e).slice(0, 200) });
    } finally {
      await ctx.close();
    }
  }
}
await Promise.all(Array.from({ length: CONC }, worker));
await browser.close();

results.sort((a, b) => a.path.localeCompare(b.path));
let total = 0;
const byKind = {};
const byAt = {};
for (const r of results) {
  if (r.error) console.log(`! ${r.path} (${r.width}px) ${r.error}`);
  if (!r.issues.length) continue;
  total += r.issues.length;
  console.log(`\n${r.path} (${r.width}px) ${r.issues.length}件`);
  for (const x of r.issues.slice(0, args.all ? 999 : 5)) console.log(`  ${x.kind}  ${x.word}  <${x.at}> ${x.extra}  「${x.ctx}」`);
  for (const x of r.issues) { byKind[x.kind] = (byKind[x.kind] ?? 0) + 1; byAt[x.at] = (byAt[x.at] ?? 0) + 1; }
}
console.log(`\nページ ${results.length} / ふりがなの 置き場の 問題 ${total}件 ${JSON.stringify(byKind)}`);
if (args.byat) console.log(Object.entries(byAt).sort((a, b) => b[1] - a[1]).slice(0, 40).map(([k, v]) => `  ${v}\t${k}`).join("\n"));
if (args.json) writeFileSync(args.json, JSON.stringify(results, null, 1));
process.exit(total > 0 ? 1 : 0);
