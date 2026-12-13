// 写真の容量を小さくするツールの計算（画面から切り離して、テストで確かめられるようにする）
// もとにしたもの: HINOHARAHIRO の Image Toolbox（リサイズ・圧縮・形式変換）。処理はすべて端末のブラウザの中で行う。

export type OutFormat = "jpeg" | "png" | "webp";

/** えらべる容量（KB）。申請先の「〇〇以下」に合わせて選ぶ */
export const SIZE_CHOICES: { kb: number; label: string; note: string }[] = [
  { kb: 100, label: "100KB", note: "顔写真の登録など" },
  { kb: 200, label: "200KB", note: "" },
  { kb: 300, label: "300KB", note: "" },
  { kb: 500, label: "500KB", note: "メールやLINEで送る" },
  { kb: 1024, label: "1MB", note: "オンライン申請の多く" },
  { kb: 2048, label: "2MB", note: "" },
  { kb: 3072, label: "3MB", note: "" },
];

/** 容量の上限から、ちょうどよい大きさ（長い辺のピクセル数）を決める。上限に収まらなければ、書き出すときにさらに小さくする */
export function autoEdge(maxKB: number): number {
  if (maxKB <= 0) return 0;
  if (maxKB <= 100) return 800;
  if (maxKB <= 200) return 1024;
  if (maxKB <= 500) return 1280;
  if (maxKB <= 1024) return 1600;
  if (maxKB <= 2048) return 2400;
  return 3200;
}

/** 「1.5」「500」と単位から KB に。読めないときは0 */
export function toKB(value: string, unit: "KB" | "MB"): number {
  const n = Number(value.normalize("NFKC").replace(/[^\d.]/g, "")); // 全角の数字も読む
  if (!Number.isFinite(n) || n <= 0) return 0;
  return Math.round(unit === "MB" ? n * 1024 : n);
}

/** 縦横比を保って、長い辺を longEdge 以下にした大きさ。小さい写真は大きくしない */
export function fitSize(w: number, h: number, longEdge: number): { w: number; h: number } {
  if (longEdge <= 0 || Math.max(w, h) <= longEdge) return { w, h };
  const r = longEdge / Math.max(w, h);
  return { w: Math.max(1, Math.round(w * r)), h: Math.max(1, Math.round(h * r)) };
}

/** 書き出したファイル名（もとの名前に「_小」などを付け、拡張子を形式に合わせる） */
export function outName(name: string, fmt: OutFormat, suffix = "_小"): string {
  const base = name.replace(/\.[^.]+$/, "") || "photo";
  const ext = fmt === "jpeg" ? "jpg" : fmt;
  return `${base}${suffix}.${ext}`;
}

/** 画質の候補（上限KBに収まるまで、高い順に試す） */
export const QUALITY_STEPS = [0.9, 0.82, 0.75, 0.68, 0.6, 0.52, 0.45, 0.38, 0.3];

/** バイト数を「1.2MB」「380KB」のように */
export function formatBytes(n: number): string {
  if (n >= 1024 * 1024) return `${(n / 1024 / 1024).toFixed(1)}MB`;
  return `${Math.max(1, Math.round(n / 1024))}KB`;
}
