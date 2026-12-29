// スマホ幅で全ページの日本語の改行を点検する（npm run check:wrap）。
//
// 見るもの（どれも 0 件にする）
//   語の途中: 文節（src/components/PhraseWrap.tsx が入れた境目）の途中で行が折れている。例「差し|引いた」
//   早すぎる改行: 行の右に、次の行の最初の文節が入るだけの余白があるのに折れている（text-wrap: pretty や
//                 max-width の詰めすぎで、右に大きな余白ができる）。
//   横はみ出し: ページが画面の幅より広い（列が repeat(5, 1fr) のまま、表が広いなど。右に空白ができる）。
//   かっこの折れ: 「（」が行の終わりに残る、「）」「。」が行の頭に来る。
//
// 使い方: npm run build && npx next start -p 3100 を別に立ててから
//   node scripts/check-wrap.mjs [--base http://localhost:3100] [--width 390] [--only /commons] [--json out.json]
// ページは /sitemap.xml から読む。結果はページごとの件数と、例（「…差し|引いた…」）を出す。
import { chromium } from "playwright";
import { inspect } from "./wrap-inspect.mjs";
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const args = Object.fromEntries(process.argv.slice(2).reduce((acc, a, i, arr) => {
  if (a.startsWith("--")) acc.push([a.slice(2), arr[i + 1]?.startsWith("--") || arr[i + 1] === undefined ? "1" : arr[i + 1]]);
  return acc;
}, []));
const BASE = args.base ?? "http://localhost:3100";
const WIDTHS = (args.width ?? "390").split(",").map(Number);
const ONLY = args.only ? args.only.split(",") : null;
const CONC = Number(args.conc ?? 4);

// サイトマップに載っていない区画（まなび・ひのぽん）は、入口からリンクをたどって集める
const CRAWL = (args.crawl ?? "/manabi,/hinopon").split(",").filter(Boolean);
const LIMIT = Number(args.limit ?? 2000);

async function crawl(prefix) {
  const seen = new Set([prefix]);
  const queue = [prefix];
  while (queue.length && seen.size < LIMIT) {
    const path = queue.shift();
    const html = await (await fetch(BASE + path)).text().catch(() => "");
    for (const m of html.matchAll(/href="(\/[^"#?]*)/g)) {
      const href = m[1].replace(/\/$/, "") || "/";
      if (href.startsWith(prefix) && !seen.has(href) && !/\.(png|jpg|svg|pdf|json|xml|txt)$/.test(href)) { seen.add(href); queue.push(href); }
    }
  }
  return [...seen];
}

async function urls() {
  const xml = await (await fetch(`${BASE}/sitemap.xml`)).text();
  const list = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  for (const prefix of CRAWL) list.push(...(await crawl(prefix)));
  const uniq = [...new Set(list)];
  return ONLY ? uniq.filter((p) => ONLY.some((o) => (o.endsWith("$") ? p === o.slice(0, -1) : p.startsWith(o)))) : uniq;
}

const browser = await chromium.launch();
const list = await urls();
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
      // 出てくる動きを止めて、最後の形で見る
      await page.addStyleTag({ content: "*,*::before,*::after{animation:none!important;transition:none!important}[data-reveal],[data-enter]{opacity:1!important;transform:none!important}" });
      if (args.css) await page.addStyleTag({ content: args.css }); // 点検そのものを試すとき用
      await page.waitForTimeout(150);
      const issues = await page.evaluate(inspect);
      results.push({ path, width, issues });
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
// 既知の問題（scripts/check-wrap-allow.json）は数えるが、失敗にはしない
const ALLOW_FILE = new URL("./check-wrap-allow.json", import.meta.url);
const allow = existsSync(ALLOW_FILE) ? JSON.parse(readFileSync(ALLOW_FILE, "utf8")).items : [];
const allowed = (path, x) => allow.some((a) => a.path === path && a.kind === x.kind && a.text === x.text);
let known = 0;
let total = 0;
const byKind = {};
for (const r of results) {
  if (r.error) console.log(`! ${r.path} (${r.width}px) ${r.error}`);
  const fresh = r.issues.filter((x) => !allowed(r.path, x));
  known += r.issues.length - fresh.length;
  r.issues = fresh;
  if (!r.issues.length) continue;
  total += r.issues.length;
  console.log(`\n${r.path} (${r.width}px) ${r.issues.length}件`);
  for (const x of r.issues.slice(0, 6)) {
    console.log(`  ${x.kind}  ${x.text}  <${x.tag}>${x.kind === "横はみ出し" ? ` ${x.gap}px はみ出し` : x.need ? ` 余白${x.gap}px/次の文節${x.need}px` : x.gap ? ` 狭い分${x.gap}px` : ""}`);
  }
  for (const x of r.issues) byKind[x.kind] = (byKind[x.kind] ?? 0) + 1;
}
console.log(`\nページ ${results.length} / 改行の問題 ${total}件 ${JSON.stringify(byKind)}（既知 ${known}件は scripts/check-wrap-allow.json）`);
if (args.json) writeFileSync(args.json, JSON.stringify(results, null, 1));
process.exit(total > 0 ? 1 : 0);
