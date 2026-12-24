// ビルドのあと、検索に登録してほしいページが、登録できる形になっているかを点検する(2026-12 Search Console の指摘から)。
//  1. サイトマップの URL は、転送も 404 もなく開くページで、noindex ではない
//  2. 検索に出すページには canonical があり、サイトマップのページでは自分自身をさす
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const BASE = "https://hinohara.city";
const root = ".next/server/app";
const bad = [];

const pages = new Map(); // パス → { canonical, noindex }
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (name.endsWith(".html") && !name.startsWith("_")) {
      const html = readFileSync(p, "utf8");
      const path = "/" + relative(root, p).replace(/\.html$/, "").replace(/^index$/, "");
      pages.set(path, {
        canonical: /<link rel="canonical" href="([^"]*)"/.exec(html)?.[1],
        noindex: /<meta name="robots" content="[^"]*noindex/.test(html),
      });
    }
  }
}
walk(root);

const { redirects } = JSON.parse(readFileSync(".next/routes-manifest.json", "utf8"));
const moved = (path) => redirects.find((r) => !r.internal && new RegExp(r.regex).test(path));
const pathOf = (url) => url.replace(BASE, "") || "/";

const xml = join(root, "sitemap.xml.body");
if (!existsSync(xml)) bad.push("サイトマップ(sitemap.xml)が作られていません");
const listed = existsSync(xml) ? [...readFileSync(xml, "utf8").matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => pathOf(m[1])) : [];

for (const path of listed) {
  const page = pages.get(path);
  if (moved(path)) bad.push(`${path}: 転送される URL がサイトマップにあります(転送先をのせる)`);
  else if (!page) bad.push(`${path}: サイトマップにあるのに、ページがありません`);
  else if (page.noindex) bad.push(`${path}: noindex のページがサイトマップにあります`);
  else if (page.canonical && pathOf(page.canonical) !== path) bad.push(`${path}: canonical が別のページ(${page.canonical})をさしています`);
}
for (const [path, page] of pages) {
  if (!page.noindex && !page.canonical && !moved(path)) bad.push(`${path}: canonical がありません`);
}

if (bad.length) {
  console.error(`check:seo NG — ${bad.length} 件`);
  for (const b of bad.slice(0, 40)) console.error("  " + b);
  process.exit(1);
}
console.log(`check:seo OK — サイトマップの ${listed.length} ページは、すべて検索に登録できる形です`);
