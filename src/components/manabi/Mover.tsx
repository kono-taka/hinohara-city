"use client";

import { useEffect, useRef, useState } from "react";

/*
 * うごきの おてほん(よこから みた アニメ)。はしる 以外の 基本の うごき。
 *
 * 動きの ポイントは 次の 資料の「動きの要素(components)」に あわせた:
 *  - NSW Department of Education『Get Skilled: Get Active』(2016)
 *      static balance / vertical jump / overarm throw / catch の 各要素
 *  - Victoria Department of Education『Fundamental Motor Skills: A Manual for Classroom Teachers』
 *  - 文部科学省・千葉県教育委員会 低学年「マットを使った運動遊び」指導と評価の計画
 *      前転がり:「へそを見て体を丸めて転がる」「手と手の間を見る」「ひざを胸に近づける」、
 *      ゆりかご:「お尻→背中→首の順に接する」、起き上がるときは足の裏で立つ
 * 角度は 下向き0°・まえ(みぎ)が プラス。ひざ・ひじは まがった 大きさ。
 */

export type MoverMotion = "balance" | "jump" | "throw" | "catch" | "roll";
export type MoverHi = "arms" | "legs" | "head" | "body" | "eyes";
export const MOVER_MOTIONS: readonly string[] = ["balance", "jump", "throw", "catch", "roll"];

type Pose = {
  x: number; // まえへ すすむ
  lift: number; // じめんから うく
  rot: number; // からだ ぜんたいの かいてん(まえころがり)
  tor: number; // 上体の まえかたむき
  th1: number; k1: number; th2: number; k2: number; // てまえ・おくの あし
  ua1: number; el1: number; ua2: number; el2: number; // てまえ・おくの うで
  gaze: number; // めせん(0=まえ、プラスで した)
};
const BASE: Pose = { x: 0, lift: 0, rot: 0, tor: 0, th1: 0, k1: 0, th2: 0, k2: 0, ua1: 0, el1: 15, ua2: 0, el2: 15, gaze: 0 };
const P = (p: Partial<Pose>): Pose => ({ ...BASE, ...p });

type Def = { dur: number; keys: [number, Pose][]; fade?: boolean; mat?: boolean; label: string };

const SQUAT = { tor: 30, th1: 100, k1: 140, th2: 96, k2: 136 };
const CURL = { tor: 95, th1: 135, k1: 150, th2: 130, k2: 148, ua1: 40, el1: 70, ua2: 36, el2: 70, gaze: 150 };

