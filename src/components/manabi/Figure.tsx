import type { Figure as Fig } from "@/lib/manabi/types";

/*
 * Web教科書の図。すべて SVG で描き、データから同じ見た目で出す。
 * 色は市の色(#1a6e5a)を基調に、2つ目のまとまりはだいだい色。
 */

const C1 = "#1a6e5a";
const C2 = "#e08a3c";
const INK = "#333";
const LINE = "#b8b8b8";
const R = 13; // ●の半径
const S = 34; // ●の間かく

function svgProps(w: number, h: number, label: string) {
  return {
    viewBox: `0 0 ${w} ${h}`,
    width: "100%",
    style: { maxWidth: w, height: "auto", display: "block" } as const,
    role: "img",
    "aria-label": label,
  };
}

function Dots({ n, cols = 5 }: { n: number; cols?: number }) {
  const rows = Math.max(1, Math.ceil(n / cols));
  const w = Math.max(1, Math.min(n, cols)) * S + 8;
  const h = rows * S + 8;
  return (
    <svg {...svgProps(w, h, `●が${n}こ`)}>
      {Array.from({ length: n }, (_, i) => (
        <circle key={i} cx={4 + S / 2 + (i % cols) * S} cy={4 + S / 2 + Math.floor(i / cols) * S} r={R} fill={C1} />
      ))}
    </svg>
  );
}

function Groups({ parts }: { parts: number[] }) {
  const colors = [C1, C2, "#5f97cf"];
  const gap = 28;
  const total = parts.reduce((a, b) => a + b, 0);
  const w = total * S + gap * (parts.length - 1) + 8;
  let x = 4;
  const items: React.ReactNode[] = [];
  parts.forEach((p, gi) => {
    for (let i = 0; i < p; i++) {
      items.push(<circle key={`${gi}-${i}`} cx={x + S / 2} cy={4 + S / 2} r={R} fill={colors[gi % 3]} />);
      x += S;
    }
    x += gap;
  });
  return <svg {...svgProps(w, S + 8, `${parts.join("こと")}こ`)}>{items}</svg>;
}

function Take({ n, minus }: { n: number; minus: number }) {
  const cols = 10;
  const rows = Math.ceil(n / cols);
  const w = Math.min(n, cols) * S + 8;
  return (
    <svg {...svgProps(w, rows * S + 8, `${n}こから${minus}こをとる`)}>
      {Array.from({ length: n }, (_, i) => {
        const cx = 4 + S / 2 + (i % cols) * S;
        const cy = 4 + S / 2 + Math.floor(i / cols) * S;
        const gone = i >= n - minus;
        return (
          <g key={i}>
            <circle cx={cx} cy={cy} r={R} fill={gone ? "#fff" : C1} stroke={C1} strokeWidth={2} />
            {gone && <path d={`M${cx - 9} ${cy - 9}L${cx + 9} ${cy + 9}M${cx + 9} ${cy - 9}L${cx - 9} ${cy + 9}`} stroke={C2} strokeWidth={3} />}
          </g>
        );
      })}
    </svg>
  );
}

function Match({ top, bottom }: { top: number; bottom: number }) {
  const n = Math.max(top, bottom);
  const w = n * S + 8;
  const h = S * 3;
  return (
    <svg {...svgProps(w, h, `上が${top}こ、下が${bottom}こ`)}>
      {Array.from({ length: Math.min(top, bottom) }, (_, i) => (
        <line key={`l${i}`} x1={4 + S / 2 + i * S} y1={S / 2 + R} x2={4 + S / 2 + i * S} y2={S * 2.5 - R} stroke={LINE} strokeWidth={2} />
      ))}
      {Array.from({ length: top }, (_, i) => (
        <circle key={`t${i}`} cx={4 + S / 2 + i * S} cy={S / 2} r={R} fill={C1} />
      ))}
      {Array.from({ length: bottom }, (_, i) => (
        <circle key={`b${i}`} cx={4 + S / 2 + i * S} cy={S * 2.5} r={R} fill={C2} />
      ))}
    </svg>
  );
}

function TenFrame({ n }: { n: number }) {
  const frames = Math.max(1, Math.ceil(n / 10));
  const cell = 36;
  const fw = cell * 5;
  const fh = cell * 2;
  const w = frames * (fw + 16);
  return (
    <svg {...svgProps(w, fh + 8, `10のわくに${n}こ`)}>
      {Array.from({ length: frames }, (_, f) => (
        <g key={f} transform={`translate(${4 + f * (fw + 16)},4)`}>
          {Array.from({ length: 10 }, (_, i) => {
            const x = (i % 5) * cell;
            const y = Math.floor(i / 5) * cell;
            const filled = f * 10 + i < n;
            return (
              <g key={i}>
                <rect x={x} y={y} width={cell} height={cell} fill="#fff" stroke={INK} strokeWidth={1.5} />
                {filled && <circle cx={x + cell / 2} cy={y + cell / 2} r={12} fill={f === 0 ? C1 : C2} />}
              </g>
            );
          })}
        </g>
      ))}
    </svg>
  );
}

