import type { RittaiKind, ZuShape } from "@/lib/manabi/types";

/*
 * 図形の 問題の 図(4年〜6年)。Figure2 と 同じ 色・線の 太さで 描く。
 * - Zu: 辺の 長さ・角の 大きさ・高さ・対角線・半径を 書きこんだ 平面の 図形。「?」は もとめる ところ(さんご色)。
 * - Rittai: 立体の 見取図。見えない 辺は 点線。
 * 図の 中の 文字は 数と 単位(と ?)だけ。漢字は 書かない(ふりがなが 付けられないため)。
 */

const C1 = "#3a5bff";
const C1S = "#dfe5ff";
const C1T = "#c9d3ff";
const C2 = "#ff5a4e";
const INK = "#1e2246";

type P = [number, number];

function svgProps(w: number, h: number, label: string) {
  return {
    viewBox: `0 0 ${w} ${h}`,
    width: "100%",
    style: { maxWidth: w, height: "auto", display: "block" } as const,
    role: "img",
    "aria-label": label,
  };
}

/** 正 n 角形(下の 辺が 水平)。中心 cx,cy・半径 r。k は 頂点ごとの 半径の 倍率(ふつうの n 角形に する とき) */
export function polyPoints(n: number, cx: number, cy: number, r: number, k?: number[]): P[] {
  const start = 90 + 180 / n;
  return Array.from({ length: n }, (_, i) => {
    const a = ((start + (i * 360) / n) * Math.PI) / 180;
    const rr = r * (k ? k[i % k.length] : 1);
    return [cx + rr * Math.cos(a), cy + rr * Math.sin(a)] as P;
  });
}

const IRREG = [1, 0.82, 1.05, 0.9, 0.98, 0.86, 1.04, 0.92];

/** 図形ごとの 頂点(0..220 × 0..160 の わくの 中)。辺 i は 頂点 i → i+1。底辺は 辺 0、高さは 頂点 apex から */
const ZU: Partial<Record<ZuShape, { pts: P[]; apex?: number }>> = {
  sankaku: { pts: [[10, 150], [200, 150], [140, 15]], apex: 2 },
  shikaku: { pts: [[20, 140], [190, 152], [212, 40], [60, 14]] },
  "chokaku-sankaku": { pts: [[30, 150], [200, 150], [30, 25]], apex: 2 },
  seihoukei: { pts: [[40, 150], [180, 150], [180, 10], [40, 10]] },
  chouhoukei: { pts: [[0, 140], [220, 140], [220, 30], [0, 30]] },
  nitouhen: { pts: [[45, 150], [175, 150], [110, 8]], apex: 2 },
  seisankaku: { pts: [[30, 150], [190, 150], [110, 11]], apex: 2 },
  heikou: { pts: [[0, 140], [160, 140], [220, 30], [60, 30]], apex: 3 },
  daikei: { pts: [[0, 140], [220, 140], [160, 30], [60, 30]], apex: 3 },
  hishigata: { pts: [[110, 0], [190, 80], [110, 160], [30, 80]] },
  seigokaku: { pts: polyPoints(5, 110, 84, 80) },
  seirokkaku: { pts: polyPoints(6, 110, 80, 82) },
  seihakkaku: { pts: polyPoints(8, 110, 80, 84) },
  gokaku: { pts: polyPoints(5, 110, 84, 80, IRREG) },
  rokkaku: { pts: polyPoints(6, 110, 80, 82, IRREG) },
  hakkaku: { pts: polyPoints(8, 110, 80, 84, IRREG) },
};

const sub = (a: P, b: P): P => [a[0] - b[0], a[1] - b[1]];
const add = (a: P, b: P): P => [a[0] + b[0], a[1] + b[1]];
const mul = (a: P, k: number): P => [a[0] * k, a[1] * k];
const unit = (a: P): P => {
  const l = Math.hypot(a[0], a[1]) || 1;
  return [a[0] / l, a[1] / l];
};

function Label({ at, text, anchor = "middle" }: { at: P; text: string; anchor?: "start" | "middle" | "end" }) {
  const q = text.includes("?");
  return (
    <text x={at[0]} y={at[1] + 6} textAnchor={anchor} fontSize={17} fontWeight={q ? 900 : 700} fill={q ? C2 : INK} paintOrder="stroke" stroke="#fff" strokeWidth={4} strokeLinejoin="round">
      {text}
    </text>
  );
}

