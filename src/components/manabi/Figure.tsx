import type { Figure as Fig } from "@/lib/manabi/types";
import { IllustAt, type IllustName } from "./Illust";
import { Rittai, Zu } from "./Figure3";
import { Angle, ArrayFig, BandGraph, BarGraph, DotPlot, Frac, LineGraph, Lines, PieGraph, Place, Rect, Scale, SHAPE_NAME, Shapes, Table, Tape } from "./Figure2";

/*
 * Web教科書の図。すべて SVG で描き、データから同じ見た目で出す。
 * 色は まなびデザインシステムの さんすう色(青)と、2つ目のまとまりは さんご色。
 */

const C1 = "#3a5bff";
const C2 = "#ff5a4e";
const INK = "#1e2246";
const LINE = "#c9c4b8";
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

/* ---------- タッチで えらぶ ---------- */
/** 図の中を タッチして こたえる ときの しくみ。pick が なければ ふつうの 図 */
export type Pick = { value: string | null; on: (v: string) => void; result?: "ok" | "ng" | null };
/** 絵の なまえ(こたえの ことばと そろえる) */
export const ICON_NAME: Partial<Record<IllustName, string>> = {
  dog: "いぬ", cat: "ねこ", rabbit: "うさぎ", bear: "くま", panda: "パンダ", pig: "ぶた",
  fish: "さかな", onigiri: "おにぎり", flower: "はな", apple: "りんご", banana: "バナナ", candy: "あめ", orange: "みかん",
  donguri: "どんぐり", isu: "いす", ball: "ボール", leaf: "はっぱ", boy: "おとこのこ", girl: "おんなのこ", kingyo: "きんぎょ",
};
export const SOLID_NAME = { hako: "はこの かたち", saikoro: "はこの かたち", tsutsu: "つつの かたち", ball: "ボールの かたち" } as const;

/**
 * 1対1の 図で タッチする ときの なまえ。上と 下が ちがう 絵なら 絵の なまえ(「いぬ」を タッチ)、
 * そうで なければ「うえ」「した」(12/13 たか「うえと したの どっちが おおい? は わからない」ので、1年では 絵の なまえを つかう)
 */
function matchNames(fig: Extract<Fig, { k: "match" }>): [string, string] {
  const a = fig.topIcons?.length === 1 ? ICON_NAME[fig.topIcons[0]] : undefined;
  const b = fig.bottomIcons?.length === 1 ? ICON_NAME[fig.bottomIcons[0]] : undefined;
  return a && b && a !== b ? [a, b] : ["うえ", "した"];
}

/** この 図で タッチして えらべる こたえ */
export function pickValues(fig: Fig): string[] {
  switch (fig.k) {
    case "match": return matchNames(fig);
    case "bars": case "cups": case "grid": return fig.items.map((i) => i.label);
    case "graph": return fig.cols.map((c) => ICON_NAME[c.icon] ?? "");
    case "row": return fig.items.map((i) => ICON_NAME[i] ?? "");
    case "solids": return fig.items.map((i) => SOLID_NAME[i]);
    case "letters": return fig.chars;
    case "palette": return fig.colors;
    case "shapes": return fig.items.map((k) => SHAPE_NAME[k]);
    case "bargraph": return fig.cols.map((c) => c.label);
    default: return [];
  }
}

export function T({ v, pick, children, box }: { v: string; pick?: Pick; children: React.ReactNode; box: [number, number, number, number] }) {
  if (!pick) return <g>{children}</g>;
  const on = pick.value === v;
  const state = on ? pick.result ?? "" : "";
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={v}
      aria-pressed={on}
      className={`fg-tap ${on ? "on" : ""} ${state}`}
      onClick={() => pick.on(v)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          pick.on(v);
        }
      }}
    >
      <rect className="fg-hit" x={box[0]} y={box[1]} width={box[2]} height={box[3]} rx={12} />
      {children}
    </g>
  );
}

function Dots({ n, cols = 5 }: { n: number; cols?: number }) {
  const rows = Math.max(1, Math.ceil(n / cols));
  const w = Math.max(1, Math.min(n, cols)) * S + 8;
  const h = rows * S + 8;
  return (
    <svg {...svgProps(w, h, `●が${n}こ`)}>
      {Array.from({ length: n }, (_, i) => (
        <circle key={i} cx={4 + S / 2 + (i % cols) * S} cy={4 + S / 2 + Math.floor(i / cols) * S} r={R} fill={C1} stroke={INK} strokeWidth={2} />
      ))}
    </svg>
  );
}

