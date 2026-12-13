// サイト共通の自前アイコン(絵文字の代わり)。
// ひのぽんファミリーと同じ描き方: まるい形、黒を使わない色トレス(線は面の色を深くした色)、やわらかい塗り。
// 24マスの方眼。小さく(文字の横)使うときは線を少し太く、大きく(カード)使うときは細くする。

import type { CSSProperties, ReactNode } from "react";

export type GlyphName =
  | "phone" | "doc" | "warn" | "check" | "soon" | "trophy" | "megaphone" | "download" | "store" | "map"
  | "baby" | "home" | "calendar" | "graduate" | "health" | "tree" | "rice" | "crane" | "handshake"
  | "clipboard" | "book" | "sprout" | "vegetable" | "bento" | "blossom" | "factory" | "computer" | "leaf" | "idcard";

// 色(面 / 線)
const O = { f: "#ffe3b8", f2: "#f6a532", l: "#a2581c" }; // だいだい(ひのぽん)
const G = { f: "#cdeec0", f2: "#7cc35a", l: "#2f7d58" }; // みどり
const B = { f: "#d6e6f8", f2: "#6b9bd8", l: "#2f5c8f" }; // あお
const R = { f: "#ffd2c4", f2: "#ff8a6a", l: "#b5503a" }; // あか
const N = { f: "#e4e8ef", f2: "#8e9bb0", l: "#56637c" }; // ねずみ

type Draw = (w: number) => ReactNode;
const st = (c: string, w: number) => ({ stroke: c, strokeWidth: w, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });

