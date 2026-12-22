/*
 * 学年の ない「はらっぱの みち」(設計案: 学年のない道の設計案、2026-12-18 たか「やってみよう」)。
 * 1年から 6年までの 教科を、学年で 区切らず 1本の みちに つなぐ。学年は みちの 上の 看板だけ。
 * - 子どもが 歩くのは いつも 1本道。どこからでも 進めて、もどれる(鍵は ない)
 * - 単元の 入口は なぞ(Unit.toi)。「もう わかる」なら たしかめの 問題で とびこえる(progress.ts markTobi)
 * - 単元の URL・きろくは 学年の 教科の まま(sansu2/... )。みちは それを ならべかえて 見せる だけ
 * 1本目は さんすう。12/19 たか「全部の みちを 学年またぎに」で ほかの 教科も 足した(学年の ページの 教科は みちへ つなぐ)。
 * せいかつは 1・2年だけの みち(3年からは りか・しゃかいの みちが ある)。
 */
export type Road = {
  key: "sansu" | "kokugo" | "seikatsu" | "rika" | "shakai" | "eigo" | "doutoku" | "katei" | "ongaku" | "zuko" | "taiiku";
  /** 子どもに 見せる 名前。トップの みちカード(sitemap.ts)と 同じ 書き方(漢字+ふりがな)に そろえる。入口と ページで 名前を かえない */
  name: string;
  /** つなぐ 学年の 教科(学年の じゅん) */
  courses: string[];
  /** まとめた 教科(matome.ts)から、この 教科の 単元だけ とる(元の 教科の key)。ない ときは ぜんぶ */
  subj?: string[];
};

const nen = (s: string, from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => `${s}${from + i}`);
export const ROADS: Road[] = [
  { key: "sansu", name: "算数{さんすう}の みち", courses: nen("sansu", 1, 6) },
  { key: "kokugo", name: "国語{こくご}の みち", courses: nen("kokugo", 1, 6) },
  // 1・2年の「せいかつ」には 音楽・図工を まとめて 季節の 順に まぜて いる(matome.ts)。みちでは 教科ごとに 分ける(たか 12/19「生活の道が めちゃくちゃ」)
  { key: "seikatsu", name: "生活{せいかつ}の みち", courses: nen("seikatsu", 1, 2), subj: ["seikatsu"] },
  { key: "rika", name: "理科{りか}の みち", courses: nen("rika", 3, 6) },
  { key: "shakai", name: "社会{しゃかい}の みち", courses: nen("shakai", 3, 6) },
  { key: "eigo", name: "英語{えいご}の みち", courses: nen("gaikoku", 3, 6) },
  { key: "doutoku", name: "道徳{どうとく}の みち", courses: nen("doutoku", 1, 6) },
  { key: "katei", name: "家庭{かてい}の みち", courses: nen("katei", 5, 6) },
  { key: "ongaku", name: "音楽{おんがく}の みち", courses: [...nen("seikatsu", 1, 2), ...nen("jitsugi", 3, 6)], subj: ["ongaku"] },
  { key: "zuko", name: "図工{ずこう}の みち", courses: [...nen("seikatsu", 1, 2), ...nen("jitsugi", 3, 6)], subj: ["zuko"] },
  { key: "taiiku", name: "体育{たいいく}の みち", courses: nen("jitsugi", 3, 6), subj: ["taiiku"] },
];

/** この 学年の 教科が 入って いる みち(ぜんぶ) */
export const roadsOfCourse = (course: string) => ROADS.filter((r) => r.courses.includes(course));
/** この 学年の 教科の おもな みち。まとめた 教科(おんがく・ずこう・たいいく)は 1つに 決まらないので なし */
export const roadOfCourse = (course: string) => (course.startsWith("jitsugi") ? undefined : roadsOfCourse(course)[0]);
/** 学年の ページから みちへ(その 学年の ところから はじめる。まだ はじめて いない 子だけ) */
export const roadFrom = (r: Road, course: string) => `${roadPath(r)}?kara=${course}`;

/**
 * 学年の 教科の もくじ(/manabi/sansu1 など)から みちへの 転送(next.config.ts)。12/19 サイトマップ: もくじは 中継だけの ページに なって いたので なくす。
 * みちが 1つに 決まる 教科だけ(まとめた 教科は 単元ごとに みちが ちがうので、もくじを のこす)
 */
export const COURSE_TO_ROAD: { course: string; road: Road["key"] }[] = ROADS.filter((r) => !r.subj).flatMap((r) =>
  r.courses.filter((c) => ROADS.filter((x) => x.courses.includes(c)).length === 1).map((course) => ({ course, road: r.key })),
);

/**
 * 学年×教科の もくじは つくらない(12/20 たか「学年を選んだら、つながった道のその学年相当の場所に飛べばいい」)。
 * 教科の ページ /manabi/<course> は すべて 転送する。まとめた教科(生活1・2=せいかつ、実技3〜6=音楽・図工・体育の3本)は
 * 生活は せいかつの みちへ、実技は みちが3本あるので その学年の ページ(3本の みちが ならぶ)へ。
 */
export const COURSE_REDIRECTS: { course: string; to: string }[] = [
  ...COURSE_TO_ROAD.map(({ course, road }) => ({ course, to: `/manabi/michi/${road}?kara=${course}` })),
  ...nen("seikatsu", 1, 2).map((course) => ({ course, to: `/manabi/michi/seikatsu?kara=${course}` })),
  ...nen("jitsugi", 3, 6).map((course) => ({ course, to: `/manabi/nen/${course.slice(-1)}` })),
];

export const findRoad = (key: string) => ROADS.find((r) => r.key === key);
export const roadPath = (r: Road) => `/manabi/michi/${r.key}`;
/** 単元の たしかめ(とびこえ)の ページ */
export const tashikamePath = (r: Road, course: string, unit: string) => `${roadPath(r)}/tashikame/${course}/${unit}`;

/** みちから 単元を ひらいた とき、おわりの「みちに もどる」を みちへ むける(タブを とじるまで) */
export const FROM = "manabi:michi-from";
/** はじめに こたえた 学年(みちの どこから 始めるか。1回だけ 聞く) */
export const startKey = (r: Road) => `manabi:michi-start:${r.key}`;

export function setFrom(r: Road) {
  try {
    window.sessionStorage.setItem(FROM, r.key);
  } catch {
    /* のこせなくても 学習は できる */
  }
}

