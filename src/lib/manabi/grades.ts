import type { Course } from "./types";
import { courses } from "./courses";
import { GRADE_COUNT } from "./kanji-grades";

/*
 * 学年ごとの 入口(/manabi/nen/1〜6)の データ。
 * 教科の ならびは 小学校学習指導要領(平成29年告示)第1章 第2の3(2)の 教科の 順。
 * まだ ない 教科は「じゅんびちゅう」として 出す(courses に 足すと 自動で ひらく)。
 */
export type Grade = 1 | 2 | 3 | 4 | 5 | 6;
export const GRADES: Grade[] = [1, 2, 3, 4, 5, 6];

export type Subject = { key: string; kana: string; mark: string };

const S = {
  kokugo: { key: "kokugo", kana: "こくご", mark: "国" },
  shakai: { key: "shakai", kana: "しゃかい", mark: "社" },
  sansu: { key: "sansu", kana: "さんすう", mark: "算" },
  rika: { key: "rika", kana: "りか", mark: "理" },
  seikatsu: { key: "seikatsu", kana: "せいかつ", mark: "生" },
  ongaku: { key: "ongaku", kana: "おんがく", mark: "音" },
  zuko: { key: "zuko", kana: "ずこう", mark: "図" },
  katei: { key: "katei", kana: "かてい", mark: "家" },
  taiiku: { key: "taiiku", kana: "たいいく", mark: "体" },
  gaikoku: { key: "gaikoku", kana: "えいご", mark: "英" },
  doutoku: { key: "doutoku", kana: "どうとく", mark: "道" },
} satisfies Record<string, Subject>;

/** 学年ごとに 習う 教科(3・4年の えいごは 外国語活動) */
export const SUBJECTS: Record<Grade, Subject[]> = {
  1: [S.kokugo, S.sansu, S.seikatsu, S.ongaku, S.zuko, S.taiiku, S.doutoku],
  2: [S.kokugo, S.sansu, S.seikatsu, S.ongaku, S.zuko, S.taiiku, S.doutoku],
  3: [S.kokugo, S.shakai, S.sansu, S.rika, S.ongaku, S.zuko, S.taiiku, S.gaikoku, S.doutoku],
  4: [S.kokugo, S.shakai, S.sansu, S.rika, S.ongaku, S.zuko, S.taiiku, S.gaikoku, S.doutoku],
  5: [S.kokugo, S.shakai, S.sansu, S.rika, S.ongaku, S.zuko, S.katei, S.taiiku, S.gaikoku, S.doutoku],
  6: [S.kokugo, S.shakai, S.sansu, S.rika, S.ongaku, S.zuko, S.katei, S.taiiku, S.gaikoku, S.doutoku],
};

/** 土台の 教科(指導要領どおり) */
export function gradeCourses(g: Grade): Course[] {
  return courses.filter((c) => c.grade === g && !c.extra);
}

/** 市独自の 上乗せ「3つの ちから」(docs/manabi-3chikara.md) */
export function chikaraCourses(g: Grade): Course[] {
  return courses.filter((c) => c.grade === g && c.extra);
}

export function kanjiHref(g: Grade) {
  return g === 1 ? "/manabi/kanji" : `/manabi/kanji/${g}`;
}

export function kanjiCount(g: Grade) {
  return GRADE_COUNT[g];
}

/** 学年の カードに 出す 一言(ひらける もの) */
export function gradeSummary(g: Grade): string {
  const cs = gradeCourses(g);
  if (cs.length >= 3) return `${cs.length}きょうか`;
  return [...cs.map((c) => c.subjectKana), "かんじ"].join("・");
}

export function isGrade(n: number): n is Grade {
  return Number.isInteger(n) && n >= 1 && n <= 6;
}
