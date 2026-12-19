/*
 * ことばで あそぼう(/manabi/moji)。めざすのは「ひらがなの ことばが 読める」こと(書くのは 紙と えんぴつで)。
 * 2026-12-18 たか「1字ずつ学ぶ必然性はない。書けるはペンと紙でしかできないので、読める状態を目指せばいい」。
 *
 * 根拠(設計案 https://claude.ai/artifact/CBwXJG4cn1kCvDJpD547ow)
 * - 年長児は 清音46字の うち 平均43字を 読め、63%は 全部 読める(金沢大学 学術リポジトリ AA12162559-33 59-69。
 *   島村・三神 1994 も おなじ 傾向)→ 1字ずつ 教えない。はじめに 1分で 読める 所を はかる。
 * - 1字も 読めない 子は、ことばを 音に 分ける・はじめの 音を 取り出す(音韻意識)が 0点の ことが 多い(同上)
 *   → 字の 前に、声と 絵だけで 音の 数を ● で こたえる「おと」。
 * - 1年生の つまずきの 中心は 特殊音節(っ・のばす音・ゃゅょ)。多層指導モデル MIM(海津亜希子)は 音を ● で
 *   見せ、「っ」は 手を 打たない、で 規則に する → 「とくべつな おと」は ● つきの 2つの ことばを 聞きくらべる。
 * - つぎの 壁は 1字ずつ 読む 逐次読みから まとまり読みへ。MIM-PM は 1分間の「絵に あう ことば さがし」と
 *   「つながった 字を 3つの ことばに くぎる」→「くぎる」と「1ぷん チャレンジ」(自分の 記録と くらべる)。
 * - ゲーム型の 読み練習は 1日10〜15分・その子に あわせて 出すと 流暢さに 中くらいの 効果(GraphoGame、PeerJ 2023)。
 *
 * 声は 端末の 読み上げを 使わず、録った 音声ファイル(public/manabi/oto/<id>.mp3、scripts/oto-tsukuru.mjs)。
 * 1字だけの 読み上げは iPhone で 別の 音に 聞こえた(たか「あ が ぱ に きこえた」)。
 */
import { shuffle, type Rng } from "./drill";

export type Word = { w: string; img: string };

const P = (w: string, id: string): Word => ({
  w,
  img: `/manabi/photo/moji-${id}.webp`,
});

/** 絵の ある ことば(絵は Gemini で 作り、1まいずつ 目で 確かめた もの) */
export const WORDS: Word[] = [
  P("いえ", "ie"),
  P("かお", "kao"),
  P("いか", "ika"),
  P("こい", "koi"),
  P("かき", "kaki"),
  P("えき", "eki"),
  P("すいか", "suika"),
  P("しか", "shika"),
  P("かさ", "kasa"),
  P("すし", "sushi"),
  P("うし", "ushi"),
  P("あし", "ashi"),
  P("いす", "isu"),
  P("たこ", "tako"),
  P("つき", "tsuki"),
  P("くつ", "kutsu"),
  P("たいこ", "taiko"),
  P("とけい", "tokei"),
  P("くち", "kuchi"),
  P("いと", "ito"),
  P("いぬ", "inu"),
  P("ねこ", "neko"),
  P("なす", "nasu"),
  P("きのこ", "kinoko"),
  P("さかな", "sakana"),
  P("かに", "kani"),
  P("きつね", "kitsune"),
  P("はな", "hana"),
  P("ひこうき", "hikouki"),
  P("ふね", "fune"),
  P("ほし", "hoshi"),
  P("はと", "hato"),
  P("みみ", "mimi"),
  P("むし", "mushi"),
  P("もも", "momo"),
  P("くま", "kuma"),
  P("かめ", "kame"),
  P("うま", "uma"),
  P("やま", "yama"),
  P("ゆき", "yuki"),
  P("ひよこ", "hiyoko"),
  P("やきいも", "yakiimo"),
  P("りす", "risu"),
  P("からす", "karasu"),
  P("とら", "tora"),
  P("くるま", "kuruma"),
  P("さる", "saru"),
  P("ろうそく", "rousoku"),
  P("わに", "wani"),
  P("にわとり", "niwatori"),
  P("みかん", "mikan"),
  P("ほん", "hon"),
  P("きりん", "kirin"),
  P("らいおん", "raion"),
];

