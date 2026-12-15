import { ch, chance, eq, int, NAMES, pick, shuffle, type Maker } from "./kit";
import type { Figure, ShapeKind } from "./types";

/*
 * 2ねん さんすう の 問題づくり。けいさん・くらしの 文章題・考える問題を まぜる。
 * lv(だんかい)1 は 図つき、2 は 図を へらし、3 は 数だけ(まちがえたら 図が出る)。
 */

const hissanFig = (a: number, b: number, op: "+" | "-"): Figure => ({
  k: "table",
  head: ["", "十のくらい", "一のくらい"],
  rows: [
    [" ", a >= 10 ? String(Math.floor(a / 10)) : " ", String(a % 10)],
    [op, b >= 10 ? String(Math.floor(b / 10)) : " ", String(b % 10)],
  ],
});

/* ---------- たし算・ひき算の ひっ算 ---------- */
const addH: Maker = (r, lv) => {
  const carry = chance(r, 0.6);
  let a: number, b: number;
  do {
    a = int(r, 11, 79);
    b = int(r, 11, 89 - a);
  } while ((a % 10 + b % 10 >= 10) !== carry || a + b > 99);
  return eq(`${a} + ${b} =`, a + b, lv === 1 ? { fig: hissanFig(a, b, "+") } : { help: hissanFig(a, b, "+"), hint: "位{くらい}を たてに そろえて、一の位{くらい}から。10を こえたら 十の位{くらい}へ 1。" });
};
const subH: Maker = (r, lv) => {
  const borrow = chance(r, 0.6);
  let a: number, b: number;
  do {
    a = int(r, 30, 98);
    b = int(r, 11, a - 1);
  } while ((a % 10 < b % 10) !== borrow);
  return eq(`${a} - ${b} =`, a - b, lv === 1 ? { fig: hissanFig(a, b, "-") } : { help: hissanFig(a, b, "-"), hint: "一の位{くらい}が ひけない ときは、十の位{くらい}から 10 かりよう。" });
};
const addWord: Maker = (r) => {
  const [x] = shuffle(r, NAMES);
  const a = int(r, 15, 48);
  const b = int(r, 12, 99 - a - 1);
  const thing = pick(r, [["シール", "まい"], ["どんぐり", "こ"], ["カード", "まい"]] as const);
  return eq(`${x}さんは ${thing[0]}を ${a}${thing[1]} もって います。${b}${thing[1]} もらうと 何{なん}${thing[1]}?`, a + b, {
    help: { k: "tape", rows: [{ parts: [{ len: a, text: `${a}${thing[1]}` }, { len: b, text: `${b}${thing[1]}` }] }], total: `? ${thing[1]}` },
  });
};
const subWord: Maker = (r) => {
  const a = int(r, 40, 99);
  const b = int(r, 12, a - 10);
  return eq(`いろがみが ${a}まい あります。${b}まい つかうと、のこりは 何{なん}まい?`, a - b, {
    help: { k: "tape", rows: [{ parts: [{ len: b, text: `${b}まい` }, { len: a - b, text: "?", q: true }] }], total: `${a}まい` },
  });
};
const checkSub: Maker = (r) => {
  const a = int(r, 40, 95);
  const b = int(r, 12, a - 5);
  return ch(`${a} - ${b} = ${a - b} の たしかめは どれ?`, `${a - b} + ${b}`, shuffle(r, [`${a - b} + ${b}`, `${a - b} - ${b}`, `${a} + ${b}`]));
};

