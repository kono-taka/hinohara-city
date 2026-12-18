"use client";

import { useOtoWhen } from "./Oto";
import { useState } from "react";
import TalkIcon from "./TalkIcon";
import type { CharacterId, Face } from "@/lib/hinopon/art";
import { bun } from "./bun";

/*
 * 対称な 図形(6年)を、うごきで 見る。
 * sen = まん中の 線で 2つに おる(線対称)。ten = まん中の 点を 中心に 180° まわす(点対称)。
 * jiku = 正方形・正三角形に 対称の 軸を 1本ずつ かく。
 * 1つの 図で 新しい 考え方は 1つ(編纂方針 3)。おる・まわすは ボタンを おした ときだけ うごく(自分の ペース)。
 */

const C1 = "#3a5bff";
const C1S = "#dfe5ff";
const C2 = "#ff5a4e";
const INK = "#1e2246";

type Pt = [number, number];
export type TaishouShape = "nitouhen" | "heikou";

const NAME: Record<TaishouShape, string> = { nitouhen: "二等辺{にとうへん}三角形{さんかくけい}", heikou: "平行{へいこう}四辺形{しへんけい}" };
const PLAIN: Record<TaishouShape, string> = { nitouhen: "二等辺三角形", heikou: "平行四辺形" };
const PTS: Record<TaishouShape, Pt[]> = {
  nitouhen: [[100, 22], [160, 168], [40, 168]],
  heikou: [[75, 45], [175, 45], [125, 145], [25, 145]],
};
/** おり目(x)と 中心 */
const AX = 100;
const CX = 100, CY = 95;
/** 線対称で 重なる 点 / 点対称で 重なる 点 */
const PAIR_SEN: [Pt, Pt] = [[130, 95], [70, 95]];
const PAIR_TEN: [Pt, Pt] = [[175, 45], [25, 145]];
/** その形が 線対称か・点対称か */
const FITS = { sen: { nitouhen: true, heikou: false }, ten: { nitouhen: false, heikou: true } } as const;

const d = (p: Pt[]) => `M${p.map(([x, y]) => `${x} ${y}`).join("L")}Z`;

function Line({ who, face = "normal", children }: { who: CharacterId; face?: Face; children: string }) {
  return (
    <p className="pl-say" aria-live="polite">
      <TalkIcon key={`${who}${face}`} id={who} face={face} size={40} />
      <span>{bun(children)}</span>
    </p>
  );
}

function Pick({ shapes, value, set }: { shapes: TaishouShape[]; value: TaishouShape; set: (s: TaishouShape) => void }) {
  if (shapes.length < 2) return null;
  return (
    <div className="pl-ctrl" role="group" aria-label="形をえらぶ">
      {shapes.map((s) => (
        <button key={s} type="button" className={`pl-btn wide pl-ts-pick${s === value ? " on" : ""}`} aria-pressed={s === value} onClick={() => set(s)}>
          {bun(NAME[s])}
        </button>
      ))}
    </div>
  );
}

function Dot({ p, c = C2 }: { p: Pt; c?: string }) {
  return <circle cx={p[0]} cy={p[1]} r={6} fill={c} stroke="#fff" strokeWidth={2} />;
}

