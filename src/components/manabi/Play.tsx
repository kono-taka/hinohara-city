"use client";

import { useOtoWhen } from "./Oto";
import { Fragment, useState } from "react";
import { CharacterIcon } from "@/components/hinopon/Character";
import TalkIcon from "./TalkIcon";
import { Illust } from "@/components/manabi/Illust";
import type { CharacterId, Face } from "@/lib/hinopon/art";
import type { PlayW } from "@/lib/manabi/types";
import { bun } from "./bun";
import "./diagram.css";
import { IllustAt, type IllustName } from "./Illust";
import { ICON_NAME } from "./Figure";
import { useStepPartDone } from "./stepPart";
import Taishou from "./Taishou";
import Nenshou from "./Nenshou";
import Karada from "./Karada";
import { AyashiiPlay, KakinPlay, KensakuPlay, KimochiPlay, KiritoriPlay, KopiiPlay, OsusumePlay } from "./JohoPlay";
import { ChokinPlay, GinkoPlay, HiyouPlay, KaimonoPlay, KoukanPlay, MawaruPlay, NedanPlay, OtokuPlay, YosanPlay } from "./OkanePlay";

/*
 * さわって ためす 図(Webだから できる 表し方)。
 * 紙では 1まいの 絵に なる ところを、ボタンで 数を かえると 図と しきが いっしょに かわる。
 * どれも 1つの 図で 新しい 考え方は 1つだけ(編纂方針 3)。
 */

const C1 = "#3a5bff";
const C1S = "#dfe5ff";
const C2 = "#ff5a4e";
const INK = "#1e2246";
const SUN = "#ffd23f";

function Line({ who, face = "normal", children }: { who: CharacterId; face?: Face; children: React.ReactNode }) {
  return (
    <p className="pl-say" aria-live="polite">
      <TalkIcon key={face} id={who} face={face} size={40} />
      <span>{typeof children === "string" ? bun(children) : children}</span>
    </p>
  );
}

function Stepper({ label, value, set, min, max }: { label: string; value: number; set: (n: number) => void; min: number; max: number }) {
  return (
    <div className="pl-step">
      <span>{label}</span>
      <button type="button" className="pl-btn" aria-label={`${label}を へらす`} onClick={() => set(Math.max(min, value - 1))} disabled={value <= min}>−</button>
      <b>{value}</b>
      <button type="button" className="pl-btn" aria-label={`${label}を ふやす`} onClick={() => set(Math.min(max, value + 1))} disabled={value >= max}>+</button>
    </div>
  );
}

/* ---------- かけ算の アレイ ---------- */
function ArrayPlay({ a: a0, b: b0, max = 9 }: { a: number; b: number; max?: number }) {
  const [a, setA] = useState(a0);
  const [b, setB] = useState(b0);
  const s = 30;
  return (
    <div className="pl">
      <svg viewBox={`0 0 ${max * s + 8} ${max * s + 8}`} width="100%" style={{ maxWidth: max * s + 8 }} role="img" aria-label={`${a}こずつ ${b}つぶん`}>
        {Array.from({ length: b }, (_, i) => (
          <g key={`${i}-${a}`} className="pl-pop" style={{ ["--i" as string]: i }}>
            <rect x={2} y={4 + i * s + 2} width={a * s + 4} height={s - 4} rx={s / 2} fill={C1S} />
            {Array.from({ length: a }, (_, j) => (
              <circle key={j} cx={4 + s / 2 + j * s} cy={4 + s / 2 + i * s} r={s * 0.34} fill={C1} stroke={INK} strokeWidth={2} />
            ))}
          </g>
        ))}
      </svg>
      <div className="pl-ctrl">
        <Stepper label="1つぶんの 数" value={a} set={setA} min={1} max={max} />
        <Stepper label="いくつぶん" value={b} set={setB} min={1} max={max} />
      </div>
      <p className="pl-eq"><b>{a} × {b} = {a * b}</b></p>
      <p className="pl-sub">{Array.from({ length: b }, () => a).join(" + ")} = {a * b}</p>
      <Line who="harasensei" face="happy">1れつ ふやすと、{a} ふえるね。</Line>
    </div>
  );
}

/* ---------- 位の ブロック ---------- */
function PlacePlay({ start = 0, max = 999 }: { start?: number; max?: number }) {
  const [n, setN] = useState(start);
  const [msg, setMsg] = useState<string | null>(null);
  const h = Math.floor(n / 100);
  const t = Math.floor((n % 100) / 10);
  const o = n % 10;
  const add = (d: number) => {
    const next = Math.min(max, n + d);
    if (d === 1 && o === 9) setMsg("1が 10こ そろった! 10の ぼう 1本{ぽん}に まとめたよ。");
    else if (d === 10 && t === 9) setMsg("10が 10本{ぽん} そろった! 100の いた 1まいに まとめたよ。");
    else setMsg(null);
    setN(next);
  };
  return (
    <div className="pl">
      <div className="pl-place">
        {[
          ["百のくらい", h, "h"],
          ["十のくらい", t, "t"],
          ["一のくらい", o, "o"],
        ].map(([label, k, kind]) => (
          <div key={label as string} className="pl-col">
            <small>{label as string}</small>
            <div className={`pl-blocks ${kind as string}`}>
              {Array.from({ length: k as number }, (_, i) => <span key={i} className={`pl-b ${kind as string}`} />)}
            </div>
            <b>{k as number}</b>
          </div>
        ))}
      </div>
      <div className="pl-ctrl">
        <button type="button" className="pl-btn wide" onClick={() => add(100)} disabled={n + 100 > max}>+100</button>
        <button type="button" className="pl-btn wide" onClick={() => add(10)} disabled={n + 10 > max}>+10</button>
        <button type="button" className="pl-btn wide" onClick={() => add(1)} disabled={n + 1 > max}>+1</button>
        <button type="button" className="pl-btn wide ghost" onClick={() => { setN(0); setMsg(null); }}>0に もどす</button>
      </div>
      <p className="pl-eq"><b>{n}</b></p>
      {msg ? <Line who="noppy" face="surprise">{msg}</Line> : <Line who="harasensei">ボタンを おして 数を つくって みよう。</Line>}
    </div>
  );
}

/* ---------- 分数 ---------- */
function FracPlay({ d: d0 = 2, shape = "bar" }: { d?: number; shape?: "bar" | "circle" }) {
  const [d, setD] = useState(d0);
  const [on, setOn] = useState<boolean[]>(() => Array(d0).fill(false));
  const changeD = (k: number) => {
    setD(k);
    setOn(Array(k).fill(false));
  };
  const n = on.filter(Boolean).length;
  const toggle = (i: number) => setOn((p) => p.map((v, j) => (j === i ? !v : v)));
  const R = 80;
  return (
    <div className="pl">
      {shape === "circle" ? (
        <svg viewBox="0 0 180 180" width="100%" style={{ maxWidth: 220 }} role="img" aria-label={`${d}こに わけた ${n}こぶん`}>
          {Array.from({ length: d }, (_, k) => {
            const p = (q: number) => [90 + R * Math.sin((2 * Math.PI * q) / d), 90 - R * Math.cos((2 * Math.PI * q) / d)];
            const [x1, y1] = p(k);
            const [x2, y2] = p(k + 1);
            return d === 1 ? (
              <circle key={k} cx={90} cy={90} r={R} className="pl-piece" fill={on[k] ? C1 : "#fff"} stroke={INK} strokeWidth={2.5} onClick={() => toggle(k)} />
            ) : (
              <path key={k} className="pl-piece" d={`M90 90L${x1} ${y1}A${R} ${R} 0 0 1 ${x2} ${y2}Z`} fill={on[k] ? C1 : "#fff"} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" onClick={() => toggle(k)} />
            );
          })}
        </svg>
      ) : (
        <svg viewBox="0 0 330 60" width="100%" style={{ maxWidth: 330 }} role="img" aria-label={`${d}こに わけた ${n}こぶん`}>
          {Array.from({ length: d }, (_, k) => (
            <rect key={k} className="pl-piece" x={5 + (k * 320) / d} y={8} width={320 / d} height={44} fill={on[k] ? C1 : "#fff"} stroke={INK} strokeWidth={2.5} onClick={() => toggle(k)} />
          ))}
        </svg>
      )}
      <div className="pl-ctrl">
        <Stepper label="いくつに わける" value={d} set={changeD} min={1} max={12} />
      </div>
      <p className="pl-eq"><b>{n === 0 ? "ピースを タッチしよう" : n === d ? `${d}/${d} = 1(ぜんぶ)` : `${n}/${d}`}</b></p>
      <Line who="harasensei">{n === 0 ? "おなじ 大{おお}きさに わけた ピースを タッチして、色{いろ}を ぬろう。" : `${d}こに わけた ${n}こぶんで「${d}分の${n}」。`}</Line>
    </div>
  );
}

