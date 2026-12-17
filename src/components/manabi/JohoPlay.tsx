"use client";

import { useState } from "react";
import TalkIcon from "./TalkIcon";
import type { KPage } from "@/lib/manabi/types";
import { bun } from "./bun";

/*
 * 3つの力 じょうほう の さわって ためす 図(Play の なかま)。
 * れんしゅうの けんさく画面: ことばを タッチして まどに 入れ、「けんさく」を おすと、
 * 入れた ことばが ぜんぶ 書いて ある ページだけが 出る(広告は いちばん 上)。
 * キーボードは 出さない(画面を かくさない・3年生は まだ 打つのが たいへん)。本物の インターネットには つながない。
 */

function Line({ children }: { children: string }) {
  return (
    <p className="pl-say" aria-live="polite">
      <TalkIcon key={children.length} id="harasensei" face="normal" size={40} />
      <span>{bun(children)}</span>
    </p>
  );
}

/** 入れた ことば(words の じゅん)に あう ページ。広告を 上に */
export function kensaku(pages: KPage[], q: string[]): KPage[] {
  if (!q.length) return [];
  const hit = pages.filter((p) => q.every((w) => p.tags.includes(w)));
  return [...hit.filter((p) => p.ad), ...hit.filter((p) => !p.ad)];
}

export function KensakuPlay({ words, pages, notes, start }: { words: string[]; pages: KPage[]; notes?: Record<string, string>; start?: string[] }) {
  const [q, setQ] = useState<string[]>(start ?? []);
  const [done, setDone] = useState<string[] | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const toggle = (w: string) => {
    const next = q.includes(w) ? q.filter((x) => x !== w) : words.filter((x) => x === w || q.includes(x));
    setQ(next);
    setDone(null);
    setOpen(null);
  };
  const res = done ? kensaku(pages, done) : [];
  const key = done?.join(" ") ?? "";
  const say = !q.length
    ? "下{した}の言葉{ことば}をタッチして、けんさくのまどに入{い}れよう。"
    : !done
      ? "「けんさく」をおしてみよう。"
      : notes?.[key] ?? (res.length ? `${res.length}このページが見{み}つかったよ。` : "1つも見{み}つからなかった。言葉{ことば}をかえてみよう。");
  return (
    <div className="pl jh">
      <div className="jh-bar">
        <div className="jh-box" aria-label="けんさくの まど">
          {q.length ? q.map((w) => <span key={w} className="jh-w">{bun(w)}</span>) : <span className="jh-ph">ここに 入る</span>}
        </div>
        <button type="button" className="pl-btn wide jh-go" disabled={!q.length} onClick={() => { setDone(q); setOpen(null); }}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="10" cy="10" r="6.5" fill="none" stroke="currentColor" strokeWidth="2.6" /><path d="M15 15l6 6" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /></svg>
          けんさく
        </button>
      </div>
      <div className="pl-pick" role="group" aria-label="入れる ことば">
        <span className="row">
          {words.map((w) => (
            <button key={w} type="button" className="pl-btn wide" aria-pressed={q.includes(w)} onClick={() => toggle(w)}>{bun(w)}</button>
          ))}
        </span>
      </div>
      <Line>{say}</Line>
      {done && res.length > 0 && (
        <ol className="jh-res" aria-label="けんさくの けっか">
          {res.map((p, i) => (
            <li key={p.title} className={`jh-r${p.ad ? " ad" : ""} pl-pop`} style={{ ["--i" as string]: i }}>
              <p className="jh-site">{p.ad && <b className="jh-ad">広告{"⁠"}</b>}{bun(p.site)}</p>
              {p.body ? (
                <button type="button" className="jh-t" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>{bun(p.title)}</button>
              ) : (
                <p className="jh-t">{bun(p.title)}</p>
              )}
              <p className="jh-x">{bun(p.text)}</p>
              {(p.who || p.date) && <p className="jh-who">{bun([p.who, p.date].filter(Boolean).join(" ・ "))}</p>}
              {open === i && p.body && <p className="jh-body">{bun(p.body)}</p>}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
