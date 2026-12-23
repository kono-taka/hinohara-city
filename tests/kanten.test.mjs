// 総点検の 観点(scripts/kanten.mjs)が、わざと まちがえた 単元を ほんとうに 見つけるか。
// いま 0件の 型は、点検が 動いて いないのか 直って いるのか 見分けが つかないので、ここで 確かめる。
import test from "node:test";
import assert from "node:assert/strict";
import { checkData, RULES } from "../scripts/kanten.mjs";

// 二・人・大 は 1年、県 は 3年、頻 は 小学校で 習わない
const kanjiGrade = (c) => ({ 一: 1, 二: 1, 人: 1, 大: 1, 本: 1, 県: 3, 頻: 9 })[c] ?? 1;
const step = (body, check) => ({ title: "ステップ", body, check });
const p = (text) => ({ t: "p", text });
const unit = (over) => ({ slug: "u", no: 1, title: "題", toi: "なぜ?", intro: [], learn: [], practice: [], ...over });
const run = (over, extra = {}) =>
  checkData({ courses: [{ slug: "sansu3", key: "sansu", grade: 3, units: [unit(over)] }], BAMEN: [], HOOKS: {}, WAKES: {}, kanjiGrade, ...extra }).map((x) => x.rule);

const q = (over) => ({ q: "いくつ?", a: "3", ...over });
const two = (i) => q({ q: `どちらかな${i}`, a: "はい", choices: ["はい", "いいえ"] });

const BAD = {
  A3: { learn: [p("たんげん3を おもいだそう。")] },
  A4: { learn: [p("バスに 1にん のりました。")] },
  A8: { learn: [p("ひとつめ。ふたつめ。みっつめ。よっつめ。")] },
  A10: { learn: [p("大人は みんな つかって います。")] },
  A12: { learn: [p("ずかんで しらべよう。")] },
  A13: { learn: [p("日野原市は 千葉県{ちばけん}の 南に あります。")] },
  A15: { learn: [p("やったね🎉")] },
  A17: { learn: [p("新聞の ちらしと 同じ。")] },
  B7: { practice: [q({ q: "かくれて いるのは いくつ?", a: "3", fig: { k: "parts", n: 5, show: 2 } })] },
  B9: { practice: [q({ q: "8は 5と いくつ?" })] },
  "B10 同じ": { practice: [q({ choices: ["3", "3", "4"] })] },
  "B10 単元": { practice: [1, 2, 3, 4, 5].map(two) },
  "B10 画面": { practice: [1, 2, 3, 4, 5].map((i) => q({ q: `いくつ${i}?`, a: "1", choices: ["1", "2", "3"] })) },
  "B10 「いちばん": { practice: [q({ q: "いちばん 多いのは?", a: "あ", fig: { k: "bargraph", cols: [{ label: "あ", n: 5 }, { label: "い", n: 5 }] } })] },
  B12: { practice: [q({ q: "食べるのは?", a: "カエル", choices: ["カエル", "バッタ"], hint: "カエルが 食べるね。" })] },
  C2: { practice: [q({ q: "この 三角形の 面積は?", a: "12" })] },
  C4: { learn: [{ t: "diagram", d: { k: "heart", before: "どきどき", act: "ほんとうの ことを いう", after: "どんな きもち?" } }] },
  D15: { learn: [p("最頻値を もとめよう。")] },
  E3: { learn: [{ t: "say", who: "harasensei", text: "はら先生「やって みよう」" }] },
  G2: { steps: [step([p("よむ。")], q({ q: "3+4=", a: "7" }))], practice: [q({ q: "3 + 4 =", a: "7", hint: "3から 数えよう。" })] },
  G3: { learn: [p("あたためると ふえる。"), { t: "key", text: "あたためると ふえる。" }] },
  F4: { steps: [1, 2, 3, 4, 5].map(() => step([p("よむ だけ。")])) },
};
for (const [id, over] of Object.entries(BAD)) test(`見つける: ${id}`, () => assert.ok(run(over).some((r) => r.startsWith(id)), id));

test("見つける: F2 ひとことの 重なり", () => {
  const courses = [{ slug: "sansu3", key: "sansu", grade: 3, units: [unit({ slug: "a" }), unit({ slug: "b" })] }];
  const HOOKS = { "sansu3/a": { who: "noppy", text: "あれ?" }, "sansu3/b": { who: "noppy", text: "あれ?" } };
  assert.ok(checkData({ courses, BAMEN: [], HOOKS, WAKES: {}, kanjiGrade }).some((x) => x.rule.startsWith("F2")));
});

test("見つける: C5 写真の 使いまわし", () => {
  const units = ["a", "b", "c", "d"].map((slug) => unit({ slug, learn: [{ t: "photo", src: "/x.webp", alt: "", w: 1, h: 1 }] }));
  assert.ok(checkData({ courses: [{ slug: "sansu3", key: "sansu", grade: 3, units }], BAMEN: [], HOOKS: {}, WAKES: {}, kanjiGrade }).some((x) => x.rule.startsWith("C5")));
});

test("よい 単元では 何も 出ない", () => {
  assert.deepEqual(run({
    learn: [p("バスに 1人{ひとり} のりました。最頻値{さいひんち}を もとめます。"), { t: "fig", fig: { k: "parts", n: 5, show: 5 } }],
    practice: [q({ q: "かくれて いるのは いくつ?", a: "3", fig: { k: "parts", n: 5, show: 2, cover: true } }), q({ q: "食べるのは?", a: "カエル", choices: ["カエル", "バッタ"], hint: "口の 形を 見よう。" })],
  }), []);
});

test("表の 型は、写真の 大きさ(C10)の ほか ぜんぶ ここで 確かめて いる", () => {
  const ids = [...Object.keys(BAD), "F2", "C5", "C10"];
  assert.deepEqual(Object.keys(RULES).filter((r) => !ids.some((i) => r.startsWith(i))), []);
});
