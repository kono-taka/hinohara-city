/*
 * みちの「ふりかえり」(2026-12-19、設計案「さんすうの みちを作り直す」)。
 * 新しい なぞを 4つ とく ごとに、前の なぞを まぜて 3つ 出す 丸を みちに おく。
 * 根拠: まぜて 練習すると 1か月後の 正答が 61%対38%(Rohrer ほか、中1 54学級)。間を あけて 思い出すと のこる(Duolingo の ふりかえりも 同じ 考え)。
 * - 3つの 内わけ: いちばん 新しい 4つから 1つ、その 前の 4つから 1つ、もっと 前から 1つ(なければ 新しい 方から)
 * - とびこえた 単元の なぞも 入る(とびこえが ほんとうに わかって いたかを たしかめる)
 * サーバーで 決める(静的な ページ)。子どもの きろくは 見ない ので、だれが 来ても 同じ 3つ。
 */
import { findCourse } from "./courses";
import { roadPath, type Road } from "./michi-road";
import type { Nazo } from "./types";

/** 新しい なぞ いくつ ごとに ふりかえりを おくか */
export const FURI_KANKAKU = 4;
export const FURI_N = 3;

export type FuriNazo = { id: string; href: string; nazo: Nazo };

/** みちの じゅんに、なぞの ある 単元を 4つずつ */
export function furiBlocks(r: Road): FuriNazo[][] {
  const list: FuriNazo[] = r.courses.flatMap((s) => {
    const c = findCourse(s);
    return (c?.units ?? []).filter((u) => u.nazo).map((u) => ({ id: `${c!.slug}/${u.slug}`, href: `/manabi/${c!.slug}/${u.slug}`, nazo: u.nazo! }));
  });
  const out: FuriNazo[][] = [];
  for (let i = 0; i + FURI_KANKAKU <= list.length; i += FURI_KANKAKU) out.push(list.slice(i, i + FURI_KANKAKU));
  return out;
}

/** n こめ(1から)の ふりかえりの 3つ。出す じゅんも まぜる(古い → 新しい → 少し前) */
export function furiPick(blocks: FuriNazo[][], n: number): FuriNazo[] {
  const now = blocks[n - 1];
  const prev = blocks[n - 2];
  const old = blocks.slice(0, Math.max(0, n - 2)).flat();
  const at = <T,>(xs: T[], k: number) => xs[k % xs.length];
  const picks: FuriNazo[] = [];
  const add = (x?: FuriNazo) => x && !picks.includes(x) && picks.push(x);
  add(old.length ? at(old, n * 3) : undefined);
  add(at(now, n));
  add(prev ? at(prev, n + 2) : undefined);
  for (let k = 0; picks.length < FURI_N && k < now.length; k++) add(at(now, n + 1 + k));
  return picks;
}

/** きろくの id(progress.ts の units に「できた」を のこす) */
export const furiId = (r: Road, n: number) => `michi-${r.key}/furikaeri-${n}`;
export const furiPath = (r: Road, n: number) => `${roadPath(r)}/furikaeri/${n}`;
