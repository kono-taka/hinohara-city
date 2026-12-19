"use client";

import { useEffect, useRef, useState } from "react";
import Burst from "./Burst";
import { Goal, nin, Score } from "./KazuParts";

/*
 * かずで あそぼう(1年さんすうの ミニゲーム) その4: なんばんめ・せいり・かさ・ひろさ・かたちあそび・ずを つかって。
 * どれも「見た目に だまされず、そろえる・数える・ならべると わかる」を 1回の タッチで。
 * 1回目は わなに かかりやすい 形に して ある(まちがいから 見かたを 知る)。
 */

const rnd = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));
const shuffle = <T,>(a: T[]) => [...a].sort(() => Math.random() - 0.5);
const GOAL = 5;

function useTimers() {
  const t = useRef<number[]>([]);
  useEffect(() => () => t.current.forEach((x) => clearTimeout(x)), []);
  return (fn: () => void, ms: number) => { t.current.push(window.setTimeout(fn, ms)); };
}

function NextOrGoal({ done, more, onMore, onNext, label = "もう 1かい" }: { done: number; more: boolean; onMore: () => void; onNext: () => void; label?: string }) {
  if (done === GOAL && !more) return <Goal onMore={() => { onMore(); onNext(); }} />;
  return <div className="kz-btns"><button type="button" className="mn-btn kz-gbtn" onClick={onNext}>{label}</button></div>;
}

const PEOPLE = ["#ff5a4e", "#3a5bff", "#14b8a6", "#ff9f1c", "#8b5cf6", "#ec4899", "#16a34a", "#0ea5e9"];