/* ---------- ひっ算を 1つずつ(たし算・ひき算。けたは いくつでも) ---------- */
const PLACE = ["一", "十", "百", "千", "一万", "十万"];
const dig = (n: number, i: number) => Math.floor(n / 10 ** i) % 10;
const len = (n: number) => String(n).length;

function HissanPlay({ a, b, op }: { a: number; b: number; op: "+" | "-" }) {
  const [step, setStep] = useState(0);
  const plus = op === "+";
  const res = plus ? a + b : a - b;
  const la = len(a), lb = len(b), lr = len(res);
  const L = Math.max(la, lr);
  type Col = { top: number; bot: number; r: number; cin: number; cout: number; t: number };
  const cols: Col[] = [];
  let c = 0;
  for (let i = 0; i < L; i++) {
    const top = i < la ? dig(a, i) : 0;
    const bot = i < lb ? dig(b, i) : 0;
    if (plus) {
      const t = top + bot + c;
      cols.push({ top, bot, r: t % 10, cin: c, cout: t >= 10 ? 1 : 0, t });
      c = t >= 10 ? 1 : 0;
    } else {
      const t = top - c;
      const need = t < bot;
      cols.push({ top, bot, r: (need ? t + 10 : t) - bot, cin: c, cout: need ? 1 : 0, t });
      c = need ? 1 : 0;
    }
  }
  const last = L + 1;
  useStepPartDone(step === last);
  const say = (s: number): string => {
    if (s === 0) return "位{くらい}を たてに そろえて 書{か}いたよ。計算{けいさん}は 一の位{くらい}から。";
    if (s === last) return `こたえは ${res}。`;
    const i = s - 1;
    const k = cols[i];
    const P = `${PLACE[i]}の位{くらい}`;
    const nx = `${PLACE[i + 1]}の位{くらい}`;
    if (plus) {
      if (i >= la && i >= lb) return `${P}: くり上{あ}げた 1を 書{か}く。`;
      const sum = i < lb ? `${k.top} + ${k.bot}` : `${k.top}`;
      return `${P}: ${sum}${k.cin ? " + 1(くり上{あ}げ)" : ""} = ${k.t}。${k.cout ? `${k.r}を 書{か}いて、1を ${nx}へ くり上{あ}げる。` : ""}`;
    }
    const pre = k.cin ? (k.t < 0 ? `${P}は 0。${nx}から 10 かりて、1 かすので 9。` : `1 かしたので ${k.top} → ${k.t}。`) : "";
    const t = k.t < 0 ? 9 : k.t;
    if (i >= lr) return `${P}: ${pre}こたえの この位{くらい}は 0なので 書{か}かない。`;
    if (k.cout && k.t >= 0) return `${P}: ${pre}${t} - ${k.bot} は ひけない。${nx}から 10 かりて ${t + 10} - ${k.bot} = ${k.r}。`;
    if (i >= lb) return `${P}: ${pre}${t}を そのまま おろす。`;
    return `${P}: ${pre}${t} - ${k.bot} = ${k.r}。`;
  };
  const cw = L >= 4 ? 46 : 56;
  const W = 60 + cw * L + 12;
  const x = (i: number) => 60 + cw * (L - 1 - i) + cw / 2;
  const cell = (cx: number, y: number, v: string | number, color = INK, size = 34) => (
    <text x={cx} y={y} textAnchor="middle" fontSize={size} fontWeight={900} fill={color}>{v}</text>
  );
  return (
    <div className="pl">
      <svg viewBox={`0 0 ${W} 210`} width="100%" style={{ maxWidth: W + 20 }} role="img" aria-label={`${a} ${op} ${b} の ひっ算`}>
        {step >= 1 && step < last && <rect x={x(step - 1) - cw / 2} y={6} width={cw} height={196} fill="#fff3c4" rx={8} />}
        {cols.map((k, i) => (
          <g key={i}>
            {i < la && cell(x(i), 64, k.top, !plus && step >= i && k.cin ? "#b9b3a5" : INK)}
            {!plus && step >= i && i > 0 && k.cin && (
              <g>
                <line x1={x(i) - 13} y1={70} x2={x(i) + 13} y2={36} stroke={C2} strokeWidth={3} />
                {cell(x(i) + 10, 26, k.t < 0 ? 9 : k.t, C2, 18)}
              </g>
            )}
            {!plus && step >= i + 1 && k.cout && k.t >= 0 && cell(x(i) - 16, 26, 10, C2, 15)}
            {i < lb && cell(x(i), 124, k.bot)}
            {plus && step > i && k.cout && i + 1 < L && cell(x(i + 1) - 18, 100, 1, C2, 18)}
            {step > i && i < lr && cell(x(i), 190, k.r, C1)}
          </g>
        ))}
        {cell(28, 124, op)}
        <line x1={14} x2={W - 6} y1={142} y2={142} stroke={INK} strokeWidth={3} />
      </svg>
      <div className="pl-ctrl">
        <button type="button" className="pl-btn wide ghost" onClick={() => setStep(0)} disabled={step === 0}>はじめから</button>
        <button type="button" className="pl-btn wide" onClick={() => setStep((s) => Math.min(last, s + 1))} disabled={step === last}>1つ すすめる ▶</button>
      </div>
      <Line who={step === last ? "hinopon" : "harasensei"} face={step === last ? "happy" : "normal"}>{say(step)}</Line>
    </div>
  );
}

