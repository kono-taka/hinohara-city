"use client";

import { useEffect, useRef, useState } from "react";
import Burst from "./Burst";
import { Goal, Score } from "./KazuParts";
import Who from "./Who";


/*
 * かずで あそぼう(1年さんすうの ミニゲーム)。設計: 1年算数「かずで あそぼう」ミニゲーム設計。
 * - 正しい数の動きが、そのまま ゲームの きもちよさに なる(ごほうびを あとから つけない)。
 * - 字が 読めなくても あそべる。あそびかたは のっぴーが さきに やって 見せる。
 * - 乱数は ボタンを おした あとだけ(サーバーと 画面の 表示を そろえるため、はじめの 形は きめておく)。
 */

/* ---------- さいころの め ---------- */
const PIPS: Record<number, [number, number][]> = {
  1: [[1, 1]],
  2: [[0, 0], [2, 2]],
  3: [[0, 0], [1, 1], [2, 2]],
  4: [[0, 0], [2, 0], [0, 2], [2, 2]],
  5: [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]],
  6: [[0, 0], [2, 0], [0, 1], [2, 1], [0, 2], [2, 2]],
};

function Dice({ n, rolling }: { n: number; rolling?: boolean }) {
  return (
    <svg viewBox="0 0 60 60" width={64} height={64} className={`kz-dice${rolling ? " roll" : ""}`} aria-label={`さいころ ${n}`}>
      <rect x={3} y={3} width={54} height={54} rx={12} fill="#fff" stroke="#1e2246" strokeWidth={3} />
      {n === 0 && <text x={30} y={41} textAnchor="middle" fontSize={30} fontWeight={900} fill="#9aa0bf">?</text>}
      {(PIPS[n] ?? []).map(([c, r], i) => (
        <circle key={i} cx={15 + c * 15} cy={15 + r * 15} r={5.5} fill={n === 1 ? "#ff5a4e" : "#1e2246"} />
      ))}
    </svg>
  );
}

const rnd = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));

/* ---------- かずの すごろく ----------
 * 数が 左から 右へ ならぶ まっすぐな ばん(Siegler・Ramani 2009)。
 * いまの ますから つづけて かぞえる(Laski・Siegler 2014): すすむ ますを じぶんで タッチする。
 */
