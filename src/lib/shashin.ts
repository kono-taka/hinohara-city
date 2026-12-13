// 写真の容量を小さくするツールの計算（画面から切り離して、テストで確かめられるようにする）
// もとにしたもの: HINOHARAHIRO の Image Toolbox（リサイズ・圧縮・形式変換）。処理はすべて端末のブラウザの中で行う。

export type Purpose = "shinsei" | "mail" | "small" | "custom";
export type OutFormat = "jpeg" | "png" | "webp";

/** 目的ごとのおすすめ（長い辺のピクセル数と、ファイルの上限KB。0は上限なし） */
export const PRESETS: Record<Exclude<Purpose, "custom">, { label: string; note: string; longEdge: number; maxKB: number }> = {
  shinsei: { label: "オンライン申請に出す", note: "長い辺1600ピクセル・1MB以下", longEdge: 1600, maxKB: 1024 },
  mail: { label: "メールやLINEで送る", note: "長い辺1280ピクセル・500KB以下", longEdge: 1280, maxKB: 500 },
  small: { label: "なるべく小さくする", note: "長い辺1024ピクセル・200KB以下", longEdge: 1024, maxKB: 200 },
};

/** 縦横比を保って、長い辺を longEdge 以下にした大きさ。小さい写真は大きくしない */
export function fitSize(w: number, h: number, longEdge: number): { w: number; h: number } {
  if (longEdge <= 0 || Math.max(w, h) <= longEdge) return { w, h };
  const r = longEdge / Math.max(w, h);
  return { w: Math.max(1, Math.round(w * r)), h: Math.max(1, Math.round(h * r)) };
}

/** 書き出したファイル名（もとの名前に「_小」を付け、拡張子を形式に合わせる） */
export function outName(name: string, fmt: OutFormat): string {
  const base = name.replace(/\.[^.]+$/, "") || "photo";
  const ext = fmt === "jpeg" ? "jpg" : fmt;
  return `${base}_小.${ext}`;
}

/** 画質の候補（上限KBに収まるまで、高い順に試す） */
export const QUALITY_STEPS = [0.9, 0.82, 0.75, 0.68, 0.6, 0.52, 0.45, 0.38, 0.3];

/** バイト数を「1.2MB」「380KB」のように */
export function formatBytes(n: number): string {
  if (n >= 1024 * 1024) return `${(n / 1024 / 1024).toFixed(1)}MB`;
  return `${Math.max(1, Math.round(n / 1024))}KB`;
}
