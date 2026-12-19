"use client";

import { useEffect, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import Burst from "./Burst";
import { Goal, Score } from "./KazuParts";

/*
 * かずで あそぼう(1年さんすうの ミニゲーム) その3: はかる・かたち・とけい。
 * きまりは KazuGames.tsx と おなじ(正しい うごきが きもちよさ、字が 読めなくても、乱数は おした あと)。
 */

const rnd = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));
const shuffle = <T,>(a: T[]) => [...a].sort(() => Math.random() - 0.5);

function useTimers() {
  const t = useRef<number[]>([]);
  useEffect(() => () => t.current.forEach((x) => clearTimeout(x)), []);
  return (fn: () => void, ms: number) => { t.current.push(window.setTimeout(fn, ms)); };
}

/* ---------- ながさ くらべ ----------
 * はしが そろって いない テープ 3本。いちばん ながいのを おす。
 * 右の はしだけ 見ると まちがう ように ずらして ある(はしを そろえて くらべる: Clements・Sarama の 長さの 学びの すじみち)。
 * 「はしを そろえる」で 左に そろう。まちがえた ときも そろえて 見せる。
 */
type Tape = { len: number; x: number; c: string };
const TAPE_C = ["#ff5a4e", "#3a5bff", "#14b8a6"];
const N_FIRST: Tape[] = [{ len: 9, x: 0, c: TAPE_C[0] }, { len: 7, x: 3, c: TAPE_C[1] }, { len: 8, x: 0.5, c: TAPE_C[2] }];

// いちばん ながい 色が かたよらない ように、3色を じゅんばんに(まぜて)まわす(たか 12/19「あおが おおい」)
let bag: number[] = [];
let lastLong = 0;
function nextLong(): number {
  if (bag.length === 0) { bag = shuffle([0, 1, 2]); if (bag[0] === lastLong) bag.push(bag.shift()!); }
  lastLong = bag.shift()!;
  return lastLong;
}

function makeTapes(): Tape[] {
  const want = nextLong();
  for (;;) {
    const lens = shuffle([5, 6, 7, 8, 9, 10, 11]).slice(0, 3);
    const xs = lens.map(() => rnd(0, 8) / 2);
    const longest = lens.indexOf(Math.max(...lens));
    const ends = lens.map((l, i) => l + xs[i]);
    const farthest = ends.indexOf(Math.max(...ends));
    // 右の はしで 見ると まちがう(わな)
    if (longest === want && farthest !== longest && new Set(ends).size === 3) return lens.map((len, i) => ({ len, x: xs[i], c: TAPE_C[i] }));
  }
}

export function Nagasa() {
  const later = useTimers();
  const [tapes, setTapes] = useState<Tape[]>(N_FIRST);
  const [aligned, setAligned] = useState(false);
  const [state, setState] = useState<"pick" | "ok" | "ng">("pick");
  const [done, setDone] = useState(0);
  const [more, setMore] = useState(false);
  const u = 22;
  const x0 = 26;
  const longest = tapes.findIndex((t) => t.len === Math.max(...tapes.map((v) => v.len)));

  const [wrong, setWrong] = useState<number | null>(null);
  const pick = (i: number) => {
    if (state !== "pick") return;
    if (i === longest) { setState("ok"); setAligned(true); setDone((d) => d + 1); return; }
    setWrong(i);
    setState("ng");
    later(() => setAligned(true), 500);
  };
  const next = () => { setTapes(makeTapes()); setAligned(false); setWrong(null); setState("pick"); };

  return (
    <div className="mn-game kz-nagasa">
      <svg viewBox="0 0 340 170" width="100%" style={{ maxWidth: 420 }} role="group" aria-label="テープ 3本">
        {/* かべ(はしを そろえる ところ) */}
        <rect x={x0 - 8} y={8} width={8} height={154} fill="#c4c6d8" />
        {tapes.map((t, i) => (
          <g key={`${i}-${t.len}`} onClick={() => pick(i)} role="button" aria-label={`${["あか", "あお", "みどり"][i]}の テープ`} style={{ cursor: "pointer" }}>
            <rect className="kz-tape" x={x0} y={20 + i * 50} width={t.len * u} height={30} rx={6}
              style={{ transform: `translateX(${aligned ? 0 : t.x * u}px)`, fill: t.c }} stroke="#1e2246" strokeWidth={state === "ok" && i === longest ? 4 : 2} />
          </g>
        ))}
      </svg>
      <div className="kz-act">
        {state === "ok" ? (
          <div>
            <div className="mn-res ok"><Burst />いちばん ながい!</div>
            {done === 5 && !more ? <Goal onMore={() => { setMore(true); next(); }} /> : <div className="kz-btns"><button type="button" className="mn-btn kz-gbtn" onClick={next}>もう 1かい</button></div>}
          </div>
        ) : state === "ng" ? (
          <div>
            <p className="kz-say ng">{wrong !== null ? ["あか", "あお", "みどり"][wrong] : ""}は いちばんじゃ なかったね</p>
            <p className="kz-hint">はしを そろえたよ。もういちど くらべてね</p>
            <div className="kz-btns"><button type="button" className="mn-btn kz-gbtn" onClick={() => setState("pick")}>もういちど えらぶ</button></div>
          </div>
        ) : (
          <>
            <p className="kz-say">いちばん ながい テープを おしてね</p>
          </>
        )}
        <Score n={done} />
      </div>
    </div>
  );
}

