"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import TalkIcon from "./TalkIcon";
import type { CharacterId, Face } from "@/lib/hinopon/art";
import { bun } from "./bun";

/*
 * ものの 燃え方(6年 理科)を、図で ためす。1つの 図で 新しい ことは 1つ(編纂方針 0)。
 * kuuki  = びんの 下と 上の すき間を かえて、ろうそくが 燃え続けるか 見る(空気の 入れかわり)
 * kitai  = ちっ素・酸素・二酸化炭素の びんに ろうそくを 入れる(燃やす はたらきが あるのは 酸素)
 * sekkai = 燃やす 前と 後の 空気に 石灰水を 入れて ふる(二酸化炭素が できた)
 * kenchi = 気体検知管で 燃やす 前と 後の 酸素・二酸化炭素を よむ(酸素は へるが なくならない)
 * 火は 画面の 中だけ。うごきは ボタンを おした ときだけ(自分の ペース)。動きを へらす 設定では すぐ 結果。
 */

const INK = "#1e2246";
const GLASS = "#eaf3fb";
const GLASS_S = "#7d93ab";
const CLAY = "#c98a5a";
const AIR = "#3a8bff";
const OUT = "#9a9aa8";

function Line({ who, face = "normal", children }: { who: CharacterId; face?: Face; children: string }) {
  return (
    <p className="pl-say" aria-live="polite">
      <TalkIcon key={`${who}${face}${children.length}`} id={who} face={face} size={40} />
      <span>{bun(children)}</span>
    </p>
  );
}

/** ろうそく(cx の 上に 立つ。y は ろうそくの 下の はし) */
function Candle({ cx, y, h = 54, flame }: { cx: number; y: number; h?: number; flame: "on" | "big" | "out" | "fade-fast" | "fade-slow" }) {
  const top = y - h;
  const out = flame === "out" || flame === "fade-fast" || flame === "fade-slow";
  const dur = flame === "fade-fast" ? 2600 : flame === "fade-slow" ? 4600 : 400;
  const scale = flame === "big" ? 1.7 : out ? 0 : 1;
  return (
    <g>
      <rect x={cx - 9} y={top} width={18} height={h} rx={3} fill="#fffdf6" stroke={INK} strokeWidth={2} />
      <line x1={cx} y1={top} x2={cx} y2={top - 7} stroke={INK} strokeWidth={2} strokeLinecap="round" />
      <g
        className="pl-ns-flame"
        style={{ transformOrigin: `${cx}px ${top - 5}px`, transform: `scale(${scale})`, transition: `transform ${dur}ms ${out ? "ease-in" : "cubic-bezier(.3,1.6,.5,1)"}` }}
      >
        <g className="pl-ns-flicker" style={{ transformOrigin: `${cx}px ${top - 5}px` }}>
          <path d={`M${cx} ${top - 34}C${cx + 12} ${top - 18} ${cx + 10} ${top - 4} ${cx} ${top - 4}C${cx - 10} ${top - 4} ${cx - 12} ${top - 18} ${cx} ${top - 34}Z`} fill="#ffb020" />
          <path d={`M${cx} ${top - 22}C${cx + 6} ${top - 13} ${cx + 5} ${top - 6} ${cx} ${top - 6}C${cx - 5} ${top - 6} ${cx - 6} ${top - 13} ${cx} ${top - 22}Z`} fill="#fff3b0" />
        </g>
      </g>
      {out && (
        <path className="pl-ns-smoke" style={{ animationDelay: `${dur}ms` }} d={`M${cx} ${top - 8}c-6 -8 6 -14 0 -22c-6 -8 6 -14 0 -22`} fill="none" stroke={OUT} strokeWidth={2.5} strokeLinecap="round" />
      )}
    </g>
  );
}

/**
 * ボタンを おしてからの すすみぐあい。0=まだ 1=さいしょの 形 2=うごく 3=結果
 * さいしょの 形を 少し 見せてから うごかし、ms たったら 結果を 出す(動きを へらす 設定では すぐ 結果)。
 */
function usePhase() {
  const [phase, setPhase] = useState(0);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);
  const start = useCallback((ms: number) => {
    timers.current.forEach((t) => window.clearTimeout(t));
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return setPhase(3);
    setPhase(1);
    timers.current = [window.setTimeout(() => setPhase(2), 700), window.setTimeout(() => setPhase(3), ms)];
  }, []);
  return [phase, start] as const;
}

