"use client";
import { useEffect, useState } from "react";
import { events, parseEventDate, splitEvents, type CityEvent } from "@/lib/events";
import { todayInJst } from "@/lib/notice-period";

function dateLabel(ev: CityEvent) {
  const s = parseEventDate(ev.date);
  const head = `${s.year}年${s.month}月${s.day}日（${s.weekday}）`;
  if (!ev.end) return head;
  const e = parseEventDate(ev.end);
  return `${head}〜${e.month}月${e.day}日（${e.weekday}）`;
}

function Row({ ev, done }: { ev: CityEvent; done?: boolean }) {
  const s = parseEventDate(ev.date);
  return (
    <div style={{ display: "flex", gap: 14, padding: "12px 14px", borderBottom: "1px solid #e8edf4", alignItems: "flex-start" }}>
      <div style={{ background: done ? "#7a8699" : "var(--city-blue)", color: "#fff", textAlign: "center", padding: "6px 10px", minWidth: 52, flexShrink: 0 }}>
        <div style={{ fontSize: 10 }}>{s.month}月</div>
        <div style={{ fontSize: 22, fontWeight: "bold", lineHeight: 1 }}>{s.day}</div>
        <div style={{ fontSize: 10 }}>（{s.weekday}）</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: "bold", fontSize: 14, marginBottom: 4 }}>
          {ev.href ? <a href={ev.href} style={{ color: "inherit" }}>{ev.title}</a> : ev.title}
          {done && <span style={{ fontSize: 11, fontWeight: "normal", color: "#555", marginLeft: 8 }}>終了しました</span>}
        </div>
        <div style={{ fontSize: 12, color: "#555", lineHeight: 1.7 }}>
          <span style={{ marginRight: 16 }}>日にち：{dateLabel(ev)}</span>
          <span style={{ marginRight: 16 }}>場所：{ev.place}</span>
          {ev.time && <span style={{ marginRight: 16 }}>時間：{ev.time}</span>}
          {ev.fee && <span>参加費：{ev.fee}</span>}
        </div>
        {ev.desc && <div style={{ fontSize: 12, color: "#666", marginTop: 4 }}>{ev.desc}</div>}
      </div>
    </div>
  );
}

/** 行事の一覧。今日の日付で「これからの行事」と「開催済みの行事」に自動で分ける。 */
export default function EventCalendar({ builtOn }: { builtOn: string }) {
  const [today, setToday] = useState(builtOn);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- 端末だけで分かる値(日付・保存した設定・URL)を、読み込みのあとに反映する
    setToday(todayInJst());
    if (window.location.hash === "#kako") setOpen(true);
  }, []);
  const { upcoming, past } = splitEvents(today, events);
  const t = parseEventDate(today);
  const box = { border: "1px solid var(--border-light)", background: "#fff", marginBottom: 16 } as const;

  return (
    <>
      <h2 className="section-title" style={{ marginTop: 0 }}>これからの行事</h2>
      <p style={{ fontSize: 12, color: "#555", margin: "0 0 8px" }}>{t.year}年{t.month}月{t.day}日時点</p>
      <div style={box}>
        {upcoming.length > 0
          ? upcoming.map((ev) => <Row key={ev.date + ev.title} ev={ev} />)
          : (
            <p style={{ margin: 0, padding: "14px", fontSize: 13, lineHeight: 1.8 }}>
              いま、ご案内できる行事の予定はありません。新しい行事は、決まりしだい<a href="/news">お知らせ</a>とこのページに載せます。
            </p>
          )}
      </div>

      <section id="kako" style={{ scrollMarginTop: 12 }}>
        <details open={open} onToggle={(e) => setOpen(e.currentTarget.open)} style={box}>
          <summary style={{ cursor: "pointer", padding: "10px 14px", fontWeight: "bold", fontSize: 14 }}>
            開催済みの行事（{past.length}件）
          </summary>
          {past.map((ev) => <Row key={ev.date + ev.title} ev={ev} done />)}
        </details>
      </section>
    </>
  );
}
