/*
 * 学年の まちの かく(サーバーで 作る)。ちず・なかまカードの ページで 同じ ものを つかう。
 */
import { bamenOf } from "./bamen";
import { gradeCourses, type Grade } from "./grades";

export type Area = { key: string; total: number; ids: string[]; /** 単元の 題(ids と 同じ じゅん。「○○を おえて ふえたよ」に 出す) */ titles: string[] };

export function gradeAreas(g: Grade): Area[] {
  const out: Area[] = gradeCourses(g)
    .filter((c) => c.units.length > 0)
    .map((c) => ({ key: c.key, total: c.units.length, ids: c.units.map((u) => `${c.slug}/${u.slug}`), titles: c.units.map((u) => u.title) }));
  const scenes = bamenOf(g);
  if (scenes.length > 0) out.push({ key: "bamen", total: scenes.length, ids: scenes.map((b) => `bamen/${b.slug}`), titles: scenes.map((b) => b.title) });
  return out;
}