/* ---------- かたち パズル ----------
 * かげを、さんかくの いろいたで うめる。ひかって いる かげに はまる むきの さんかくを おす(動作は 1つ。たか 12/19「えらんでから 場所を えらぶ のが わからない」)。
 * 4つの むきの さんかく(ます 1つの 半分)。むきが あうと ぴたっと はまる。
 */
type Dir = 0 | 1 | 2 | 3; // 直角の ある かど: 0 左下 1 左上 2 右上 3 右下
type Slot = { c: number; r: number; d: Dir };
const TRI = (x: number, y: number, s: number, d: Dir) => {
  const p = [[x, y + s], [x, y], [x + s, y], [x + s, y + s]]; // 左下 左上 右上 右下
  const keep = [d, (d + 1) % 4, (d + 3) % 4];
  return keep.map((k) => p[k].join(",")).join(" ");
};

const PUZZLES: { name: string; slots: Slot[] }[] = [
  { name: "しかく", slots: [{ c: 0, r: 0, d: 0 }, { c: 0, r: 0, d: 2 }] },
  { name: "おおきな さんかく", slots: [{ c: 0, r: 0, d: 0 }, { c: 0, r: 1, d: 0 }, { c: 0, r: 1, d: 2 }, { c: 1, r: 1, d: 0 }] },
  { name: "いえ", slots: [{ c: 0, r: 0, d: 3 }, { c: 1, r: 0, d: 0 }, { c: 0, r: 1, d: 0 }, { c: 0, r: 1, d: 2 }, { c: 1, r: 1, d: 0 }, { c: 1, r: 1, d: 2 }] },
  { name: "ふね", slots: [{ c: 1, r: 0, d: 0 }, { c: 0, r: 1, d: 2 }, { c: 1, r: 1, d: 0 }, { c: 1, r: 1, d: 2 }, { c: 2, r: 1, d: 1 }] },
];
const PIECE_C = ["#ff5a4e", "#3a5bff", "#ffd23f", "#14b8a6", "#ff9f1c", "#8b5cf6", "#ec4899", "#16a34a"];

