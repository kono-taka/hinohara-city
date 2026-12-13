import { test } from "node:test";
import assert from "node:assert/strict";
import { fitInPage, a4For, parseRanges, pdfName, move, A4 } from "../src/lib/pdftools.ts";

test("写真をA4に収める", () => {
  const r = fitInPage(3000, 4000, A4.w, A4.h, 28);
  assert.ok(Math.abs(r.w / r.h - 0.75) < 1e-9);
  assert.ok(r.w <= A4.w - 56 + 1e-9 && r.h <= A4.h - 56 + 1e-9);
  assert.ok(Math.abs(r.x - (A4.w - r.w) / 2) < 1e-9);
  assert.deepEqual(a4For(4000, 3000), { w: A4.h, h: A4.w });
});

test("ページの指定を読む", () => {
  assert.deepEqual(parseRanges("1-3, 5", 10).pages, [0, 1, 2, 4]);
  assert.deepEqual(parseRanges("８-", 10).pages, [7, 8, 9]);
  assert.deepEqual(parseRanges("2〜3、1", 5).pages, [1, 2, 0]);
  assert.match(parseRanges("12", 10).error, /1〜10/);
  assert.match(parseRanges("a", 10).error, /読めません/);
  assert.ok(parseRanges("", 10).error);
});

test("名前と並べかえ", () => {
  assert.equal(pdfName("申請書.PDF", "_1-3"), "申請書_1-3.pdf");
  assert.deepEqual(move([1, 2, 3], 0, 1), [2, 1, 3]);
  assert.deepEqual(move([1, 2, 3], 0, -1), [1, 2, 3]);
});
