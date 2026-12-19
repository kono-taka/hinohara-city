import type { Course } from "./types";
import { courses } from "./courses";
import { GRADE_COUNT } from "./kanji-grades";

/*
 * 学年ごとの 入口(/manabi/nen/1〜6)の データ。
 * 教科の ならびは 小学校学習指導要領(平成29年告示)第1章 第2の3(2)の 教科の 順。
 * まだ ない 教科は「じゅんびちゅう」として 出す(courses に 足すと 自動で ひらく)。
 */
import { MICHI_GROUPS } from "./sitemap";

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
  zuko: { key: "zuko", kana: "ずがこうさく", mark: "図" },
  katei: { key: "katei", kana: "かてい", mark: "家" },
  taiiku: { key: "taiiku", kana: "たいいく", mark: "体" },
  gaikoku: { key: "gaikoku", kana: "えいご", mark: "英" },
  doutoku: { key: "doutoku", kana: "どうとく", mark: "道" },
  // 音楽・図工・体育を まとめた 教科(3年から。matome.ts)。色と アイコンは 音楽の ものを 使う
  jitsugi: { key: "ongaku", kana: "おんがく・ずこう・たいいく", mark: "音" },
} satisfies Record<string, Subject>;

/** 学年ごとに 習う 教科(3・4年の えいごは 外国語活動) */
export const SUBJECTS: Record<Grade, Subject[]> = {
  // 単元の 少ない 教科は まとめた(matome.ts): 1・2年は 生活・音楽・図工・体育 →せいかつ、3年からは 音楽・図工・体育 → 1つ
  1: [S.kokugo, S.sansu, S.seikatsu, S.doutoku],
  2: [S.kokugo, S.sansu, S.seikatsu, S.doutoku],
  3: [S.kokugo, S.shakai, S.sansu, S.rika, S.jitsugi, S.gaikoku, S.doutoku],
  4: [S.kokugo, S.shakai, S.sansu, S.rika, S.jitsugi, S.gaikoku, S.doutoku],
  5: [S.kokugo, S.shakai, S.sansu, S.rika, S.katei, S.jitsugi, S.gaikoku, S.doutoku],
  6: [S.kokugo, S.shakai, S.sansu, S.rika, S.katei, S.jitsugi, S.gaikoku, S.doutoku],
};

/** 土台の 教科(指導要領どおり) */
export function gradeCourses(g: Grade): Course[] {
  return courses.filter((c) => c.grade === g && !c.extra);
}


export function kanjiHref(g: Grade) {
  return g === 1 ? "/manabi/kanji" : `/manabi/kanji/${g}`;
}

export function kanjiCount(g: Grade) {
  return GRADE_COUNT[g];
}

/** 学年の カードに 出す 一言(ひらける もの) */
/** 学年の ボタンの 1行。押した 先(学年の ページ)に ならぶ 教科の みちの 数と そろえる(12/19 子ども役レビュー「4きょうか なのに 5こ ある」) */
export function gradeSummary(g: Grade): string {
  const n = MICHI_GROUPS.find((x) => x.key === "kyouka")!.items.filter((x) => x.grades.includes(g)).length;
  return `${n}きょうか`;
}

export function isGrade(n: number): n is Grade {
  return Number.isInteger(n) && n >= 1 && n <= 6;
}
