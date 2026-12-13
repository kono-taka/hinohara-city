import type { Exercise, Figure } from "./types";

/*
 * 2年生から の 問題づくりの 道具(乱数・ことば)。
 * 1年(gen.ts)と おなじ きまりで、種(seed)から 同じ問題が つくれる。
 */
export type Rng = () => number;
export type Lv = 1 | 2 | 3;
export type Maker = (r: Rng, lv: Lv) => Exercise;

export const int = (r: Rng, lo: number, hi: number) => lo + Math.floor(r() * (hi - lo + 1));
export const pick = <T,>(r: Rng, xs: readonly T[]): T => xs[Math.floor(r() * xs.length)];
export const shuffle = <T,>(r: Rng, xs: readonly T[]): T[] => {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
export const chance = (r: Rng, p: number) => r() < p;

export const eq = (q: string, a: number | string, more: Partial<Exercise> = {}): Exercise => ({ q, a: String(a), ...more });
export const ch = (q: string, a: string, choices: string[], more: Partial<Exercise> = {}): Exercise => ({ q, a, choices, ...more });
export const withFig = (fig: Figure) => ({ fig });

/** 小数を きれいに(0.1 + 0.2 = 0.30000000000000004 を ふせぐ) */
export const dec = (v: number) => String(Math.round(v * 1000) / 1000);

/** 名前(だれが ということばに つかう) */
export const NAMES = ["はると", "ゆい", "そうた", "めい", "りく", "あおい", "ひなた", "こはる"] as const;

/** 選択肢を つくる(こたえ + まちがえやすい 数)。重なりを のぞいて 小さい順 */
export const numChoices = (a: number, wrongs: number[]): string[] =>
  Array.from(new Set([a, ...wrongs].filter((x) => x >= 0).map(dec))).sort((x, y) => Number(x) - Number(y));
