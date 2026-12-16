import type { ShapeKind } from "@/lib/manabi/types";
import { T, type Pick } from "./Figure";
import { bun } from "./bun";

/*
 * 2年生から使う図。1年の図(Figure.tsx)と同じ色・線の太さで描く。
 * かけ算のアレイ、分数、位取りの表、めもりの線、長方形、角、テープ図、図形、ぼうグラフ、表。
 * 4年から: おれ線グラフ、垂直・平行の 2本の 直線。5年から: 円グラフ・帯グラフ(わりあい)。6年から: ドットプロット。
 */

const C1 = "#3a5bff";
const C1S = "#dfe5ff";
const C2 = "#ff5a4e";
const INK = "#1e2246";
const LINE = "#c9c4b8";
const SUN = "#ffd23f";

function svgProps(w: number, h: number, label: string) {
  return {
    viewBox: `0 0 ${w} ${h}`,
    width: "100%",
    style: { maxWidth: w, height: "auto", display: "block" } as const,
    role: "img",
    "aria-label": label,
  };
}

/** 数を 見やすく(小数の 0.30000000004 を ふせぐ) */
export const fmt = (v: number) => String(Math.round(v * 1000) / 1000);

export function ArrayFig({ rows, cols, mark }: { rows: number; cols: number; mark?: number }) {
  const s = Math.min(34, 300 / Math.max(cols, 1));
  const r = s * 0.36;
  const w = cols * s + 8;
  const h = rows * s + 8;
  return (
    <svg {...svgProps(w, h, `${cols}こずつ ${rows}れつ`)}>
      {Array.from({ length: rows }, (_, i) => (
        <g key={i}>
          {mark !== undefined && i < mark && <rect x={2} y={4 + i * s + 1} width={cols * s + 4} height={s - 2} rx={s / 2} fill={C1S} />}
          {Array.from({ length: cols }, (_, j) => (
            <circle key={j} cx={4 + s / 2 + j * s} cy={4 + s / 2 + i * s} r={r} fill={mark !== undefined && i >= mark ? "#fff" : C1} stroke={INK} strokeWidth={2} />
          ))}
        </g>
      ))}
    </svg>
  );
}

export function Frac({ d, n, shape = "bar" }: { d: number; n: number; shape?: "bar" | "circle" }) {
  if (shape === "circle") {
    const R = 70;
    const cx = 80;
    const cy = 80;
    const pt = (k: number) => [cx + R * Math.sin((2 * Math.PI * k) / d), cy - R * Math.cos((2 * Math.PI * k) / d)];
    return (
      <svg {...svgProps(160, 160, `${d}こに わけた ${n}こぶん`)}>
        {Array.from({ length: d }, (_, k) => {
          const [x1, y1] = pt(k);
          const [x2, y2] = pt(k + 1);
          const large = d === 1 ? 1 : 0;
          return d === 1 ? (
            <circle key={k} cx={cx} cy={cy} r={R} fill={k < n ? C1 : "#fff"} stroke={INK} strokeWidth={2.5} />
          ) : (
            <path key={k} d={`M${cx} ${cy}L${x1} ${y1}A${R} ${R} 0 ${large} 1 ${x2} ${y2}Z`} fill={k < n ? C1 : "#fff"} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
          );
        })}
      </svg>
    );
  }
  const W = 320;
  const cell = W / d;
  return (
    <svg {...svgProps(W + 8, 56, `テープを ${d}こに わけた ${n}こぶん`)}>
      {Array.from({ length: d }, (_, k) => (
        <rect key={k} x={4 + k * cell} y={8} width={cell} height={40} fill={k < n ? C1 : "#fff"} stroke={INK} strokeWidth={2} />
      ))}
    </svg>
  );
}

