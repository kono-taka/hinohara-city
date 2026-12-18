/*
 * きろくの かぎの 絵(64まい)。40まいは Illust の 絵を そのまま、24まいは ここで 描く。
 * 描き方は Illust.tsx と 同じ(48×48、インクの 線 2.5、1つの 絵に 3色まで)。
 */
import { illusts, type IllustName } from "./Illust";
import { KAGI_E } from "@/lib/manabi/kagi";

const INK = "#1e2246";
const st = { stroke: INK, strokeWidth: 2.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const dot = (x: number, y: number, r = 2.2) => <circle cx={x} cy={y} r={r} fill={INK} />;

const mine: Record<string, React.ReactNode> = {
  "k-hiyoko": (
    <g>
      <circle cx={23} cy={26} r={15} fill="#ffd23f" {...st} />
      <path d="M37 22l7 3.5-7 3.5z" fill="#ff9f1c" {...st} strokeWidth={2} />
      <path d="M13 28c5-1 9 2 9 7-5 1-9-2-9-7z" fill="#ffb703" {...st} strokeWidth={2} />
      {dot(29, 21)}
      <path d="M18 41v4M27 41v4" fill="none" {...st} stroke="#ff9f1c" />
      <path d="M21 11c0-3 2-5 4-5" fill="none" {...st} />
    </g>
  ),
  "k-kaeru": (
    <g>
      <circle cx={15} cy={16} r={7} fill="#4cc26b" {...st} />
      <circle cx={33} cy={16} r={7} fill="#4cc26b" {...st} />
      <ellipse cx={24} cy={30} rx={18} ry={12} fill="#4cc26b" {...st} />
      <circle cx={15} cy={16} r={3.5} fill="#fff" />
      <circle cx={33} cy={16} r={3.5} fill="#fff" />
      {dot(15, 16, 1.8)}
      {dot(33, 16, 1.8)}
      <path d="M15 31c5 5 13 5 18 0" fill="none" {...st} />
      <circle cx={11} cy={31} r={2.5} fill="#f6a5b8" />
      <circle cx={37} cy={31} r={2.5} fill="#f6a5b8" />
    </g>
  ),
  "k-kame": (
    <g>
      <circle cx={40} cy={27} r={5.5} fill="#a3d977" {...st} />
      <rect x={10} y={31} width={7} height={9} rx={3} fill="#a3d977" {...st} />
      <rect x={27} y={31} width={7} height={9} rx={3} fill="#a3d977" {...st} />
      <path d="M5 34c0-11 8-19 17-19s17 8 17 19z" fill="#16a34a" {...st} />
      <path d="M22 15v19M12 22l6 5h8l6-5M9 32l9-5M35 32l-9-5" fill="none" stroke="#b7f0c6" strokeWidth={2} strokeLinecap="round" />
      {dot(42, 26, 1.6)}
    </g>
  ),
  "k-kinoko": (
    <g>
      <rect x={17} y={24} width={14} height={17} rx={5} fill="#f9e6c8" {...st} />
      <path d="M5 27C5 15 14 7 24 7s19 8 19 20z" fill="#ff5a4e" {...st} />
      <circle cx={15} cy={18} r={3} fill="#fff" />
      <circle cx={27} cy={13} r={3.2} fill="#fff" />
      <circle cx={33} cy={21} r={2.6} fill="#fff" />
      <circle cx={21} cy={23} r={2} fill="#fff" />
    </g>
  ),
  "k-tsuki": (
    <g>
      <path d="M28 5a19 19 0 1 0 15 31A16 16 0 0 1 28 5z" fill="#ffd23f" {...st} />
      <circle cx={17} cy={30} r={2} fill="#f0b400" />
      <circle cx={23} cy={37} r={1.6} fill="#f0b400" />
    </g>
  ),
  "k-kumo": (
    <g>
      <path d="M12 38h24a8.5 8.5 0 0 0 1-17 11 11 0 0 0-21-3 10 10 0 0 0-4 20z" fill="#eef4ff" {...st} />
      <path d="M14 30c0-3 2-5 5-5" fill="none" stroke="#fff" strokeWidth={2.5} strokeLinecap="round" />
    </g>
  ),
  "k-niji": (
    <g fill="none" strokeLinecap="round">
      <path d="M5 37a19 19 0 0 1 38 0" stroke="#ff5a4e" strokeWidth={5} />
      <path d="M11 37a13 13 0 0 1 26 0" stroke="#ffd23f" strokeWidth={5} />
      <path d="M17 37a7 7 0 0 1 14 0" stroke="#3a5bff" strokeWidth={5} />
      <path d="M2.5 37a21.5 21.5 0 0 1 43 0M19.5 37a4.5 4.5 0 0 1 9 0" stroke={INK} strokeWidth={2} />
    </g>
  ),
  "k-yama": (
    <g>
      <path d="M3 41 18 13l8 12 6-8 13 24z" fill="#5fae6a" {...st} />
      <path d="M18 13l-5.3 10 3.3-1.5 2.5 2.5 2.5-2.5 3 1.5z" fill="#fff" {...st} strokeWidth={2} />
    </g>
  ),
  "k-ichigo": (
    <g>
      <path d="M24 43C15 40 8 30 8 22c0-5 4-8 8-8 3 0 6 1 8 2 2-1 5-2 8-2 4 0 8 3 8 8 0 8-7 18-16 21z" fill="#ff5a4e" {...st} />
      <path d="M15 12l5 4 4-6 4 6 5-4-2 6H17z" fill="#16a34a" {...st} strokeWidth={2} />
      {[[17, 24], [24, 22], [31, 24], [20, 31], [28, 31], [24, 37]].map(([x, y]) => <ellipse key={`${x}${y}`} cx={x} cy={y} rx={1.2} ry={1.8} fill="#ffe08a" />)}
    </g>
  ),
  "k-budou": (
    <g>
      <path d="M24 13V5M24 8c3-3 8-3 10-1-3 3-7 3-10 1z" fill="#16a34a" {...st} strokeWidth={2} />
      {[[15, 18], [24, 18], [33, 18], [19.5, 27], [28.5, 27], [24, 36]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={5.5} fill="#8e5bd6" {...st} strokeWidth={2.2} />)}
      <circle cx={13.5} cy={16.5} r={1.3} fill="#fff" />
    </g>
  ),
  "k-suika": (
    <g>
      <path d="M4 15h40a20 20 0 0 1-40 0z" fill="#16a34a" {...st} />
      <path d="M8.5 15h31a15.5 15.5 0 0 1-31 0z" fill="#ff5a4e" />
      <path d="M4 15h40" fill="none" {...st} />
      {[[16, 21], [24, 24], [32, 21], [20, 29], [28, 29]].map(([x, y]) => <ellipse key={`${x}${y}`} cx={x} cy={y} rx={1.4} ry={2} fill={INK} />)}
    </g>
  ),
  "k-tomato": (
    <g>
      <circle cx={24} cy={28} r={15} fill="#ff5a4e" {...st} />
      <path d="M15 15l6 2 3-5 3 5 6-2-3 6H18z" fill="#16a34a" {...st} strokeWidth={2} />
      <path d="M14 27c0-4 2-7 5-8" fill="none" stroke="#fff" strokeWidth={2.5} strokeLinecap="round" />
    </g>
  ),
  "k-ninjin": (
    <g>
      <path d="M31 12c4 1 7 5 6 9L14 43c-1 1-3 0-2-2l12-26c2-3 4-4 7-3z" fill="#ff9f1c" {...st} />
      <path d="M33 12c0-4 1-7 3-9M35 14c3-2 7-2 9 0M34 13c-3-2-5-5-5-8" fill="none" {...st} stroke="#16a34a" strokeWidth={3} />
      <path d="M22 24l4 2M18 31l4 2M27 20l3 1" fill="none" stroke="#c46e00" strokeWidth={2} strokeLinecap="round" />
    </g>
  ),
  "k-tamago": (
    <g>
      <path d="M24 6c-8 0-14 12-14 22 0 8 6 14 14 14s14-6 14-14C38 18 32 6 24 6z" fill="#fff8e7" {...st} />
      <path d="M16 26c0-5 2-10 5-12" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" />
    </g>
  ),
  "k-koppu": (
    <g>
      <path d="M11 8h26l-3 32c0 2-2 3-4 3H18c-2 0-4-1-4-3z" fill="#eef4ff" {...st} />
      <path d="M13.6 20h20.8l-2 19.5c0 1-1 1.5-2 1.5H17.6c-1 0-2-.5-2-1.5z" fill="#7cc4ff" />
      <path d="M11 8h26l-3 32c0 2-2 3-4 3H18c-2 0-4-1-4-3z" fill="none" {...st} />
    </g>
  ),
  "k-fune": (
    <g>
      <path d="M24 6v24" fill="none" {...st} />
      <path d="M26 8l13 19H26z" fill="#fff" {...st} />
      <path d="M22 13 11 27h11z" fill="#ffd23f" {...st} />
      <path d="M4 31h40l-6 9H10z" fill="#ff5a4e" {...st} />
      <path d="M4 45c3-2 5-2 8 0s5 2 8 0 5-2 8 0 5 2 8 0 5-2 8 0" fill="none" stroke="#3a5bff" strokeWidth={2.2} strokeLinecap="round" />
    </g>
  ),
  "k-densha": (
    <g>
      <rect x={9} y={6} width={30} height={32} rx={7} fill="#14b8a6" {...st} />
      <rect x={13} y={11} width={22} height={11} rx={2.5} fill="#cfe0ff" {...st} strokeWidth={2} />
      <circle cx={16} cy={30} r={2.6} fill="#ffd23f" {...st} strokeWidth={1.8} />
      <circle cx={32} cy={30} r={2.6} fill="#ffd23f" {...st} strokeWidth={1.8} />
      <path d="M14 38l-4 6M34 38l4 6M6 44h36" fill="none" {...st} />
    </g>
  ),
  "k-hikouki": (
    <g>
      <path d="M27 19l17 8v4l-17-3zM21 19 4 27v4l17-3z" fill="#3a5bff" {...st} />
      <path d="M24 3c3 0 4 4 4 8v25l6 4v3l-10-3-10 3v-3l6-4V11c0-4 1-8 4-8z" fill="#fff" {...st} />
      <path d="M22 11h4" fill="none" stroke="#7cc4ff" strokeWidth={3} strokeLinecap="round" />
    </g>
  ),
  "k-jitensha": (
    <g fill="none">
      <circle cx={11} cy={33} r={8} {...st} />
      <circle cx={37} cy={33} r={8} {...st} />
      <path d="M11 33l8-14h13l5 14M19 19l7 14H11M26 33l6-14" {...st} stroke="#ff5a4e" strokeWidth={3} />
      <path d="M32 19l-2-6h5M16 16h7" {...st} />
    </g>
  ),
  "k-roketto": (
    <g>
      <path d="M19 32c0 6 2 9 5 12 3-3 5-6 5-12z" fill="#ffd23f" {...st} strokeWidth={2} />
      <path d="M16 23l-6 8v7l6-4zM32 23l6 8v7l-6-4z" fill="#ff5a4e" {...st} />
      <path d="M24 3c7 6 9 16 8 30H16c-1-14 1-24 8-30z" fill="#fff" {...st} />
      <circle cx={24} cy={17} r={4} fill="#7cc4ff" {...st} strokeWidth={2} />
    </g>
  ),
  "k-boushi": (
    <g>
      <path d="M6 31c0-12 8-19 18-19s18 7 18 19z" fill="#3a5bff" {...st} />
      <path d="M24 31h20c0 3-2 6-6 6H24z" fill="#3a5bff" {...st} />
      <path d="M6 31h18" fill="none" {...st} />
      <circle cx={24} cy={11} r={2.5} fill="#ffd23f" {...st} strokeWidth={2} />
      <path d="M14 22c2-4 5-6 9-6" fill="none" stroke="#7cc4ff" strokeWidth={2.5} strokeLinecap="round" />
    </g>
  ),
  "k-kutsu": (
    <g>
      <path d="M5 34V18c0-2 1-3 3-3h10c2 0 3 1 4 3l3 6c9 1 18 4 18 10v2H5z" fill="#ff5a4e" {...st} />
      <path d="M5 36h38v3c0 1.5-1 2.5-2.5 2.5h-33C6 41.5 5 40.5 5 39z" fill="#fff" {...st} />
      <path d="M13 21h6M14 26h7" fill="none" stroke="#fff" strokeWidth={2.5} strokeLinecap="round" />
    </g>
  ),
  "k-kagi": (
    <g>
      <path d="M22 21h22v6h-3v6h-5v-6h-3v5h-5v-5h-6z" fill="#ffd23f" {...st} />
      <circle cx={14} cy={24} r={10} fill="#ffd23f" {...st} />
      <circle cx={12} cy={24} r={3.5} fill="#fff" {...st} strokeWidth={2} />
    </g>
  ),
  "k-tokei": (
    <g>
      <circle cx={12} cy={10} r={5} fill="#ff9f1c" {...st} />
      <circle cx={36} cy={10} r={5} fill="#ff9f1c" {...st} />
      <path d="M14 41l-3 4M34 41l3 4" fill="none" {...st} />
      <circle cx={24} cy={26} r={17} fill="#ff9f1c" {...st} />
      <circle cx={24} cy={26} r={12.5} fill="#fff" {...st} strokeWidth={2} />
      <path d="M24 26v-8M24 26l6 3" fill="none" {...st} />
    </g>
  ),
};

export default function KagiPic({ i, size = 48, label }: { i: number; size?: number; label?: boolean }) {
  const e = KAGI_E[i];
  if (!e) return null;
  const body = mine[e.id] ?? illusts[e.id as IllustName];
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} role={label ? "img" : undefined} aria-label={label ? e.yomi : undefined} aria-hidden={label ? undefined : true} style={{ display: "block", flex: "none" }}>
      {body}
    </svg>
  );
}