/** 頂点 v の 角の しるし(90° は 四角、ほかは 弧)と 角の 大きさ */
function Corner({ v, a, b, text, right }: { v: P; a: P; b: P; text?: string; right?: boolean }) {
  const e1 = unit(sub(a, v));
  const e2 = unit(sub(b, v));
  const r = 18;
  const p1 = add(v, mul(e1, r));
  const p2 = add(v, mul(e2, r));
  const cross = e1[0] * e2[1] - e1[1] * e2[0];
  const bis = unit(add(e1, e2));
  const cos = e1[0] * e2[0] + e1[1] * e2[1];
  // せまい 角ほど 文字を 頂点から はなす(文字が 辺に かからない きょり)
  const half = Math.acos(Math.max(-1, Math.min(1, cos))) / 2;
  const far = Math.min(64, Math.max(36, 24 / Math.sin(half)));
  return (
    <g>
      {right ? (
        <path d={`M${p1[0]} ${p1[1]}L${add(p1, mul(e2, r))[0]} ${add(p1, mul(e2, r))[1]}L${p2[0]} ${p2[1]}`} fill="none" stroke={C2} strokeWidth={2} />
      ) : (
        text && <path d={`M${p1[0]} ${p1[1]}A${r} ${r} 0 0 ${cross > 0 ? 1 : 0} ${p2[0]} ${p2[1]}`} fill="none" stroke={C2} strokeWidth={2} />
      )}
      {text && <Label at={add(v, mul(bis, far))} text={text} />}
    </g>
  );
}

function Poly({ pts, sides, angles, right, apex, height, diag, cut, label }: { pts: P[]; sides?: string[]; angles?: string[]; right?: number[]; apex?: number; height?: string; diag?: string[]; cut?: [number, number][]; label?: string }) {
  const n = pts.length;
  const c: P = mul(pts.reduce((s, p) => add(s, p), [0, 0] as P), 1 / n);
  const d = pts.map((p, i) => `${i ? "L" : "M"}${p[0]} ${p[1]}`).join("") + "Z";
  const base = pts[0][1];
  const ap = apex !== undefined ? pts[apex] : undefined;
  const foot: P | undefined = ap ? [ap[0], base] : undefined;
  const outside = foot && (foot[0] < Math.min(pts[0][0], pts[1][0]) || foot[0] > Math.max(pts[0][0], pts[1][0]));
  return (
    <g>
      <path d={d} fill={C1S} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
      {diag && n === 4 && (
        <g stroke={C1} strokeWidth={2} strokeDasharray="6 4">
          <line x1={pts[0][0]} y1={pts[0][1]} x2={pts[2][0]} y2={pts[2][1]} />
          <line x1={pts[1][0]} y1={pts[1][1]} x2={pts[3][0]} y2={pts[3][1]} />
        </g>
      )}
      {cut?.map(([a, b], i) => <line key={`c${i}`} x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]} stroke={C1} strokeWidth={2.5} strokeDasharray="6 4" />)}
      {label && <Label at={[c[0] - (height !== undefined ? 30 : 0), c[1] + 12]} text={label} />}
      {diag?.[0] && <Label at={[(pts[0][0] + pts[2][0]) / 2 + 8, pts[0][1] + (pts[2][1] - pts[0][1]) * 0.27]} text={diag[0]} anchor="start" />}
      {diag?.[1] && <Label at={[pts[3][0] + (pts[1][0] - pts[3][0]) * 0.27, (pts[1][1] + pts[3][1]) / 2 - 14]} text={diag[1]} />}
      {height !== undefined && ap && foot && (
        <g>
          {outside && <line x1={Math.min(foot[0], pts[0][0])} y1={base} x2={Math.max(foot[0], pts[1][0])} y2={base} stroke={INK} strokeWidth={1.5} strokeDasharray="4 4" />}
          <line x1={ap[0]} y1={ap[1]} x2={foot[0]} y2={foot[1]} stroke={C1} strokeWidth={2.5} strokeDasharray="6 4" />
          <path d={`M${foot[0] + 11} ${base}v-11h-11`} fill="none" stroke={C2} strokeWidth={2} />
          {height && <Label at={[ap[0] + 16, (ap[1] + base) / 2]} text={height} anchor="start" />}
        </g>
      )}
      {pts.map((p, i) => {
        const prev = pts[(i + n - 1) % n];
        const next = pts[(i + 1) % n];
        return <Corner key={`a${i}`} v={p} a={prev} b={next} text={angles?.[i] || undefined} right={right?.includes(i)} />;
      })}
      {sides?.map((s, i) => {
        if (!s) return null;
        const a = pts[i];
        const b = pts[(i + 1) % n];
        const m: P = mul(add(a, b), 0.5);
        const e = unit(sub(b, a));
        let nv: P = [e[1], -e[0]];
        if ((m[0] - c[0]) * nv[0] + (m[1] - c[1]) * nv[1] < 0) nv = mul(nv, -1);
        return <Label key={`s${i}`} at={add(m, mul(nv, 18))} text={s} />;
      })}
    </g>
  );
}