/* ---------- かけ算の ひっ算(かける数は 1けた か 2けた) ---------- */
function MulPlay({ a, b }: { a: number; b: number }) {
  const [step, setStep] = useState(0);
  const res = a * b;
  const la = len(a);
  const two = b >= 10;
  useStepPartDone(step === (two ? 3 : la + 1));
  const L = Math.max(len(res), la, len(b));
  const cw = L >= 4 ? 44 : 52;
  const W = 60 + cw * L + 12;
  const x = (i: number) => 60 + cw * (L - 1 - i) + cw / 2;
  const cell = (cx: number, y: number, v: string | number, color = INK, size = 32) => (
    <text x={cx} y={y} textAnchor="middle" fontSize={size} fontWeight={900} fill={color}>{v}</text>
  );
  const digits = (n: number, y: number, shift = 0, color = INK) =>
    String(n).split("").reverse().map((d, i) => <g key={`${y}-${i}`}>{cell(x(i + shift), y, d, color)}</g>);

  if (two) {
    const bo = b % 10, bt = Math.floor(b / 10);
    const p1 = a * bo, p2 = a * bt;
    const last = 3;
    const lines = [
      `かける数 ${b}を、一の位{くらい}の ${bo}と 十の位{くらい}の ${bt}0に 分{わ}けて 計算{けいさん}するよ。`,
      `${a} × ${bo} = ${p1}。一の位{くらい}から 書{か}く。`,
      `${a} × ${bt}0 = ${p2 * 10}。${p2}を 十の位{くらい}から 書{か}く(一の位{くらい}の 0は 書{か}かない)。`,
      `${p1} + ${p2 * 10} = ${res}。こたえは ${res}。`,
    ];
    return (
      <div className="pl">
        <svg viewBox={`0 0 ${W} 290`} width="100%" style={{ maxWidth: W + 20 }} role="img" aria-label={`${a} × ${b} の ひっ算`}>
          {digits(a, 50)}
          {digits(b, 100)}
          {cell(28, 100, "×")}
          <line x1={14} x2={W - 6} y1={116} y2={116} stroke={INK} strokeWidth={3} />
          {step >= 1 && digits(p1, 160, 0, C1)}
          {step >= 2 && digits(p2, 210, 1, C1)}
          {step >= 3 && <line x1={14} x2={W - 6} y1={226} y2={226} stroke={INK} strokeWidth={3} />}
          {step >= 3 && digits(res, 274, 0, C2)}
        </svg>
        <div className="pl-ctrl">
          <button type="button" className="pl-btn wide ghost" onClick={() => setStep(0)} disabled={step === 0}>はじめから</button>
          <button type="button" className="pl-btn wide" onClick={() => setStep((s) => Math.min(last, s + 1))} disabled={step === last}>1つ すすめる ▶</button>
        </div>
        <Line who={step === last ? "hinopon" : "harasensei"} face={step === last ? "happy" : "normal"}>{lines[step]}</Line>
      </div>
    );
  }

  const cols: { d: number; s: number; cin: number }[] = [];
  let c = 0;
  for (let i = 0; i < la; i++) {
    const d = dig(a, i);
    const s = d * b + c;
    cols.push({ d, s, cin: c });
    c = Math.floor(s / 10);
  }
  const last = la + 1;
  const say = (st: number) => {
    if (st === 0) return `かける数 ${b}を、${a}の 一の位{くらい}から じゅんに かけて いくよ。`;
    if (st === last) return `こたえは ${res}。`;
    const i = st - 1;
    const k = cols[i];
    const P = `${PLACE[i]}の位{くらい}`;
    const head = `${P}: ${k.d} × ${b} = ${k.d * b}${k.cin ? `、くり上{あ}げた ${k.cin}を たして ${k.s}` : ""}。`;
    if (i === la - 1) return head + (k.s >= 10 ? `${k.s}を そのまま 書{か}く。` : "");
    return head + (k.s >= 10 ? `${k.s % 10}を 書{か}いて、${Math.floor(k.s / 10)}を ${PLACE[i + 1]}の位{くらい}へ くり上{あ}げる。` : "");
  };
  return (
    <div className="pl">
      <svg viewBox={`0 0 ${W} 210`} width="100%" style={{ maxWidth: W + 20 }} role="img" aria-label={`${a} × ${b} の ひっ算`}>
        {step >= 1 && step < last && <rect x={x(step - 1) - cw / 2} y={6} width={cw} height={196} fill="#fff3c4" rx={8} />}
        {digits(a, 64)}
        {cell(x(0), 124, b)}
        {cell(28, 124, "×")}
        <line x1={14} x2={W - 6} y1={142} y2={142} stroke={INK} strokeWidth={3} />
        {cols.map((k, i) => (
          <g key={i}>
            {step > i && i < la - 1 && k.s >= 10 && cell(x(i + 1) - 16, 100, Math.floor(k.s / 10), C2, 18)}
            {step > i && i < la - 1 && cell(x(i), 190, k.s % 10, C1)}
            {step > i && i === la - 1 && String(k.s).split("").reverse().map((d, j) => <g key={j}>{cell(x(i + j), 190, d, C1)}</g>)}
          </g>
        ))}
      </svg>
      <div className="pl-ctrl">
        <button type="button" className="pl-btn wide ghost" onClick={() => setStep(0)} disabled={step === 0}>はじめから</button>
        <button type="button" className="pl-btn wide" onClick={() => setStep((s) => Math.min(last, s + 1))} disabled={step === last}>1つ すすめる ▶</button>
      </div>
      <Line who={step === last ? "hinopon" : "harasensei"} face={step === last ? "happy" : "normal"}>{say(step)}</Line>
    </div>
  );
}

/* ---------- 分度器: 角を ひらいて 何度かを よむ ---------- */
function ProtractorPlay({ deg: d0 = 40 }: { deg?: number }) {
  const [deg, setDeg] = useState(d0);
  const [show, setShow] = useState(false);
  const W = 300, ox = 150, oy = 170, R = 130;
  const pt = (a: number, r: number) => [ox + r * Math.cos((a * Math.PI) / 180), oy - r * Math.sin((a * Math.PI) / 180)];
  const [ex, ey] = pt(deg, R + 6);
  const [ax, ay] = pt(deg, 34);
  const set = (v: number) => { setDeg(Math.max(0, Math.min(180, v))); setShow(false); };
  return (
    <div className="pl">
      <svg viewBox={`0 0 ${W} 190`} width="100%" style={{ maxWidth: W }} role="img" aria-label={`分度器。角は ${deg}度`}>
        <path d={`M${ox - R} ${oy}A${R} ${R} 0 0 1 ${ox + R} ${oy}Z`} fill={C1S} stroke={INK} strokeWidth={2} />
        {Array.from({ length: 181 }, (_, a) => {
          const big = a % 10 === 0, mid = a % 5 === 0;
          if (!mid && !big && a % 1 !== 0) return null;
          const [x1, y1] = pt(a, R);
          const [x2, y2] = pt(a, R - (big ? 12 : mid ? 8 : 4));
          return <line key={a} x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK} strokeWidth={big ? 1.6 : 0.8} />;
        })}
        {Array.from({ length: 19 }, (_, i) => {
          const [x, y] = pt(i * 10, R - 24);
          return <text key={i} x={x} y={y + 4} textAnchor="middle" fontSize={10} fill={INK}>{i * 10}</text>;
        })}
        <line x1={ox} y1={oy} x2={ox + R + 6} y2={oy} stroke={C2} strokeWidth={3.5} strokeLinecap="round" />
        <line x1={ox} y1={oy} x2={ex} y2={ey} stroke={C2} strokeWidth={3.5} strokeLinecap="round" />
        {deg > 0 && <path d={`M${ox + 34} ${oy}A34 34 0 0 0 ${ax} ${ay}`} fill="none" stroke={INK} strokeWidth={2} />}
        <circle cx={ox} cy={oy} r={4} fill={INK} />
      </svg>
      <p className="pl-eq"><b>{show ? `${deg}°(${deg}度)` : "0の 線から 何度 ひらいて いるかな"}</b></p>
      <div className="pl-ctrl">
        <button type="button" className="pl-btn" onClick={() => set(deg - 10)} disabled={deg <= 0}>−10°</button>
        <button type="button" className="pl-btn" onClick={() => set(deg - 1)} disabled={deg <= 0}>−1°</button>
        <button type="button" className="pl-btn" onClick={() => set(deg + 1)} disabled={deg >= 180}>+1°</button>
        <button type="button" className="pl-btn" onClick={() => set(deg + 10)} disabled={deg >= 180}>+10°</button>
      </div>
      <div className="pl-ctrl">
        <button type="button" className="pl-btn wide" onClick={() => setShow(true)} disabled={show}>こたえを 見る</button>
      </div>
    </div>
  );
}

