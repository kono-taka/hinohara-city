"use client";

import { useEffect, useRef, useState } from "react";

/*
 * はしる フォームの おてほん(よこから みた 1しゅうき)
 *
 * 動きは 次の 指導資料の ポイントに あわせた:
 *  - 日本陸上競技連盟『中学校部活動における陸上競技指導の手引き』(短距離走)
 *      上体は まっすぐ立てて前を向く/母指球で接地し、ブレーキを かけない/
 *      スイング脚は 後ろから引きつけて曲げ、大腿を水平近くまで 素早く前へ/肩はリラックスし腕は後ろへ速く振る
 *  - NSW州 Munch & Move「Run」: 腕は脚と反対に、ひじを曲げて振る/浮いている脚の ひざは約90度/両足が浮く瞬間がある
 *  - Active for Life「Teach kids to sprint」: ひじ90度、手は「こしから くち(ほっぺ)まで」、頭は動かさない
 * 1年生向けに、からだの比率は こども(あたまが 大きめ)にしている。
 */

export type RunFocus = "eyes" | "arms" | "knee" | "foot" | "goal";

const INK = "#1e2246";
const HI = "#ff5a4e";
const SOFT = "#c9c4b8";
const rad = (d: number) => (d * Math.PI) / 180;

/* 1しゅうきの あし(φ, もも, ひざの まがり)。もも: 下向き0°、まえが プラス。ひざ: 0°で まっすぐ */
const LEG: [number, number, number][] = [
  [0.0, 8, 118], // ける のを おえて、かかとを おしりへ ひきつける
  [0.14, 48, 108],
  [0.26, 72, 88], // ももが 水平ちかく(ハイニー)
  [0.38, 38, 30], // したへ ふりおろす
  [0.46, 12, 16], // からだの ま下に 母指球で せっち
  [0.6, -12, 26], // ささえる(ひざは つぶさない)
  [0.74, -32, 12], // うしろへ けりだす(あしが のびる)
  [0.87, -16, 86],
  [1.0, 8, 118],
];

function lerpKeys(keys: [number, number, number][], ph: number): [number, number] {
  let i = 0;
  while (i < keys.length - 2 && ph > keys[i + 1][0]) i++;
  const [a0, ta, ka] = keys[i];
  const [b0, tb, kb] = keys[i + 1];
  const f = (ph - a0) / (b0 - a0);
  const e = 0.5 - Math.cos(f * Math.PI) / 2; // なめらかに
  return [ta + (tb - ta) * e, ka + (kb - ka) * e];
}

/** 角度(下向き0°、まえ=みぎが プラス)と ながさで、さきの てんを もとめる */
const to = (x: number, y: number, deg: number, len: number) => [x + len * Math.sin(rad(deg)), y + len * Math.cos(rad(deg))] as const;

function pose(ph: number) {
  const LEAN = 6; // 上体は ほぼ まっすぐ(すこし まえ)
  const [th1, k1] = lerpKeys(LEG, ph % 1);
  const [th2, k2] = lerpKeys(LEG, (ph + 0.5) % 1);
  // うでは はんたいの あしと いっしょに まえへ。ひじは 90°ちかく
  const arm = (thOpp: number) => {
    const ua = (thOpp - 18) * 0.95; // じょうわん(まえが プラス)
    const elbow = 82 + Math.max(0, -ua) * 0.35; // うしろで すこし ひらく
    return [ua, ua + elbow] as const;
  };
  return { LEAN, th1, k1, th2, k2, a1: arm(th2), a2: arm(th1) };
}

const L = { torso: 40, thigh: 31, shin: 31, foot: 11, ua: 21, fa: 20, head: 15 };

function figure(ph: number, hipX: number, ground: number) {
  const p = pose(ph);
  // あしの さきを もとめて、いちばん したの あしを じめんに つける(はしるときの 上下の ゆれも これで 出る)
  const leg = (th: number, k: number, hx: number, hy: number) => {
    const knee = to(hx, hy, th, L.thigh);
    const shinDeg = th - k;
    const ankle = to(knee[0], knee[1], shinDeg, L.shin);
    const toe = to(ankle[0], ankle[1], shinDeg + 100, L.foot);
    return { knee, ankle, toe };
  };
  const t1 = leg(p.th1, p.k1, 0, 0);
  const t2 = leg(p.th2, p.k2, 0, 0);
  const low = Math.max(t1.ankle[1], t1.toe[1], t2.ankle[1], t2.toe[1]);
  // りょうあしが うく しゅんかん(ももが いれかわる ところ)で すこし うかせる
  const flight = 3 * Math.max(0, Math.cos(rad(((ph * 2) % 1) * 360 - 0)));
  const hipY = ground - 2 - low - flight;
  const hip = [hipX, hipY] as const;
  const legA = leg(p.th1, p.k1, hip[0], hip[1]);
  const legB = leg(p.th2, p.k2, hip[0], hip[1]);
  const sh = to(hip[0], hip[1], 180 - p.LEAN, L.torso);
  const neck = to(hip[0], hip[1], 180 - p.LEAN, L.torso + 6);
  const head = to(hip[0], hip[1], 180 - p.LEAN, L.torso + 6 + L.head);
  const arm = ([ua, fa]: readonly [number, number]) => {
    const el = to(sh[0], sh[1], ua, L.ua);
    const hand = to(el[0], el[1], fa, L.fa);
    return { el, hand, ua, fa };
  };
  return { p, hip, sh, neck, head, legA, legB, armA: arm(p.a1), armB: arm(p.a2) };
}

const seg = (pts: readonly (readonly [number, number])[]) => "M" + pts.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(" L");

