/*
 * おかいもの シミュレーション(/manabi/kaimono)の 中み(2026-12-17 たか)。
 * 「1000円で 何が 買える?」から、ためて 高い 物を 買う・ふやす・むだづかい・かしこい 使い方 までを、
 * 自分で 買って みて、ふりかえって 考える 1本道。答えは 1つに 決めない(docs/manabi-3chikara.md 1章の6)。
 * ねだんは 2026年の 日本の お店の めやすを まるめた もの。絵は 注文 M(scripts/gazou/chumon-m.mjs)。
 */

export type Shina = {
  id: string;
  /** 子ども向けの 名前(ふりがな つき) */
  name: string;
  price: number;
  /** 何に なる 物か(ふりかえりで 使う)。きえる=食べたら・使ったら なくなる、のこる=長く 使える */
  nokoru: boolean;
  /** 「1000円の ものさし」で 使う 数え方 */
  tani: string;
};

/** お店の たな(1000円・500円の 買いもので ならべる) */
export const SHINA: Shina[] = [
  { id: "onigiri", name: "おにぎり", price: 150, nokoru: false, tani: "こ" },
  { id: "juice", name: "ジュース", price: 150, nokoru: false, tani: "本{ほん}" },
  { id: "aisu", name: "アイス", price: 150, nokoru: false, tani: "本{ほん}" },
  { id: "okashi", name: "おかし", price: 200, nokoru: false, tani: "ふくろ" },
  { id: "shiiru", name: "シール", price: 200, nokoru: true, tani: "まい" },
  { id: "enpitsu", name: "えんぴつ 3本{ぼん}", price: 200, nokoru: true, tani: "セット" },
  { id: "note", name: "ノート", price: 200, nokoru: true, tani: "さつ" },
  { id: "gacha", name: "ガチャ", price: 300, nokoru: true, tani: "回{かい}" },
  { id: "nae", name: "花{はな}の なえ", price: 300, nokoru: true, tani: "はち" },
  { id: "hon", name: "本{ほん}", price: 600, nokoru: true, tani: "さつ" },
];

/** ためて 買う 目標(1か月の おこづかい 500円で とどく 月が ちがう 2つ) */
export const GOALS: Shina[] = [
  { id: "ball", name: "サッカーボール", price: 2500, nokoru: true, tani: "こ" },
  { id: "rajikon", name: "ラジコンカー", price: 6000, nokoru: true, tani: "台{だい}" },
];

export const OKOZUKAI = 500;
/** ためる ばめんの 月の 上限(ここまでで とどかなければ おわり) */
export const TAMERU_MAX = 24;

/** 月ごとに 目の前に あらわれる「ほしく なる 物」(じゅんに くりかえす) */
export const YUUWAKU: { id: string; text: string }[] = [
  { id: "gacha", text: "友{とも}だちがガチャを回{まわ}している。新{あたら}しいしゅるいが出{で}たらしい。" },
  { id: "aisu", text: "あつい日{ひ}。帰{かえ}り道{みち}のお店{みせ}でアイスが売{う}っている。" },
  { id: "shiiru", text: "文{ぶん}ぼう具{ぐ}屋{や}さんに、かわいいシールがならんでいる。" },
  { id: "hon", text: "読{よ}みたかったシリーズの本{ほん}のつづきが出{で}た。" },
  { id: "okashi", text: "遠足{えんそく}のおかしを買{か}いに来{き}た。いつもより多{おお}めにほしい。" },
  { id: "juice", text: "公園{こうえん}で遊{あそ}んだあと、のどがかわいた。水{すい}とうはもっている。" },
];

/** ぎんこうの 利息(1年に 0.3%。2026年の ふつう預金の めやすに 近い 数) */
export const GINKOU_RITSU = 0.003;
/**
 * 会社に 出した お金の 1年ごとの ふえ方・へり方(%)。世界の 株の 1年ごとの 動きの 大きさを まるめた たとえ。
 * ならべると へいきんで 1年に 6% ほど ふえるが、へる 年も ある。10年ぶんを ここから ランダムに えらぶ。
 */
export const KAISHA_TOSHI = [22, 8, -15, 31, 12, -6, 18, -25, 9, 15, 3, -10, 26, 6, -4, 19, 11, -18, 14, 7];
export const FUYASU_NEN = 10;
export const OTOSHIDAMA = 10000;

/** 「むだづかいって なに?」の 3つの 見方(どれも まちがいでは ない) */
export const MIKATA: { who: "noppy" | "hinopon" | "girl"; text: string; toi: string }[] = [
  {
    who: "noppy",
    text: "そのときに楽{たの}しかったなら、むだじゃないと思{おも}う。",
    toi: "じゃあ、楽{たの}しかったけど、ほんとうにほしい物{もの}が買{か}えなくなったらどうかな?",
  },
  {
    who: "hinopon",
    text: "すぐに使{つか}わなくなる物{もの}に使{つか}うのが、むだだと思{おも}う。",
    toi: "じゃあ、アイスはすぐなくなるけど、あつい日{ひ}に食{た}べたらむだかな?",
  },
  {
    who: "girl",
    text: "あとで「買{か}わなければよかった」と思{おも}うのが、むだかもしれない。",
    toi: "じゃあ、買{か}う前{まえ}に、あとの気{き}もちを考{かんが}えることはできるかな?",
  },
];

/** 買う 前に 自分に きく 3つの 問い(かしこい 使い方は 人に よって ちがうので、答えでなく 問いを わたす) */
export const SANTOI: { toi: string; sub: string }[] = [
  { toi: "ほしい? ひつよう?", sub: "なくてこまる物{もの}か、あるとうれしい物{もの}か。どちらも買{か}っていい。ちがいを知{し}ってえらぶ。" },
  { toi: "1か月{げつ} あともうれしい?", sub: "すぐなくなる楽{たの}しさも、長{なが}くつづく楽{たの}しさもある。" },
  { toi: "かわりに何{なに}が買{か}えなくなる?", sub: "お金{かね}を使{つか}うと、ほかの物{もの}をあきらめることになる。ためている目標{もくひょう}が遠{とお}くなるかも。" },
];

/** 1000円で 何が いくつ 買えるか(おつりも) */
export function nanko(budget: number, price: number): { n: number; amari: number } {
  return { n: Math.floor(budget / price), amari: budget % price };
}

/** 種(seed)から 10年ぶんの 会社の 動きを えらぶ(同じ 種なら 同じ 10年) */
export function kaishaNen(seed: number, n = FUYASU_NEN): number[] {
  let x = seed >>> 0 || 1;
  const out: number[] = [];
  for (let i = 0; i < n; i++) {
    x ^= x << 13; x >>>= 0;
    x ^= x >>> 17;
    x ^= x << 5; x >>>= 0;
    out.push(KAISHA_TOSHI[x % KAISHA_TOSHI.length]);
  }
  return out;
}

/** ぎんこう・会社に 分けた お金の、年ごとの 金額(0年目から n年目まで) */
export function fuyasuKiroku(ginkou: number, kaisha: number, nen: number[]): { ginkou: number[]; kaisha: number[] } {
  const g = [ginkou];
  const k = [kaisha];
  for (const r of nen) {
    g.push(Math.floor(g[g.length - 1] * (1 + GINKOU_RITSU)));
    k.push(Math.round((k[k.length - 1] * (100 + r)) / 100));
  }
  return { ginkou: g, kaisha: k };
}

export const shinaOf = (id: string): Shina | undefined => [...SHINA, ...GOALS].find((s) => s.id === id);
export const photoOf = (id: string) => `/manabi/photo/kaimono-${id}.webp`;