export function Katachi() {
  const later = useTimers();
  const [pz, setPz] = useState(0);
  const [filled, setFilled] = useState<number[]>([]);
  const [miss, setMiss] = useState<Dir | null>(null);
  const [done, setDone] = useState(0);
  const puzzle = PUZZLES[pz % PUZZLES.length];
  const s = 70;
  const cols = Math.max(...puzzle.slots.map((v) => v.c)) + 1;
  const rows = Math.max(...puzzle.slots.map((v) => v.r)) + 1;
  const W = cols * s + 20;
  const H = rows * s + 20;
  const complete = filled.length === puzzle.slots.length;
  // つぎに うめる かげは 1つだけ(ひかる)。こどもは さんかくの むきを えらぶ だけ(動作は 1つ)
  const now = complete ? -1 : puzzle.slots.findIndex((_, i) => !filled.includes(i));

  const pick = (d: Dir) => {
    if (complete) return;
    if (puzzle.slots[now].d === d) {
      const nf = [...filled, now];
      setFilled(nf);
      setMiss(null);
      if (nf.length === puzzle.slots.length) setDone((x) => x + 1);
    } else {
      setMiss(d);
      later(() => setMiss((m) => (m === d ? null : m)), 900);
    }
  };
  const next = () => { setPz((p) => p + 1); setFilled([]); setMiss(null); };
  const last = done === PUZZLES.length && pz === PUZZLES.length - 1;

  return (
    <div className="mn-game kz-katachi">
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth: Math.min(300, W * 2.4) }} role="img" aria-label={`かげ ${puzzle.name}`}>
        {puzzle.slots.map((v, i) => {
          const pts = TRI(10 + v.c * s, 10 + v.r * s, s, v.d);
          const on = filled.includes(i);
          return (
            <polygon key={i} points={pts}
              className={`kz-slot${on ? " on" : ""}${i === now ? " now" : ""}`}
              fill={on ? PIECE_C[filled.indexOf(i) % PIECE_C.length] : i === now ? "#ffd23f" : "#fff"} stroke={on || i === now ? "#1e2246" : "#9aa0bf"} strokeWidth={on ? 2.5 : i === now ? 2.5 : 1.5}
              strokeDasharray={on ? undefined : "5 4"} />
          );
        })}
      </svg>
      <div className="kz-act">
        {complete ? (
          <div>
            <div className="mn-res ok"><Burst />できた! {puzzle.name}</div>
            {last ? <Goal onMore={next} /> : <div className="kz-btns"><button type="button" className="mn-btn kz-gbtn" onClick={next}>つぎの かたち</button></div>}
          </div>
        ) : (
          <>
            <p className="kz-say">{filled.length > 0 && <b className="kz-ok-word">ぴったり! </b>}きいろい かげに はまる さんかくを おしてね</p>
            <div className="kz-tray">
              {([0, 1, 2, 3] as Dir[]).map((d) => (
                <button key={d} type="button" className={`kz-piece-btn${miss === d ? " miss" : ""}`} onClick={() => pick(d)} aria-label={`さんかく ${d + 1}`}>
                  <svg viewBox="0 0 44 44" width={44} height={44} aria-hidden="true"><polygon points={TRI(2, 2, 40, d)} fill={PIECE_C[filled.length % PIECE_C.length]} stroke="#1e2246" strokeWidth={2} /></svg>
                </button>
              ))}
            </div>
            {miss !== null && <p className="kz-hint">むきが ちがうよ。かげの かどを よく 見てね</p>}
          </>
        )}
        <Score n={done} of={PUZZLES.length} />
      </div>
    </div>
  );
}

/* ---------- とけい あわせ ----------
 * ながい はりを ゆびで まわす。みじかい はりは ほんものの とけいと おなじに いっしょに すすむ
 * (「○じはん」で みじかい はりが 数字と 数字の あいだに ある のが 見て わかる。みじかい はりの 方が 読みにくい: JNC 2018)。
 */
const T_HALF: [number, number][] = [[3, 0], [7, 30], [9, 0], [12, 30], [5, 30], [1, 0], [10, 30]];
const T_MIN: [number, number][] = [[2, 10], [8, 45], [4, 25], [11, 5], [6, 50], [9, 35], [1, 15]];
const label = (h: number, m: number) => (m === 0 ? `${h}じ` : m === 30 ? `${h}じはん` : `${h}じ ${m}ふん`);

