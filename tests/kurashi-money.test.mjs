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

// ---------- 老後資金・教育費 ----------
import { rougo, NENKIN_REI, ROUGO_SEIKATSUHI, gakushuhiRest, gakkoRest, SHINRO, DAIGAKU, daigakuTotal, jidouTeate } from "../src/lib/kurashi-money.ts";

test("老後資金: 夫婦の例の年金と家計調査の生活費では、毎月の不足は約5万円・30年で約1,815万円", () => {
  const r = rougo({ pension: NENKIN_REI.fuufu, living: ROUGO_SEIKATSUHI.fuufu, age: 40, until: 95, savings: 0 });
  assert.equal(r.net, Math.round(237_279 * 0.9));
  assert.equal(r.gapMonthly, 263_979 - 213_551);
  assert.equal(r.years, 30);
  assert.equal(r.need, r.gapMonthly * 360);
  assert.equal(r.yearsToStart, 25);
});

test("老後資金: 年金でまかなえれば不足は0。貯えが多ければ備える額は0", () => {
  assert.equal(rougo({ pension: 300_000, living: 200_000, age: 50, until: 95, savings: 0 }).need, 0);
  assert.equal(rougo({ pension: 100_000, living: 200_000, age: 50, until: 95, savings: 99_999_999 }).toPrepare, 0);
});

test("老後資金: いまが70歳なら、70歳から数える。備える年数は0", () => {
  const r = rougo({ pension: 100_000, living: 150_000, age: 70, until: 95, savings: 0 });
  assert.equal(r.years, 25);
  assert.equal(r.yearsToStart, 0);
});

test("教育費: 0歳から、小・中・高とも公立は約543万円、小学校から私立は約1,872万円（幼稚園を除く）", () => {
  assert.equal(gakushuhiRest(0, SHINRO[0]), 2_017_378 + 1_626_213 + 1_787_328);
  assert.equal(gakushuhiRest(0, SHINRO[3]), 10_974_394 + 4_671_589 + 3_077_235);
  // 幼稚園から高校まで、すべて公立は、文部科学省の示す約596万円
  assert.equal(gakushuhiRest(0, SHINRO[0], "kou"), 5_963_096);
});

test("教育費: 途中の年齢からは、残りの年数の分だけ", () => {
  assert.equal(gakkoRest("shou", "kou", 9), Math.round(2_017_378 * 3 / 6));
  assert.equal(gakkoRest("shou", "kou", 12), 0);
  assert.equal(gakkoRest("kou", "kou", 3), 1_787_328);
  assert.equal(gakushuhiRest(18, SHINRO[0]), 0);
});

test("教育費: 大学4年間の学校に納めるお金（国立は標準額で約243万円）", () => {
  assert.equal(daigakuTotal(DAIGAKU[0]), 282_000 + 535_800 * 4);
  assert.ok(daigakuTotal(DAIGAKU[1]) < daigakuTotal(DAIGAKU[2]));
});

test("児童手当: 0歳から高校卒業までで約234万円、第3子以降は約648万円", () => {
  assert.equal(jidouTeate(0), 36 * 15_000 + 180 * 10_000);
  assert.equal(jidouTeate(0, true), 216 * 30_000);
  assert.equal(jidouTeate(10), 8 * 12 * 10_000);
  assert.equal(jidouTeate(18), 0);
});