/* ---------- 長さ ---------- */
const cmmm: Maker = (r) => {
  switch (int(r, 0, 4)) {
    case 0: { const c = int(r, 2, 15); return eq(`${c}cm は 何{なん}mm?`, c * 10); }
    case 1: { const c = int(r, 2, 15); return eq(`${c * 10}mm は 何{なん}cm?`, c); }
    case 2: { const c = int(r, 1, 12), m = int(r, 1, 9); return eq(`${c}cm${m}mm は 何{なん}mm?`, c * 10 + m, { help: { k: "scale", from: 0, to: c + 1, step: 0.1, every: 10, marks: [c + m / 10], unit: "cm" } }); }
    case 3: { const a = int(r, 2, 8), b = int(r, 1, 6); const m1 = int(r, 1, 4), m2 = int(r, 1, 4); return eq(`${a}cm${m1}mm + ${b}cm${m2}mm は 何{なん}mm?`, (a + b) * 10 + m1 + m2); }
    default: { const mm = int(r, 12, 98); return eq(`めもりを よもう。何{なん}mm?`, mm, { fig: { k: "scale", from: 0, to: Math.ceil(mm / 10) + 1, step: 0.1, every: 10, marks: [mm / 10], blank: [mm / 10], unit: "cm" } }); }
  }
};
const meter: Maker = (r) => {
  switch (int(r, 0, 3)) {
    case 0: { const m = int(r, 2, 9); return eq(`${m}m は 何{なん}cm?`, m * 100); }
    case 1: { const m = int(r, 1, 3), c = int(r, 1, 99); return eq(`${m}m${c}cm は 何{なん}cm?`, m * 100 + c); }
    case 2: { const a = int(r, 110, 190); const b = int(r, 10, 60); return eq(`${a}cm + ${b}cm は 何{なん}cm?`, a + b); }
    default: return ch("木{き}の 高{たか}さに あう のは?", "5m", ["5mm", "5cm", "5m"]);
  }
};

/* ---------- 数 ---------- */
const place3 = (r: Parameters<Maker>[0]) => {
  const h = int(r, 1, 9), t = int(r, 0, 9), o = int(r, 0, 9);
  return { h, t, o, n: h * 100 + t * 10 + o };
};
const kazu1000: Maker = (r) => {
  const { h, t, o, n } = place3(r);
  switch (int(r, 0, 5)) {
    case 0: return eq(`100が ${h}こ、10が ${t}こ、1が ${o}こで いくつ?`, n, { help: { k: "place", cols: ["百", "十", "一"], digits: [String(h), String(t), String(o)] } });
    case 1: return eq(`${n}の 十の位{くらい}の 数字{すうじ}は?`, t, { fig: { k: "place", cols: ["百", "十", "一"], digits: String(n).split("") } });
    case 2: { const k = int(r, 11, 99); return eq(`10が ${k}こで いくつ?`, k * 10); }
    case 3: { const a = int(r, 1, 9) * 10, b = int(r, 1, 9) * 10; return a + b >= 100 ? eq(`${a} + ${b} =`, a + b, { hint: `10が ${a / 10}こと ${b / 10}こ。` }) : eq(`${a + 100} - ${b} =`, a + 100 - b); }
    case 4: { const m = int(r, 1, 9) * 100; const v = m + pick(r, [1, 2, 3, 4, 6, 7, 8, 9]) * 10; return eq("赤{あか}い ▼の 数{かず}は いくつ?", v, { fig: { k: "scale", from: m, to: m + 100, step: 10, every: 5, marks: [v], blank: [v] }, hint: `${m}から 1めもり 10ずつ すすむよ。` }); }
    default: { const b = n + pick(r, [-10, -1, 1, 10]); return ch("大{おお}きい ほうを えらぼう", String(Math.max(n, b)), [String(n), String(b)].sort()); }
  }
};
const kazu10000: Maker = (r) => {
  const th = int(r, 1, 9), h = int(r, 0, 9), t = int(r, 0, 9), o = int(r, 0, 9);
  const n = th * 1000 + h * 100 + t * 10 + o;
  switch (int(r, 0, 4)) {
    case 0: return eq(`1000が ${th}こ、100が ${h}こ、10が ${t}こ、1が ${o}こで いくつ?`, n, { help: { k: "place", cols: ["千", "百", "十", "一"], digits: [th, h, t, o].map(String) } });
    case 1: { const k = int(r, 11, 99); return eq(`100が ${k}こで いくつ?`, k * 100); }
    case 2: { const a = int(r, 2, 9) * 100, b = int(r, 2, 9) * 100; return eq(`${a} + ${b} =`, a + b, { hint: `100が ${a / 100}こと ${b / 100}こ。` }); }
    case 3: { const m = th * 1000; const v = m + pick(r, [1, 2, 3, 4, 6, 7, 8, 9]) * 100; return eq("赤{あか}い ▼の 数{かず}は いくつ?", v, { fig: { k: "scale", from: m, to: m + 1000, step: 100, every: 5, marks: [v], blank: [v] }, hint: `${m}から 1めもり 100ずつ すすむよ。` }); }
    default: return eq(`${n}より 1 大{おお}きい 数{かず}は?`, n + 1);
  }
};