/* ---------- わり算: 同じ数ずつ くばる ---------- */
function SharePlay({ n: n0, d, icon }: { n: number; d: number; icon?: IllustName }) {
  const [n, setN] = useState(n0);
  const [k, setK] = useState(0);
  const left = n - k * d;
  const done = left < d;
  const q = Math.floor(n / d), r = n % d;
  useOtoWhen(done && r === 0);
  const plateW = 84;
  const W = Math.max(d * (plateW + 8) + 8, 260);
  const pileCols = 10;
  const pileRows = Math.ceil(n / pileCols);
  const pileH = Math.max(1, pileRows) * 20 + 10;
  const plateRows = Math.ceil(Math.max(q, 1) / 3);
  const H = pileH + 30 + plateRows * 24 + 30;
  const change = (v: number) => { setN(v); setK(0); };
  return (
    <div className="pl">
      <svg viewBox={`0 0 ${W} ${H}`} width={W} style={{ maxWidth: "100%", height: "auto" }} role="img" aria-label={`${n}こを ${d}人に くばる。1人 ${k}こ、のこり ${left}こ`}>
        {Array.from({ length: left }, (_, i) => (
          icon ? (
            <IllustAt key={`p${i}`} name={icon} x={W / 2 - (pileCols * 20) / 2 + (i % pileCols) * 20} y={4 + Math.floor(i / pileCols) * 20} size={20} />
          ) : (
            <circle key={`p${i}`} cx={W / 2 - (pileCols * 20) / 2 + 10 + (i % pileCols) * 20} cy={14 + Math.floor(i / pileCols) * 20} r={8} fill={SUN} stroke={INK} strokeWidth={2} />
          )
        ))}
        {Array.from({ length: d }, (_, p) => {
          const px = (W - d * (plateW + 8)) / 2 + 4 + p * (plateW + 8);
          const py = pileH + 20;
          return (
            <g key={p}>
              <rect x={px} y={py} width={plateW} height={plateRows * 24 + 16} rx={16} fill={C1S} stroke={INK} strokeWidth={2} />
              {Array.from({ length: k }, (_, i) => (
                icon ? (
                  <g key={i} className="pl-pop"><IllustAt name={icon} x={px + 7 + (i % 3) * 24} y={py + 9 + Math.floor(i / 3) * 24} size={22} /></g>
                ) : (
                  <circle key={i} className="pl-pop" cx={px + 18 + (i % 3) * 24} cy={py + 20 + Math.floor(i / 3) * 24} r={9} fill={SUN} stroke={INK} strokeWidth={2} />
                )
              ))}
            </g>
          );
        })}
      </svg>
      <p className="pl-eq"><b>{k === 0 ? `${n}こを ${d}人で 分ける` : done ? (r === 0 ? `${n} ÷ ${d} = ${q}` : `${n} ÷ ${d} = ${q} あまり ${r}`) : `1人 ${k}こ・のこり ${left}こ`}</b></p>
      <div className="pl-ctrl">
        <button type="button" className="pl-btn wide" onClick={() => setK((v) => v + 1)} disabled={done}>1こずつ くばる</button>
        <button type="button" className="pl-btn wide ghost" onClick={() => setK(0)} disabled={k === 0}>はじめから</button>
      </div>
      <div className="pl-ctrl">
        <Stepper label="ぜんぶの 数" value={n} set={change} min={d} max={Math.min(9 * d + d - 1, 40)} />
      </div>
      {k === 0 ? (
        <Line who="harasensei">{d}人に 1こずつ、じゅんばんに くばろう。くばれなく なったら おしまい。</Line>
      ) : !done ? (
        <Line who="noppy">1人 {k}こずつ。まだ のこりが {left}こ あるよ。</Line>
      ) : r === 0 ? (
        <Line who="hinopon" face="happy">ぴったり 分けられたぽん! 1人 {q}こ。</Line>
      ) : (
        <Line who="noppy" face="surprise">のこり {r}こは、{d}人に 同じ数ずつ くばれない。これが「あまり」。</Line>
      )}
    </div>
  );
}

/* ---------- 1つずつ くばって くらべる(1対1の 対応。数えずに 多い・少ないが 分かる) ---------- */
function KubaruPlay({ who, item, n }: { who: IllustName[]; item: IllustName; n: number }) {
  const [got, setGot] = useState<boolean[]>(() => who.map(() => false));
  const given = got.filter(Boolean).length;
  const left = n - given;
  const done = left === 0 || given === who.length;
  useStepPartDone(done);
  const whoName = ICON_NAME[who[0]] && who.every((w) => w === who[0]) ? ICON_NAME[who[0]] : "どうぶつ";
  const itemName = ICON_NAME[item] ?? "もの";
  useOtoWhen(left === 0 && given === who.length);
  const give = (i: number) => { if (got[i] || left === 0) return; setGot((g) => g.map((v, j) => (j === i ? true : v))); };
  return (
    <div className="pl">
      <div className="pl-kb-pile" aria-label={`${itemName} のこり ${left}こ`}>
        {Array.from({ length: left }, (_, i) => <Illust key={i} name={item} size={34} />)}
        {left === 0 && <span className="pl-kb-empty">{itemName}は もう ないよ</span>}
      </div>
      <div className="pl-kb-row">
        {who.map((w, i) => (
          <button key={i} type="button" className={`pl-kb-who${got[i] ? " got" : done && !got[i] ? " none" : ""}`} onClick={() => give(i)} disabled={got[i] || left === 0} aria-label={`${ICON_NAME[w] ?? "どうぶつ"}に くばる`}>
            <Illust name={w} size={44} />
            <span className="pl-kb-slot">{got[i] && <span className="pl-pop"><Illust name={item} size={32} /></span>}</span>
          </button>
        ))}
      </div>
      <div className="pl-ctrl">
        <button type="button" className="pl-btn wide ghost" onClick={() => setGot(who.map(() => false))} disabled={given === 0}>はじめから</button>
      </div>
      {given === 0 ? (
        <Line who="harasensei">{`${whoName}を タッチして、${itemName}を 1こずつ くばろう。`}</Line>
      ) : !done ? (
        <Line who="noppy">{`${given}こ くばったよ。`}</Line>
      ) : left === 0 && given < who.length ? (
        <Line who="noppy" face="surprise">{`${itemName}が たりない! もらえない ${whoName}が いるよ。${whoName}の ほうが おおいね。`}</Line>
      ) : left > 0 ? (
        <Line who="noppy" face="surprise">{`${itemName}が あまったよ。${itemName}の ほうが おおいね。`}</Line>
      ) : (
        <Line who="hinopon" face="happy">ぴったり! どちらも おなじ かずぽん。</Line>
      )}
    </div>
  );
}

/* ---------- 小数: 1Lを 10に 分けた 1つ分が 0.1L ---------- */
function DeciPlay({ max = 20 }: { max?: number }) {
  const [n, setN] = useState(3);
  const v = n % 10 === 0 ? String(n / 10) : `${Math.floor(n / 10)}.${n % 10}`;
  const bars = Math.ceil(max / 10);
  useOtoWhen(n === 10);
  return (
    <div className="pl">
      <svg viewBox={`0 0 ${bars * 120 + 10} 230`} width="100%" style={{ maxWidth: bars * 120 + 10 }} role="img" aria-label={`${v}L`}>
        {Array.from({ length: bars }, (_, b) => (
          <g key={b} transform={`translate(${10 + b * 120},10)`}>
            {Array.from({ length: 10 }, (_, i) => {
              const filled = b * 10 + i < n;
              return <rect key={i} x={0} y={190 - (i + 1) * 19} width={100} height={19} fill={filled ? C1 : "#fff"} stroke={INK} strokeWidth={1.5} style={{ transition: "fill 200ms" }} />;
            })}
            <rect x={0} y={0} width={100} height={190} fill="none" stroke={INK} strokeWidth={3} rx={4} />
            <text x={50} y={212} textAnchor="middle" fontSize={15} fontWeight={800} fill={INK}>1L ます</text>
          </g>
        ))}
      </svg>
      <div className="pl-ctrl">
        <Stepper label="0.1Lが" value={n} set={setN} min={0} max={max} />
      </div>
      <p className="pl-eq"><b>{v} L</b></p>
      {n === 10 ? (
        <Line who="hinopon" face="laugh">0.1Lが 10こで、1L ぴったりぽん!</Line>
      ) : n > 10 ? (
        <Line who="noppy" face="happy">1Lと、0.1Lが {n - 10}こ。だから {v}L。</Line>
      ) : (
        <Line who="harasensei">1Lを 10に 分けた 1つ分が 0.1L。0.1Lが {n}こで {v}L。</Line>
      )}
    </div>
  );
}