export function Place({ cols, digits }: { cols: string[]; digits: string[] }) {
  const cw = 64;
  const w = cols.length * cw + 8;
  return (
    <svg {...svgProps(w, 104, `位の表 ${cols.join("・")}`)}>
      {cols.map((c, i) => (
        <g key={i} transform={`translate(${4 + i * cw},4)`}>
          <rect width={cw} height={34} fill={C1S} stroke={INK} strokeWidth={2} />
          <text x={cw / 2} y={23} textAnchor="middle" fontSize={c.length > 3 ? 13 : 16} fontWeight={700} fill={INK}>{c}</text>
          <rect y={34} width={cw} height={60} fill="#fff" stroke={INK} strokeWidth={2} />
          {digits[i] ? (
            <text x={cw / 2} y={76} textAnchor="middle" fontSize={34} fontWeight={900} fill={INK}>{digits[i]}</text>
          ) : (
            <rect x={cw / 2 - 16} y={46} width={32} height={36} rx={6} fill={SUN} stroke={INK} strokeWidth={2} />
          )}
        </g>
      ))}
    </svg>
  );
}

export function Scale({ from, to, step, every = 10, marks = [], blank = [], unit = "" }: { from: number; to: number; step: number; every?: number; marks?: number[]; blank?: number[]; unit?: string }) {
  const n = Math.round((to - from) / step);
  // いつも スマホの はばに おさめる(よこスクロールだと ▲や おわりの 数が 見えない。2026-12-16 子ども役レビュー)
  const W = 348;
  const gap = (W - 48) / n;
  // 数字を 書く めもり: 大きい めもりが 多すぎる ときは 1つおきに
  const labelEvery = every * (n / every > 10 ? (n / every > 20 ? 5 : 2) : 1);
  const near = (a: number, b: number) => Math.abs(a - b) < step / 2;
  const props = svgProps(W, 68, `${fmt(from)}から${fmt(to)}までの めもり`);
  return (
    <svg {...props}>
      <line x1={24} y1={26} x2={24 + n * gap} y2={26} stroke={INK} strokeWidth={2} />
      {Array.from({ length: n + 1 }, (_, i) => {
        const v = from + i * step;
        const x = 24 + i * gap;
        const big = i % every === 0;
        const mid = every % 2 === 0 && i % (every / 2) === 0;
        const isBlank = blank.some((b) => near(b, v));
        const label = i % labelEvery === 0 || i === n;
        return (
          <g key={i}>
            {gap >= 3 || big || mid ? <line x1={x} x2={x} y1={big ? 12 : mid ? 16 : 19} y2={33} stroke={INK} strokeWidth={big ? 2 : 1} /> : null}
            {marks.some((m) => near(m, v)) && <path d={`M${x} 11l-6 -9h12z`} fill={C2} stroke={INK} strokeWidth={1.5} strokeLinejoin="round" />}
            {isBlank ? (
              <rect x={x - 14} y={40} width={28} height={24} rx={5} fill={SUN} stroke={INK} strokeWidth={2} />
            ) : (
              label && (
                <text x={x} y={58} textAnchor={i === n && unit ? "end" : "middle"} dx={i === n && unit ? 12 : 0} fontSize={15} fontWeight={700} fill={INK}>
                  {fmt(v)}
                  {i === n && unit}
                </text>
              )
            )}
          </g>
        );
      })}
    </svg>
  );
}

export function Rect({ w, h, unit = "cm", grid, label }: { w: number; h: number; unit?: string; grid?: boolean; label?: string }) {
  const c = Math.min(36, 260 / Math.max(w, h));
  const W = w * c;
  const H = h * c;
  return (
    <svg {...svgProps(W + 90, H + 50, `たて${h}${unit} よこ${w}${unit}の 長方形`)}>
      <rect x={10} y={10} width={W} height={H} fill={C1S} stroke={INK} strokeWidth={2.5} />
      {grid &&
        Array.from({ length: w - 1 }, (_, i) => <line key={`v${i}`} x1={10 + (i + 1) * c} x2={10 + (i + 1) * c} y1={10} y2={10 + H} stroke={C1} strokeOpacity={0.4} />)}
      {grid &&
        Array.from({ length: h - 1 }, (_, i) => <line key={`h${i}`} y1={10 + (i + 1) * c} y2={10 + (i + 1) * c} x1={10} x2={10 + W} stroke={C1} strokeOpacity={0.4} />)}
      <text x={10 + W / 2} y={H + 40} textAnchor="middle" fontSize={17} fontWeight={700} fill={INK}>{w}{unit}</text>
      <text x={W + 18} y={10 + H / 2 + 6} fontSize={17} fontWeight={700} fill={INK}>{h}{unit}</text>
      {label && <text x={10 + W / 2} y={10 + H / 2 + 7} textAnchor="middle" fontSize={20} fontWeight={900} fill={INK}>{label}</text>}
    </svg>
  );
}