/** 音の ひとつ分(モーラ)。n ふつう / q 「っ」(手を 打たない)/ l のばす 音 */
export type Haku = { t: string; k: "n" | "q" | "l" };

const SMALL = "ゃゅょぁぃぅぇぉ";

/** ことばを 音の 数(モーラ)に 分ける。のばす 音は ことばごとに 決める(LONG) */
export function hakuOf(w: string, long: number[] = []): Haku[] {
  const out: Haku[] = [];
  for (const c of w) {
    if (SMALL.includes(c) && out.length) out[out.length - 1].t += c;
    else out.push({ t: c, k: c === "っ" ? "q" : "n" });
  }
  for (const i of long) if (out[i]) out[i].k = "l";
  return out;
}

/** とくべつな おと: 1つだけ ちがう 2つの ことば(声で 1つ 出して、どちらか えらぶ) */
export type Pair = {
  kind: "q" | "l" | "y";
  a: string;
  b: string;
  la?: number[];
  lb?: number[];
};
export const PAIRS: Pair[] = [
  { kind: "q", a: "ねこ", b: "ねっこ" },
  { kind: "q", a: "きて", b: "きって" },
  { kind: "q", a: "さか", b: "さっか" },
  { kind: "q", a: "まくら", b: "まっくら" },
  { kind: "q", a: "いた", b: "いった" },
  { kind: "q", a: "かこ", b: "かっこ" },
  { kind: "l", a: "おばさん", b: "おばあさん", lb: [2] },
  { kind: "l", a: "おじさん", b: "おじいさん", lb: [2] },
  { kind: "l", a: "ゆき", b: "ゆうき", lb: [1] },
  { kind: "l", a: "とり", b: "とおり", lb: [1] },
  { kind: "l", a: "いえ", b: "いいえ", lb: [1] },
  { kind: "y", a: "びよういん", b: "びょういん", la: [2], lb: [1] },
  { kind: "y", a: "じゆう", b: "じゅう", la: [2], lb: [1] },
  { kind: "y", a: "きやく", b: "きゃく" },
  { kind: "y", a: "いしや", b: "いしゃ" },
  { kind: "y", a: "ひやく", b: "ひゃく" },
];

/** かな → 音声ファイルの 名前(ローマ字) */
const R: Record<string, string> = {
  あ: "a",
  い: "i",
  う: "u",
  え: "e",
  お: "o",
  か: "ka",
  き: "ki",
  く: "ku",
  け: "ke",
  こ: "ko",
  さ: "sa",
  し: "shi",
  す: "su",
  せ: "se",
  そ: "so",
  た: "ta",
  ち: "chi",
  つ: "tsu",
  て: "te",
  と: "to",
  な: "na",
  に: "ni",
  ぬ: "nu",
  ね: "ne",
  の: "no",
  は: "ha",
  ひ: "hi",
  ふ: "fu",
  へ: "he",
  ほ: "ho",
  ま: "ma",
  み: "mi",
  む: "mu",
  め: "me",
  も: "mo",
  や: "ya",
  ゆ: "yu",
  よ: "yo",
  ら: "ra",
  り: "ri",
  る: "ru",
  れ: "re",
  ろ: "ro",
  わ: "wa",
  を: "wo",
  ん: "n",
  が: "ga",
  ぎ: "gi",
  ぐ: "gu",
  げ: "ge",
  ご: "go",
  ざ: "za",
  じ: "ji",
  ず: "zu",
  ぜ: "ze",
  ぞ: "zo",
  だ: "da",
  ぢ: "di",
  づ: "du",
  で: "de",
  ど: "do",
  ば: "ba",
  び: "bi",
  ぶ: "bu",
  べ: "be",
  ぼ: "bo",
  ぱ: "pa",
  ぴ: "pi",
  ぷ: "pu",
  ぺ: "pe",
  ぽ: "po",
  ゃ: "xya",
  ゅ: "xyu",
  ょ: "xyo",
  っ: "xtsu",
};
export const otoId = (w: string) =>
  "w-" + [...w].map((c) => R[c] ?? "_").join("");