function Groups({ parts, icons, plate }: { parts: number[]; icons?: IllustName[]; plate?: boolean }) {
  const colors = [C1, C2, "#14b8a6"];
  const gap = 28;
  const cs = icons?.length ? 46 : S; // 絵は ●より 大きく
  const pad = plate ? 10 : 0;
  const gw = parts.map((p) => p * cs + pad * 2);
  // なかまが 多くて 横に 長く なる ときは、なかまごとに 折りかえす(スマホで 小さく なりすぎない)
  const MAXW = 400;
  const rows: number[][] = [[]];
  let rw = 0;
  parts.forEach((_, gi) => {
    const add = gw[gi] + (rows[rows.length - 1].length ? gap : 0);
    if (rows[rows.length - 1].length && rw + add > MAXW) {
      rows.push([]);
      rw = 0;
    }
    rows[rows.length - 1].push(gi);
    rw += gw[gi] + (rows[rows.length - 1].length > 1 ? gap : 0);
  });
  const rowH = cs + 8 + (plate ? 14 : 0);
  const w = Math.max(...rows.map((r) => r.reduce((a, gi, k) => a + gw[gi] + (k ? gap : 0), 0))) + 8;
  const items: React.ReactNode[] = [];
  rows.forEach((r, ri) => {
    let x = 4;
    const y0 = 4 + ri * rowH;
    r.forEach((gi) => {
      if (plate) items.push(<ellipse key={`p${gi}`} cx={x + gw[gi] / 2} cy={y0 + cs - 2} rx={gw[gi] / 2} ry={9} fill="#fff" stroke={INK} strokeWidth={2} />);
      for (let i = 0; i < parts[gi]; i++) {
        const ic = icons?.[gi % icons.length];
        const cx = x + pad + i * cs;
        items.push(
          ic ? (
            <IllustAt key={`${gi}-${i}`} name={ic} x={cx + 1} y={y0 + 1} size={cs - 2} />
          ) : (
            <circle key={`${gi}-${i}`} cx={cx + cs / 2} cy={y0 + cs / 2} r={R} fill={colors[gi % 3]} stroke={INK} strokeWidth={2} />
          ),
        );
      }
      x += gw[gi] + gap;
    });
  });
  return <svg {...svgProps(w, rows.length * rowH + 4, `${parts.join("と")}`)}>{items}</svg>;
}

function Take({ n, minus, icon }: { n: number; minus: number; icon?: IllustName }) {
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
            {icon ? (
              <g opacity={gone ? 0.35 : 1}><IllustAt name={icon} x={cx - S / 2 + 1} y={cy - S / 2 + 1} size={S - 2} /></g>
            ) : (
              <circle cx={cx} cy={cy} r={R} fill={gone ? "#fff" : C1} stroke={INK} strokeWidth={2} strokeDasharray={gone ? "4 3" : undefined} />
            )}
            {gone && <path d={`M${cx - 9} ${cy - 9}L${cx + 9} ${cy + 9}M${cx + 9} ${cy - 9}L${cx - 9} ${cy + 9}`} stroke={C2} strokeWidth={3.5} strokeLinecap="round" />}
          </g>
        );
      })}
    </svg>
  );
}

/**
 * 1対1で むすんで くらべる。絵(topIcons / bottomIcons)が あれば ●に おきかえず その絵を むすぶ
 * (「絵が ●に なる」と「●を むすぶ」の 2つを いっぺんに させない)。
 */
function Match({ top, bottom, topIcons, bottomIcons, pick }: { top: number; bottom: number; topIcons?: IllustName[]; bottomIcons?: IllustName[]; pick?: Pick }) {
  // 線で むすばない。1つずつ くばった ように、下の ものを 上の すぐ 下に おく。
  // 相手が いない ものは 点線の 丸で かこむ(「もらえない」「あまった」が 見える)
  const pic = !!(topIcons?.length || bottomIcons?.length);
  const s = pic ? 52 : S;
  const n = Math.max(top, bottom);
  const w = n * s + 8;
  const gap = pic ? 6 : 10;
  const h = s * 2 + gap + 4;
  const r = pic ? s / 2 - 4 : R;
  const cx = (i: number) => 4 + s / 2 + i * s;
  const yT = s / 2 + 2, yB = s * 1.5 + gap + 2;
  const pair = Math.min(top, bottom);
  const names = matchNames({ k: "match", top, bottom, topIcons, bottomIcons });
  const item = (icons: IllustName[] | undefined, i: number, cy: number, fill: string, key: string) =>
    icons?.length ? (
      <IllustAt key={key} name={icons[i % icons.length]} x={cx(i) - r} y={cy - r} size={r * 2} />
    ) : (
      <circle key={key} cx={cx(i)} cy={cy} r={R} fill={fill} stroke={INK} strokeWidth={2} />
    );
  return (
    <svg {...svgProps(w, h, `上が${top}こ、下が${bottom}こ。1つずつ くばると ${top === bottom ? "ぴったり" : `${Math.abs(top - bottom)}こ ${top > bottom ? "上" : "下"}が あまる`}`)}>
      {Array.from({ length: pair }, (_, i) => (
        <rect key={`p${i}`} x={cx(i) - s / 2 + 3} y={2} width={s - 6} height={h - 4} rx={(s - 6) / 2} fill="#fff6d6" />
      ))}
      {Array.from({ length: n - pair }, (_, j) => {
        const i = pair + j;
        return <circle key={`x${i}`} cx={cx(i)} cy={top > bottom ? yT : yB} r={r + 3} fill="none" stroke="#ff4d4d" strokeWidth={2} strokeDasharray="5 4" />;
      })}
      <T v={names[0]} pick={pick} box={[0, 0, top * s + 8, s + 2]}>
        {Array.from({ length: top }, (_, i) => item(topIcons, i, yT, C1, `t${i}`))}
      </T>
      <T v={names[1]} pick={pick} box={[0, s + gap, bottom * s + 8, s + 2]}>
        {Array.from({ length: bottom }, (_, i) => item(bottomIcons, i, yB, C2, `b${i}`))}
      </T>
    </svg>
  );
}