export function Angle({ deg, showDeg }: { deg: number; showDeg?: boolean }) {
  const L = 120;
  const ox = 30;
  const oy = 140;
  const rad = (deg * Math.PI) / 180;
  const x2 = ox + L * Math.cos(rad);
  const y2 = oy - L * Math.sin(rad);
  const minX = Math.min(0, x2 - 10);
  const r = 28;
  const ax = ox + r * Math.cos(rad);
  const ay = oy - r * Math.sin(rad);
  return (
    <svg {...svgProps(200 - minX, 160, `${deg}度の角`)} viewBox={`${minX} 0 ${200 - minX} 160`}>
      <line x1={ox} y1={oy} x2={ox + L + 20} y2={oy} stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <line x1={ox} y1={oy} x2={x2} y2={y2} stroke={INK} strokeWidth={3} strokeLinecap="round" />
      {deg === 90 ? (
        <path d={`M${ox + 18} ${oy}v-18h-18`} fill="none" stroke={C2} strokeWidth={2.5} />
      ) : (
        <path d={`M${ox + r} ${oy}A${r} ${r} 0 ${deg > 180 ? 1 : 0} 0 ${ax} ${ay}`} fill="none" stroke={C2} strokeWidth={2.5} />
      )}
      {showDeg && <text x={ox + 44} y={oy - 12} fontSize={16} fontWeight={700} fill={INK}>{deg}°</text>}
    </svg>
  );
}

/** 文字の はば(全角=1、半角=0.6)の 合計 */
const emWidth = (t: string) => [...t].reduce((a, c) => a + (/[ -~]/.test(c) ? 0.6 : 1), 0);

/* テープの 区切りの 文字。せまくて 12px より 小さく なる ときは「やちん / 2000円」の ように 2行に わける(2026-12-16 おかね「文字が つぶれる」) */
function tapeLabel(text: string, cx: number, w: number) {
  const one = Math.min(15, (w - 6) / Math.max(1, emWidth(text)));
  const sp = text.indexOf(" ");
  if (one >= 14 || sp < 0) return <text x={cx} y={27} textAnchor="middle" fontSize={one} fontWeight={700} fill={INK}>{text}</text>;
  const lines = [text.slice(0, sp), text.slice(sp + 1)];
  const fs = Math.min(15, ...lines.map((l) => (w - 6) / Math.max(1, emWidth(l))));
  return (
    <text x={cx} textAnchor="middle" fontSize={fs} fontWeight={700} fill={INK}>
      <tspan x={cx} y={19}>{lines[0]}</tspan>
      <tspan x={cx} y={19 + fs + 1}>{lines[1]}</tspan>
    </text>
  );
}