/** 声で 言う ひとこと(画面には 字で 出さない) */
export const KOE = {
  pun: "1ぷんで いくつ よめるかな。よーい、スタート!",
  kakure: "えの ことばを みつけて、じゅんに タッチしてね",
  shiri: "しりとり。つぎは どれかな?",
  oto: "いくつの おとかな? てを たたいて みよう",
  mimi: "どっちかな?",
  kugiru: "ことばの きれめを タッチしてね",
  owari: "おしまい!",
  "n-pun": "いっぷん よめるかな",
  "n-kakure": "ことばの かくれんぼ",
  "n-shiri": "しりとり",
  "n-oto": "てを たたこう",
  "n-mimi": "みみ くらべ",
  "n-kugiru": "くぎって",
} as const;
export type KoeId = keyof typeof KOE;
export const koeId = (k: KoeId) => `k-${k}`;

/** 声に する ものの ぜんぶ(scripts/oto-tsukuru.mjs が 使う) */
export function allOto(): { id: string; text: string }[] {
  const ws = new Set<string>([
    ...WORDS.map((x) => x.w),
    ...PAIRS.flatMap((p) => [p.a, p.b]),
  ]);
  return [
    ...[...ws].map((w) => ({ id: otoId(w), text: w })),
    ...(Object.keys(KOE) as KoeId[]).map((k) => ({
      id: koeId(k),
      text: KOE[k],
    })),
  ];
}

/* ---------- 問題 ---------- */

export type Q =
  /** 絵を 見て、あう ことばを えらぶ(MIM-PM テスト①と おなじ 形) */
  | { kind: "yomu"; key: string; word: Word; choices: string[] }
  /** 絵と 声で、音の 数を えらぶ(字は 出さない) */
  | { kind: "oto"; key: string; word: Word; n: number; choices: number[] }
  /** 声を 聞いて、にた 2つの ことばから えらぶ */
  | { kind: "mimi"; key: string; pair: Pair; ans: "a" | "b" }
  /** つながった 字を ことばに くぎる(MIM-PM テスト②) */
  | { kind: "kugiru"; key: string; words: Word[] }
  /** ならんだ 字の 中から、絵の ことばを 見つけて じゅんに タッチ(ことばの かくれんぼ) */
  | { kind: "kakure"; key: string; word: Word; row: string[]; at: number }
  /** しりとり: いまの ことばの おわりの 音で はじまる 絵を えらぶ */
  | { kind: "shiri"; key: string; now: Word; ans: Word; choices: Word[] };

/** 形が にて いて まちがえやすい 字 */
const NITA: Record<string, string> = {
  あ: "おめ",
  い: "こり",
  う: "つら",
  え: "ん",
  お: "あ",
  き: "さ",
  く: "へ",
  け: "は",
  こ: "い",
  さ: "きち",
  す: "む",
  ち: "さら",
  つ: "う",
  ぬ: "めね",
  ね: "れわぬ",
  の: "め",
  は: "ほけ",
  ほ: "は",
  ま: "も",
  み: "の",
  め: "ぬあ",
  も: "ま",
  や: "か",
  ゆ: "よ",
  よ: "ゆ",
  ら: "ち",
  り: "い",
  る: "ろ",
  れ: "わね",
  ろ: "る",
  わ: "ねれ",
  ん: "え",
  た: "な",
  な: "た",
  か: "や",
  し: "つ",
  と: "ど",
  に: "た",
  ひ: "い",
  ふ: "ぶ",
};

/** にせの ことば(1字を にた 字に かえる・字の じゅんを かえる)。本当の ことばと かさならない もの */
function nise(r: Rng, w: string): string[] {
  const cs = [...w];
  const out = new Set<string>();
  cs.forEach((c, i) => {
    for (const n of NITA[c] ?? "")
      out.add([...cs.slice(0, i), n, ...cs.slice(i + 1)].join(""));
  });
  if (cs.length >= 2) {
    const sw = [...cs];
    [sw[0], sw[1]] = [sw[1], sw[0]];
    out.add(sw.join(""));
    out.add([...cs].reverse().join(""));
  }
  out.delete(w);
  return shuffle(r, [...out]);
}