export function Sugoroku({ max }: { max: 10 | 20 }) {
  // ふつうの さいころ(1〜6)。ゴールを こえる ときは ゴールで とまる(たか 12/19「戻るのは いい」)
  const dmax = 6;
  /** from から d すすんだ みち(ゴールで とまる) */
  const pathOf = (from: number, d: number) => {
    const out: number[] = [];
    for (let k = from + 1; k <= Math.min(max, from + d); k++) out.push(k);
    return out;
  };
  // 5ますで 1だん(10の わくと おなじ 5の まとまり)。左から 右、上から 下へ よむ
  const per = 5;
  const rows = max / per;
  const cell = 54;
  const x0 = 12 + cell + 8; // 0(スタート)の ぶん あける
  const W = x0 + per * cell + 8;
  const rowH = 66;
  const top = 30; // とまった かずを ますの 上に 出す ぶん
  const H = top + rows * rowH + 8;

  const [pos, setPos] = useState<[number, number]>([0, 0]); // [きみ, のっぴー]
  const [turn, setTurn] = useState<"noppy" | "me">("noppy");
  const [phase, setPhase] = useState<"roll" | "pick" | "move" | "end">("roll");
  const [die, setDie] = useState(0); // はじめは まだ ふって いない(?)
  const [rolling, setRolling] = useState(false);
  const [hops, setHops] = useState<number[]>([]);
  const [miss, setMiss] = useState<number | null>(null);
  const [winner, setWinner] = useState<"me" | "noppy" | null>(null);
  const [wrongs, setWrongs] = useState(0);
  const [demo, setDemo] = useState(true);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach((t) => clearTimeout(t)), []);
  const later = (fn: () => void, ms: number) => { timers.current.push(window.setTimeout(fn, ms)); };
  // 画面に 見えてから はじめる(単元の 1本道では まえの ばめんの うちに 描かれて いるので、のっぴーが さきに うごいて しまう)
  const box = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = box.current;
    if (!el || seen) return;
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) setSeen(true); });
    io.observe(el);
    return () => io.disconnect();
  }, [seen]);

  const xy = (n: number) => {
    if (n === 0) return { x: 12 + cell / 2, y: top + rowH / 2 };
    const r = Math.floor((n - 1) / per);
    const c = (n - 1) % per;
    return { x: x0 + c * cell + cell / 2, y: top + r * rowH + rowH / 2 };
  };

  // 1ますずつ ぴょんと すすみ、とまった ますの かずを 出す
  const hop = (who: 0 | 1, seq: number[], after: () => void) => {
    setPhase("move");
    seq.forEach((k, i) => later(() => {
      setPos((p) => (who === 0 ? [k, p[1]] : [p[0], k]));
      setHops((h) => [...h, k]);
    }, 420 * (i + 1)));
    later(() => { setHops([]); after(); }, 420 * seq.length + 500);
  };

  const roll = (who: "me" | "noppy") => {
    setPhase("move");
    setRolling(true);
    const d = rnd(1, dmax);
    later(() => {
      setRolling(false);
      setDie(d);
      if (who === "noppy") {
        later(() => {
          const from = pos[1];
          const seq = pathOf(from, d);
          const to = seq[seq.length - 1];
          hop(1, seq, () => {
            if (to === max) { setWinner("noppy"); setPhase("end"); return; }
            setDemo(false);
            setTurn("me");
            setPhase("roll");
          });
        }, 600);
      } else {
        setPhase("pick");
      }
    }, 700);
  };

  // のっぴーの ばんは じぶんで うごく(さいしょの 1回が あそびかたの みほん)
  useEffect(() => {
    if (seen && turn === "noppy" && phase === "roll" && !winner) {
      const t = window.setTimeout(() => roll("noppy"), demo ? 900 : 500);
      return () => clearTimeout(t);
    }
    // roll は 毎回 新しく なるので 入れない(のっぴーの ばんに 1回だけ うごく)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seen, turn, phase, winner]);

  const pick = (n: number) => {
    if (phase !== "pick" || turn !== "me") return;
    const from = pos[0];
    const seq = pathOf(from, die);
    const to = seq[seq.length - 1];
    if (n !== to) {
      // ちがう ますは ぷるっと ゆれる。もういちど えらべる
      setMiss(n);
      setWrongs((w) => w + 1);
      later(() => setMiss(null), 500);
      return;
    }
    setWrongs(0);
    hop(0, seq, () => {
      if (to === max) { setWinner("me"); setPhase("end"); return; }
      setTurn("noppy");
      setPhase("roll");
    });
  };

  const again = () => {
    setPos([0, 0]); setTurn("noppy"); setPhase("roll"); setWinner(null); setHops([]); setWrongs(0);
  };

  const me = xy(pos[0]);
  const np = xy(pos[1]);
  const showHint = phase === "pick" && turn === "me" && wrongs > 0;

  return (
    <div className="mn-game kz-sugo" ref={box}>
      <div className="kz-head">
        <span className={`kz-who${turn === "noppy" ? " on" : ""}`}><Who name="noppy" size={40} /><span className="kz-dot np" aria-hidden="true" />のっぴー</span>
        <Dice n={die} rolling={rolling} />
        <span className={`kz-who me${turn === "me" ? " on" : ""}`}><span className="kz-dot" aria-hidden="true" />きみ</span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth: W * 1.25 }} role="group" aria-label="かずの すごろく">
        {/* スタート */}
        <rect x={12} y={top + rowH / 2 - cell / 2} width={cell} height={cell} rx={8} fill="#eef0ff" stroke="#1e2246" strokeWidth={2} />
        <text x={12 + cell / 2} y={top + rowH / 2 - 8} textAnchor="middle" fontSize={14} fontWeight={800} fill="#1e2246">ここから</text>
        {Array.from({ length: max }, (_, i) => {
          const n = i + 1;
          const { x, y } = xy(n);
          const canPick = phase === "pick" && turn === "me" && n > pos[0];
          const passed = hops.includes(n);
          return (
            <g key={n} onClick={() => pick(n)} role={canPick ? "button" : undefined} aria-label={canPick ? `${n}の ます` : undefined}
              className={`kz-cell${miss === n ? " miss" : ""}${passed ? " hop" : ""}`} style={{ cursor: canPick ? "pointer" : "default" }}>
              <rect x={x - cell / 2} y={y - cell / 2} width={cell} height={cell} fill={n === max ? "#fff2b3" : n % 5 === 0 ? "#f3f4ff" : "#fff"} stroke="#1e2246" strokeWidth={2} />
              <text x={x} y={y + 8} textAnchor="middle" fontSize={24} fontWeight={800} fill="#1e2246">{n}</text>
              {n === max && <path d={`M${x + cell / 2 - 14} ${y - cell / 2 + 4} v16 M${x + cell / 2 - 14} ${y - cell / 2 + 4} l10 4 l-10 4`} stroke="#1e2246" strokeWidth={2} fill="#ff5a4e" />}
            </g>
          );
        })}
        {/* つづきから かぞえる てがかり: いまの ますを 光らせる */}
        {phase === "pick" && turn === "me" && (
          <rect x={me.x - cell / 2} y={me.y - cell / 2} width={cell} height={cell} fill="none" stroke="#ff9f1c" strokeWidth={4} className="kz-now" />
        )}
        {hops.length > 0 && (() => {
          const k = hops[hops.length - 1];
          const p = xy(k);
          return <text key={k} x={p.x} y={p.y - cell / 2 - 6} textAnchor="middle" fontSize={20} fontWeight={900} fill="#ff5a4e" className="kz-pop">{k}</text>;
        })()}
        <circle cx={np.x + 12} cy={np.y + 14} r={10} fill="#14b8a6" stroke="#1e2246" strokeWidth={2} className="kz-piece" />
        <circle cx={me.x - 12} cy={me.y + 14} r={10} fill="#ff5a4e" stroke="#1e2246" strokeWidth={2} className="kz-piece" />
      </svg>

      <div className="kz-act">
        {winner ? (
          <div>
            <div className={`mn-res ${winner === "me" ? "ok" : "ng"}`}>{winner === "me" && <Burst />}{winner === "me" ? "ゴール! きみの かち" : "のっぴーの かち"}</div>
            <div className="kz-btns"><button type="button" className="mn-btn kz-gbtn" onClick={again}>もういっかい</button></div>
          </div>
        ) : turn === "me" && phase === "roll" ? (
          <button type="button" className="mn-btn kz-roll kz-gbtn" onClick={() => roll("me")}>さいころを ふる</button>
        ) : turn === "me" && phase === "pick" ? (
          <p className="kz-say">きみの ばん。どこまで すすむ? ますを おしてね</p>
        ) : (
          <p className="kz-say quiet">{turn === "noppy" ? "のっぴーの ばん。まってね" : "きみの ばん"}</p>
        )}
        {showHint && (
          <p className="kz-hint">
            ちがうよ。さいころは {die}。{pos[0] === 0 ? "ここから" : `${pos[0]}から`} {die}つ すすもう
            {pos[0] + die > max && <><br />{max}を こえる ときは {max}で ゴール</>}
            {wrongs >= 2 && <><br />{pathOf(pos[0], die).join("、")}</>}
          </p>
        )}
      </div>
    </div>
  );
}

