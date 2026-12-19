"use client";

import { bun } from "./bun";
import { useRef, useState } from "react";
import { Illust, type IllustName } from "./Illust";
import Burst from "./Burst";
import { Goal, Score } from "./KazuParts";

/*
 * こくご・せいかつ・おんがく・ずこう・たいいく の ミニゲーム。
 * 乱数は使わず、決めておいた ならびで出す(サーバーと画面の表示をそろえるため)。
 * 音は端末の中で つくる(Web Audio)。記録はどこにも送らない。
 */

/* ---------- 音 ---------- */
let ctx: AudioContext | null = null;
function audio() {
  if (!ctx) ctx = new AudioContext();
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}
function tone(freq: number, at = 0, dur = 0.35, type: OscillatorType = "triangle", vol = 0.22) {
  const a = audio();
  const t = a.currentTime + at;
  const o = a.createOscillator();
  const g = a.createGain();
  o.type = type;
  o.frequency.value = freq;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(g).connect(a.destination);
  o.start(t);
  o.stop(t + dur + 0.05);
}
const drum = (at = 0) => {
  tone(180, at, 0.18, "sine", 0.5);
  tone(90, at, 0.22, "sine", 0.4);
};

/** 決まった ならびかえ(こたえの ならびと おなじに ならないように ずらす) */
function scramble<T>(xs: T[], seed: number): T[] {
  const n = xs.length;
  if (n < 2) return xs;
  const step = [2, 3, 5, 7].find((k) => n % k !== 0 && k < n + 2) ?? 1;
  const out = Array.from({ length: n }, (_, i) => xs[(i * step + seed + 1) % n]);
  return out.every((x, i) => x === xs[i]) ? [...xs].reverse() : out;
}

/* ---------- じゅんばんに ならべる ---------- */
export function Order({ rounds }: { rounds: { prompt: string; items: string[]; icon?: IllustName; extra?: string[] }[] }) {
  // 1まわり(rounds の 数)で ゴール。「あと Nかいで ゴール」→「ゴール! つぎへで すすもう」(算数1年の ゲームと そろえる。たか 12/19「いつ おわりか わからない」)
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<number[]>([]);
  const [miss, setMiss] = useState(0);
  const [cleared, setCleared] = useState(0);
  const r = rounds[round % rounds.length];
  // extra は i を items の うしろに つづける(ならべる こたえには 入らない)
  const tiles = scramble([...r.items, ...(r.extra ?? [])].map((t, i) => ({ t, i })), round);
  const done = picked.length === r.items.length;
  const goal = cleared >= rounds.length;
  const pick = (idx: number) => {
    if (done || picked.includes(idx)) return;
    // おなじ もじが 2つ あっても よいように、もじで くらべる
    if (idx < r.items.length && r.items[idx] === r.items[picked.length]) {
      const next = [...picked, idx];
      setPicked(next);
      if (next.length === r.items.length) setCleared((c) => c + 1);
    } else setMiss((m) => m + 1);
  };
  const nextRound = () => { setRound(round + 1); setPicked([]); setMiss(0); };
  return (
    <div className="mn-game">
      <Score n={Math.min(cleared, rounds.length)} of={rounds.length} />
      {goal && done ? (
        <>
          <div className="mn-res ok"><Burst />できた!「{r.items.join(r.items.every((x) => x.length === 1) ? "" : " ")}」</div>
          <Goal onMore={() => { setCleared(0); nextRound(); }} />
        </>
      ) : (
        <>
          <div className="mn-order-head">
            {r.icon && <span className="mx-pop-in" key={round}><Illust name={r.icon} size={72} /></span>}
            <p>{bun(r.prompt)}</p>
          </div>
          <div className="mn-slots" aria-label="ならべた もの">
            {r.items.map((_, i) => (
              <span key={i} className={`mn-slot ${picked[i] !== undefined ? "on" : ""}`}>{picked[i] !== undefined ? r.items[picked[i]] : ""}</span>
            ))}
          </div>
          <div className="mn-tiles" key={`${round}-${miss}`} data-miss={miss > 0 ? "1" : undefined}>
            {tiles.map(({ t, i }) => (
              <button key={i} type="button" className={`mn-tile ${picked.includes(i) ? "used" : ""}`} onClick={() => pick(i)} disabled={picked.includes(i)}>
                {t}
              </button>
            ))}
          </div>
          {done ? (
            <div>
              <div className="mn-res ok"><Burst />できた!</div>
              <button type="button" className="mn-btn" onClick={nextRound}>つぎの もんだい</button>
            </div>
          ) : (
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
              {miss > 0 && <span className="mn-hint" style={{ margin: 0 }}>じゅんばんを もういちど かんがえて みよう</span>}
              {picked.length > 0 && <button type="button" className="mn-choice" onClick={() => setPicked([])}>やりなおす</button>}
            </div>
          )}
        </>
      )}
    </div>
  );
}

