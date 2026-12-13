// 給料と税金（手取り・ふるさと納税）と相続税の計算テスト
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  salaryDeduction, basicDeductionIncomeTax, incomeTax, computeTax, furusatoLimit, parseMan, NO_FAMILY,
} from "../src/lib/tax.ts";
import { quickTax, legalShares, computeSouzoku } from "../src/lib/souzoku.ts";

test("給与所得控除（令和8年分: 220万円以下は74万円）", () => {
  assert.equal(salaryDeduction(1_000_000), 740_000);
  assert.equal(salaryDeduction(500_000), 500_000); // 収入より多くは引かない
  assert.equal(salaryDeduction(2_200_000), 740_000);
  assert.equal(salaryDeduction(3_000_000), 980_000);
  assert.equal(salaryDeduction(5_000_000), 1_440_000);
  assert.equal(salaryDeduction(8_000_000), 1_900_000);
  assert.equal(salaryDeduction(12_000_000), 1_950_000);
});

test("所得税の基礎控除（令和8・9年分）", () => {
  assert.equal(basicDeductionIncomeTax(1_000_000), 1_040_000);
  assert.equal(basicDeductionIncomeTax(4_890_000), 1_040_000);
  assert.equal(basicDeductionIncomeTax(5_000_000), 670_000);
  assert.equal(basicDeductionIncomeTax(7_000_000), 620_000);
  assert.equal(basicDeductionIncomeTax(30_000_000), 0);
});

test("所得税の速算（復興税込み、百円未満切り捨て）", () => {
  assert.equal(incomeTax(1_000_000), 51_000); // 5万 ×1.021
  assert.equal(incomeTax(3_000_000), 206_700); // 30万−9.75万=20.25万 ×1.021=206,752 → 百円未満切り捨て
});

test("手取りの目安（独身・40歳未満）", () => {
  const t = computeTax(5_000_000);
  assert.ok(t.takeHome > 3_800_000 && t.takeHome < 4_050_000, `年収500万の手取り ${t.takeHome}`);
  assert.equal(t.income, t.takeHome + t.social + t.incomeTax + t.residentTax);
  assert.equal(computeTax(0).takeHome, 0);
});

test("ふるさと納税の上限（総務省の目安表に近いこと）", () => {
  const near = (man, expected, tol = 6_000) => {
    const v = furusatoLimit(computeTax(man * 10_000));
    assert.ok(Math.abs(v - expected) <= tol, `年収${man}万: ${v}（目安 ${expected}）`);
  };
  near(300, 28_000);
  near(500, 61_000);
  near(700, 108_000);
  near(1000, 180_000);
  const couple = furusatoLimit(computeTax(5_000_000, { ...NO_FAMILY, spouse: true }));
  assert.ok(Math.abs(couple - 49_000) <= 6_000, `夫婦 ${couple}`);
  assert.equal(furusatoLimit(computeTax(1_000_000)), 0); // 住民税の所得割がかからない
});

test("万円の入力", () => {
  assert.equal(parseMan("450"), 4_500_000);
  assert.equal(parseMan("４５０万円"), 4_500_000);
  assert.equal(parseMan("1,200"), 12_000_000);
  assert.equal(parseMan("abc"), 0);
});

test("相続税の速算表（国税庁 No.4155）", () => {
  assert.equal(quickTax(10_000_000), 1_000_000);
  assert.equal(quickTax(26_000_000), 3_400_000);
  assert.equal(quickTax(13_000_000), 1_450_000);
  assert.equal(quickTax(0), 0);
});

test("法定相続分", () => {
  const r = (h) => legalShares(h).map((s) => [s.who, s.ratio]);
  assert.deepEqual(r({ spouse: true, children: 2, parents: 0, siblings: 0 }), [["spouse", 0.5], ["child", 0.25], ["child", 0.25]]);
  assert.deepEqual(r({ spouse: true, children: 0, parents: 2, siblings: 0 }).map(([w]) => w), ["spouse", "parent", "parent"]);
  assert.deepEqual(r({ spouse: false, children: 0, parents: 0, siblings: 2 }), [["sibling", 0.5], ["sibling", 0.5]]);
  assert.deepEqual(r({ spouse: true, children: 0, parents: 0, siblings: 0 }), [["spouse", 1]]);
});

test("相続税の目安（1億円・配偶者と子2人 → 総額630万円、子は各157.5万円）", () => {
  const s = computeSouzoku(100_000_000, 0, 0, { spouse: true, children: 2, parents: 0, siblings: 0 });
  assert.equal(s.basic, 48_000_000);
  assert.equal(s.totalTax, 6_300_000);
  assert.equal(s.payable, 3_150_000);
  // 基礎控除以下なら0、生命保険の非課税枠
  assert.equal(computeSouzoku(40_000_000, 0, 0, { spouse: false, children: 2, parents: 0, siblings: 0 }).totalTax, 0);
  assert.equal(computeSouzoku(50_000_000, 20_000_000, 0, { spouse: false, children: 2, parents: 0, siblings: 0 }).insuranceExempt, 10_000_000);
  // 兄弟姉妹は2割加算
  const sib = computeSouzoku(100_000_000, 0, 0, { spouse: false, children: 0, parents: 0, siblings: 1 });
  assert.equal(sib.perHeir[0].tax, Math.floor(quickTax(100_000_000 - 36_000_000) * 1.2 / 100) * 100);
});

test("自営業: 売上600万・経費200万・青色65万・単身・40歳未満", async () => {
  const { computeTaxBusiness, furusatoLimit } = await import("../src/lib/tax.ts");
  const r = computeTaxBusiness(6_000_000, 2_000_000, "blue65");
  assert.equal(r.totalIncome, 3_350_000);
  // 国保 (335万−43万)×10%+5万 = 34.2万、国民年金 17,920×12 = 215,040
  assert.equal(r.social, 342_000 + 215_040);
  assert.ok(furusatoLimit(r) > 0);
});

test("自営業: もうけがなければ税金も上限も0", async () => {
  const { computeTaxBusiness, furusatoLimit } = await import("../src/lib/tax.ts");
  const r = computeTaxBusiness(1_000_000, 1_200_000, "white");
  assert.equal(r.incomeTax, 0);
  assert.equal(furusatoLimit(r), 0);
});

test("自営業の手取り: 個人事業税は（もうけ−290万）×5%、会社員は0", async () => {
  const { computeTaxBusiness, computeTax } = await import("../src/lib/tax.ts");
  const r = computeTaxBusiness(6_000_000, 2_000_000, "blue65");
  assert.equal(r.businessTax, 55_000);
  assert.equal(r.takeHome, 4_000_000 - r.social - r.incomeTax - r.residentTax - 55_000);
  assert.equal(computeTax(5_000_000).businessTax, 0);
});
