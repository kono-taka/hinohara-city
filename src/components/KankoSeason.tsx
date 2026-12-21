"use client";
import { useEffect, useState } from "react";
import { events, parseEventDate, splitEvents } from "@/lib/events";
import { seasonOfMonth } from "@/lib/kanko-season";
import { todayInJst } from "@/lib/notice-period";

const box = { border: "1px solid #c8ddd5", borderRadius: 4, background: "#f7fbf9", padding: "12px 14px" } as const;

function MonthBlock({ year, month, today, label }: { year: number; month: number; today: string; label?: string }) {
  const s = seasonOfMonth(month);
  const { upcoming } = splitEvents(today, events);
  const evs = upcoming.filter((e) => {
    const p = parseEventDate(e.date);
    return p.year === year && p.month === month;
  });
  const none = s.seasonal.length === 0 && s.open.length === 0;
  return (
    <div style={box}>
      <h3 style={{ fontSize: 15, margin: "0 0 8px", color: "#1a6e5a" }}>
        {month}月{label && <span style={{ fontSize: 12, marginLeft: 8, fontWeight: "normal", color: "#555" }}>{label}</span>}
      </h3>
      <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, lineHeight: 1.9 }}>
        {s.seasonal.map((i) => (
          <li key={i.name + i.what}>
            <strong>{i.what}</strong>（{i.when}）　
            {i.href ? <a href={i.href}>{i.name}</a> : i.name}
          </li>
        ))}
        {s.open.map((i) => (
          <li key={i.name}>
            {i.name}：{i.what}（{i.when}）
          </li>
        ))}
        {evs.map((e) => {
          const p = parseEventDate(e.date);
          return (
            <li key={e.date + e.title}>
              <strong>行事：{e.title}</strong>（{p.month}月{p.day}日（{p.weekday}））
            </li>
          );
        })}
      </ul>
      {none && (
        <p style={{ fontSize: 13, lineHeight: 1.8, margin: "6px 0 0" }}>
          この月は、季節の見どころを載せていません。{evs.length === 0 && (label ? `行事の予定もありません（${parseEventDate(today).month}月${parseEventDate(today).day}日時点）。` : "行事の予定もありません。")}
          一年じゅう楽しめる所は、次のとおりです。
        </p>
      )}
      {none && (
        <ul style={{ margin: "4px 0 0", paddingLeft: 18, fontSize: 13, lineHeight: 1.9 }}>
          {s.allYear.map((i) => (
            <li key={i.name + i.what}>
              {i.href ? <a href={i.href}>{i.name}</a> : i.name}：{i.what}（{i.when}）
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** 「いつ行く？」今月から3か月の見どころと、12か月ぜんぶ。月は日本時間の今日で数える。 */
export default function KankoSeason({ builtOn }: { builtOn: string }) {
  const [today, setToday] = useState(builtOn);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- 端末だけで分かる値(日付)を、読み込みのあとに反映する
    setToday(todayInJst());
  }, []);
  const t = parseEventDate(today);
  const next3 = [0, 1, 2].map((k) => {
    const idx = t.year * 12 + (t.month - 1) + k;
    return { year: Math.floor(idx / 12), month: (idx % 12) + 1 };
  });
  const all12 = Array.from({ length: 12 }, (_, k) => {
    const idx = t.year * 12 + (t.month - 1) + k;
    return { year: Math.floor(idx / 12), month: (idx % 12) + 1 };
  });
  return (
    <section aria-labelledby="itsu-iku" style={{ marginBottom: 20 }}>
      <div className="section-title" id="itsu-iku">いつ行く？ ひのはらの季節</div>
      <p style={{ fontSize: 13, lineHeight: 1.8, margin: "8px 0 10px" }}>
        {t.month}月から3か月の、見どころと行事です。時期は例年の目安で、年によって前後します。行事の日にちは<a href="/kanko/event">イベント情報</a>でご確認ください。
      </p>
      <div style={{ display: "grid", gap: 10 }}>
        {next3.map((m, i) => (
          <MonthBlock key={m.year * 12 + m.month} year={m.year} month={m.month} today={today} label={i === 0 ? "今月" : undefined} />
        ))}
      </div>
      <details style={{ marginTop: 10 }}>
        <summary style={{ cursor: "pointer", fontSize: 13, color: "#1a6e5a", fontWeight: "bold" }}>12か月ぜんぶ見る</summary>
        <div style={{ display: "grid", gap: 10, marginTop: 10 }}>
          {all12.slice(3).map((m) => (
            <MonthBlock key={m.year * 12 + m.month} year={m.year} month={m.month} today={today} />
          ))}
        </div>
      </details>
      <p style={{ fontSize: 13, lineHeight: 1.8, margin: "12px 0 0" }}>
        ひのはらが気に入ったら：<a href="/kanko/iju">移住体験ツアー・お試し住宅「ひのはらステイ」のご案内</a>
      </p>
    </section>
  );
}
