// PDFのツール（写真をPDFにまとめる・PDFをまとめる・分ける）の計算。画面から切り離してテストする

/** A4（ポイント。1ポイント＝1/72インチ） */
export const A4 = { w: 595.28, h: 841.89 };

/** 写真を、余白を残してページの中に収める位置と大きさ（縦横比はそのまま、中央に置く） */
export function fitInPage(imgW: number, imgH: number, pageW: number, pageH: number, margin: number) {
  const maxW = pageW - margin * 2;
  const maxH = pageH - margin * 2;
  const r = Math.min(maxW / imgW, maxH / imgH);
  const w = imgW * r;
  const h = imgH * r;
  return { x: (pageW - w) / 2, y: (pageH - h) / 2, w, h };
}

/** 横長の写真は横向きのA4にする */
export function a4For(imgW: number, imgH: number) {
  return imgW > imgH ? { w: A4.h, h: A4.w } : A4;
}

/**
 * 「1-3, 5, 8-」のようなページの指定を、0から数えた番号の並びにする。
 * 全角の数字や「〜」「、」も読む。範囲の外や読めない部分があれば error を返す
 */
export function parseRanges(input: string, pageCount: number): { pages: number[]; error?: string } {
  const s = input.normalize("NFKC").replace(/[〜~ー−–—]/g, "-").replace(/[、，]/g, ",").replace(/\s+/g, "");
  if (!s) return { pages: [], error: "ページを入れてください" };
  const pages: number[] = [];
  for (const part of s.split(",")) {
    if (!part) continue;
    const m = part.match(/^(\d*)-(\d*)$|^(\d+)$/);
    if (!m) return { pages: [], error: `「${part}」が読めません` };
    let from: number, to: number;
    if (m[3]) { from = to = Number(m[3]); }
    else { from = m[1] ? Number(m[1]) : 1; to = m[2] ? Number(m[2]) : pageCount; }
    if (from < 1 || to > pageCount || from > to) return { pages: [], error: `「${part}」は1〜${pageCount}ページの中で指定してください` };
    for (let i = from; i <= to; i++) pages.push(i - 1);
  }
  return pages.length ? { pages } : { pages: [], error: "ページを入れてください" };
}

/** 保存するPDFの名前 */
export function pdfName(base: string, suffix: string): string {
  const b = base.replace(/\.pdf$/i, "").replace(/[\\/:*?"<>|]+/g, "_") || "document";
  return `${b}${suffix}.pdf`;
}

/** 並べかえ（i番目を d だけ動かす） */
export function move<T>(list: T[], i: number, d: number): T[] {
  const j = i + d;
  if (j < 0 || j >= list.length) return list;
  const next = list.slice();
  [next[i], next[j]] = [next[j], next[i]];
  return next;
}
