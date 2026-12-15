import type { ReactNode } from "react";
import { bun } from "../bun";

/*
 * 名前を指した絵(理科などの「実物の形」を見せる SVG)。
 * 写真や文字の箱では伝わらない「体のつくり」「つなぎ方」「位置」を、Claude が SVG で描く。
 * - 絵の中の字は ふりがなが出ないので ひらがな(カタカナの物の名前は可)。数と単位はそのまま。
 * - 名前は Tag で、指す所まで線を引く。字は 13px 以上(viewBox の幅 320〜360 のとき)。
 * - 1まいの絵で見せることは1つ。くらべるときは左右(または上下)に2つ。
 */

export const INK = "#1e2246";
export const SOFT = "#8a8fb0";
export const RED = "#e0414f";
export const BLUE = "#3a6bff";
export const GREEN = "#2f9e5b";
export const YELLOW = "#f5b82e";
export const SKY = "#dff1ff";
export const GROUND = "#e9d8b8";

/** 絵の わく。w×h は viewBox。caption は絵の下の説明(ふりがな可) */
export function Pict({ w, h, label, caption, children }: { w: number; h: number; label: string; caption?: string; children: ReactNode }) {
  return (
    <figure className="dg mx-reveal" aria-label={label}>
      <div className="dg-stage">
        <svg viewBox={`0 0 ${w} ${h}`} width="100%" style={{ maxWidth: w * 1.4, height: "auto", display: "block", margin: "0 auto" }} aria-hidden>
          {children}
        </svg>
      </div>
      {caption && (
        <figcaption className="dg-cap">
          <span>{bun(caption)}</span>
        </figcaption>
      )}
    </figure>
  );
}

/**
 * 名前の札。(x, y) は字の位置、to は指す所。anchor は字のそろえ方。
 * hi で色を変える(いま説明している所)。
 */
export function Tag({ x, y, to, children, anchor = "start", hi, size = 15 }: { x: number; y: number; to?: [number, number]; children: string; anchor?: "start" | "middle" | "end"; hi?: boolean; size?: number }) {
  const color = hi ? RED : INK;
  return (
    <g>
      {to && (
        <>
          <line x1={x + (anchor === "end" ? 3 : anchor === "start" ? -3 : 0)} y1={y - size * 0.35} x2={to[0]} y2={to[1]} stroke={color} strokeWidth={1.6} />
          <circle cx={to[0]} cy={to[1]} r={3} fill={color} />
        </>
      )}
      <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={900} fill={color} stroke="#fff" strokeWidth={4} paintOrder="stroke">
        {children}
      </text>
    </g>
  );
}

/** 矢じるし(動き・流れ)。from → to */
export function Arrow({ from, to, color = BLUE, width = 3 }: { from: [number, number]; to: [number, number]; color?: string; width?: number }) {
  const [x1, y1] = from;
  const [x2, y2] = to;
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = 9;
  const p1 = [x2 - h * Math.cos(a - 0.45), y2 - h * Math.sin(a - 0.45)];
  const p2 = [x2 - h * Math.cos(a + 0.45), y2 - h * Math.sin(a + 0.45)];
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2 - 4 * Math.cos(a)} y2={y2 - 4 * Math.sin(a)} stroke={color} strokeWidth={width} strokeLinecap="round" />
      <path d={`M${x2} ${y2}L${p1[0]} ${p1[1]}L${p2[0]} ${p2[1]}Z`} fill={color} />
    </g>
  );
}
