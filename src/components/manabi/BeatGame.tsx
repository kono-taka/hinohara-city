"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CharacterAnim } from "@/components/hinopon/Character";
import Burst from "./Burst";
import { Illust } from "./Illust";

/*
 * リズムゲーム(おんがく)
 * おんぷが みぎから ながれて くる。せんに かさなった ときに たいこを たたく。
 *   ぴったり(±0.09びょう)・おしい(±0.2びょう)・とどかない で はんてい。
 * はじめに「おてほん」で きいて、「ちょうせん」で たたく。音の じかんは Web Audio の とけいで はかる。
 * 1しょうせつ = 4はく。ta=たん(1はく)、tt=たた(はんぶんずつ 2つ)、un=うん(やすみ)。
 */

export type Song = { title: string; bpm: number; bars: string[] };

let ctx: AudioContext | null = null;
function audio() {
  if (!ctx) ctx = new AudioContext();
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}
/** たいこ(低い音)と メトロノーム(高く みじかい音) */
function hit(at: number, kind: "drum" | "click" | "count") {
  const a = audio();
  const o = a.createOscillator();
  const g = a.createGain();
  const f = kind === "drum" ? 150 : kind === "count" ? 1320 : 990;
  const vol = kind === "drum" ? 0.55 : kind === "count" ? 0.22 : 0.08;
  const len = kind === "drum" ? 0.22 : 0.05;
  o.type = kind === "drum" ? "sine" : "square";
  o.frequency.setValueAtTime(f, at);
  if (kind === "drum") o.frequency.exponentialRampToValueAtTime(60, at + len);
  g.gain.setValueAtTime(vol, at);
  g.gain.exponentialRampToValueAtTime(0.001, at + len);
  o.connect(g).connect(a.destination);
  o.start(at);
  o.stop(at + len + 0.02);
}

/** おんぷの じかん(はく) */
function notesOf(bars: string[]) {
  const out: { b: number; half: boolean }[] = [];
  bars.forEach((bar, bi) => {
    bar.split(" ").forEach((tok, i) => {
      const b = bi * 4 + i;
      if (tok === "ta") out.push({ b, half: false });
      if (tok === "tt") out.push({ b, half: true }, { b: b + 0.5, half: true });
    });
  });
  return out;
}

type Judge = "great" | "good" | "miss";
type Mode = "idle" | "demo" | "play" | "done";
const COUNT_IN = 4; // はじめの 4はく(「1、2、3、4」)
const GREAT = 0.09;
const GOOD = 0.2;
const PX = 150; // 1はくの はば(がめん)
const HITX = 70; // たたく せんの いち

