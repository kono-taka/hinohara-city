// スマホ幅で全ページの日本語の改行を点検する（npm run check:wrap）。
//
// 見るもの（どちらも 0 件にする）
//   語の途中: 文節（src/components/PhraseWrap.tsx が入れた境目）の途中で行が折れている。例「差し|引いた」
//   早すぎる改行: 行の右に、次の行の最初の文節が入るだけの余白があるのに折れている（text-wrap: pretty や
//                 max-width の詰めすぎで、右に大きな余白ができる）。
//
// 使い方: npm run build && npx next start -p 3100 を別に立ててから
//   node scripts/check-wrap.mjs [--base http://localhost:3100] [--width 390] [--only /commons] [--json out.json]
// ページは /sitemap.xml から読む。結果はページごとの件数と、例（「…差し|引いた…」）を出す。
import { chromium } from "playwright";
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

// ページの中で動かす点検（PhraseWrap と同じ「かたまり」の分け方で見る）
function inspect() {
  const ZWSP = "\u200b"; const WJ = "\u2060";
  const JA = /[\u3040-\u30ff\u3400-\u9fff]/;
  const SKIP = "script,style,noscript,code,pre,textarea,input,select,option,svg,rt,rp,[data-nophrase],[contenteditable],[aria-hidden='true']";
  const OPEN_OK = /[「『（(［\[【〈《]/; // この文字の前では折れてよい
  const CLOSE_OK = /[、。，．・」』）)］\]】〉》！？!?：:；;ー～〜…‥／/]/; // この文字の後では折れてよい
  const blockOf = (el) => {
    let cur = el;
    while (cur && cur !== document.body) {
      const d = getComputedStyle(cur).display;
      if (d !== "inline" && d !== "contents" && !d.startsWith("ruby")) break;
      cur = cur.parentElement;
    }
    return cur ?? document.body;
  };
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) return false;
    const cs = getComputedStyle(el);
    return cs.visibility !== "hidden" && cs.opacity !== "0";
  };
  const groups = new Map();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
    acceptNode(n) {
      if (n.nodeType === 1) return n.tagName === "BR" || n.tagName === "WBR" ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
      if (!(n.nodeValue ?? "")) return NodeFilter.FILTER_SKIP;
      const p = n.parentElement;
      if (!p || p.closest(SKIP) || p.closest("details:not([open]) > :not(summary)")) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const b = n.nodeType === 1 ? blockOf(n) : blockOf(n.parentElement);
    if (!groups.has(b)) groups.set(b, []);
    groups.get(b).push(n);
  }
  const issues = [];
  const range = document.createRange();
  for (const [block, nodes] of groups) {
    if (!nodes.some((t) => t.nodeType === 3 && JA.test(t.nodeValue ?? ""))) continue;
    if (!visible(block)) continue;
    const cs = getComputedStyle(block);
    if (cs.whiteSpace.startsWith("nowrap")) continue;
    // 文節の印: PhraseWrap が付けたもの、または まなびの分かち書き（bun.tsx の .mx-bun）
    const phrased = block.dataset.phrased === "1" || !!block.querySelector(".mx-bun") || !!block.closest(".mx-bun");
    // 行の中に部品（inline-block など）があるかたまりは、部品の幅を数えないので早すぎの判定をしない
    const keepAll = cs.wordBreak === "keep-all";
    // ふりがな(rt)は 字数に 数えない(「名所{めいしょ}」1語だけの 見出しは 折れないので 印は いらない)
    const noRt = block.cloneNode(true);
    noRt.querySelectorAll("rt").forEach((r) => r.remove());
    const bodyLen = noRt.textContent.trim().length;
    if (!phrased && bodyLen > 4) {
      issues.push({ kind: "文節の印なし", text: block.textContent.replaceAll(ZWSP, "").trim().slice(0, 20), tag: block.tagName.toLowerCase() });
    }
    const align = cs.textAlign;
    const fs = parseFloat(cs.fontSize) || 16;
    const br = block.getBoundingClientRect();
    const contentRight = br.right - parseFloat(cs.paddingRight) - parseFloat(cs.borderRightWidth);
    // 文字を1つずつ並べ、位置を取る（ゼロ幅スペースは「境目」の印として持つ）
    const chars = [];
    let boundary = true;
    let forced = false; // <br> や改行（pre-line）のあと
    let lastBun = null;
    let obj = false; // アイコンのあと（幅を数えないので、早すぎの判定をしない）
    const preLine = /pre/.test(cs.whiteSpace);
    for (const node of nodes) {
      if (node.nodeType === 1) { boundary = true; if (node.tagName === "BR") forced = true; continue; }
      // まなびの分かち書き（.mx-bun）は、かたまりの切れ目が境目
      const bun = node.parentElement.closest(".mx-bun");
      if (bun !== lastBun) { boundary = true; lastBun = bun; }
      { // svg・画像のすぐ後は境目（PhraseWrap と同じ）
        let n = node, prev = null;
        for (;;) {
          while (!n.previousSibling && n.parentElement && n.parentElement !== block) n = n.parentElement;
          prev = n.previousSibling;
          if (prev && ((prev.nodeType === 1 && prev.tagName === "WBR") || (prev.nodeType === 3 && !prev.nodeValue.trim()))) { n = prev; continue; }
          break;
        }
        if (prev?.nodeType === 1) {
          const d = getComputedStyle(prev).display;
          const af = getComputedStyle(prev, "::after");
          const mark = af.content && !/^(none|normal)$/.test(af.content) && (af.content === '""' || /url\(/.test(af.content) || af.display !== "inline" || parseFloat(af.width) > 0);
          if (prev.matches("svg,img,picture,[role='img'],code,kbd,samp") || (!/^(inline|contents)$/.test(d) && !d.startsWith("ruby")) || mark) { boundary = true; obj = true; }
        }
      }
      const t = node.nodeValue;
      // インライン要素（バッジなど）の左右の余白・枠も、文節の幅に入れる（字の幅だけだと、入るはずと誤って判定する）
      let padL = 0, padR = 0;
      for (let el = node.parentElement; el && el !== block; el = el.parentElement) {
        const es = getComputedStyle(el);
        if (!/^inline/.test(es.display)) break;
        padL += parseFloat(es.paddingLeft) + parseFloat(es.borderLeftWidth) + parseFloat(es.marginLeft);
        padR += parseFloat(es.paddingRight) + parseFloat(es.borderRightWidth) + parseFloat(es.marginRight);
      }
      // すぐ後に、点検しない要素（コードの表記など）が続くときは、その幅も文節に入れる
      { const nx = node.nextSibling; if (nx?.nodeType === 1 && nx.matches("code,kbd,samp") && nx.getClientRects().length === 1) padR += nx.getBoundingClientRect().width; }
      const nowrapEl = node.parentElement.closest("*") && getComputedStyle(node.parentElement).whiteSpace.startsWith("nowrap") ? node.parentElement : null;
      for (let i = 0; i < t.length; i++) {
        const c = t[i];
        if (c === WJ) continue;
        if (c === "\n" && preLine) { boundary = true; forced = true; continue; }
        if (c === ZWSP || /\s/.test(c)) { boundary = true; continue; }
        range.setStart(node, i); range.setEnd(node, i + 1);
        const rects = range.getClientRects();
        if (!rects.length) continue;
        const r = rects[rects.length - 1];
        chars.push({ c, top: rects[0].top, left: rects[0].left, right: r.right, h: r.height, before: boundary, forced, obj, nw: nowrapEl, padL: i === 0 ? padL : 0, padR: i === t.length - 1 ? padR : 0 });
        boundary = false; forced = false; obj = false;
      }
      // テキストノードの切れ目（<br> や別の要素）も、ここでは境目として扱わない
    }
    if (chars.length < 2) continue;
    // flex・grid のかたまりは、文字が横の部品（印など）と並ぶので、実際に一番長い行の右端を端とみなす
    const flexish = /flex|grid/.test(cs.display);
    const right = flexish ? Math.max(...chars.map((x) => x.right)) : contentRight;
    // 段落そのものが、親の幅より大きく狭められていないか（max-width の詰めすぎ）。2行以上の左寄せの文だけ
    const lines = new Set(chars.map((x) => Math.round(x.top))).size;
    const parent = block.parentElement;
    if (parent && lines >= 2 && !flexish && (align === "start" || align === "left") && /^(P|LI|DD|DT|BLOCKQUOTE|FIGCAPTION)$/.test(block.tagName)) {
      const ps = getComputedStyle(parent);
      if (!/flex|grid/.test(ps.display)) {
        const pr = parent.getBoundingClientRect();
        const pw = pr.width - parseFloat(ps.paddingLeft) - parseFloat(ps.paddingRight);
        if (pw - br.width > fs * 2.5) issues.push({ kind: "狭い段落", text: block.textContent.replaceAll(ZWSP, "").trim().slice(0, 20), tag: block.tagName.toLowerCase(), gap: Math.round(pw - br.width) });
      }
    }
    const words = (i) => { // i 文字目から始まる文節の幅
      let j = i + 1;
      while (j < chars.length && (!chars[j].before || (chars[j].nw && chars[j].nw === chars[j - 1].nw)) && chars[j].top < chars[i].top + chars[i].h - 2) j++;
      return chars[j - 1].right - chars[i].left + chars[i].padL + chars[j - 1].padR;
    };
    const snip = (i) => {
      const a = chars.slice(Math.max(0, i - 6), i + 1).map((x) => x.c).join("");
      const b = chars.slice(i + 1, i + 7).map((x) => x.c).join("");
      return `…${a}|${b}…`;
    };
    for (let i = 0; i < chars.length - 1; i++) {
      const a = chars[i], b = chars[i + 1];
      if (b.top < a.top + a.h - 2 && a.top < b.top + b.h - 2) continue; // 縦に重なっていれば同じ行（大きさのちがう字が並んでも）
      // 語の途中
      if ((phrased || keepAll) && !flexish) { // flex・grid の中は、部品の並び方で行が分かれる（改行ではない）
        const okHere = b.before || CLOSE_OK.test(a.c) || OPEN_OK.test(b.c);
        if (!okHere) {
          // 文節が1行より長いときは、どこかで折れるしかない
          let s = i; while (s > 0 && !chars[s].before) s--;
          let e = i + 1; while (e < chars.length - 1 && !chars[e + 1].before) e++;
          let len = 0; for (let k = s; k <= e; k++) len += chars[k].right - chars[k].left;
          const contentLeft = br.left + parseFloat(cs.paddingLeft) + parseFloat(cs.borderLeftWidth);
          if (!b.forced && len < contentRight - contentLeft - 2) issues.push({ kind: "語の途中", text: snip(i), tag: block.tagName.toLowerCase() });
        }
      }
      // 早すぎる改行（左寄せの文だけ。強制改行 <br> の後は見ない）
      if (align === "start" || align === "left" || align === "justify") {
        const gap = right - a.right;
        const need = words(i + 1);
        const hasBr = block.querySelector("br") !== null; // 近似: <br> があるかたまりは、早すぎの判定をしない
        if (!hasBr && !b.forced && !b.obj && gap > need + fs * 1.05 && gap > fs * 2) {
          issues.push({ kind: "早すぎる改行", text: snip(i), tag: block.tagName.toLowerCase(), gap: Math.round(gap), need: Math.round(need) });
        }
      }
    }
  }
  return issues;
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
    console.log(`  ${x.kind}  ${x.text}  <${x.tag}>${x.need ? ` 余白${x.gap}px/次の文節${x.need}px` : x.gap ? ` 狭い分${x.gap}px` : ""}`);
  }
  for (const x of r.issues) byKind[x.kind] = (byKind[x.kind] ?? 0) + 1;
}
console.log(`\nページ ${results.length} / 改行の問題 ${total}件 ${JSON.stringify(byKind)}（既知 ${known}件は scripts/check-wrap-allow.json）`);
if (args.json) writeFileSync(args.json, JSON.stringify(results, null, 1));
process.exit(total > 0 ? 1 : 0);