/** 左を むいて ならぶ 子(左が まえ) */
function Kid({ x, y, c, on, dim, noppy }: { x: number; y: number; c: string; on?: boolean; dim?: boolean; noppy?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`} opacity={dim ? 0.35 : 1}>
      {on && <rect x={-20} y={-44} width={40} height={74} rx={10} fill="#ffe9a8" stroke="#ff9f1c" strokeWidth={3} />}
      <circle cx={0} cy={-22} r={12} fill={noppy ? "#7dd3a8" : "#ffe0bd"} stroke="#1e2246" strokeWidth={2} />
      <circle cx={-6} cy={-24} r={2} fill="#1e2246" />
      <rect x={-12} y={-9} width={24} height={30} rx={7} fill={c} stroke="#1e2246" strokeWidth={2} />
    </g>
  );
}

/* ---------- なんばんめ: ならぶ ともだち ----------
 * 「まえから 3ばんめ」は 1人、「まえから 3にん」は まえから ぜんぶ(順番の 数と 集まりの 数)。
 * おすと 光りかたが ちがう ので、ちがいが 目で わかる。3れんぞくで「うしろから」も まざる。
 */
type NbQ = { kind: "ban" | "nin"; n: number; from: "mae" | "ushiro" };
function makeNb(level: 1 | 2, prev?: NbQ): NbQ {
  for (;;) {
    const q: NbQ = { kind: Math.random() < 0.5 ? "ban" : "nin", n: rnd(2, 5), from: level === 2 && Math.random() < 0.5 ? "ushiro" : "mae" };
    if (!prev || prev.kind !== q.kind || prev.n !== q.n) return q;
  }
}
const nbText = (q: NbQ) => `${q.from === "mae" ? "まえ" : "うしろ"}から ${q.kind === "ban" ? `${q.n}ばんめ` : nin(q.n)}`;

export function Narabu() {
  const later = useTimers();
  const N = 6;
  const [q, setQ] = useState<NbQ>({ kind: "ban", n: 3, from: "mae" });
  const [level, setLevel] = useState<1 | 2>(1);
  const [streak, setStreak] = useState(0);
  const [state, setState] = useState<"pick" | "ok" | "ng">("pick");
  const [tap, setTap] = useState<number | null>(null);
  const [done, setDone] = useState(0);
  const [more, setMore] = useState(false);
  // まえ(左)から 0,1,2..。うしろから かぞえる ときは 右から
  const order = (i: number) => (q.from === "mae" ? i : N - 1 - i);
  const target = (() => { for (let i = 0; i < N; i++) if (order(i) === q.n - 1) return i; return 0; })();
  const lit = (i: number) => {
    if (state === "pick" || tap === null) return false;
    const shown = state === "ok" ? target : tap;
    if (q.kind === "ban") return i === shown;
    return order(i) <= order(shown);
  };
  const pick = (i: number) => {
    if (state !== "pick") return;
    setTap(i);
    if (i === target) {
      setState("ok"); setDone((d) => d + 1);
      const s = streak + 1; setStreak(s); if (s >= 3) setLevel(2);
    } else {
      setState("ng"); setStreak(0);
      later(() => { setState("pick"); setTap(null); }, 2200);
    }
  };
  const next = () => { setQ((p) => makeNb(level, p)); setState("pick"); setTap(null); };
  const x0 = 50;
  const dx = 50;

  return (
    <div className="mn-game kz-narabu">
      <p className="kz-goal">{nbText(q)}</p>
      <svg viewBox="0 0 340 140" width="100%" style={{ maxWidth: 420 }} role="group" aria-label="ならんで いる ともだち 6にん">
        <text x={12} y={20} fontSize={16} fontWeight={800} fill={q.from === "mae" ? "#c96f00" : "#5a5f80"}>まえ</text>
        <text x={328} y={20} textAnchor="end" fontSize={16} fontWeight={800} fill={q.from === "ushiro" ? "#c96f00" : "#5a5f80"}>うしろ</text>
        <rect x={0} y={118} width={340} height={22} fill="#d9dce8" />
        {Array.from({ length: N }, (_, i) => (
          <g key={i} onClick={() => pick(i)} role="button" aria-label={`${i + 1}にんめ`} style={{ cursor: "pointer" }}>
            <rect x={x0 + i * dx - 24} y={30} width={48} height={90} fill="transparent" />
            <Kid x={x0 + i * dx} y={92} c={PEOPLE[i]} on={lit(i)} />
            {state !== "pick" && <text x={x0 + i * dx} y={136} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e2246">{order(i) + 1}</text>}
          </g>
        ))}
      </svg>
      <div className="kz-act">
        {state === "ok" ? (
          <div>
            <div className="mn-res ok"><Burst />{q.kind === "ban" ? `${nbText(q)}は ひとりだけ` : `${nbText(q)}は ${nin(q.n)} ぜんぶ`}</div>
            <NextOrGoal done={done} more={more} onMore={() => setMore(true)} onNext={next} />
          </div>
        ) : state === "ng" ? (
          <p className="kz-say ng">{q.from === "mae" ? "まえ" : "うしろ"}から かぞえて みよう</p>
        ) : (
          <p className="kz-say">{q.kind === "ban" ? `${nbText(q)}の ひとを おしてね` : `${nbText(q)}の さいごの ひとを おしてね`}</p>
        )}
        <Score n={done} />
      </div>
    </div>
  );
}

/* ---------- せいり: なかま わけ ----------
 * ばらばらの くだもの。おすと じぶんの れつに ならぶ。そろえて ならべると、どれが おおいか ぱっと わかる
 * (絵グラフ: 大きさと 間を そろえて ならべる)。
 */
const FRUITS = [
  { name: "りんご", c: "#ff5a4e" },
  { name: "みかん", c: "#ff9f1c" },
  { name: "ぶどう", c: "#8b5cf6" },
];
function Fruit({ k, x, y, r = 12 }: { k: number; x: number; y: number; r?: number }) {
  if (k === 2) {
    return (
      <g transform={`translate(${x} ${y})`}>
        {[[-5, -5], [5, -5], [0, 3], [-9, 3], [9, 3], [-4, 10], [4, 10]].map(([a, b], i) => <circle key={i} cx={a * r / 12} cy={b * r / 12 - 2} r={r * 0.36} fill={FRUITS[2].c} stroke="#1e2246" strokeWidth={1.5} />)}
      </g>
    );
  }
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill={FRUITS[k].c} stroke="#1e2246" strokeWidth={2} />
      {k === 0 ? <path d={`M0 ${-r} q4 -6 9 -5`} stroke="#16a34a" strokeWidth={3} fill="none" /> : <circle cy={-r + 2} r={2.5} fill="#16a34a" />}
    </g>
  );
}
type WkQ = { items: { k: number; x: number; y: number }[]; ask: "most" | "least" };
function makeWk(level: 1 | 2): WkQ {
  const base = rnd(3, 5);
  const counts = shuffle([base, base + 1, base + 2]);
  const kinds = counts.flatMap((n, k) => Array.from({ length: n }, () => k));
  const spots = shuffle(Array.from({ length: 24 }, (_, i) => i)).slice(0, kinds.length);
  const items = shuffle(kinds).map((k, i) => ({ k, x: 30 + (spots[i] % 8) * 40 + rnd(-5, 5), y: 24 + Math.floor(spots[i] / 8) * 36 + rnd(-4, 4) }));
  return { items, ask: level === 2 && Math.random() < 0.5 ? "least" : "most" };
}

export function Wake() {
  const later = useTimers();
  const [q, setQ] = useState<WkQ>(() => ({
    items: [0, 1, 2, 1, 0, 2, 1, 2, 0, 1, 2, 1, 0, 2, 2].map((k, i) => ({ k, x: 30 + ((i * 5) % 8) * 40, y: 24 + Math.floor(i / 5) * 36 + (i % 2) * 8 })),
    ask: "most",
  }));
  const [placed, setPlaced] = useState<number[]>([]);
  const [state, setState] = useState<"sort" | "ask" | "ok">("sort");
  const [miss, setMiss] = useState<number | null>(null);
  const [level, setLevel] = useState<1 | 2>(1);
  const [done, setDone] = useState(0);
  const [more, setMore] = useState(false);
  const counts = [0, 1, 2].map((k) => q.items.filter((it) => it.k === k).length);
  const want = q.ask === "most" ? counts.indexOf(Math.max(...counts)) : counts.indexOf(Math.min(...counts));
  const colX = (k: number) => 70 + k * 100;
  const rowY = (j: number) => 300 - j * 26;

  const put = (i: number) => {
    if (state !== "sort" || placed.includes(i)) return;
    const np = [...placed, i];
    setPlaced(np);
    if (np.length === q.items.length) later(() => setState("ask"), 400);
  };
  const answer = (k: number) => {
    if (state !== "ask") return;
    if (k === want) { setState("ok"); setDone((d) => d + 1); if (done + 1 >= 3) setLevel(2); return; }
    setMiss(k);
    later(() => setMiss(null), 800);
  };
  const next = () => { setQ(makeWk(level)); setPlaced([]); setState("sort"); };
  const slotOf = (i: number) => placed.filter((p) => q.items[p].k === q.items[i].k).indexOf(i);

  return (
    <div className="mn-game kz-wake">
      <svg viewBox="0 0 340 340" width="100%" style={{ maxWidth: 400 }} role="group" aria-label="くだもの">
        <rect x={4} y={4} width={332} height={130} rx={12} fill="#f4f5fb" />
        {[0, 1, 2].map((k) => (
          <g key={k} onClick={() => answer(k)} role={state === "ask" ? "button" : undefined} aria-label={state === "ask" ? FRUITS[k].name : undefined} style={{ cursor: state === "ask" ? "pointer" : "default" }}>
            <rect x={colX(k) - 34} y={146} width={68} height={190} rx={10} className={miss === k ? "kz-col miss" : state === "ok" && k === want ? "kz-col ok" : "kz-col"} fill={state === "ask" ? "#fff8e1" : "#fff"} stroke={state === "ask" ? "#ff9f1c" : "#c4c6d8"} strokeWidth={state === "ask" ? 3 : 1.5} />
            <line x1={colX(k) - 30} x2={colX(k) + 30} y1={316} y2={316} stroke="#9aa0bf" strokeWidth={2} />
            <g opacity={0.35}><Fruit k={k} x={colX(k)} y={300} r={10} /></g>
          </g>
        ))}
        {q.items.map((it, i) => {
          const on = placed.includes(i);
          const x = on ? colX(it.k) : it.x;
          const y = on ? rowY(slotOf(i)) : it.y;
          return (
            <g key={i} className="kz-fly" style={{ transform: `translate(${x}px, ${y}px)`, cursor: on ? "default" : "pointer" }} onClick={() => put(i)} role={on ? undefined : "button"} aria-label={on ? undefined : FRUITS[it.k].name}>
              <Fruit k={it.k} x={0} y={0} r={on ? 10 : 13} />
            </g>
          );
        })}
      </svg>
      <div className="kz-act">
        {state === "ok" ? (
          <div>
            <div className="mn-res ok"><Burst />{FRUITS[want].name}が いちばん {q.ask === "most" ? "おおい" : "すくない"}! {counts[want]}こ</div>
            <NextOrGoal done={done} more={more} onMore={() => setMore(true)} onNext={next} />
          </div>
        ) : state === "ask" ? (
          <>
            <p className="kz-say">いちばん {q.ask === "most" ? "おおい" : "すくない"} れつを おしてね</p>
            {miss !== null && <p className="kz-hint">ならんだ たかさを くらべてね</p>}
          </>
        ) : (
          <p className="kz-say">くだものを おして、なかまの れつに ならべよう</p>
        )}
        <Score n={done} />
      </div>
    </div>
  );
}

/* ---------- かさ: みず くらべ ----------
 * せの たかい ほそい びんと、ひくくて ふとい びん。おおく はいる 方を おす。
 * こたえの あとに おなじ コップに うつして、なんばい ぶんかで 見せる(高さで きめる わな: Kloos ら 2010)。
 */
const CUP = 560; // コップ 1ぱいの 水の 面積(絵の 上で)
type MzQ = { w: number[]; cups: number[] };
function makeMz(first = false): MzQ {
  if (first) return { w: [32, 74], cups: [4, 5] };
  for (;;) {
    const a = rnd(3, 6);
    const b = a + (Math.random() < 0.5 ? 1 : -1) * rnd(1, 2);
    if (b < 3 || b > 7) continue;
    // ほそい 方が すくない(わな)を 3回に 2回
    const trap = Math.random() < 0.67;
    const thin = trap ? Math.min(a, b) : Math.max(a, b);
    const fat = trap ? Math.max(a, b) : Math.min(a, b);
    const pair = shuffle([{ w: 30, c: thin }, { w: rnd(64, 80), c: fat }]);
    return { w: pair.map((p) => p.w), cups: pair.map((p) => p.c) };
  }
}

export function Mizu() {
  const later = useTimers();
  const [q, setQ] = useState<MzQ>(() => makeMz(true));
  const [state, setState] = useState<"pick" | "pour" | "ok" | "ng">("pick");
  const [wrong, setWrong] = useState<number | null>(null);
  const [done, setDone] = useState(0);
  const [more, setMore] = useState(false);
  const best = q.cups[0] > q.cups[1] ? 0 : 1;
  const poured = state !== "pick";
  const pick = (i: number) => {
    if (state !== "pick") return;
    setWrong(i === best ? null : i);
    setState("pour");
    later(() => { if (i === best) { setState("ok"); setDone((d) => d + 1); } else setState("ng"); }, 1300);
  };
  const next = () => { setQ(makeMz()); setState("pick"); setWrong(null); };
  const cx = [95, 245];
  const bottom = 170;

  return (
    <div className="mn-game kz-mizu">
      <svg viewBox="0 0 340 290" width="100%" style={{ maxWidth: 400 }} role="group" aria-label="びん 2つ">
        {q.w.map((w, i) => {
          const h = (q.cups[i] * CUP) / w;
          const left = cx[i] - w / 2;
          return (
            <g key={i} onClick={() => pick(i)} role="button" aria-label={i === 0 ? "ひだりの びん" : "みぎの びん"} style={{ cursor: "pointer" }}>
              <rect x={cx[i] - 60} y={0} width={120} height={bottom + 4} fill="transparent" />
              <rect x={left} y={bottom - h} width={w} height={h} fill="#7cc4ff" className="kz-water" style={{ transform: poured ? "scaleY(0)" : "scaleY(1)", transformOrigin: `${cx[i]}px ${bottom}px` }} />
              <path d={`M${left} ${bottom - h - 14} V${bottom} H${left + w} V${bottom - h - 14}`} fill="none" stroke="#1e2246" strokeWidth={3} />
              {/* コップ */}
              {poured && Array.from({ length: q.cups[i] }, (_, j) => (
                <g key={j} transform={`translate(${cx[i] - 60 + (j % 4) * 30} ${200 + Math.floor(j / 4) * 40})`}>
                  <path d="M2 0 L6 30 H20 L24 0 Z" fill="#7cc4ff" stroke="#1e2246" strokeWidth={2} className="kz-pop" style={{ animationDelay: `${0.3 + j * 0.12}s` }} />
                </g>
              ))}
              {poured && <text x={cx[i]} y={288} textAnchor="middle" fontSize={16} fontWeight={800} fill="#1e2246">{q.cups[i]}はい</text>}
            </g>
          );
        })}
        <line x1={0} x2={340} y1={bottom + 1.5} y2={bottom + 1.5} stroke="#9aa0bf" strokeWidth={3} />
      </svg>
      <div className="kz-act">
        {state === "ok" ? (
          <div>
            <div className="mn-res ok"><Burst />コップ {q.cups[best]}はいと {q.cups[1 - best]}はい。{q.cups[best] - q.cups[1 - best]}はい おおい!</div>
            <NextOrGoal done={done} more={more} onMore={() => setMore(true)} onNext={next} />
          </div>
        ) : state === "ng" ? (
          <div>
            <p className="kz-say ng">{wrong !== null && q.w[wrong] < q.w[1 - wrong] ? `ひくい びんの ほうが おおかったね。コップ ${q.cups[best]}はい!` : `ほそい びんの ほうが おおかったね。コップ ${q.cups[best]}はい!`}</p>
            <div className="kz-btns"><button type="button" className="mn-btn kz-gbtn" onClick={next}>もう 1かい</button></div>
          </div>
        ) : state === "pour" ? (
          <p className="kz-say">おなじ コップに うつして みよう</p>
        ) : (
          <p className="kz-say">みずが おおく はいって いる びんを おしてね</p>
        )}
        <Score n={done} />
      </div>
    </div>
  );
}

/* ---------- ひろさ: ひろさ くらべ ----------
 * ますで できた 2つの いろいた。ひろい 方を おす。ながい 方が ひろいとは かぎらない(たてと よこを たして きめる わな: Gigerenzer ら 1990)。
 * こたえの あとに ますに 番号が つく(いくつ ぶん)。
 */
type HrQ = { shapes: [number, number][][] }; // [列, 行]
function rectCells(w: number, h: number): [number, number][] {
  return Array.from({ length: w * h }, (_, i) => [i % w, Math.floor(i / w)] as [number, number]);
}
function makeHr(first = false): HrQ {
  if (first) return { shapes: [rectCells(7, 1), rectCells(3, 3)] };
  for (;;) {
    const long = rnd(5, 7);
    const longH = 1;
    const a = rectCells(long, longH);
    const s = rnd(2, 3);
    let b = rectCells(s, s);
    if (Math.random() < 0.5 && s === 2) b = rectCells(2, 3);
    if (Math.random() < 0.4) b = [...b, [0, Math.max(...b.map((c) => c[1])) + 1]];
    if (a.length === b.length) continue;
    if (Math.abs(a.length - b.length) > 3) continue;
    return { shapes: shuffle([a, b]) as [number, number][][] };
  }
}

export function Hirosa() {
  const [q, setQ] = useState<HrQ>(() => makeHr(true));
  const [state, setState] = useState<"pick" | "ok" | "ng">("pick");
  const [done, setDone] = useState(0);
  const [more, setMore] = useState(false);
  const n = q.shapes.map((s) => s.length);
  const best = n[0] > n[1] ? 0 : 1;
  const u = 26;
  const pick = (i: number) => {
    if (state !== "pick") return;
    if (i === best) { setState("ok"); setDone((d) => d + 1); } else setState("ng");
  };
  const next = () => { setQ(makeHr()); setState("pick"); };
  const showNum = state !== "pick";
  const C = ["#3a5bff", "#ff5a4e"];

  return (
    <div className="mn-game kz-hirosa">
      <svg viewBox={`0 0 340 ${30 + Math.max(...q.shapes.flat().map((c) => c[1])) * 26 + 56}`} width="100%" style={{ maxWidth: 400 }} role="group" aria-label="いろいた 2まい">
        {q.shapes.map((cells, i) => {
          const ox = i === 0 ? 12 : 200;
          const w = Math.max(...cells.map((c) => c[0])) + 1;
          const oy = i === 0 ? 30 : 30;
          const x0 = i === 0 ? ox : 340 - 12 - w * u;
          return (
            <g key={i} onClick={() => pick(i)} role="button" aria-label={i === 0 ? "あおい いろいた" : "あかい いろいた"} style={{ cursor: "pointer" }}>
              {cells.map(([c, r], j) => (
                <g key={j}>
                  <rect x={x0 + c * u} y={oy + r * u + (i === 0 ? 0 : 0)} width={u} height={u} style={{ fill: C[i] }} stroke="#fff" strokeWidth={2} />
                  {showNum && <text x={x0 + c * u + u / 2} y={oy + r * u + u / 2 + 6} textAnchor="middle" fontSize={15} fontWeight={800} fill="#fff">{j + 1}</text>}
                </g>
              ))}
              <rect x={x0 - 3} y={oy - 3} width={w * u + 6} height={(Math.max(...cells.map((c) => c[1])) + 1) * u + 6} fill="none" stroke={state === "ok" && i === best ? "#1e2246" : "none"} strokeWidth={3} rx={4} />
            </g>
          );
        })}
      </svg>
      <div className="kz-act">
        {state === "ok" ? (
          <div>
            <div className="mn-res ok"><Burst />しかく {n[best]}こと {n[1 - best]}こ。ひろい!</div>
            <NextOrGoal done={done} more={more} onMore={() => setMore(true)} onNext={next} />
          </div>
        ) : state === "ng" ? (
          <div>
            <p className="kz-say ng">しかくは {n[1 - best]}こと {n[best]}こ。ながい ほうが せまかったね</p>
            <div className="kz-btns"><button type="button" className="mn-btn kz-gbtn" onClick={next}>もう 1かい</button></div>
          </div>
        ) : (
          <p className="kz-say">ちいさい しかくが おおい ほうを おしてね</p>
        )}
        <Score n={done} />
      </div>
    </div>
  );
}

/* ---------- かたちあそび: つんで タワー ----------
 * はこ・つつ(たて)は つめる。ボールと よこの つつは ころがって おちる。はたの たかさまで つもう。
 * 形を「ころがる・つめる」で 見分ける(さわって ためす)。
 */
type Kata = "hako" | "tsutsu" | "yoko" | "ball";
const KH: Record<Kata, number> = { hako: 34, tsutsu: 40, yoko: 30, ball: 32 };
function Shape3({ k, x, y }: { k: Kata; x: number; y: number }) {
  if (k === "hako") return <g transform={`translate(${x} ${y})`}><rect x={-26} y={-34} width={52} height={34} rx={2} fill="#ff9f1c" stroke="#1e2246" strokeWidth={2} /><path d="M-26 -34 l8 -7 h52 l-8 7 M26 0 l8 -7 v-34" fill="#ffc46b" stroke="#1e2246" strokeWidth={2} /></g>;
  if (k === "tsutsu") return <g transform={`translate(${x} ${y})`}><rect x={-18} y={-40} width={36} height={40} fill="#14b8a6" stroke="#1e2246" strokeWidth={2} /><ellipse cx={0} cy={-40} rx={18} ry={5} fill="#5eead4" stroke="#1e2246" strokeWidth={2} /></g>;
  if (k === "yoko") return <g transform={`translate(${x} ${y})`}><rect x={-22} y={-30} width={44} height={30} fill="#14b8a6" stroke="#1e2246" strokeWidth={2} /><ellipse cx={22} cy={-15} rx={5} ry={15} fill="#5eead4" stroke="#1e2246" strokeWidth={2} /></g>;
  return <g transform={`translate(${x} ${y})`}><circle cx={0} cy={-16} r={16} fill="#ec4899" stroke="#1e2246" strokeWidth={2} /><circle cx={-5} cy={-21} r={4} fill="#fff" opacity={0.6} /></g>;
}
const KATA_NAME: Record<Kata, string> = { hako: "はこ", tsutsu: "たての つつ", yoko: "よこの つつ", ball: "ボール" };

export function Tower() {
  const later = useTimers();
  const [stack, setStack] = useState<Kata[]>([]);
  const [fall, setFall] = useState<Kata | null>(null);
  const [fell, setFell] = useState<Kata | null>(null);
  const [goalH, setGoalH] = useState(3);
  const [done, setDone] = useState(0);
  const [more, setMore] = useState(false);
  const [rolled, setRolled] = useState(0);
  const [tray] = useState<Kata[]>(["hako", "ball", "tsutsu", "yoko"]);
  const ok = stack.length >= goalH;
  const ground = 230;
  const tops = stack.reduce<number[]>((acc, k) => [...acc, (acc[acc.length - 1] ?? ground) - KH[k]], []);
  const top = tops[tops.length - 1] ?? ground;
  const flagY = ground - goalH * 34;

  const add = (k: Kata) => {
    if (ok || fall) return;
    if (k === "ball" || k === "yoko") {
      setFall(k);
      setRolled((r) => r + 1);
      setFell(null);
      later(() => { setFall(null); setFell(k); }, 1300);
      return;
    }
    setFell(null);
    const ns = [...stack, k];
    setStack(ns);
    if (ns.length >= goalH) setDone((d) => d + 1);
  };
  const next = () => { setStack([]); setFell(null); setGoalH((h) => (h >= 5 ? 3 : h + 1)); };

  return (
    <div className="mn-game kz-tower">
      <svg viewBox="0 0 340 240" width="100%" style={{ maxWidth: 400 }} role="img" aria-label={`タワー ${stack.length}こ`}>
        <rect x={0} y={ground} width={340} height={10} fill="#d9dce8" />
        <line x1={120} x2={220} y1={flagY} y2={flagY} stroke="#ff5a4e" strokeWidth={2} strokeDasharray="6 4" />
        <path d={`M226 ${flagY} v-28 l22 8 l-22 8`} fill="#ff5a4e" stroke="#1e2246" strokeWidth={2} />
        {stack.map((k, i) => <Shape3 key={i} k={k} x={170} y={i === 0 ? ground : tops[i - 1]} />)}
        {fall && (
          <g className="kz-roll" style={{ transformOrigin: `170px ${top}px` }}>
            <Shape3 k={fall} x={170} y={top} />
          </g>
        )}
      </svg>
      <div className="kz-act">
        {ok ? (
          <div>
            <div className="mn-res ok"><Burst />はたまで とどいた!</div>
            <NextOrGoal done={done} more={more} onMore={() => setMore(true)} onNext={next} />
          </div>
        ) : (
          <>
            <p className={`kz-say${fell ? " ng" : ""}`}>{fell ? `${KATA_NAME[fell]}は ころがって おちちゃった` : "かたちを おして、はたまで つもう"}</p>
            {rolled > 1 && !fall && <p className="kz-hint">たいらな ところが うえと したに ある かたちは つめるよ</p>}
            <div className="kz-tray">
              {tray.map((k) => (
                <button key={k} type="button" className="kz-piece-btn" onClick={() => add(k)} aria-label={KATA_NAME[k]}>
                  <svg viewBox="-32 -48 64 52" width={56} height={46} aria-hidden="true"><Shape3 k={k} x={0} y={0} /></svg>
                </button>
              ))}
            </div>
          </>
        )}
        <Score n={done} />
      </div>
    </div>
  );
}

/* ---------- ずを つかって: ならんで なんにん ----------
 * のっぴーの まえと うしろに なん人。みんなで なんにん? かくれた 人数は 数字の まくで 見せる(図に かく)。
 * よくある まちがい: のっぴーを かぞえわすれる。こたえの あと まくが あいて 1人ずつ 見える。
 */
type ZuQ = { mae: number; ushiro: number };
const zuChoices = (q: ZuQ) => shuffle([q.mae + q.ushiro + 1, q.mae + q.ushiro, q.mae + q.ushiro + 2]);
export function Narande() {
  const later = useTimers();
  const [q, setQ] = useState<ZuQ>({ mae: 3, ushiro: 2 });
  const [opts, setOpts] = useState<number[]>(() => [6, 5, 7]);
  const [state, setState] = useState<"pick" | "ok">("pick");
  const [miss, setMiss] = useState<number | null>(null);
  const [done, setDone] = useState(0);
  const [more, setMore] = useState(false);
  const [boxed, setBoxed] = useState(false);
  const [first, setFirst] = useState(true);
  const total = q.mae + q.ushiro + 1;
  // いちどめは 人を 見せてから はこで つつむ(はこ = ならんだ 人の かわり、を 目で 見せる)
  const seenRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = seenRef.current;
    if (!el) return;
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) { io.disconnect(); later(() => setBoxed(true), 2200); }
    });
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const pick = (n: number) => {
    if (state !== "pick") return;
    if (n === total) { setState("ok"); setDone((d) => d + 1); return; }
    setMiss(n);
    later(() => setMiss(null), 1600);
  };
  const next = () => {
    let nq: ZuQ;
    do nq = { mae: rnd(1, 5), ushiro: rnd(1, 4) }; while (nq.mae === q.mae && nq.ushiro === q.ushiro);
    setQ(nq); setOpts(zuChoices(nq)); setState("pick"); setFirst(false); setBoxed(true);
  };
  const open = state === "ok";
  const dx = 30;
  const W = 340;
  const x0 = (W - (total - 1) * dx) / 2;

  return (
    <div className="mn-game kz-narande" ref={seenRef}>
      <svg viewBox={`0 0 ${W} 130`} width="100%" style={{ maxWidth: 420 }} role="img" aria-label={`のっぴーの まえに ${nin(q.mae)}、うしろに ${nin(q.ushiro)}`}>
        <text x={8} y={18} fontSize={15} fontWeight={800} fill="#5a5f80">まえ</text>
        <text x={W - 8} y={18} textAnchor="end" fontSize={15} fontWeight={800} fill="#5a5f80">うしろ</text>
        <rect x={0} y={112} width={W} height={18} fill="#d9dce8" />
        {Array.from({ length: total }, (_, i) => (
          <Kid key={i} x={x0 + i * dx} y={92} c={i === q.mae ? "#16a34a" : PEOPLE[i % PEOPLE.length]} noppy={i === q.mae} />
        ))}
        {!open && boxed && (
          <g className="kz-cover">
            <rect x={x0 - 16} y={44} width={(q.mae - 1) * dx + 32} height={70} rx={10} fill="#7c86a8" stroke="#1e2246" strokeWidth={2} />
            <text x={x0 + ((q.mae - 1) * dx) / 2} y={88} textAnchor="middle" fontSize={16} fontWeight={900} fill="#fff">{nin(q.mae)}</text>
            <rect x={x0 + (q.mae + 1) * dx - 16} y={44} width={(q.ushiro - 1) * dx + 32} height={70} rx={10} fill="#7c86a8" stroke="#1e2246" strokeWidth={2} />
            <text x={x0 + (q.mae + 1) * dx + ((q.ushiro - 1) * dx) / 2} y={88} textAnchor="middle" fontSize={16} fontWeight={900} fill="#fff">{nin(q.ushiro)}</text>
          </g>
        )}
        <text x={x0 + q.mae * dx} y={40} textAnchor="middle" fontSize={13} fontWeight={800} fill="#16a34a">のっぴー</text>
        {open && Array.from({ length: total }, (_, i) => <text key={i} x={x0 + i * dx} y={126} textAnchor="middle" fontSize={13} fontWeight={800} fill="#1e2246">{i + 1}</text>)}
      </svg>
      <div className="kz-act">
        {open ? (
          <div>
            <div className="mn-res ok"><Burst />{q.mae} + 1 + {q.ushiro} = {total}。のっぴーも ひとり!</div>
            <NextOrGoal done={done} more={more} onMore={() => setMore(true)} onNext={next} />
          </div>
        ) : (
          <>
            {first && <p className="kz-hint">{boxed ? "ならんだ ひとを はこで かいたよ" : "まえに " + nin(q.mae) + "、うしろに " + nin(q.ushiro)}</p>}
            <p className="kz-say">みんなで なんにん ならんで いる?</p>
            <div className="kz-btns">
              {opts.map((n) => <button key={n} type="button" className={`kz-num${miss === n ? " miss" : ""}`} onClick={() => pick(n)}>{n}</button>)}
            </div>
            {miss !== null && <p className="kz-hint">{miss === total - 1 ? "のっぴーも かぞえたかな?" : "まえの ひとと のっぴーと うしろの ひとを あわせよう"}</p>}
          </>
        )}
        <Score n={done} />
      </div>
    </div>
  );
}
