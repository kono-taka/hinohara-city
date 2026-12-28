"use client";
/*
 * サイト全体の日本語の折り返しを、文節（ことばのまとまり）でそろえる部品。ルートの layout に1つだけ置く。
 *
 * なぜ: CSS の word-break: auto-phrase は Chrome だけで、iPhone の Safari では「差し/引いた」「応/じて」のように
 * ことばの途中で折れる（たかさん 12/13「また改行へん。この指摘、もうしたくない」）。
 *
 * しくみ:
 *   1. 本文のかたまり（段落・見出し・項目など、インラインでない要素）ごとに文字をつなぎ、BudouX で文節に分ける。
 *   2. 文節の境目に、ゼロ幅スペース（U+200B）を「テキストノードの中身に」差しこむ。ノードそのものは入れ替えないので、
 *      React が後で文字を書きかえても壊れない（書きかわったら MutationObserver でもう一度かける）。
 *   3. そのかたまりを word-break: keep-all（文節の境目でだけ折る）にし、overflow-wrap: break-word で長すぎる語だけは折る。
 * 決まり: text-wrap: pretty / balance や、max-width を em で詰めて行を短くすることはしない（右に大きな余白ができる）。
 * 自分で折り返しを決めている所（white-space: nowrap、まなびの分かち書き .mx-bun、data-nophrase を付けた所）には触らない。
 * 点検: npm run check:wrap（scripts/check-wrap.mjs）がスマホ幅で全ページを見て、途中で折れた語と、早すぎる改行を数える。
 */
import { useEffect, useLayoutEffect } from "react";
import { usePathname } from "next/navigation";

const ZWSP = "\u200b"; // 文節の境目（ここで折ってよい）
const WJ = "\u2060"; // 境目でない所（ここでは折らない）
const CJK = /[\u3040-\u30ff\u3400-\u9fff々〆ー]/;
const OPENS = /[「『（(［\[【〈《]/;
const CLOSES = /[、。，．,.」』）)］\]】〉》！？!?：:；;／/]/;
const ALNUM = /[0-9A-Za-z\uff10-\uff19\uff21-\uff3a\uff41-\uff5a]/;
const SKIP = "script,style,noscript,code,pre,textarea,input,select,option,svg,rt,rp,[data-nophrase],[contenteditable]";
const JA = /[\u3040-\u30ff\u3400-\u9fff\uff01-\uff60]/;

// BudouX が途中で切ってしまう語。この中では折らない（「燃や｜すごみ」「注｜意」など。見つけたら足す）
const KEEP_WORDS = ["燃やす", "燃やせ", "注意"];

type Parser = { parse(s: string): string[] };
let parser: Parser | null = null;
let loading: Promise<Parser> | null = null;

function loadParser(): Promise<Parser> {
  if (parser) return Promise.resolve(parser);
  loading ??= import("budoux").then((m) => (parser = m.loadDefaultJapaneseParser()));
  return loading;
}

const blockCache = new WeakMap<Element, Element>();
function blockOf(el: Element): Element {
  const hit = blockCache.get(el);
  if (hit) return hit;
  let cur: Element | null = el;
  while (cur && cur !== document.body) {
    const d = getComputedStyle(cur).display;
    if (d !== "inline" && d !== "contents" && !d.startsWith("ruby")) break; // ふりがな（ruby）は文の流れの一部
    cur = cur.parentElement;
  }
  const b = cur ?? document.body;
  blockCache.set(el, b);
  return b;
}

function managed(block: Element): boolean {
  const cs = getComputedStyle(block);
  // まなびの分かち書き（bun.tsx の .mx-bun）が全部 1かたまりで折らない形なら、まなびの側にまかせる
  const buns = [...block.querySelectorAll(".mx-bun")];
  if (buns.length && buns.every((b) => getComputedStyle(b).whiteSpace.startsWith("nowrap"))) return true;
  // 自分で折り返しを決めている所には触らない（まなびの分かち書き、1行に固定した所など）
  if (cs.whiteSpace.startsWith("nowrap") || cs.whiteSpace === "pre") return true;
  return false;
}