/* ---------- かさ ---------- */
const kasa: Maker = (r) => {
  switch (int(r, 0, 4)) {
    case 0: { const l = int(r, 2, 9); return eq(`${l}L は 何{なん}dL?`, l * 10); }
    case 1: { const l = int(r, 1, 3), d = int(r, 1, 9); return eq(`${l}L${d}dL は 何{なん}dL?`, l * 10 + d); }
    case 2: { const d = int(r, 2, 9); return eq(`${d}dL は 何{なん}mL?`, d * 100); }
    case 3: { const a = int(r, 2, 8), b = int(r, 1, 9); return eq(`1L${a}dL + ${b}dL は 何{なん}dL?`, 10 + a + b); }
    default: return ch("ぎゅうにゅうパック(大{だい})の かさに あう のは?", "1L", ["1mL", "1dL", "1L"]);
  }
};

/* ---------- 時こくと 時間 ---------- */
const jikan: Maker = (r) => {
  switch (int(r, 0, 3)) {
    case 0: { const h = int(r, 1, 3), m = pick(r, [10, 20, 30, 40, 50]); return eq(`${h}時間{じかん}${m}分{ぷん}は 何分{なんぷん}?`, h * 60 + m); }
    case 1: { const h = int(r, 7, 10), a = pick(r, [0, 10, 20]), b = pick(r, [30, 40, 50]); return eq(`${h}時{じ}${a === 0 ? "" : `${a}分{ぷん}`}から ${h}時{じ}${b}分{ぷん}までは 何分{なんぷん}?`, b - a, { fig: { k: "clock", h, m: b } }); }
    case 2: { const h = int(r, 1, 11), m = pick(r, [5, 15, 25, 35, 45, 55]); return ch("この とけいの 時{じ}こくを 選{えら}ぼう", `${h}時${m}分`, shuffle(r, [`${h}時${m}分`, `${(h % 12) + 1}時${m}分`, `${h}時${(m + 30) % 60}分`]), { fig: { k: "clock", h, m } }); }
    default: return eq("1日{にち}は 何時間{なんじかん}?", 24);
  }
};

/* ---------- 計算の くふう ---------- */
const kufuu: Maker = (r) => {
  switch (int(r, 0, 3)) {
    case 0: { const a = int(r, 12, 59), b = int(r, 1, 9); return eq(`${a} + (${b} + ${10 - b}) =`, a + 10); }
    case 1: { const a = int(r, 1, 9), b = int(r, 12, 48), x = 10 * int(r, 1, 3) + 10 - a; return eq(`${x} + ${b} + ${a} =`, x + b + a, { hint: `${x} + ${a} を 先{さき}に すると、きりの いい 数{かず}に なるよ。` }); }
    case 2: { const a = int(r, 5, 9) * 10, b = int(r, 5, 9) * 10; return eq(`${a} + ${b} =`, a + b, { hint: `10が ${a / 10}こと ${b / 10}こで 10が いくつ?` }); }
    default: { const a = int(r, 11, 18) * 10, b = int(r, 3, 9) * 10; return eq(`${a} - ${b} =`, a - b, { hint: `10が ${a / 10}こから ${b / 10}こを ひこう。` }); }
  }
};