function Tens({ tens, ones }: { tens: number; ones: number }) {
  const bw = 16;
  const bh = 120;
  const w = tens * (bw + 10) + 24 + Math.min(ones, 5) * 24 + 8;
  return (
    <svg {...svgProps(Math.max(w, 60), bh + 10, `10のたばが${tens}こと、ばらが${ones}こ`)}>
      {Array.from({ length: tens }, (_, t) => (
        <g key={t} transform={`translate(${4 + t * (bw + 10)},4)`}>
          <rect width={bw} height={bh} fill="#fff" stroke={C1} strokeWidth={2} />
          {Array.from({ length: 9 }, (_, i) => (
            <line key={i} x1={0} x2={bw} y1={((i + 1) * bh) / 10} y2={((i + 1) * bh) / 10} stroke={C1} strokeWidth={1} />
          ))}
        </g>
      ))}
      {Array.from({ length: ones }, (_, i) => (
        <rect
          key={i}
          x={4 + tens * (bw + 10) + 16 + (i % 5) * 24}
          y={4 + bh - 12 - Math.floor(i / 5) * 24}
          width={bw}
          height={12}
          fill={C2}
        />
      ))}
    </svg>
  );
}

function Clock({ h, m }: { h: number; m: number }) {
  const c = 80;
  const r = 70;
  const ha = (((h % 12) + m / 60) * 30 * Math.PI) / 180;
  const ma = (m * 6 * Math.PI) / 180;
  return (
    <svg {...svgProps(160, 160, `とけい ${h}じ${m === 0 ? "" : m === 30 ? "はん" : `${m}ふん`}`)}>
      <circle cx={c} cy={c} r={r} fill="#fff" stroke={INK} strokeWidth={3} />
      {Array.from({ length: 60 }, (_, i) => {
        const a = (i * 6 * Math.PI) / 180;
        const r1 = i % 5 === 0 ? r - 9 : r - 5;
        return (
          <line key={i} x1={c + Math.sin(a) * r1} y1={c - Math.cos(a) * r1} x2={c + Math.sin(a) * (r - 1)} y2={c - Math.cos(a) * (r - 1)} stroke={INK} strokeWidth={i % 5 === 0 ? 2 : 1} />
        );
      })}
      {Array.from({ length: 12 }, (_, i) => {
        const n = i + 1;
        const a = (n * 30 * Math.PI) / 180;
        return (
          <text key={n} x={c + Math.sin(a) * (r - 20)} y={c - Math.cos(a) * (r - 20) + 5} textAnchor="middle" fontSize={14} fill={INK}>
            {n}
          </text>
        );
      })}
      <line x1={c} y1={c} x2={c + Math.sin(ha) * 36} y2={c - Math.cos(ha) * 36} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <line x1={c} y1={c} x2={c + Math.sin(ma) * 50} y2={c - Math.cos(ma) * 50} stroke={C1} strokeWidth={4} strokeLinecap="round" />
      <circle cx={c} cy={c} r={4} fill={INK} />
    </svg>
  );
}

function Bars({ items, unit }: { items: { label: string; len: number }[]; unit?: boolean }) {
  const u = 26;
  const lw = 40;
  const max = Math.max(...items.map((i) => i.len));
  const w = lw + max * u + 8;
  return (
    <svg {...svgProps(w, items.length * 40 + 4, "テープの長さくらべ")}>
      <line x1={lw} y1={0} x2={lw} y2={items.length * 40} stroke={INK} strokeWidth={2} />
      {items.map((it, i) => (
        <g key={i} transform={`translate(0,${4 + i * 40})`}>
          <text x={lw - 10} y={22} textAnchor="end" fontSize={18} fill={INK}>
            {it.label}
          </text>
          <rect x={lw} y={6} width={it.len * u} height={22} fill={i % 2 ? C2 : C1} rx={2} />
          {unit &&
            Array.from({ length: it.len - 1 }, (_, k) => (
              <line key={k} x1={lw + (k + 1) * u} x2={lw + (k + 1) * u} y1={6} y2={28} stroke="#fff" strokeWidth={2} />
            ))}
        </g>
      ))}
    </svg>
  );
}

