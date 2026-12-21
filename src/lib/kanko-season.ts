// 観光スポットの「いつ行くとよいか」は、ここ1か所に置く。
// /kanko の「いつ行く？」と、スポット一覧の「期間」は、どちらもここを読む。
// 時期は各スポットのページに書いてあることだけを写す(新しい事実は足さない)。年によって前後するので「例年の目安」と出す。
// 行事は src/lib/events.ts を読む(ここには書かない)。

export type KankoSpotId = "alps" | "onsen" | "valley" | "ruins" | "biwa" | "tanada" | "park";

/** スポット一覧に出す「期間」の文 */
export const spotPeriod: Record<KankoSpotId, string> = {
  alps: "ハイキングシーズン：通年（春・秋が最適）",
  onsen: "通年営業（旅館6軒・日帰り施設2か所）",
  valley: "紅葉見頃：10月中旬〜11月上旬",
  ruins: "史跡公園：4月〜11月（無料）",
  biwa: "ぽんなわびわ：5月上旬〜下旬　房州びわ：6月上旬〜下旬",
  tanada: "水張り見頃：5月上旬　稲刈り：9月下旬",
  park: "桜の見頃：4月中旬（例年）",
};

export type SeasonItem = {
  spot: KankoSpotId;
  name: string; // 場所の名前
  what: string; // その時期にあること
  when: string; // 時期の目安
  months: number[]; // 当たる月
  href?: string;
};

/** 季節の見どころ(その月にいちばんの楽しみがあるもの) */
export const seasonal: SeasonItem[] = [
  { spot: "park", name: "中央公園・市民の森", what: "桜並木（約300本）", when: "4月中旬", months: [4] },
  { spot: "biwa", name: "びわ狩り観光農園", what: "ぽんなわびわ狩り", when: "5月上旬〜下旬", months: [5], href: "/kanko/biwa" },
  { spot: "tanada", name: "白嶺の棚田", what: "春の水張り", when: "5月上旬", months: [5], href: "/kanko/bunka" },
  { spot: "biwa", name: "びわ狩り観光農園", what: "房州びわ狩り", when: "6月上旬〜下旬", months: [6], href: "/kanko/biwa" },
  { spot: "alps", name: "日野原アルプス", what: "房総の山野草", when: "6月下旬〜7月", months: [6, 7], href: "/kanko/alps" },
  { spot: "tanada", name: "白嶺の棚田", what: "稲刈り・黄金色の稲穂", when: "9月下旬", months: [9], href: "/kanko/bunka" },
  { spot: "valley", name: "原野川渓谷", what: "紅葉", when: "10月中旬〜11月上旬", months: [10, 11], href: "/kanko/hiking" },
];

/** 開いている期間があるもの(見どころではなく、行ける時期) */
export const openSeason: SeasonItem[] = [
  { spot: "ruins", name: "下原遺跡（縄文時代）", what: "史跡公園が開いています", when: "4月〜11月", months: [4, 5, 6, 7, 8, 9, 10, 11] },
];

/** 一年じゅう行けるもの */
export const allYear: SeasonItem[] = [
  { spot: "onsen", name: "白嶺温泉郷", what: "温泉・宿泊", when: "通年営業", months: [], href: "/kanko/onsen" },
  { spot: "alps", name: "日野原アルプス", what: "ハイキング（春・秋が最適）", when: "通年", months: [], href: "/kanko/hiking" },
];

export function seasonOfMonth(month: number) {
  return {
    seasonal: seasonal.filter((s) => s.months.includes(month)),
    open: openSeason.filter((s) => s.months.includes(month)),
    allYear,
  };
}