export function Tokei({ minutes }: { minutes: boolean }) {
  const list = minutes ? T_MIN : T_HALF;
  const snap = minutes ? 5 : 30;
  const [round, setRound] = useState(0);
  // はじめは めあての 1じかん まえ(なんじ)・おなじ じの 0ふん(なんぷん)。みじかい はりが ながい はりに かくれない
  const startOf = (i: number) => { const [hh] = list[i % list.length]; const v = (((minutes ? hh : hh - 1) % 12) * 60 + 720) % 720; return v === 0 ? 690 : v; };
  const [t, setT] = useState(() => startOf(0)); // 12じ0ふん から の 分(0〜719)
  const [done, setDone] = useState(0);
  const [ok, setOk] = useState(false);
  const [more, setMore] = useState(false);
  const drag = useRef<{ last: number } | null>(null);
  const svg = useRef<SVGSVGElement>(null);
  const [th, tm] = list[round % list.length];
  const h = Math.floor(t / 60) === 0 ? 12 : Math.floor(t / 60);
  const m = t % 60;

  const angleAt = (e: RPointerEvent<SVGSVGElement>) => {
    const r = svg.current!.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    return ((Math.atan2(x, -y) * 180) / Math.PI + 360) % 360; // 12じが 0
  };
  const down = (e: RPointerEvent<SVGSVGElement>) => {
    if (ok) return;
    (e.target as Element).setPointerCapture?.(e.pointerId);
    drag.current = { last: angleAt(e) / 6 };
  };
  const moveP = (e: RPointerEvent<SVGSVGElement>) => {
    if (!drag.current) return;
    const mNow = angleAt(e) / 6; // 0〜60
    let d = mNow - drag.current.last;
    if (d > 30) d -= 60;
    if (d < -30) d += 60;
    drag.current.last = mNow;
    setT((v) => (v + d + 720) % 720);
  };
  const up = () => {
    if (!drag.current) return;
    drag.current = null;
    // はなしたら きりの よい ところ(30ぷん・5ふん)に ぴたっと とまる
    const s = (Math.round(t / snap) * snap + 720) % 720;
    setT(s);
    const hh = Math.floor(s / 60) === 0 ? 12 : Math.floor(s / 60);
    if (hh === th && s % 60 === tm) { setOk(true); setDone((n) => n + 1); }
  };
  const next = () => { setRound((r) => r + 1); setT(startOf(round + 1)); setOk(false); };

  const ma = (m / 60) * 360;
  const ha = ((h % 12) / 12) * 360 + (m / 60) * 30;
  const hand = (a: number, len: number) => ({ x2: 100 + Math.sin((a * Math.PI) / 180) * len, y2: 100 - Math.cos((a * Math.PI) / 180) * len });

  return (
    <div className="mn-game kz-tokei">
      <p className="kz-goal">{label(th, tm)}</p>
      <svg ref={svg} viewBox="0 0 200 200" width="100%" style={{ maxWidth: 280, touchAction: "none" }} onPointerDown={down} onPointerMove={moveP} onPointerUp={up} onPointerCancel={up} role="img" aria-label={`とけい ${label(h, Math.round(m))}`}>
        <circle cx={100} cy={100} r={94} fill="#fff" stroke="#1e2246" strokeWidth={4} />
        {Array.from({ length: 60 }, (_, i) => {
          const a = (i * 6 * Math.PI) / 180;
          const r1 = i % 5 === 0 ? 82 : 87;
          return <line key={i} x1={100 + Math.sin(a) * r1} y1={100 - Math.cos(a) * r1} x2={100 + Math.sin(a) * 91} y2={100 - Math.cos(a) * 91} stroke="#1e2246" strokeWidth={i % 5 === 0 ? 2.5 : 1} />;
        })}
        {Array.from({ length: 12 }, (_, i) => {
          const a = ((i + 1) * 30 * Math.PI) / 180;
          return <text key={i} x={100 + Math.sin(a) * 68} y={100 - Math.cos(a) * 68 + 7} textAnchor="middle" fontSize={20} fontWeight={800} fill="#1e2246">{i + 1}</text>;
        })}
        <line x1={100} y1={100} {...hand(ha, 46)} stroke="#1e2246" strokeWidth={8} strokeLinecap="round" />
        <line x1={100} y1={100} {...hand(ma, 76)} stroke="#ff5a4e" strokeWidth={5} strokeLinecap="round" />
        <circle {...{ cx: hand(ma, 76).x2, cy: hand(ma, 76).y2 }} r={10} fill="#ff5a4e" stroke="#1e2246" strokeWidth={2} className={ok ? undefined : "kz-grip"} />
        <circle cx={100} cy={100} r={6} fill="#1e2246" />
      </svg>
      <div className="kz-act">
        {ok ? (
          <div>
            <div className="mn-res ok"><Burst />{label(th, tm)}!</div>
            {done === 5 && !more ? <Goal onMore={() => { setMore(true); next(); }} /> : <div className="kz-btns"><button type="button" className="mn-btn kz-gbtn" onClick={next}>つぎの じかん</button></div>}
          </div>
        ) : (
          <p className="kz-say">{label(th, tm)}に しよう。あかい ながい はりを まわすと、みじかい はりも うごくよ</p>
        )}
        <Score n={done} />
      </div>
    </div>
  );
}