function NumLine({ from, to, marks = [], blank = [] }: { from: number; to: number; marks?: number[]; blank?: number[] }) {
  const n = to - from;
  const step = Math.min(40, Math.max(22, 560 / n));
  const w = n * step + 40;
  return (
    <svg {...svgProps(w, 64, `${from}から${to}までのかずの線`)}>
      <line x1={20} y1={24} x2={20 + n * step} y2={24} stroke={INK} strokeWidth={2} />
      {Array.from({ length: n + 1 }, (_, i) => {
        const v = from + i;
        const x = 20 + i * step;
        const big = v % 5 === 0;
        const showLabel = n <= 20 || v % 10 === 0 || marks.includes(v);
        return (
          <g key={i}>
            <line x1={x} x2={x} y1={big ? 12 : 17} y2={31} stroke={INK} strokeWidth={big ? 2 : 1} />
            {marks.includes(v) && <path d={`M${x} 10l-6 -9h12z`} fill={C2} />}
            {blank.includes(v) ? (
              <rect x={x - 12} y={38} width={24} height={22} fill="#fff" stroke={C2} strokeWidth={2} />
            ) : (
              showLabel && (
                <text x={x} y={54} textAnchor="middle" fontSize={14} fill={INK}>
                  {v}
                </text>
              )
            )}
          </g>
        );
      })}
    </svg>
  );
}

function Row({ items, mark = [] }: { items: string[]; mark?: number[] }) {
  const s = 44;
  const w = items.length * s + 8;
  return (
    <svg {...svgProps(w, s + 12, items.join(" "))}>
      {items.map((it, i) => (
        <g key={i}>
          {mark.includes(i) && <rect x={4 + i * s} y={4} width={s - 4} height={s} rx={6} fill="#fdebd9" stroke={C2} strokeWidth={2} />}
          <text x={4 + i * s + (s - 4) / 2} y={s - 6} textAnchor="middle" fontSize={30}>
            {it}
          </text>
        </g>
      ))}
    </svg>
  );
}

function Graph({ cols }: { cols: { icon: string; n: number }[] }) {
  const s = 40;
  const max = Math.max(...cols.map((c) => c.n));
  const w = cols.length * (s + 8) + 8;
  const h = (max + 1) * s + 10;
  return (
    <svg {...svgProps(w, h, "えのグラフ")}>
      <line x1={4} x2={w - 4} y1={max * s + 4} y2={max * s + 4} stroke={INK} strokeWidth={2} />
      {cols.map((c, ci) => (
        <g key={ci} transform={`translate(${8 + ci * (s + 8)},0)`}>
          {Array.from({ length: c.n }, (_, i) => (
            <g key={i}>
              <rect x={0} y={4 + (max - 1 - i) * s} width={s} height={s} fill="#fff" stroke={LINE} />
              <circle cx={s / 2} cy={4 + (max - 1 - i) * s + s / 2} r={13} fill={C1} />
            </g>
          ))}
          <text x={s / 2} y={max * s + s - 2} textAnchor="middle" fontSize={26}>
            {c.icon}
          </text>
        </g>
      ))}
    </svg>
  );
}

