"use client";

import { useState } from "react";
import { CharacterIcon } from "@/components/hinopon/Character";
import { Illust } from "@/components/manabi/Illust";
import type { CharacterId, Face } from "@/lib/hinopon/art";
import type { PlayW } from "@/lib/manabi/types";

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
      <CharacterIcon id={who} face={face} size={40} label="" />
      <span>{children}</span>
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
    if (d === 1 && o === 9) setMsg("1が 10こ そろった! 10の ぼう 1本に まとめたよ。");
    else if (d === 10 && t === 9) setMsg("10が 10本 そろった! 100の いた 1まいに まとめたよ。");
    else setMsg(null);
    setN(next);
  };
  return (
    <div className="pl">
      <div className="pl-place">
        {[
          ["百の位", h, "h"],
          ["十の位", t, "t"],
          ["一の位", o, "o"],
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
      <Line who="harasensei">{n === 0 ? "おなじ 大きさに わけた ピースを タッチして、色を ぬろう。" : `${d}こに わけた ${n}こぶんで「${d}分の${n}」。`}</Line>
    </div>
  );
}

/* ---------- ひっ算を 1つずつ ---------- */
function HissanPlay({ a, b, op }: { a: number; b: number; op: "+" | "-" }) {
  const [step, setStep] = useState(0);
  const ao = a % 10, at = Math.floor(a / 10), bo = b % 10, bt = Math.floor(b / 10);
  const plus = op === "+";
  const carry = plus ? ao + bo >= 10 : ao < bo;
  const ro = plus ? (ao + bo) % 10 : (ao + (carry ? 10 : 0) - bo);
  const rt = plus ? at + bt + (carry ? 1 : 0) : at - (carry ? 1 : 0) - bt;
  const result = plus ? a + b : a - b;
  const lines = [
    "位を たてに そろえて 書いたよ。けいさんは 一の位から。",
    plus
      ? carry ? `一の位: ${ao} + ${bo} = ${ao + bo}。${ro}を 書いて、10は 十の位へ 1 くり上げる。` : `一の位: ${ao} + ${bo} = ${ro}。`
      : carry ? `一の位: ${ao} - ${bo} は ひけない。十の位から 10 かりて ${ao + 10} - ${bo} = ${ro}。` : `一の位: ${ao} - ${bo} = ${ro}。`,
    plus
      ? `十の位: ${at} + ${bt}${carry ? " + 1(くり上げ)" : ""} = ${rt}。`
      : `十の位: ${carry ? `${at} から 1 へって ${at - 1}。` : ""}${carry ? at - 1 : at} - ${bt} = ${rt}。`,
    `こたえは ${result}。`,
  ];
  const cw = 56;
  const cell = (x: number, y: number, v: string | number, color = INK, size = 34) => (
    <text x={x} y={y} textAnchor="middle" fontSize={size} fontWeight={900} fill={color}>{v}</text>
  );
  const x1 = 60 + cw, x0 = 60 + cw * 2;
  return (
    <div className="pl">
      <svg viewBox="0 0 240 210" width="100%" style={{ maxWidth: 260 }} role="img" aria-label={`${a} ${op} ${b} の ひっ算`}>
        <rect x={x1 - cw / 2} y={6} width={cw} height={196} fill={step === 2 ? "#fff3c4" : "none"} rx={8} />
        <rect x={x0 - cw / 2} y={6} width={cw} height={196} fill={step === 1 ? "#fff3c4" : "none"} rx={8} />
        {cell(x1, 64, at)}
        {cell(x0, 64, ao)}
        {cell(30, 124, op)}
        {cell(x1, 124, bt || "")}
        {cell(x0, 124, bo)}
        <line x1={20} x2={220} y1={142} y2={142} stroke={INK} strokeWidth={3} />
        {step >= 1 && carry && plus && cell(x1 - 18, 100, 1, C2, 18)}
        {step >= 1 && carry && !plus && (
          <g>
            <line x1={x1 - 14} y1={70} x2={x1 + 14} y2={36} stroke={C2} strokeWidth={3} />
            {cell(x1 + 18, 30, at - 1, C2, 18)}
            {cell(x0 + 20, 30, 10, C2, 16)}
          </g>
        )}
        {step >= 1 && cell(x0, 190, ro, C1)}
        {step >= 2 && rt > 0 && cell(x1, 190, rt, C1)}
      </svg>
      <div className="pl-ctrl">
        <button type="button" className="pl-btn wide ghost" onClick={() => setStep(0)} disabled={step === 0}>はじめから</button>
        <button type="button" className="pl-btn wide" onClick={() => setStep((s) => Math.min(3, s + 1))} disabled={step === 3}>つぎへ</button>
      </div>
      <Line who={step === 3 ? "hinopon" : "harasensei"} face={step === 3 ? "happy" : "normal"}>{lines[step]}</Line>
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
      <div className="pl-shop" role="img" aria-label={step === 0 ? `${item}は農家にある` : step === 1 ? `お店が ${buy}円はらって ${item}をしいれた` : `買う人が ${sell}円はらって ${item}を買った`}>
        {who.map((w, i) => (
          <div key={w.name} className={`pl-shop-who${i === 1 ? " shop" : ""}`}>
            <span className="pl-shop-ic"><Illust name={w.icon} size={44} /></span>
            <b>{w.name}</b>
            <span className="pl-shop-item">{at === i && <span className="pl-pop"><Illust name="apple" size={34} /></span>}</span>
          </div>
        ))}
        <div className={`pl-shop-lane a${step >= 1 ? " on" : ""}`}><span className="goods">{item} →</span><span className="money">← {buy}円</span></div>
        <div className={`pl-shop-lane b${step >= 2 ? " on" : ""}`}><span className="goods">{item} →</span><span className="money">← {sell}円</span></div>
      </div>
      <div className="pl-ctrl">
        {step === 0 && <button type="button" className="pl-btn wide" onClick={() => setStep(1)}>しいれる</button>}
        {step === 1 && <button type="button" className="pl-btn wide" onClick={() => setStep(2)}>売る</button>}
        {step === 2 && <button type="button" className="pl-btn wide ghost" onClick={() => setStep(0)}>はじめから</button>}
      </div>
      {step === 0 && <Line who="harasensei">お店のたなはからっぽ。売る{item}がないね。「しいれる」をおしてみよう。</Line>}
      {step === 1 && <Line who="harasensei">お店は農家に{buy}円はらって、{item}を先に買ってきた。これを「しいれる」というよ。</Line>}
      {step === 2 && <Line who="noppy" face="surprise">お店は{buy}円はらって、{sell}円もらった! もらったお金のほうが多いね。</Line>}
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
      <div className="pl-tape" role="img" aria-label={`売るねだん ${sell}円のうち、しいれたぶん ${buy}円、もうけ ${mouke}円`}>
        <div className="pl-tape-row">
          <small>売るねだん</small>
          <div className="pl-tape-bar">
            <span className="buy" style={{ width: pct(buy) }}>{buy >= 30 && `${buy}円`}</span>
            <span className="gain" style={{ width: pct(mouke) }}>{mouke >= 30 && `${mouke}円`}</span>
          </div>
        </div>
        <div className="pl-tape-key"><span className="buy" />しいれたぶん<span className="gain" />もうけ</div>
      </div>
      <p className="pl-eq"><b>{sell} − {buy} = {mouke}</b></p>
      <p className="pl-sub">{item}1このもうけは{mouke}円</p>
      <div className="pl-ctrl">
        <Stepper10 label="しいれたねだん" value={buy} set={setBuy} min={10} max={max - 10} />
        <Stepper10 label="売るねだん" value={sell} set={setSell} min={buy} max={max} />
      </div>
      {mouke === 0 ? (
        <Line who="noppy" face="worried">しいれたねだんとおなじで売ると、もうけは0円。お店の人はこまるね。</Line>
      ) : (
        <Line who="harasensei">売るねだんからしいれたねだんをひいたのこりが、もうけだよ。</Line>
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

export default function Play({ w }: { w: PlayW }) {
  switch (w.k) {
    case "array": return <ArrayPlay a={w.a} b={w.b} max={w.max} />;
    case "place": return <PlacePlay start={w.start} max={w.max} />;
    case "frac": return <FracPlay d={w.d} shape={w.shape} />;
    case "hissan": return <HissanPlay a={w.a} b={w.b} op={w.op} />;
    case "measure": return <MeasurePlay mm={w.mm} />;
    case "split": return <SplitPlay n={w.n} />;
    case "hide": return <HidePlay n={w.n} show={w.show} />;
    case "shop": return <ShopPlay mode={w.mode} buy={w.buy} sell={w.sell} item={w.item} />;
  }
}