export function yomuQ(r: Rng, word: Word): Q {
  const fake = nise(r, word.w).slice(0, 2);
  while (fake.length < 2) {
    const o = WORDS[Math.floor(r() * WORDS.length)].w;
    if (o !== word.w && !fake.includes(o)) fake.push(o);
  }
  return {
    kind: "yomu",
    key: `yomu:${word.w}`,
    word,
    choices: shuffle(r, [word.w, ...fake]),
  };
}

export function otoQ(r: Rng, word: Word): Q {
  const n = hakuOf(word.w).length;
  const lo = Math.max(1, n - (r() < 0.5 ? 1 : 2) + (n <= 2 ? 1 : 0));
  return {
    kind: "oto",
    key: `oto:${word.w}`,
    word,
    n,
    choices: [lo, lo + 1, lo + 2],
  };
}

export function mimiQ(r: Rng, pair: Pair): Q {
  return {
    kind: "mimi",
    key: `mimi:${pair.b}`,
    pair,
    ans: r() < 0.5 ? "a" : "b",
  };
}

/** かくれんぼ: ことばの 前後に、ならった 字を 1〜2こ ずつ つける */
const FILL = [
  ..."あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわ",
];
export function kakureQ(r: Rng, word: Word): Q {
  const pad = (n: number) =>
    Array.from({ length: n }, () => FILL[Math.floor(r() * FILL.length)]);
  const len = [...word.w].length;
  const total = Math.max(5, len + 2);
  const before = Math.floor(r() * (total - len + 1));
  const row = [...pad(before), ...word.w, ...pad(total - len - before)];
  return { kind: "kakure", key: `kakure:${word.w}`, word, row, at: before };
}

const head = (w: string) => [...w][0];
const tail = (w: string) => [...w][[...w].length - 1];

/** しりとりの 1つ分。つぎに なれる ことばが ある もの だけ */
export function shiriQ(r: Rng, now: Word): Q | null {
  const next = WORDS.filter((x) => x.w !== now.w && head(x.w) === tail(now.w));
  if (!next.length) return null;
  const ans = next[Math.floor(r() * next.length)];
  const wrong = shuffle(
    r,
    WORDS.filter((x) => head(x.w) !== tail(now.w) && x.w !== now.w),
  ).slice(0, 2);
  return {
    kind: "shiri",
    key: `shiri:${now.w}`,
    now,
    ans,
    choices: shuffle(r, [ans, ...wrong]),
  };
}

/** くぎる: 2〜3字の ことばを 3つ。ならべて 8字まで(390pxの 1行に 大きな 字で おさまる) */
export function kugiruQ(r: Rng, pool: Word[]): Q {
  const ok = shuffle(
    r,
    pool.filter((x) => x.w.length >= 2 && x.w.length <= 3),
  );
  const pick: Word[] = [];
  for (const x of ok) {
    if (pick.length === 3) break;
    if (pick.some((p) => p.w === x.w)) continue;
    if (pick.reduce((n, p) => n + p.w.length, x.w.length) > 8) continue;
    pick.push(x);
  }
  return {
    kind: "kugiru",
    key: `kugiru:${pick.map((p) => p.w).join("/")}`,
    words: pick,
  };
}

/* ---------- ゲーム ---------- */

export type GameId = "pun" | "kakure" | "shiri" | "oto" | "mimi" | "kugiru";
export type Game = { id: GameId; name: string; img: string; cs: string[] };

/** ならべる じゅん。cs は 学習指導要領 国語 1・2年 の コード */
export const GAMES: Game[] = [
  {
    id: "pun",
    name: "1ぷん よめるかな",
    img: "/manabi/photo/moji-tokei.webp",
    cs: ["K1c"],
  },
  {
    id: "kakure",
    name: "ことばの かくれんぼ",
    img: "/manabi/photo/moji-neko.webp",
    cs: ["K1c"],
  },
  {
    id: "shiri",
    name: "しりとり",
    img: "/manabi/photo/moji-kitsune.webp",
    cs: ["K1c", "K3b"],
  },
  {
    id: "oto",
    name: "てを たたこう",
    img: "/manabi/photo/moji-taiko.webp",
    cs: ["K1a"],
  },
  {
    id: "mimi",
    name: "みみ くらべ",
    img: "/manabi/photo/moji-mimi.webp",
    cs: ["K1a", "K1b"],
  },
  {
    id: "kugiru",
    name: "くぎって",
    img: "/manabi/photo/moji-kani.webp",
    cs: ["K1c"],
  },
];

