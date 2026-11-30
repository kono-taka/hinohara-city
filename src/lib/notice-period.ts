// 掲載期間のあるお知らせ帯用の小さな判定関数。
// 日付は日本時間（JST）で数え、掲載終了日の当日いっぱいは表示する。

export function todayInJst(now: Date = new Date()): string {
  return new Date(now.getTime() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

/** until は "YYYY-MM-DD"。未指定なら常に掲載中とみなす。 */
export function isNoticeActive(until: string | undefined, now: Date = new Date()): boolean {
  if (!until) return true;
  return todayInJst(now) <= until;
}
