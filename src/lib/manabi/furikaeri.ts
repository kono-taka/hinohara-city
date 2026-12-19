/*
 * みちの「ふりかえり」(2026-12-19、設計案「さんすうの みちを作り直す」)。
 * 新しい なぞを 4つ とく ごとに、前の 単元を まぜて 3もん 出す 丸を みちに おく。問いは なぞと 同じ 見方の 数の ちがう 問題(12/19)。
 * 根拠: まぜて 練習すると 1か月後の 正答が 61%対38%(Rohrer ほか、中1 54学級)。間を あけて 思い出すと のこる(Duolingo の ふりかえりも 同じ 考え)。
 * - 3つの 内わけ: いちばん 新しい 4つから 1つ、その 前の 4つから 1つ、もっと 前から 1つ(なければ 新しい 方から)
 * - とびこえた 単元の なぞも 入る(とびこえが ほんとうに わかって いたかを たしかめる)
 * サーバーで 決める(静的な ページ)。子どもの きろくは 見ない ので、だれが 来ても 同じ 3つ。
 */
import { findCourse } from "./courses";
import { roadPath, type Road } from "./michi-road";
import { scaffoldList } from "./gen";
import type { Exercise, Nazo } from "./types";

/** 新しい なぞ いくつ ごとに ふりかえりを おくか */
export const FURI_KANKAKU = 4;
export const FURI_N = 3;

export type FuriNazo = { id: string; href: string; nazo: Nazo; /** 同じ 見方で 数の ちがう 問題(単元の れんしゅうから。答えが 数の もの) */ pool: Exercise[] };

/** 図を 見て 数えれば わかる 段(lv1・2)は 思い出す 練習に ならないので、数だけの 段(lv3)を 先に つかう */
function furiPool(xs: Exercise[]): Exercise[] {
  for (const lv of [3, 2] as const) {
    const hit = xs.filter((x) => x.lv === lv);
    if (hit.length) return hit;
  }
  return xs.filter((x) => !x.lv);
}

/** みちの じゅんに、なぞの ある 単元を 4つずつ */
export function furiBlocks(r: Road): FuriNazo[][] {
  const list: FuriNazo[] = r.courses.flatMap((s) => {
    const c = findCourse(s);
    return (c?.units ?? []).filter((u) => u.nazo).map((u) => ({
      id: `${c!.slug}/${u.slug}`,
      href: `/manabi/${c!.slug}/${u.slug}`,
      nazo: u.nazo!,
      pool: furiPool((c!.key === "sansu" ? scaffoldList(u.practice) : u.practice).filter((x) => !x.open && /^[0-9.\/]+$/.test(x.a))),
    }));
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

/** 出す 問い。れんしゅうの 問題が あれば ふりかえりごとに ちがう 1もん(なぞの 答えを おぼえて いても 当たらない。Pan・Rickard 2018)、なければ なぞ */
export type FuriToi = { id: string; href: string; line: string; nazo?: Nazo; ex?: Exercise };
export function furiToi(picks: FuriNazo[], n: number): FuriToi[] {
  return picks.map((p, k) => {
    const base = { id: p.id, href: p.href, line: p.nazo.line };
    if (!p.pool.length) return { ...base, nazo: p.nazo };
    return { ...base, ex: p.pool[(n * 5 + k * 3) % p.pool.length] };
  });
}

/** きろくの id(progress.ts の units に「できた」を のこす) */
export const furiId = (r: Road, n: number) => `michi-${r.key}/furikaeri-${n}`;
export const furiPath = (r: Road, n: number) => `${roadPath(r)}/furikaeri/${n}`;
