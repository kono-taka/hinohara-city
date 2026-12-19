"use client";

import { useEffect, useRef, useState } from "react";
import Burst from "./Burst";
import { Goal, nin, Score } from "./KazuParts";

/*
 * かずで あそぼう(1年さんすうの ミニゲーム) その2。きまりは KazuGames.tsx と おなじ:
 * 正しい数の動きが ゲームの きもちよさ、字が 読めなくても あそべる、乱数は おした あとだけ。
 */

const rnd = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));
const shuffle = <T,>(a: T[]) => [...a].sort(() => Math.random() - 0.5);

/** 3つの こたえ(こたえと、よくある まちがい) */
function choices(ans: number, wrong: number[], lo = 0, hi = 100): number[] {
  const set = new Set<number>([ans]);
  for (const w of [...wrong, ans + 1, ans - 1, ans + 2, ans - 2]) {
    if (set.size >= 3) break;
    if (w >= lo && w <= hi && w !== ans) set.add(w);
  }
  return shuffle([...set]);
}

/** 画面に 見えたら true(単元の 1本道では まえの ばめんの うちに 描かれて いる) */
function useSeen<T extends Element>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) setSeen(true); });
    io.observe(el);
    return () => io.disconnect();
  }, [seen]);
  return [ref, seen] as const;
}

function useTimers() {
  const t = useRef<number[]>([]);
  useEffect(() => () => t.current.forEach((x) => clearTimeout(x)), []);
  return (fn: () => void, ms: number) => { t.current.push(window.setTimeout(fn, ms)); };
}

/* ---------- のっぴー バス ----------
 * バスに のっている 人(さいしょは 見えて、ドアが しまると 見えなく なる)。
 * バスていで 人が のる・おりるのを 見て、「いま なんにん?」を えらぶ(場面を 数に する)。
 * mode: tasu = のる、hiku = おりる、mix = バスてい 2つ(3つの かず)
 */
type BusQ = { start: number; moves: number[] };
const BUS_FIRST: Record<"tasu" | "hiku" | "mix", BusQ> = {
  tasu: { start: 3, moves: [2] },
  hiku: { start: 6, moves: [-2] },
  mix: { start: 4, moves: [3, -2] },
};

function makeBus(mode: "tasu" | "hiku" | "mix"): BusQ {
  if (mode === "tasu") { const a = rnd(1, 6); return { start: a, moves: [rnd(1, 9 - a)] }; }
  if (mode === "hiku") { const a = rnd(3, 9); return { start: a, moves: [-rnd(1, a - 1)] }; }
  const a = rnd(2, 6);
  const b = rnd(1, 9 - a);
  return { start: a, moves: [b, -rnd(1, a + b - 1)] };
}

const PEOPLE = ["#ff5a4e", "#3a5bff", "#14b8a6", "#ff9f1c", "#8b5cf6", "#ec4899", "#16a34a", "#0ea5e9", "#f59e0b", "#64748b"];

function Person({ x, y, c, cls }: { x: number; y: number; c: string; cls?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={cls}>
        <circle cx={0} cy={-14} r={8} fill="#ffe0bd" stroke="#1e2246" strokeWidth={2} />
        <rect x={-8} y={-6} width={16} height={16} rx={5} fill={c} stroke="#1e2246" strokeWidth={2} />
      </g>
    </g>
  );
}