/* ---------- 線対称: おる ---------- */
function Oru({ shapes }: { shapes: TaishouShape[] }) {
  const [shape, setShape] = useState(shapes[0]);
  const [stage, setStage] = useState(0); // 0 ひらいて いる 1 おった 2 重なる 点
  const fit = FITS.sen[shape];
  useOtoWhen(stage === 1 && fit);
  const p = PTS[shape];
  const choose = (s: TaishouShape) => { setShape(s); setStage(0); };
  const folded = stage === 1; // 重なる 点は ひらいて 見せる
  const [a, b] = PAIR_SEN;
  return (
    <div className="pl">
      <Pick shapes={shapes} value={shape} set={choose} />
      <svg viewBox="0 0 200 190" width="100%" style={{ maxWidth: 300 }} role="img" aria-label={`${PLAIN[shape]}を まん中の 線で おる`}>
        <defs>
          <clipPath id="ts-l"><rect x={0} y={0} width={AX} height={190} /></clipPath>
          <clipPath id="ts-r"><rect x={AX} y={0} width={200 - AX} height={190} /></clipPath>
        </defs>
        {/* 左の 半分(うごかない) */}
        <path d={d(p)} clipPath="url(#ts-l)" fill={C1S} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
        {/* 右の 半分。おり目で うらがえって 左に 重なる */}
        <g className="pl-ts-fold" style={{ transformOrigin: `${AX}px 0px`, transform: folded ? "scaleX(-1)" : "none" }}>
          <path d={d(p)} clipPath="url(#ts-r)" className="pl-ts-flap" fill={folded ? C2 : C1S} fillOpacity={folded ? 0.45 : 1} stroke={folded ? C2 : INK} strokeWidth={2.5} strokeLinejoin="round" />
        </g>
        <line x1={AX} y1={8} x2={AX} y2={182} stroke={INK} strokeWidth={2} strokeDasharray="6 5" />
        {stage === 2 && (
          <g className="pl-pop">
            <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={C2} strokeWidth={3} />
            <path d={`M${AX} ${a[1] - 10}h10v10`} fill="none" stroke={INK} strokeWidth={2} />
            <Dot p={a} />
            <Dot p={b} />
            <text x={AX + 6} y={18} fontSize={13} fontWeight={800} fill={INK}>対称の軸</text>
          </g>
        )}
      </svg>
      <div className="pl-ctrl">
        {stage === 0 && <button type="button" className="pl-btn wide" onClick={() => setStage(1)}>2つにおる</button>}
        {stage === 1 && fit && <button type="button" className="pl-btn wide" onClick={() => setStage(2)}>重なる点を見る</button>}
        <button type="button" className="pl-btn wide ghost" onClick={() => setStage(0)} disabled={stage === 0}>ひらく</button>
      </div>
      {stage === 0 ? (
        <Line who="harasensei">{`点線{てんせん}でおって、両側{りょうがわ}がぴったり重{かさ}なるか、ためしてみよう。`}</Line>
      ) : stage === 1 && fit ? (
        <Line who="noppy" face="surprise">{`ぴったり重{かさ}なった! ${NAME[shape]}は線対称{せんたいしょう}だ。`}</Line>
      ) : stage === 1 ? (
        <Line who="noppy" face="think">{`はみ出した。${NAME[shape]}は、おっても重{かさ}ならないね。`}</Line>
      ) : (
        <Line who="harasensei">{`重{かさ}なる点{てん}を結{むす}ぶ直線{ちょくせん}は、対称{たいしょう}の軸{じく}と垂直{すいちょく}に交{まじ}わる。`}</Line>
      )}
    </div>
  );
}

/* ---------- 点対称: 180° まわす ---------- */
function Mawasu({ shapes }: { shapes: TaishouShape[] }) {
  const [shape, setShape] = useState(shapes[0]);
  const [stage, setStage] = useState(0); // 0 もとの 形 1 まわした 2 重なる 点
  const fit = FITS.ten[shape];
  useOtoWhen(stage === 1 && fit);
  const p = PTS[shape];
  const choose = (s: TaishouShape) => { setShape(s); setStage(0); };
  const turned = stage >= 1;
  const [a, b] = PAIR_TEN;
  return (
    <div className="pl">
      <Pick shapes={shapes} value={shape} set={choose} />
      <svg viewBox="0 0 200 190" width="100%" style={{ maxWidth: 300 }} role="img" aria-label={`${PLAIN[shape]}を 点を 中心に 180°まわす`}>
        {/* もとの 形(うごかない) */}
        <path d={d(p)} fill={C1S} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" strokeDasharray={turned ? "6 5" : undefined} />
        {/* まわす 形 */}
        <g className="pl-ts-turn" style={{ transformOrigin: `${CX}px ${CY}px`, transform: turned ? "rotate(180deg)" : "none" }}>
          <path d={d(p)} className="pl-ts-flap" fill={turned ? C2 : C1S} fillOpacity={turned ? 0.45 : 1} stroke={turned ? C2 : INK} strokeWidth={2.5} strokeLinejoin="round" />
        </g>
        {stage === 2 && (
          <g className="pl-pop">
            <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={C2} strokeWidth={3} />
            <Dot p={a} />
            <Dot p={b} />
            <text x={CX + 10} y={CY + 22} fontSize={13} fontWeight={800} fill={INK}>対称の中心</text>
          </g>
        )}
        <circle cx={CX} cy={CY} r={5} fill={INK} />
      </svg>
      <div className="pl-ctrl">
        {stage === 0 && <button type="button" className="pl-btn wide" onClick={() => setStage(1)}>180°まわす</button>}
        {stage === 1 && fit && <button type="button" className="pl-btn wide" onClick={() => setStage(2)}>重なる点を見る</button>}
        <button type="button" className="pl-btn wide ghost" onClick={() => setStage(0)} disabled={stage === 0}>もどす</button>
      </div>
      {stage === 0 ? (
        <Line who="harasensei">{`まん中の点{てん}を中心{ちゅうしん}にして、180°回{まわ}してみよう。`}</Line>
      ) : stage === 1 && fit ? (
        <Line who="noppy" face="surprise">{`もとの形{かたち}にぴったり重{かさ}なった! ${NAME[shape]}は点対称{てんたいしょう}だ。`}</Line>
      ) : stage === 1 ? (
        <Line who="noppy" face="think">{`さかさまになって、もとの形{かたち}からはみ出した。${NAME[shape]}は点対称{てんたいしょう}ではないね。`}</Line>
      ) : (
        <Line who="harasensei">{`重{かさ}なる点{てん}を結{むす}ぶ直線{ちょくせん}は、対称{たいしょう}の中心{ちゅうしん}を通{とお}る。`}</Line>
      )}
    </div>
  );
}

