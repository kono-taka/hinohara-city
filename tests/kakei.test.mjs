// 家計の見直しシートの計算テスト
// 実行: npm test（node --experimental-strip-types --test）
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  parseYen, afterAmount, computeKakei, emptyKakei, restoreKakei, formatYen, formatMan, CATEGORIES,
} from "../src/lib/kakei.ts";

const doc = (income, entries, extra = {}) => {
  const d = emptyKakei();
  d.income = income;
  for (const [k, v] of Object.entries(entries)) d.entries[k] = typeof v === "string" ? { now: v, after: "" } : v;
  return { ...d, ...extra };
};

test("金額の読み取り（全角・カンマ・円・空欄・マイナス）", () => {
  assert.equal(parseYen("１２，３４５円"), 12345);
  assert.equal(parseYen(" 80,000 "), 80000);
  assert.equal(parseYen("1500.6"), 1501);
  assert.equal(parseYen(""), 0);
  assert.equal(parseYen("abc"), 0);
  assert.equal(parseYen("-500"), 0);
});

test("見直し後が空欄なら今と同じとみなす", () => {
  assert.equal(afterAmount({ now: "10000", after: "" }), 10000);
  assert.equal(afterAmount({ now: "10000", after: "6000" }), 6000);
  assert.equal(afterAmount({ now: "10000", after: "0" }), 0);
});

test("固定費・変動費・先取り貯蓄・毎月の残り・1年でたまるお金", () => {
  const r = computeKakei(doc("300000", { housing: "80000", telecom: "15000", food: "60000", saving: "30000" }, { bonus: "400000" }));
  assert.equal(r.now.fixed, 95000);
  assert.equal(r.now.variable, 60000);
  assert.equal(r.now.spending, 155000);
  assert.equal(r.now.saving, 30000);
  assert.equal(r.now.balance, 115000);
  assert.equal(r.now.yearly, (30000 + 115000) * 12 + 400000);
  assert.equal(r.now.saveRate, 48.3);
  assert.equal(r.verdict, "ok");
});

test("赤字・貯まる力が弱いの判定", () => {
  assert.equal(computeKakei(doc("200000", { housing: "120000", food: "90000" })).verdict, "deficit");
  assert.equal(computeKakei(doc("200000", { housing: "100000", food: "85000" })).verdict, "thin"); // 残り7.5%
  assert.equal(computeKakei(doc("200000", { housing: "100000", food: "80000" })).verdict, "ok"); // ちょうど10%
});

test("見直しで減る支出と、ふえた費目の差し引き", () => {
  const r = computeKakei(doc("300000", {
    telecom: { now: "15000", after: "5000" },
    insurance: { now: "25000", after: "18000" },
    food: { now: "60000", after: "62000" },
  }));
  assert.equal(r.hasAfter, true);
  assert.equal(r.cut, 10000 + 7000 - 2000);
  assert.equal(r.after.balance - r.now.balance, 15000);
});

test("目安との比べ方（支出は多いと注意、貯蓄は少ないと注意、手取り0なら何も言わない）", () => {
  const r = computeKakei(doc("200000", { housing: "60000", telecom: "8000", saving: "10000" }));
  const line = (k) => r.lines.find((l) => l.key === k);
  assert.equal(line("housing").share, 30);
  assert.equal(line("housing").overGuide, true); // 目安25%
  assert.equal(line("telecom").overGuide, false); // 4% ≦ 5%
  assert.equal(line("saving").overGuide, true); // 5% < 10%
  assert.equal(line("car").overGuide, false); // 目安なし
  const z = computeKakei(doc("", { housing: "60000" }));
  assert.equal(z.lines.find((l) => l.key === "housing").share, null);
  assert.equal(z.lines.find((l) => l.key === "housing").overGuide, false);
});

test("生活防衛資金（見直し後の支出6か月分）と、今の預貯金で暮らせる月数", () => {
  const r = computeKakei(doc("300000", { housing: "80000", food: { now: "70000", after: "60000" } }, { deposits: "1000000" }));
  assert.equal(r.emergencyTarget, 140000 * 6);
  assert.equal(r.emergencyMonths, 7.1);
  assert.equal(computeKakei(emptyKakei()).emergencyMonths, null);
});

test("保存データの読み戻し（壊れたデータ・知らない項目・数値）", () => {
  assert.deepEqual(restoreKakei(null), emptyKakei());
  assert.deepEqual(restoreKakei("x"), emptyKakei());
  const r = restoreKakei({ income: 250000, entries: { food: { now: "50000", after: 40000 }, unknown: { now: "1" } } });
  assert.equal(r.income, "250000");
  assert.deepEqual(r.entries.food, { now: "50000", after: "40000" });
  assert.equal(r.entries.unknown, undefined);
  assert.equal(Object.keys(r.entries).length, CATEGORIES.length);
});

test("金額の表示", () => {
  assert.equal(formatYen(115000), "115,000円");
  assert.equal(formatYen(-5000), "−5,000円");
  assert.equal(formatMan(9999), "9,999円");
  assert.equal(formatMan(1234000), "123万4,000円");
  assert.equal(formatMan(1800000), "180万円");
  assert.equal(formatMan(-250000), "−25万円");
});
