/*
 * 改行の点検の中身。check-wrap.mjs(全ページの最初の画面)と kodomo.mjs(「つぎへ」で進んだあとの画面)で共通に使う。
 * page.evaluate(inspect) でページの中で動くので、この関数の外のものは使わない。
 */
// ページの中で動かす点検（PhraseWrap と同じ「かたまり」の分け方で見る）
export function inspect() {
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
  // 横はみ出し: ページが画面の幅より広い（iPhone では全体が縮んで、右に空白ができる）。広げている要素を1つ出す
  const vw = document.documentElement.clientWidth;
  if (document.documentElement.scrollWidth > vw + 1) {
    const clipped = (el) => {
      for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) if (getComputedStyle(p).overflowX !== "visible") return true;
      return false;
    };
    const over = [...document.body.querySelectorAll("*")].filter((el) => el.getBoundingClientRect().right > vw + 1 && !clipped(el)).pop();
    issues.push({ kind: "横はみ出し", text: (over?.textContent ?? "").replace(/[\u200b\u2060]/g, "").trim().slice(0, 20), tag: over?.tagName.toLowerCase() ?? "body", gap: Math.round(document.documentElement.scrollWidth - vw) });
  }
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
      // 始めかっこが行の終わりに残る・とじかっこや句読点が行の頭に来る（間にアイコンがある「（[電話]｜0100-…」は数えない）
      if (!flexish && !b.forced && !b.obj && (/[「『（(［\[【〈《]/.test(a.c) || /[、。，．」』）)］\]】〉》]/.test(b.c))) issues.push({ kind: "かっこの折れ", text: snip(i), tag: block.tagName.toLowerCase() });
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
