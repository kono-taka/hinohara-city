// まなびのはらっぱの サイトマップと 重なりの 段の 点検(設計書 https://claude.ai/artifact/SvTgwTAfeQv3SfP8oRmA31 の 4・6.2)。
// 12/19 たか「どうせんが ばらばら」「デザインが 崩れて 被ってる」を くり返さない ための 機械の 点検。
//
// 使い方: npm run build && npx next start -p 3100 を 別に 立ててから
//   node scripts/check-sitemap.mjs [--base http://localhost:3100]
//   (--css だけなら サーバーは いらない: node scripts/check-sitemap.mjs --css)
//
// 見る こと:
//  1. 1つ上(ヘッダーの × と ←)の 行き先が 200 で 開く(転送される 中継の ページに 戻さない)
//  2. 単元・ばめん・たしかめ の 1つ上は みち(/manabi/michi/…)。おかね・じょうほうの 単元は その ページ
//  3. 単元の おわりの「もどる」(mn-end-next / 「みちに もどる」)が 1つ上と 同じ
//  4. どの ページの リンクも、転送される URL を さして いない
//  5. 1画面(1ページ)に 同じ 写真を 2回 出さない(トップ・学年の ページ・みちの 一覧)
//  6. CSS の z-index は 段の トークン(--mx-z-*)か、9 以下の 数(部品の 中だけ)。はりつく・かぶせる ものは トークンだけ
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const args = Object.fromEntries(process.argv.slice(2).reduce((acc, a, i, arr) => {
  if (a.startsWith("--")) acc.push([a.slice(2), arr[i + 1]?.startsWith("--") || arr[i + 1] === undefined ? "1" : arr[i + 1]]);
  return acc;
}, []));
const BASE = args.base ?? "http://localhost:3100";
const errors = [];
const err = (msg) => errors.push(msg);

// ---- 6. CSS の 段 ----
function cssFiles(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? cssFiles(p) : f.endsWith(".css") ? [p] : [];
  });
}
for (const f of [...cssFiles("src/app/manabi"), ...cssFiles("src/components/manabi")]) {
  // コメントは 空白に(行の 番号は そのまま)
  const src = readFileSync(f, "utf8").replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, " "));
  for (const m of src.matchAll(/([^{}]*)\{([^{}]*)\}/g)) {
    const [, sel, body] = m;
    const z = /z-index:\s*([^;]+);?/.exec(body)?.[1]?.trim();
    if (!z) continue;
    const pinned = /position:\s*(sticky|fixed)/.test(body);
    if (z.startsWith("var(--mx-z-")) continue;
    const line = src.slice(0, m.index).split("\n").length;
    if (pinned) err(`段: ${f}:${line} ${sel.trim()} は はりつく・かぶせる ものなのに z-index: ${z}(--mx-z-sticky / --mx-z-header / --mx-z-overlay を つかう)`);
    else if (!/^-?\d$/.test(z)) err(`段: ${f}:${line} ${sel.trim()} の z-index: ${z} は 大きすぎる(部品の 中は 9 まで。ページの 上で 重ねるなら 段の トークン)`);
  }
}
if (args.css) finish();

// ---- 1〜5. ページを たどる ----
const seen = new Map();
const queue = ["/manabi"];
const norm = (h) => {
  try {
    const u = new URL(h.replace(/&amp;/g, "&"), BASE);
    if (u.origin !== new URL(BASE).origin || !u.pathname.startsWith("/manabi")) return null;
    if (/\.(png|jpe?g|webp|svg|pdf|json|xml|txt)$/.test(u.pathname)) return null;
    return u.pathname.replace(/\/+$/, "") + (u.search && !/all=1/.test(u.search) ? u.search : "");
  } catch {
    return null;
  }
};
const attr = (tag, name) => new RegExp(`\\b${name}="([^"]*)"`).exec(tag)?.[1];

async function visit(path) {
  const r = await fetch(BASE + path, { redirect: "manual" });
  if (r.status >= 300 && r.status < 400) return { status: r.status, links: [] };
  const html = r.status === 200 ? await r.text() : "";
  const links = [];
  for (const m of html.matchAll(/<a\b[^>]*>/g)) {
    const href = attr(m[0], "href");
    const to = href && norm(href);
    if (to) links.push({ to, cls: attr(m[0], "class") ?? "" });
  }
  const imgs = [...html.matchAll(/<img\b[^>]*>/g)].map((m) => {
    const s = attr(m[0], "src") ?? "";
    const u = /[?&]url=([^&]+)/.exec(s.replace(/&amp;/g, "&"))?.[1];
    return u ? decodeURIComponent(u) : s;
  });
  return { status: r.status, links, imgs };
}

