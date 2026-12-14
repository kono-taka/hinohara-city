// 行事の「これから／開催済み」の振り分けと、日本時間の日付の境目のテスト
import { test } from "node:test";
import assert from "node:assert/strict";
import { events, parseEventDate, splitEvents } from "../src/lib/events.ts";
import { todayInJst } from "../src/lib/notice-period.ts";

test("曜日は日付から計算する", () => {
  assert.equal(parseEventDate("2026-12-07").weekday, "月");
  assert.equal(parseEventDate("2026-06-13").weekday, "土");
});

test("開催日の当日いっぱいは「これから」、翌日から「開催済み」", () => {
  const e = [{ date: "2026-12-14", title: "a", place: "x" }];
  assert.equal(splitEvents("2026-12-14", e).upcoming.length, 1);
  assert.equal(splitEvents("2026-12-15", e).past.length, 1);
});

test("複数日の行事は最終日まで「これから」", () => {
  const e = [{ date: "2026-07-05", end: "2026-07-13", title: "a", place: "x" }];
  assert.equal(splitEvents("2026-07-13", e).upcoming.length, 1);
  assert.equal(splitEvents("2026-07-14", e).upcoming.length, 0);
});

test("日本時間で日付を数える（UTC 15:00 で翌日）", () => {
  assert.equal(todayInJst(new Date("2026-12-13T14:59:00Z")), "2026-12-13");
  assert.equal(todayInJst(new Date("2026-12-13T15:00:00Z")), "2026-12-14");
});

test("2026-12-14 時点で、データの行事はすべて開催済み", () => {
  assert.equal(splitEvents("2026-12-14", events).upcoming.length, 0);
});