export function Bus({ mode }: { mode: "tasu" | "hiku" | "mix" }) {
  const [box, seen] = useSeen<HTMLDivElement>();
  const later = useTimers();
  const [q, setQ] = useState<BusQ>(BUS_FIRST[mode]);
  // step: 0 のっている 人を 見せる / 1 ドアが しまる / 2+i バスてい i / ask こたえる
  const [step, setStep] = useState<"show" | "shut" | number | "ask" | "ok">("show");
  const [opts, setOpts] = useState<number[]>([]);
  const [miss, setMiss] = useState<number | null>(null);
  const [done, setDone] = useState(0);
  const [more, setMore] = useState(false);

  const total = q.moves.reduce((s, m) => s + m, q.start);
  // ゆっくり 見せる(たか 12/19「?ってなった」): のっている 人 3びょう → ドアが しまる → バスてい 1つ 3びょう
  const SHOW = 3000;
  const SHUT = 1400;
  const STOP = 3200;
  const run = (qq: BusQ, keep = false) => {
    setStep("show");
    later(() => setStep("shut"), SHOW);
    qq.moves.forEach((_, i) => later(() => setStep(i), SHOW + SHUT + i * STOP));
    later(() => {
      const t = qq.moves.reduce((s, m) => s + m, qq.start);
      // よくある まちがい: さいごの 人数だけ・おりたのに たした かず
      const wrong = [Math.abs(qq.moves[qq.moves.length - 1]), qq.start + qq.moves.reduce((s, m) => s + Math.abs(m), 0)];
      if (!keep) setOpts(choices(t, wrong, 0, 10));
      setStep("ask");
    }, SHOW + SHUT + qq.moves.length * STOP);
  };
  const started = useRef(false);
  useEffect(() => {
    if (seen && !started.current) { started.current = true; run(q); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seen]);

  const pick = (n: number) => {
    if (step !== "ask") return;
    if (n === total) { setStep("ok"); setDone((d) => d + 1); return; }
    setMiss(n);
    later(() => setMiss(null), 700);
  };
  const next = () => { const qq = makeBus(mode); setQ(qq); run(qq); };

  // いま バスに のっている 人(バスていの うごきの ぶんだけ)
  const stop = typeof step === "number" ? step : step === "ask" || step === "ok" ? q.moves.length - 1 : -1;
  const before = q.moves.slice(0, Math.max(stop, 0)).reduce((s, m) => s + m, q.start);
  const move = stop >= 0 ? q.moves[stop] : 0;
  const inside = step === "show" ? q.start : step === "ok" ? total : null;
  const W = 340;

  return (
    <div className="mn-game kz-bus" ref={box}>
      <svg viewBox={`0 0 ${W} 190`} width="100%" style={{ maxWidth: W * 1.25 }} role="img" aria-label="バス">
        {/* みち */}
        <rect x={0} y={160} width={W} height={30} fill="#d9dce8" />
        {/* バス */}
        <g className={typeof step === "number" ? "kz-bus-stop" : "kz-bus-go"}>
          <rect x={14} y={30} width={230} height={122} rx={18} fill="#ffd23f" stroke="#1e2246" strokeWidth={3} />
          <rect x={196} y={60} width={38} height={92} rx={4} fill={typeof step === "number" ? "#fff" : "#9fb0ff"} stroke="#1e2246" strokeWidth={2.5} />
          <rect x={26} y={44} width={162} height={86} rx={8} fill={inside === null ? "#7c86a8" : "#e8f3ff"} stroke="#1e2246" strokeWidth={2.5} />
          {inside !== null && Array.from({ length: inside }, (_, i) => (
            <Person key={i} x={40 + (i % 5) * 32} y={i < 5 ? 78 : 118} c={PEOPLE[i % PEOPLE.length]} cls={step === "ok" ? "kz-pop" : undefined} />
          ))}
          {inside === null && <text x={107} y={98} textAnchor="middle" fontSize={30} fontWeight={900} fill="#fff">?</text>}
          <circle cx={60} cy={156} r={15} fill="#1e2246" /><circle cx={200} cy={156} r={15} fill="#1e2246" />
        </g>
        {/* バスてい: のる 人は ドアへ、おりる 人は ドアから */}
        <line x1={300} x2={300} y1={96} y2={158} stroke="#1e2246" strokeWidth={3} />
        <circle cx={300} cy={90} r={12} fill="#fff" stroke="#1e2246" strokeWidth={3} />
        {typeof step === "number" && Array.from({ length: Math.abs(move) }, (_, i) => (
          <Person key={`${step}-${i}`} x={move > 0 ? 262 + (i % 3) * 22 : 262 + (i % 3) * 22} y={150 - Math.floor(i / 3) * 4}
            c={PEOPLE[(before + i) % PEOPLE.length]} cls={move > 0 ? "kz-in" : "kz-out"} />
        ))}
      </svg>

      <div className="kz-act">
        {step === "show" ? (
          <p className="kz-say">バスに {nin(q.start)}</p>
        ) : step === "shut" ? (
          <p className="kz-say">ドアが しまって、なかが 見えなく なったよ</p>
        ) : typeof step === "number" ? (
          <p className="kz-say">{move > 0 ? `${nin(move)} のるよ` : `${nin(-move)} おりるよ`}</p>
        ) : step === "ask" ? (
          <>
            <p className="kz-say">いま なんにん?</p>
            <div className="kz-tray">
              {opts.map((n) => (
                <button key={n} type="button" className={`kz-num${miss === n ? " miss" : ""}`} onClick={() => pick(n)}>{n}</button>
              ))}
            </div>
            <div className="kz-btns"><button type="button" className="mn-btn kz-gbtn" onClick={() => run(q, true)}>もういっかい 見る</button></div>
            {miss !== null && <p className="kz-hint">ちがうよ。はじめは {nin(q.start)}。{q.moves.map((m) => (m > 0 ? `${nin(m)} のった` : `${-m}にん おりた`)).join("、")}ね</p>}
          </>
        ) : (
          <div>
            <div className="mn-res ok"><Burst />{nin(total)}! {q.start}{q.moves.map((m) => (m > 0 ? ` + ${m}` : ` - ${-m}`)).join("")} = {total}</div>
            {done === 5 && !more ? <Goal onMore={() => { setMore(true); next(); }} /> : <div className="kz-btns"><button type="button" className="mn-btn kz-gbtn" onClick={next}>つぎの バス</button></div>}
          </div>
        )}
        <Score n={done} />
      </div>
    </div>
  );
}

/* ---------- 10 そろえ ----------
 * ならんだ カードから、あわせて 10に なる 2まいを おす。そろうと 10の わくが いっぱいに なって きえる。
 * だん1: カードに 10の わくの ●も 出す。3まい つづけて そろえたら だん2(数字だけ)。
 */
function Frame({ n, small }: { n: number; small?: boolean }) {
  const c = small ? 9 : 14;
  return (
    <svg viewBox={`0 0 ${c * 5 + 4} ${c * 2 + 4}`} width={c * 5 + 4} height={c * 2 + 4} aria-hidden="true">
      {Array.from({ length: 10 }, (_, i) => (
        <g key={i}>
          <rect x={2 + (i % 5) * c} y={2 + Math.floor(i / 5) * c} width={c} height={c} fill="#fff" stroke="#1e2246" strokeWidth={1.2} />
          {i < n && <circle cx={2 + (i % 5) * c + c / 2} cy={2 + Math.floor(i / 5) * c + c / 2} r={c * 0.32} fill="#3a5bff" />}
        </g>
      ))}
    </svg>
  );
}

function makeDeck(): number[] {
  const a = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3);
  // 3くみ(5と5も あり)。おなじ くみが かさならない ように
  const pairs = a.map((x) => [x, 10 - x]);
  return shuffle(pairs.flat());
}