/* ---------- かけ算 ---------- */
/** 人数の 読み(1人=ひとり、2人=ふたり) */
const nin = (n: number) => (n === 1 ? "1人{ひとり}" : n === 2 ? "2人{ふたり}" : `${n}人{にん}`);
const kuku = (dans: number[]): Maker => (r, lv) => {
  const a = pick(r, dans);
  const b = int(r, 1, 9);
  switch (int(r, 0, 3)) {
    case 0:
    case 1:
      return eq(`${a} × ${b} =`, a * b, lv === 1 ? { fig: { k: "array", rows: b, cols: a } } : lv === 2 ? { fig: { k: "array", rows: 1, cols: a }, hint: `${a}が ${b}つぶん。${a}を ${b}かい たそう。` } : {});
    case 2: {
      const things = pick(r, [["さら", "いちご", "こ"], ["はこ", "ケーキ", "こ"], ["ふくろ", "あめ", "こ"], ["かご", "みかん", "こ"]] as const);
      return eq(`1${things[0]}に ${things[1]}が ${a}${things[2]}ずつ。${b}${things[0]}では 何{なん}${things[2]}?`, a * b, { help: { k: "array", rows: b, cols: a } });
    }
    default:
      return ch(`「${nin(b)}に ${a}こずつ」の しきは どれ?`, `${a} × ${b}`, shuffle(r, [`${a} × ${b}`, `${b} × ${a}`, `${a} + ${b}`]), {
        why: `1人{ひとり}ぶんが ${a}こ、${nin(b)}ぶん なので ${a} × ${b}。`,
      });
  }
};
const kukuNext: Maker = (r) => {
  const a = int(r, 2, 9), b = int(r, 2, 8);
  return eq(`${a} × ${b} = ${a * b}。では ${a} × ${b + 1} =`, a * (b + 1), { hint: `いくつぶんが 1 ふえると、こたえは ${a} ふえる。` });
};
const kukuSwap: Maker = (r) => {
  const a = int(r, 6, 9), b = int(r, 2, 5);
  return eq(`${a} × ${b} は ${b} × ${a} と おなじ。こたえは?`, a * b);
};
/* ---------- テープ図 ---------- */
const tape: Maker = (r) => {
  const whole = int(r, 20, 60), part = int(r, 6, whole - 8);
  switch (int(r, 0, 2)) {
    case 0:
      return eq(`あめが 何{なん}こか ありました。${part}こ もらったので ${whole}こに なりました。はじめは 何{なん}こ?`, whole - part, {
        fig: { k: "tape", rows: [{ parts: [{ len: whole - part, text: "?", q: true }, { len: part, text: `${part}こ` }] }], total: `${whole}こ` },
      });
    case 1:
      return eq(`バスに 何人{なんにん}か のって いました。${part}人{にん} おりたので ${whole - part}人{にん}に なりました。はじめは 何人{なんにん}?`, whole, {
        fig: { k: "tape", rows: [{ parts: [{ len: whole - part, text: `${whole - part}人` }, { len: part, text: `${part}人` }] }], total: "? 人" },
      });
    default:
      return eq(`赤{あか}い 花{はな}は ${whole}本{ほん}、白{しろ}い 花{はな}は 赤{あか}より ${part}本{ほん} 少{すく}ない。白{しろ}い 花{はな}は 何本{なんぼん}?`, whole - part, {
        help: { k: "tape", rows: [{ label: "赤", parts: [{ len: whole, text: `${whole}本` }] }, { label: "白", parts: [{ len: whole - part, text: "?", q: true }] }] },
      });
  }
};

/* ---------- 分数 ---------- */
const bunsu: Maker = (r) => {
  const d = pick(r, [2, 3, 4]);
  switch (int(r, 0, 2)) {
    case 0: return ch("この 図{ず}は いくつに わけた 1つぶん?", `1/${d}`, ["1/2", "1/3", "1/4"], { fig: { k: "frac", d, n: 1, shape: chance(r, 0.5) ? "circle" : "bar" } });
    case 1: { const k = int(r, 2, 4); return eq(`${d * k}この 1/${d} は 何{なん}こ?`, k, { help: { k: "array", rows: d, cols: k } }); }
    default: return eq(`1/${d} の いくつぶんで もとの 大{おお}きさ?`, d, { fig: { k: "frac", d, n: 1 } });
  }
};