/* ---------- 空気の 入れかわり ---------- */
type Kuuki = "futa" | "ue" | "shitaue";
const KUUKI: Record<Kuuki, { label: string; plain: string; fade: "fade-fast" | "fade-slow" | null; ms: number }> = {
  futa: { label: "ふたをする", plain: "ふたを した", fade: "fade-fast", ms: 3400 },
  ue: { label: "上{うえ}だけあける", plain: "上だけ あけた", fade: "fade-slow", ms: 5400 },
  shitaue: { label: "下{した}と上{うえ}をあける", plain: "下と 上を あけた", fade: null, ms: 3000 },
};

function KuukiPlay() {
  const [pick, setPick] = useState<Kuuki | null>(null);
  const [run, setRun] = useState(0);
  const runKey = pick ? `${pick}${run}` : null;
  const [phase, start] = usePhase();
  const going = phase >= 2;
  const done = phase === 3;
  const [tried, setTried] = useState<Set<Kuuki>>(new Set());
  const choose = (key: Kuuki) => { setPick(key); setRun((r) => r + 1); setTried((s) => new Set(s).add(key)); start(KUUKI[key].ms); };
  const k = pick ?? "shitaue";
  const lid = pick === "futa";
  const gap = pick === "shitaue";
  const flame = !pick || !going || !KUUKI[k].fade ? "on" : KUUKI[k].fade!;
  const bottom = gap ? 186 : 198;
  const jar = `M58 ${bottom}V92Q58 66 96 60V40H144V60Q182 66 182 92V${bottom}`;
  return (
    <div className="pl">
      <div className="pl-ctrl" role="group" aria-label="びんの すき間を えらぶ">
        {(Object.keys(KUUKI) as Kuuki[]).map((key) => (
          <button key={key} type="button" className={`pl-btn wide pl-ts-pick${pick === key ? " on" : ""}`} aria-pressed={pick === key} onClick={() => choose(key)}>
            {bun(KUUKI[key].label)}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 240 236" width="100%" style={{ maxWidth: 320 }} role="img" aria-label={pick ? `びんの ${KUUKI[k].plain} ときの ろうそく` : "ねんどの 上の ろうそくと、そこの ない びん"}>
        {/* つくえと ねんど */}
        <line x1={6} y1={212} x2={234} y2={212} stroke={INK} strokeWidth={2} />
        <rect x={44} y={198} width={152} height={14} rx={4} fill={CLAY} stroke={INK} strokeWidth={2} />
        {gap && (
          <g>
            <rect x={52} y={186} width={12} height={12} fill="#8a6a4a" stroke={INK} strokeWidth={1.5} />
            <rect x={176} y={186} width={12} height={12} fill="#8a6a4a" stroke={INK} strokeWidth={1.5} />
          </g>
        )}
        <Candle key={runKey ?? "first"} cx={120} y={198} flame={flame} />
        {/* びん */}
        <path d={jar} fill={GLASS} fillOpacity={0.45} stroke={GLASS_S} strokeWidth={4} strokeLinejoin="round" />
        {lid && <rect x={88} y={30} width={64} height={11} rx={3} fill="#5a6b85" stroke={INK} strokeWidth={2} />}
        {/* 空気の 入れかわり(下から 入って 上から 出る) */}
        {gap && going && (
          <g>
            <path className="pl-ns-air" d="M14 192H60Q92 190 104 150" fill="none" stroke={AIR} strokeWidth={4} strokeLinecap="round" />
            <path className="pl-ns-air" d="M226 192H180Q148 190 136 150" fill="none" stroke={AIR} strokeWidth={4} strokeLinecap="round" />
            <path className="pl-ns-air" d="M120 108V14" fill="none" stroke={OUT} strokeWidth={4} strokeLinecap="round" />
            <path d="M113 22L120 10L127 22Z" fill={OUT} />
            <text x={6} y={230} fontSize={13} fontWeight={800} fill={AIR}>新しい空気が入る</text>
            <text x={130} y={22} fontSize={13} fontWeight={800} fill={OUT}>出ていく</text>
          </g>
        )}
      </svg>
      {!pick ? (
        <Line who="harasensei">{`どのあけ方{かた}なら、ろうそくは燃{も}え続{つづ}けるかな。3つともためしてみよう。`}</Line>
      ) : !done ? (
        <Line who="noppy" face="think">{`どうなるかな……。`}</Line>
      ) : k === "futa" ? (
        <Line who="noppy" face="surprise">{`ふたをしたら、すぐに火{ひ}が消{き}えた!`}</Line>
      ) : k === "ue" ? (
        <Line who="noppy" face="think">{`上{うえ}をあけても、だんだん小{ちい}さくなって消{き}えちゃった。`}</Line>
      ) : tried.size < 3 ? (
        <Line who="noppy" face="happy">{`下{した}から空気{くうき}が入{はい}って、上{うえ}から出{で}ていく。火{ひ}が消{き}えない!`}</Line>
      ) : (
        <Line who="harasensei">{`空気{くうき}が入{い}れかわって、新{あたら}しい空気{くうき}がとどくと、ろうそくは燃{も}え続{つづ}ける。`}</Line>
      )}
    </div>
  );
}

/* ---------- 燃やす はたらきの ある 気体 ---------- */
type Gas = "chisso" | "sanso" | "nisanka";
const GAS: Record<Gas, { name: string; svg: string; plain: string }> = {
  chisso: { name: "ちっ素{そ}", svg: "ちっ素", plain: "ちっ素" },
  sanso: { name: "酸素{さんそ}", svg: "酸素", plain: "酸素" },
  nisanka: { name: "二酸化炭素{にさんかたんそ}", svg: "二酸化炭素", plain: "二酸化炭素" },
};
const GASES: Gas[] = ["chisso", "sanso", "nisanka"];

function KitaiPlay() {
  const [inside, setInside] = useState<Set<Gas>>(new Set());
  const [last, setLast] = useState<Gas | null>(null);
  const [phase, start] = usePhase();
  const sunk = phase !== 1;
  const done = phase === 3;
  const put = (g: Gas) => { setLast(g); setInside((s) => new Set(s).add(g)); start(2000); };
  const reset = () => { setInside(new Set()); setLast(null); };
  return (
    <div className="pl">
      <svg viewBox="0 0 300 220" width="100%" style={{ maxWidth: 400 }} role="img" aria-label="ちっ素・酸素・二酸化炭素の びんに ろうそくを 入れる">
        <line x1={4} y1={206} x2={296} y2={206} stroke={INK} strokeWidth={2} />
        {GASES.map((g, i) => {
          const cx = 52 + i * 98;
          const isIn = inside.has(g);
          const moving = g === last && !sunk;
          const down = isIn && !moving;
          const flame = !down ? "on" : g === "sanso" ? "big" : "out";
          return (
            <g key={g}>
              {/* びん */}
              <path d={`M${cx - 38} 206V110Q${cx - 38} 92 ${cx - 16} 88V76H${cx + 16}V88Q${cx + 38} 92 ${cx + 38} 110V206Z`} fill={GLASS} fillOpacity={0.55} stroke={GLASS_S} strokeWidth={3.5} strokeLinejoin="round" />
              <text x={cx} y={196} textAnchor="middle" fontSize={13} fontWeight={800} fill={INK}>{GAS[g].svg}</text>
              {/* 燃焼さじの ろうそく。入れると 下がる */}
              <g className="pl-ns-lower" style={{ transform: `translateY(${down ? 0 : -78}px)` }}>
                <line x1={cx + 14} y1={14} x2={cx + 14} y2={158} stroke="#6b6b78" strokeWidth={3} />
                <path d={`M${cx - 12} 160H${cx + 14}`} stroke="#6b6b78" strokeWidth={4} strokeLinecap="round" />
                <Candle key={`${g}${isIn}`} cx={cx} y={158} h={26} flame={flame} />
              </g>
            </g>
          );
        })}
      </svg>
      <div className="pl-ctrl" role="group" aria-label="ろうそくを 入れる びん">
        {GASES.map((g) => (
          <button key={g} type="button" className="pl-btn wide" disabled={inside.has(g)} onClick={() => put(g)}>
            {bun(`${GAS[g].name}に入{い}れる`)}
          </button>
        ))}
        <button type="button" className="pl-btn wide ghost" onClick={reset} disabled={inside.size === 0}>もとにもどす</button>
      </div>
      {!last ? (
        <Line who="harasensei">{`火{ひ}のついたろうそくを入{い}れると、どうなるかな。3つともためしてみよう。`}</Line>
      ) : !done ? (
        <Line who="noppy" face="think">{`どうなるかな……。`}</Line>
      ) : inside.size === 3 ? (
        <Line who="harasensei">{`ものを燃{も}やすはたらきがあるのは、酸素{さんそ}だけ。ちっ素{そ}と二酸化炭素{にさんかたんそ}には、ない。`}</Line>
      ) : last === "sanso" ? (
        <Line who="noppy" face="surprise">{`酸素{さんそ}の中{なか}では、ほのおが大{おお}きくなって、はげしく燃{も}えた!`}</Line>
      ) : (
        <Line who="noppy" face="think">{`${GAS[last].name}の中{なか}では、すぐに火{ひ}が消{き}えた。`}</Line>
      )}
    </div>
  );
}

/* ---------- 石灰水 ---------- */
type Air = "mae" | "ato";
const AIRS: Record<Air, { title: string; svg: string }> = {
  mae: { title: "燃{も}やす前{まえ}の空気{くうき}", svg: "燃やす前" },
  ato: { title: "燃{も}やした後{あと}の空気{くうき}", svg: "燃やした後" },
};

function SekkaiPlay() {
  const [shook, setShook] = useState<Set<Air>>(new Set());
  const [last, setLast] = useState<Air | null>(null);
  const [phase, start] = usePhase();
  const done = phase === 3;
  const shake = (a: Air) => { setLast(a); setShook((s) => new Set(s).add(a)); start(1700); };
  return (
    <div className="pl">
      <svg viewBox="0 0 280 236" width="100%" style={{ maxWidth: 380 }} role="img" aria-label="燃やす 前と 後の 空気の びんに 石灰水を 入れて ふる">
        <line x1={4} y1={196} x2={276} y2={196} stroke={INK} strokeWidth={2} />
        {(["mae", "ato"] as Air[]).map((a, i) => {
          const cx = 75 + i * 130;
          const has = shook.has(a);
          const cloudy = has && a === "ato" && (last !== a || done);
          return (
            <g key={a}>
              <g key={`${a}${has}`} className={has && last === a ? "pl-ns-shake" : undefined} style={{ transformOrigin: `${cx}px 196px` }}>
                <path d={`M${cx - 44} 196V92Q${cx - 44} 72 ${cx - 18} 68V52H${cx + 18}V68Q${cx + 44} 72 ${cx + 44} 92V196Z`} fill={GLASS} fillOpacity={0.5} stroke={GLASS_S} strokeWidth={3.5} strokeLinejoin="round" />
                <rect x={cx - 24} y={40} width={48} height={12} rx={3} fill="#5a6b85" stroke={INK} strokeWidth={2} />
                {has && (
                  <path d={`M${cx - 42} 160H${cx + 42}V194H${cx - 42}Z`} fill={cloudy ? "#f4f4f2" : "#d6ecff"} stroke={cloudy ? "#b9b9c4" : "#9cc6ee"} strokeWidth={1.5} style={{ transition: "fill 900ms" }} />
                )}
              </g>
              <text x={cx} y={214} textAnchor="middle" fontSize={13} fontWeight={800} fill={INK}>{AIRS[a].svg}の空気</text>
              {has && (last !== a || done) && (
                <text className="pl-pop" x={cx} y={232} textAnchor="middle" fontSize={14} fontWeight={800} fill={a === "ato" ? "#c0392b" : GLASS_S}>{a === "ato" ? "白くにごった" : "すきとおったまま"}</text>
              )}
            </g>
          );
        })}
      </svg>
      <div className="pl-ctrl" role="group" aria-label="石灰水を 入れる びん">
        {(["mae", "ato"] as Air[]).map((a) => (
          <button key={a} type="button" className="pl-btn wide" disabled={shook.has(a)} onClick={() => shake(a)}>
            {bun(`${AIRS[a].title}でふる`)}
          </button>
        ))}
        <button type="button" className="pl-btn wide ghost" onClick={() => { setShook(new Set()); setLast(null); }} disabled={shook.size === 0}>もとにもどす</button>
      </div>
      {!last ? (
        <Line who="harasensei">{`2つのびんに石灰水{せっかいすい}を入{い}れてふると、どうなるかな。`}</Line>
      ) : !done ? (
        <Line who="noppy" face="think">{`よくふって……。`}</Line>
      ) : shook.size === 2 ? (
        <Line who="harasensei">{`燃{も}やした後{あと}の空気{くうき}だけ白{しろ}くにごった。ものが燃{も}えると、二酸化炭素{にさんかたんそ}ができる。`}</Line>
      ) : last === "ato" ? (
        <Line who="noppy" face="surprise">{`白{しろ}くにごった! 二酸化炭素{にさんかたんそ}が入{はい}っているんだ。`}</Line>
      ) : (
        <Line who="noppy" face="think">{`燃{も}やす前{まえ}の空気{くうき}では、ほとんどにごらない。`}</Line>
      )}
    </div>
  );
}

/* ---------- 気体検知管 ---------- */
const KENCHI = {
  mae: { o2: 21, co2: 0.04 },
  ato: { o2: 17, co2: 3 },
};

function Tube({ x, label, max, ticks, value, color, read }: { x: number; label: string; max: number; ticks: number[]; value: number; color: string; read: string }) {
  const top = 36, bottom = 196, h = bottom - top;
  const y = (v: number) => bottom - (h * v) / max;
  return (
    <g>
      <text x={x + 13} y={20} textAnchor="middle" fontSize={13} fontWeight={800} fill={INK}>{label}</text>
      <rect x={x} y={top - 6} width={26} height={h + 12} rx={13} fill="#fff" stroke={INK} strokeWidth={2} />
      <rect className="pl-ns-fill" x={x + 4} y={y(value)} width={18} height={Math.max(0, bottom - y(value))} fill={color} style={{ transition: "y 1200ms ease-out, height 1200ms ease-out" }} />
      {ticks.map((t) => (
        <g key={t}>
          <line x1={x + 26} x2={x + 34} y1={y(t)} y2={y(t)} stroke={INK} strokeWidth={1.5} />
          <text x={x + 38} y={y(t) + 4} fontSize={11} fill={INK}>{t}</text>
        </g>
      ))}
      <text x={x + 13} y={214} textAnchor="middle" fontSize={13} fontWeight={800} fill={INK}>{read}</text>
    </g>
  );
}

function KenchiPlay() {
  const [air, setAir] = useState<Air>("mae");
  const [seen, setSeen] = useState<Set<Air>>(new Set(["mae"]));
  const v = KENCHI[air];
  return (
    <div className="pl">
      <div className="pl-ctrl" role="group" aria-label="しらべる 空気を えらぶ">
        {(["mae", "ato"] as Air[]).map((a) => (
          <button key={a} type="button" className={`pl-btn wide pl-ts-pick${air === a ? " on" : ""}`} aria-pressed={air === a} onClick={() => { setAir(a); setSeen((s) => new Set(s).add(a)); }}>
            {bun(AIRS[a].title)}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 260 222" width="100%" style={{ maxWidth: 340 }} role="img" aria-label={`気体検知管。酸素 約${v.o2}%、二酸化炭素 約${v.co2}%`}>
        <Tube x={46} label="酸素" max={25} ticks={[0, 5, 10, 15, 20, 25]} value={v.o2} color="#ff9a3c" read={`約${v.o2}%`} />
        <Tube x={170} label="二酸化炭素" max={8} ticks={[0, 2, 4, 6, 8]} value={v.co2} color="#8e6bd8" read={v.co2 < 0.1 ? "約0.04%" : `約${v.co2}%`} />
      </svg>
      {air === "mae" ? (
        <Line who="harasensei">{`これは燃{も}やす前{まえ}の空気{くうき}。燃{も}やした後{あと}の空気{くうき}も、はかってみよう。`}</Line>
      ) : seen.size < 2 ? null : (
        <Line who="noppy" face="surprise">{`酸素{さんそ}は約{やく}21%から約{やく}17%にへった。でも、なくなってはいない! 二酸化炭素{にさんかたんそ}は約{やく}3%にふえた。`}</Line>
      )}
    </div>
  );
}

export default function Nenshou({ mode }: { mode: "kuuki" | "kitai" | "sekkai" | "kenchi" }) {
  if (mode === "kuuki") return <KuukiPlay />;
  if (mode === "kitai") return <KitaiPlay />;
  if (mode === "sekkai") return <SekkaiPlay />;
  return <KenchiPlay />;
}