const DEFS: Record<MoverMotion, Def> = {
  // かたあしバランス: ささえる あしは まっすぐ・足のうらを ぺたっと、あげた あしは まげて ささえる あしに つけない、上体まっすぐ、めは まえ
  balance: {
    dur: 3.2,
    label: "かたあしで たつ。あげた あしは まげて、うでを ひろげ、めは まえの 1てんを みる",
    keys: [
      [0, P({ th2: 82, k2: 92, ua1: 72, el1: 8, ua2: -62, el2: 8, tor: -1.5 })],
      [0.5, P({ th2: 80, k2: 90, ua1: 76, el1: 6, ua2: -58, el2: 6, tor: 1.5 })],
      [1, P({ th2: 82, k2: 92, ua1: 72, el1: 8, ua2: -62, el2: 8, tor: -1.5 })],
    ],
  },
  // りょうあしで まえへ とぶ: ひざを まげて うでを うしろ → うでを まえ・うえへ ふりあげ あしを のばして ふみきる →
  // くうちゅうで あしを まえへ → 足のまえの ほうで ついて、ひざを まげて ふんわり ちゃくち
  jump: {
    dur: 2.8,
    fade: true,
    label: "ひざを まげて うでを うしろへ。うでを まえに ふりあげて とび、ひざを まげて ちゃくち",
    keys: [
      [0, P({ x: -40 })],
      [0.16, P({ x: -40, tor: 32, th1: 68, k1: 105, th2: 66, k2: 104, ua1: -55, el1: 10, ua2: -60, el2: 10, gaze: 12 })],
      [0.3, P({ x: -40, tor: 38, th1: 76, k1: 118, th2: 74, k2: 116, ua1: -80, el1: 5, ua2: -84, el2: 5, gaze: 12 })],
      [0.42, P({ x: -20, lift: 10, tor: 28, th1: -12, k1: 4, th2: -14, k2: 4, ua1: 150, el1: 0, ua2: 146, el2: 0, gaze: -5 })],
      [0.54, P({ x: 20, lift: 42, tor: 18, th1: 55, k1: 70, th2: 52, k2: 70, ua1: 120, el1: 10, ua2: 116, el2: 10 })],
      [0.66, P({ x: 52, lift: 14, tor: 22, th1: 78, k1: 58, th2: 76, k2: 58, ua1: 80, el1: 10, ua2: 76, el2: 10, gaze: 5 })],
      [0.76, P({ x: 64, tor: 36, th1: 74, k1: 110, th2: 72, k2: 108, ua1: 62, el1: 12, ua2: 58, el2: 12, gaze: 10 })],
      [0.9, P({ x: 64 })],
      [1, P({ x: 64 })],
    ],
  },
  // うえから なげる(みぎきき): めあてを みる、うでを うしろへ のばして ひく、なげる てと はんたいの あしを ふみだす、
  // こし → かたの じゅんに まわし、なげた あとは うでを からだの まえへ ふりおろす
  throw: {
    dur: 2.6,
    fade: true,
    label: "めあてを みて、うでを うしろへ ひく。はんたいの あしを ふみだして なげ、うでを まえへ ふりおろす",
    keys: [
      [0, P({ ua1: 30, el1: 70, ua2: 25, el2: 70, th2: 6 })],
      [0.3, P({ tor: -12, ua1: -100, el1: 15, ua2: 85, el2: 10, th1: -12, k1: 8, th2: 26, k2: 6 })],
      [0.42, P({ x: 4, tor: 0, ua1: -150, el1: 40, ua2: 60, el2: 20, th1: -18, k1: 14, th2: 26, k2: 8 })],
      [0.5, P({ x: 8, tor: 22, ua1: -205, el1: 5, ua2: 10, el2: 40, th1: -26, k1: 28, th2: 26, k2: 12 })],
      [0.66, P({ x: 10, tor: 34, ua1: -335, el1: 10, ua2: -25, el2: 40, th1: -30, k1: 48, th2: 28, k2: 20, gaze: 4 })],
      [0.86, P({ x: 10, tor: 20, ua1: -330, el1: 30, ua2: 0, el2: 30, th1: -20, k1: 30, th2: 24, k2: 12 })],
      [1, P({ x: 10, tor: 20, ua1: -330, el1: 30, ua2: 0, el2: 30, th1: -20, k1: 30, th2: 24, k2: 12 })],
    ],
  },
  // とる: ボールを さいごまで みる、ひじを まげて てを まえに、てが ボールを むかえに いく、ひじを まげて すいこむ
  catch: {
    dur: 2.6,
    fade: true,
    label: "ボールを さいごまで みる。てを まえに だして むかえに いき、ひじを まげて むねに すいこむ",
    keys: [
      [0, P({ tor: 8, th1: 16, k1: 26, th2: -10, k2: 14, ua1: 42, el1: 55, ua2: 38, el2: 55, gaze: -14 })],
      [0.44, P({ tor: 10, th1: 18, k1: 28, th2: -10, k2: 14, ua1: 74, el1: 14, ua2: 70, el2: 14, gaze: -2 })],
      [0.56, P({ tor: 10, th1: 18, k1: 28, th2: -10, k2: 14, ua1: 78, el1: 10, ua2: 74, el2: 10, gaze: 4 })],
      [0.74, P({ tor: 2, th1: 20, k1: 34, th2: -10, k2: 18, ua1: 30, el1: 100, ua2: 26, el2: 100, gaze: 20 })],
      [1, P({ tor: 2, th1: 20, k1: 34, th2: -10, k2: 18, ua1: 30, el1: 100, ua2: 26, el2: 100, gaze: 20 })],
    ],
  },
  // まえころがり: しゃがんで てを かたはばに つく → あごを ひいて おへそを みる → せなかを まるく
  // (あたまの うしろ → せなか → おしりの じゅんに マットに つく) → あしの うらで たつ
  roll: {
    dur: 3.8,
    fade: true,
    mat: true,
    label: "しゃがんで てを つく。おへそを みて せなかを まるく し、ころがって あしの うらで たつ",
    keys: [
      [0, P({ x: -60 })],
      [0.12, P({ x: -60, ...SQUAT, ua1: 80, el1: 0, ua2: 76, el2: 0, gaze: 30 })],
      [0.24, P({ x: -56, ...SQUAT, tor: 72, ua1: 12, el1: 0, ua2: 8, el2: 0, gaze: 110 })],
      [0.34, P({ x: -50, ...CURL, ua1: 10, el1: 10, ua2: 6, el2: 10 })],
      [0.5, P({ x: -28, ...CURL, rot: 120 })],
      [0.64, P({ x: -6, ...CURL, rot: 250 })],
      [0.76, P({ x: 8, ...SQUAT, rot: 360, ua1: 85, el1: 0, ua2: 80, el2: 0, gaze: 20 })],
      [0.88, P({ x: 10, rot: 360, ua1: 20, ua2: 15 })],
      [1, P({ x: 10, rot: 360, ua1: 20, ua2: 15 })],
    ],
  },
};

