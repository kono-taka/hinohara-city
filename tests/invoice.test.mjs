// 請求書・見積書メーカーの計算テスト
// 実行: npm test（node --experimental-strip-types --test）
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  parseNumber, roundDiv, lineAmount, computeTotals, isValidRegNoFormat,
  invoiceRequirements, emptyDoc, restoreDoc, formatYen, formatDateJa,
} from "../src/lib/invoice.ts";

const item = (name, qty, price, rate = 10, id = name) => ({ id, name, qty, unit: "", price, rate });

test("数値の読み取り（全角・カンマ・円・空欄）", () => {
  assert.equal(parseNumber("１２，３４５円"), 12345);
  assert.equal(parseNumber("1,000"), 1000);
  assert.equal(parseNumber("1.5"), 1.5);
  assert.equal(parseNumber("－500"), -500);
  assert.equal(parseNumber(""), null);
  assert.equal(parseNumber("abc"), null);
  assert.equal(parseNumber("1.2.3"), null);
});

test("端数処理（切り捨て・四捨五入・切り上げ、負の数）", () => {
  assert.equal(roundDiv(1099, 10, "floor"), 109);
  assert.equal(roundDiv(1095, 10, "round"), 110);
  assert.equal(roundDiv(1094, 10, "round"), 109);
  assert.equal(roundDiv(1091, 10, "ceil"), 110);
  assert.equal(roundDiv(1090, 10, "ceil"), 109);
  assert.equal(roundDiv(-1099, 10, "floor"), -109);
  assert.equal(roundDiv(0, 10, "ceil"), 0);
});

test("明細の金額: 小数の数量でも浮動小数の誤差が出ない", () => {
  assert.equal(lineAmount({ qty: "1.1", price: "100" }, "ceil"), 110); // 1.1*100=110.00000000000001 にならない
  assert.equal(lineAmount({ qty: "1.5", price: "3333" }, "floor"), 4999);
  assert.equal(lineAmount({ qty: "1.5", price: "3333" }, "round"), 5000);
  assert.equal(lineAmount({ qty: "", price: "3000" }, "floor"), 0);
  assert.equal(lineAmount({ qty: "1", price: "-500" }, "floor"), -500);
});

test("税抜入力: 税率ごとに合計してから1回だけ端数処理する", () => {
  // 1行ずつ端数処理すると 99*0.1=9.9→9 が3回で27円になるが、合計してから処理すると 297*0.1=29.7→29円
  const t = computeTotals({
    priceMode: "excl", rounding: "floor",
    items: [item("A", "1", "99"), item("B", "1", "99"), item("C", "1", "99")],
  });
  assert.equal(t.subtotal, 297);
  assert.equal(t.tax, 29);
  assert.equal(t.total, 326);
});

test("税抜入力: 10%と8%と対象外が混ざる", () => {
  const t = computeTotals({
    priceMode: "excl", rounding: "floor",
    items: [item("作業費", "2", "15000", 10), item("お弁当", "3", "1080", 8), item("立替金", "1", "2000", 0)],
  });
  assert.deepEqual(t.byRate.map((r) => [r.rate, r.base, r.tax, r.incl]), [
    [10, 30000, 3000, 33000],
    [8, 3240, 259, 3499], // 3240*0.08=259.2 → 259
    [0, 2000, 0, 2000],
  ]);
  assert.equal(t.subtotal, 35240);
  assert.equal(t.tax, 3259);
  assert.equal(t.total, 38499);
  assert.equal(t.total, t.subtotal + t.tax);
});

test("税込入力: 税込合計から税率ごとに消費税を割り戻す", () => {
  const t = computeTotals({
    priceMode: "incl", rounding: "floor",
    items: [item("商品", "1", "11000", 10), item("食品", "1", "1080", 8)],
  });
  assert.deepEqual(t.byRate.map((r) => [r.rate, r.base, r.tax, r.incl]), [
    [10, 10000, 1000, 11000],
    [8, 1000, 80, 1080],
  ]);
  assert.equal(t.total, 12080);
  // 割り切れない例: 1000円(税込10%) → 1000*10/110=90.9 → 切り捨て90
  const u = computeTotals({ priceMode: "incl", rounding: "floor", items: [item("X", "1", "1000", 10)] });
  assert.equal(u.tax, 90);
  assert.equal(u.subtotal, 910);
  assert.equal(u.total, 1000);
});

test("値引き行を含めても合計が合う", () => {
  const t = computeTotals({
    priceMode: "excl", rounding: "floor",
    items: [item("制作費", "1", "50000", 10), item("値引き", "1", "-5000", 10)],
  });
  assert.equal(t.subtotal, 45000);
  assert.equal(t.tax, 4500);
  assert.equal(t.total, 49500);
});

test("空の明細だけなら合計は0で、税率の区分も出さない", () => {
  const t = computeTotals({ priceMode: "excl", rounding: "floor", items: [item("", "1", "", 10)] });
  assert.equal(t.total, 0);
  assert.equal(t.byRate.length, 0);
});

test("どの端数処理でも 合計 = 税抜 + 消費税 が崩れない（全数）", () => {
  for (const priceMode of ["excl", "incl"]) {
    for (const rounding of ["floor", "round", "ceil"]) {
      for (let p = 1; p <= 3000; p += 7) {
        const t = computeTotals({ priceMode, rounding, items: [item("a", "1", String(p), 10), item("b", "3", String(p + 1), 8)] });
        assert.equal(t.total, t.subtotal + t.tax, `${priceMode} ${rounding} ${p}`);
        assert.ok(t.tax >= 0);
      }
    }
  }
});

test("登録番号の形（T＋13桁、全角・ハイフン・小文字も受け付ける）", () => {
  assert.ok(isValidRegNoFormat("T1234567890123"));
  assert.ok(isValidRegNoFormat("t1234-5678-90123"));
  assert.ok(isValidRegNoFormat("Ｔ１２３４５６７８９０１２３"));
  assert.ok(!isValidRegNoFormat("1234567890123"));
  assert.ok(!isValidRegNoFormat("T123456789012"));
  assert.ok(!isValidRegNoFormat(""));
});

test("インボイスの記載事項チェック", () => {
  const d = emptyDoc("2026-12-11");
  assert.ok(invoiceRequirements(d).every((r) => r.key === "byRate" || r.key === "tax" ? !r.ok : true));
  const full = {
    ...d, fromName: "ひのはら工房", regNo: "T1234567890123", tradeDate: "2026年12月分", toName: "株式会社サンプル",
    items: [item("デザイン制作", "1", "30000", 10)],
  };
  assert.ok(invoiceRequirements(full).every((r) => r.ok));
  assert.ok(!invoiceRequirements({ ...full, items: [item("立替金", "1", "500", 0)] }).find((r) => r.key === "tax").ok);
});

test("保存データが壊れていても止まらない", () => {
  const today = "2026-12-11";
  assert.equal(restoreDoc(null, today).issueDate, today);
  assert.equal(restoreDoc("broken", today).items.length, 1);
  const r = restoreDoc({ kind: "estimate", priceMode: "x", items: [{ name: "A", rate: 99 }, 3] }, today);
  assert.equal(r.kind, "estimate");
  assert.equal(r.priceMode, "excl");
  assert.equal(r.items.length, 1);
  assert.equal(r.items[0].rate, 10);
  assert.equal(r.items[0].qty, "1");
});

test("表示の形", () => {
  assert.equal(formatYen(1234567), "¥1,234,567");
  assert.equal(formatYen(-500), "-¥500");
  assert.equal(formatDateJa("2026-12-01"), "2026年12月1日");
  assert.equal(formatDateJa(""), "");
});
