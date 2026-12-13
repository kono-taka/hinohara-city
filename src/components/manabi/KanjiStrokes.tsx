"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type PointerEvent as RPointerEvent } from "react";

/*
 * かきじゅんの 線(KanjiVG, Ulrich Apel, CC BY-SA 3.0)。漢字は 学年ごと、かなは 1つの JSON を、はじめて ひらいた ときに 1かいだけ よむ。
 * - KanjiStrokes: 1画ずつ じゅんに かく アニメーション(colors を わたすと、パーツごとに 色を わけて とめた 絵)
 * - KanjiTrace: おてほんの 上を ゆびや マウスで なぞる
 * うごきを へらす せってい では、ぜんぶの 画と ばんごうを はじめから 出す。
 */

/** grade: 漢字は 学年(1〜6)。かなは "kana" */
type Src = number | "kana";
const cache = new Map<Src, Promise<Record<string, string[]>>>();
function load(grade: Src) {
  let p = cache.get(grade);
  if (!p) {
    p = fetch(grade === "kana" ? "/manabi/kana-strokes.json" : `/manabi/kanji/strokes-${grade}.json`).then((r) => (r.ok ? r.json() : {}));
    cache.set(grade, p);
  }
  return p;
}

function usePaths(c: string, grade: Src) {
  const [data, setData] = useState<{ c: string; paths: string[] } | null>(null);
  useEffect(() => {
    let live = true;
    load(grade).then((all) => {
      if (live) setData({ c, paths: all[c] ?? [] });
    });
    return () => {
      live = false;
    };
  }, [c, grade]);
  return data?.c === c ? data.paths : null;
}

const mq = "(prefers-reduced-motion: reduce)";
function subscribe(cb: () => void) {
  const m = window.matchMedia(mq);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
}
const useReduced = () => useSyncExternalStore(subscribe, () => window.matchMedia(mq).matches, () => false);

/** 画の はじまりの 点(ばんごうを おく ところ) */
function start(d: string): [number, number] {
  const m = d.match(/^M\s*([\d.]+)[ ,]([\d.]+)/);
  return m ? [Number(m[1]), Number(m[2])] : [0, 0];
}

/** ばんごうが かさならないように、近い ものは すこし ずらす */
function numPos(paths: string[]): [number, number][] {
  const out: [number, number][] = [];
  for (const d of paths) {
    let [x, y] = start(d);
    x = Math.min(100, Math.max(6, x - 5));
    y = Math.min(104, Math.max(9, y - 3));
    for (let k = 0; k < 4 && out.some(([a, b]) => Math.abs(a - x) < 7 && Math.abs(b - y) < 7); k++) y += 7;
    out.push([x, y]);
  }
  return out;
}

const STEP = 0.7; // 1画の 秒

function Guides() {
  return (
    <>
      <line x1="54.5" y1="4" x2="54.5" y2="105" className="kj-guide" />
      <line x1="4" y1="54.5" x2="105" y2="54.5" className="kj-guide" />
    </>
  );
}

export default function KanjiStrokes({ c, grade, colors }: { c: string; grade: Src; colors?: (string | null)[] }) {
  const paths = usePaths(c, grade);
  const [run, setRun] = useState(0);
  const reduced = useReduced();
  if (!paths || paths.length === 0) return <div className="kj-strokes kj-strokes-wait" aria-hidden="true" />;
  const still = reduced || !!colors;
  const nums = numPos(paths);

  return (
    <figure className="kj-strokes">
      <svg key={`${c}-${run}`} viewBox="0 0 109 109" role="img" aria-label={`「${c}」の かきじゅん ${paths.length}かく`}>
        <Guides />
        {!colors && paths.map((d, i) => <path key={`g${i}`} d={d} className="kj-ghost" />)}
        {paths.map((d, i) => (
          <path
            key={i}
            d={d}
            pathLength={1}
            className={still ? "kj-stroke still" : "kj-stroke"}
            style={colors ? { stroke: colors[i] ?? undefined } : { animationDelay: `${i * STEP}s`, animationDuration: `${STEP * 0.85}s` }}
          />
        ))}
        {!colors &&
          nums.map(([x, y], i) => (
            <text key={`n${i}`} x={x} y={y} className={still ? "kj-num still" : "kj-num"} style={still ? undefined : { animationDelay: `${i * STEP}s` }}>
              {i + 1}
            </text>
          ))}
      </svg>
      {!colors && !reduced && (
        <button type="button" className="kj-again" onClick={() => setRun((r) => r + 1)}>
          もういちど
        </button>
      )}
    </figure>
  );
}

/** おてほんの 上を なぞる。かいた 線は この 画面の 中だけ */
export function KanjiTrace({ c, grade }: { c: string; grade: Src }) {
  const paths = usePaths(c, grade);
  const [lines, setLines] = useState<string[]>([]);
  const [guide, setGuide] = useState(true);
  const cur = useRef<string | null>(null);
  const svg = useRef<SVGSVGElement>(null);

  const pt = (e: RPointerEvent) => {
    const s = svg.current;
    const m = s?.getScreenCTM();
    if (!s || !m) return null;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
  };
  const down = (e: RPointerEvent<SVGSVGElement>) => {
    const p = pt(e);
    if (!p) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    cur.current = `M${p}`;
    setLines((l) => [...l, cur.current!]);
  };
  const move = (e: RPointerEvent<SVGSVGElement>) => {
    if (!cur.current) return;
    const p = pt(e);
    if (!p) return;
    cur.current += ` L${p}`;
    const d = cur.current;
    setLines((l) => [...l.slice(0, -1), d]);
  };
  const up = () => {
    cur.current = null;
  };

  return (
    <div className="kj-trace">
      <svg
        ref={svg}
        viewBox="0 0 109 109"
        role="img"
        aria-label={`「${c}」を なぞって かく ところ`}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
      >
        <Guides />
        {guide && paths?.map((d, i) => <path key={i} d={d} className="kj-ghost" />)}
        {guide &&
          paths &&
          numPos(paths).map(([x, y], i) => (
            <text key={`n${i}`} x={x} y={y} className="kj-num still soft">
              {i + 1}
            </text>
          ))}
        {lines.map((d, i) => (
          <path key={`u${i}`} d={d} className="kj-ink" />
        ))}
      </svg>
      <div className="kj-trace-bar">
        <button type="button" onClick={() => setLines([])}>
          けす
        </button>
        <button type="button" aria-pressed={!guide} onClick={() => setGuide((g) => !g)}>
          {guide ? "おてほんを かくす" : "おてほんを 出す"}
        </button>
      </div>
    </div>
  );
}
