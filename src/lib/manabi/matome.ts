/*
 * 単元の 少ない 教科を まとめる(2026-12-18 たか決定「すくないやつ まとめちゃお」)。
 *
 * 体験で 学ぶ 単元を 閉じた(taiken.ts)ので、音楽・図工・体育は 1学年 0〜4単元しか のこって いない。
 * 教科の カードを ならべても 中みが うすいので、まとめて 1つの 入口に する。
 *   - 1・2年: 生活・音楽・図工・体育 →「せいかつ」。1・2年は 教科の 区切りより 季節や くらしの 流れの ほうが わかりやすい。
 *     単元は 1年の 季節の 流れに ならべる(体育は 単元0。運動の お手本の しょうかいを 入口に うつした)。
 *   - 3〜6年: 音楽・図工・体育(保健) →「おんがく・ずこう・たいいく」。学期の 順に ならべる。
 * 単元の データは 元の ファイル(ongaku1.ts など)に 置いたまま。下の 学年の cs を 上の 学年が 使う しくみも そのまま。
 * 元の URL(/manabi/ongaku1/haku など)は、まとめた 先へ 転送する(next.config.ts)。進みぐあいの きろくも 読む ときに うつす(progress.ts)。
 *
 * この ファイルは next.config.ts と progress.ts からも 読むので、ほかの ファイルを import しない。
 */

export type Matome = {
  /** まとめた 先の 教科の slug(from の 1つめと 同じ なら、その 教科を 土台に する) */
  into: string;
  /** まとめる 元の 教科 */
  from: string[];
  /** ならび。元の「教科/単元」で 書く。ない ときは 学期の 順(同じ 学期は from の 順) */
  order?: string[];
};

export const MATOME: Matome[] = [
  {
    into: "seikatsu1",
    from: ["seikatsu1", "ongaku1", "zuko1", "taiiku1"],
    order: [
      "seikatsu1/gakkou-tanken",
      "seikatsu1/tsuugakuro",
      "ongaku1/haku",
      "ongaku1/rizumu",
      "seikatsu1/asagao",
      "seikatsu1/natsu",
      "zuko1/iro-wo-mazeru",
      "zuko1/narabete",
      "seikatsu1/ikimono",
      "ongaku1/gakki-no-oto",
      "seikatsu1/aki",
      "seikatsu1/ouchi-no-shigoto",
      "seikatsu1/machi-tanken",
      "seikatsu1/fuyu",
      "ongaku1/kansho",
      "zuko1/kansho",
      "seikatsu1/dekiru-you-ni",
    ],
  },
  {
    into: "seikatsu2",
    from: ["seikatsu2", "ongaku2", "zuko2", "taiiku2"],
    order: [
      "seikatsu2/yasai-sodate",
      "ongaku2/oto-no-takasa",
      "seikatsu2/machi-tanken-2",
      "zuko2/enogu",
      "seikatsu2/ikimono-kau",
      "ongaku2/yobikake",
      "seikatsu2/ugoku-omocha",
      "zuko2/hikari-iro",
      "seikatsu2/minna-no-basho",
      "ongaku2/youso-wo-kiku",
      "seikatsu2/fuyu-2",
      "zuko2/machi-no-katachi",
      "seikatsu2/annai-1nensei",
      "seikatsu2/ookiku-natta",
    ],
  },
  { into: "jitsugi3", from: ["ongaku3", "zuko3", "taiiku3"] },
  { into: "jitsugi4", from: ["ongaku4", "zuko4", "taiiku4"] },
  { into: "jitsugi5", from: ["ongaku5", "zuko5", "taiiku5"] },
  { into: "jitsugi6", from: ["ongaku6", "zuko6", "taiiku6"] },
];

/** 名前が かさなる 単元だけ、まとめた 先で 名前を かえる(元の「教科/単元」→ 新しい 単元の slug) */
export const MATOME_RENAME: Record<string, string> = {
  "ongaku1/kansho": "kiite-tanoshimou",
  "zuko1/kansho": "sakuhin-wo-miyou",
  "ongaku4/kanshou-4": "ongaku-kanshou-4",
  "zuko4/kanshou-4": "e-kanshou-4",
};

/** 元の 教科 → まとめた 先の 教科(まとめて いなければ そのまま) */
export function matomeCourse(course: string): string {
  return MATOME.find((m) => m.from.includes(course))?.into ?? course;
}

/** 元の「教科/単元」→ まとめた 先の「教科/単元」 */
export function matomeId(id: string): string {
  const [course, unit] = id.split("/");
  return `${matomeCourse(course)}/${MATOME_RENAME[id] ?? unit}`;
}
