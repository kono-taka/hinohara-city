/*
 * なかまカード。学年の まちの かくが「はじめて ひらいた・はんぶん・ぜんぶ」に なったとき 1まいずつ もらえる。
 * - もらえる カードは かくと だんかいで きまって いる(くじ・ガチャに しない)
 * - もらった かどうかは 進みぐあい(progress.ts)から 数える。べつの きろくは もたない
 * - カードの ことばは かくごとに 書く(型で 入れない)。ひのぽんは「〜ぽん」、はら先生の「ほうほう、」は 1まいに 1回
 */
import type { CharacterId, Face } from "@/lib/hinopon/art";

/** 1=はじめて ひらいた 2=はんぶん 3=ぜんぶ */
export type Dankai = 1 | 2 | 3;


const WHO: Record<Dankai, { id: CharacterId; face: Face }> = {
  1: { id: "noppy", face: "surprise" },
  2: { id: "harasensei", face: "happy" },
  3: { id: "hinopon", face: "proud" },
};

const LINES: Record<string, [string, string, string]> = {
  kokugo: ["としょかんが できた! なにを よもうかな。", "ほうほう、ほんだなが ふえて きたね。", "としょかんが ほんで いっぱいぽん!"],
  sansu: ["おみせが ひらいたよ! なにを うって いるかな。", "ほうほう、おきゃくさんが ふえて きたね。", "しょうてんがいが にぎやかぽん!"],
  seikatsu: ["はたけが できた! なにを そだてようかな。", "ほうほう、やさいが そだって きたね。", "はたけが みのったぽん!"],
  ongaku: ["ひろばに ステージが できた!", "ほうほう、いい おとが きこえるね。", "ひろばで おまつりぽん!"],
  zuko: ["こうえんに ふんすいが できた!", "ほうほう、いろが ふえて きたね。", "こうえんが きれいに なったぽん!"],
  taiiku: ["ゴールが できた! はしろう!", "ほうほう、げんきな こえが するね。", "グラウンドで うんどうかいぽん!"],
  doutoku: ["こうみんかんが できた! だれが くるかな。", "ほうほう、なかまが あつまって きたね。", "みんなで なかよしぽん!"],
  shakai: ["しやくしょが できた! はたが ゆれて いるよ。", "ほうほう、まちの しごとが 見{み}えて きたね。", "まちが ととのったぽん!"],
  rika: ["いけで ふうしゃが まわって いるよ!", "ほうほう、いきものが ふえて きたね。", "いけの まわりが にぎやかぽん!"],
  gaikoku: ["えきが できた! どこへ いこうかな。", "ほうほう、いろんな 人{ひと}が くるね。", "せかいと つながったぽん!"],
  katei: ["いえが できた! いい においが する。", "ほうほう、くらしが 見{み}えて きたね。", "あったかい まちぽん!"],
  bamen: ["びわの きが はえた!", "ほうほう、みが ふくらんで きたね。", "びわが たくさん なったぽん!"],
};

export type NakamaCard = { id: string; grade: number; key: string; dankai: Dankai; who: CharacterId; face: Face; line: string; need: number };

/** かくの 単元の 数から、もらえる カードと いる 数(なん こ おえたら もらえるか) */
export function cardsOf(grade: number, key: string, total: number): NakamaCard[] {
  if (total <= 0) return [];
  const need: [Dankai, number][] = [[1, 1], [2, Math.ceil(total / 2)], [3, total]];
  const seen = new Set<number>();
  const out: NakamaCard[] = [];
  for (const [dankai, n] of need) {
    // 単元が 少ない かくでは、同じ 数の だんかいは 1まいに まとめる(大きい ほうを のこす)
    if (seen.has(n)) out.pop();
    seen.add(n);
    const w = WHO[dankai];
    out.push({ id: `${grade}/${key}/${dankai}`, grade, key, dankai, who: w.id, face: w.face, line: (LINES[key] ?? LINES.kokugo)[dankai - 1], need: n });
  }
  return out;
}

/** k こ おえた ときに ちょうど もらえる カード(おしまいで 見せる) */
export function cardAt(grade: number, key: string, total: number, k: number): NakamaCard | undefined {
  return cardsOf(grade, key, total).find((c) => c.need === k);
}