function poseAt(def: Def, ph: number): Pose {
  const ks = def.keys;
  let i = 0;
  while (i < ks.length - 2 && ph > ks[i + 1][0]) i++;
  const [a0, A] = ks[i];
  const [b0, B] = ks[i + 1];
  const f = (ph - a0) / (b0 - a0 || 1);
  const e = 0.5 - Math.cos(Math.min(1, Math.max(0, f)) * Math.PI) / 2;
  const out = { ...A };
  (Object.keys(A) as (keyof Pose)[]).forEach((k) => (out[k] = A[k] + (B[k] - A[k]) * e));
  return out;
}

const rad = (d: number) => (d * Math.PI) / 180;
type Pt = readonly [number, number];
const to = (p: Pt, deg: number, len: number): Pt => [p[0] + len * Math.sin(rad(deg)), p[1] + len * Math.cos(rad(deg))];
const L = { torso: 40, thigh: 31, shin: 31, foot: 11, ua: 21, fa: 20, head: 15 };
const INK = "#1e2246";
const HI = "#ff5a4e";
const G = 178;

function build(p: Pose, baseX: number) {
  const hip: Pt = [0, 0];
  const leg = (th: number, k: number) => {
    const knee = to(hip, th, L.thigh);
    const shinDeg = th - k;
    const ankle = to(knee, shinDeg, L.shin);
    const toe = to(ankle, shinDeg + 95, L.foot);
    return [hip, knee, ankle, toe] as Pt[];
  };
  const up = 180 - p.tor;
  const sh = to(hip, up, L.torso);
  const headC = to(hip, up, L.torso + 6 + L.head);
  const arm = (ua: number, el: number) => {
    const e = to(sh, ua, L.ua);
    return [sh, e, to(e, ua + el, L.fa)] as Pt[];
  };
  let parts = {
    l1: leg(p.th1, p.k1),
    l2: leg(p.th2, p.k2),
    a1: arm(p.ua1, p.el1),
    a2: arm(p.ua2, p.el2),
    body: [hip, sh] as Pt[],
    head: [headC] as Pt[],
  };
  // からだの まんなかを じくに まわす
  const c: Pt = [(hip[0] + sh[0]) / 2, (hip[1] + sh[1]) / 2];
  const cs = Math.cos(rad(p.rot));
  const sn = Math.sin(rad(p.rot));
  const R = (q: Pt): Pt => [c[0] + (q[0] - c[0]) * cs - (q[1] - c[1]) * sn, c[1] + (q[0] - c[0]) * sn + (q[1] - c[1]) * cs];
  parts = Object.fromEntries(Object.entries(parts).map(([k, v]) => [k, v.map(R)])) as typeof parts;
  // いちばん したの てんを じめんに つける(lift の ぶん うかせる)
  const all = [...parts.l1, ...parts.l2, ...parts.a1, ...parts.a2, ...parts.body];
  const low = Math.max(...all.map((q) => q[1]), parts.head[0][1] + L.head);
  const dx = baseX + p.x;
  const dy = G - 2 - low - p.lift;
  const T = (q: Pt): Pt => [q[0] + dx, q[1] + dy];
  const out = Object.fromEntries(Object.entries(parts).map(([k, v]) => [k, v.map(T)])) as typeof parts;
  return { ...out, face: rad(p.tor + p.rot) };
}

const seg = (pts: readonly Pt[]) => "M" + pts.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(" L");