export default function BeatGame({ songs }: { songs: Song[] }) {
  const [si, setSi] = useState(0);
  const song = songs[si % songs.length];
  const spb = 60 / song.bpm;
  const notes = notesOf(song.bars);
  const totalBeats = song.bars.length * 4;

  const [mode, setMode] = useState<Mode>("idle");
  const [now, setNow] = useState(-COUNT_IN); // いまの はく
  const [judges, setJudges] = useState<(Judge | null)[]>(() => notes.map(() => null));
  const [flash, setFlash] = useState<{ j: Judge; n: number } | null>(null);
  const start = useRef(0); // 1はくめの AudioContext の じかん
  const raf = useRef(0);
  const modeRef = useRef<Mode>("idle");
  const judgeRef = useRef<(Judge | null)[]>([]);

  const stop = useCallback(() => cancelAnimationFrame(raf.current), []);
  useEffect(() => stop, [stop]);

  const run = (m: "demo" | "play") => {
    stop();
    const a = audio();
    const t0 = a.currentTime + 0.25 + COUNT_IN * spb;
    start.current = t0;
    for (let i = -COUNT_IN; i < totalBeats; i++) hit(t0 + i * spb, i < 0 ? "count" : "click");
    if (m === "demo") notes.forEach((n) => hit(t0 + n.b * spb, "drum"));
    modeRef.current = m;
    judgeRef.current = notes.map(() => null);
    setJudges(judgeRef.current);
    setFlash(null);
    setMode(m);
    const tick = () => {
      const beat = (audio().currentTime - start.current) / spb;
      setNow(beat);
      if (modeRef.current === "play") {
        // とおりすぎた おんぷは「とどかない」
        let changed = false;
        const js = judgeRef.current.map((j, i) => {
          if (j === null && (beat - notes[i].b) * spb > GOOD) {
            changed = true;
            return "miss" as Judge;
          }
          return j;
        });
        if (changed) {
          judgeRef.current = js;
          setJudges(js);
        }
      }
      if (beat > totalBeats + 0.5) {
        modeRef.current = m === "play" ? "done" : "idle";
        setMode(modeRef.current);
        return;
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  };

  const tap = () => {
    const a = audio();
    hit(a.currentTime, "drum");
    if (modeRef.current !== "play") return;
    const beat = (a.currentTime - start.current) / spb;
    let best = -1;
    let bestD = Infinity;
    notes.forEach((n, i) => {
      if (judgeRef.current[i] !== null) return;
      const d = Math.abs(beat - n.b) * spb;
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    });
    if (best < 0 || bestD > GOOD) return;
    const j: Judge = bestD <= GREAT ? "great" : "good";
    judgeRef.current = judgeRef.current.map((x, i) => (i === best ? j : x));
    setJudges(judgeRef.current);
    setFlash((f) => ({ j, n: (f?.n ?? 0) + 1 }));
  };

  // スペースキーでも たたける
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== "Space" || modeRef.current !== "play") return;
      e.preventDefault();
      tap();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const great = judges.filter((j) => j === "great").length;
  const good = judges.filter((j) => j === "good").length;
  const score = Math.round(((great * 2 + good) / (notes.length * 2)) * 100);
  const stars = score >= 85 ? 3 : score >= 60 ? 2 : score >= 30 ? 1 : 0;
  const count = mode !== "idle" && mode !== "done" && now < 0 ? Math.ceil(-now) : 0;
  const countRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (count <= 0 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    countRef.current?.animate([{ transform: "scale(0.6)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }], { duration: 260, easing: "cubic-bezier(0.34, 1.56, 0.64, 1)" });
  }, [count]);
  const W = 640;
  const view = (b: number) => HITX + (b - now) * PX;

  return (
    <div className="mn-game bg">
      <div className="bg-head">
        <div>
          <b>{song.title}</b>
          {/* 1年生に BPM の 数は わからないので、ことばで */}
          <span>はやさ: {song.bpm < 90 ? "ゆっくり" : song.bpm < 116 ? "ふつう" : "はやい"}</span>
        </div>
        {songs.length > 1 && (
          <div className="bg-songs" role="group" aria-label="きょくを えらぶ">
            {songs.map((s, i) => (
              <button key={s.title} type="button" className={i === si % songs.length ? "on" : ""} disabled={mode === "demo" || mode === "play"} onClick={() => { setSi(i); setMode("idle"); setNow(-COUNT_IN); setJudges(notesOf(songs[i].bars).map(() => null)); }}>
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="bg-lane" aria-hidden="true">
        <svg viewBox={`0 0 ${W} 120`} width="100%" preserveAspectRatio="xMinYMid slice">
          {/* はくの せん */}
          {Array.from({ length: totalBeats + COUNT_IN + 1 }, (_, i) => i - COUNT_IN).map((b) => {
            const x = view(b);
            if (x < -10 || x > W + 10) return null;
            return <line key={b} x1={x} x2={x} y1={b % 4 === 0 ? 18 : 34} y2={b % 4 === 0 ? 102 : 86} className={b % 4 === 0 ? "bar" : "beat"} />;
          })}
          <line x1={HITX} x2={HITX} y1={8} y2={112} className="hitline" />
          <circle cx={HITX} cy={60} r={30} className="hitring" />
          {notes.map((n, i) => {
            const x = view(n.b);
            if (x < -40 || x > W + 40) return null;
            const j = judges[i];
            return (
              <g key={i} className={`note ${n.half ? "half" : ""} ${j ?? ""}`} transform={`translate(${x},60)`}>
                <circle r={n.half ? 17 : 22} />
              </g>
            );
          })}
        </svg>
        {/* 「4・3・2・1」は 出しっぱなしの 1つの 箱で 中身だけ かえる。箱を 消す 作りだと iPhone の Safari で さいごの「1」の 絵が のこった(12/14 たか「1が消えない」) */}
        <div ref={countRef} className={`bg-count${count > 0 ? "" : " off"}`}>{count > 0 ? count : ""}</div>
        {flash && mode === "play" && (
          <div className={`bg-flash ${flash.j}`} key={flash.n}>
            {flash.j === "great" ? "ぴったり!" : "おしい!"}
          </div>
        )}
      </div>

      <div className="bg-ctrl">
        <button type="button" className="mn-btn ghost" onClick={() => run("demo")} disabled={mode === "demo" || mode === "play"}>
          おてほんを きく
        </button>
        <button type="button" className="mn-btn" onClick={() => run("play")} disabled={mode === "demo" || mode === "play"}>
          {mode === "done" ? "もういちど" : "ちょうせん"}
        </button>
        <button type="button" className={`bg-drum ${mode === "play" ? "live" : ""}`} onPointerDown={(e) => { e.preventDefault(); tap(); }} aria-label="たいこを たたく">
          <Illust name="drum" size={84} />
          <small>たたく</small>
        </button>
      </div>
      <p className="mn-cap">
        {mode === "play" ? "まるが せんに かさなったら たたこう。キーボードの スペースでも たたけるよ。" : "「1、2、3、4」の あとに おんぷが ながれて くるよ。まずは おてほんを きいて みよう。"}
      </p>

      {mode === "done" && (
        <div className="bg-result" aria-live="polite">
          <div className="bg-stars" aria-label={`ほし ${stars}こ`}>
            {[0, 1, 2].map((i) => (
              <svg key={i} viewBox="0 0 24 24" width="36" height="36" className={i < stars ? "on" : ""}>
                <path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5-4.9-4.5 6.6-.8z" />
              </svg>
            ))}
          </div>
          <p>
            ぴったり {great}・おしい {good}・とどかない {notes.length - great - good}
          </p>
          {stars === 3 && <div className="mn-res ok"><Burst /><CharacterAnim id="hinopon" anim="joy" size={56} label="" />すごい! リズム マスター!</div>}
          {stars > 0 && stars < 3 && <p className="mn-cap">あと すこし! おてほんを もういちど きくと コツが わかるよ。</p>}
          {stars === 0 && <p className="mn-cap">はじめは「おてほん」に あわせて、くちで「たん たん」と いって みよう。</p>}
          {songs.length > 1 && (
            <button type="button" className="mn-btn" onClick={() => { const n = si + 1; setSi(n); setMode("idle"); setNow(-COUNT_IN); setJudges(notesOf(songs[n % songs.length].bars).map(() => null)); }}>
              つぎの きょく
            </button>
          )}
        </div>
      )}
    </div>
  );
}