/** このテキストノードのすぐ前（同じ行の流れの中）に、svg や画像があるか */
function afterObject(node: Node, block: Element): boolean {
  let n: Node = node;
  let prev: Node | null = null;
  for (;;) {
    while (!n.previousSibling && n.parentElement && n.parentElement !== block) n = n.parentElement;
    prev = n.previousSibling;
    // <wbr> や空白だけの文字は飛ばして、その前を見る
    if (prev && ((prev.nodeType === 1 && (prev as Element).tagName === "WBR") || (prev.nodeType === 3 && !(prev.nodeValue ?? "").trim()))) { n = prev; continue; }
    break;
  }
  if (prev?.nodeType !== 1) return false;
  const el = prev as Element;
  // アイコンや、行の中に置いた部品（inline-block など）の後。外部リンクの印など ::after で絵を足した要素の後も同じ
  return el.matches("svg,img,picture,[role='img']") || !/^(inline|contents)$/.test(getComputedStyle(el).display) && !getComputedStyle(el).display.startsWith("ruby") || hasAfterMark(el);
}

/** ::after で、文字でない印（アイコンなど）を足しているか */
export function hasAfterMark(el: Element): boolean {
  const a = getComputedStyle(el, "::after");
  const c = a.content;
  if (!c || c === "none" || c === "normal") return false;
  return c === '""' || /url\(/.test(c) || a.display !== "inline" || parseFloat(a.width) > 0;
}

const rubyOf = (n: Node) => n.parentElement?.closest("ruby") ?? null;

function applyTo(root: Element, p: Parser) {
  const groups = new Map<Element, Text[]>();
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(n) {
      const t = n.nodeValue ?? "";
      if (!t) return NodeFilter.FILTER_SKIP; // 空白だけのノードも入れる（境目の手がかりになる）
      const parent = n.parentElement;
      if (!parent || parent.closest(SKIP)) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const b = blockOf((n as Text).parentElement!);
    const list = groups.get(b);
    if (list) list.push(n as Text); else groups.set(b, [n as Text]);
  }
  for (const [block, nodes] of groups) {
    if (!nodes.some((t) => JA.test(t.nodeValue ?? ""))) continue;
    if (managed(block)) continue;
    // かたまりの文字をつないで文節に分け、境目の位置を出す
    const texts = nodes.map((t) => (t.nodeValue ?? "").replace(/[\u200b\u2060]/g, ""));
    const whole = texts.join("");
    const cuts = new Set<number>();
    let pos = 0;
    for (const seg of p.parse(whole)) { pos += seg.length; cuts.add(pos); }
    // 電話番号・数字・英単語の中（0100-88-|1161 など）では折らない
    const TOKEN = /[0-9A-Za-z\-.,:@_]/;
    for (const k of [...cuts]) if (TOKEN.test(whole[k - 1] ?? "") && TOKEN.test(whole[k] ?? "")) cuts.delete(k);
    // とじかっこ・句読点の前と、始めかっこの後では折らない（行の終わりに「（」だけ残さない）
    for (const k of [...cuts]) if (OPENS.test(whole[k - 1] ?? "") || CLOSES.test(whole[k] ?? "")) cuts.delete(k);
    // 「〜」の前では折れないので、期間などの「〜」は後ろを境目にする（「11月下旬〜｜4月下旬」。「8:30〜17:00」は離さない）
    for (let k = 1; k < whole.length - 1; k++) {
      if (!/[〜～]/.test(whole[k])) continue;
      cuts.delete(k);
      if (/[\u4e00-\u9fff）)]/.test(whole[k - 1]) && /[0-9\u4e00-\u9fff]/.test(whole[k + 1])) cuts.add(k + 1);
    }
    for (const w of KEEP_WORDS) for (let i = whole.indexOf(w); i >= 0; i = whole.indexOf(w, i + 1)) for (let k = i + 1; k < i + w.length; k++) cuts.delete(k);
    // アイコン（svg・画像）をはさんだ所は、文字がつながって見えても境目にする（例「15号[電話]0100-…」）
    let at = 0;
    nodes.forEach((node, i) => { if (i > 0 && afterObject(node, block)) cuts.add(at); at += texts[i].length; });
    // 位置 k（whole[k-1] と whole[k] の間）に入れる印。境目なら ZWSP、境目でないのに折れうる所は WJ（折らない）
    const mark = (k: number): string => {
      if (k <= 0 || k >= whole.length) return "";
      if (cuts.has(k)) return ZWSP;
      const a = whole[k - 1], b = whole[k];
      if (a === "\u3000" && /[〜～]/.test(b)) return ZWSP; // 「振り返る　〜合併から…〜」は空白の所で折れてよい
      if (/\s/.test(a) || /\s/.test(b)) return "";
      if (CJK.test(a) && CJK.test(b)) return ""; // keep-all が折らない
      if (ALNUM.test(a) && ALNUM.test(b)) return ""; // 英数字の語の中はもともと折れない
      if (OPENS.test(b) || CLOSES.test(a)) return ""; // かっこの前・句読点やとじかっこの後は、折れてよい
      return WJ; // 「2億4,800|万円」「0100-|88」「／|1」などを折らない
    };
    // ふりがなを付けた語（ruby の親字）の中は1語なので折らない。Chrome は親字の中の WJ を無視して
    // 「日｜野原市」と割ることがあるため、2字以上の親字は ruby ごと nowrap にする。nowrap の中の印は
    // 効かないので、親字の後ろの印は次のノードの頭に置く
    const nowrap = new Set<HTMLElement>();
    nodes.forEach((node, i) => { const rb = rubyOf(node); if (rb instanceof HTMLElement && texts[i].length > 1) nowrap.add(rb); });
    let start = 0;
    let lead = ""; // 前のノードとの境目の印（ふりがなの後などは、次のノードの頭に置かないと効かない）
    nodes.forEach((node, i) => {
      const s = texts[i];
      let out = lead;
      lead = "";
      const rb = rubyOf(node);
      for (let k = 0; k < s.length; k++) {
        if (k > 0) out += rb ? "" : mark(start + k);
        out += s[k];
      }
      // 次のノードとの間の印は、このノードの終わりに入れる。要素の境目（リンク・ふりがな・強調など）は、
      // 文字の組み合わせが CJK どうしでもブラウザが折ることがあるので、境目でなければ WJ で折らない
      // （例「…情報提供サービス</a>で」）
      if (i < nodes.length - 1) {
        const e = start + s.length;
        const m = mark(e);
        const a = whole[e - 1] ?? "", b = whole[e] ?? "";
        const keep = !cuts.has(e) && !/\s/.test(a) && !/\s/.test(b) && !OPENS.test(b) && !CLOSES.test(a);
        const next = rubyOf(nodes[i + 1]);
        if (rb instanceof HTMLElement && nowrap.has(rb) && rb !== next) {
          // nowrap の親字の後ろ: 境目なら次の頭で折れるようにし、境目でなければ次の頭に WJ を置く（「漢字|1字」を防ぐ）
          // ふりがなの頭の ZWSP は Chrome が折り目にしないので、次もふりがなならこの親字を nowrap にせず、終わりに置く
          if (m === ZWSP) { if (next) { nowrap.delete(rb); out += ZWSP; } else lead = ZWSP; }
          else if (m || keep) lead = WJ;
        } else if (m) out += m;
        else if (keep && (rubyOf(node) !== rubyOf(nodes[i + 1]) || node.parentElement !== nodes[i + 1].parentElement)) { out += WJ; lead = WJ; }
      }
      if (out !== node.nodeValue) node.nodeValue = out;
      start += s.length;
    });
    for (const rb of nowrap) rb.style.whiteSpace = "nowrap";
    const h = block as HTMLElement;
    h.dataset.phrased = "1";
    h.style.wordBreak = "keep-all";
    h.style.overflowWrap = "break-word"; // anywhere だと表の列が1文字幅まで縮む
  }
}

