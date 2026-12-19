/*
 * サイトマップの 単元 → みち の 表(サーバーだけで 作って、ヘッダーに わたす)。正本の きまりは sitemap.ts。
 * まとめた 教科(生活1・2年に 音楽・図工、3〜6年の 音楽・図工・体育)は 単元ごとに みちが ちがうので、単元ごとに もつ。
 */
import { courses, findCourse } from "./courses";
import { BAMEN, bamenHome } from "./bamen";
import { ROADS, findRoad, roadsOfCourse } from "./michi-road";
import { roadNazoList } from "./michi-nazo-list";
import { unitPhoto } from "./unit-card";
import type { MichiItem, SiteCtx } from "./sitemap";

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

/** みちカードの 写真(みちの はじめ・まん中・おわりの ほうから 3まい)。1画面に 同じ 写真を 2回 出さない(12/19 国語と 生活の 1まいめが 同じ だった) */
export function michiPhotos(items: MichiItem[], avoid: string[] = []): Record<string, string[]> {
  const pool = (it: MichiItem): string[] => {
    const road = it.road ? findRoad(it.road) : it.key === "hanasou" ? findRoad("eigo") : undefined;
    const list = road
      ? roadNazoList(road).map((x) => x.photo)
      : (() => {
          const c = findCourse(it.key);
          return c ? c.units.map((u) => unitPhoto(c.slug, u)) : [];
        })();
    const ok = list.filter((x): x is string => !!x);
    return it.key === "hanasou" ? ok.reverse() : ok;
  };
  const used = new Set<string>(avoid);
  const out: Record<string, string[]> = {};
  for (const it of items) {
    const ps = pool(it);
    const pick: string[] = [];
    for (const f of [0.12, 0.45, 0.85]) {
      // 目あての ところから 先へ さがして、まだ 出して いない 写真を とる
      const start = Math.floor(ps.length * f);
      const p = [...ps.slice(start), ...ps.slice(0, start)].find((x) => !used.has(x) && !pick.includes(x));
      if (p) pick.push(p);
    }
    pick.forEach((p) => used.add(p));
    out[it.key] = pick;
  }
  return out;
}
