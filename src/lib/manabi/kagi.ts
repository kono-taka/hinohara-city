/*
 * きろくの かぎ(合いことば)。絵 4まい + すうじ 2けた。
 * 64まいの 絵から 4まい(64×64×64×64)× 00〜99 = 約17億とおり。サイトが くじびきで 作る(自分では えらばない)。
 * 絵の ならびを かえると 前の かぎが つかえなく なるので、KAGI_E の じゅんばんは かえない(足すときも 64 の まま)。
 */

/** 8つの なかまに 8まいずつ。e は Illust の 名前(KagiPic が 描く) */
export const KAGI_ROWS: { name: string; e: { id: string; yomi: string }[] }[] = [
  { name: "どうぶつ", e: [
    { id: "dog", yomi: "いぬ" }, { id: "cat", yomi: "ねこ" }, { id: "rabbit", yomi: "うさぎ" }, { id: "bear", yomi: "くま" },
    { id: "panda", yomi: "パンダ" }, { id: "pig", yomi: "ぶた" }, { id: "k-hiyoko", yomi: "ひよこ" }, { id: "k-kaeru", yomi: "かえる" },
  ] },
  { name: "いきもの・くさき", e: [
    { id: "fish", yomi: "さかな" }, { id: "k-kame", yomi: "かめ" }, { id: "bug", yomi: "むし" }, { id: "flower", yomi: "はな" },
    { id: "asagao", yomi: "あさがお" }, { id: "tree", yomi: "き" }, { id: "leaf", yomi: "はっぱ" }, { id: "k-kinoko", yomi: "きのこ" },
  ] },
  { name: "そら・しぜん", e: [
    { id: "sun", yomi: "たいよう" }, { id: "k-tsuki", yomi: "つき" }, { id: "star", yomi: "ほし" }, { id: "k-kumo", yomi: "くも" },
    { id: "k-niji", yomi: "にじ" }, { id: "k-yama", yomi: "やま" }, { id: "snowman", yomi: "ゆきだるま" }, { id: "donguri", yomi: "どんぐり" },
  ] },
  { name: "くだもの・やさい", e: [
    { id: "apple", yomi: "りんご" }, { id: "orange", yomi: "みかん" }, { id: "banana", yomi: "バナナ" }, { id: "k-ichigo", yomi: "いちご" },
    { id: "k-budou", yomi: "ぶどう" }, { id: "k-suika", yomi: "すいか" }, { id: "k-tomato", yomi: "トマト" }, { id: "k-ninjin", yomi: "にんじん" },
  ] },
  { name: "たべもの", e: [
    { id: "onigiri", yomi: "おにぎり" }, { id: "bread", yomi: "パン" }, { id: "bento", yomi: "おべんとう" }, { id: "k-tamago", yomi: "たまご" },
    { id: "candy", yomi: "あめ" }, { id: "juice", yomi: "ジュース" }, { id: "k-koppu", yomi: "コップ" }, { id: "heart", yomi: "ハート" },
  ] },
  { name: "のりもの・たてもの", e: [
    { id: "car", yomi: "くるま" }, { id: "k-fune", yomi: "ふね" }, { id: "k-densha", yomi: "でんしゃ" }, { id: "k-hikouki", yomi: "ひこうき" },
    { id: "k-jitensha", yomi: "じてんしゃ" }, { id: "k-roketto", yomi: "ロケット" }, { id: "home", yomi: "いえ" }, { id: "school", yomi: "がっこう" },
  ] },
  { name: "みのまわり", e: [
    { id: "bag", yomi: "かばん" }, { id: "k-boushi", yomi: "ぼうし" }, { id: "k-kutsu", yomi: "くつ" }, { id: "umbrella", yomi: "かさ" },
    { id: "k-kagi", yomi: "かぎ" }, { id: "k-tokei", yomi: "とけい" }, { id: "book", yomi: "ほん" }, { id: "notebook", yomi: "ノート" },
  ] },
  { name: "がっこう・あそび", e: [
    { id: "pencil", yomi: "えんぴつ" }, { id: "crayon", yomi: "クレヨン" }, { id: "scissors", yomi: "はさみ" }, { id: "ball", yomi: "ボール" },
    { id: "drum", yomi: "たいこ" }, { id: "note", yomi: "おんぷ" }, { id: "tablet", yomi: "タブレット" }, { id: "isu", yomi: "いす" },
  ] },
];

export const KAGI_E = KAGI_ROWS.flatMap((r) => r.e);
export const KAGI_N = 4;

/** かぎ: 絵の 番号 4つ(0〜63)と すうじ(0〜99) */
export type Kagi = { e: number[]; n: number };

export function kagiOk(k: unknown): k is Kagi {
  if (!k || typeof k !== "object") return false;
  const x = k as Kagi;
  return (
    Array.isArray(x.e) && x.e.length === KAGI_N && x.e.every((i) => Number.isInteger(i) && i >= 0 && i < KAGI_E.length) &&
    Number.isInteger(x.n) && x.n >= 0 && x.n <= 99
  );
}

/** URL や 保存に 使う 形: 12-40-3-55-37 */
export function kagiText(k: Kagi): string {
  return [...k.e, k.n].join("-");
}

export function kagiParse(s: string): Kagi | null {
  const m = /^(\d{1,2})-(\d{1,2})-(\d{1,2})-(\d{1,2})-(\d{1,2})$/.exec(s.trim());
  if (!m) return null;
  const k = { e: [1, 2, 3, 4].map((i) => Number(m[i])), n: Number(m[5]) };
  return kagiOk(k) ? k : null;
}

/** おとなが 読む 形: いぬ・ふね・ほし・パン 37 */
export function kagiYomi(k: Kagi): string {
  return `${k.e.map((i) => KAGI_E[i].yomi).join("・")} ${String(k.n).padStart(2, "0")}`;
}
