import type { Course, Unit } from "./types";
import { CLOSED } from "./taiken";
import { MATOME, matomeId } from "./matome";
import { sansu1 } from "./sansu1";
import { kokugo1 } from "./kokugo1";
import { seikatsu1 } from "./seikatsu1";
import { ongaku1 } from "./ongaku1";
import { zuko1 } from "./zuko1";
import { taiiku1 } from "./taiiku1";
import { doutoku1 } from "./doutoku1";
import { sansu2 } from "./sansu2";
import { sansu3 } from "./sansu3";
import { sansu4 } from "./sansu4";
import { sansu5 } from "./sansu5";
import { sansu6 } from "./sansu6";
import { okane } from "./okane";
import { joho } from "./joho";
import { kokugo2 } from "./kokugo2";
import { seikatsu2 } from "./seikatsu2";
import { ongaku2 } from "./ongaku2";
import { zuko2 } from "./zuko2";
import { taiiku2 } from "./taiiku2";
import { doutoku2 } from "./doutoku2";
import { kokugo3 } from "./kokugo3";
import { shakai3 } from "./shakai3";
import { rika3 } from "./rika3";
import { ongaku3 } from "./ongaku3";
import { zuko3 } from "./zuko3";
import { taiiku3 } from "./taiiku3";
import { gaikoku3 } from "./gaikoku3";
import { doutoku3 } from "./doutoku3";
import { kokugo4 } from "./kokugo4";
import { shakai4 } from "./shakai4";
import { rika4 } from "./rika4";
import { ongaku4 } from "./ongaku4";
import { zuko4 } from "./zuko4";
import { taiiku4 } from "./taiiku4";
import { gaikoku4 } from "./gaikoku4";
import { doutoku4 } from "./doutoku4";
import { kokugo5 } from "./kokugo5";
import { shakai5 } from "./shakai5";
import { rika5 } from "./rika5";
import { ongaku5 } from "./ongaku5";
import { zuko5 } from "./zuko5";
import { katei5 } from "./katei5";
import { taiiku5 } from "./taiiku5";
import { gaikoku5 } from "./gaikoku5";
import { doutoku5 } from "./doutoku5";
import { kokugo6 } from "./kokugo6";
import { shakai6 } from "./shakai6";
import { rika6 } from "./rika6";
import { ongaku6 } from "./ongaku6";
import { zuko6 } from "./zuko6";
import { katei6 } from "./katei6";
import { taiiku6 } from "./taiiku6";
import { gaikoku6 } from "./gaikoku6";
import { doutoku6 } from "./doutoku6";
import { withHints } from "./hints";

/*
 * まなびのはらっぱ の 教科の一覧。ならびは 時間割の ならび(指導要領の教科の順)。
 * 新しい教科・学年は ここに足すと、もくじ・単元ページが自動でできる。
 */
/** 体験で 学ぶ 単元は 閉じる(taiken.ts)。閉じた 単元は closedUnits に うつし、のこりの 番号を 1から ふりなおす */
function close(c: Course): Course {
  const shut = CLOSED[c.slug];
  if (!shut) return c;
  return {
    ...c,
    units: c.units.filter((u) => !shut.includes(u.slug)).map((u, i) => ({ ...u, no: i + 1 })),
    closedUnits: c.units.filter((u) => shut.includes(u.slug)),
  };
}

/** まとめた 教科の 入口の ことば(元の 教科を 土台に しない もの は key や 名前も ここで きめる) */
const MATOME_META: Record<string, Partial<Course>> = {
  seikatsu1: { lead: "がっこう・きせつ・いきもの・まち。おとや いろの ふしぎも。からだぜんたいで まなぼう。" },
  seikatsu2: { lead: "やさい・いきもの・まち・おもちゃ・おと・いろ。2ねんせいは じぶんで かんがえて やって みよう。" },
  jitsugi3: { lead: "音ぷとリズム、色づくりと作品の見方、けんこうな生活。聞いて、見て、くらべよう。" },
  jitsugi4: { lead: "音の強弱と日本の音楽、作品の見方、体の育ち方。聞いて、見て、たしかめよう。" },
  jitsugi5: { lead: "和音と楽器の音色、色の組み合わせと遠近、心の健康とけがの防止。" },
  jitsugi6: { lead: "雅楽と世界の音楽、日本の美術、命を守る水泳と病気の予防。" },
};

