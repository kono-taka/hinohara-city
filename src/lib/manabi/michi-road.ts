/*
 * 学年の ない「はらっぱの みち」(設計案: 学年のない道の設計案、2026-12-18 たか「やってみよう」)。
 * 1年から 6年までの 教科を、学年で 区切らず 1本の みちに つなぐ。学年は みちの 上の 看板だけ。
 * - 子どもが 歩くのは いつも 1本道。どこからでも 進めて、もどれる(鍵は ない)
 * - 単元の 入口は なぞ(Unit.toi)。「もう わかる」なら たしかめの 問題で とびこえる(progress.ts markTobi)
 * - 単元の URL・きろくは 学年の 教科の まま(sansu2/... )。みちは それを ならべかえて 見せる だけ
 * 1本目は さんすう。ほかの 教科は 同じ 形で ROADS に 足す。
 */
export type Road = {
  key: "sansu";
  /** 子どもに 見せる 名前(学校の 教科名。12/18 たかカード決定「さんすうの みち」) */
  name: string;
  /** つなぐ 学年の 教科(学年の じゅん) */
  courses: string[];
};

export const ROADS: Road[] = [{ key: "sansu", name: "さんすうの みち", courses: ["sansu1", "sansu2", "sansu3", "sansu4", "sansu5", "sansu6"] }];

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