const G_: Record<GlyphName, Draw> = {
  phone: (w) => (
    <>
      <path d="M6.2 3.4L9 3.2L10.4 7.6L8.4 9Q9.6 12.6 14.4 15.4L15.8 13.6L20.4 15L20.4 17.8Q20.2 20.4 17.4 20.4Q9.6 19.8 5.4 13.4Q3.4 10.2 3.6 6.4Q3.8 3.6 6.2 3.4Z" fill={G.f} {...st(G.l, w)} />
    </>
  ),
  doc: (w) => (
    <>
      <path d="M6 2.8H14L19 7.8V19.4Q19 21.2 17.2 21.2H6.8Q5 21.2 5 19.4V4.6Q5 2.8 6.8 2.8Z" fill="#fff" {...st(B.l, w)} />
      <path d="M14 2.8V7.8H19" fill={B.f} {...st(B.l, w)} />
      <path d="M8.4 12H15.6M8.4 15.4H15.6M8.4 18.4H12.6" {...st(B.f2, w * 0.9)} />
    </>
  ),
  warn: (w) => (
    <>
      <path d="M10.4 4.4Q12 1.8 13.6 4.4L21 17.6Q22.4 20.4 19.4 20.4H4.6Q1.6 20.4 3 17.6Z" fill="#ffd23f" {...st("#b07a12", w)} />
      <path d="M12 8.6V13.6" {...st("#8a5a0a", w * 1.3)} />
      <circle cx="12" cy="17" r={w * 0.85} fill="#8a5a0a" />
    </>
  ),
  check: (w) => (
    <>
      <circle cx="12" cy="12" r="9.4" fill={G.f2} {...st(G.l, w)} />
      <path d="M7.4 12.4L10.6 15.4L16.8 8.8" fill="none" {...st("#fff", w * 1.5)} />
    </>
  ),
  soon: (w) => (
    <>
      <circle cx="12" cy="12" r="9.4" fill={N.f} {...st(N.l, w)} />
      <path d="M12 6.6V12L15.6 14.2" fill="none" {...st(N.l, w * 1.1)} />
    </>
  ),
  trophy: (w) => (
    <>
      <path d="M7 4.4H4Q3.4 9.6 8 10.6M17 4.4H20Q20.6 9.6 16 10.6" fill="none" {...st(O.l, w)} />
      <path d="M7 3.4H17V8.4Q17 13.4 12 13.6Q7 13.4 7 8.4Z" fill="#ffd23f" {...st(O.l, w)} />
      <path d="M12 13.6V17" {...st(O.l, w)} />
      <path d="M8 20.6Q8 17 12 17Q16 17 16 20.6Z" fill={O.f2} {...st(O.l, w)} />
      <path d="M10 6.4Q10.2 9 11.4 10.4" fill="none" {...st("#fff6c8", w)} />
    </>
  ),
  megaphone: (w) => (
    <>
      <path d="M4 9.6H7.6L16.4 4.4V19.6L7.6 14.4H4Q2.8 14.4 2.8 13.2V10.8Q2.8 9.6 4 9.6Z" fill={R.f2} {...st(R.l, w)} />
      <path d="M6.4 14.4L7.8 19.6Q8.2 20.8 9.6 20.4Q10.6 20 10.2 18.8L9.4 16" fill={R.f} {...st(R.l, w)} />
      <path d="M19 9Q20.6 12 19 15M20.8 6.8Q23.4 12 20.8 17.2" fill="none" {...st(R.l, w * 0.9)} />
    </>
  ),
  download: (w) => (
    <>
      <path d="M4 14V18.6Q4 20.4 5.8 20.4H18.2Q20 20.4 20 18.6V14" fill="none" {...st(B.l, w)} />
      <path d="M12 3.6V14.6M7.6 10.4L12 14.8L16.4 10.4" fill="none" {...st(B.l, w * 1.1)} />
    </>
  ),
  store: (w) => (
    <>
      <path d="M4.6 10.4V20.4H19.4V10.4" fill="#fff" {...st(G.l, w)} />
      <path d="M3.4 8.4L5 3.8H19L20.6 8.4Q20.6 10.6 18.2 10.6Q15.8 10.6 15.8 8.4Q15.8 10.6 12 10.6Q8.2 10.6 8.2 8.4Q8.2 10.6 5.8 10.6Q3.4 10.6 3.4 8.4Z" fill={G.f2} {...st(G.l, w)} />
      <path d="M9.4 20.4V14.4H14.6V20.4" fill={G.f} {...st(G.l, w)} />
    </>
  ),
  map: (w) => (
    <>
      <path d="M3 5.6L8.6 3.6L15.4 5.8L21 3.8V18.4L15.4 20.4L8.6 18.2L3 20.2Z" fill={G.f} {...st(G.l, w)} />
      <path d="M8.6 3.6V18.2M15.4 5.8V20.4" {...st(G.l, w * 0.8)} />
      <path d="M12 7.6Q14.6 7.6 14.6 10.2Q14.6 12.4 12 15.2Q9.4 12.4 9.4 10.2Q9.4 7.6 12 7.6Z" fill={R.f2} {...st(R.l, w)} />
      <circle cx="12" cy="10.2" r="1" fill="#fff" />
    </>
  ),
  baby: (w) => (
    <>
      <circle cx="12" cy="12.4" r="8.4" fill={O.f} {...st(O.l, w)} />
      <path d="M11 4.2Q12.6 2.6 13.4 4.6" fill="none" {...st(O.l, w)} />
      <circle cx="9" cy="12" r="0.9" fill="#3d302b" />
      <circle cx="15" cy="12" r="0.9" fill="#3d302b" />
      <path d="M10.4 15.4Q12 16.8 13.6 15.4" fill="none" {...st("#3d302b", w * 0.8)} />
      <circle cx="7.2" cy="14.6" r="1.3" fill={R.f2} opacity="0.5" />
      <circle cx="16.8" cy="14.6" r="1.3" fill={R.f2} opacity="0.5" />
    </>
  ),
  home: (w) => (
    <>
      <path d="M5.4 10.4V20.4H18.6V10.4" fill="#fff" {...st(O.l, w)} />
      <path d="M3 11.6L12 3.8L21 11.6" fill="none" {...st(R.l, w * 1.3)} />
      <path d="M10 20.4V15Q12 13.6 14 15V20.4" fill={O.f2} {...st(O.l, w)} />
    </>
  ),
  calendar: (w) => (
    <>
      <rect x="3.6" y="5" width="16.8" height="15.6" rx="2.4" fill="#fff" {...st(R.l, w)} />
      <path d="M3.6 7.4Q3.6 5 6 5H18Q20.4 5 20.4 7.4V9.6H3.6Z" fill={R.f2} {...st(R.l, w)} />
      <path d="M8 3V6.6M16 3V6.6" {...st(R.l, w)} />
      <circle cx="8.4" cy="13.4" r="1" fill={R.l} /><circle cx="12" cy="13.4" r="1" fill={R.l} /><circle cx="15.6" cy="13.4" r="1" fill={R.l} />
      <circle cx="8.4" cy="17" r="1" fill={R.l} /><circle cx="12" cy="17" r="1" fill={R.l} />
    </>
  ),
  graduate: (w) => (
    <>
      <path d="M6.4 11V15.6Q12 19 17.6 15.6V11" fill={B.f2} {...st(B.l, w)} />
      <path d="M12 4.6L22 9.2L12 13.8L2 9.2Z" fill="#4a6fa5" {...st(B.l, w)} />
      <path d="M19.6 10.4V15.6" {...st(O.l, w)} />
      <circle cx="19.6" cy="16.6" r="1.2" fill="#ffd23f" {...st(O.l, w * 0.8)} />
    </>
  ),
  health: (w) => (
    <>
      <path d="M12 20.4Q3 14.6 3 8.6Q3 4 7.4 4Q10.2 4 12 6.8Q13.8 4 16.6 4Q21 4 21 8.6Q21 14.6 12 20.4Z" fill={R.f} {...st(R.l, w)} />
      <path d="M12 8.6V15M8.8 11.8H15.2" {...st(R.l, w * 1.3)} />
    </>
  ),
  tree: (w) => (
    <>
      <path d="M12 20.6V14.4" {...st("#7a4a26", w * 1.3)} />
      <path d="M12 3Q16.4 3 17 7.4Q20.6 8.6 19.6 12.4Q18.6 15.6 14.6 15H9.4Q5.4 15.6 4.4 12.4Q3.4 8.6 7 7.4Q7.6 3 12 3Z" fill={G.f2} {...st(G.l, w)} />
      <path d="M9 9.4Q10 7.4 12 7" fill="none" {...st(G.f, w)} />
    </>
  ),
  rice: (w) => (
    <>
      <path d="M12 21V6M12 21Q8 14 6 10M12 21Q16 14 18 10" fill="none" {...st(G.l, w)} />
      {[[12, 4.8], [10.4, 8.4], [13.6, 8.4], [10.4, 12], [13.6, 12], [6.4, 8.6], [17.6, 8.6]].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx="1.5" ry="2.2" fill="#ffd23f" {...st(O.l, w * 0.8)} transform={`rotate(${x < 12 ? -24 : x > 12 ? 24 : 0} ${x} ${y})`} />
      ))}
    </>
  ),
  crane: (w) => (
    <>
      <path d="M4 20.6H20" {...st(N.l, w)} />
      <path d="M7 20.6V5.4M7 5.4H19.6M7 9L11 5.4" fill="none" {...st(O.l, w * 1.1)} />
      <path d="M17.4 5.4V10" {...st(N.l, w * 0.8)} />
      <rect x="15.2" y="10" width="4.4" height="3.6" rx="0.8" fill={O.f2} {...st(O.l, w)} />
      <path d="M11 20.6V15.4H20V20.6" fill={N.f} {...st(N.l, w)} />
    </>
  ),
  handshake: (w) => (
    <>
      <path d="M2.6 8.4L6.4 7.2L10.6 9.4L14 7.4Q15.6 6.6 17.2 7.4L21.4 9.4V15.2L17.8 15.6L12.6 19.6Q11.4 20.4 10.4 19.4L4.6 14.4L2.6 14.6Z" fill={O.f} {...st(O.l, w)} />
      <path d="M10.6 9.4L8.4 11.4Q7.6 12.6 8.8 13.4Q10 14 11.2 13L13.4 11.4L17.8 15.6M12 16.6L14.4 18.4M9.6 15.4L11.6 17.4" fill="none" {...st(O.l, w)} />
    </>
  ),
  clipboard: (w) => (
    <>
      <rect x="4.6" y="4.4" width="14.8" height="17" rx="2.2" fill={O.f} {...st(O.l, w)} />
      <rect x="7.4" y="7" width="9.2" height="12" rx="0.8" fill="#fff" {...st(O.l, w * 0.6)} />
      <path d="M9 2.6H15V5.6Q15 6.6 14 6.6H10Q9 6.6 9 5.6Z" fill={N.f2} {...st(N.l, w)} />
      <path d="M9.4 11H14.6M9.4 14H14.6M9.4 17H12.4" {...st(O.f2, w * 0.9)} />
    </>
  ),
  book: (w) => (
    <>
      <path d="M5 4.6Q5 3 6.6 3H19V18.4H6.8Q5 18.4 5 20" fill={B.f2} {...st(B.l, w)} />
      <path d="M5 20Q5 21.4 6.8 21.4H19V18.4" fill="#fff" {...st(B.l, w)} />
      <path d="M5 4.6V20" {...st(B.l, w)} />
      <path d="M9.4 7.4H15.2" {...st("#fff", w)} />
    </>
  ),
  sprout: (w) => (
    <>
      <path d="M12 20.6V11" {...st(G.l, w)} />
      <path d="M12 12.6Q11.2 6.8 5 6.4Q5 12.4 12 12.6Z" fill={G.f2} {...st(G.l, w)} />
      <path d="M12 11Q12.8 4.6 19.6 4Q19.6 10.6 12 11Z" fill="#9bde6e" {...st(G.l, w)} />
      <path d="M6.6 20.6H17.4" {...st("#7a4a26", w)} />
    </>
  ),
  vegetable: (w) => (
    <>
      <path d="M12 21.2Q5.4 20.2 4.4 13.4Q3.8 8.4 7.6 6.6Q8.4 3.2 12 3Q15.6 3.2 16.4 6.6Q20.2 8.4 19.6 13.4Q18.6 20.2 12 21.2Z" fill={G.f2} {...st(G.l, w)} />
      <path d="M12 21.2V9.4M12 14L8.4 10.6M12 16.8L15.8 13.4M12 11.6L14.8 8.6" fill="none" {...st(G.f, w)} />
    </>
  ),
  bento: (w) => (
    <>
      <rect x="2.8" y="6.4" width="18.4" height="13.6" rx="2.6" fill={R.f2} {...st(R.l, w)} />
      <rect x="5" y="8.6" width="14" height="9.2" rx="1.2" fill="#fff" {...st(R.l, w * 0.8)} />
      <path d="M12 8.6V17.8" {...st(R.l, w * 0.8)} />
      <circle cx="8.6" cy="13.2" r="1.3" fill={R.f2} />
      <circle cx="15.4" cy="11.8" r="1.6" fill={O.f2} />
      <path d="M14.2 15.4Q15.4 14.4 16.8 15.4" fill="none" {...st(G.l, w)} />
    </>
  ),
  blossom: (w) => (
    <>
      {[0, 72, 144, 216, 288].map((a) => (
        <path key={a} d="M12 12Q8.6 8 10.4 4.4Q11.4 3.4 12 4.8Q12.6 3.4 13.6 4.4Q15.4 8 12 12Z" fill="#ffc6d6" {...st("#c25a7c", w * 0.9)} transform={`rotate(${a} 12 12)`} />
      ))}
      <circle cx="12" cy="12" r="2" fill="#ffd23f" {...st(O.l, w * 0.7)} />
    </>
  ),
  factory: (w) => (
    <>
      <path d="M3 20.6V11L8 8V11L13 8V11L18 8V3.6H21V20.6Z" fill={N.f} {...st(N.l, w)} />
      <path d="M6 14.6H8.4M10.8 14.6H13.2M15.6 14.6H18" {...st(B.f2, w * 1.4)} />
      <path d="M19.6 3.6V2" {...st(N.l, w)} />
    </>
  ),
  computer: (w) => (
    <>
      <rect x="3" y="4" width="18" height="12.4" rx="1.8" fill={B.f} {...st(B.l, w)} />
      <path d="M6 13Q9 9 12 11T18 7.6" fill="none" {...st(B.f2, w)} />
      <path d="M9.4 16.4L8.6 20.2H15.4L14.6 16.4" fill="#fff" {...st(B.l, w)} />
      <path d="M7 20.2H17" {...st(B.l, w)} />
    </>
  ),
  leaf: (w) => (
    <>
      <path d="M4.6 19.4Q3.4 6.6 19.6 4.4Q21.4 19.4 8 19.6Q6 19.6 4.6 19.4Z" fill={G.f2} {...st(G.l, w)} />
      <path d="M4.6 19.4Q10 12.8 15.4 8.4" fill="none" {...st(G.l, w)} />
    </>
  ),
  idcard: (w) => (
    <>
      <rect x="2.6" y="5" width="18.8" height="14" rx="2.4" fill={B.f} {...st(B.l, w)} />
      <circle cx="8.4" cy="10.6" r="2.2" fill={O.f} {...st(O.l, w * 0.9)} />
      <path d="M5 16.2Q5.4 13.6 8.4 13.6Q11.4 13.6 11.8 16.2" fill={O.f} {...st(O.l, w * 0.9)} />
      <path d="M14 10H18.4M14 13H18.4M14 16H16.6" {...st(B.l, w * 0.9)} />
    </>
  ),
};

export const GLYPH_NAMES = Object.keys(G_) as GlyphName[];

/** 絵文字の代わりのアイコン。文字の横で使うときは inline(既定)、カードの見出しなどは size を大きく。 */
export default function Glyph({ name, size = 16, label, style }: { name: GlyphName; size?: number; label?: string; style?: CSSProperties }) {
  const w = size <= 18 ? 1.9 : size <= 28 ? 1.5 : 1.2;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      style={{ display: "inline-block", verticalAlign: size <= 18 ? "-0.15em" : "middle", flexShrink: 0, ...style }}
    >
      {G_[name](w)}
    </svg>
  );
}
