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

test("データの行事: 日付の形が正しく、終了日は開始日より後", () => {
  for (const e of events) {
    assert.match(e.date, /^\d{4}-\d{2}-\d{2}$/, e.title);
    if (e.end) assert.ok(e.end > e.date, e.title);
  }
});

test("2026-12-14 時点で、令和8年の行事は開催済み、これからの行事は令和9年以降", () => {
  const { upcoming, past } = splitEvents("2026-12-14", events);
  assert.ok(past.every((e) => e.date.startsWith("2026-")));
  assert.ok(upcoming.length > 0);
  assert.ok(upcoming.every((e) => e.date >= "2027-01-01"));
});
