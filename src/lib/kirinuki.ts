// 写真を切り抜く・回すツールの計算。枠は写真の幅・高さに対する割合（0〜1）で持つ

export type Box = { x: number; y: number; w: number; h: number };

/** 縦横比の選択肢（横 / 縦。0は自由） */
export const ASPECTS: { key: string; label: string; ratio: number }[] = [
  { key: "free", label: "自由", ratio: 0 },
  { key: "1:1", label: "正方形", ratio: 1 },
  { key: "3:4", label: "証明写真（縦4×横3cm）", ratio: 3 / 4 },
  { key: "4:3", label: "横長 4:3", ratio: 4 / 3 },
  { key: "16:9", label: "横長 16:9", ratio: 16 / 9 },
];

/** 写真（imgW×imgH）の中で、指定した縦横比のいちばん大きい枠を中央に置く。ratio 0 なら全体から少し内側 */
export function initialBox(imgW: number, imgH: number, ratio: number): Box {
  if (!ratio) return { x: 0.05, y: 0.05, w: 0.9, h: 0.9 };
  const imgRatio = imgW / imgH;
  let w = 0.9, h = 0.9;
  if (ratio > imgRatio) h = (w * imgRatio) / ratio; // 横長の枠：幅いっぱい
  else w = (h * ratio) / imgRatio; // 縦長の枠：高さいっぱい
  return { x: (1 - w) / 2, y: (1 - h) / 2, w, h };
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** 枠を動かす（写真の外には出さない） */
export function moveBox(b: Box, dx: number, dy: number): Box {
  return { ...b, x: clamp(b.x + dx, 0, 1 - b.w), y: clamp(b.y + dy, 0, 1 - b.h) };
}

/** 右下の角を引っぱって大きさを変える。縦横比が決まっているときは保つ */
export function resizeBox(b: Box, dx: number, dy: number, ratio: number, imgW: number, imgH: number, min = 0.05): Box {
  let w = clamp(b.w + dx, min, 1 - b.x);
  let h = clamp(b.h + dy, min, 1 - b.y);
  if (ratio) {
    const k = ratio * (imgH / imgW); // 割合で表した縦横比（w / h）
    h = w / k;
    if (b.y + h > 1) { h = 1 - b.y; w = h * k; }
    if (h < min) { h = min; w = h * k; }
  }
  return { ...b, w, h };
}

/** 90度回したあとの幅・高さ */
export function rotatedSize(w: number, h: number, deg: number) {
  return deg % 180 === 0 ? { w, h } : { w: h, h: w };
}

/** 割合の枠を、ピクセルの切り抜き範囲にする */
export function toPixels(b: Box, w: number, h: number) {
  const x = Math.round(b.x * w), y = Math.round(b.y * h);
  return { x, y, w: Math.max(1, Math.min(w - x, Math.round(b.w * w))), h: Math.max(1, Math.min(h - y, Math.round(b.h * h))) };
}