// 文節の目印（ゼロ幅スペース）は、コピーした文には入れない
function stripOnCopy(e: ClipboardEvent) {
  const text = window.getSelection()?.toString() ?? "";
  if (!/[\u200b\u2060]/.test(text) || !e.clipboardData) return;
  e.clipboardData.setData("text/plain", text.replace(/[\u200b\u2060]/g, ""));
  e.preventDefault();
}

export default function PhraseWrap() {
  useEffect(() => {
    document.addEventListener("copy", stripOnCopy);
    return () => document.removeEventListener("copy", stripOnCopy);
  }, []);
  const pathname = usePathname();
  // 画面に 出る 前に 当てる(あとから 当てると、ページが 出た あとに 行が 折り直されて ずれる)
  useLayoutEffect(() => {
    let cancelled = false;
    let observer: MutationObserver | null = null;
    let timer = 0;
    document.documentElement.dataset.phrase = "pending";
    const run = (p: Parser) => {
      observer?.disconnect();
      applyTo(document.body, p);
      document.documentElement.dataset.phrase = "done";
      observer?.observe(document.body, { subtree: true, childList: true, characterData: true });
    };
    loadParser().then((p) => {
      if (cancelled) return;
      observer = new MutationObserver(() => {
        window.clearTimeout(timer);
        timer = window.setTimeout(() => run(p), 120);
      });
      run(p);
    });
    return () => { cancelled = true; observer?.disconnect(); window.clearTimeout(timer); };
  }, [pathname]);
  return null;
}
