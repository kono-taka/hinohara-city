/*
 * れんしゅうドリル(/manabi/drill/1〜6)の 問題づくりと きろく。
 *
 * 子ども向けの学習アプリ(国内の計算・漢字ドリルアプリ、Duolingo・Khan Academy Kids・Prodigy など)で
 * 「続けたくなる」とされる仕組みのうち、学ぶ中身から気がそれないものだけを取り入れている。
 *  - 1回10問の短いラウンド
 *  - まちがえた問題は、その場でもう1回 → それでもちがえば答えを見せて、ラウンドの最後にもう一度出す
 *  - まちがえた問題は記録し、次のラウンドで先に出す(できたら記録から消す)
 *  - れんぞく正解の数を見せる(ライフ・ハートは使わない。まちがえても減るものはない)
 *  - 1ラウンド終えるとスタンプ1こ(毎日続けないと消える「連続日数」はつくらない)
 *  - じぶんのベストタイム(ほかの子とはくらべない。ランキングはつくらない)
 *  - 3ラウンド続けたら、休もうと声をかける
 * 記録はこの端末の localStorage だけ。どこにも送らない。
 * 問題の範囲は小学校学習指導要領(平成29年告示)算数の各学年の内容による。
 */

import type { Kanji } from "./kanji1";

/* ---------- 乱数 ---------- */
export type Rng = () => number;
export function makeRng(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const int = (r: Rng, lo: number, hi: number) => lo + Math.floor(r() * (hi - lo + 1));
export const shuffle = <T,>(r: Rng, xs: readonly T[]): T[] => {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/* ---------- 問題の かたち ---------- */
export type Op = "+" | "-" | "×" | "÷" | "÷r";
/** 計算の問題。key は「7+8」のような形で、記録から同じ問題を作り直せる */
export type CalcQ = { kind: "calc"; key: string; a: number; b: number; op: Op; ans: number[] };
/** 分数の問題(5・6年)。a・b は [分子, 分母](整数は 分母 1)。ans は これ以上 約分できない [分子, 分母](仮分数の まま) */
export type FracQ = { kind: "frac"; key: string; a: [number, number]; b: [number, number]; op: "+" | "-" | "×" | "÷"; ans: [number, number] };
/** 漢字の問題。yomi = 漢字の言葉を見て読みを選ぶ / kaki = 読みを見て□に入る字を選ぶ */
export type KanjiQ = { kind: "yomi" | "kaki"; key: string; word: string; reading: string; target: string; ans: string; choices: string[] };
export type DrillQ = CalcQ | FracQ | KanjiQ;

export const ROUND = 10;

/** 小数の 計算で 出る はしたの ずれ(0.1 + 0.2 = 0.30000000000000004)を 取る */
const kiri = (x: number) => Number(x.toFixed(6));
export const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

export function calcQ(a: number, b: number, op: Op): CalcQ {
  const ans =
    op === "+" ? [kiri(a + b)] : op === "-" ? [kiri(a - b)] : op === "×" ? [kiri(a * b)] : op === "÷" ? [kiri(a / b)] : [Math.floor(a / b), a % b];
  return { kind: "calc", key: `${a}${op}${b}`, a, b, op, ans };
}
const fracText = ([n, d]: [number, number]) => (d === 1 ? String(n) : `${n}/${d}`);
export function fracQ(a: [number, number], b: [number, number], op: FracQ["op"]): FracQ {
  const [n, d]: [number, number] =
    op === "+" ? [a[0] * b[1] + b[0] * a[1], a[1] * b[1]] : op === "-" ? [a[0] * b[1] - b[0] * a[1], a[1] * b[1]] : op === "×" ? [a[0] * b[0], a[1] * b[1]] : [a[0] * b[1], a[1] * b[0]];
  const c = gcd(n, d);
  return { kind: "frac", key: `${fracText(a)}${op}${fracText(b)}`, a, b, op, ans: [n / c, d / c] };
}
/** 大きさは 同じでも まだ 約分できる 答えか(まちがいに しないで、「約分できるよ」と 返す) */
export const mada = (q: FracQ, n: number, d: number) => d > 0 && n * q.ans[1] === d * q.ans[0] && gcd(n, d) > 1;

/** 「17÷r5」「2.4×1.3」「1/2+1/3」→ 問題。こわれた key は null */
export function fromKey(key: string): CalcQ | FracQ | null {
  const f = key.match(/^(\d+)(?:\/(\d+))?(\+|-|×|÷)(\d+)(?:\/(\d+))?$/);
  if (f && (f[2] || f[5])) return fracQ([Number(f[1]), Number(f[2] ?? 1)], [Number(f[4]), Number(f[5] ?? 1)], f[3] as FracQ["op"]);
  const m = key.match(/^(\d+(?:\.\d+)?)(\+|-|×|÷r|÷)(\d+(?:\.\d+)?)$/);
  return m ? calcQ(Number(m[1]), Number(m[3]), m[2] as Op) : null;
}
export const opText = (op: Op) => (op === "-" ? "−" : op === "÷r" ? "÷" : op);

/* ---------- 計算ドリルの しゅるい ---------- */
export type CalcDrill = { id: string; g: number; title: string; ex: string; make: (r: Rng) => CalcQ | FracQ; /** 答えが 小数に なる(「.」の ボタンを 出す) */ shousuu?: boolean };

const add = (lo: number, hi: number, test: (a: number, b: number) => boolean) => (r: Rng) => {
  for (;;) {
    const a = int(r, lo, hi);
    const b = int(r, lo, hi);
    if (test(a, b)) return calcQ(a, b, "+");
  }
};
const carries = (a: number, b: number) => {
  for (; a > 0 || b > 0; a = Math.floor(a / 10), b = Math.floor(b / 10)) if ((a % 10) + (b % 10) >= 10) return true;
  return false;
};
const borrows = (a: number, b: number) => {
  for (; b > 0; a = Math.floor(a / 10), b = Math.floor(b / 10)) if (a % 10 < b % 10) return true;
  return false;
};
const kuku = (dans: number[]) => (r: Rng) => calcQ(dans[int(r, 0, dans.length - 1)], int(r, 1, 9), "×");

/** 小数を 1つ。整数の 部分が lo〜hi、小数第 keta 位が 0でない */
const shou = (r: Rng, lo: number, hi: number, keta: number) => {
  const t = 10 ** keta;
  for (;;) {
    const n = int(r, lo * t + 1, hi * t + t - 1);
    if (n % 10 !== 0) return n / t;
  }
};
/** これ以上 約分できない 真分数(分母 2〜10) */
const shinbun = (r: Rng): [number, number] => {
  for (;;) {
    const d = int(r, 2, 10);
    const n = int(r, 1, d - 1);
    if (gcd(n, d) === 1) return [n, d];
  }
};
/** 分数の 問題。答えは 0より 大きく、整数に ならない もの。+・- は 分母の ちがう 2つで、答えの 分母は 60まで */
const bunsuu = (r: Rng, op: FracQ["op"], seisuu = false): FracQ => {
  for (;;) {
    const a = shinbun(r);
    const b: [number, number] = seisuu ? [int(r, 2, 6), 1] : shinbun(r);
    if ((op === "+" || op === "-") && a[1] === b[1]) continue;
    const q = fracQ(a, b, op);
    if (q.ans[0] > 0 && q.ans[1] > 1 && q.ans[1] <= (op === "+" || op === "-" ? 60 : 99)) return q;
  }
};

export const CALC: CalcDrill[] = [
  // 1年: 10までの たし算・ひき算 → くりあがり・くりさがり(1位数どうし、十いくつ−1位数)
  { id: "c1-tasu", g: 1, title: "たしざん(10まで)", ex: "3 + 4", make: add(0, 9, (a, b) => a + b <= 10 && a + b >= 2) },
  {
    id: "c1-hiku",
    g: 1,
    title: "ひきざん(10まで)",
    ex: "8 − 3",
    make: (r) => {
      const a = int(r, 2, 10);
      return calcQ(a, int(r, 1, a - 1), "-");
    },
  },
  { id: "c1-kuriagari", g: 1, title: "くりあがりの たしざん", ex: "8 + 5", make: add(2, 9, (a, b) => a + b > 10) },
  {
    id: "c1-kurisagari",
    g: 1,
    title: "くりさがりの ひきざん",
    ex: "13 − 8",
    make: (r) => {
      const b = int(r, 2, 9);
      return calcQ(int(r, 11, 9 + b), b, "-");
    },
  },
  // 2年: 2位数の たし算・ひき算(答えが100まで)、かけ算九九(5・2・3・4の段 → 6・7・8・9・1の段)
  { id: "c2-tasu", g: 2, title: "2けたの たしざん", ex: "37 + 45", make: add(10, 89, (a, b) => a + b <= 99 && carries(a, b)) },
  {
    id: "c2-hiku",
    g: 2,
    title: "2けたの ひきざん",
    ex: "62 − 28",
    make: (r) => {
      for (;;) {
        const a = int(r, 20, 99);
        const b = int(r, 10, a - 1);
        if (borrows(a, b)) return calcQ(a, b, "-");
      }
    },
  },
  { id: "c2-kuku1", g: 2, title: "くく 5・2・3・4の だん", ex: "4 × 7", make: kuku([5, 2, 3, 4]) },
  { id: "c2-kuku2", g: 2, title: "くく 6・7・8・9・1の だん", ex: "7 × 8", make: kuku([6, 7, 8, 9, 1]) },
  { id: "c2-kuku", g: 2, title: "くく ぜんぶ", ex: "6 × 9", make: kuku([1, 2, 3, 4, 5, 6, 7, 8, 9]) },
  // 3年: 3位数の たし算・ひき算、わり算(除数・商とも1位数)、あまりのある わり算、2位数×1位数
  { id: "c3-tasu", g: 3, title: "3けたの たしざん", ex: "358 + 476", make: add(100, 899, (a, b) => a + b <= 999 && carries(a, b)) },
  {
    id: "c3-hiku",
    g: 3,
    title: "3けたの ひきざん",
    ex: "604 − 278",
    make: (r) => {
      for (;;) {
        const a = int(r, 200, 999);
        const b = int(r, 100, a - 1);
        if (borrows(a, b)) return calcQ(a, b, "-");
      }
    },
  },
  {
    id: "c3-waru",
    g: 3,
    title: "わりざん",
    ex: "42 ÷ 6",
    make: (r) => {
      const b = int(r, 2, 9);
      return calcQ(b * int(r, 1, 9), b, "÷");
    },
  },
  {
    id: "c3-amari",
    g: 3,
    title: "あまりの ある わりざん",
    ex: "17 ÷ 5",
    make: (r) => {
      const b = int(r, 2, 9);
      return calcQ(b * int(r, 1, 9) + int(r, 1, b - 1), b, "÷r");
    },
  },
  { id: "c3-kake", g: 3, title: "2けた × 1けた", ex: "24 × 3", make: (r) => calcQ(int(r, 11, 99), int(r, 2, 9), "×") },
  // 4年 A(3) わり算(2・3位数 ÷ 1・2位数)、A(4) 小数の 加減と、小数 × 整数・小数 ÷ 整数
  {
    id: "c4-waru1",
    g: 4,
    title: "わり算(÷ 1けた)",
    ex: "96 ÷ 4",
    make: (r) => {
      const b = int(r, 2, 9);
      return calcQ(b * int(r, 11, Math.floor(999 / b)), b, "÷");
    },
  },
  {
    id: "c4-waru2",
    g: 4,
    title: "わり算(÷ 2けた)",
    ex: "96 ÷ 24",
    make: (r) => {
      const b = int(r, 12, 49);
      return calcQ(b * int(r, 2, Math.min(19, Math.floor(999 / b))), b, "÷");
    },
  },
  {
    id: "c4-amari",
    g: 4,
    title: "あまりのある わり算(÷ 2けた)",
    ex: "75 ÷ 23",
    make: (r) => {
      const b = int(r, 12, 49);
      return calcQ(b * int(r, 2, 9) + int(r, 1, b - 1), b, "÷r");
    },
  },
  {
    id: "c4-shotasu",
    g: 4,
    title: "小数の たし算",
    ex: "2.7 + 1.85",
    shousuu: true,
    make: (r) => calcQ(shou(r, 1, 9, int(r, 1, 2)), shou(r, 1, 9, 2), "+"),
  },
  {
    id: "c4-shohiku",
    g: 4,
    title: "小数の ひき算",
    ex: "5.2 − 1.75",
    shousuu: true,
    make: (r) => {
      for (;;) {
        const a = shou(r, 2, 9, int(r, 1, 2));
        const b = shou(r, 0, 8, int(r, 1, 2));
        if (a > b) return calcQ(a, b, "-");
      }
    },
  },
  { id: "c4-shokake", g: 4, title: "小数 × 整数", ex: "1.6 × 4", shousuu: true, make: (r) => calcQ(shou(r, 0, 9, 1), int(r, 2, 9), "×") },
  {
    id: "c4-showaru",
    g: 4,
    title: "小数 ÷ 整数",
    ex: "7.2 ÷ 3",
    shousuu: true,
    make: (r) => {
      for (;;) {
        const b = int(r, 2, 9);
        const a = kiri(shou(r, 0, 9, 1) * b);
        if (a % 1 !== 0) return calcQ(a, b, "÷");
      }
    },
  },
  // 5年 A(3) 乗数・除数が 小数、A(5) 分母の ちがう 分数の 加減
  { id: "c5-shokake", g: 5, title: "小数 × 小数", ex: "2.4 × 1.3", shousuu: true, make: (r) => calcQ(shou(r, 1, 9, 1), shou(r, 0, 4, 1), "×") },
  {
    id: "c5-showaru",
    g: 5,
    title: "小数 ÷ 小数",
    ex: "7.2 ÷ 1.8",
    shousuu: true,
    make: (r) => {
      const b = shou(r, 0, 4, 1);
      return calcQ(kiri(b * (r() < 0.5 ? int(r, 2, 9) : shou(r, 1, 9, 1))), b, "÷");
    },
  },
  { id: "c5-buntasu", g: 5, title: "分数の たし算", ex: "1/2 + 1/3", make: (r) => bunsuu(r, "+") },
  { id: "c5-bunhiku", g: 5, title: "分数の ひき算", ex: "3/4 − 1/3", make: (r) => bunsuu(r, "-") },
  // 6年 A(1) 分数の 乗除(整数を ふくむ)
  { id: "c6-bunseisuu", g: 6, title: "分数と 整数の かけ算・わり算", ex: "2/7 × 3", make: (r) => bunsuu(r, r() < 0.5 ? "×" : "÷", true) },
  { id: "c6-bunkake", g: 6, title: "分数 × 分数", ex: "2/3 × 4/5", make: (r) => bunsuu(r, "×") },
  { id: "c6-bunwaru", g: 6, title: "分数 ÷ 分数", ex: "2/3 ÷ 4/5", make: (r) => bunsuu(r, "÷") },
];

/** 1ラウンド分。記録の「まちがえた問題」を先に(3問まで)、のこりは新しく作る。同じ問題は出さない */
export function calcRound(d: CalcDrill, r: Rng, miss: string[]): (CalcQ | FracQ)[] {
  const out: (CalcQ | FracQ)[] = [];
  const seen = new Set<string>();
  for (const k of shuffle(r, miss)) {
    const q = fromKey(k);
    if (q && out.length < 3 && !seen.has(q.key)) {
      out.push(q);
      seen.add(q.key);
    }
  }
  for (let tries = 0; out.length < ROUND && tries < 500; tries++) {
    const q = d.make(r);
    if (seen.has(q.key)) continue;
    out.push(q);
    seen.add(q.key);
  }
  return shuffle(r, out);
}

/* ---------- 漢字ドリル ---------- */

/** 1年の字の 言葉(配当表1年の字とかなだけ)。1年は words が ないので、ここで決める */
export const WORDS_1: Record<string, [string, string]> = {
  一: ["一つ", "ひとつ"], 二: ["二つ", "ふたつ"], 三: ["三つ", "みっつ"], 四: ["四つ", "よっつ"], 五: ["五つ", "いつつ"],
  六: ["六つ", "むっつ"], 七: ["七つ", "ななつ"], 八: ["八つ", "やっつ"], 九: ["九つ", "ここのつ"], 十: ["十", "とお"],
  百: ["百", "ひゃく"], 千: ["千", "せん"], 日: ["三日", "みっか"], 月: ["月", "つき"], 火: ["花火", "はなび"],
  水: ["水", "みず"], 木: ["木", "き"], 金: ["お金", "おかね"], 土: ["土", "つち"], 天: ["天気", "てんき"],
  空: ["空", "そら"], 気: ["気もち", "きもち"], 雨: ["雨", "あめ"], 夕: ["夕日", "ゆうひ"], 山: ["山", "やま"],
  川: ["川", "かわ"], 石: ["石", "いし"], 田: ["田んぼ", "たんぼ"], 林: ["林", "はやし"], 森: ["森", "もり"],
  花: ["花", "はな"], 草: ["草", "くさ"], 竹: ["竹", "たけ"], 犬: ["犬", "いぬ"], 虫: ["虫", "むし"],
  貝: ["貝", "かい"], 目: ["目", "め"], 耳: ["耳", "みみ"], 口: ["口", "くち"], 手: ["手", "て"],
  足: ["足", "あし"], 力: ["力", "ちから"], 人: ["人", "ひと"], 子: ["子ども", "こども"], 女: ["女の子", "おんなのこ"],
  男: ["男の子", "おとこのこ"], 王: ["王さま", "おうさま"], 名: ["名まえ", "なまえ"], 先: ["先生", "せんせい"], 生: ["一年生", "いちねんせい"],
  赤: ["赤い", "あかい"], 青: ["青い", "あおい"], 白: ["白い", "しろい"], 上: ["上", "うえ"], 下: ["下", "した"],
  中: ["中", "なか"], 右: ["右", "みぎ"], 左: ["左", "ひだり"], 大: ["大きい", "おおきい"], 小: ["小さい", "ちいさい"],
  円: ["百円", "ひゃくえん"], 見: ["見る", "みる"], 出: ["出る", "でる"], 入: ["入る", "はいる"], 休: ["休む", "やすむ"],
  立: ["立つ", "たつ"], 早: ["早い", "はやい"], 正: ["正しい", "ただしい"], 学: ["学校", "がっこう"], 校: ["学校", "がっこう"],
  町: ["町", "まち"], 村: ["村", "むら"], 車: ["車", "くるま"], 本: ["本", "ほん"], 文: ["文字", "もじ"],
  字: ["字", "じ"], 音: ["音", "おと"], 年: ["お年玉", "おとしだま"], 玉: ["玉", "たま"], 糸: ["糸", "いと"],
};

const isKanji = (ch: string) => /[一-鿿々]/.test(ch);

/**
 * その字の 問題に使う言葉を選ぶ。言葉の中の漢字は、ぜんぶ その学年までに習う字だけ
 * (まだ習っていない字が まじると、読みの問題が とけない)。なければ null。
 */
export function wordFor(k: Kanji, g: number, known: Set<string>, r: Rng): [string, string] | null {
  if (g === 1) return WORDS_1[k.c] ?? null;
  const ok = (k.words ?? []).filter(([w]) => w.includes(k.c) && [...w].every((ch) => !isKanji(ch) || known.has(ch)));
  return ok.length ? ok[Math.floor(r() * ok.length)] : null;
}

/** よみの まちがいの 選択肢。字数が同じで、おわりの かなが同じ読みを先に(「あかい」に「あおい」) */
function yomiWrongs(reading: string, pool: string[], r: Rng): string[] {
  const score = (x: string) => (x.length === reading.length ? 2 : Math.abs(x.length - reading.length) === 1 ? 1 : 0) + (x.at(-1) === reading.at(-1) ? 1 : 0);
  const cand = shuffle(r, [...new Set(pool)].filter((x) => x !== reading)).sort((a, b) => score(b) - score(a));
  return cand.slice(0, 2);
}

/**
 * 漢字ドリルの1ラウンド。まちがえた字 → まだ出ていない字(配当表の順)→ のこり、の順に10字。
 * kaki のまちがいの選択肢は同じ学年の字から(言葉の中に出ている字は使わない)。
 */
export function kanjiRound(kind: "yomi" | "kaki", list: Kanji[], g: number, known: Set<string>, r: Rng, miss: string[], seen: string[]): KanjiQ[] {
  const words = new Map<string, [string, string]>();
  for (const k of list) {
    const w = wordFor(k, g, known, r);
    if (w) words.set(k.c, w);
  }
  const usable = list.filter((k) => words.has(k.c));
  const missSet = new Set(miss);
  const seenSet = new Set(seen);
  const first = shuffle(r, usable.filter((k) => missSet.has(k.c))).slice(0, 4);
  const fresh = usable.filter((k) => !missSet.has(k.c) && !seenSet.has(k.c));
  const rest = shuffle(r, usable.filter((k) => !missSet.has(k.c) && seenSet.has(k.c)));
  const pick = [...first, ...fresh, ...rest].slice(0, ROUND);
  const readings = [...words.values()].map(([, y]) => y);
  return shuffle(
    r,
    pick.map((k) => {
      const [word, reading] = words.get(k.c)!;
      if (kind === "yomi") return { kind, key: k.c, word, reading, target: k.c, ans: reading, choices: shuffle(r, [reading, ...yomiWrongs(reading, readings, r)]) };
      const wrong = shuffle(r, usable.filter((x) => x.c !== k.c && !word.includes(x.c)))
        .sort((a, b) => Math.abs(a.n - k.n) - Math.abs(b.n - k.n))
        .slice(0, 2)
        .map((x) => x.c);
      return { kind, key: k.c, word, reading, target: k.c, ans: k.c, choices: shuffle(r, [k.c, ...wrong]) };
    }),
  );
}

/* ---------- きろく(この端末だけ) ---------- */
export type DrillRec = { stamps: number; best?: number; miss: string[]; seen: string[]; ok: string[] };
export type DrillMem = Record<string, DrillRec>;
const KEY = "mx-drill-v1";
const listeners = new Set<() => void>();

export function subscribe(cb: () => void) {
  listeners.add(cb);
  const on = (e: StorageEvent) => e.key === KEY && cb();
  window.addEventListener("storage", on);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", on);
  };
}
export function snapshot(): string {
  try {
    return localStorage.getItem(KEY) ?? "{}";
  } catch {
    return "{}";
  }
}
export const serverSnapshot = () => "{}";
export function parse(raw: string): DrillMem {
  try {
    const m = JSON.parse(raw);
    return m && typeof m === "object" ? m : {};
  } catch {
    return {};
  }
}
export const recOf = (m: DrillMem, id: string): DrillRec => ({ ...{ stamps: 0, miss: [], seen: [], ok: [] }, ...(m[id] as Partial<DrillRec> | undefined) });

/**
 * 1ラウンドの けっかを のこす。first = 1回目で正解した問題、missed = 1回でも まちがえた問題。
 * まちがえた問題は「にがて」に入れ、1回目で正解したら にがてから外す。
 */
export function saveRound(id: string, first: string[], missed: string[], ms: number): { best: boolean } {
  const m = parse(snapshot());
  const r = recOf(m, id);
  const prevBest = r.best;
  const miss = new Set(r.miss);
  first.forEach((k) => miss.delete(k));
  missed.forEach((k) => miss.add(k));
  const ok = new Set(r.ok);
  first.forEach((k) => ok.add(k));
  missed.forEach((k) => ok.delete(k));
  const best = missed.length === 0 && (prevBest === undefined || ms < prevBest);
  m[id] = {
    stamps: r.stamps + 1,
    best: best ? ms : prevBest,
    miss: [...miss].slice(-40),
    seen: [...new Set([...r.seen, ...first, ...missed])],
    ok: [...ok],
  };
  try {
    localStorage.setItem(KEY, JSON.stringify(m));
  } catch {
    /* ほぞん できなくても れんしゅうは つづける */
  }
  listeners.forEach((f) => f());
  return { best: best && prevBest !== undefined };
}

/** 答えの くらべかた(数字のならび) */
export const sameAns = (a: number[], b: (number | null)[]) => a.length === b.length && a.every((x, i) => x === b[i]);

/** 「1ぷん 20びょう」。kanji は 3年から(「分」は 2年、「秒」は 3年で 習う) */
export function timeText(ms: number, kanji = false): string {
  const s = Math.max(1, Math.round(ms / 1000));
  const m = Math.floor(s / 60);
  if (kanji) return m > 0 ? `${m}分${s % 60}秒` : `${s}秒`;
  const fun = (n: number) => ([1, 3, 4, 6, 8, 0].includes(n % 10) ? `${n}ぷん` : `${n}ふん`);
  return m > 0 ? `${fun(m)} ${s % 60}びょう` : `${s}びょう`;
}