/* ---------- 円: コンパスで かく・半径と 直径 ---------- */
function CirclePlay() {
  const [r, setR] = useState(3);
  const [show, setShow] = useState<"none" | "r" | "d">("none");
  const [ang, setAng] = useState(0);
  const u = 22;
  const cx = 130, cy = 130;
  const rad = (ang * Math.PI) / 180;
  const ex = cx + r * u * Math.cos(rad), ey = cy - r * u * Math.sin(rad);
  return (
    <div className="pl">
      <svg viewBox="0 0 260 260" width="100%" style={{ maxWidth: 260 }} role="img" aria-label={`半径 ${r}cmの 円`}>
        <circle key={r} className="pl-draw" cx={cx} cy={cy} r={r * u} fill={C1S} stroke={C1} strokeWidth={4} pathLength={1} />
        {show === "r" && (
          <g>
            <line x1={cx} y1={cy} x2={ex} y2={ey} stroke={C2} strokeWidth={4} strokeLinecap="round" />
            <text x={(cx + ex) / 2} y={(cy + ey) / 2 - 8} textAnchor="middle" fontSize={15} fontWeight={900} fill={C2}>{r}cm</text>
          </g>
        )}
        {show === "d" && (
          <g>
            <line x1={2 * cx - ex} y1={2 * cy - ey} x2={ex} y2={ey} stroke={C2} strokeWidth={4} strokeLinecap="round" />
            <text x={cx} y={cy - 12} textAnchor="middle" fontSize={15} fontWeight={900} fill={C2}>{r * 2}cm</text>
          </g>
        )}
        <circle cx={cx} cy={cy} r={5} fill={INK} />
        <text x={cx + 8} y={cy + 22} fontSize={14} fontWeight={800} fill={INK}>中心</text>
      </svg>
      <div className="pl-ctrl">
        <Stepper label="コンパスの 開き(cm)" value={r} set={(v) => setR(v)} min={1} max={5} />
      </div>
      <div className="pl-ctrl">
        <button type="button" className="pl-btn wide" onClick={() => { setShow("r"); setAng((a) => (show === "r" ? a + 50 : a)); }}>{show === "r" ? "べつの 半径" : "半径を 見る"}</button>
        <button type="button" className="pl-btn wide" onClick={() => { setShow("d"); setAng((a) => (show === "d" ? a + 50 : a)); }}>{show === "d" ? "べつの 直径" : "直径を 見る"}</button>
      </div>
      {show === "none" ? (
        <Line who="harasensei">コンパスの はりを さした 点が「中心」。開きを かえると、円の 大きさが かわるよ。</Line>
      ) : show === "r" ? (
        <Line who="harasensei">中心から 円の まわりまでの 線が「半径」。どこに ひいても {r}cm。</Line>
      ) : (
        <Line who="noppy" face="surprise">中心を 通って はしから はしまでが「直径」。半径 {r}cmの 2つ分で {r * 2}cm だ!</Line>
      )}
    </div>
  );
}

/* ---------- ものさし ---------- */
function MeasurePlay({ mm: mm0 = 47 }: { mm?: number }) {
  const [mm, setMm] = useState(mm0);
  const px = 2.4; // 1mm
  const W = 150 * px + 24;
  return (
    <div className="pl">
      <svg viewBox={`0 0 ${W} 110`} width="100%" style={{ maxWidth: W }} role="img" aria-label={`テープの 長さ ${mm}mm`}>
        <rect x={12} y={10} width={mm * px} height={30} rx={4} fill={SUN} stroke={INK} strokeWidth={2} />
        <rect x={12} y={48} width={150 * px} height={56} fill="#fff" stroke={INK} strokeWidth={2} />
        {Array.from({ length: 151 }, (_, i) => (
          <line key={i} x1={12 + i * px} x2={12 + i * px} y1={48} y2={48 + (i % 10 === 0 ? 22 : i % 5 === 0 ? 15 : 9)} stroke={i <= mm ? C1 : INK} strokeWidth={i % 10 === 0 ? 2 : 1} />
        ))}
        {Array.from({ length: 16 }, (_, i) => (
          <text key={i} x={12 + i * 10 * px} y={92} textAnchor="middle" fontSize={13} fontWeight={700} fill={INK}>{i}</text>
        ))}
      </svg>
      <input className="pl-range" type="range" min={1} max={150} value={mm} onChange={(e) => setMm(Number(e.target.value))} aria-label="テープの 長さ" />
      <p className="pl-eq"><b>{Math.floor(mm / 10)}cm{mm % 10 ? `${mm % 10}mm` : ""} = {mm}mm</b></p>
      <Line who="harasensei">大きな めもり(数字)が 1cm。その あいだの 小さな めもり 1つが 1mm だよ。</Line>
    </div>
  );
}

/* ---------- いくつと いくつ(わけて みる) ---------- */
function SplitPlay({ n }: { n: number }) {
  const [cut, setCut] = useState<number | null>(null);
  const [found, setFound] = useState<number[]>([]);
  const s = 52;
  const w = n * s + 8;
  const choose = (k: number) => {
    setCut(k);
    setFound((f) => (f.includes(k) ? f : [...f, k].sort((a, b) => a - b)));
  };
  const all = found.length === n - 1;
  useStepPartDone(all);
  return (
    <div className="pl">
      <svg viewBox={`0 0 ${w} ${s + 16}`} width="100%" style={{ maxWidth: w }} role="img" aria-label={cut ? `${cut}と ${n - cut}` : `ぜんぶで ${n}こ`}>
        {Array.from({ length: n }, (_, i) => {
          const gapShift = cut !== null && i >= cut ? 10 : 0;
          return (
            <circle key={i} cx={4 + s / 2 + i * s + gapShift - (cut !== null ? 5 : 0)} cy={8 + s / 2} r={s * 0.36} fill={cut !== null && i >= cut ? C2 : C1} stroke={INK} strokeWidth={2.5} style={{ transition: "cx 320ms cubic-bezier(.22,1,.36,1), fill 320ms" }} />
          );
        })}
      </svg>
      <div className="pl-gaps" style={{ maxWidth: w }}>
        {Array.from({ length: n - 1 }, (_, k) => (
          <button key={k} type="button" className={`pl-gap ${cut === k + 1 ? "on" : ""}`} style={{ left: `${((4 + (k + 1) * s) / w) * 100}%` }} aria-label={`${k + 1}と ${n - k - 1}に わける`} onClick={() => choose(k + 1)}>
            <span />
          </button>
        ))}
      </div>
      <p className="pl-eq"><b>{cut === null ? `ぜんぶで ${n}こ` : `${n}は ${cut}と ${n - cut}`}</b></p>
      <p className="pl-sub">みつけた わけかた: {found.length ? found.map((k) => `${k}と${n - k}`).join("、") : "まだ ない"}({found.length}/{n - 1})</p>
      {all ? (
        <Line who="hinopon" face="laugh">ぜんぶ みつけたぽん! {n}の わけかたは {n - 1}とおり。</Line>
      ) : cut === null ? (
        <Line who="harasensei">下の ▲を タッチすると、そこで 2つに わかれるよ。</Line>
      ) : (
        <Line who="noppy" face="happy">べつの ところでも わけて みよう!</Line>
      )}
    </div>
  );
}

/* ---------- かくれた 数(はこを あけて たしかめる) ---------- */
function HidePlay({ n, show }: { n: number; show: number }) {
  const [open, setOpen] = useState(false);
  useStepPartDone(open);
  const s = 52;
  const hid = n - show;
  const w = n * s + 8;
  const bx = 4 + show * s - 4;
  return (
    <div className="pl">
      <svg viewBox={`0 0 ${w} ${s + 40}`} width="100%" style={{ maxWidth: w }} role="img" aria-label={open ? `はこの 中に ${hid}こ` : `${show}こ 見えて いる`}>
        {Array.from({ length: n }, (_, i) => (
          <circle key={i} cx={4 + s / 2 + i * s} cy={32 + s / 2} r={s * 0.36} fill={i < show ? C1 : C2} stroke={INK} strokeWidth={2.5} />
        ))}
        <g className="pl-lid" style={{ transform: open ? "translateY(-40px)" : "none", opacity: open ? 0.25 : 1 }} onClick={() => setOpen((o) => !o)}>
          <rect x={bx} y={22} width={hid * s + 8} height={s + 14} rx={10} fill={SUN} stroke={INK} strokeWidth={2.5} />
          <text x={bx + (hid * s + 8) / 2} y={22 + (s + 14) / 2 + 8} textAnchor="middle" fontSize={24} fontWeight={900} fill={INK}>?</text>
        </g>
      </svg>
      <p className="pl-eq"><b>ぜんぶで {n}こ</b></p>
      <div className="pl-ctrl">
        <button type="button" className="pl-btn wide" onClick={() => setOpen((o) => !o)}>{open ? "はこを しめる" : "はこを あける"}</button>
      </div>
      {open ? (
        <Line who="noppy" face="surprise">はこの 中に {hid}こ あった! {n}は {show}と {hid}。</Line>
      ) : (
        <Line who="harasensei">はこの 中に いくつ かくれて いるかな。よそうしてから、はこを あけて みよう。</Line>
      )}
    </div>
  );
}