function TenFrame({ n, focus }: { n: number; focus?: "empty" | "rest" }) {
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
            // 数えて ほしい ところだけ こく、ほかは うすく
            const dim = (focus === "empty" && filled) || (focus === "rest" && f === 0);
            const hot = focus === "empty" && !filled;
            return (
              <g key={i}>
                <rect x={x} y={y} width={cell} height={cell} fill={hot ? "#ffe3df" : "#fff"} stroke={INK} strokeWidth={2} />
                {filled && (dim
                  ? <circle cx={x + cell / 2} cy={y + cell / 2} r={10} fill="#d5dcf7" stroke="#a7b1d6" strokeWidth={1.5} />
                  : <circle cx={x + cell / 2} cy={y + cell / 2} r={12} fill={f === 0 ? C1 : C2} stroke={INK} strokeWidth={2} />)}
                {hot && <circle cx={x + cell / 2} cy={y + cell / 2} r={12} fill="none" stroke={C2} strokeWidth={2.5} strokeDasharray="5 3" />}
              </g>
            );
          })}
        </g>
      ))}
    </svg>
  );
}

/* 10のたば = ストロー10本を わごむで まとめたもの。ばら = 1本ずつの ストロー */
function Straw({ x, y, h, color }: { x: number; y: number; h: number; color: string }) {
  return <rect x={x} y={y} width={6} height={h} rx={3} fill={color} stroke={INK} strokeWidth={1.5} />;
}
function Tens({ tens, ones }: { tens: number; ones: number }) {
  const bh = 112;
  const bundle = 10 * 6 + 2; // 1たばの はば
  const gap = 18;
  const onesX = 4 + tens * (bundle + gap) + (tens ? 8 : 0);
  const w = onesX + ones * 12 + 8;
  return (
    <svg {...svgProps(Math.max(w, 60), bh + 12, `10のたばが${tens}こと、ばらが${ones}ぽん`)}>
      {Array.from({ length: tens }, (_, t) => (
        <g key={t} transform={`translate(${4 + t * (bundle + gap)},6)`}>
          {Array.from({ length: 10 }, (_, i) => (
            <Straw key={i} x={1 + i * 6} y={i % 2 ? 2 : 0} h={bh - 2} color={i % 2 ? "#8ea0ff" : C1} />
          ))}
          <rect x={-2} y={bh / 2 - 7} width={bundle + 4} height={14} rx={7} fill="#ffd23f" stroke={INK} strokeWidth={2} />
        </g>
      ))}
      {Array.from({ length: ones }, (_, i) => (
        <Straw key={i} x={onesX + i * 12} y={6 + (i % 2) * 3} h={bh - 4} color={C2} />
      ))}
    </svg>
  );
}

function Clock({ h, m }: { h: number; m: number }) {
  // 小数の まるめ(サーバーと ブラウザで 三角関数の 末尾の けたが ちがい、表示が ずれるのを ふせぐ)
  const f = (v: number) => Math.round(v * 100) / 100;
  const c = 80;
  const r = 70;
  const ha = (((h % 12) + m / 60) * 30 * Math.PI) / 180;
  const ma = (m * 6 * Math.PI) / 180;
  return (
    <svg {...svgProps(160, 160, `とけい ${h}じ${m === 0 ? "" : m === 30 ? "はん" : `${m}ふん`}`)}>
      <circle cx={c} cy={c} r={r} fill="#fff" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 60 }, (_, i) => {
        const a = (i * 6 * Math.PI) / 180;
        const r1 = i % 5 === 0 ? r - 9 : r - 5;
        return (
          <line key={i} x1={f(c + Math.sin(a) * r1)} y1={f(c - Math.cos(a) * r1)} x2={f(c + Math.sin(a) * (r - 1))} y2={f(c - Math.cos(a) * (r - 1))} stroke={INK} strokeWidth={i % 5 === 0 ? 2 : 1} />
        );
      })}
      {Array.from({ length: 12 }, (_, i) => {
        const n = i + 1;
        const a = (n * 30 * Math.PI) / 180;
        return (
          <text key={n} x={f(c + Math.sin(a) * (r - 20))} y={f(c - Math.cos(a) * (r - 20) + 5)} textAnchor="middle" fontSize={14} fontWeight={900} fill={INK}>
            {n}
          </text>
        );
      })}
      <line x1={c} y1={c} x2={f(c + Math.sin(ha) * 36)} y2={f(c - Math.cos(ha) * 36)} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <line x1={c} y1={c} x2={f(c + Math.sin(ma) * 50)} y2={f(c - Math.cos(ma) * 50)} stroke={C2} strokeWidth={4} strokeLinecap="round" />
      <circle cx={c} cy={c} r={5} fill="#ffd23f" stroke={INK} strokeWidth={2} />
    </svg>
  );
}