export function Juu() {
  const [box, seen] = useSeen<HTMLDivElement>();
  const later = useTimers();
  const [deck, setDeck] = useState<number[]>([3, 6, 7, 1, 4, 9]);
  const [gone, setGone] = useState<number[]>([]);
  const [sel, setSel] = useState<number | null>(null);
  const [miss, setMiss] = useState<number[]>([]);
  const [made, setMade] = useState<[number, number] | null>(null);
  const [level, setLevel] = useState<1 | 2>(1);
  const [streak, setStreak] = useState(0);
  const [done, setDone] = useState(0);
  const [more, setMore] = useState(false);

  const tap = (i: number) => {
    if (gone.includes(i) || made) return;
    if (sel === null) { setSel(i); return; }
    if (sel === i) { setSel(null); return; }
    const a = deck[sel];
    const b = deck[i];
    if (a + b === 10) {
      setMade([a, b]);
      setStreak((s) => s + 1);
      setDone((d) => d + 1);
      const pair = [sel, i];
      setSel(null);
      later(() => {
        setMade(null);
        setGone((g) => {
          const ng = [...g, ...pair];
          if (ng.length >= deck.length) later(() => { setDeck(makeDeck()); setGone([]); }, 300);
          return ng;
        });
        if (streak + 1 >= 3 && level === 1) setLevel(2);
      }, 1300);
    } else {
      setMiss([sel, i]);
      setStreak(0);
      setSel(null);
      later(() => setMiss([]), 600);
    }
  };

  const goal = done === 6 && !more && !made;
  return (
    <div className="mn-game kz-juu" ref={box}>
      <div className="kz-juu-made" aria-live="polite">
        {made ? (
          <div className="mn-res ok"><Burst /><Frame n={10} /> {made[0]}と {made[1]}で 10!</div>
        ) : goal ? (
          <Goal onMore={() => setMore(true)} />
        ) : (
          <p className="kz-say">{seen ? "あわせて 10に なる 2まいを おしてね" : ""}</p>
        )}
      </div>
      {!goal && <div className="kz-cards">
        {deck.map((n, i) => (
          <button key={`${deck.join("")}-${i}`} type="button" aria-label={`${n}`}
            className={`kz-card${sel === i ? " sel" : ""}${miss.includes(i) ? " miss" : ""}${gone.includes(i) ? " gone" : ""}`}
            onClick={() => tap(i)} disabled={gone.includes(i)}>
            <b>{n}</b>
            {level === 1 && <Frame n={n} small />}
          </button>
        ))}
      </div>}
      {miss.length > 0 && <p className="kz-hint">あわせると {deck[miss[0]] + deck[miss[1]]}。10じゃ ないね</p>}
      <Score n={done} of={6} />
    </div>
  );
}