/**
 * 単元の 少ない 教科を 1つに まとめる(matome.ts)。
 * 単元は きめた ならび(なければ 学期の 順)に して、番号を 1から ふりなおす。
 */
function matome(into: string, from: Course[], order?: string[]): Course {
  const srcs = from.map(close);
  const move = (c: Course) => (u: Unit): Unit => ({ ...u, kara: c.key, slug: matomeId(`${c.slug}/${u.slug}`).split("/")[1] });
  const pool = new Map<string, Unit>(srcs.flatMap((c) => c.units.map((u) => [`${c.slug}/${u.slug}`, move(c)(u)] as [string, Unit])));
  const ids = order ?? [...pool.entries()].sort(([, a], [, b]) => a.term - b.term).map(([id]) => id);
  const left = [...pool.keys()].filter((id) => !ids.includes(id));
  const missing = ids.filter((id) => !pool.has(id));
  if (left.length || missing.length) throw new Error(`matome.ts の order と 単元が あわない(${into}): 足りない ${left.join(", ")} / ない ${missing.join(", ")}`);
  const slugs = ids.map((id) => pool.get(id)!.slug);
  const dup = slugs.filter((x, i) => slugs.indexOf(x) !== i);
  if (dup.length) throw new Error(`まとめた ${into} で 単元の 名前が かさなる: ${dup.join(", ")}(matome.ts の MATOME_RENAME へ)`);
  const base = srcs[0];
  const own = base.slug === into;
  return {
    ...base,
    ...(own ? {} : {
      slug: into,
      subject: srcs.map((c) => c.subject).join("・"),
      subjectKana: srcs.map((c) => c.subjectKana.replace("ずがこうさく", "ずこう")).join("・"),
      labels: undefined,
    }),
    csTitle: `${srcs.map((c) => c.subject).join("・")} ${base.csTitle.split(" ").slice(1).join(" ")}`,
    standardHours: srcs.reduce((a, c) => a + c.standardHours, 0),
    cs: Object.assign({}, ...srcs.map((c) => c.cs)),
    units: ids.map((id, i) => ({ ...pool.get(id)!, no: i + 1 })),
    closedUnits: srcs.flatMap((c) => (c.closedUnits ?? []).map(move(c))),
    ...MATOME_META[into],
  };
}

const raw: Course[] = [kokugo1, sansu1, seikatsu1, ongaku1, zuko1, taiiku1, doutoku1, kokugo2, sansu2, seikatsu2, ongaku2, zuko2, taiiku2, doutoku2, kokugo3, shakai3, sansu3, rika3, ongaku3, zuko3, taiiku3, gaikoku3, doutoku3, kokugo4, shakai4, sansu4, rika4, ongaku4, zuko4, taiiku4, gaikoku4, doutoku4, kokugo5, shakai5, sansu5, rika5, ongaku5, zuko5, katei5, taiiku5, gaikoku5, doutoku5, kokugo6, shakai6, sansu6, rika6, ongaku6, zuko6, katei6, taiiku6, gaikoku6, doutoku6, okane, joho];

/** まとめた 教科は、元の 教科の うち いちばん はじめの 場所に 1つ 置く */
const all: Course[] = raw.flatMap((c) => {
  const m = MATOME.find((x) => x.from.includes(c.slug));
  if (!m) return [c];
  if (m.from[0] !== c.slug) return [];
  return [matome(m.into, m.from.map((s) => raw.find((x) => x.slug === s)!), m.order)];
});

export const courses: Course[] = all.map((c0) => {
  const c = close(c0);
  return { ...c, units: c.units.map((u) => withHints(`${c.slug}/${u.slug}`, u)) };
});

export function findCourse(slug: string) {
  return courses.find((c) => c.slug === slug);
}

export function findCourseUnit(course: string, unit: string) {
  const c = findCourse(course);
  const u = c?.units.find((x) => x.slug === unit);
  return c && u ? { c, u } : undefined;
}