/* ---------- 対称の 軸を かく ---------- */
const SQ: Pt[] = [[45, 40], [155, 40], [155, 150], [45, 150]];
const TRI: Pt[] = [[100, 22], [165, 134.6], [35, 134.6]];
const ext = (p: Pt, q: Pt, k = 14): [Pt, Pt] => {
  const dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy);
  return [[p[0] - (dx / l) * k, p[1] - (dy / l) * k], [q[0] + (dx / l) * k, q[1] + (dy / l) * k]];
};
const mid = (p: Pt, q: Pt): Pt => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
const JIKU = {
  seihoukei: { name: "正方形{せいほうけい}", plain: "正方形", pts: SQ, axes: [ext([100, 40], [100, 150]), ext([45, 95], [155, 95]), ext(SQ[0], SQ[2]), ext(SQ[1], SQ[3])] },
  seisankaku: { name: "正{せい}三角形{さんかくけい}", plain: "正三角形", pts: TRI, axes: TRI.map((v, i) => ext(v, mid(TRI[(i + 1) % 3], TRI[(i + 2) % 3]))) },
};

function Jiku() {
  const [kind, setKind] = useState<keyof typeof JIKU>("seihoukei");
  const [n, setN] = useState(0);
  const s = JIKU[kind];
  const all = n === s.axes.length;
  return (
    <div className="pl">
      <div className="pl-ctrl" role="group" aria-label="形をえらぶ">
        {(Object.keys(JIKU) as (keyof typeof JIKU)[]).map((k) => (
          <button key={k} type="button" className={`pl-btn wide pl-ts-pick${k === kind ? " on" : ""}`} aria-pressed={k === kind} onClick={() => { setKind(k); setN(0); }}>
            {bun(JIKU[k].name)}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 200 190" width="100%" style={{ maxWidth: 300 }} role="img" aria-label={`${s.plain}と 対称の 軸 ${n}本`}>
        <path d={d(s.pts)} fill={C1S} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
        {s.axes.slice(0, n).map(([p, q], i) => (
          <line key={`${kind}${i}`} className="pl-draw" pathLength={1} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={C1} strokeWidth={3} strokeLinecap="round" />
        ))}
      </svg>
      <p className="pl-eq">対称の軸 {n}本</p>
      <div className="pl-ctrl">
        <button type="button" className="pl-btn wide" onClick={() => setN((v) => v + 1)} disabled={all}>軸を1本かく</button>
        <button type="button" className="pl-btn wide ghost" onClick={() => setN(0)} disabled={n === 0}>けす</button>
      </div>
      {all ? (
        <Line who="noppy" face="surprise">{`${s.name}の対称{たいしょう}の軸{じく}は、ぜんぶで${s.axes.length}本だ!`}</Line>
      ) : (
        <Line who="harasensei">{`おってぴったり重{かさ}なる線{せん}は、何本{なんぼん}あるかな。`}</Line>
      )}
    </div>
  );
}

export default function Taishou({ mode, shapes = ["nitouhen", "heikou"] }: { mode: "sen" | "ten" | "jiku"; shapes?: TaishouShape[] }) {
  if (mode === "jiku") return <Jiku />;
  return mode === "sen" ? <Oru shapes={shapes} /> : <Mawasu shapes={shapes} />;
}