export default function Mover({ motion, hi = [], label }: { motion: MoverMotion; hi?: MoverHi[]; label?: string }) {
  const def = DEFS[motion];
  const [t, setT] = useState(0.3 * def.dur);
  const [slow, setSlow] = useState(false);
  const [paused, setPaused] = useState(false);
  const slowRef = useRef(slow);
  useEffect(() => {
    slowRef.current = slow;
  }, [slow]);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || paused) return;
    let raf = 0;
    let last: number | null = null;
    const tick = (now: number) => {
      if (last !== null) setT((x) => x + ((now - last!) / 1000) * (slowRef.current ? 0.3 : 1));
      last = now;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [paused]);

  const ph = (t % def.dur) / def.dur;
  const p = poseAt(def, ph);
  const W = 320;
  const H = 210;
  const baseX = motion === "catch" ? 110 : motion === "throw" ? 120 : 150;
  const f = build(p, baseX);
  const fade = def.fade ? Math.min(1, ph / 0.05, (1 - ph) / 0.05) : 1;
  const on = (k: MoverHi) => hi.includes(k);
  const cls = (k: MoverHi, far = false) => `rn-limb ${far ? "far" : ""} ${on(k) ? "hi" : ""}`;
  const head = f.head[0];

  // ボール
  let ball: Pt | null = null;
  if (motion === "throw") {
    const hand = f.a1[2];
    if (ph < 0.5) ball = [hand[0], hand[1]];
    else if (ph < 0.95) {
      const q = (ph - 0.5) / 0.45;
      ball = [hand[0] + 4 + q * 190, 60 - 40 * Math.sin(q * Math.PI) + q * 50];
    }
  } else if (motion === "catch") {
    const hand = f.a1[2];
    if (ph < 0.56) {
      const q = ph / 0.56;
      const s: Pt = [W + 10, 70];
      ball = [s[0] + (hand[0] + 6 - s[0]) * q, s[1] + (hand[1] - s[1]) * q - 46 * Math.sin(q * Math.PI)];
    } else ball = [hand[0] + 6, hand[1]];
  }

  // めせん(gaze)
  const gazeDeg = 90 + p.gaze + (motion === "roll" ? p.rot : 0); // 0=まえ
  const eyeEnd = to(head, gazeDeg, motion === "roll" ? 34 : 90);

  return (
    <figure className="rn">
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={label ?? def.label}>
        <path d={`M0 ${G} H${W}`} stroke={INK} strokeWidth={2.5} />
        {def.mat && <rect x={40} y={G - 8} width={240} height={8} rx={3} fill="#9db8ff" />}
        {motion === "throw" && (
          <g>
            <circle cx={W - 20} cy={G - 70} r={16} fill="#fff" stroke={HI} strokeWidth={3} />
            <circle cx={W - 20} cy={G - 70} r={7} fill={HI} />
          </g>
        )}
        {on("eyes") && (
          <g>
            <path d={seg([head, eyeEnd])} stroke={HI} strokeWidth={2.5} strokeDasharray="6 6" fill="none" />
            <circle cx={eyeEnd[0]} cy={eyeEnd[1]} r={4} fill={HI} />
          </g>
        )}
        <g opacity={fade}>
          <path d={seg(f.a2)} className={cls("arms", true)} />
          <path d={seg(f.l2)} className={cls("legs", true)} />
          <path d={seg(f.body)} className={`rn-limb body ${on("body") ? "hi" : ""}`} />
          <path d={seg(f.l1)} className={cls("legs")} />
          <path d={seg(f.a1)} className={cls("arms")} />
          <circle cx={f.a1[2][0]} cy={f.a1[2][1]} r={4.5} className={`rn-hand ${on("arms") ? "hi" : ""}`} />
          <circle cx={head[0]} cy={head[1]} r={L.head} fill="#ffe7c9" stroke={on("head") || on("eyes") ? HI : INK} strokeWidth={2.5} />
          <circle cx={head[0] + 8 * Math.cos(f.face)} cy={head[1] + 8 * Math.sin(f.face) - 2} r={2} fill={INK} />
          {ball && <circle cx={ball[0]} cy={ball[1]} r={8} fill="#ffd23f" stroke={INK} strokeWidth={2} />}
        </g>
      </svg>
      <div className="rn-ctrl">
        <button type="button" className={slow ? "on" : ""} aria-pressed={slow} onClick={() => setSlow((s) => !s)}>
          ゆっくり
        </button>
        <button type="button" className={paused ? "on" : ""} aria-pressed={paused} onClick={() => setPaused((x) => !x)}>
          {paused ? "うごかす" : "とめる"}
        </button>
      </div>
    </figure>
  );
}
