/*
 * みちに ならべる 単元(サーバーだけで 使う。michi-road.ts は 画面からも 読むので 単元の データを 入れない)。
 * まとめた 教科(matome.ts)は、みちの subj に 合う 単元だけ とる(せいかつの みちに 音楽を まぜない)。
 */
import { findCourse } from "./courses";
import type { Road } from "./michi-road";
import type { Course } from "./types";

const memo = new Map<string, Course | undefined>();

/** みちの 中の 学年の 教科(単元を しぼった もの) */
export function roadCourse(r: Road, slug: string): Course | undefined {
  const k = `${r.key}:${slug}`;
  if (!memo.has(k)) {
    const c = findCourse(slug);
    memo.set(k, c && r.subj ? { ...c, units: c.units.filter((u) => r.subj!.includes(u.kara ?? c.key)) } : c);
  }
  return memo.get(k);
}

/** みちの 学年の 教科(単元の ない ものは のぞく) */
export const roadCourses = (r: Road): Course[] => r.courses.map((s) => roadCourse(r, s)).filter((c): c is Course => !!c && c.units.length > 0);
