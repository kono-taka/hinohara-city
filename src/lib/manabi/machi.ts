/*
 * がくねんの まち(ちずの 上の 絵)。
 * 教科ごとに まちの 1かくが あり、単元を 1つ おえるたびに、その かくに もの(いえ・き・おみせ…)が 1つ ふえる。
 * - ふえる ものと 場所は 単元の じゅんばんで きまって いる(くじ・ガチャには しない)
 * - ごほうびは 単元の おしまいだけ。学びの とちゅうには 出さない
 * - きろくは 進みぐあい(progress.ts)と 同じく 端末の 中だけ
 */

/** まちに ふえる もの(Machi.tsx の 絵と 名前) */
export type PieceKind =
  | "tree" | "flower" | "person" | "house" | "stall" | "books" | "bench" | "balloon"
  | "cabbage" | "sunflower" | "butterfly" | "chicken" | "note" | "drum" | "ball" | "flag"
  | "bus" | "post" | "frog" | "train" | "laundry" | "biwa" | "lamp" | "bird";

/** まちの まんなかの たてもの */
export type LandmarkKind = "library" | "shops" | "greenhouse" | "stage" | "fountain" | "goal" | "hall" | "cityhall" | "pond" | "station" | "home" | "biwa";

export type District = {
  /** 教科の key(ものがたりは "bamen") */
  key: string;
  /** まちの かくの 名前(ひらがな。絵の 中の 文字なので ふりがなは つけない) */
  place: string;
  /** 色(まなびの 教科の 色) */
  color: string;
  deep: string;
  soft: string;
  landmark: LandmarkKind;
  /** 単元の じゅんに くりかえし ならべる */
  pieces: PieceKind[];
};

export const DISTRICTS: Record<string, District> = {
  kokugo: { key: "kokugo", place: "としょかん", color: "#ff5a4e", deep: "#d93a2f", soft: "#ffecea", landmark: "library", pieces: ["books", "tree", "bench", "flower", "person", "lamp"] },
  sansu: { key: "sansu", place: "しょうてんがい", color: "#3a5bff", deep: "#2440d4", soft: "#edf0ff", landmark: "shops", pieces: ["stall", "person", "balloon", "flag", "stall", "lamp"] },
  seikatsu: { key: "seikatsu", place: "はたけ", color: "#14b8a6", deep: "#0b8f81", soft: "#e2f8f5", landmark: "greenhouse", pieces: ["cabbage", "sunflower", "butterfly", "chicken", "cabbage", "tree"] },
  ongaku: { key: "ongaku", place: "ひろば", color: "#8b5cf6", deep: "#6a3be0", soft: "#f1ebff", landmark: "stage", pieces: ["note", "person", "drum", "balloon", "note", "lamp"] },
  zuko: { key: "zuko", place: "こうえん", color: "#ff9f1c", deep: "#d97f00", soft: "#fff3e0", landmark: "fountain", pieces: ["flower", "tree", "bench", "bird", "flower", "person"] },
  taiiku: { key: "taiiku", place: "グラウンド", color: "#16a34a", deep: "#0f7f38", soft: "#e5f6eb", landmark: "goal", pieces: ["ball", "person", "flag", "tree", "ball", "person"] },
  doutoku: { key: "doutoku", place: "こうみんかん", color: "#ec4899", deep: "#c72a79", soft: "#fdebf4", landmark: "hall", pieces: ["house", "person", "tree", "flower", "house", "lamp"] },
  shakai: { key: "shakai", place: "しやくしょ", color: "#0e7490", deep: "#0b5a70", soft: "#e0f2f7", landmark: "cityhall", pieces: ["bus", "post", "house", "person", "tree", "flag"] },
  rika: { key: "rika", place: "いけ", color: "#65a30d", deep: "#4d7c0f", soft: "#eef7e0", landmark: "pond", pieces: ["frog", "tree", "butterfly", "flower", "bird", "tree"] },
  gaikoku: { key: "gaikoku", place: "えき", color: "#0284c7", deep: "#0369a1", soft: "#e2f2fb", landmark: "station", pieces: ["person", "flag", "train", "lamp", "person", "balloon"] },
  katei: { key: "katei", place: "いえの まち", color: "#e05d3a", deep: "#b8432a", soft: "#fdeee8", landmark: "home", pieces: ["house", "laundry", "tree", "flower", "house", "chicken"] },
  bamen: { key: "bamen", place: "びわばたけ", color: "#d99a00", deep: "#9a6b00", soft: "#fff5d9", landmark: "biwa", pieces: ["biwa", "person", "biwa", "bird", "biwa", "flower"] },
};

/** 単元の じゅんばん(0はじまり)で ふえる もの */
export function pieceOf(key: string, i: number): PieceKind {
  const d = DISTRICTS[key];
  return d ? d.pieces[i % d.pieces.length] : "tree";
}

export const PIECE_NAME: Record<PieceKind, string> = {
  tree: "き", flower: "はな", person: "人{ひと}", house: "いえ", stall: "おみせ", books: "ほんだな", bench: "ベンチ", balloon: "ふうせん",
  cabbage: "キャベツ", sunflower: "ひまわり", butterfly: "ちょうちょ", chicken: "にわとり", note: "おんぷ", drum: "たいこ", ball: "ボール", flag: "はた",
  bus: "バス", post: "ポスト", frog: "かえる", train: "でんしゃ", laundry: "せんたくもの", biwa: "びわの き", lamp: "がいとう", bird: "ことり",
};

/** 単元の おしまいに 出す「まちに ふえた もの」 */
export type MachiGift = { grade: number; key: string; i: number; /** おなじ かくの 単元 ぜんぶ(カードの だんかいを 数える) */ ids: string[] };

/** まちに 出た ものを 見たかの きろく(あたらしく ふえた ものを 光らせる ため) */
export const SEEN_KEY = "manabi:machi:v1";
