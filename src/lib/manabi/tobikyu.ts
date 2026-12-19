/*
 * みちの「ここへ とびこす?」(とびきゅう。2026-12-19 たか「飛び級の概念もいいよね」、Duolingo の Jump here と 同じ 考え)。
 * エリアの 頭の 単元まで、前の 単元を まとめて とびこす ための たしかめ。
 * - 問いは とびこす 所の いちばん 先の ほう(つぎに 学ぶ 所に いちばん 近い)から 5もん。できて いる 単元は 出さない(画面で しぼる)
 * - なぞの ある 単元は なぞの べつの 版(なければ なぞ)。ない 単元は 数で 答える れんしゅうの さいごの 問題(たしかめと 同じ)
 * - 5もん 中 4もん 以上 1回めで できたら、とびこす 所を ぜんぶ「とびこえた」に して、はじめの 位置を エリアの 頭へ(とびこえた 所は ふりかえりで また 出る)
 * 根拠: ALEKS は つぎに 学べる 所から(前の 所は 先の 問題が できれば できて いると みなす)。こたえ 8わりを「わかって いる」の めやすに(設計案の 達成要件)。
 */
import { roadCourses } from "./michi-units";
import { scaffoldList } from "./gen";
import { NAZO_MATA } from "./nazo-mata";
import type { Road } from "./michi-road";
import type { Exercise, Nazo } from "./types";

export const TOBI_N = 5;
/** 何もん まちがえても とびこせるか */
export const TOBI_MISS = 1;
/** 画面で できて いる 単元を のぞく ので、多めに わたす */
const POOL = 16;

export type TobiItem = { id: string; href: string; line: string; nazo?: Nazo; ex?: Exercise };

const units = (r: Road) => roadCourses(r).flatMap((c) => c.units.map((u) => ({ c, u, id: `${c.slug}/${u.slug}` })));

/** とびこせる 先(みちの 2つめ から) */
export const tobiTargets = (r: Road) => units(r).slice(1).map((x) => x.id);

/** とびこす 所の 単元(みちの はじめから 先の 単元の 前まで) */
export function tobiSkip(r: Road, target: string): string[] {
  const all = units(r);
  const at = all.findIndex((x) => x.id === target);
  return at < 0 ? [] : all.slice(0, at).map((x) => x.id);
}

export function tobiPool(r: Road, target: string): TobiItem[] {
  const all = units(r);
  const at = all.findIndex((x) => x.id === target);
  if (at < 0) return [];
  return all
    .slice(0, at)
    .flatMap(({ c, u, id }): TobiItem[] => {
      const href = `/manabi/${id}`;
      if (u.nazo) return [{ id, href, line: u.nazo.line, nazo: NAZO_MATA[id]?.[0] ?? u.nazo }];
      const ex = (c.key === "sansu" ? scaffoldList(u.practice) : u.practice).filter((x) => !x.open && /^[0-9.\/]+$/.test(x.a)).at(-1);
      return ex ? [{ id, href, line: u.title, ex }] : [];
    })
    .slice(-POOL);
}