function Circle({ shape, r, d, center }: { shape: "en" | "hanen" | "shibun"; r?: string; d?: string; center?: string }) {
  if (shape === "hanen") {
    const o: P = [110, 140];
    return (
      <g>
        <path d={`M${o[0] - 100} ${o[1]}A100 100 0 0 1 ${o[0] + 100} ${o[1]}Z`} fill={C1S} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
        <circle cx={o[0]} cy={o[1]} r={4} fill={INK} />
        {r && <Label at={[o[0] + 50, o[1] + 18]} text={r} />}
      </g>
    );
  }
  if (shape === "shibun") {
    const o: P = [30, 155];
    return (
      <g>
        <path d={`M${o[0]} ${o[1]}H${o[0] + 150}A150 150 0 0 0 ${o[0]} ${o[1] - 150}Z`} fill={C1S} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
        <path d={`M${o[0] + 12} ${o[1]}v-12h-12`} fill="none" stroke={C2} strokeWidth={2} />
        {r && <Label at={[o[0] + 75, o[1] + 18]} text={r} />}
      </g>
    );
  }
  const o: P = [110, 80];
  const R = 78;
  return (
    <g>
      <circle cx={o[0]} cy={o[1]} r={R} fill={C1S} stroke={INK} strokeWidth={2.5} />
      {d && <line x1={o[0] - R} y1={o[1]} x2={o[0] + R} y2={o[1]} stroke={C1} strokeWidth={2.5} />}
      {r && !d && <line x1={o[0]} y1={o[1]} x2={o[0] + R} y2={o[1]} stroke={C1} strokeWidth={2.5} />}
      {(r || d || center !== undefined) && <circle cx={o[0]} cy={o[1]} r={4.5} fill={center ? C2 : INK} />}
      {d && <Label at={[o[0], o[1] - 20]} text={d} />}
      {r && !d && <Label at={[o[0] + R / 2, o[1] - 20]} text={r} />}
      {r && d && <Label at={[o[0] + R / 2, o[1] + 22]} text={r} />}
      {center && <Label at={[o[0] - 16, o[1] + 24]} text={center} />}
    </g>
  );
}

export function Zu(fig: { shape: ZuShape; sides?: string[]; angles?: string[]; height?: string; diag?: string[]; cut?: [number, number][]; label?: string; r?: string; d?: string; center?: string; right?: number[]; pair?: { sides?: string[]; angles?: string[] } }) {
  const M = 34; // 文字の ぶんの よはく
  if (fig.shape === "en" || fig.shape === "hanen" || fig.shape === "shibun") {
    const w = 220 + M * 2;
    return (
      <svg {...svgProps(w, 160 + M * 2, "図形")}>
        <g transform={`translate(${M},${M})`}>
          <Circle shape={fig.shape} r={fig.r} d={fig.d} center={fig.center} />
        </g>
      </svg>
    );
  }
  const z = ZU[fig.shape];
  if (!z) return null;
  const right = fig.right ?? (fig.shape === "chokaku-sankaku" ? [0] : []);
  // ならべる もう1つ(合同な 図形): 左右を うらがえして 下に おく(スマホでも 文字が 小さく ならない)
  const mirror: P[] = z.pts.map(([x, y]) => [220 - x, y]);
  const h = (fig.pair ? 160 * 2 + 40 : 160) + M * 2;
  return (
    <svg {...svgProps(220 + M * 2, h, "図形")}>
      <g transform={`translate(${M},${M})`}>
        <Poly pts={z.pts} sides={fig.sides} angles={fig.angles} right={right} apex={z.apex} height={fig.height} diag={fig.diag} cut={fig.cut} label={fig.label} />
        {fig.pair && (
          <g transform="translate(0,200)">
            <Poly pts={mirror} sides={fig.pair.sides} angles={fig.pair.angles} right={right} />
          </g>
        )}
      </g>
    </svg>
  );
}

/* ---------- 立体 ---------- */

