import type { IllustName } from "@/components/manabi/Illust";
import { helpFigure } from "./scaffold";
import type { Exercise, Figure } from "./types";
import { UPPER } from "./sansu-upper";

/** 人数の 言いかた(1にん・2にん でなく ひとり・ふたり) */
const nin = (n: number) => (n === 1 ? "ひとり" : n === 2 ? "ふたり" : `${n}にん`);

/*
 * れんしゅう問題を その場で つくる(1ねん さんすう)
 *
 * 同じ単元でも、ボタンを押すたびに ちがう問題が出る。
 * 数をかえるだけでなく、次の3つをまぜて「丸暗記」にならないようにしている。
 *   1. けいさん・よみとり(指導要領の知識及び技能)
 *   2. くらしの場面の文章題(買いもの・おやつ・教室など)
 *   3. 考える問題(□をもとめる、くらべる、しきを えらぶ など)
 * 乱数は種(seed)から決まるので、同じ seed なら同じ問題になる(テストや印刷に使える)。
 */

/* ---------- 乱数 ---------- */
export type Rng = () => number;

/** 種から決まる乱数(mulberry32) */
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

/** lo 以上 hi 以下の整数 */
const int = (r: Rng, lo: number, hi: number) => lo + Math.floor(r() * (hi - lo + 1));
const pick = <T,>(r: Rng, xs: readonly T[]): T => xs[Math.floor(r() * xs.length)];
const shuffle = <T,>(r: Rng, xs: readonly T[]): T[] => {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const chance = (r: Rng, p: number) => r() < p;

/** だんかい。1=図を見て、2=図を へらして(かずの せん)、3=かずだけ */
export type Lv = 1 | 2 | 3;
/** 1つの問題をつくる関数 */
type Maker = (r: Rng, lv: Lv) => Exercise;

/* ---------- ことば ---------- */
const NAMES = ["はると", "ゆい", "そうた", "めい", "りく", "あおい", "ひなた", "こはる"] as const;
const two = (r: Rng) => {
  const [a, b] = shuffle(r, NAMES);
  return [a, b] as const;
};
/** 数えかたが かわらない ものだけを使う(「こ」「まい」「にん」「だい」) */
const THINGS = [
  { name: "あめ", c: "こ" },
  { name: "みかん", c: "こ" },
  { name: "どんぐり", c: "こ" },
  { name: "おはじき", c: "こ" },
  { name: "シール", c: "まい" },
  { name: "いろがみ", c: "まい" },
  { name: "カード", c: "まい" },
] as const;

/** 文章題の 題材に あう 絵(図を ●ではなく 題材の 絵で 見せる。絵が ない 題材は ●のまま) */
const subjectIcons = (q: string): IllustName[] | undefined => {
  if (/あめ/.test(q)) return ["candy"];
  if (/みかん/.test(q)) return ["orange"];
  if (/どんぐり/.test(q)) return ["donguri"];
  if (/車/.test(q)) return ["car"];
  if (/にん/.test(q)) return ["boy", "girl"];
  return undefined;
};

const ANIMALS: { k: IllustName; name: string }[] = [
  { k: "dog", name: "いぬ" },
  { k: "cat", name: "ねこ" },
  { k: "rabbit", name: "うさぎ" },
  { k: "bear", name: "くま" },
  { k: "panda", name: "パンダ" },
  { k: "pig", name: "ぶた" },
];

const GRAPH_ICONS: { k: IllustName; name: string }[] = [
  { k: "fish", name: "さかな" },
  { k: "onigiri", name: "おにぎり" },
  { k: "flower", name: "はな" },
  { k: "apple", name: "りんご" },
  { k: "banana", name: "バナナ" },
  { k: "candy", name: "あめ" },
];

/** むすんで くらべる 絵の くみあわせ(どうぶつと たべもの など、1つずつ くばる 場面) */
const PAIRS: [IllustName, IllustName][] = [["dog", "apple"], ["cat", "fish"], ["rabbit", "flower"], ["bear", "onigiri"], ["panda", "banana"], ["pig", "candy"]];
/** 1対1の 図で タッチする なまえ(Figure.tsx の ICON_NAME と 同じ) */
const ANIMAL_NAME: Partial<Record<IllustName, string>> = { dog: "いぬ", cat: "ねこ", rabbit: "うさぎ", bear: "くま", panda: "パンダ", pig: "ぶた" };
const THING_NAME: Partial<Record<IllustName, string>> = { apple: "りんご", fish: "さかな", flower: "はな", onigiri: "おにぎり", banana: "バナナ", candy: "あめ" };

/* ---------- とけいの ことば ---------- */
const fun = (m: number) => ([1, 3, 4, 6, 8, 0].includes(m % 10) ? `${m}ぷん` : `${m}ふん`);
const clockLabel = (h: number, m: number) => (m === 0 ? `${h}じ` : m === 30 ? `${h}じはん` : `${h}じ${fun(m)}`);
function clockChoices(h: number, m: number): string[] {
  const next = h === 12 ? 1 : h + 1;
  const prev = h === 1 ? 12 : h - 1;
  // よくある まちがい: みじかい はりを 次の数で よむ/ながい はりを みじかい はりと とりちがえる
  const wrongs = [clockLabel(next, m), clockLabel(prev, m), clockLabel(h, m === 0 ? 30 : m === 30 ? 0 : (m + 30) % 60)];
  return Array.from(new Set([clockLabel(h, m), ...wrongs])).sort();
}

/* ---------- 共通の部品 ---------- */
const eq = (q: string, a: number, fig?: Figure): Exercise => ({ q, a: String(a), ...(fig ? { fig } : {}) });
const choose = (q: string, a: string, choices: string[], fig?: Figure): Exercise => ({ q, a, choices, ...(fig ? { fig } : {}) });

/** たしざん。carry: true で くりあがり あり、false で なし */
const addCalc = (r: Rng, max: number, carry?: boolean): Exercise => {
  for (;;) {
    const a = int(r, carry ? 2 : 0, 9);
    const b = int(r, carry ? 2 : 0, 9);
    const s = a + b;
    if (s > max) continue;
    if (carry === true && s <= 10) continue;
    if (carry === false && s > 10) continue;
    return eq(`${a} + ${b} =`, s, !carry && s <= 10 && chance(r, 0.35) ? { k: "groups", parts: [a, b] } : undefined);
  }
};
/** ひきざん。borrow: true で 十いくつ − 1けた の くりさがり */
const subCalc = (r: Rng, borrow: boolean): Exercise => {
  if (borrow) {
    const b = int(r, 2, 9);
    const a = int(r, 11, b + 9);
    return eq(`${a} - ${b} =`, a - b);
  }
  const a = int(r, 2, 10);
  const b = int(r, 0, a);
  return eq(`${a} - ${b} =`, a - b, chance(r, 0.35) ? { k: "take", n: a, minus: b } : undefined);
};

/** □を もとめる(しきの きまりを 考える) */
const blankAdd = (r: Rng, max: number): Exercise => {
  const a = int(r, 1, Math.min(9, max - 1));
  const b = int(r, 1, Math.min(9, max - a));
  return chance(r, 0.5) ? eq(`□ + ${b} = ${a + b}  □は?`, a) : eq(`${a} + □ = ${a + b}  □は?`, b);
};
const blankSub = (r: Rng, max: number): Exercise => {
  const a = int(r, 2, max);
  const b = int(r, 1, Math.min(9, a));
  return chance(r, 0.5) ? eq(`${a} - □ = ${a - b}  □は?`, b) : eq(`□ - ${b} = ${a - b}  □は?`, a);
};

/** こたえの大きい しきは どっち?(計算せずに くらべられるか考える) */
const compareExpr = (r: Rng, max: number): Exercise => {
  for (;;) {
    const a = int(r, 1, 9);
    const b = int(r, 1, 9);
    const c = int(r, 1, 9);
    const d = int(r, 1, 9);
    if (a + b > max || c + d > max || a + b === c + d) continue;
    const x = `${a} + ${b}`;
    const y = `${c} + ${d}`;
    return choose("こたえが おおきいのは どっち?", a + b > c + d ? x : y, [x, y]);
  }
};

/** まちがえた ときの 図を つける(図が すでに あれば そのまま) */
const withHelp = (ex: Exercise, help: Figure): Exercise => (ex.fig ? ex : { ...ex, help });

/* ---------- くらしの 文章題 ---------- */
const wordAdd = (r: Rng, max: number, carry?: boolean): Exercise => {
  let a: number, b: number;
  do {
    a = int(r, 1, 9);
    b = int(r, 1, 9);
  } while (a + b > max || (carry === true && a + b <= 10) || (carry === false && a + b > 10));
  const t = pick(r, THINGS);
  const [p1, p2] = two(r);
  const e = wordAddQ(r, t, p1, p2, a, b);
  const ic = subjectIcons(e.q);
  return withHelp(e, a + b <= 10 ? { k: "groups", parts: [a, b], ...(ic ? { icons: ic } : {}) } : { k: "make10", a: Math.max(a, b), b: Math.min(a, b) });
};
const wordAddQ = (r: Rng, t: (typeof THINGS)[number], p1: string, p2: string, a: number, b: number): Exercise => {
  switch (int(r, 0, 3)) {
    case 0:
      return eq(`${p1}さんは ${t.name}を ${a}${t.c}、${p2}さんは ${b}${t.c} もって います。あわせて なん${t.c}?`, a + b);
    case 1:
      return eq(`こうえんで ${nin(a)} あそんで います。${nin(b)} きました。みんなで なんにん?`, a + b);
    case 2:
      return eq(`${t.name}を ${a}${t.c} もって います。おばあちゃんから ${b}${t.c} もらいました。ぜんぶで なん${t.c}?`, a + b);
    default:
      return eq(`ちゅうしゃじょうに 車{くるま}が ${a}だい。あとから ${b}だい きました。ぜんぶで なんだい?`, a + b);
  }
};
const wordSub = (r: Rng, borrow: boolean): Exercise => {
  let a: number, b: number;
  if (borrow) {
    b = int(r, 2, 9);
    a = int(r, 11, b + 9);
  } else {
    a = int(r, 3, 10);
    b = int(r, 1, a - 1);
  }
  const t = pick(r, THINGS);
  const [p1, p2] = two(r);
  const e = wordSubQ(r, t, p1, p2, a, b, borrow);
  const ic = subjectIcons(e.q);
  if (e.fig?.k === "match" && ic) e.fig = { ...e.fig, topIcons: ic, bottomIcons: ic };
  return withHelp(e, borrow ? { k: "break10", n: a, minus: b } : { k: "take", n: a, minus: b, ...(ic ? { icon: ic[0] } : {}) });
};
const wordSubQ = (r: Rng, t: (typeof THINGS)[number], p1: string, p2: string, a: number, b: number, borrow: boolean): Exercise => {
  switch (int(r, 0, 3)) {
    case 0:
      return eq(`${t.name}が ${a}${t.c} あります。${b}${t.c} つかうと、のこりは なん${t.c}?`, a - b);
    case 1:
      return eq(`${p1}さんは ${t.name}を ${a}${t.c}、${p2}さんは ${b}${t.c} もって います。ちがいは なん${t.c}?`, a - b, !borrow ? { k: "match", top: a, bottom: b } : undefined);
    case 2:
      // もとめる のは「のこりの ぶぶん」(求補)
      return eq(`こどもが ぜんぶで ${nin(a)} います。そのうち ${nin(b)}が ぼうしを かぶって います。かぶって いない こどもは なんにん?`, a - b);
    default:
      return eq(`バスに ${nin(a)} のって います。つぎの バスていで ${nin(b)} おりました。いま なんにん?`, a - b);
  }
};

/** しきを えらぶ(場面を しきに あらわす) */
const whichExpr = (r: Rng): Exercise => {
  const a = int(r, 4, 9);
  const b = int(r, 1, a - 1);
  const t = pick(r, THINGS);
  const isAdd = chance(r, 0.5);
  const q = isAdd
    ? `${t.name}が ${a}${t.c}。${b}${t.c} ふえました。どの しきに なる?`
    : `${t.name}が ${a}${t.c}。${b}${t.c} へりました。どの しきに なる?`;
  const plus = `${a} + ${b}`;
  const minus = `${a} - ${b}`;
  return choose(q, isAdd ? plus : minus, shuffle(r, [plus, minus]));
};

/* ---------- 単元ごとの つくりかた ---------- */

/** なかまづくりと かず(10まで)。10の わくは ぱっと見(1つずつ 数える ひまを あたえない) */
const kazu10: Maker[] = [
  (r) => {
    const n = int(r, 1, 10);
    if (chance(r, 0.5)) return eq("●は いくつ?", n, { k: "dots", n });
    return { ...eq("ぱっと 見{み}て、ぜんぶで いくつ?", n, { k: "tenframe", n }), flash: true, hint: "上{うえ}の だんは 5こ。下{した}の だんは いくつかな。" };
  },
  (r) => {
    let top: number, bottom: number;
    do {
      top = int(r, 2, 8);
      bottom = int(r, 2, 8);
    } while (top === bottom);
    const [ta, tb] = pick(r, PAIRS);
    const names = [ANIMAL_NAME[ta] ?? "うえ", THING_NAME[tb] ?? "した"];
    return choose("多{おお}い ほうを タッチしよう", top > bottom ? names[0] : names[1], names, { k: "match", top, bottom, topIcons: [ta], bottomIcons: [tb] });
  },
  (r) => {
    const n = int(r, 1, 9);
    return chance(r, 0.5) ? eq(`${n}より 1 大{おお}きい かずは?`, n + 1) : eq(`${n + 1}より 1 小{ちい}さい かずは?`, n);
  },
  () => ({ ...eq("●は いくつ?", 0, { k: "tenframe", n: 0 }), hint: "1こも ない ことを あらわす 数{かず}が あるよ。" }),
];

/** なんばんめ */
const nanbanme: Maker[] = [
  (r) => {
    const row = shuffle(r, ANIMALS).slice(0, 5);
    const k = int(r, 0, 4);
    const fromBack = chance(r, 0.4);
    const front = chance(r, 0.5) ? "left" : "right";
    const target = fromBack ? row[4 - k] : row[k];
    const others = shuffle(r, row.filter((x) => x !== target)).slice(0, 2);
    return choose(
      `${fromBack ? "うしろ" : "まえ"}から ${k + 1}ばんめを タッチしよう`,
      target.name,
      shuffle(r, [target, ...others]).map((x) => x.name),
      { k: "row", items: row.map((x) => x.k), front },
    );
  },
  (r) => {
    const row = shuffle(r, ANIMALS).slice(0, 5);
    const i = int(r, 0, 4);
    const fromBack = chance(r, 0.4);
    const front = chance(r, 0.5) ? "left" : "right";
    return eq(`${row[i].name}は ${fromBack ? "うしろ" : "まえ"}から なんばんめ?`, fromBack ? 5 - i : i + 1, {
      k: "row",
      items: row.map((x) => x.k),
      front,
    });
  },
  (r) => {
    const n = int(r, 5, 6);
    const k = int(r, 1, n - 1);
    return eq("いろが ついて いるのは まえから いくつ?", k, {
      k: "row",
      items: Array.from({ length: n }, () => "car" as IllustName),
      mark: Array.from({ length: k }, (_, i) => i),
      front: chance(r, 0.5) ? "left" : "right",
    });
  },
  (r) => {
    const row = shuffle(r, ANIMALS).slice(0, 5);
    // となりは「すぐ まえ・すぐ うしろ」で きく(「すぐ ひだり」は 見る 人で 答えが かわる)
    const i = int(r, 1, 3);
    const ahead = chance(r, 0.5);
    const ans = ahead ? row[i - 1] : row[i + 1];
    const others = shuffle(r, row.filter((x) => x !== ans && x !== row[i])).slice(0, 2);
    return choose(`${row[i].name}の すぐ ${ahead ? "まえ" : "うしろ"}に いる どうぶつを タッチしよう`, ans.name, shuffle(r, [ans, ...others]).map((x) => x.name), {
      k: "row",
      items: row.map((x) => x.k),
      front: chance(r, 0.5) ? "left" : "right",
    });
  },
];

/** いくつと いくつ(かくれた ●を あてる。たしざん・ひきざんの ことばは つかわない) */
const hidden = (n: number, a: number): Exercise => ({
  ...eq(`ぜんぶで ${n}こ。はこの 中{なか}は いくつ?`, n - a, { k: "parts", n, show: a, cover: true }),
  hint: `${a}の つぎから、${n}まで ゆびを おって かぞえよう。`,
  after: { k: "groups", parts: [a, n - a] },
  then: `${n}は ${a}と ${n - a}。`,
});
const ikutsu: Maker[] = [
  (r, lv) => {
    const n = lv === 1 ? int(r, 3, 6) : int(r, 5, 9);
    return hidden(n, int(r, 1, n - 1));
  },
  (r, lv) => {
    const a = int(r, 1, 9);
    // 10は「あと いくつで 10こ」。はじめは わくを ぱっと見、なれたら 数だけ
    if (lv === 3) return { ...eq(`●が ${a}こ。あと いくつで 10こ?`, 10 - a), help: { k: "tenframe", n: a, focus: "empty" } };
    return { ...eq("ぱっと 見{み}て。あと いくつで 10?", 10 - a, { k: "tenframe", n: a }), flash: true, hint: "あいて いる ますを 数{かぞ}えよう。", then: `${a}と ${10 - a}で 10。` };
  },
  (r) => {
    const n = int(r, 4, 10);
    return hidden(n, int(r, 1, n - 1));
  },
];

const tashizan1: Maker[] = [(r) => addCalc(r, 10, false), (r) => addCalc(r, 10, false), (r) => wordAdd(r, 10, false), (r) => blankAdd(r, 10), whichExpr];
const hikizan1: Maker[] = [(r) => subCalc(r, false), (r) => subCalc(r, false), (r) => wordSub(r, false), (r) => blankSub(r, 10), whichExpr];

/** ながさ(テープは 色の なまえで さす。「あ」「い」の 記号で こたえさせない) */
const LABELS = ["あ", "い", "う"];
const COLORS = ["あか", "あお", "きいろ"];
const nagasa: Maker[] = [
  (r) => {
    const n = int(r, 2, 3);
    const lens = shuffle(r, [2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, n);
    const items = lens.map((len, i) => ({ label: COLORS[i], len }));
    const best = items.reduce((a, b) => (b.len > a.len ? b : a));
    return choose(n === 2 ? "ながい ほうを タッチしよう" : "いちばん ながいのを タッチしよう", best.label, COLORS.slice(0, n), { k: "bars", items });
  },
  (r) => {
    const len = int(r, 2, 10);
    return eq("ますは いくつ?", len, { k: "bars", items: [{ label: "あお", len }], unit: true });
  },
  (r) => {
    const [a, b] = shuffle(r, [2, 3, 4, 5, 6, 7, 8, 9, 10]);
    return eq("ますが いくつ ちがう?", Math.abs(a - b), {
      k: "bars",
      items: [
        { label: "あか", len: a },
        { label: "あお", len: b },
      ],
      unit: true,
    });
  },
  (r) => {
    // はしが ずれた 2本。みじかい ほうを 右に ずらして、見た目では ながく 見える ように する
    const a = int(r, 5, 9);
    const b = int(r, 3, a - 1);
    const longIsRed = chance(r, 0.5);
    const [ra, rb] = longIsRed ? [a, b] : [b, a];
    const shift = a - b + int(r, 1, 2);
    const items = longIsRed ? [{ label: "あか", len: ra }, { label: "あお", len: rb, x: shift }] : [{ label: "あか", len: ra, x: shift }, { label: "あお", len: rb }];
    return {
      ...choose("ながい ほうを タッチしよう", longIsRed ? "あか" : "あお", ["あか", "あお"], { k: "bars", items, unit: true }),
      hint: "あかと あお、ますを それぞれ かぞえよう。",
      after: { k: "bars", items: [{ label: "あか", len: ra }, { label: "あお", len: rb }], unit: true },
    };
  },
];

/** かずを せいりしよう(絵グラフ) */
const graphQ: Maker = (r) => {
  const icons = shuffle(r, GRAPH_ICONS).slice(0, 3);
  const ns = shuffle(r, [1, 2, 3, 4, 5, 6, 7]).slice(0, 3);
  const cols = icons.map((ic, i) => ({ icon: ic.k, n: ns[i] }));
  const fig: Figure = { k: "graph", pic: true, cols };
  const names = icons.map((x) => x.name);
  const max = ns.indexOf(Math.max(...ns));
  const min = ns.indexOf(Math.min(...ns));
  switch (int(r, 0, 3)) {
    case 0:
      return choose("いちばん おおいのを タッチしよう", names[max], names, fig);
    case 1:
      return choose("いちばん すくないのを タッチしよう", names[min], names, fig);
    case 2: {
      const i = int(r, 0, 2);
      return eq(`${names[i]}は いくつ?`, ns[i], fig);
    }
    default: {
      const [i, j] = [max, min];
      return eq(`${names[i]}は ${names[j]}より いくつ おおい?`, ns[i] - ns[j], fig);
    }
  }
};

/** 10より おおきい かず(20まで) */
const kazu20: Maker[] = [
  (r) => {
    const n = int(r, 11, 20);
    return eq("いくつ?", n, chance(r, 0.5) ? { k: "tenframe", n } : { k: "tens", tens: Math.floor(n / 10), ones: n % 10 });
  },
  (r) => {
    const k = int(r, 1, 9);
    return chance(r, 0.5) ? eq(`10と ${k}で いくつ?`, 10 + k) : { ...eq("ぱっと 見{み}て、ぜんぶで いくつ?", 10 + k, { k: "tenframe", n: 10 + k }), flash: true, then: `10と ${k}で ${10 + k}。` };
  },
  (r) => {
    const from = int(r, 6, 10);
    const b = int(r, from + 1, from + 9);
    return eq("□に 入{はい}る かずは?", b, { k: "line", from, to: from + 10, blank: [b] });
  },
  (r) => {
    const n = int(r, 11, 18);
    const d = int(r, 1, 2);
    return chance(r, 0.5) ? eq(`${n}より ${d} 大{おお}きい かずは?`, n + d) : eq(`${n}より ${d} 小{ちい}さい かずは?`, n - d);
  },
  (r) => {
    const [a, b] = shuffle(r, [11, 12, 13, 14, 15, 16, 17, 18, 19, 20]);
    return choose("おおきい ほうを えらぼう", String(Math.max(a, b)), [String(a), String(b)].sort());
  },
  (r) => {
    const k = int(r, 1, 9);
    return chance(r, 0.5) ? eq(`10 + ${k} =`, 10 + k) : eq(`${10 + k} - ${k} =`, 10);
  },
  // 2ずつ・5ずつ かぞえる(まとめて かぞえる)
  (r) => {
    const step = pick(r, [2, 5]);
    const start = step === 2 ? pick(r, [2, 4, 6]) : 5;
    const seq = [0, 1, 2, 3].map((i) => start + step * i);
    return eq(`${step}ずつ かぞえます。${seq.slice(0, 3).join("、")}、□  □は?`, seq[3]);
  },
  // おなじ かずずつ わける(等分)
  (r) => {
    const people = pick(r, [2, 2, 3]);
    const each = int(r, 2, people === 2 ? 6 : 4);
    const t = pick(r, THINGS);
    return eq(`${t.name}が ${people * each}${t.c}。${nin(people)}で おなじ かずずつ わけると、ひとり なん${t.c}?`, each, {
      k: "dots",
      n: people * each,
      cols: each,
    });
  },
];

/** とけい(なんじ・なんじはん) */
const tokei1: Maker[] = [
  (r) => {
    const h = int(r, 1, 12);
    const m = pick(r, [0, 30]);
    return choose("なんじ?", clockLabel(h, m), clockChoices(h, m), { k: "clock", h, m });
  },
  (r) => {
    const h = int(r, 6, 9);
    return choose(`あさ ${h}じに がっこうへ いきます。とけいは どれ?`, clockLabel(h, 0), clockChoices(h, 0), { k: "clock", h, m: 0 });
  },
];

/** 3つの かずの けいさん */
const mittsu: Maker[] = [
  (r) => {
    const a = int(r, 1, 6);
    const b = int(r, 1, 10 - a);
    const c = int(r, 1, 9);
    return eq(`${a} + ${b} + ${c} =`, a + b + c);
  },
  (r) => {
    const a = int(r, 5, 10);
    const b = int(r, 1, a - 2);
    const c = int(r, 1, a - b);
    return eq(`${a} - ${b} - ${c} =`, a - b - c);
  },
  (r) => {
    const a = int(r, 3, 9);
    const b = int(r, 1, a);
    const c = int(r, 1, 9);
    return chance(r, 0.5) ? eq(`${a} - ${b} + ${c} =`, a - b + c) : eq(`${a} + ${c} - ${b} =`, a + c - b);
  },
  (r) => {
    const a = int(r, 4, 9);
    const b = int(r, 1, a - 1);
    const c = int(r, 1, 5);
    return eq(`バスに ${nin(a)}。${nin(b)} おりて、${nin(c)} のった。なんにん?`, a - b + c);
  },
];

/** かさ */
const kasa: Maker[] = [
  (r) => {
    const n = int(r, 2, 3);
    const lv = shuffle(r, [2, 3, 4, 5, 6, 7, 8, 9]).slice(0, n);
    const items = lv.map((level, i) => ({ label: LABELS[i], level }));
    const best = items.reduce((a, b) => (b.level > a.level ? b : a));
    return choose(n === 2 ? "みずが おおい ほうを タッチしよう" : "いちばん おおい コップを タッチしよう", best.label, LABELS.slice(0, n), { k: "cups", items });
  },
  (r) => {
    const a = int(r, 3, 9);
    const b = int(r, 1, a - 1);
    return eq("ちがいは コップ なんばい?", a - b, { k: "match", top: a, bottom: b, topIcons: ["water"], bottomIcons: ["water"] });
  },
  (r) => {
    const a = int(r, 2, 6);
    const b = int(r, 2, 6);
    return eq("あわせて コップ なんばい?", a + b, { k: "groups", parts: [a, b], icons: ["water"] });
  },
];

const tashizan2: Maker[] = [(r) => addCalc(r, 18, true), (r) => addCalc(r, 18, true), (r) => addCalc(r, 18, true), (r) => wordAdd(r, 18, true), (r) => compareExpr(r, 18)];
const hikizan2: Maker[] = [(r) => subCalc(r, true), (r) => subCalc(r, true), (r) => subCalc(r, true), (r) => wordSub(r, true), (r) => blankSub(r, 18)];

/** かたちあそび(考える問題を ならべて えらぶ) */
const SHAPE_Q: Exercise[] = [
  { q: "よく ころがるのは?", a: "ボールの かたち", choices: ["はこの かたち", "ボールの かたち"] },
  { q: "たかく つめるのは?", a: "はこの かたち", choices: ["はこの かたち", "ボールの かたち"] },
  { q: "トイレットペーパーの しんは どれ?", a: "つつの かたち", choices: ["はこの かたち", "つつの かたち", "ボールの かたち"] },
  { q: "ティッシュの はこは どれ?", a: "はこの かたち", choices: ["はこの かたち", "つつの かたち", "ボールの かたち"] },
  { q: "かんづめの かんは どれ?", a: "つつの かたち", choices: ["はこの かたち", "つつの かたち", "ボールの かたち"] },
  { q: "なぞると ◯に なるのは?", a: "つつの かたち", choices: ["はこの かたち", "つつの かたち"] },
  { q: "さいころの めんは どんな かたち?", a: "しかく", choices: ["まる", "しかく", "さんかく"] },
  { q: "ころがらないのは?", a: "はこの かたち", choices: ["はこの かたち", "つつの かたち", "ボールの かたち"] },
  { q: "どの むきでも ころがるのは?", a: "ボールの かたち", choices: ["はこの かたち", "つつの かたち", "ボールの かたち"] },
];

/** ひろさ */
const hirosa: Maker[] = [
  (r) => {
    let a: { w: number; h: number }, b: { w: number; h: number };
    do {
      a = { w: int(r, 2, 5), h: int(r, 2, 4) };
      b = { w: int(r, 2, 5), h: int(r, 2, 4) };
    } while (a.w * a.h === b.w * b.h);
    return choose("ひろい ほうを タッチしよう", a.w * a.h > b.w * b.h ? "あ" : "い", ["あ", "い"], {
      k: "grid",
      items: [
        { label: "あ", ...a },
        { label: "い", ...b },
      ],
    });
  },
  (r) => {
    const w = int(r, 2, 5);
    const h = int(r, 1, 4);
    return eq("ますは いくつ?", w * h, { k: "grid", items: [{ label: "あ", w, h }] });
  },
  (r) => {
    const h = int(r, 2, 3);
    const w1 = int(r, 3, 5);
    const w2 = int(r, 2, w1 - 1);
    return eq("ますが いくつ ちがう?", (w1 - w2) * h, {
      k: "grid",
      items: [
        { label: "あ", w: w1, h },
        { label: "い", w: w2, h },
      ],
    });
  },
];

/** おおきい かず(100と すこし) */
const kazu100: Maker[] = [
  (r) => {
    const t = int(r, 2, 9);
    const o = int(r, 0, 9);
    return { ...eq("ぱっと 見{み}て、なんぼん?", t * 10 + o, { k: "tens", tens: t, ones: o }), flash: true, hint: "たばを 10、20、30…と かぞえて、ばらを たそう。" };
  },
  (r) => {
    const t = int(r, 2, 9);
    const o = int(r, 1, 9);
    return eq(`10が ${t}つと 1が ${o}つで いくつ?`, t * 10 + o);
  },
  (r) => {
    const n = int(r, 21, 99);
    return chance(r, 0.5)
      ? eq(`${n}の 十{じゅう}のくらいの すうじは?`, Math.floor(n / 10))
      : eq(`${n}の 一{いち}のくらいの すうじは?`, n % 10);
  },
  (r) => {
    const n = pick(r, [39, 49, 59, 69, 79, 89, 99, int(r, 21, 98)]);
    return eq(`${n}より 1 大{おお}きい かずは?`, n + 1);
  },
  (r) => {
    const from = int(r, 90, 105);
    const b = int(r, from + 1, from + 9);
    return eq("□に 入{はい}る かずは?", b, { k: "line", from, to: from + 10, blank: [b] });
  },
  (r) => {
    const a = int(r, 1, 8);
    const b = int(r, 1, 9 - a);
    return chance(r, 0.5) ? eq(`${a * 10} + ${b * 10} =`, (a + b) * 10) : eq(`${(a + b) * 10} - ${b * 10} =`, a * 10);
  },
  (r) => {
    const t = int(r, 2, 9);
    const o = int(r, 0, 8);
    const d = int(r, 1, 9 - o);
    return chance(r, 0.5) ? eq(`${t * 10 + o} + ${d} =`, t * 10 + o + d) : eq(`${t * 10 + o + d} - ${d} =`, t * 10 + o);
  },
  (r) => {
    const step = pick(r, [5, 10]);
    const start = step * int(r, 1, 4);
    const seq = [0, 1, 2, 3].map((i) => start + step * i);
    return eq(`${step}ずつ かぞえます。${seq.slice(0, 3).join("、")}、□  □は?`, seq[3]);
  },
  (r) => {
    const a = 10 * int(r, 3, 10);
    const b = 10 * int(r, 1, Math.min(5, a / 10 - 1));
    return eq(`${a}えん もって います。${b}えんの ガムを かうと、のこりは なんえん?`, a - b);
  },
];

/** なんじ なんぷん */
const tokei2: Maker[] = [
  (r) => {
    const h = int(r, 1, 12);
    const m = chance(r, 0.7) ? 5 * int(r, 1, 11) : int(r, 1, 59);
    return choose("なんじ なんぷん?", clockLabel(h, m), clockChoices(h, m), { k: "clock", h, m });
  },
  (r) => {
    const k = int(r, 1, 11);
    return eq("なんぷん?", 5 * k, { k: "clock", h: int(r, 1, 11), m: 5 * k });
  },
  (r) => {
    // みじかい はりは 2つの すうじの あいだ: ちいさい ほうを よむ
    const h = int(r, 1, 11);
    const k = int(r, 1, 11);
    return choose(
      "なんじ なんぷん?",
      clockLabel(h, 5 * k),
      clockChoices(h, 5 * k),
      { k: "clock", h, m: 5 * k },
    );
  },
  (r) => {
    const [what, h] = pick(r, [["おきる", int(r, 6, 7)], ["きゅうしょく", 12], ["おやつ", 3], ["ねる", int(r, 8, 9)]] as const);
    const m = 5 * int(r, 1, 11);
    return choose(`${what} じかん。なんじ なんぷん?`, clockLabel(h, m), clockChoices(h, m), { k: "clock", h, m });
  },
];

/** ずを つかって かんがえよう */
const kidsRow = (n: number, mark: number[]): Figure => ({ k: "row", items: Array.from({ length: n }, (_, i) => (i % 2 === 0 ? "boy" : "girl")), mark, front: "left" });
const zu: Maker[] = [
  (r, lv) => {
    const k = int(r, 2, 7);
    const after = int(r, 1, 5);
    const fig = kidsRow(k + after, [k - 1]);
    // 図に して かんがえる れんしゅう: だんかい1は 図つき。のこりは まちがえた ときに 図が 出る
    return { ...eq(`${k}ばんめの ひとの うしろに ${nin(after)}。ぜんぶで なんにん?`, k + after, lv <= 2 ? fig : undefined), help: fig };
  },
  (r, lv) => {
    const n = int(r, 6, 10);
    const k = int(r, 2, n - 1);
    const fig = kidsRow(n, Array.from({ length: k }, (_, i) => i));
    return { ...eq(`${nin(n)}の れつ。${k}ばんめの うしろは なんにん?`, n - k, lv <= 2 ? fig : undefined), help: fig };
  },
  (r) => {
    const chairs = int(r, 5, 12);
    const kids = int(r, 2, chairs - 1);
    return eq("いすは いくつ あまる?", chairs - kids, {
      k: "match",
      top: chairs,
      bottom: kids,
      topIcons: ["isu"],
      bottomIcons: ["boy", "girl"],
    });
  },
  (r) => {
    const a = int(r, 3, 9);
    const d = int(r, 1, 5);
    return chance(r, 0.5)
      ? eq(`あかは ${a}まい。あおは あかより ${d}まい おおい。あおは なんまい?`, a + d)
      : eq(`りんご ${a + d}こ。みかんは ${d}こ すくない。みかんは なんこ?`, a);
  },
  (r) => {
    const n = int(r, 5, 9);
    const k = int(r, 2, n - 2);
    return eq(`${nin(n)} ならんで います。まえから ${k}ばんめは うしろから なんばんめ?`, n - k + 1);
  },
];

/** かたちづくり(いろいたの まいすう) */
const tileShape = (r: Rng): Exercise => {
  const cols = int(r, 1, 3);
  const rows = int(r, 1, 2);
  const cells: [number, number, number][] = [];
  for (let y = 0; y < rows; y++)
    for (let x = 0; x < cols; x++) {
      // 1マスに 1まい か 2まい(2まいで しかく)
      const o = int(r, 0, 3);
      cells.push([x, y, o]);
      if (chance(r, 0.5)) cells.push([x, y, (o + 2) % 4]);
    }
  return { ...eq("さんかくは なんまい?", cells.length, { k: "tiles", cells }), hint: "いろいたの さかいめの せんを たどって かぞえよう。" };
};
// 「つくれる?」の ことばで こたえる 問いは やめた(1年算数の作り直し 12/18)。いろいたの 図を 見て 数で こたえる
const katachiZukuri: Maker[] = [tileShape, tileShape];

/** 1ねんの まとめ(いろいろな 単元から) */
const matome: Maker[] = [
  ...ikutsu.slice(0, 1),
  (r) => addCalc(r, 18, true),
  (r) => subCalc(r, true),
  ...kazu100.slice(1, 3),
  tokei1[0],
  graphQ,
  mittsu[0],
  zu[0],
  (r) => compareExpr(r, 18),
];

const MAKERS: Record<string, Maker[]> = {
  "kazu-10": kazu10,
  nanbanme,
  "ikutsu-to-ikutsu": ikutsu,
  "tashizan-1": tashizan1,
  "hikizan-1": hikizan1,
  nagasa,
  seiri: [graphQ],
  "kazu-20": kazu20,
  "tokei-1": tokei1,
  "mittsu-no-kazu": mittsu,
  kasa,
  "tashizan-2": tashizan2,
  "katachi-asobi": [(r) => pick(r, SHAPE_Q)],
  "hikizan-2": hikizan2,
  hirosa,
  "kazu-100": kazu100,
  "tokei-2": tokei2,
  "zu-de-kangaeru": zu,
  "katachi-zukuri": katachiZukuri,
  matome,
};

/** つくれる問題の はばが せまい単元は、少なめに出す */
const FEWER: Record<string, number> = { "katachi-asobi": 6 };

/** 教科ごとの 問題の つくりかた(2年生からは 学年ごとの ファイル) */
const BY_COURSE: Record<string, Record<string, Maker[]>> = { sansu1: MAKERS, ...UPPER };

/** この単元で 問題を つくれるか */
export const canGenerate = (course: string, unit: string) => !!BY_COURSE[course]?.[unit];

/**
 * 問題を count もん つくる。同じ問題は くりかえさない。
 * つくりかたを順番に まわすので、計算だけ・文章題だけに かたよらない。
 */
export function generate(course: string, unit: string, seed: number, count = 8): Exercise[] {
  if (!canGenerate(course, unit)) return [];
  const makers = BY_COURSE[course][unit];
  count = Math.min(count, FEWER[unit] ?? count);
  const r = makeRng(seed);
  const order = shuffle(r, makers);
  const out: Exercise[] = [];
  const seen = new Set<string>();
  for (let i = 0, guard = 0; out.length < count && guard < count * 30; guard++) {
    const lv = lvOf(out.length, count);
    const ex = scaffold(order[i % order.length](r, lv), lv);
    i++; // 同じ問題しか出せない つくりかたで 止まらないよう、つぎへ すすむ
    const key = ex.q + JSON.stringify(ex.fig ?? null) + ex.a;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(ex);
  }
  return out;
}

/** はじめの 3わりは 図を見て、つぎの 3わりは 図を へらして、のこりは かずだけ */
export const lvOf = (i: number, count: number): Lv => (i < Math.round(count * 0.375) ? 1 : i < Math.round(count * 0.75) ? 2 : 3);

/** 「かくれて いるのは」「ふくろの 中」など、見えない 数を きく もんだいか */
const hides = (ex: Exercise) => /かくれて いる|ふくろの 中/.test(ex.q);

/**
 * だんかいに あわせて 図を つけかえる。
 *   1: かぞえれば わかる図(しきから つくる)
 *   2: かずの せん(じぶんで たどる)
 *   3: 図なし(まちがえたら たすけの図が出る)
 * 時計・グラフなど、図が もんだいの 一部の ものは そのまま。
 */
export function scaffold(ex: Exercise, lv: Lv): Exercise {
  const help = helpFigure(ex);
  const out: Exercise = { ...ex, lv };
  if (!help) return out;
  const given = ex.fig && JSON.stringify(ex.fig) === JSON.stringify(help);
  if (ex.fig && !given) return out; // もんだいの 一部の 図
  // かくれた 数を きく もんだいは、はこを しめた 図を 出す(まちがえたら help で 中が 見える)
  // 3つの かずの ひきざんは、はじめの 数だけ 見せる(のこりの 図だと、しきを よまずに 数えて 答えが 出て しまう)
  const three = ex.q.match(/^(\d+) - \d+ - \d+ =$/);
  if (lv === 1 && three) return { ...out, fig: { k: "groups", parts: [Number(three[1])] }, help };
  if (lv === 1) return { ...out, fig: hides(ex) && help.k === "parts" ? { ...help, cover: true } : help, help };
  const { fig: _drop, ...rest } = out;
  void _drop;
  if (lv === 2) {
    const n = Number(ex.a);
    if (Number.isInteger(n) && n >= 0 && n <= 20 && !ex.choices) {
      const big = Math.max(n, ...(ex.q.match(/\d+/g) ?? []).map(Number));
      if (big <= 20) return { ...rest, fig: { k: "line", from: 0, to: big <= 10 ? 10 : 20 }, help };
    }
  }
  return { ...rest, help };
}

/**
 * 教科書の問題(きまった問題)にも 同じ だんかいを つける。
 * しきから 図を つくれる問題が 3もん 以上 ある 単元だけ(時計・形などは そのまま)。
 */
export function scaffoldList(items: Exercise[]): Exercise[] {
  if (items.filter((ex) => helpFigure(ex)).length < 3) return items;
  return items.map((ex, i) => (ex.lv ? ex : scaffold(ex, lvOf(i, items.length))));
}