/* ---------- ひょうと グラフ ---------- */
const GRAPH_ICONS = [
  { k: "fish", name: "さかな" },
  { k: "onigiri", name: "おにぎり" },
  { k: "flower", name: "はな" },
  { k: "apple", name: "りんご" },
  { k: "banana", name: "バナナ" },
] as const;
const graph: Maker = (r) => {
  const icons = shuffle(r, GRAPH_ICONS).slice(0, 3);
  const ns = shuffle(r, [2, 3, 4, 5, 6, 7]).slice(0, 3);
  const fig: Figure = { k: "graph", cols: icons.map((ic, i) => ({ icon: ic.k, n: ns[i] })) };
  const names = icons.map((x) => x.name);
  switch (int(r, 0, 3)) {
    case 0: return ch("すきな ものしらべ。いちばん 多{おお}いのを タッチしよう", names[ns.indexOf(Math.max(...ns))], names, { fig });
    case 1: return ch("すきな ものしらべ。いちばん 少{すく}ないのを タッチしよう", names[ns.indexOf(Math.min(...ns))], names, { fig });
    case 2: return eq(`すきな ものしらべ。${names[0]}は ${names[1]}より いくつ ${ns[0] >= ns[1] ? "多{おお}い" : "少{すく}ない"}?`, Math.abs(ns[0] - ns[1]), { fig });
    default: return eq("すきな ものしらべ。ぜんぶで いくつ?", ns[0] + ns[1] + ns[2], { fig });
  }
};

/* ---------- 三角形と 四角形 ---------- */
const SH: ShapeKind[] = ["sankaku", "shikaku", "chouhoukei", "seihoukei", "chokaku-sankaku", "en"];
const NAME: Partial<Record<ShapeKind, string>> = { sankaku: "三角形", shikaku: "四角形", chouhoukei: "長方形", seihoukei: "正方形", "chokaku-sankaku": "直角三角形", en: "円" };
const shapes: Maker = (r) => {
  if (chance(r, 0.3)) {
    return pick(r, [eq("三角形{さんかくけい}の ちょう点{てん}は いくつ?", 3), eq("四角形{しかくけい}の へんは 何本{なんぼん}?", 4), eq("長方形{ちょうほうけい}の 直角{ちょっかく}は いくつ?", 4), eq("三角形{さんかくけい}の へんは 何本{なんぼん}?", 3)]);
  }
  // 答えが 2つに ならないように、同じ なかまに なる 形は 同じ 図に 入れない(正方形は 長方形の なかま)
  const target = pick(r, SH);
  const clash: Partial<Record<ShapeKind, ShapeKind[]>> = { sankaku: ["chokaku-sankaku"], shikaku: ["chouhoukei", "seihoukei"], chouhoukei: ["seihoukei"], seihoukei: ["chouhoukei"] };
  const rest = shuffle(r, SH.filter((k) => k !== target && !(clash[target] ?? []).includes(k)));
  const items = shuffle(r, [target, ...rest.slice(0, 2)]);
  return ch(`${NAME[target]}を タッチしよう`, NAME[target]!, items.map((k) => NAME[k]!), { fig: { k: "shapes", items } });
};

export const MAKERS2: Record<string, Maker[]> = {
  "hyou-to-graph": [graph],
  "tashizan-hissan": [addH, addH, addH, addWord],
  "hikizan-hissan": [subH, subH, subH, subWord, checkSub],
  "nagasa-cm-mm": [cmmm],
  "kazu-1000": [kazu1000],
  "kasa-l-dl-ml": [kasa],
  "jikoku-to-jikan": [jikan],
  "keisan-no-kufuu": [kufuu],
  "sankaku-shikaku": [shapes],
  "kakezan-1": [kuku([2, 5, 3, 4]), kuku([2, 5, 3, 4]), kukuNext],
  "kakezan-2": [kuku([6, 7, 8, 9, 1]), kuku([6, 7, 8, 9]), kukuSwap],
  "kazu-10000": [kazu10000],
  "nagai-nagasa": [meter],
  "tape-zu": [tape],
  "bunsu-2": [bunsu],
};