/** 1回 8もん。まちがえた もの(miss)を 先に */
export const N = 8;
export function gameQs(id: GameId, r: Rng, miss: string[], played = 0): Q[] {
  const ws = shuffle(r, WORDS);
  const word = (k: string) => WORDS.find((x) => x.w === k.split(":")[1]);
  const again = miss.filter((k) => k.startsWith(`${id}:`));
  const out: Q[] = [];
  const add = (q: Q | null) =>
    q && out.length < N && !out.some((o) => o.key === q.key) && out.push(q);
  if (id === "pun") return ws.map((w) => yomuQ(r, w));
  if (id === "kakure") {
    again.forEach((k) => word(k) && add(kakureQ(r, word(k)!)));
    ws.filter((w) => [...w.w].length >= 2).forEach((w) => add(kakureQ(r, w)));
  }
  if (id === "oto") {
    again.forEach((k) => word(k) && add(otoQ(r, word(k)!)));
    ws.forEach((w) => add(otoQ(r, w)));
  }
  if (id === "mimi") {
    again.forEach((k) => {
      const p = PAIRS.find((x) => x.b === k.split(":")[1]);
      if (p) add(mimiQ(r, p));
    });
    // 小さい「ゃゅょ」は 1学期の おわりに 習う。はじめの 2かいは っ と のばす音 だけ
    shuffle(
      r,
      PAIRS.filter((p) => p.kind !== "y" || played >= 2),
    ).forEach((p) => add(mimiQ(r, p)));
  }
  if (id === "kugiru") for (let i = 0; i < 5; i++) add(kugiruQ(r, ws));
  if (id === "shiri") {
    // つながる しりとり: 1つ前の こたえが つぎの「いま」
    let now = ws.find((w) => shiriQ(r, w)) ?? ws[0];
    for (let i = 0; i < N; i++) {
      const q = shiriQ(r, now);
      if (!q || q.kind !== "shiri") break;
      out.push(q);
      now = q.ans;
    }
  }
  return out.slice(0, id === "kugiru" ? 5 : N);
}

/* ---------- きろく(この 端末の 中だけ) ---------- */

export type Kiroku = {
  /** 1ぷん よめるかな の 記録(日づけ と よめた 数) */
  pun: { d: string; n: number }[];
  /** まちがえた 問題の key(つぎの 回に 先に 出す) */
  miss: string[];
  /** ゲームごとに 遊んだ 回数 */
  played: Partial<Record<GameId, number>>;
};

export const KEY = "manabi:yomu:v1";
export const EMPTY: Kiroku = { pun: [], miss: [], played: {} };

export function readKiroku(raw: string | null): Kiroku {
  if (!raw) return EMPTY;
  try {
    return { ...EMPTY, ...(JSON.parse(raw) as Partial<Kiroku>) };
  } catch {
    return EMPTY;
  }
}

/** おすすめの ゲーム: はじめは 1ぷん、1ぷんで 4つ 未満なら 音の あそび から */
export function osusume(k: Kiroku): GameId {
  if (!k.pun.length) return "pun";
  const last = k.pun[k.pun.length - 1].n;
  const played = (g: GameId) => k.played[g] ?? 0;
  const order: GameId[] =
    last < 4
      ? ["oto", "shiri", "kakure", "pun"]
      : ["kakure", "mimi", "kugiru", "shiri", "oto", "pun"];
  return [...order].sort((a, b) => played(a) - played(b))[0];
}

/** 1ぷん チャレンジ の 問題(よむ を たくさん) */
export function punQs(r: Rng): Q[] {
  return shuffle(r, WORDS).map((w) => yomuQ(r, w));
}

export const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
};