/** テープの 色。ラベルが 色の なまえなら その 色で ぬる(「あ」「い」の 記号より、色で 指せる ほうが 1年生に わかりやすい) */
const BAR_COLOR: Record<string, string> = { "あか": "#ff7a6b", "あお": "#5aa9ff", "きいろ": "#ffd23f", "みどり": "#6fd08c" };

function Bars({ items, unit, pick }: { items: { label: string; len: number; x?: number }[]; unit?: boolean; pick?: Pick }) {
  const u = 26;
  // ラベルが 左で 切れない はば(1もじ 18px)
  const lw = Math.max(40, Math.max(...items.map((i) => [...i.label].length)) * 18 + 14);
  const max = Math.max(...items.map((i) => (i.x ?? 0) + i.len));
  const w = lw + max * u + 8;
  // はしが ずれて いる ときは、そろえる 線を ひかない。ます(方眼)を しいて、数えれば くらべられる ように する
  const shifted = items.some((i) => (i.x ?? 0) > 0);
  const h = items.length * 40 + 4;
  return (
    <svg {...svgProps(w, h, shifted ? "はしが ずれた テープ" : "テープの長さくらべ")}>
      {shifted && unit && Array.from({ length: max + 1 }, (_, k) => (
        <line key={`g${k}`} x1={lw + k * u} x2={lw + k * u} y1={2} y2={h - 2} stroke="#d9dee8" strokeWidth={1.5} />
      ))}
      {!shifted && <line x1={lw} y1={0} x2={lw} y2={items.length * 40} stroke={INK} strokeWidth={2} />}
      {items.map((it, i) => {
        const x0 = lw + (it.x ?? 0) * u;
        return (
        <g key={i} transform={`translate(0,${4 + i * 40})`}>
          <T v={it.label} pick={pick} box={[0, 2, x0 + it.len * u + 6, 30]}>
          <text x={lw - 10} y={22} textAnchor="end" fontSize={18} fill={INK}>
            {it.label}
          </text>
          <rect x={x0} y={6} width={it.len * u} height={22} fill={BAR_COLOR[it.label] ?? (i % 2 ? C2 : C1)} rx={4} stroke={INK} strokeWidth={2} />
          {unit &&
            Array.from({ length: it.len - 1 }, (_, k) => (
              <line key={k} x1={x0 + (k + 1) * u} x2={x0 + (k + 1) * u} y1={6} y2={28} stroke="#fff" strokeWidth={2} />
            ))}
          </T>
        </g>
        );
      })}
    </svg>
  );
}

