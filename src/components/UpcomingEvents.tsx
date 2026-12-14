"use client";
import { useEffect, useState } from "react";
import { events, parseEventDate, splitEvents } from "@/lib/events";
import { todayInJst } from "@/lib/notice-period";
import { IconMapPin } from "@/components/InlineIcons";

/**
 * トップページの「イベント情報」。今日の日付で「これから」の行事だけを出す。
 * ビルド時の日付（builtOn）で先に描き、開いた時点の日付で描き直すので、公開し直さなくても終わった行事は消える。
 */
export default function UpcomingEvents({ builtOn }: { builtOn: string }) {
  const [today, setToday] = useState(builtOn);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- 端末だけで分かる値(日付・保存した設定・URL)を、読み込みのあとに反映する
  useEffect(() => { setToday(todayInJst()); }, []);
  const { upcoming, past } = splitEvents(today, events);
  const shown = upcoming.slice(0, 4);

  if (shown.length === 0) {
    const last = past[0];
    const t = parseEventDate(today);
    return (
      <div className="event-list">
        <div className="event-item" style={{ display: "block", lineHeight: 1.8 }}>
          <div className="event-title">いま、ご案内できる行事の予定はありません。<span style={{ fontSize: 12, fontWeight: "normal", color: "#555" }}>（{t.year}年{t.month}月{t.day}日時点）</span></div>
          <div style={{ fontSize: 12, color: "#555", marginTop: 4 }}>
            新しい行事は、決まりしだい「お知らせ」とこの欄に載せます。
            {last && <>これまでの行事は<a href="/kanko/event#kako">一覧の「開催済みの行事」</a>で見られます。</>}
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="event-list">
      {shown.map((ev) => {
        const d = parseEventDate(ev.date);
        return (
          <div key={ev.date + ev.title} className="event-item">
            <div className="event-date-block">
              <div className="month">{d.month}月</div>
              <div className="day">{d.day}</div>
              <div className="weekday">（{d.weekday}）</div>
            </div>
            <div className="event-info">
              <div className="event-title">{ev.href ? <a href={ev.href}>{ev.title}</a> : ev.title}</div>
              <div className="event-place"><IconMapPin /> {ev.place}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