async function crawl() {
  const W = 8;
  const work = async () => {
    while (queue.length) {
      const p = queue.shift();
      if (seen.has(p)) continue;
      seen.set(p, null);
      let v;
      try {
        v = await visit(p);
      } catch (e) {
        v = { status: -1, links: [], err: String(e) };
      }
      seen.set(p, v);
      for (const l of v.links) if (!seen.has(l.to) && !queue.includes(l.to)) queue.push(l.to);
    }
  };
  await Promise.all(Array.from({ length: W }, work));
}

const kind = (p) => {
  const s = p.split("?")[0].split("/").slice(2);
  if (s[0] === "michi") return s.length > 2 ? "michi-in" : "michi";
  if (s[0] === "bamen" && s[1]) return "bamen";
  if (s.length === 2 && /\d$/.test(s[0])) return "unit";
  if (s.length === 2 && (s[0] === "okane" || s[0] === "joho")) return "extra-unit";
  return "other";
};

await crawl();
if (!seen.get("/manabi") || seen.get("/manabi").status !== 200) {
  console.error(`${BASE}/manabi が 開けません。npx next start -p 3100 を 立ててから`);
  process.exit(2);
}
const pages = [...seen.entries()].filter(([, v]) => v);
const redirected = new Set(pages.filter(([, v]) => v.status >= 300 && v.status < 400).map(([p]) => p));
let nPage = 0;
for (const [p, v] of pages) {
  if (v.status !== 200) {
    if (!redirected.has(p)) err(`ひらけない: ${p} (${v.status})`);
    continue;
  }
  nPage++;
  // 4. 転送される URL への リンク
  for (const l of v.links) if (redirected.has(l.to)) err(`転送される URL への リンク: ${p} → ${l.to}`);
  // 1・2. 1つ上
  const up = v.links.find((l) => /\bmx-(up|close)\b/.test(l.cls));
  const k = kind(p);
  if (p !== "/manabi" && !up) err(`1つ上が ない: ${p}`);
  if (up) {
    const t = seen.get(up.to);
    if (t && t.status !== 200) err(`1つ上が 転送・ひらけない: ${p} → ${up.to} (${t.status})`);
    if ((k === "unit" || k === "bamen" || k === "michi-in") && !up.to.startsWith("/manabi/michi/")) err(`1つ上が みちで ない: ${p} → ${up.to}`);
    if (k === "extra-unit" && up.to !== `/${p.split("/").slice(1, 3).join("/")}`) err(`1つ上が おかね・じょうほうの ページで ない: ${p} → ${up.to}`);
    // 3. おわりの「もどる」
    const back = v.links.find((l) => /\bmn-end-(next|toc)\b/.test(l.cls) && l.to.startsWith("/manabi/michi/"));
    if ((k === "unit" || k === "bamen") && back && back.to.split("?")[0] !== up.to.split("?")[0]) err(`おわりの もどる と × が ちがう: ${p} ×→${up.to} もどる→${back.to}`);
  }
  // 5. 同じ 写真
  if (p === "/manabi" || /^\/manabi\/nen\/\d$/.test(p)) {
    const cnt = new Map();
    for (const s of v.imgs.filter((x) => x.startsWith("/manabi/photo/"))) cnt.set(s, (cnt.get(s) ?? 0) + 1);
    for (const [s, n] of cnt) if (n > 1) err(`同じ 写真が ${n}回: ${p} ${s}`);
  }
}
console.log(`check:sitemap: ${nPage} ページ(転送 ${redirected.size})を たどりました`);
finish();

function finish() {
  if (errors.length) {
    const by = new Map();
    for (const e of errors) by.set(e.split(":")[0], [...(by.get(e.split(":")[0]) ?? []), e]);
    for (const [k, list] of by) {
      console.error(`\n[${k}] ${list.length}件`);
      for (const e of list.slice(0, 15)) console.error("  " + e);
      if (list.length > 15) console.error(`  …ほか ${list.length - 15}件`);
    }
    console.error(`\ncheck:sitemap: ${errors.length}件`);
    process.exit(1);
  }
  console.log("check:sitemap: OK");
  process.exit(0);
}
