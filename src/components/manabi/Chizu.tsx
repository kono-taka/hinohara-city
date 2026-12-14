"use client";

import Link from "next/link";
import { useState } from "react";
import { useProgress } from "@/lib/manabi/progress";

/*
 * まなびの ちず。教科ごとの 道に、単元が 1つずつ ならぶ。
 * - できた 単元は みどり、つぎに やる 単元は「つぎ」、さいごに ひらいた 単元は「いま」
 * - まるを 押すと、その 単元の 名前が 下に 出て、「ひらく」で 行ける(押しただけでは とばない)
 * - いちばん 上の「つづきから」が、いま 押す ものの おすすめ(1つだけ 大きく)
 */
export type Spot = { id: string; href: string; no: string; title: string };
export type Michi = { key: string; name: string; href: string; spots: Spot[] };

export default function Chizu({ michi, under, more }: { michi: Michi[]; under: string[]; more: { href: string; title: string; text: string }[] }) {
  const { units, last } = useProgress();
  const here = last && under.some((u) => last.path.startsWith(u + "/")) ? last : undefined;
  const done = (s: Spot) => !!units[s.id]?.done;
  const total = michi.reduce((n, m) => n + m.spots.length, 0);
  const got = michi.reduce((n, m) => n + m.spots.filter(done).length, 0);
  const [pick, setPick] = useState<Record<string, string>>({});
  // きろくが ない ときの はじめの 1つ
  const first = michi[0]?.spots[0];

  return (
    <div className="cz">
      {here ? (
        <Link href={here.path} className="mx-btn cz-go">
          <small>つづきから</small>
          <span className="t">{here.label}</span>
        </Link>
      ) : (
        first && (
          <Link href={first.href} className="mx-btn cz-go">
            <small>ここから はじめよう</small>
            <span className="t">{michi[0].name} {first.no}. {first.title}</span>
          </Link>
        )
      )}
      <p className="cz-sum" aria-live="polite">
        <b>{total}</b>こ ちゅう <b>{got}</b>こ できた
      </p>
      <ul className="cz-legend" aria-label="しるしの いみ">
        <li><i className="cz-dot done" />できた</li>
        <li><i className="cz-dot now" />いま</li>
        <li><i className="cz-dot next" />つぎ</li>
        <li><i className="cz-dot" />まだ</li>
      </ul>
      {michi.map((m) => {
        const next = m.spots.find((s) => !done(s));
        const now = m.spots.find((s) => here?.path === s.href);
        const sel = m.spots.find((s) => s.id === pick[m.key]) ?? now ?? next ?? m.spots[0];
        const n = m.spots.filter(done).length;
        return (
          <section key={m.key} id={`cz-${m.key}`} className={`cz-michi mx-s-${m.key === "bamen" ? "okane" : m.key}`} aria-label={m.name}>
            <header>
              <h2>{m.name}</h2>
              <span>{m.spots.length}こ ちゅう {n}こ</span>
            </header>
            <ol>
              {m.spots.map((s) => {
                const st = done(s) ? "done" : s === now ? "now" : s === next ? "next" : "";
                return (
                  <li key={s.id} className={`${st} ${s === sel ? "sel" : ""}`}>
                    <button type="button" onClick={() => setPick((p) => ({ ...p, [m.key]: s.id }))} aria-pressed={s === sel} aria-label={`${s.no}. ${s.title}${st === "done" ? "(できた)" : st === "now" ? "(いま)" : st === "next" ? "(つぎ)" : ""}`}>
                      <span>{done(s) ? <svg viewBox="0 0 24 24" width={20} height={20} aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" /></svg> : s.no}</span>
                      {(st === "now" || st === "next") && <em>{st === "now" ? "いま" : "つぎ"}</em>}
                    </button>
                  </li>
                );
              })}
            </ol>
            {sel && (
              <Link href={sel.href} className="cz-open">
                <span className="t">{sel.no}. {sel.title}</span>
                <span className="b">ひらく</span>
              </Link>
            )}
          </section>
        );
      })}
      <div className="cz-more">
        {more.map((x) => (
          <Link key={x.href} href={x.href} className="mx-card">
            <span className="t">{x.title}</span>
            <small>{x.text}</small>
          </Link>
        ))}
      </div>
      <p className="cz-note">しるしは、この たんまつの 中だけに のこるよ。</p>
    </div>
  );
}