function Cups({ items }: { items: { label: string; level: number; cap?: number }[] }) {
  const cw = 70;
  const ch = 110;
  const w = items.length * (cw + 30) + 10;
  return (
    <svg {...svgProps(w, ch + 40, "かさくらべ")}>
      {items.map((it, i) => {
        const cap = it.cap ?? 10;
        const x = 10 + i * (cw + 30);
        const fh = (ch * it.level) / cap;
        return (
          <g key={i}>
            <rect x={x} y={10 + ch - fh} width={cw} height={fh} fill="#9cc9e6" />
            <path d={`M${x} 10v${ch}h${cw}v${-ch}`} fill="none" stroke={INK} strokeWidth={3} />
            <text x={x + cw / 2} y={ch + 34} textAnchor="middle" fontSize={18} fill={INK}>
              {it.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function Grid({ items }: { items: { label: string; w: number; h: number }[] }) {
  const c = 24;
  const maxH = Math.max(...items.map((i) => i.h));
  const offsets = items.map((_, i) => 8 + items.slice(0, i).reduce((a, it) => a + it.w * c + 30, 0));
  const x = 8 + items.reduce((a, it) => a + it.w * c + 30, 0);
  const nodes = items.map((it, i) => {
    return (
      <g key={i} transform={`translate(${offsets[i]},8)`}>
        {Array.from({ length: it.w * it.h }, (_, k) => (
          <rect key={k} x={(k % it.w) * c} y={Math.floor(k / it.w) * c} width={c} height={c} fill={i % 2 ? "#fdebd9" : "#e7f2ee"} stroke={i % 2 ? C2 : C1} />
        ))}
        <text x={(it.w * c) / 2} y={maxH * c + 26} textAnchor="middle" fontSize={18} fill={INK}>
          {it.label}
        </text>
      </g>
    );
  });
  return <svg {...svgProps(x, maxH * c + 40, "ひろさくらべ")}>{nodes}</svg>;
}

function Solid({ kind, x }: { kind: "hako" | "saikoro" | "tsutsu" | "ball"; x: number }) {
  const st = { stroke: INK, strokeWidth: 2 };
  switch (kind) {
    case "hako":
      return (
        <g transform={`translate(${x},20)`}>
          <path d="M0 30h90v50H0z" fill="#e7f2ee" {...st} />
          <path d="M0 30l20-20h90l-20 20z" fill="#cfe5dc" {...st} />
          <path d="M90 30l20-20v50l-20 20z" fill="#b5d6c9" {...st} />
        </g>
      );
    case "saikoro":
      return (
        <g transform={`translate(${x},20)`}>
          <path d="M0 25h55v55H0z" fill="#fdebd9" {...st} />
          <path d="M0 25l18-18h55l-18 18z" fill="#f8d9b9" {...st} />
          <path d="M55 25l18-18v55l-18 18z" fill="#f2c79c" {...st} />
        </g>
      );
    case "tsutsu":
      return (
        <g transform={`translate(${x},14)`}>
          <path d="M0 16v62a32 10 0 0 0 64 0V16" fill="#dbe9f6" {...st} />
          <ellipse cx={32} cy={16} rx={32} ry={10} fill="#c3dbf0" {...st} />
        </g>
      );
    case "ball":
      return (
        <g transform={`translate(${x},20)`}>
          <circle cx={36} cy={44} r={36} fill="#f6e2ea" {...st} />
          <path d="M8 34q28 12 56 0" fill="none" stroke="#fff" strokeWidth={4} />
        </g>
      );
  }
}

function Solids({ items }: { items: ("hako" | "saikoro" | "tsutsu" | "ball")[] }) {
  const names = { hako: "はこのかたち", saikoro: "さいころのかたち", tsutsu: "つつのかたち", ball: "ボールのかたち" };
  return (
    <svg {...svgProps(items.length * 140, 130, items.map((i) => names[i]).join("、"))}>
      {items.map((k, i) => (
        <Solid key={i} kind={k} x={10 + i * 140} />
      ))}
    </svg>
  );
}

function Tiles({ cells }: { cells: [number, number, number][] }) {
  // [列, 行, 向き(0〜3)] の直角二等辺三角形。1マス40
  const s = 40;
  const maxX = Math.max(...cells.map((c) => c[0])) + 1;
  const maxY = Math.max(...cells.map((c) => c[1])) + 1;
  const tri = (o: number) =>
    ["M0 0h40v40z", "M40 0v40h-40z", "M0 0v40h40z", "M0 0h40l-40 40z"][o % 4];
  return (
    <svg {...svgProps(maxX * s + 8, maxY * s + 8, "いろいたでつくったかたち")}>
      {cells.map(([x, y, o], i) => (
        <path key={i} d={tri(o)} transform={`translate(${4 + x * s},${4 + y * s})`} fill={i % 2 ? C2 : C1} stroke="#fff" strokeWidth={2} />
      ))}
    </svg>
  );
}

export default function Figure({ fig }: { fig: Fig }) {
  switch (fig.k) {
    case "dots": return <Dots n={fig.n} cols={fig.cols} />;
    case "groups": return <Groups parts={fig.parts} />;
    case "take": return <Take n={fig.n} minus={fig.minus} />;
    case "match": return <Match top={fig.top} bottom={fig.bottom} />;
    case "tenframe": return <TenFrame n={fig.n} />;
    case "tens": return <Tens tens={fig.tens} ones={fig.ones} />;
    case "clock": return <Clock h={fig.h} m={fig.m} />;
    case "bars": return <Bars items={fig.items} unit={fig.unit} />;
    case "line": return <NumLine from={fig.from} to={fig.to} marks={fig.marks} blank={fig.blank} />;
    case "row": return <Row items={fig.items} mark={fig.mark} />;
    case "graph": return <Graph cols={fig.cols} />;
    case "cups": return <Cups items={fig.items} />;
    case "grid": return <Grid items={fig.items} />;
    case "solids": return <Solids items={fig.items} />;
    case "tiles": return <Tiles cells={fig.cells} />;
  }
}