/* ---------- あと いくつで 10(あいて いる ますを うめる) ---------- */
function FillPlay({ n }: { n: number }) {
  const [add, setAdd] = useState(0);
  const full = n + add === 10;
  useStepPartDone(full);
  return (
    <div className="pl">
      <div className="pl-frame" role="group" aria-label={`10の わく。●が ${n + add}こ`}>
        {Array.from({ length: 10 }, (_, i) =>
          i < n ? (
            <span key={i} className="pl-cell"><i style={{ background: C1 }} /></span>
          ) : i < n + add ? (
            <span key={i} className="pl-cell"><i className="pop" style={{ background: C2 }} /></span>
          ) : (
            <button key={i} type="button" className="pl-cell empty" aria-label="ここに ●を いれる" onClick={() => setAdd((a) => a + 1)} disabled={i !== n + add}>
              {i === n + add ? <span className="pl-plus">+</span> : null}
            </button>
          ),
        )}
      </div>
      <p className="pl-eq"><b>{add === 0 ? `●が ${n}こ` : `${n}と ${add}で ${n + add}`}</b></p>
      <div className="pl-ctrl">
        <button type="button" className="pl-btn wide ghost" onClick={() => setAdd(0)} disabled={add === 0}>はじめから</button>
      </div>
      {full ? (
        <Line who="hinopon" face="laugh">わくが いっぱい! {n}と {add}で 10に なったぽん。</Line>
      ) : add === 0 ? (
        <Line who="harasensei">「+」の ますを タッチして、●を 1こずつ いれよう。わくが いっぱいに なったら 10だよ。</Line>
      ) : (
        <Line who="noppy" face="happy">{add}こ いれたよ。まだ いっぱいに ならないね。</Line>
      )}
    </div>
  );
}

/* ---------- なかまに わけて ならべる(絵 → ならべる → ○ → ひょう を 1つずつ) ---------- */
function GraphPlay({ items, who = false, dots = false, table = false }: { items: IllustName[]; who?: boolean; dots?: boolean; table?: boolean }) {
  const last = 1 + (dots ? 1 : 0) + (table ? 1 : 0);
  const [stage, setStage] = useState(0);
  const cats = [...new Set(items)];
  const count = cats.map((c) => items.filter((x) => x === c).length);
  const maxN = Math.max(...count);
  const s = 52;
  const gap = 14;
  const perRow = Math.max(cats.length, Math.ceil(items.length / maxN));
  const rows0 = Math.ceil(items.length / perRow);
  const W = Math.max(perRow * s, cats.length * (s + gap)) + 16;
  const H = maxN * s + (who ? s : 0) + 10;
  const sorted = stage >= 1;
  const asDot = dots && stage >= 2;
  const showTable = table && stage >= (dots ? 3 : 2);
  const seen: Record<string, number> = {};
  const pos = items.map((it, i) => {
    const k = (seen[it] = (seen[it] ?? -1) + 1);
    if (!sorted) return [8 + (i % perRow) * s + (W - 16 - perRow * s) / 2, 4 + (maxN - rows0) * s + Math.floor(i / perRow) * s];
    const c = cats.indexOf(it);
    return [8 + c * (s + gap) + (W - 16 - cats.length * (s + gap) + gap) / 2, 4 + (maxN - 1 - k) * s];
  });
  const name = (c: IllustName) => ICON_NAME[c] ?? c;
  const unit = who ? "人" : "こ";
  const lines: [CharacterId, Face, string][] = who
    ? [
        ["harasensei", "normal", `${items.length}人{にん}に、すきな くだものを 1つずつ きいたよ。カード 1まいが 1人{ひとり}の こたえ。`],
        ["noppy", "happy", "おなじ くだものの カードを たてに ならべたら、どれが 多{おお}いか すぐ わかるね!"],
        ...(dots ? ([["harasensei", "normal", "カードを ○に かえて みたよ。○ 1つが 1人{ひとり}。数{かず}は かわらないね。"]] as [CharacterId, Face, string][]) : []),
        ...(table ? ([["hinopon", "happy", "かぞえた 数{かず}を 書{か}くと「ひょう」。人{ひと}の 数{かず}を「人数{にんずう}」と いうぽん。"]] as [CharacterId, Face, string][]) : []),
      ]
    : [
        ["harasensei", "normal", "ばらばらだと、どれが 多{おお}いか わかりにくいね。"],
        ["noppy", "happy", "おなじ なかまを したから ならべたら、高{たか}い ほうが 多{おお}いって すぐ わかる!"],
        ...(dots ? ([["harasensei", "normal", "絵{え}を ○に かえても、○ 1つが 1こ。数{かず}は かわらないね。"]] as [CharacterId, Face, string][]) : []),
        ...(table ? ([["hinopon", "happy", "かぞえた 数{かず}を 書{か}くと「ひょう」ぽん。"]] as [CharacterId, Face, string][]) : []),
      ];
  const btn = ["なかまごとに ならべる", ...(dots ? ["○に かえる"] : []), ...(table ? ["かぞえて ひょうに する"] : [])];
  return (
    <div className="pl">
      <svg viewBox={`0 0 ${W} ${H}`} width={W} style={{ maxWidth: "100%", height: "auto" }} role="img" aria-label={sorted ? cats.map((c, i) => `${name(c)} ${count[i]}${unit}`).join("、") : `${items.length}${unit}`}>
        {sorted && <line x1={4} x2={W - 4} y1={4 + maxN * s + 2} y2={4 + maxN * s + 2} stroke={INK} strokeWidth={2} />}
        {sorted && who && cats.map((c, i) => (
          <g key={c}><IllustAt name={c} x={8 + i * (s + gap) + (W - 16 - cats.length * (s + gap) + gap) / 2 + 6} y={4 + maxN * s + 8} size={s - 14} /></g>
        ))}
        {items.map((it, i) => (
          <g key={i} style={{ transform: `translate(${pos[i][0]}px, ${pos[i][1]}px)`, transition: `transform 600ms cubic-bezier(.22,1,.36,1) ${i * 35}ms` }}>
            <g style={{ opacity: asDot ? 0 : 1, transition: "opacity 300ms" }}>
              {who ? (
                <g>
                  <rect x={3} y={3} width={s - 6} height={s - 6} rx={10} fill="#fff" stroke={INK} strokeWidth={2} />
                  <IllustAt name={i % 2 ? "girl" : "boy"} x={5} y={6} size={24} />
                  <IllustAt name={it} x={22} y={20} size={26} />
                </g>
              ) : (
                <IllustAt name={it} x={5} y={5} size={s - 10} />
              )}
            </g>
            <circle cx={s / 2} cy={s / 2} r={15} fill={C1} stroke={INK} strokeWidth={2} style={{ opacity: asDot ? 1 : 0, transition: "opacity 300ms 150ms" }} />
          </g>
        ))}
      </svg>
      {showTable && (
        <table className="mn-ftable pl-gtable pl-pop">
          <thead><tr><th>{who ? "くだもの" : "なかま"}</th>{cats.map((c) => <th key={c}>{name(c)}</th>)}</tr></thead>
          <tbody><tr><th>{who ? "人数(人)" : "かず(こ)"}</th>{count.map((n, i) => <td key={i}>{n}</td>)}</tr></tbody>
        </table>
      )}
      <div className="pl-ctrl">
        {stage < last && <button type="button" className="pl-btn wide" onClick={() => setStage((v) => v + 1)}>{btn[stage]}</button>}
        <button type="button" className="pl-btn wide ghost" onClick={() => setStage(0)} disabled={stage === 0}>はじめから</button>
      </div>
      <Line who={lines[stage][0]} face={lines[stage][1]}>{lines[stage][2]}</Line>
    </div>
  );
}

