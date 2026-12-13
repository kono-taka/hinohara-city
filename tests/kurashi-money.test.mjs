// くらしのお金の計算（住宅ローン・つみたて・iDeCo・医療費控除・贈与税・年収の壁）のテスト
import { test } from "node:test";
import assert from "node:assert/strict";
import { loan, principalFromMonthly, borrowable, tsumitate, monthlyForGoal, iryouhiDeduction, selfMedDeduction, zouyoTax, zouyoMixed, kabeStatus } from "../src/lib/kurashi-money.ts";
import { computeTax } from "../src/lib/tax.ts";

test("住宅ローン（元利均等）: 3,000万円・1%・35年は毎月84,686円", () => {
  const r = loan(30_000_000, 1, 35);
  assert.equal(r.monthlyFirst, 84_686);
  assert.equal(r.monthlyLast, 84_686);
  assert.ok(Math.abs(r.total - 84_686 * 420) < 500);
  assert.equal(r.yearly.length, 35);
  assert.equal(r.yearly.at(-1).balance, 0);
});

test("住宅ローン（元金均等）: 1回目が多く、最後は少ない。利息は元利均等より少ない", () => {
  const a = loan(30_000_000, 1, 35, "ganpon");
  const b = loan(30_000_000, 1, 35, "ganri");
  assert.equal(a.monthlyFirst, Math.round(30_000_000 / 420 + 30_000_000 * 0.01 / 12));
  assert.ok(a.monthlyLast < a.monthlyFirst);
  assert.ok(a.interest < b.interest);
});

test("金利0%なら利息は0", () => {
  const r = loan(12_000_000, 0, 10);
  assert.equal(r.monthlyFirst, 100_000);
  assert.equal(r.interest, 0);
});

test("返済額から借入額を逆算すると、もとに戻る", () => {
  const p = principalFromMonthly(84_686, 1, 35);
  assert.ok(Math.abs(p - 30_000_000) < 1000);
});

test("借りられる額: 年収500万円・返済負担率25%なら毎月約104,166円", () => {
  const b = borrowable(5_000_000, 1, 35);
  assert.equal(b.normal.monthly, 104_166);
  assert.equal(b.max.ratio, 0.35);
  assert.equal(borrowable(3_500_000, 1, 35).max.ratio, 0.3);
  assert.ok(b.safe.principal < b.normal.principal && b.normal.principal < b.max.principal);
});

test("つみたて: 0%なら払った額と同じ。3%なら増える", () => {
  const z = tsumitate(10_000, 10, 0);
  assert.equal(z.at(-1).value, 1_200_000);
  const g = tsumitate(10_000, 20, 3);
  assert.equal(g.at(-1).paid, 2_400_000);
  assert.ok(g.at(-1).value > 3_200_000 && g.at(-1).value < 3_350_000);
  assert.equal(g.length, 21);
});

test("目標額から毎月の積立額: 逆算して目標に届く", () => {
  const m = monthlyForGoal(10_000_000, 20, 3);
  assert.ok(tsumitate(m, 20, 3).at(-1).value >= 10_000_000);
  assert.ok(tsumitate(m - 100, 20, 3).at(-1).value < 10_000_000);
});

test("医療費控除: 10万円か所得の5%の少ない方を引く", () => {
  assert.equal(iryouhiDeduction(300_000, 0, 3_000_000), 200_000);
  assert.equal(iryouhiDeduction(150_000, 0, 1_000_000), 100_000); // 所得100万円なら5%の5万円
  assert.equal(iryouhiDeduction(300_000, 250_000, 3_000_000), 0); // 保険で補てん
  assert.equal(iryouhiDeduction(10_000_000, 0, 10_000_000), 2_000_000); // 上限
  assert.equal(selfMedDeduction(30_000), 18_000);
  assert.equal(selfMedDeduction(200_000), 88_000);
  assert.equal(selfMedDeduction(10_000), 0);
});

test("控除を足すと税金が減る（iDeCoの掛金 年27.6万円・年収500万円）", () => {
  const a = computeTax(5_000_000);
  const b = computeTax(5_000_000, undefined, false, 276_000);
  const saved = a.incomeTax + a.residentTax - b.incomeTax - b.residentTax;
  // 令和8年分は基礎控除が大きく所得税率5%なので、所得税5%×1.021 + 住民税10% ≒ 15.1%
  assert.ok(saved > 40_000 && saved < 43_000, String(saved));
});

test("贈与税（国税庁 No.4408 の計算例）", () => {
  assert.equal(zouyoTax(1_100_000, true).tax, 0);
  assert.equal(zouyoTax(5_000_000, true).tax, 485_000); // 特例: 390万×15%−10万
  assert.equal(zouyoTax(5_000_000, false).tax, 530_000); // 一般: 390万×20%−25万
  assert.equal(zouyoMixed(1_000_000, 4_000_000), 494_000); // 国税庁の例: 一般100万・特例400万
});

test("年収の壁: 130万円ちょうどは扶養から外れる（以上）", () => {
  assert.ok(kabeStatus(1_300_000).passed.some((k) => k.amount === 1_300_000));
  assert.ok(!kabeStatus(1_299_999).passed.some((k) => k.amount === 1_300_000));
});

test("年収の壁: 150万円なら130万円までの壁をこえ、次は配偶者特別控除が減る169万円", () => {
  const s = kabeStatus(1_500_000);
  assert.deepEqual(s.passed.map((k) => k.amount), [1_100_000, 1_300_000]);
  assert.equal(s.next[0].amount, 1_690_000);
});

test("消費税: 売上550万円（税込・10%）は売上の税50万円。令和8年分の2割特例は10万円、令和9年分の3割特例は15万円", async () => {
  const { shohizei } = await import("../src/lib/kurashi-money.ts");
  const a = shohizei(5_500_000, 0, 5, 2026);
  assert.equal(a.uriageTax, 500_000);
  assert.equal(a.tokurei, 100_000);
  assert.equal(a.kani, 250_000); // サービス業 みなし仕入率50%
  assert.equal(shohizei(5_500_000, 0, 5, 2027).tokurei, 150_000);
  assert.equal(shohizei(5_500_000, 0, 1, 2027).kani, 50_000); // 卸売業90%なら簡易課税のほうが少ない
  assert.equal(shohizei(0, 1_080_000, 2, 2026).uriageTax, 80_000); // 軽減税率8%
});

test("時給・月給から年収: 時給1,200円×5時間×週4日は年124万8千円。130万円の壁の手前は週20.8時間まで", async () => {
  const { annualFromHourly, annualFromMonthly, weeklyHoursFor } = await import("../src/lib/kurashi-money.ts");
  assert.equal(annualFromHourly(1200, 5, 4), 1_248_000);
  assert.equal(annualFromMonthly(100_000, 50_000), 1_250_000);
  assert.equal(weeklyHoursFor(1_299_999, 1200), 20.8); // 1,299,999 / (1,200×52) = 20.83
  assert.equal(weeklyHoursFor(1_300_000, 0), 0);
});