/* ---------- なかまわけ ---------- */
export function Sort({ prompt, groups, items }: { prompt: string; groups: string[]; items: { label: string; icon?: IllustName; g: number }[] }) {
  const [at, setAt] = useState(0);
  const [miss, setMiss] = useState(0);
  const cur = items[at];
  const placed = items.slice(0, at);
  const choose = (g: number) => {
    if (!cur) return;
    if (g === cur.g) { setAt(at + 1); setMiss(0); }
    else setMiss((m) => m + 1);
  };
  return (
    <div className="mn-game">
      <Score n={at} of={items.length} />
      <p>{bun(prompt)}</p>
      {cur ? (
        <div className="mn-sort-card" key={`${at}-${miss}`} data-miss={miss > 0 ? "1" : undefined}>
          {cur.icon && <Illust name={cur.icon} size={64} />}
          <b>{cur.label}</b>
        </div>
      ) : (
        <Goal onMore={() => { setAt(0); setMiss(0); }} />
      )}
      <div className="mn-bins" style={{ ["--n" as string]: groups.length }}>
        {groups.map((g, gi) => (
          <div key={g} className="mn-bin">
            <button type="button" className="mn-bin-btn" onClick={() => choose(gi)} disabled={!cur}>{g}</button>
            <ul>
              {placed.filter((x) => x.g === gi).map((x) => (
                <li key={x.label} className="mx-pop-in">{x.icon && <Illust name={x.icon} size={22} />}{x.label}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {miss > 0 && cur && <p className="mn-hint">ほかの なかまかも? もういちど かんがえて みよう。</p>}
    </div>
  );
}

/* ---------- リズム ---------- */
/** ta=4ぶおんぷ(1はく) / tt=8ぶおんぷ2つ / un=やすみ */
const BEAT = 0.6; // 1はく 0.6びょう(はやさ 100)
function onsets(p: string) {
  const out: number[] = [];
  p.split(" ").forEach((tok, i) => {
    if (tok === "ta") out.push(i * BEAT);
    if (tok === "tt") out.push(i * BEAT, i * BEAT + BEAT / 2);
  });
  return out;
}
function NoteIcon({ tok }: { tok: string }) {
  const ink = "#1e2246";
  if (tok === "un")
    return (
      <svg viewBox="0 0 40 60" width={30} height={46} aria-label="うん(やすみ)">
        <path d="M16 12l8 10-7 8 8 10c-6-3-10 0-6 6-8-4-7-12 0-11l-8-9 7-7z" fill={ink} />
      </svg>
    );
  if (tok === "tt")
    return (
      <svg viewBox="0 0 60 60" width={46} height={46} aria-label="たた">
        <ellipse cx={14} cy={46} rx={8} ry={6} fill={ink} transform="rotate(-20 14 46)" />
        <ellipse cx={44} cy={46} rx={8} ry={6} fill={ink} transform="rotate(-20 44 46)" />
        <path d="M21 44V8M51 44V8" stroke={ink} strokeWidth={3} />
        <path d="M21 8h30" stroke={ink} strokeWidth={6} />
      </svg>
    );
  return (
    <svg viewBox="0 0 40 60" width={30} height={46} aria-label="たん">
      <ellipse cx={16} cy={46} rx={8} ry={6} fill={ink} transform="rotate(-20 16 46)" />
      <path d="M23 44V6" stroke={ink} strokeWidth={3} />
    </svg>
  );
}
export function Rhythm({ patterns }: { patterns: string[] }) {
  const [pi, setPi] = useState(0);
  const [taps, setTaps] = useState<number[]>([]);
  const [result, setResult] = useState<"ok" | "ng" | null>(null);
  const [beat, setBeat] = useState(-1);
  const [hit, setHit] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const p = patterns[pi % patterns.length];
  const want = onsets(p);
  const toks = p.split(" ");

  const listen = () => {
    setResult(null);
    setTaps([]);
    toks.forEach((_, i) => setTimeout(() => setBeat(i), i * BEAT * 1000));
    setTimeout(() => setBeat(-1), toks.length * BEAT * 1000);
    want.forEach((t) => drum(t));
  };
  const judge = (ts: number[]) => {
    if (ts.length !== want.length) return setResult("ng");
    const ok = ts.every((t, i) => Math.abs((t - ts[0]) / 1000 - (want[i] - want[0])) < 0.16 + i * 0.03);
    setResult(ok ? "ok" : "ng");
  };
  const tap = () => {
    drum();
    setHit((h) => h + 1);
    const now = performance.now();
    const ts = result ? [now] : [...taps, now];
    if (result) setResult(null);
    setTaps(ts);
    if (timer.current) clearTimeout(timer.current);
    if (ts.length >= want.length) judge(ts);
    else timer.current = setTimeout(() => judge(ts), 1600);
  };
  return (
    <div className="mn-game">
      <p>「きく」で リズムを きいてから、おなじ ように たいこを たたこう。</p>
      <div className="mn-rhythm">
        {toks.map((t, i) => (
          <span key={i} className={`mn-beat ${beat === i ? "now" : ""}`}><NoteIcon tok={t} /><small>{t === "ta" ? "たん" : t === "tt" ? "たた" : "うん"}</small></span>
        ))}
      </div>
      <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap", marginTop: 16 }}>
        <button type="button" className="mn-btn" onClick={listen}>きく</button>
        <button type="button" className="mn-drum" onPointerDown={tap} key={hit} aria-label="たいこ">
          <Illust name="drum" size={88} />
        </button>
      </div>
      {result === "ok" && (
        <div>
          <div className="mn-res ok"><Burst />ぴったり!</div>
          <button type="button" className="mn-btn" onClick={() => { setPi(pi + 1); setResult(null); setTaps([]); }}>つぎの リズム</button>
        </div>
      )}
      {result === "ng" && <div className="mn-res ng">もういちど きいて みよう(たたいた かず {taps.length} / {want.length})</div>}
    </div>
  );
}

/* ---------- けんばん ---------- */
const KEYS: [string, number][] = [["ド", 261.63], ["レ", 293.66], ["ミ", 329.63], ["ファ", 349.23], ["ソ", 392.0], ["ラ", 440.0], ["シ", 493.88], ["ド2", 523.25]];
export function Keys({ tunes }: { tunes: { title: string; notes: string }[] }) {
  const [ti, setTi] = useState(0);
  const [pos, setPos] = useState(0);
  const [lit, setLit] = useState<string | null>(null);
  const tune = tunes[ti % tunes.length];
  const seq = tune.notes.split(" ");
  const done = pos >= seq.length;
  const press = (k: string, f: number) => {
    tone(f, 0, 0.5);
    setLit(k);
    setTimeout(() => setLit((x) => (x === k ? null : x)), 180);
    if (!done && seq[pos] === k) setPos(pos + 1);
  };
  const demo = () => seq.forEach((n, i) => { const f = KEYS.find(([k]) => k === n)?.[1]; if (f) tone(f, i * 0.42, 0.4); });
  return (
    <div className="mn-game">
      <p>「{tune.title}」の はじめを ひいて みよう。ひかって いる けんばんを おしてね。</p>
      <div className="mn-seq">
        {seq.map((n, i) => <span key={i} className={i < pos ? "done" : i === pos ? "now" : ""}>{n.replace("2", "")}</span>)}
      </div>
      <div className="mn-keys">
        {KEYS.map(([k, f]) => (
          <button key={k} type="button" className={`mn-key-w ${lit === k ? "lit" : ""} ${!done && seq[pos] === k ? "next" : ""}`} onPointerDown={() => press(k, f)}>
            {k.replace("2", "")}
          </button>
        ))}
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 }}>
        <button type="button" className="mn-choice" onClick={demo}>おてほんを きく</button>
        {done && <button type="button" className="mn-btn" onClick={() => { setTi(ti + 1); setPos(0); }}>つぎの きょく</button>}
      </div>
      {done && <div className="mn-res ok"><Burst />さいごまで ひけたね!</div>}
    </div>
  );
}

/* ---------- いろを まぜる ---------- */
const PAINT = { あか: "#ef4444", きいろ: "#facc15", あお: "#2563eb", しろ: "#ffffff" } as const;
type Paint = keyof typeof PAINT;
const MIX: Record<string, [string, string]> = {
  "あか+きいろ": ["だいだい", "#fb8c1e"],
  "あお+きいろ": ["みどり", "#22a04b"],
  "あお+あか": ["むらさき", "#7c3aed"],
  "あか+しろ": ["ピンク", "#f9a8c4"],
  "あお+しろ": ["みずいろ", "#93c5fd"],
  "きいろ+しろ": ["クリームいろ", "#fdeaa0"],
};
const GOALS = ["みどり", "だいだい", "むらさき", "ピンク", "みずいろ"];
export function Mix() {
  const [a, setA] = useState<Paint | null>(null);
  const [b, setB] = useState<Paint | null>(null);
  const [goal, setGoal] = useState(0);
  const key = a && b ? [a, b].sort().join("+") : "";
  const res: [string, string] | null = a && b ? (a === b ? [a, PAINT[a]] : MIX[key] ?? MIX[[b, a].join("+")] ?? null) : null;
  const target = GOALS[goal % GOALS.length];
  const hit = res?.[0] === target;
  const add = (p: Paint) => { if (!a || (a && b)) { setA(p); setB(null); } else setB(p); };
  return (
    <div className="mn-game">
      <p>2つの いろを えらんで まぜよう。おだい: <b style={{ color: "var(--mx-subj-deep)" }}>{target}</b> を つくれるかな?</p>
      <div className="mn-paints">
        {(Object.keys(PAINT) as Paint[]).map((p) => (
          <button key={p} type="button" className="mn-paint" style={{ ["--c" as string]: PAINT[p] }} onClick={() => add(p)}>
            <span />{p}
          </button>
        ))}
      </div>
      <div className="mn-mix">
        <span className="drop" style={{ background: a ? PAINT[a] : undefined }} />
        <b>+</b>
        <span className="drop" style={{ background: b ? PAINT[b] : undefined }} />
        <b>=</b>
        <span className="drop big" key={key} style={{ background: res?.[1] }} />
        <span className="name">{res ? res[0] : a && b ? "?" : ""}</span>
      </div>
      {hit && (
        <div>
          <div className="mn-res ok"><Burst />{target}が できた!</div>
          <button type="button" className="mn-btn" onClick={() => { setGoal(goal + 1); setA(null); setB(null); }}>つぎの おだい</button>
        </div>
      )}
      {res && !hit && <p className="mn-hint">{res[0]}に なったね。ほかの くみあわせも ためして みよう。</p>}
    </div>
  );
}

/* ---------- もようを つくる ---------- */
const PAL = ["#ff5a4e", "#ffd23f", "#3a5bff", "#14b8a6", "#1e2246", "#ffffff"];
export function Pattern() {
  const N = 8;
  const [cells, setCells] = useState<number[]>(() => Array(N * N).fill(5));
  const [pen, setPen] = useState(0);
  const [mirror, setMirror] = useState(true);
  const paint = (i: number) => {
    const r = Math.floor(i / N), c = i % N;
    setCells((cs) => cs.map((v, k) => (k === i || (mirror && k === r * N + (N - 1 - c)) ? pen : v)));
  };
  return (
    <div className="mn-game">
      <p>いろを えらんで ますを おそう。「かがみ」を つけると、はんたいがわにも おなじ いろが ぬられるよ。</p>
      <div className="mn-pal">
        {PAL.map((c, i) => (
          <button key={c} type="button" className={`mn-pen ${pen === i ? "on" : ""}`} style={{ background: c }} onClick={() => setPen(i)} aria-label={`いろ ${i + 1}`} />
        ))}
        <label className="mn-toggle"><input type="checkbox" checked={mirror} onChange={(e) => setMirror(e.target.checked)} /> かがみ</label>
        <button type="button" className="mn-choice" onClick={() => setCells(Array(N * N).fill(5))}>ぜんぶ けす</button>
      </div>
      <div className="mn-canvas" style={{ ["--n" as string]: N }}>
        {cells.map((v, i) => (
          <button key={i} type="button" className="mn-cell" style={{ background: PAL[v] }} onClick={() => paint(i)} aria-label={`ます ${i + 1}`} />
        ))}
      </div>
      <p className="mn-cap" style={{ marginTop: 12 }}>こたえは ないよ。できた もようを おうちの ひとに みせて、くふうした ところを はなそう。</p>
    </div>
  );
}

/* ---------- うごきカード ---------- */
/** うごきカードの 絵の うごき(カードの ことばから えらぶ。カウント中は はやく うごく) */
function moveAnim(card: { icon: IllustName; text: string }): string {
  const t = card.text;
  if (/まわす|まわる/.test(t)) return "mv-spin";
  if (/のびる|のばす/.test(t)) return "mv-stretch";
  if (/まるめる|ちぢ/.test(t)) return "mv-curl";
  if (/ぴょん|はねる|とぶ|ジャンプ/.test(t)) return "mv-hop";
  if (/あしぶみ|あるく|はしる/.test(t)) return "mv-step";
  if (/およぐ/.test(t)) return "mv-swim";
  if (/ゆれる|かぜ/.test(t)) return "mv-sway";
  if (card.icon === "bear") return "mv-waddle";
  return "mv-bob";
}

export function Moves({ cards }: { cards: { icon: IllustName; text: string; sec: number }[] }) {
  const [ci, setCi] = useState(0);
  const [left, setLeft] = useState<number | null>(null);
  const t = useRef<ReturnType<typeof setInterval> | null>(null);
  const card = cards[ci % cards.length];
  const start = () => {
    if (t.current) clearInterval(t.current);
    setLeft(card.sec);
    t.current = setInterval(() => {
      setLeft((v) => {
        if (v === null) return null;
        if (v <= 1) { if (t.current) clearInterval(t.current); tone(660, 0, 0.25); tone(880, 0.15, 0.35); return 0; }
        return v - 1;
      });
    }, 1000);
  };
  const done = left === 0;
  return (
    <div className="mn-game">
      <p>カードの うごきを やって みよう。まわりに ぶつかる ものが ないか たしかめてから はじめてね。</p>
      <div className="mn-move" key={ci}>
        <span className={`mn-move-pic ${left !== null && left > 0 ? "go" : "idle"}`} style={{ ["--mv" as string]: moveAnim(card) }} aria-hidden="true">
          <span><Illust name={card.icon} size={84} /></span>
        </span>
        <b>{bun(card.text)}</b>
        <span className="mn-ring" style={{ ["--p" as string]: left === null ? 0 : 1 - left / card.sec }}>
          <span>{left === null ? card.sec : left}</span><small>びょう</small>
        </span>
      </div>
      {done ? (
        <div>
          <div className="mn-res ok"><Burst />できたね!</div>
          <button type="button" className="mn-btn" onClick={() => { setCi(ci + 1); setLeft(null); }}>つぎの カード</button>
        </div>
      ) : (
        <button type="button" className="mn-btn" onClick={start} disabled={left !== null}>{left === null ? "スタート" : "がんばって!"}</button>
      )}
      <p className="mn-game-score">{(ci % cards.length) + 1} / {cards.length}まいめ</p>
    </div>
  );
}