export function Tape({ rows, total }: { rows: { label?: string; parts: { len: number; text: string; q?: boolean }[] }[]; total?: string }) {
  // ラベルの 長さに あわせて 左の はばを とる(文字が 左で 切れないように)
  const longest = Math.max(0, ...rows.map((r) => (r.label ? [...r.label].length : 0)));
  const lw = longest ? Math.max(70, longest * 15 + 16) : 8;
  const maxLen = Math.max(...rows.map((r) => r.parts.reduce((a, p) => a + p.len, 0)));
  const u = 300 / maxLen;
  const top = total ? 38 : 6;
  // とても みじかい(0 も ふくむ)区切りは、文字を テープの 下に 出す
  const tiny = (len: number) => len * u < 28;
  const rowH = rows.some((r) => r.parts.some((p) => tiny(p.len))) ? 66 : 50;
  const h = top + rows.length * rowH;
  return (
    <svg {...svgProps(lw + 300 + 12, h, "テープ図")}>
      {total && (
        <g>
          <path d={`M${lw} 30v-8h${maxLen * u}v8`} fill="none" stroke={INK} strokeWidth={2} />
          <text x={lw + (maxLen * u) / 2} y={18} textAnchor="middle" fontSize={15} fontWeight={700} fill={INK}>{total}</text>
        </g>
      )}
      {rows.map((r, i) => {
        let x = lw;
        return (
          <g key={i} transform={`translate(0,${top + i * rowH})`}>
            {r.label && <text x={lw - 8} y={26} textAnchor="end" fontSize={15} fontWeight={700} fill={INK}>{r.label}</text>}
            {r.parts.map((p, k) => {
              const px = x;
              x += p.len * u;
              return (
                <g key={k}>
                  {p.len > 0 && <rect x={px} y={4} width={p.len * u} height={34} fill={p.q ? SUN : k % 2 ? "#ffe2df" : C1S} stroke={INK} strokeWidth={2} />}
                  {tiny(p.len) ? (
                    <text x={px + (p.len * u) / 2} y={56} textAnchor="end" fontSize={13} fontWeight={700} fill={INK}>{p.text}</text>
                  ) : (
                    tapeLabel(p.text, px + (p.len * u) / 2, p.len * u)
                  )}
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}

export const SHAPE_NAME: Record<ShapeKind, string> = {
  sankaku: "三角形",
  shikaku: "四角形",
  "chokaku-sankaku": "直角三角形",
  seihoukei: "正方形",
  chouhoukei: "長方形",
  nitouhen: "二等辺三角形",
  seisankaku: "正三角形",
  heikou: "平行四辺形",
  daikei: "台形",
  hishigata: "ひし形",
  en: "円",
  seigokaku: "正五角形",
  seirokkaku: "正六角形",
  seihakkaku: "正八角形",
};

/** 正 n 角形(下の 辺が 水平)の パス。中心 58,58 */
const seiPath = (n: number, r: number) =>
  Array.from({ length: n }, (_, i) => {
    const a = ((90 + 180 / n + (i * 360) / n) * Math.PI) / 180;
    return `${i ? "L" : "M"}${Math.round((58 + r * Math.cos(a)) * 10) / 10} ${Math.round((60 + r * Math.sin(a)) * 10) / 10}`;
  }).join("") + "Z";

const SHAPE_PATH: Record<ShapeKind, string> = {
  sankaku: "M14 96L50 14L104 80Z",
  shikaku: "M12 30L92 14L104 96L22 86Z",
  "chokaku-sankaku": "M20 96V16L100 96Z",
  seihoukei: "M18 18H98V98H18Z",
  chouhoukei: "M8 30H108V86H8Z",
  nitouhen: "M58 10L96 98H20Z",
  seisankaku: "M58 16L104 96H12Z",
  heikou: "M30 30H108L86 90H8Z",
  daikei: "M36 28H82L108 90H8Z",
  hishigata: "M58 8L100 58L58 108L16 58Z",
  en: "M58 14A44 44 0 1 1 57.9 14Z",
  seigokaku: seiPath(5, 50),
  seirokkaku: seiPath(6, 50),
  seihakkaku: seiPath(8, 50),
};

export function Shapes({ items, pick }: { items: ShapeKind[]; pick?: Pick }) {
  const s = 120;
  return (
    <svg {...svgProps(items.length * s + 8, s + 8, items.map((k) => SHAPE_NAME[k]).join("、"))}>
      {items.map((k, i) => (
        <T key={i} v={SHAPE_NAME[k]} pick={pick} box={[4 + i * s, 2, s - 4, s + 4]}>
          <g transform={`translate(${4 + i * s},4)`}>
            <path d={SHAPE_PATH[k]} fill={C1S} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
            {(k === "chokaku-sankaku") && <path d="M20 84h12v12" fill="none" stroke={C2} strokeWidth={2} />}
          </g>
        </T>
      ))}
    </svg>
  );
}

export function BarGraph({ cols, unit = "", max, tick = 1, pick }: { cols: { label: string; n: number }[]; unit?: string; max?: number; tick?: number; pick?: Pick }) {
  const top = max ?? Math.ceil(Math.max(...cols.map((c) => c.n)) / tick) * tick;
  const H = 180;
  const cw = 56;
  const left = 44;
  const w = left + cols.length * cw + 12;
  const y = (v: number) => 22 + H - (H * v) / top;
  const ticks = Math.round(top / tick);
  const labelEvery = ticks > 10 ? Math.ceil(ticks / 5) : 1;
  return (
    <svg {...svgProps(w, H + 58, `ぼうグラフ(${unit})`)}>
      {Array.from({ length: ticks + 1 }, (_, i) => (
        <g key={i}>
          <line x1={left} x2={w - 8} y1={y(i * tick)} y2={y(i * tick)} stroke={LINE} strokeWidth={i === 0 ? 2 : 1} />
          {i % labelEvery === 0 && <text x={left - 6} y={y(i * tick) + 5} textAnchor="end" fontSize={13} fill={INK}>{fmt(i * tick)}</text>}
        </g>
      ))}
      {unit && <text x={4} y={14} fontSize={12} fill={INK}>({unit})</text>}
      {cols.map((c, i) => (
        <T key={i} v={c.label} pick={pick} box={[left + i * cw + 4, 12, cw - 8, H + 44]}>
          <rect x={left + i * cw + 12} y={y(c.n)} width={cw - 24} height={22 + H - y(c.n)} fill={C1} stroke={INK} strokeWidth={2} />
          <text x={left + i * cw + cw / 2} y={H + 44} textAnchor="middle" fontSize={14} fontWeight={700} fill={INK}>{c.label}</text>
        </T>
      ))}
    </svg>
  );
}

export function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <table className="mn-ftable">
      <thead><tr>{head.map((h, i) => <th key={i}>{bun(h)}</th>)}</tr></thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>{r.map((c, j) => <td key={j}>{bun(c)}</td>)}</tr>
        ))}
      </tbody>
    </table>
  );
}

/** おれ線グラフ。点を 線で むすぶ。from〜to の めもり(tick ごと)。〜の 波線は from が 0 で ない とき */
export function LineGraph({ points, unit = "", from = 0, to, tick = 1 }: { points: { label: string; v: number }[]; unit?: string; from?: number; to?: number; tick?: number }) {
  const top = to ?? Math.ceil(Math.max(...points.map((p) => p.v)) / tick) * tick;
  const H = Math.max(180, Math.round((top - from) / tick) * 16);
  const cw = Math.max(26, Math.min(48, 300 / points.length));
  const left = 44;
  const w = left + points.length * cw + 12;
  const y = (v: number) => 22 + H - (H * (v - from)) / (top - from);
  const ticks = Math.round((top - from) / tick);
  const labelEvery = ticks > 16 ? Math.ceil(ticks / 8) : 1;
  const fs = 13;
  const px = (i: number) => left + i * cw + cw / 2;
  return (
    <svg {...svgProps(w, H + 58, `おれ線グラフ(${unit})`)}>
      {Array.from({ length: ticks + 1 }, (_, i) => (
        <g key={i}>
          <line x1={left} x2={w - 8} y1={y(from + i * tick)} y2={y(from + i * tick)} stroke={LINE} strokeWidth={i === 0 ? 2 : 1} />
          {i % labelEvery === 0 && <text x={left - 6} y={y(from + i * tick) + 5} textAnchor="end" fontSize={fs} fill={INK}>{fmt(from + i * tick)}</text>}
        </g>
      ))}
      {from !== 0 && <path d={`M${left - 8} ${y(from) + 8}l5 -4l6 4l5 -4`} fill="none" stroke={INK} strokeWidth={2} />}
      {unit && <text x={4} y={14} fontSize={12} fill={INK}>({unit})</text>}
      <polyline points={points.map((p, i) => `${px(i)},${y(p.v)}`).join(" ")} fill="none" stroke={C1} strokeWidth={3} strokeLinejoin="round" />
      {points.map((p, i) => (
        <g key={i}>
          <circle cx={px(i)} cy={y(p.v)} r={5} fill={C1} stroke={INK} strokeWidth={2} />
          <text x={px(i)} y={H + 44} textAnchor="middle" fontSize={13} fontWeight={700} fill={INK}>{p.label}</text>
        </g>
      ))}
    </svg>
  );
}

/** 2本の 直線。suichoku=直角に まじわる、heikou=どこまで のばしても まじわらない、naname=ななめに まじわる */
export function Lines({ kind }: { kind: "suichoku" | "heikou" | "naname" }) {
  const w = 220, h = 160;
  return (
    <svg {...svgProps(w, h, kind === "suichoku" ? "垂直な 2本の 直線" : kind === "heikou" ? "平行な 2本の 直線" : "ななめに まじわる 2本の 直線")}>
      {kind === "suichoku" && (
        <g>
          <line x1={20} y1={110} x2={200} y2={110} stroke={C1} strokeWidth={3} strokeLinecap="round" />
          <line x1={100} y1={14} x2={100} y2={150} stroke={C2} strokeWidth={3} strokeLinecap="round" />
          <path d="M100 92h18v18" fill="none" stroke={INK} strokeWidth={2} />
        </g>
      )}
      {kind === "heikou" && (
        <g>
          <line x1={14} y1={50} x2={206} y2={40} stroke={C1} strokeWidth={3} strokeLinecap="round" />
          <line x1={14} y1={120} x2={206} y2={110} stroke={C2} strokeWidth={3} strokeLinecap="round" />
          <line x1={60} y1={48} x2={60} y2={118} stroke={INK} strokeWidth={1.5} strokeDasharray="4 4" />
          <line x1={160} y1={43} x2={160} y2={113} stroke={INK} strokeWidth={1.5} strokeDasharray="4 4" />
        </g>
      )}
      {kind === "naname" && (
        <g>
          <line x1={20} y1={110} x2={200} y2={110} stroke={C1} strokeWidth={3} strokeLinecap="round" />
          <line x1={60} y1={150} x2={160} y2={14} stroke={C2} strokeWidth={3} strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}

const PIE = [C1, C2, SUN, "#14b8a6", "#a78bfa", "#9ca3af"];
/** 円グラフ。parts は 百分率(合計 100)。12時の 向きから 時計回りに、大きい 順に ならべて 書く */
export function PieGraph({ parts }: { parts: { label: string; pct: number }[] }) {
  // 小さい 部分(15%未満)の 名前は 円の 外に 出す
  const R = 82, cx = 160, cy = 128;
  const starts = parts.map((_, i) => -90 + (parts.slice(0, i).reduce((t, p) => t + p.pct, 0) * 360) / 100);
  const pt = (a: number, r: number) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)];
  return (
    <svg {...svgProps(320, 256, `円グラフ。${parts.map((p) => `${p.label} ${p.pct}%`).join("、")}`)}>
      {parts.map((p, i) => {
        const a0 = starts[i];
        const a1 = a0 + (p.pct * 360) / 100;
        const mid = (a0 + a1) / 2;
        const [x0, y0] = pt(a0, R), [x1, y1] = pt(a1, R);
        const inside = p.pct >= 15;
        const [lx, ly] = pt(mid, inside ? R * 0.58 : R + 30);
        const [ex, ey] = pt(mid, R + 4);
        const [tx, ty] = pt(mid, R + 16);
        const fill = PIE[i % PIE.length];
        const ink = inside && (fill === C1 || fill === C2) ? "#fff" : INK;
        const d = `M${cx} ${cy}L${x0} ${y0}A${R} ${R} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1}Z`;
        return (
          <g key={i}>
            <path d={d} fill={fill} stroke={INK} strokeWidth={2} />
            {!inside && <line x1={ex} y1={ey} x2={tx} y2={ty} stroke={INK} strokeWidth={1.5} />}
            <text x={lx} y={ly - 2} textAnchor="middle" fontSize={12} fontWeight={700} fill={ink}>{p.label}</text>
            <text x={lx} y={ly + 13} textAnchor="middle" fontSize={12} fill={ink}>{p.pct}%</text>
          </g>
        );
      })}
    </svg>
  );
}

/** 帯グラフ。parts は 百分率(合計 100)。左から 大きい 順。小さい 部分(18%未満)の 名前は 帯の 下に 出す */
export function BandGraph({ parts }: { parts: { label: string; pct: number }[] }) {
  const W = 300, x0 = 10, top = 22, bh = 44;
  const xs = parts.map((_, i) => x0 + (W * parts.slice(0, i).reduce((t, p) => t + p.pct, 0)) / 100);
  let small = 0;
  const below = parts.map((p) => (p.pct >= 18 ? -1 : small++));
  return (
    <svg {...svgProps(W + 20, 116, `帯グラフ。${parts.map((p) => `${p.label} ${p.pct}%`).join("、")}`)}>
      {[0, 25, 50, 75, 100].map((v) => (
        <g key={v}>
          <text x={x0 + (W * v) / 100} y={12} textAnchor="middle" fontSize={11} fill={INK}>{v}</text>
          <line x1={x0 + (W * v) / 100} x2={x0 + (W * v) / 100} y1={14} y2={top} stroke={INK} strokeWidth={1.5} />
        </g>
      ))}
      {parts.map((p, i) => {
        const w = (W * p.pct) / 100;
        const x = xs[i];
        const fill = PIE[i % PIE.length];
        const ink = fill === C1 || fill === C2 ? "#fff" : INK;
        const k = below[i];
        const cxm = x + w / 2;
        const lx = Math.min(W + x0 - 30, Math.max(x0 + 30, cxm));
        return (
          <g key={i}>
            <rect x={x} y={top} width={w} height={bh} fill={fill} stroke={INK} strokeWidth={2} />
            {k < 0 ? (
              <>
                <text x={cxm} y={top + 19} textAnchor="middle" fontSize={13} fontWeight={700} fill={ink}>{p.label}</text>
                <text x={cxm} y={top + 36} textAnchor="middle" fontSize={12} fill={ink}>{p.pct}%</text>
              </>
            ) : (
              <>
                <line x1={cxm} y1={top + bh} x2={lx} y2={top + bh + 10 + k * 22} stroke={INK} strokeWidth={1.2} />
                <text x={lx} y={top + bh + 22 + k * 22} textAnchor="middle" fontSize={12} fill={INK}>{`${p.label} ${p.pct}%`}</text>
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/** ドットプロット。数直線の 上に、同じ 値の 数だけ ●を 積む。mean に ▲(平均) */
export function DotPlot({ values, from, to, step = 1, unit = "", mean }: { values: number[]; from: number; to: number; step?: number; unit?: string; mean?: number }) {
  const n = Math.round((to - from) / step);
  const cw = Math.max(16, Math.min(30, 300 / n));
  const W = n * cw + 40;
  const counts = new Map<number, number>();
  values.forEach((v) => counts.set(v, (counts.get(v) ?? 0) + 1));
  const maxC = Math.max(...counts.values());
  const r = Math.min(7, cw / 2 - 1);
  const H = maxC * (r * 2 + 2) + 68;
  const base = H - 44;
  const x = (v: number) => 20 + ((v - from) / step) * cw;
  return (
    <svg {...svgProps(W, H, `ドットプロット(${unit})`)}>
      <line x1={10} x2={W - 10} y1={base} y2={base} stroke={INK} strokeWidth={2} />
      {Array.from({ length: n + 1 }, (_, i) => (
        <g key={i}>
          <line x1={x(from + i * step)} x2={x(from + i * step)} y1={base} y2={base + 6} stroke={INK} strokeWidth={1.5} />
          {(n <= 12 || i % 2 === 0) && <text x={x(from + i * step)} y={base + 20} textAnchor="middle" fontSize={12} fill={INK}>{fmt(from + i * step)}</text>}
        </g>
      ))}
      {[...counts.entries()].flatMap(([v, c]) => Array.from({ length: c }, (_, k) => <circle key={`${v}-${k}`} cx={x(v)} cy={base - r - 2 - k * (r * 2 + 2)} r={r} fill={C1} stroke={INK} strokeWidth={1.5} />))}
      {mean !== undefined && <path d={`M${x(mean)} ${base + 8}l-6 10h12z`} fill={C2} stroke={INK} strokeWidth={1.5} />}
      {unit && <text x={W - 10} y={base + 34} textAnchor="end" fontSize={11} fill={INK}>({unit})</text>}
    </svg>
  );
}
