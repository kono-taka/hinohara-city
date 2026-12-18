/*
 * どこまで やったかの きろく。端末の 中(localStorage)だけに のこし、どこにも 送らない。
 * 名前などは 入れない。入るのは「どの 単元の どの ステップが できたか」と「さいごに ひらいた 単元」だけ。
 * 2026-12-17: 端末どうしで そろえる・おうちの人が 見守る ために、同じ 中みを サーバーにも おく(kiroku.ts。名前なしの かぎ だけで つなぐ)。
 * きろくが 使えない 端末(プライベートブラウズなど)では、なにも のこさずに そのまま 動く。
 */
import { useMemo, useSyncExternalStore } from "react";
import { matomeId } from "./matome";

const KEY = "manabi:shinchoku:v1";
export const EVENT = "manabi:shinchoku";

export type UnitRecord = { /** できた ステップ(0はじまり) */ steps?: number[]; /** おえた こま(0はじまり。単元を 数分ずつに 分けた まとまり、koma.ts) */ koma?: number[]; /** さいごまで できた とき(ミリ秒) */ done?: number; /** なぞの たしかめで とびこえた(学年の ない みち。おうちの 一覧で 区別する) */ tobi?: true };
export type Last = { path: string; label: string; at: number };
export type Store = { units: Record<string, UnitRecord>; last?: Last; /** さいごに ひらいた 単元を おえて いる とき(つづきからには しない。「つぎ」を えらぶ 手がかり) */ lastDone?: Last };

const EMPTY: Store = { units: {} };

function raw(): string {
  try {
    return window.localStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
}

function parse(s: string): Store {
  if (!s) return EMPTY;
  try {
    const v = JSON.parse(s) as Store;
    return v && typeof v === "object" && v.units && typeof v.units === "object" ? matomeStore(v) : EMPTY;
  } catch {
    return EMPTY;
  }
}

/** まとめた 教科(matome.ts)の 前の きろくを、まとめた 先の 単元の id に うつして 読む */
function matomeStore(v: Store): Store {
  const ids = Object.keys(v.units);
  const movePath = (l?: Last) => {
    const m = l && /^\/manabi\/([^/?#]+\/[^/?#]+)(.*)$/.exec(l.path);
    return l && m ? { ...l, path: `/manabi/${matomeId(m[1])}${m[2]}` } : l;
  };
  if (ids.every((id) => matomeId(id) === id) && movePath(v.last)?.path === v.last?.path) return v;
  const units: Store["units"] = {};
  for (const id of ids) {
    const to = matomeId(id);
    const a = units[to], b = v.units[id];
    units[to] = a ? { steps: [...new Set([...(a.steps ?? []), ...(b.steps ?? [])])].sort((x, y) => x - y), koma: [...new Set([...(a.koma ?? []), ...(b.koma ?? [])])].sort((x, y) => x - y), done: a.done ?? b.done } : b;
  }
  return { ...v, units, last: movePath(v.last), lastDone: movePath(v.lastDone) };
}

function update(fn: (s: Store) => Store) {
  try {
    const next = fn(parse(raw()));
    window.localStorage.setItem(KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(EVENT));
  } catch {
    /* きろく できなくても 学習は つづけられる */
  }
}

/** いまの きろく(そのまま。サーバーと あわせる ときに 使う) */
export function readStore(): Store {
  return parse(raw());
}

/** きろくを まるごと おきかえる(サーバーと あわせた あと) */
export function writeStore(s: Store) {
  update(() => s);
}

/** 単元の id は「sansu1/kazu-10」の 形 */
export function markStep(id: string, i: number) {
  update((s) => {
    const u = s.units[id] ?? {};
    if (u.steps?.includes(i)) return s;
    return { ...s, units: { ...s.units, [id]: { ...u, steps: [...(u.steps ?? []), i].sort((a, b) => a - b) } } };
  });
}

export function markKoma(id: string, k: number) {
  update((s) => {
    const u = s.units[id] ?? {};
    if (u.koma?.includes(k)) return s;
    return { ...s, units: { ...s.units, [id]: { ...u, koma: [...(u.koma ?? []), k].sort((a, b) => a - b) } } };
  });
}

export function markDone(id: string) {
  update((s) => (s.units[id]?.done ? s : { ...s, units: { ...s.units, [id]: { ...s.units[id], done: Date.now() } } }));
}

/** なぞの たしかめで とびこえた(できた ことに して、とびこえた しるしも のこす) */
export function markTobi(id: string) {
  update((s) => (s.units[id]?.done ? s : { ...s, units: { ...s.units, [id]: { ...s.units[id], done: Date.now(), tobi: true } } }));
}

export function setLast(path: string, label: string) {
  update((s) => ({ ...s, last: { path, label, at: Date.now() } }));
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

/** きろくを 読む。サーバーと さいしょの 描画では 空(あとから 入る) */
export function useProgress(): Store {
  const s = useSyncExternalStore(subscribe, raw, () => "");
  return useMemo(() => withoutDoneLast(parse(s)), [s]);
}

/** ページの パス(/manabi/sansu1/kazu-10 や /manabi/bamen/x)から 単元の id(sansu1/kazu-10) */
/** ?k=2 の こま(0はじまり。なければ 0) */
export function komaOfPath(path: string): number {
  const m = /[?&]k=(\d+)/.exec(path);
  return m ? Math.max(0, Number(m[1]) - 1) : 0;
}

export function idOfPath(path: string): string {
  return path.replace(/[?#].*$/, "").replace(/^\/manabi\//, "").replace(/\/+$/, "");
}

/**
 * ゴールまで おえた 単元は「つづきから」に しない(2026-12-16 たか: ゴールから まち・もくじへ 行くと、
 * つづきからが おえた 単元の 頭を さして いた)。おえたら つぎは もくじの みち・学年ページの「きょうの 1つ」が さす。
 */
function withoutDoneLast(s: Store): Store {
  return s.last && s.units[idOfPath(s.last.path)]?.done ? { ...s, last: undefined, lastDone: s.last } : s;
}

const noop = () => () => {};
/** ?all=1 を つけると、ステップも れんしゅうも ぜんぶ ならべて 見せる(大人の 下見・印刷・点検用) */
export function useShowAll(): boolean {
  return useSyncExternalStore(
    noop,
    () => new URLSearchParams(window.location.search).has("all"),
    () => false,
  );
}