function hull(points: P[]): P[] {
  const p = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o: P, a: P, b: P) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo: P[] = [];
  for (const q of p) {
    while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop();
    lo.push(q);
  }
  const up: P[] = [];
  for (const q of [...p].reverse()) {
    while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop();
    up.push(q);
  }
  return [...lo.slice(0, -1), ...up.slice(0, -1)];
}

const path = (pts: P[], close = true) => pts.map((p, i) => `${i ? "L" : "M"}${p[0]} ${p[1]}`).join("") + (close ? "Z" : "");

function Edge({ a, b, hidden }: { a: P; b: P; hidden?: boolean }) {
  return <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={INK} strokeWidth={hidden ? 1.6 : 2.5} strokeDasharray={hidden ? "6 5" : undefined} strokeLinecap="round" />;
}

function Box({ cube, w, d, h }: { cube?: boolean; w?: string; d?: string; h?: string }) {
  const W = cube ? 110 : 160;
  const H = cube ? 110 : 80;
  const D = cube ? 110 : 100;
  const off: P = [D * 0.5, -D * 0.38];
  const F: P[] = [[40, 196], [40 + W, 196], [40 + W, 196 - H], [40, 196 - H]];
  const B: P[] = F.map((p) => add(p, off));
  return (
    <g>
      <path d={path([F[0], F[1], B[1], B[2], B[3], F[3]])} fill={C1S} />
      <path d={path([F[3], F[2], B[2], B[3]])} fill={C1T} />
      <Edge a={B[0]} b={B[1]} hidden />
      <Edge a={B[0]} b={B[3]} hidden />
      <Edge a={B[0]} b={F[0]} hidden />
      <path d={path(F)} fill="none" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
      <Edge a={F[3]} b={B[3]} />
      <Edge a={F[2]} b={B[2]} />
      <Edge a={F[1]} b={B[1]} />
      <Edge a={B[3]} b={B[2]} />
      <Edge a={B[1]} b={B[2]} />
      {w && <Label at={[40 + W / 2, 196 + 18]} text={w} />}
      {h && <Label at={[32, 196 - H / 2]} text={h} anchor="end" />}
      {d && <Label at={add(mul(add(F[1], B[1]), 0.5), [12, 10])} text={d} anchor="start" />}
    </g>
  );
}

/** 角柱(底面が 下)。底面の 頂点の うち、手前と 左右の はしの 辺は 見え、おくの 辺は 点線 */
function Prism({ n, h, area, r, dia }: { n: number; h?: string; area?: string; r?: string; dia?: string }) {
  const cx = 150;
  const cy = 196;
  const Rx = 96;
  const Ry = 30;
  const Hp = 120;
  const top = cy - Hp;
  const t0 = n === 3 ? 90 : n === 4 ? 30 : n === 5 ? 90 : 0;
  const ang = Array.from({ length: n }, (_, i) => ((t0 + (i * 360) / n) * Math.PI) / 180);
  const bot: P[] = ang.map((a) => [cx + Rx * Math.cos(a), cy + Ry * Math.sin(a)]);
  const tp: P[] = bot.map((p) => [p[0], p[1] - Hp]);
  const xs = bot.map((p) => p[0]);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const vis = (i: number) => Math.sin(ang[i]) > 1e-6 || Math.abs(bot[i][0] - minX) < 1e-6 || Math.abs(bot[i][0] - maxX) < 1e-6;
  const right = bot.reduce((m, p, i) => (p[0] > bot[m][0] ? i : m), 0);
  return (
    <g>
      <path d={path(hull([...bot, ...tp]))} fill={C1S} />
      <path d={path(tp)} fill={C1T} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
      {bot.map((p, i) => {
        const q = bot[(i + 1) % n];
        const mid = ang[i] + Math.PI / n;
        return <Edge key={`b${i}`} a={p} b={q} hidden={Math.sin(mid) <= 1e-6} />;
      })}
      {bot.map((p, i) => <Edge key={`v${i}`} a={p} b={tp[i]} hidden={!vis(i)} />)}
      {h && <Label at={[bot[right][0] + 12, cy - Hp / 2]} text={h} anchor="start" />}
      {area && <Label at={[cx, top - 2]} text={area} />}
      {(r || dia) && <circle cx={cx} cy={top} r={3.5} fill={INK} />}
      {r && <line x1={cx} y1={top} x2={tp[right][0]} y2={tp[right][1]} stroke={C1} strokeWidth={2.5} />}
      {r && <Label at={[(cx + tp[right][0]) / 2, top - 16]} text={r} />}
      {dia && <Label at={[cx, top - 14]} text={dia} />}
    </g>
  );
}

