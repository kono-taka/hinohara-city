// 背景を消すツールの計算。画面やAIの実行から切り離してテストする

/** AIの出力（0〜1くらいの値の並び）を、いちばん小さい値を0、大きい値を255にそろえる */
export function normalizeMask(out: Float32Array): Uint8ClampedArray {
  let min = Infinity, max = -Infinity;
  for (const v of out) { if (v < min) min = v; if (v > max) max = v; }
  const range = max - min || 1;
  const res = new Uint8ClampedArray(out.length);
  for (let i = 0; i < out.length; i++) res[i] = Math.round(((out[i] - min) / range) * 255);
  return res;
}

/** AIに渡す形（3×1024×1024、明るさを最大値でわって0.5を引く）にする。rgba は 1024×1024 の画素 */
export function toInput(rgba: Uint8ClampedArray, size: number): Float32Array {
  const n = size * size;
  let max = 1;
  for (let i = 0; i < rgba.length; i += 4) max = Math.max(max, rgba[i], rgba[i + 1], rgba[i + 2]);
  const x = new Float32Array(3 * n);
  for (let p = 0; p < n; p++) {
    x[p] = rgba[p * 4] / max - 0.5;
    x[n + p] = rgba[p * 4 + 1] / max - 0.5;
    x[2 * n + p] = rgba[p * 4 + 2] / max - 0.5;
  }
  return x;
}

export type Strength = "weak" | "normal" | "strong";
const WHITE: Record<Strength, [number, number]> = { weak: [8, 40], normal: [20, 70], strong: [40, 110] };

/**
 * 白い紙の背景を消す（はんこ・サイン・手書きの図向け）。
 * 白からどれだけ離れているか（255 − いちばん小さい色の値）で、透明さを決める
 */
export function whiteAlpha(r: number, g: number, b: number, strength: Strength): number {
  const [lo, hi] = WHITE[strength];
  const d = 255 - Math.min(r, g, b);
  if (d <= lo) return 0;
  if (d >= hi) return 255;
  return Math.round(((d - lo) / (hi - lo)) * 255);
}