function NumLine({ from, to, marks = [], blank = [] }: { from: number; to: number; marks?: number[]; blank?: number[] }) {
  const n = to - from;
  // いつも スマホの はばに おさめる(よこスクロールだと 右の ▲や こたえの 数が 見えない。2026-12-16 子ども役レビュー)。
  // 数字は 10こ くらいまでに へらして、大きく 書く。
  const W = 340;
  const step = (W - 40) / n;
  const every = [1, 2, 5, 10, 20, 25, 50, 100].find((k) => n / k <= 10) ?? 100;
  const props = svgProps(W, 64, `${from}から${to}までのかずの線`);
  return (
    <svg {...props}>
      <line x1={20} y1={24} x2={20 + n * step} y2={24} stroke={INK} strokeWidth={2} />
      {Array.from({ length: n + 1 }, (_, i) => {
        const v = from + i;
        const x = 20 + i * step;
        const big = v % 5 === 0;
        const showLabel = v % every === 0 || (every <= 2 && n <= 20);
        return (
          <g key={i}>
            <line x1={x} x2={x} y1={big ? 12 : 17} y2={31} stroke={INK} strokeWidth={big ? 2 : 1} />
            {marks.includes(v) && <path d={`M${x} 10l-6 -9h12z`} fill={C2} stroke={INK} strokeWidth={1.5} strokeLinejoin="round" />}
            {blank.includes(v) ? (
              <rect x={x - 13} y={37} width={26} height={24} rx={5} fill="#ffd23f" stroke={INK} strokeWidth={2} />
            ) : (
              showLabel && (
                <text x={x} y={55} textAnchor="middle" fontSize={n > 10 ? 15 : 17} fontWeight={700} fill={INK}>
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

/** 向きの ある 絵(もとの 絵が どちらを むいて いるか)。ならびでは「まえ」の ほうへ むける */
const FACING: Partial<Record<IllustName, "left" | "right">> = { run: "right", car: "left", fish: "left" };

function Row({ items, mark = [], pick, front }: { items: IllustName[]; mark?: number[]; pick?: Pick; front?: "left" | "right" }) {
  // front を 書くと、まえの がわに「まえ」の やじるしを 出す(まえは 場面で かわる。左に 決めつけない)
  const s = 52;
  const sign = front ? 58 : 0;
  const n = items.length;
  const x0 = front === "left" ? sign + 4 : 4;
  const w = n * s + 8 + sign;
  const pos = (i: number) => (front === "right" ? n - 1 - i : i);
  const ax = front === "left" ? 4 : x0 + n * s + 4;
  return (
    <svg {...svgProps(w, s + 8, `${n}こ ならんで いる${front ? `。まえは ${front === "left" ? "ひだり" : "みぎ"}` : ""}`)}>
      {front && (
        <g aria-hidden="true">
          <path
            d={front === "left" ? `M${ax + 50} ${s / 2 + 4}H${ax + 10}M${ax + 20} ${s / 2 - 6}L${ax + 8} ${s / 2 + 4}L${ax + 20} ${s / 2 + 14}` : `M${ax} ${s / 2 + 4}H${ax + 40}M${ax + 30} ${s / 2 - 6}L${ax + 42} ${s / 2 + 4}L${ax + 30} ${s / 2 + 14}`}
            fill="none" stroke={C2} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round"
          />
          <text x={ax + 25} y={s / 2 - 10} textAnchor="middle" fontSize={15} fontWeight={900} fill={C2}>まえ</text>
        </g>
      )}
      {items.map((it, i) => {
        const x = x0 + pos(i) * s;
        return (
          <T key={i} v={ICON_NAME[it] ?? it} pick={pick} box={[x, 2, s - 4, s + 4]}>
            {mark.includes(i) && <rect x={x} y={2} width={s - 4} height={s + 4} rx={12} fill="#ffd23f" stroke={INK} strokeWidth={2.5} />}
            {front && FACING[it] && FACING[it] !== front ? (
              // 絵の むきを「まえ」に そろえる(はしる 人が まえと はんたいを むかないように)
              <g transform={`translate(${2 * (x + 2) + (s - 8)} 0) scale(-1 1)`}>
                <IllustAt name={it} x={x + 2} y={6} size={s - 8} />
              </g>
            ) : (
              <IllustAt name={it} x={x + 2} y={6} size={s - 8} />
            )}
          </T>
        );
      })}
    </svg>
  );
}

function Graph({ cols, pic, pick }: { cols: { icon: IllustName; n: number }[]; pic?: boolean; pick?: Pick }) {
  const s = 40;
  const max = Math.max(...cols.map((c) => c.n));
  const w = cols.length * (s + 8) + 8;
  const h = pic ? max * s + 10 : (max + 1) * s + 14;
  return (
    <svg {...svgProps(w, h, "えのグラフ")}>
      <line x1={4} x2={w - 4} y1={max * s + 4} y2={max * s + 4} stroke={INK} strokeWidth={2} />
      {cols.map((c, ci) => (
        <g key={ci} transform={`translate(${8 + ci * (s + 8)},0)`}>
          <T v={ICON_NAME[c.icon] ?? c.icon} pick={pick} box={[-3, 0, s + 6, h - 2]}>
          {Array.from({ length: c.n }, (_, i) => (
            <g key={i}>
              <rect x={0} y={4 + (max - 1 - i) * s} width={s} height={s} fill="#fff" stroke={LINE} />
              {pic ? (
                <IllustAt name={c.icon} x={4} y={8 + (max - 1 - i) * s} size={s - 8} />
              ) : (
                <circle cx={s / 2} cy={4 + (max - 1 - i) * s + s / 2} r={13} fill={C1} stroke={INK} strokeWidth={2} />
              )}
            </g>
          ))}
          {!pic && <IllustAt name={c.icon} x={3} y={max * s + 8} size={s - 6} />}
          </T>
        </g>
      ))}
    </svg>
  );
}

function Cups({ items, pick }: { items: { label: string; level: number; cap?: number }[]; pick?: Pick }) {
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
          <T key={i} v={it.label} pick={pick} box={[x - 8, 2, cw + 16, ch + 38]}>
            <rect x={x} y={10 + ch - fh} width={cw} height={fh} fill="#9cc9e6" />
            <path d={`M${x} 10v${ch}h${cw}v${-ch}`} fill="none" stroke={INK} strokeWidth={3} />
            <text x={x + cw / 2} y={ch + 34} textAnchor="middle" fontSize={18} fill={INK}>
              {it.label}
            </text>
          </T>
        );
      })}
    </svg>
  );
}

function Grid({ items, pick }: { items: { label: string; w: number; h: number }[]; pick?: Pick }) {
  const c = 24;
  const maxH = Math.max(...items.map((i) => i.h));
  const offsets = items.map((_, i) => 8 + items.slice(0, i).reduce((a, it) => a + it.w * c + 30, 0));
  const x = 8 + items.reduce((a, it) => a + it.w * c + 30, 0);
  const nodes = items.map((it, i) => {
    return (
      <g key={i} transform={`translate(${offsets[i]},8)`}>
        <T v={it.label} pick={pick} box={[-6, -6, it.w * c + 12, maxH * c + 40]}>
        {Array.from({ length: it.w * it.h }, (_, k) => (
          <rect key={k} x={(k % it.w) * c} y={Math.floor(k / it.w) * c} width={c} height={c} fill={i % 2 ? "#ffe6e3" : "#e6ebff"} stroke={i % 2 ? C2 : C1} />
        ))}
        <text x={(it.w * c) / 2} y={maxH * c + 26} textAnchor="middle" fontSize={18} fill={INK}>
          {it.label}
        </text>
        </T>
      </g>
    );
  });
  return <svg {...svgProps(x, maxH * c + 44, "ひろさくらべ")}>{nodes}</svg>;
}

function Solid({ kind, x }: { kind: "hako" | "saikoro" | "tsutsu" | "ball"; x: number }) {
  const st = { stroke: INK, strokeWidth: 2 };
  switch (kind) {
    case "hako":
      return (
        <g transform={`translate(${x},20)`}>
          <path d="M0 30h90v50H0z" fill="#e6ebff" {...st} />
          <path d="M0 30l20-20h90l-20 20z" fill="#c9d4ff" {...st} />
          <path d="M90 30l20-20v50l-20 20z" fill="#a9baff" {...st} />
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

function Solids({ items, pick }: { items: ("hako" | "saikoro" | "tsutsu" | "ball")[]; pick?: Pick }) {
  const names = { hako: "はこのかたち", saikoro: "さいころのかたち", tsutsu: "つつのかたち", ball: "ボールのかたち" };
  return (
    <svg {...svgProps(items.length * 140, 130, items.map((i) => names[i]).join("、"))}>
      {items.map((k, i) => (
        <T key={i} v={SOLID_NAME[k]} pick={pick} box={[4 + i * 140, 2, 132, 126]}>
          <Solid kind={k} x={10 + i * 140} />
        </T>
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
        <path key={i} d={tri(o)} transform={`translate(${4 + x * s},${4 + y * s})`} fill={i % 2 ? C2 : C1} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      ))}
    </svg>
  );
}

/* ぜんぶで n こ。見えている show こ と、かくれている(からっぽの ○)ぶん */
function Parts({ n, show }: { n: number; show: number }) {
  // 数えて ほしいのは かくれた ほう。見えて いる ●は うすく、かくれた ぶんは はこで かこんで こく する
  const cols = n > 10 ? 10 : n;
  const rows = Math.ceil(n / cols);
  const w = cols * S + 8;
  const hidden = Array.from({ length: n }, (_, i) => i).filter((i) => i >= show);
  const first = hidden[0];
  const sameRow = rows === 1;
  return (
    <svg {...svgProps(w, rows * S + 8, `ぜんぶで${n}こ。みえているのは${show}こ。かくれているのは${n - show}こ`)}>
      {sameRow && first !== undefined && (
        <rect x={4 + first * S + 1} y={3} width={hidden.length * S - 2} height={S + 2} rx={10} fill="#ffe3df" stroke={C2} strokeWidth={2} />
      )}
      {Array.from({ length: n }, (_, i) => {
        const cx = 4 + S / 2 + (i % cols) * S;
        const cy = 4 + S / 2 + Math.floor(i / cols) * S;
        return i < show ? (
          <circle key={i} cx={cx} cy={cy} r={R - 2} fill="#d5dcf7" stroke="#a7b1d6" strokeWidth={1.5} />
        ) : (
          <circle key={i} cx={cx} cy={cy} r={R} fill={C2} stroke={INK} strokeWidth={2.5} strokeDasharray="5 3" />
        );
      })}
    </svg>
  );
}

/*
 * もんだいの 図: 見えて いる ●と、ふたを した はこ。
 * はこの 大きさは かくれた 数に かかわらず いつも 同じ(大きさで こたえが わからない ように)。
 * こたえを まちがえたら、たすけの図(Parts)で はこの 中が 見える。
 */
function CoveredParts({ n, show }: { n: number; show: number }) {
  const cols = Math.min(Math.max(show, 1), 10);
  const rows = Math.max(1, Math.ceil(show / 10));
  const bw = 2 * S + 8;
  const bh = S + 10;
  const dotsW = show > 0 ? cols * S + 10 : 0;
  const w = 4 + dotsW + bw + 4;
  const h = Math.max(rows * S, bh) + 8;
  const bx = 4 + dotsW;
  const by = 4 + (S - bh) / 2 + 1;
  return (
    <svg {...svgProps(w, h, `ぜんぶで${n}こ。みえているのは${show}こ。のこりは はこの なか`)}>
      {Array.from({ length: show }, (_, i) => {
        const cx = 4 + S / 2 + (i % 10) * S;
        const cy = 4 + S / 2 + Math.floor(i / 10) * S;
        return <circle key={i} cx={cx} cy={cy} r={R} fill={C1} stroke={INK} strokeWidth={2} />;
      })}
      <rect x={bx} y={Math.max(by, 3)} width={bw} height={bh} rx={10} fill="#ffd23f" stroke={INK} strokeWidth={2.5} />
      <text x={bx + bw / 2} y={Math.max(by, 3) + bh / 2 + 9} textAnchor="middle" fontSize={26} fontWeight={900} fill={INK}>?</text>
    </svg>
  );
}

/* 10のわく 1つぶん(cells: 0=から, 1=あお, 2=さんご, 3=×で とった) */
function Frame({ x, cells }: { x: number; cells: number[] }) {
  const cell = 36;
  return (
    <g transform={`translate(${x},4)`}>
      {Array.from({ length: 10 }, (_, i) => {
        const cx = (i % 5) * cell;
        const cy = Math.floor(i / 5) * cell;
        const v = cells[i] ?? 0;
        const mx = cx + cell / 2;
        const my = cy + cell / 2;
        return (
          <g key={i}>
            <rect x={cx} y={cy} width={cell} height={cell} fill="#fff" stroke={INK} strokeWidth={2} />
            {v === 1 && <circle cx={mx} cy={my} r={12} fill={C1} stroke={INK} strokeWidth={2} />}
            {v === 2 && <circle cx={mx} cy={my} r={12} fill={C2} stroke={INK} strokeWidth={2} />}
            {v === 3 && (
              <g>
                <circle cx={mx} cy={my} r={12} fill="#fff" stroke={INK} strokeWidth={2} strokeDasharray="4 3" />
                <path d={`M${mx - 8} ${my - 8}L${mx + 8} ${my + 8}M${mx + 8} ${my - 8}L${mx - 8} ${my + 8}`} stroke={C2} strokeWidth={3.5} strokeLinecap="round" />
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
}

/* くりあがり: a(あお)の わくの すきまに b(さんご)を つめて 10を つくる */
function Make10({ a, b }: { a: number; b: number }) {
  // 問題の ようす だけを 見せる(左の わくに a、右の わくに b)。わける・うつすは Play の make10 で 1つずつ
  const fw = 36 * 5;
  const first = Array.from({ length: 10 }, (_, i) => (i < a ? 1 : 0));
  const second = Array.from({ length: 10 }, (_, i) => (i < b ? 2 : 0));
  return (
    <svg {...svgProps(4 + fw * 2 + 32, 36 * 2 + 10, `${a}と${b}`)}>
      <Frame x={4} cells={first} />
      <Frame x={4 + fw + 20} cells={second} />
    </svg>
  );
}

/* くりさがり: 問題の ようす(10の まとまりと ばら)。とる ところは Play の break10 で 1つずつ */
function Break10({ n }: { n: number; minus: number }) {
  const fw = 36 * 5;
  const ones = n - 10;
  const first = Array.from({ length: 10 }, () => 1);
  const second = Array.from({ length: 10 }, (_, i) => (i < ones ? 2 : 0));
  return (
    <svg {...svgProps(4 + fw * 2 + 32, 36 * 2 + 10, `${n}は10と${ones}`)}>
      <Frame x={4} cells={first} />
      <Frame x={4 + fw + 20} cells={second} />
    </svg>
  );
}

/** もじの ならび。1もじずつ タッチできる */
function Letters({ chars, mark = [], pick }: { chars: string[]; mark?: number[]; pick?: Pick }) {
  const s = 56;
  const w = chars.length * s + 8;
  return (
    <svg {...svgProps(w, s + 8, `「${chars.join("")}」`)}>
      {chars.map((c, i) => (
        <T key={i} v={c} pick={pick} box={[4 + i * s, 2, s - 4, s + 4]}>
          <rect x={6 + i * s} y={4} width={s - 8} height={s} rx={10} fill={mark.includes(i) ? "#ffd23f" : "#fff"} stroke={INK} strokeWidth={2.5} />
          <text x={4 + i * s + (s - 4) / 2} y={4 + s / 2 + 1} textAnchor="middle" dominantBaseline="central" fontSize={30} fontWeight={800} fill={INK}>{c}</text>
        </T>
      ))}
    </svg>
  );
}

const PAINT: Record<string, string> = {
  あか: "#e8453c", あお: "#2f6fe0", きいろ: "#f6c822", みどり: "#36a852", むらさき: "#8a4fc8",
  だいだい: "#f28a1e", しろ: "#ffffff", くろ: "#2a2a2a", ちゃいろ: "#8b5a2b", ピンク: "#f59ac0",
};

/** いろの パレット。いろの まるを タッチして こたえる */
function Palette({ colors, pick }: { colors: string[]; pick?: Pick }) {
  const s = 64;
  const w = colors.length * s + 8;
  return (
    <svg {...svgProps(w, s + 24, colors.join("・"))}>
      {colors.map((c, i) => (
        <T key={i} v={c} pick={pick} box={[4 + i * s, 2, s - 4, s + 20]}>
          <circle cx={4 + i * s + (s - 4) / 2} cy={4 + (s - 12) / 2 + 2} r={(s - 16) / 2} fill={PAINT[c] ?? "#ccc"} stroke={INK} strokeWidth={2.5} />
          <text x={4 + i * s + (s - 4) / 2} y={s + 12} textAnchor="middle" fontSize={13} fontWeight={800} fill={INK}>{c}</text>
        </T>
      ))}
    </svg>
  );
}

/** 図(SVG)の中は ふりがなが 出せないので、「漢字{よみ}」は よみ(ひらがな)に する。表(table)は ふりがなを 出す */
const yomi = (v: unknown): unknown =>
  typeof v === "string" ? v.replace(/[\p{Script=Han}々〆ヶ]+\{([^{}]+)\}/gu, "$1")
  : Array.isArray(v) ? v.map(yomi)
  : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, yomi(x)]))
  : v;

export default function Figure({ fig: raw, pick }: { fig: Fig; pick?: Pick }) {
  const fig = (raw.k === "table" ? raw : yomi(raw)) as Fig;
  switch (fig.k) {
    case "dots": return <Dots n={fig.n} cols={fig.cols} />;
    case "groups": return <Groups parts={fig.parts} icons={fig.icons} plate={fig.plate} />;
    case "take": return <Take n={fig.n} minus={fig.minus} icon={fig.icon} />;
    case "match": return <Match top={fig.top} bottom={fig.bottom} topIcons={fig.topIcons} bottomIcons={fig.bottomIcons} pick={pick} />;
    case "tenframe": return <TenFrame n={fig.n} focus={fig.focus} />;
    case "tens": return <Tens tens={fig.tens} ones={fig.ones} />;
    case "clock": return <Clock h={fig.h} m={fig.m} />;
    case "bars": return <Bars items={fig.items} unit={fig.unit} pick={pick} />;
    case "line": return <NumLine from={fig.from} to={fig.to} marks={fig.marks} blank={fig.blank} />;
    case "row": return <Row items={fig.items} mark={fig.mark} pick={pick} front={fig.front} />;
    case "graph": return <Graph cols={fig.cols} pic={fig.pic} pick={pick} />;
    case "cups": return <Cups items={fig.items} pick={pick} />;
    case "grid": return <Grid items={fig.items} pick={pick} />;
    case "solids": return <Solids items={fig.items} pick={pick} />;
    case "tiles": return <Tiles cells={fig.cells} />;
    case "letters": return <Letters chars={fig.chars} mark={fig.mark} pick={pick} />;
    case "palette": return <Palette colors={fig.colors} pick={pick} />;
    case "parts": return fig.cover ? <CoveredParts n={fig.n} show={fig.show} /> : <Parts n={fig.n} show={fig.show} />;
    case "make10": return <Make10 a={fig.a} b={fig.b} />;
    case "break10": return <Break10 n={fig.n} minus={fig.minus} />;
    case "array": return <ArrayFig rows={fig.rows} cols={fig.cols} mark={fig.mark} />;
    case "frac": return <Frac d={fig.d} n={fig.n} shape={fig.shape} />;
    case "place": return <Place cols={fig.cols} digits={fig.digits} />;
    case "scale": return <Scale {...fig} />;
    case "rect": return <Rect {...fig} />;
    case "angle": return <Angle deg={fig.deg} showDeg={fig.showDeg} />;
    case "tape": return <Tape rows={fig.rows} total={fig.total} />;
    case "shapes": return <Shapes items={fig.items} pick={pick} />;
    case "bargraph": return <BarGraph cols={fig.cols} unit={fig.unit} max={fig.max} tick={fig.tick} pick={pick} />;
    case "table": return <Table head={fig.head} rows={fig.rows} />;
    case "linegraph": return <LineGraph {...fig} />;
    case "lines": return <Lines kind={fig.kind} />;
    case "pie": return <PieGraph parts={fig.parts} />;
    case "band": return <BandGraph parts={fig.parts} />;
    case "dotplot": return <DotPlot {...fig} />;
    case "zu": return <Zu {...fig} />;
    case "rittai": return <Rittai {...fig} />;
  }
}