/* ---------- ぱっと カード ----------
 * 10の たばと ばらが 1.5びょう だけ 出る。いくつか えらぶ(数えずに まとまりで 見る)。
 */
function Sticks({ n }: { n: number }) {
  const t = Math.floor(n / 10);
  const o = n % 10;
  const w = 26;
  return (
    <svg viewBox={`0 0 ${t * (w + 10) + o * 9 + 30} 110`} width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
      {Array.from({ length: t }, (_, i) => (
        <g key={i} transform={`translate(${6 + i * (w + 10)} 8)`}>
          {Array.from({ length: 10 }, (_, k) => <rect key={k} x={k * 2.4} y={0} width={3.4} height={92} rx={1.5} fill="#ff9f1c" stroke="#1e2246" strokeWidth={0.7} />)}
          <rect x={-2} y={40} width={w + 2} height={12} rx={3} fill="#ff5a4e" stroke="#1e2246" strokeWidth={1.5} />
        </g>
      ))}
      {Array.from({ length: o }, (_, k) => (
        <rect key={k} x={6 + t * (w + 10) + 14 + k * 9} y={8} width={5} height={92} rx={2} fill="#ffd23f" stroke="#1e2246" strokeWidth={1} />
      ))}
    </svg>
  );
}

export function Patto({ max }: { max: 20 | 100 }) {
  const [box, seen] = useSeen<HTMLDivElement>();
  const later = useTimers();
  const make = () => (max === 20 ? rnd(11, 20) : rnd(21, 99));
  const [n, setN] = useState(max === 20 ? 13 : 34);
  const [show, setShow] = useState(true);
  const [again, setAgain] = useState(false); // もういちど みるは 1回だけ(なんども 見ると 1本ずつ 数えられる)
  const [opts, setOpts] = useState<number[]>([]);
  const [state, setState] = useState<"look" | "ask" | "ok">("look");
  const [miss, setMiss] = useState<number | null>(null);
  const [done, setDone] = useState(0);
  const [more, setMore] = useState(false);

  const optsOf = (x: number) => {
    const t = Math.floor(x / 10);
    const o = x % 10;
    // よくある まちがい: 十と 一を 入れかえる、たばを 1つ と 数える
    return choices(x, [o * 10 + t, t + o, x + 10, x - 10].filter((v) => v !== x && v > 0), 1, 120);
  };
  const flash = (x: number) => {
    setShow(true);
    setState("look");
    later(() => { setShow(false); setOpts(optsOf(x)); setState("ask"); }, 1500);
  };
  const started = useRef(false);
  useEffect(() => {
    if (seen && !started.current) { started.current = true; flash(n); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seen]);

  const pick = (x: number) => {
    if (state !== "ask") return;
    if (x === n) { setState("ok"); setShow(true); setDone((d) => d + 1); return; }
    setMiss(x);
    later(() => setMiss(null), 700);
  };
  const next = () => { const x = make(); setN(x); setAgain(false); flash(x); };

  return (
    <div className="mn-game kz-patto" ref={box}>
      <div className={`kz-patto-card${show ? "" : " shut"}`}>
        <Sticks n={n} />
        {!show && !again && state === "ask" && <button type="button" className="kz-again" onClick={() => { setAgain(true); setShow(true); later(() => setShow(false), 1500); }}>もういちど みる(1かい)</button>}
      </div>
      <div className="kz-act">
        {state === "look" ? (
          <p className="kz-say">ぱっと 見て!</p>
        ) : state === "ask" ? (
          <>
            <p className="kz-say">いくつ?</p>
            <div className="kz-tray">
              {opts.map((x) => <button key={x} type="button" className={`kz-num${miss === x ? " miss" : ""}`} onClick={() => pick(x)}>{x}</button>)}
            </div>
            {miss !== null && <p className="kz-hint">10の たばが いくつ、ばらが いくつ?</p>}
          </>
        ) : (
          <div>
            <div className="mn-res ok"><Burst />{n}! 10が {Math.floor(n / 10)}つと {n % 10}</div>
            {done === 5 && !more ? <Goal onMore={() => { setMore(true); next(); }} /> : <div className="kz-btns"><button type="button" className="mn-btn kz-gbtn" onClick={next}>もう 1かい</button></div>}
          </div>
        )}
        <Score n={done} />
      </div>
    </div>
  );
}