function Cylinder({ h, r, dia, area }: { h?: string; r?: string; dia?: string; area?: string }) {
  const cx = 150;
  const cy = 196;
  const Rx = 90;
  const Ry = 26;
  const Hp = 120;
  const top = cy - Hp;
  return (
    <g>
      <path d={`M${cx - Rx} ${top}V${cy}A${Rx} ${Ry} 0 0 0 ${cx + Rx} ${cy}V${top}Z`} fill={C1S} />
      <path d={`M${cx - Rx} ${cy}A${Rx} ${Ry} 0 0 1 ${cx + Rx} ${cy}`} fill="none" stroke={INK} strokeWidth={1.6} strokeDasharray="6 5" />
      <path d={`M${cx - Rx} ${cy}A${Rx} ${Ry} 0 0 0 ${cx + Rx} ${cy}`} fill="none" stroke={INK} strokeWidth={2.5} />
      <Edge a={[cx - Rx, top]} b={[cx - Rx, cy]} />
      <Edge a={[cx + Rx, top]} b={[cx + Rx, cy]} />
      <ellipse cx={cx} cy={top} rx={Rx} ry={Ry} fill={C1T} stroke={INK} strokeWidth={2.5} />
      {(r || dia) && <circle cx={cx} cy={top} r={3.5} fill={INK} />}
      {r && <line x1={cx} y1={top} x2={cx + Rx} y2={top} stroke={C1} strokeWidth={2.5} />}
      {dia && <line x1={cx - Rx} y1={top} x2={cx + Rx} y2={top} stroke={C1} strokeWidth={2.5} />}
      {r && <Label at={[cx + Rx / 2, top - 14]} text={r} />}
      {dia && <Label at={[cx, top - 14]} text={dia} />}
      {area && <Label at={[cx, top - 2]} text={area} />}
      {h && <Label at={[cx + Rx + 12, cy - Hp / 2]} text={h} anchor="start" />}
    </g>
  );
}

function Sphere({ r, dia }: { r?: string; dia?: string }) {
  const cx = 150;
  const cy = 116;
  const R = 90;
  return (
    <g>
      <circle cx={cx} cy={cy} r={R} fill={C1S} stroke={INK} strokeWidth={2.5} />
      <path d={`M${cx - R} ${cy}A${R} 24 0 0 1 ${cx + R} ${cy}`} fill="none" stroke={INK} strokeWidth={1.6} strokeDasharray="6 5" />
      <path d={`M${cx - R} ${cy}A${R} 24 0 0 0 ${cx + R} ${cy}`} fill="none" stroke={INK} strokeWidth={1.8} />
      {(r || dia) && <circle cx={cx} cy={cy} r={4} fill={INK} />}
      {r && <line x1={cx} y1={cy} x2={cx + R} y2={cy} stroke={C1} strokeWidth={2.5} />}
      {dia && <line x1={cx - R} y1={cy} x2={cx + R} y2={cy} stroke={C1} strokeWidth={2.5} />}
      {r && <Label at={[cx + R / 2, cy - 18]} text={r} />}
      {dia && <Label at={[cx, cy - 18]} text={dia} />}
    </g>
  );
}

/** 立方体の 展開図(十字の 形) */
function Tenkai() {
  const s = 52;
  const cells: P[] = [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]];
  return (
    <g transform="translate(46,40)">
      {cells.map(([x, y], i) => (
        <rect key={i} x={x * s} y={y * s} width={s} height={s} fill={i % 2 ? C1S : C1T} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
      ))}
    </g>
  );
}

export function Rittai({ kind, w, d, h, r, dia, area }: { kind: RittaiKind; w?: string; d?: string; h?: string; r?: string; dia?: string; area?: string }) {
  return (
    <svg {...svgProps(340, 236, "立体の 見取図")}>
      <g transform="translate(20,0)">
      {kind === "chokuhoutai" && <Box w={w} d={d} h={h} />}
      {kind === "rippoutai" && <Box cube w={w} d={d} h={h} />}
      {kind === "sankakuchu" && <Prism n={3} h={h} area={area} />}
      {kind === "shikakuchu" && <Prism n={4} h={h} area={area} />}
      {kind === "gokakuchu" && <Prism n={5} h={h} area={area} />}
      {kind === "rokkakuchu" && <Prism n={6} h={h} area={area} />}
      {kind === "enchu" && <Cylinder h={h} r={r} dia={dia} area={area} />}
      {kind === "kyuu" && <Sphere r={r} dia={dia} />}
      {kind === "tenkai" && <Tenkai />}
      </g>
    </svg>
  );
}