/* ---------- お店(3つの力: お金) ---------- */
/*
 * shiire: 「しいれる」→「売る」を 1つずつ おして、品物と お金が どちら向きに 動くかを 見る。
 *         もうけ(引き算)は まだ 出さない。はらった お金と もらった お金を ならべるだけ。
 * mouke:  しいれた ねだんと 売る ねだんを 10円ずつ かえる。売る ねだんの テープの うち、
 *         しいれた ぶんを のぞいた のこりが もうけ。売る ねだんは しいれた ねだんより 下げない
 *         (「そん」は まだ 習って いないので 出さない)。
 */
function ShopPlay({ mode, buy, sell, item = "りんご" }: { mode: "shiire" | "mouke"; buy: number; sell: number; item?: string }) {
  return mode === "shiire" ? <ShiirePlay buy={buy} sell={sell} item={item} /> : <MoukePlay buy={buy} sell={sell} item={item} />;
}

function ShiirePlay({ buy, sell, item }: { buy: number; sell: number; item: string }) {
  const [step, setStep] = useState(0); // 0=まだ 1=しいれた 2=売った
  const who = [
    { name: "農家", icon: "tree" as const },
    { name: "お店", icon: "s-okane" as const },
    { name: "買う人", icon: "girl" as const },
  ];
  const at = step === 0 ? 0 : step === 1 ? 1 : 2; // りんごのいる場所
  return (
    <div className="pl">
      <div className="dg-flow pl-flow" role="img" aria-label={step === 0 ? `${item}は農家にある` : step === 1 ? `農家からお店へ${item}、お店から農家へ${buy}円` : `お店から買う人へ${item}、買う人からお店へ${sell}円`}>
        {who.map((w, i) => (
          <Fragment key={w.name}>
            <div className={`dg-flow-node seen${at === i ? " on" : ""}`}>
              <span className="ic"><Illust name={w.icon} size={44} /></span>
              <span className="tx">{w.name}</span>
              <span className="pl-flow-item">{at === i && <span className="pl-pop"><Illust name="apple" size={30} /></span>}</span>
            </div>
            {i < 2 && (
              <div className={`dg-flow-arrow${step > i ? " seen" : ""}${step === i + 1 ? " on" : ""}`} aria-hidden="true">
                <span className="go">
                  <small>{step > i ? item : "\u00a0"}</small>
                  <i className="line"><b className="dot" /></i>
                </span>
                <span className="back">
                  <i className="line" />
                  <small>{step > i ? `${i === 0 ? buy : sell}円` : "\u00a0"}</small>
                </span>
              </div>
            )}
          </Fragment>
        ))}
      </div>
      <div className="pl-ctrl">
        {step === 0 && <button type="button" className="pl-btn wide" onClick={() => setStep(1)}>仕入れる</button>}
        {step === 1 && <button type="button" className="pl-btn wide" onClick={() => setStep(2)}>売る</button>}
        {step === 2 && <button type="button" className="pl-btn wide ghost" onClick={() => setStep(0)}>はじめから</button>}
      </div>
      {step === 0 && <Line who="harasensei">{`お店{みせ}の棚{たな}は空{から}っぽ。売{う}る${item}がないね。「仕入{しい}れる」を押{お}してみよう。`}</Line>}
      {step === 1 && <Line who="harasensei">{`お店{みせ}は農家{のうか}に${buy}円{えん}払{はら}って、${item}を先{さき}に買{か}ってきた。これを「仕入{しい}れる」というよ。`}</Line>}
      {step === 2 && <Line who="noppy" face="surprise">{`お店{みせ}は${buy}円{えん}払{はら}って、${sell}円{えん}もらった! もらったお金{かね}の方{ほう}が多{おお}いね。`}</Line>}
    </div>
  );
}

function MoukePlay({ buy: b0, sell: s0, item }: { buy: number; sell: number; item: string }) {
  const [buy, setBuyRaw] = useState(b0);
  const [sell, setSellRaw] = useState(s0);
  const setBuy = (n: number) => { setBuyRaw(n); if (sell < n) setSellRaw(n); };
  const setSell = (n: number) => setSellRaw(Math.max(n, buy));
  const max = 200;
  const mouke = sell - buy;
  const pct = (n: number) => `${(n / max) * 100}%`;
  return (
    <div className="pl">
      <div className="pl-tape" role="img" aria-label={`売るねだん ${sell}円のうち、仕入れたぶん ${buy}円、もうけ ${mouke}円`}>
        <div className="pl-tape-row">
          <small>売るねだん</small>
          <div className="pl-tape-bar">
            <span className="buy" style={{ width: pct(buy) }}>{buy >= 30 && `${buy}円`}</span>
            <span className="gain" style={{ width: pct(mouke) }}>{mouke >= 30 && `${mouke}円`}</span>
          </div>
        </div>
        <div className="pl-tape-key"><span className="buy" />仕入れたぶん<span className="gain" />もうけ</div>
      </div>
      <p className="pl-eq"><b>{sell} − {buy} = {mouke}</b></p>
      <p className="pl-sub">{item}1このもうけは{mouke}円</p>
      <div className="pl-ctrl">
        <Stepper10 label="仕入れたねだん" value={buy} set={setBuy} min={10} max={max - 10} />
        <Stepper10 label="売るねだん" value={sell} set={setSell} min={buy} max={max} />
      </div>
      {mouke === 0 ? (
        <Line who="noppy" face="worried">{"仕入{しい}れた値段{ねだん}と同{おな}じで売{う}ると、もうけは0円{えん}。お店{みせ}の人{ひと}は困{こま}るね。"}</Line>
      ) : (
        <Line who="harasensei">{"売{う}る値段{ねだん}から仕入{しい}れた値段{ねだん}を引{ひ}いた残{のこ}りが、もうけだよ。"}</Line>
      )}
    </div>
  );
}

function Stepper10({ label, value, set, min, max }: { label: string; value: number; set: (n: number) => void; min: number; max: number }) {
  return (
    <div className="pl-step col">
      <span>{label}</span>
      <span className="row">
      <button type="button" className="pl-btn" aria-label={`${label}を 10円下げる`} onClick={() => set(Math.max(min, value - 10))} disabled={value <= min}>−</button>
      <b>{value}円</b>
      <button type="button" className="pl-btn" aria-label={`${label}を 10円上げる`} onClick={() => set(Math.min(max, value + 10))} disabled={value >= max}>+</button>
      </span>
    </div>
  );
}

/* ---------- くりあがり・くりさがりを 1つずつ(わける → うつす → あわせる) ---------- */
const CELL = 40;
const FW = CELL * 5;
const GAP = 24;
function cellXY(frame: number, i: number): [number, number] {
  return [6 + frame * (FW + GAP) + (i % 5) * CELL + CELL / 2, 6 + Math.floor(i / 5) * CELL + CELL / 2];
}
function Frames({ children, labels }: { children: React.ReactNode; labels?: [string, string] }) {
  const W = 12 + FW * 2 + GAP;
  const H = 12 + CELL * 2 + (labels ? 34 : 0);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} style={{ maxWidth: "100%", height: "auto", display: "block" }} aria-hidden="true">
      {[0, 1].map((f) =>
        Array.from({ length: 10 }, (_, i) => {
          const [x, y] = cellXY(f, i);
          return <rect key={`${f}-${i}`} x={x - CELL / 2} y={y - CELL / 2} width={CELL} height={CELL} fill="#fff" stroke={INK} strokeWidth={2} />;
        }),
      )}
      {children}
      {labels && labels.map((t, f) => (
        <text key={f} x={6 + f * (FW + GAP) + FW / 2} y={12 + CELL * 2 + 24} textAnchor="middle" fontSize={22} fontWeight={900} fill={INK} className="pl-pop">{t}</text>
      ))}
    </svg>
  );
}
const dotStyle = (x: number, y: number, delay = 0): React.CSSProperties => ({
  transform: `translate(${x}px, ${y}px)`,
  transition: `transform 650ms cubic-bezier(.22,1,.36,1) ${delay}ms, opacity 300ms ${delay}ms`,
});

