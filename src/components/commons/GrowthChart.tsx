// 年ごとの2つの量を重ねた面グラフ（つみたての「払った額」と「増えた分」、ローンの「残り」など）。軸は万円
import type { CSSProperties } from "react";

export default function GrowthChart({ points, labels, caption }: {
  points: { x: number; a: number; b?: number }[]; // a: 下の面、b: a に重ねる上の面（合計を描く）
  labels: [string, string?];
  caption: string;
}) {
  if (points.length < 2) return null;
  const W = 320, H = 160, P = 4;
  const maxX = points.at(-1)!.x;
  const maxY = Math.max(...points.map((p) => p.a + (p.b ?? 0))) || 1;
  const x = (v: number) => P + (v / maxX) * (W - P * 2);
  const y = (v: number) => H - P - (v / maxY) * (H - P * 2);
  const line = (f: (p: (typeof points)[0]) => number) => points.map((p, i) => `${i ? "L" : "M"}${x(p.x).toFixed(1)},${y(f(p)).toFixed(1)}`).join("");
  const area = (f: (p: (typeof points)[0]) => number) => `${line(f)}L${x(maxX)},${y(0)}L${x(0)},${y(0)}Z`;
  const hasB = points.some((p) => p.b !== undefined);
  const mid = points[Math.floor(points.length / 2)];
  return (
    <figure className="cm-growth" data-reveal>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={caption}>
        {hasB && <path d={area((p) => p.a + (p.b ?? 0))} fill="var(--cm-c-3)" opacity="0.55" />}
        <path d={area((p) => p.a)} fill="var(--cm-c-1)" opacity="0.8" />
        <line x1={x(0)} y1={y(0)} x2={x(maxX)} y2={y(0)} stroke="var(--cm-line-strong)" />
      </svg>
      <div className="cm-growth__axis"><span>0年</span><span>{mid.x}年</span><span>{maxX}年</span></div>
      <figcaption>
        <span><i style={{ "--c": "var(--cm-c-1)" } as CSSProperties} />{labels[0]}</span>
        {labels[1] && <span><i style={{ "--c": "var(--cm-c-3)" } as CSSProperties} />{labels[1]}</span>}
      </figcaption>
    </figure>
  );
}