/* ---------- つみき ぴったん ----------
 * はたの たかさに ぴったり とどく つみきを えらぶ(いくつと いくつ)。
 * だん1: つみきの たかさが 見える。だん2: えらぶ ときは 数字だけ(おいたら ほんとうの たかさに のびる)。
 * 3回 つづけて あたったら だんが 上がり、2回 まちがえたら 下がる(Number Race の むずかしさ合わせ)。
 */
type Tq = { goal: number; base: number; opts: number[] };
const T_FIRST: Tq = { goal: 5, base: 3, opts: [2, 3, 1] };

function makeTq(level: 1 | 2): Tq {
  const goal = level === 1 ? rnd(4, 7) : rnd(6, 10);
  const base = rnd(1, goal - 1);
  const ans = goal - base;
  const set = new Set<number>([ans]);
  const near = [ans - 1, ans + 1, ans + 2, ans - 2].filter((x) => x >= 1 && x <= 9);
  for (const x of near) { if (set.size >= 3) break; set.add(x); }
  const opts = [...set].sort(() => Math.random() - 0.5);
  return { goal, base, opts };
}

export function Tsumiki() {
  const u = 22; // 1こ ぶんの たかさ
  const ground = 262;
  const W = 340;
  const [q, setQ] = useState<Tq>(T_FIRST);
  const [level, setLevel] = useState<1 | 2>(1);
  const [chosen, setChosen] = useState<number | null>(null);
  const [state, setState] = useState<"pick" | "ok" | "high" | "low">("pick");
  const [streak, setStreak] = useState(0);
  const [miss, setMiss] = useState(0);
  const [done, setDone] = useState(0);
  const [more, setMore] = useState(false);
  const [up, setUp] = useState(false);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach((t) => clearTimeout(t)), []);

  const towerX = 70;
  const tw = 56;
  const goalY = ground - q.goal * u;

  const choose = (k: number) => {
    if (state !== "pick") return;
    setChosen(k);
    const sum = q.base + k;
    if (sum === q.goal) {
      setState("ok");
      setDone((d) => d + 1);
      const s = streak + 1;
      setStreak(s);
      setMiss(0);
      if (s >= 3 && level === 1) { setLevel(2); setStreak(0); setUp(true); }
    } else {
      setState(sum > q.goal ? "high" : "low");
      setStreak(0);
      const m = miss + 1;
      setMiss(m);
      if (m >= 2 && level === 2) { setLevel(1); setMiss(0); }
      timers.current.push(window.setTimeout(() => { setChosen(null); setState("pick"); }, 1400));
    }
  };

  const next = () => { setQ(makeTq(level)); setChosen(null); setState("pick"); setUp(false); };

  const blocks = (x: number, yBottom: number, n: number, fill: string, w = tw, lines = true) => (
    <g>
      <rect x={x} y={yBottom - n * u} width={w} height={n * u} rx={4} fill={fill} stroke="#1e2246" strokeWidth={2.5} />
      {lines && Array.from({ length: n - 1 }, (_, i) => (
        <line key={i} x1={x} x2={x + w} y1={yBottom - (i + 1) * u} y2={yBottom - (i + 1) * u} stroke="#1e2246" strokeWidth={1.2} opacity={0.5} />
      ))}
    </g>
  );

  const placedTop = ground - q.base * u;

  return (
    <div className="mn-game kz-tsumiki">
      {up && <div className="kz-level"><b className="kz-up">むずかしく なったよ。こんどは かずだけで えらぼう</b></div>}
      <svg viewBox={`0 0 ${W} ${ground + 14}`} width="100%" style={{ maxWidth: W * 1.2 }} role="img" aria-label={`はたは ${q.goal}。つみきは ${q.base}`}>
        <line x1={10} x2={W - 10} y1={ground} y2={ground} stroke="#1e2246" strokeWidth={3} />
        {/* めもり(つみき 1こ ぶんずつ) */}
        {Array.from({ length: 10 }, (_, i) => (
          <g key={i}>
            <line x1={30} x2={40} y1={ground - (i + 1) * u} y2={ground - (i + 1) * u} stroke="#9aa0bf" strokeWidth={2} />
            <text x={24} y={ground - (i + 1) * u + 5} textAnchor="end" fontSize={13} fontWeight={700} fill="#9aa0bf">{i + 1}</text>
          </g>
        ))}
        <line x1={40} x2={40} y1={ground} y2={ground - 10 * u} stroke="#9aa0bf" strokeWidth={2} />
        {/* はた */}
        <line x1={towerX - 24} x2={towerX + tw + 24} y1={goalY} y2={goalY} stroke="#ff5a4e" strokeWidth={3} strokeDasharray="6 5" />
        <g className={state === "ok" ? "kz-flag wave" : "kz-flag"}>
          <line x1={towerX + tw + 24} x2={towerX + tw + 24} y1={goalY} y2={goalY - 40} stroke="#1e2246" strokeWidth={3} />
          <path d={`M${towerX + tw + 24} ${goalY - 40} l30 9 l-30 9 z`} fill="#ff5a4e" stroke="#1e2246" strokeWidth={2} />
          <text x={towerX + tw + 52} y={goalY - 4} fontSize={24} fontWeight={900} fill="#ff5a4e">{q.goal}</text>
        </g>
        {/* もとの つみき */}
        {blocks(towerX, ground, q.base, "#9fb0ff")}
        <text x={towerX + tw / 2} y={ground - (q.base * u) / 2 + 8} textAnchor="middle" fontSize={22} fontWeight={900} fill="#1e2246">{q.base}</text>
        {/* とどかない ときは すきまを 光らせる */}
        {state === "low" && chosen !== null && (
          <rect x={towerX - 3} y={goalY} width={tw + 6} height={(q.goal - q.base - chosen) * u} fill="#ffe9a8" stroke="#ff9f1c" strokeWidth={2.5} strokeDasharray="5 4" className="kz-gap" />
        )}
        {/* おいた つみき */}
        {chosen !== null && (
          <g key={`${chosen}-${q.goal}-${q.base}`} className={`kz-drop ${state}`}>
            {blocks(towerX, placedTop, chosen, "#ffd23f")}
            <text x={towerX + tw / 2} y={placedTop - (chosen * u) / 2 + 8} textAnchor="middle" fontSize={22} fontWeight={900} fill="#1e2246">{chosen}</text>
          </g>
        )}
      </svg>

      <div className="kz-tray" role="group" aria-label="つみき">
        {q.opts.map((k) => (
          <button key={`${q.goal}-${q.base}-${k}`} type="button" className={`kz-piece-btn${chosen === k ? " used" : ""}`} onClick={() => choose(k)} disabled={state !== "pick"} aria-label={`つみき ${k}`}>
            {level === 1 ? (
              <svg viewBox={`0 0 44 ${k * u + 4}`} width={44} height={k * u + 4} aria-hidden="true">
                <rect x={2} y={2} width={40} height={k * u} rx={3} fill="#ffd23f" stroke="#1e2246" strokeWidth={2} />
                {Array.from({ length: k - 1 }, (_, i) => <line key={i} x1={2} x2={42} y1={2 + (i + 1) * u} y2={2 + (i + 1) * u} stroke="#1e2246" strokeWidth={1} opacity={0.5} />)}
              </svg>
            ) : null}
            <b>{k}</b>
          </button>
        ))}
      </div>

      <div className="kz-act">
        {state === "ok" ? (
          <div>
            <div className="mn-res ok"><Burst />ぴったん! {q.base}と {q.goal - q.base}で {q.goal}</div>
            {done === 5 && !more ? <Goal onMore={() => { setMore(true); next(); }} /> : <div className="kz-btns"><button type="button" className="mn-btn kz-gbtn" onClick={next}>もう 1つ</button></div>}
          </div>
        ) : state === "high" ? (
          <p className="kz-say ng">たかすぎた!</p>
        ) : state === "low" ? (
          <p className="kz-say ng">とどかない! すきまが あるよ</p>
        ) : (
          <p className="kz-say">はたに ぴったり とどく つみきは?</p>
        )}
        <Score n={done} label="ぴったん" />
      </div>
    </div>
  );
}