function Make10Play({ a, b }: { a: number; b: number }) {
  const need = 10 - a;
  const rest = b - need;
  const [stage, setStage] = useState(0);
  useStepPartDone(stage >= 3);
  const lines: [CharacterId, Face, string][] = [
    ["harasensei", "normal", `${a}と ${b}。ひだりの わくは あと ${need}で いっぱいに なるね。`],
    ["noppy", "think", `${b}を ${need}と ${rest}に わけたよ。きいろの わくの ${need}こを うごかそう。`],
    ["harasensei", "happy", `${need}こ うつしたら、ひだりの わくが いっぱい。10に なった!`],
    ["hinopon", "happy", `10と ${rest}で ${10 + rest}。${a}\u00a0+\u00a0${b}\u00a0=\u00a0${10 + rest} ぽん!`],
  ];
  const btn = [`${b}を ${need}と ${rest}に わける`, `${need}こ うつす`, "あわせて かぞえる"];
  return (
    <div className="pl">
      <Frames labels={stage >= 3 ? ["10", String(rest)] : undefined}>
        {Array.from({ length: a }, (_, i) => {
          const [x, y] = cellXY(0, i);
          return <circle key={`a${i}`} r={14} cx={0} cy={0} fill={C1} stroke={INK} strokeWidth={2} style={dotStyle(x, y)} />;
        })}
        {Array.from({ length: b }, (_, i) => {
          const moving = i < need;
          // うつす ものは ひだりの わくの あいた ところへ、のこりは 右の わくの はじめに つめる
          const [x, y] = stage >= 2 ? (moving ? cellXY(0, a + i) : cellXY(1, i - need)) : cellXY(1, i);
          return (
            <g key={`b${i}`} style={dotStyle(x, y, moving ? i * 120 : 0)}>
              {moving && stage === 1 && <circle r={18} fill="none" stroke="#f6c822" strokeWidth={5} className="pl-pop" />}
              <circle r={14} fill={C2} stroke={INK} strokeWidth={2} />
            </g>
          );
        })}
      </Frames>
      <div className="pl-ctrl">
        {stage < 3 && <button type="button" className="pl-btn wide" onClick={() => setStage((v) => v + 1)}>{btn[stage]}</button>}
        <button type="button" className="pl-btn wide ghost" onClick={() => setStage(0)} disabled={stage === 0}>はじめから</button>
      </div>
      <Line who={lines[stage][0]} face={lines[stage][1]}>{lines[stage][2]}</Line>
    </div>
  );
}

function Break10Play({ n, minus }: { n: number; minus: number }) {
  const ones = n - 10;
  const left = 10 - minus;
  const [stage, setStage] = useState(0);
  useStepPartDone(stage >= 3);
  const lines: [CharacterId, Face, string][] = [
    ["harasensei", "normal", `${n}は 10と ${ones}。${n}\u00a0-\u00a0${minus}を かんがえよう。`],
    ["noppy", "think", `ばらの ${ones}からは ${minus}を とれないね…。`],
    ["harasensei", "normal", `だから 10の わくから ${minus}を とる。のこりは ${left}。`],
    ["hinopon", "happy", `のこった ${left}と ばらの ${ones}を あわせて ${left + ones}。${n}\u00a0-\u00a0${minus}\u00a0=\u00a0${left + ones} ぽん!`],
  ];
  const btn = ["ばらから とれる?", `10から ${minus}を とる`, "のこりを あわせる"];
  return (
    <div className="pl">
      <Frames labels={stage >= 3 ? [String(left), String(ones)] : undefined}>
        {Array.from({ length: 10 }, (_, i) => {
          const [x, y] = cellXY(0, i);
          const taken = stage >= 2 && i >= left;
          return (
            <g key={`a${i}`} style={dotStyle(x, y)}>
              <circle r={14} fill={taken ? "#fff" : C1} stroke={INK} strokeWidth={2} strokeDasharray={taken ? "4 3" : undefined} style={{ transition: `fill 250ms ${(i - left) * 110}ms` }} />
              {taken && <path d="M-9 -9L9 9M9 -9L-9 9" stroke={C2} strokeWidth={3.5} strokeLinecap="round" className="pl-pop" style={{ animationDelay: `${(i - left) * 110}ms` }} />}
            </g>
          );
        })}
        {Array.from({ length: ones }, (_, i) => {
          const [x, y] = cellXY(1, i);
          return (
            <g key={`b${i}`} style={dotStyle(x, y)}>
              {stage === 1 && <circle r={18} fill="none" stroke="#f6c822" strokeWidth={5} className="pl-pop" />}
              <circle r={14} fill={C2} stroke={INK} strokeWidth={2} />
            </g>
          );
        })}
      </Frames>
      <div className="pl-ctrl">
        {stage < 3 && <button type="button" className="pl-btn wide" onClick={() => setStage((v) => v + 1)}>{btn[stage]}</button>}
        <button type="button" className="pl-btn wide ghost" onClick={() => setStage(0)} disabled={stage === 0}>はじめから</button>
      </div>
      <Line who={lines[stage][0]} face={lines[stage][1]}>{lines[stage][2]}</Line>
    </div>
  );
}

export default function Play({ w }: { w: PlayW }) {
  switch (w.k) {
    case "array": return <ArrayPlay a={w.a} b={w.b} max={w.max} />;
    case "place": return <PlacePlay start={w.start} max={w.max} />;
    case "frac": return <FracPlay d={w.d} shape={w.shape} />;
    case "hissan": return <HissanPlay a={w.a} b={w.b} op={w.op} />;
    case "measure": return <MeasurePlay mm={w.mm} />;
    case "split": return <SplitPlay n={w.n} />;
    case "hide": return <HidePlay n={w.n} show={w.show} />;
    case "fill": return <FillPlay n={w.n} />;
    case "mul": return <MulPlay a={w.a} b={w.b} />;
    case "protractor": return <ProtractorPlay deg={w.deg} />;
    case "share": return <SharePlay n={w.n} d={w.d} icon={w.icon} />;
    case "kubaru": return <KubaruPlay who={w.who} item={w.item} n={w.n} />;
    case "deci": return <DeciPlay max={w.max} />;
    case "circle": return <CirclePlay />;
    case "make10": return <Make10Play a={w.a} b={w.b} />;
    case "break10": return <Break10Play n={w.n} minus={w.minus} />;
    case "graph": return <GraphPlay items={w.items} who={w.who} dots={w.dots} table={w.table} />;
    case "taishou": return <Taishou mode={w.mode} shapes={w.shapes} />;
    case "nenshou": return <Nenshou mode={w.mode} />;
    case "karada": return <Karada mode={w.mode} />;
    case "shop": return <ShopPlay mode={w.mode} buy={w.buy} sell={w.sell} item={w.item} />;
    case "kaimono": return <KaimonoPlay money={w.money} items={w.items} />;
    case "chokin": return <ChokinPlay per={w.per} goal={w.goal} />;
    case "ginko": return <GinkoPlay start={w.start} rate={w.rate} years={w.years} />;
    case "hiyou": return <HiyouPlay gain={w.gain} costs={w.costs} />;
    case "nedan": return <NedanPlay item={w.item} icon={w.icon} base={w.base} />;
    case "koukan": return <KoukanPlay />;
    case "mawaru": return <MawaruPlay />;
    case "yosan": return <YosanPlay total={w.total} />;
    case "otoku": return <OtokuPlay price={w.price} />;
    case "kensaku": return <KensakuPlay words={w.words} pages={w.pages} notes={w.notes} start={w.start} />;
    case "ayashii": return <AyashiiPlay from={w.from} lines={w.lines} noun={w.noun} done={w.done} />;
    case "kiritori": return <KiritoriPlay items={w.items} from={w.from} to={w.to} cut={w.cut} full={w.full} />;
    case "kimochi": return <KimochiPlay text={w.text} more={w.more} />;
    case "kopii": return <KopiiPlay text={w.text} />;
    case "osusume": return <OsusumePlay />;
    case "kakin": return <KakinPlay price={w.price} max={w.max} />;
  }
}
