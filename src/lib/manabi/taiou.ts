import { courses } from "./courses";
import type { Course, Unit } from "./types";

/*
 * 学習指導要領の 内容 → 単元の 対応(大人向け。/manabi/about/taiou)。
 * 指導要領は 国語・図工・体育などを 2学年 まとめて しめす(「第3学年及び第4学年」)ので、
 * この学年に 単元が なくても、となりの学年に ある ときは そちらを 出す。
 */
export type TaiouRow = {
  text: string;
  /** この学年の 単元 */
  units: Unit[];
  /** 2学年 まとめて しめす 内容を、もう1つの 学年で 学ぶとき */
  other?: { course: Course; units: Unit[] };
  /** 体験で 学ぶので 学校や 家庭に まかせて いる 内容(taiken.ts) */
  taiken: boolean;
};

const base = (slug: string) => slug.replace(/\d+$/, "");

/** 同じ 教科の、指導要領で いっしょに しめされる もう1つの 学年 */
const pairOf = (c: Course) => {
  const g = c.grade % 2 ? c.grade + 1 : c.grade - 1;
  return courses.find((x) => !x.extra && x.grade === g && base(x.slug) === base(c.slug));
};

export const taiouId = (c: Course) => c.slug;
export const taiouPath = (c: Course) => `/manabi/about/taiou#${taiouId(c)}`;

export function taiouRows(c: Course): TaiouRow[] {
  const pair = pairOf(c);
  return Object.entries(c.cs).map(([code, text]) => {
    const has = (u: Unit) => u.cs.includes(code);
    const units = c.units.filter(has);
    // 同じ 番号でも 学年で 内容が ちがう 教科(算数・理科など)が あるので、文も 同じ ときだけ
    const same = pair && pair.cs[code] === text ? pair : undefined;
    const others = same?.units.filter(has) ?? [];
    return {
      text,
      units,
      other: !units.length && same && others.length ? { course: same, units: others } : undefined,
      taiken: !units.length && !others.length && [...(c.closedUnits ?? []), ...(same?.closedUnits ?? [])].some(has),
    };
  });
}