export default function Runner({ focus, label }: { focus?: RunFocus; label: string }) {
  const [t, setT] = useState(0.26);
  const [slow, setSlow] = useState(false);
  const [paused, setPaused] = useState(false);
  const last = useRef<number | null>(null);
  const slowRef = useRef(slow);
  useEffect(() => {
    slowRef.current = slow;
  }, [slow]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || paused) return;
    let raf = 0;
    const tick = (now: number) => {
      if (last.current !== null) {
        const dt = (now - last.current) / 1000;
        setT((x) => x + dt * (slowRef.current ? 0.32 : 1.35)); // 1びょうに やく 1.35ほ(ふたあし)
      }
      last.current = now;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      last.current = null;
    };
  }, [paused]);

  const W = 320;
  const H = 210;
  const G = 178;
  const hipX = 150;
  const f = figure(t % 1, hipX, G);
  const near = f.legA; // てまえの あし
  const far = f.legB;
  const hiArm = focus === "arms";
  const hiLeg = focus === "knee" || focus === "foot";
  const scroll = (t * 64) % 32;
  const goalX = focus === "goal" ? W - (((t * 64) % 420) - 60) : null;

  // ひじの かくど マーク(てまえの うで)
  const elbowMark = () => {
    const { el, ua, fa } = f.armA;
    const a = to(el[0], el[1], ua + 180, 9);
    const b = to(el[0], el[1], fa, 9);
    const c = [a[0] + b[0] - el[0], a[1] + b[1] - el[1]] as const;
    return <path d={seg([a, c, b])} fill="none" stroke={HI} strokeWidth={2} />;
  };

  return (
    <figure className="rn">
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={label}>
        {/* じめん */}
        <path d={`M0 ${G} H${W}`} stroke={INK} strokeWidth={2.5} />
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d={`M${i * 32 - scroll} ${G + 10} h14`} stroke={SOFT} strokeWidth={3} strokeLinecap="round" />
        ))}
        {goalX !== null && (
          <g>
            <path d={`M${goalX} ${G} V${G - 120}`} stroke={INK} strokeWidth={3} />
            <path d={`M${goalX} ${G - 120} h26 l-6 9 l6 9 h-26z`} fill={HI} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
            <text x={goalX + 4} y={G + 26} fontSize={12} fontWeight={900} fill={INK}>ゴール</text>
          </g>
        )}
        {focus === "eyes" && (
          <g>
            <path d={`M${f.head[0] + 10} ${f.head[1] - 2} L${W - 6} ${f.head[1] - 2}`} stroke={HI} strokeWidth={2.5} strokeDasharray="6 6" />
            <path d={`M${W - 14} ${f.head[1] - 9} l8 7 l-8 7`} fill="none" stroke={HI} strokeWidth={2.5} strokeLinecap="round" />
            <path d={`M20 ${G - 128} H${W - 20}`} stroke={SOFT} strokeWidth={1.5} strokeDasharray="3 5" />
          </g>
        )}
        {focus === "knee" && (
          <path d={`M${f.hip[0] - 10} ${f.hip[1]} H${f.hip[0] + 60}`} stroke={HI} strokeWidth={2} strokeDasharray="5 5" />
        )}
        {focus === "foot" && (
          <path d={`M${f.hip[0]} ${f.hip[1]} V${G}`} stroke={HI} strokeWidth={2} strokeDasharray="5 5" />
        )}

        {/* おくの うで・あし(うすく) */}
        <path d={seg([f.sh, f.armB.el, f.armB.hand])} className={`rn-limb far ${hiArm ? "hi" : ""}`} />
        <path d={seg([f.hip, far.knee, far.ankle, far.toe])} className={`rn-limb far ${hiLeg ? "hi" : ""}`} />
        {/* からだ */}
        <path d={seg([f.hip, f.sh])} className="rn-limb body" />
        {/* てまえの あし・うで */}
        <path d={seg([f.hip, near.knee, near.ankle, near.toe])} className={`rn-limb ${hiLeg ? "hi" : ""}`} />
        <path d={seg([f.sh, f.armA.el, f.armA.hand])} className={`rn-limb ${hiArm ? "hi" : ""}`} />
        <circle cx={f.armA.hand[0]} cy={f.armA.hand[1]} r={4.5} className={`rn-hand ${hiArm ? "hi" : ""}`} />
        {hiArm && elbowMark()}
        {focus === "foot" &&
          [near, far].map((lg, i) =>
            Math.max(lg.ankle[1], lg.toe[1]) > G - 5 ? <circle key={i} cx={lg.toe[0] - 3} cy={G - 1} r={5} fill={HI} stroke={INK} strokeWidth={1.5} /> : null,
          )}
        {/* あたま(目は まえ) */}
        <circle cx={f.head[0]} cy={f.head[1]} r={L.head} fill="#ffe7c9" stroke={focus === "eyes" ? HI : INK} strokeWidth={2.5} />
        <circle cx={f.head[0] + 8} cy={f.head[1] - 2} r={2} fill={INK} />
        <path d={`M${f.head[0] - 12} ${f.head[1] - 6} q2 -12 14 -10 q10 1 12 8`} fill="none" stroke={INK} strokeWidth={2.5} strokeLinecap="round" />
      </svg>
      <div className="rn-ctrl">
        <button type="button" className={slow ? "on" : ""} aria-pressed={slow} onClick={() => setSlow((s) => !s)}>
          ゆっくり
        </button>
        <button type="button" className={paused ? "on" : ""} aria-pressed={paused} onClick={() => setPaused((p) => !p)}>
          {paused ? "うごかす" : "とめる"}
        </button>
      </div>
    </figure>
  );
}
