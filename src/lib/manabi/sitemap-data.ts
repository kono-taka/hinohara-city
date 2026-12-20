/*
 * サイトマップの 単元 → みち の 表(サーバーだけで 作って、ヘッダーに わたす)。正本の きまりは sitemap.ts。
 * まとめた 教科(生活1・2年に 音楽・図工、3〜6年の 音楽・図工・体育)は 単元ごとに みちが ちがうので、単元ごとに もつ。
 */
import { courses } from "./courses";
import { BAMEN, bamenHome } from "./bamen";
import { ROADS, roadsOfCourse } from "./michi-road";
import type { SiteCtx } from "./sitemap";

let memo: SiteCtx | undefined;

export function siteCtx(): SiteCtx {
  if (memo) return memo;
  const courseRoad: Record<string, string> = {};
  const unitRoad: Record<string, string> = {};
  for (const c of courses) {
    if (c.extra) continue;
    const rs = roadsOfCourse(c.slug);
    if (rs.length === 1 && !rs[0].subj) {
      courseRoad[c.slug] = rs[0].key;
      continue;
    }
    for (const u of c.units) {
      const k = u.kara ?? c.key;
      const r = rs.find((x) => !x.subj || x.subj.includes(k)) ?? rs[0];
      if (r) unitRoad[`${c.slug}/${u.slug}`] = r.key;
    }
  }
  const bamenRoad: Record<string, string> = {};
  for (const b of BAMEN) {
    const home = bamenHome(b);
    const r = courseRoad[home] ?? roadsOfCourse(home)[0]?.key ?? ROADS[0].key;
    bamenRoad[b.slug] = r;
  }
  memo = { courseRoad, unitRoad, bamenRoad, extra: courses.filter((c) => c.extra).map((c) => c.slug) };
  return memo;
}
