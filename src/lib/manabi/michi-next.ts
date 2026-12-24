/*
 * みちの「なぞ」を 1つの ものと して あつかう(2026-12-19 たか「オブジェクト指向UIで」、設計メモ「まなびのはらっぱをオブジェクト指向UIで考える」)。
 * なぞ(=単元)の いまの ようす(まだ・とちゅう・とけた・とびこえた)と、みちの「つぎの なぞ」を、きろくから きめる。
 * トップの「つぎの なぞ」と、みちで なぞを えらんだ ときの 面(NazoSheet)が 同じ きまりを 使う。
 * React を 使わない(テストで そのまま 読める ように)。
 */
import type { NazoZu } from "./types";

/** みちの 上の なぞ 1つ(子どもに 見せる ぶんだけ) */
export type RoadNazo = {
  /** 単元の id(sansu2/hikizan-hissan) */
  id: string;
  /** 単元の ページ */
  href: string;
  /** 題(問いの 形。toiOf) */
  title: string;
  photo?: string;
  /** 入口の なぞ(絵と 1行)。絵と セットで 出す */
  nazo?: { zu: NazoZu; imi: string; line: string };
  /** こまの 数(こまに 分けない 単元は なし) */
  koma?: number;
  /** 「れんしゅう」の こま(0はじまり。なければ なし) */
  renshu?: number;
  /** 「もう わかる」の たしかめの ページ */
  tobi?: string;
  /** もとの なぞ(単元の id。michi-mae.ts) */
  mae?: string;
  /** この なぞの あとに ある ふりかえりの 丸(furikaeri.ts) */
  furi?: { id: string; href: string };
};

/** きろくの うち、ここで 見る ぶん(progress.ts の Store と 同じ 形) */
export type Kiroku = { units: Record<string, { koma?: number[]; done?: number; tobi?: true } | undefined>; last?: { path: string } };

export type NazoState = "mada" | "tochuu" | "toketa" | "tobikoeta";
export const STATE_WORD: Record<NazoState, string> = { mada: "まだ", tochuu: "とちゅう", toketa: "できた", tobikoeta: "とびこえた" };

export function nazoState(n: RoadNazo, k: Kiroku): NazoState {
  const r = k.units[n.id];
  if (!r) return "mada";
  if (r.done) return r.tobi ? "tobikoeta" : "toketa";
  return "tochuu";
}

/**
 * こま(0はじまり)の URL。1つめの こまは ?k= を つけない(単元の URL と 同じ ところ)。
 * つけると 同じ 中身の URL が 2つに なり、検索が 単元の ページを 見つけにくい(2026-12)
 */
export const komaHref = (href: string, i: number) => (i > 0 ? `${href}?k=${i + 1}` : href);

/** とちゅうの なぞは、まだの こまから。こまに 分けない 単元は 単元の 頭から */
export function nazoHref(n: RoadNazo, k: Kiroku): string {
  if (!n.koma) return n.href;
  const got = k.units[n.id]?.koma ?? [];
  let i = 0;
  while (i < n.koma - 1 && got.includes(i)) i++;
  return komaHref(n.href, i);
}

const idOf = (path: string) => path.replace(/[?#].*$/, "").replace(/^\/manabi\//, "").replace(/\/+$/, "");

/**
 * みちの「つぎ」。みちの 上の「つぎの 丸」(UnitPath)と 同じ ものを さす(トップと みちで「つぎ」が ちがうと 迷う。12/19 子ども役レビュー)。
 * - とちゅうで さいごに ひらいた なぞが あれば それ(つづきから)
 * - きろくが あれば、いちばん 先の できた 丸の つぎの まだの 丸(なぞ、または ふりかえり)
 * - きろくが なく、はじめの 位置(start: 単元の id、または 前の 版の 学年の 数字)が あれば そこから
 * - どれも なければ なし(はじめての 子。みちの 入口で はじめの 位置を きめる)
 */
export type Next = { n: RoadNazo; href: string; word: "つづきから" | "つぎの なぞ" | "ふりかえり" };
export function nextNazo(list: RoadNazo[], k: Kiroku, start: string, starts: string[]): Next | undefined {
  const done = (n: RoadNazo) => !!k.units[n.id]?.done;
  const lastId = k.last ? idOf(k.last.path) : "";
  const now = list.find((n) => n.id === lastId && k.units[n.id] && !done(n));
  if (now) return { n: now, href: k.last!.path, word: "つづきから" };
  // みちの 丸の ならび(なぞ、その あとの ふりかえり)
  const nodes = list.flatMap((n) => [{ n, f: undefined as RoadNazo["furi"] }, ...(n.furi ? [{ n, f: n.furi }] : [])]);
  const nDone = (x: (typeof nodes)[number]) => (x.f ? !!k.units[x.f.id]?.done : done(x.n));
  const started = list.some((n) => k.units[n.id]);
  let from = 0;
  if (started) from = nodes.reduce((m, x, i) => (nDone(x) ? i : m), -1) + 1;
  else if (start) from = Math.max(0, nodes.findIndex((x) => x.n.id === (start.includes("/") ? start : starts[(Number(start) || 1) - 1])));
  else return undefined;
  const x = nodes.slice(from).find((y) => !nDone(y)) ?? nodes.find((y) => !nDone(y));
  if (!x) return undefined;
  return x.f ? { n: x.n, href: x.f.href, word: "ふりかえり" } : { n: x.n, href: nazoHref(x.n, k), word: "つぎの なぞ" };
}
