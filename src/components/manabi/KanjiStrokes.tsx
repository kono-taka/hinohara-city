"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

/*
 * かきじゅんの アニメーション。
 * 筆の線は KanjiVG(Ulrich Apel, CC BY-SA 3.0)。学年ごとの JSON を、はじめて ひらいた ときに 1かいだけ よむ。
 * 1画ずつ じゅんに かいて いく。うごきを へらす せってい では、ぜんぶの 画と ばんごうを はじめから 出す。
 */

const cache = new Map<number, Promise<Record<string, string[]>>>();
function load(grade: number) {
  let p = cache.get(grade);
  if (!p) {
    p = fetch(`/manabi/kanji/strokes-${grade}.json`).then((r) => (r.ok ? r.json() : {}));
    cache.set(grade, p);
  }
  return p;
}

const mq = "(prefers-reduced-motion: reduce)";
function subscribe(cb: () => void) {
  const m = window.matchMedia(mq);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
}

/** 画の はじまりの 点(ばんごうを おく ところ) */
function start(d: string): [number, number] {
  const m = d.match(/^M\s*([\d.]+)[ ,]([\d.]+)/);
  return m ? [Number(m[1]), Number(m[2])] : [0, 0];
}

const STEP = 0.7; // 1画の 秒

export default function KanjiStrokes({ c, grade }: { c: string; grade: number }) {
  const [data, setData] = useState<{ c: string; paths: string[] } | null>(null);
  const [run, setRun] = useState(0);
  const reduced = useSyncExternalStore(subscribe, () => window.matchMedia(mq).matches, () => false);

  useEffect(() => {
    let live = true;
    load(grade).then((all) => {
      if (live) setData({ c, paths: all[c] ?? [] });
    });
    return () => {
      live = false;
    };
  }, [c, grade]);

  const paths = data?.c === c ? data.paths : null;
  if (!paths || paths.length === 0) return <div className="kj-strokes kj-strokes-wait" aria-hidden="true" />;

  return (
    <figure className="kj-strokes">
      <svg key={`${c}-${run}`} viewBox="0 0 109 109" role="img" aria-label={`「${c}」の かきじゅん ${paths.length}かく`}>
        <line x1="54.5" y1="4" x2="54.5" y2="105" className="kj-guide" />
        <line x1="4" y1="54.5" x2="105" y2="54.5" className="kj-guide" />
        {paths.map((d, i) => (
          <path key={`g${i}`} d={d} className="kj-ghost" />
        ))}
        {paths.map((d, i) => (
          <path
            key={i}
            d={d}
            pathLength={1}
            className={reduced ? "kj-stroke still" : "kj-stroke"}
            style={reduced ? undefined : { animationDelay: `${i * STEP}s`, animationDuration: `${STEP * 0.85}s` }}
          />
        ))}
        {paths.map((d, i) => {
          const [x, y] = start(d);
          return (
            <text
              key={`n${i}`}
              x={x - 4}
              y={y - 2}
              className={reduced ? "kj-num still" : "kj-num"}
              style={reduced ? undefined : { animationDelay: `${i * STEP}s` }}
            >
              {i + 1}
            </text>
          );
        })}
      </svg>
      <figcaption>
        <span>かきじゅん</span>
        {!reduced && (
          <button type="button" onClick={() => setRun((r) => r + 1)}>
            もういちど
          </button>
        )}
      </figcaption>
    </figure>
  );
}
