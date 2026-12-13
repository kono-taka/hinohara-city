/*
 * ひのはら まなび の イラストとアイコン(すべて手づくりのSVG)
 * 絵文字は端末ごとに見た目が変わり、安っぽく見えるので使わない。
 *
 * 描き方の決まり
 *  - 48×48 の枠に描く。外側に2の余白
 *  - 線はインク色(#1e2246)、太さ2.5、角は丸く
 *  - 塗りは まなびの色から選ぶ。1つの絵に3色まで
 *  - 顔は「点の目+小さな口」だけ。表情はつけすぎない
 */

const INK = "#1e2246";
const st = { stroke: INK, strokeWidth: 2.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

const eyes = (y = 25, dx = 6, cx = 24) => (
  <>
    <circle cx={cx - dx} cy={y} r={2.2} fill={INK} />
    <circle cx={cx + dx} cy={y} r={2.2} fill={INK} />
  </>
);

export const illusts = {
  /* ---------- どうぶつ ---------- */
  dog: (
    <g>
      <ellipse cx={24} cy={27} rx={15} ry={14} fill="#f4c690" {...st} />
      <path d="M10 15c-5 2-6 11-2 16 3 2 5-1 5-4l1-10z" fill="#9c6136" {...st} />
      <path d="M38 15c5 2 6 11 2 16-3 2-5-1-5-4l-1-10z" fill="#9c6136" {...st} />
      {eyes(25)}
      <ellipse cx={24} cy={32} rx={3.2} ry={2.4} fill={INK} />
      <path d="M24 34.5v2.5" {...st} fill="none" />
    </g>
  ),
  cat: (
    <g>
      <path d="M10 20 9 6l10 7M38 20l1-14-10 7" fill="#f59f4a" {...st} />
      <ellipse cx={24} cy={27} rx={16} ry={14} fill="#f59f4a" {...st} />
      {eyes(25)}
      <path d="M22 30.5l2 1.5 2-1.5" fill="none" {...st} />
      <path d="M4 28h8M4 33l8-2M44 28h-8M44 33l-8-2" fill="none" {...st} strokeWidth={1.8} />
    </g>
  ),
  rabbit: (
    <g>
      <rect x={13} y={2} width={8} height={20} rx={4} fill="#fff" {...st} />
      <rect x={27} y={2} width={8} height={20} rx={4} fill="#fff" {...st} />
      <path d="M17 7v10M31 7v10" stroke="#f6a5b8" strokeWidth={3} strokeLinecap="round" />
      <circle cx={24} cy={30} r={14} fill="#fff" {...st} />
      {eyes(29)}
      <path d="M22 34l2 1.5 2-1.5" fill="none" {...st} />
      <circle cx={14.5} cy={34} r={2.5} fill="#f6a5b8" />
      <circle cx={33.5} cy={34} r={2.5} fill="#f6a5b8" />
    </g>
  ),
  bear: (
    <g>
      <circle cx={12} cy={13} r={6} fill="#a8724a" {...st} />
      <circle cx={36} cy={13} r={6} fill="#a8724a" {...st} />
      <circle cx={24} cy={27} r={16} fill="#a8724a" {...st} />
      <ellipse cx={24} cy={32} rx={7} ry={5.5} fill="#e9c9a3" {...st} />
      {eyes(23, 7)}
      <ellipse cx={24} cy={30} rx={2.6} ry={1.9} fill={INK} />
    </g>
  ),
  panda: (
    <g>
      <circle cx={12} cy={13} r={6} fill={INK} />
      <circle cx={36} cy={13} r={6} fill={INK} />
      <circle cx={24} cy={27} r={16} fill="#fff" {...st} />
      <ellipse cx={17} cy={25} rx={4.5} ry={5.5} fill={INK} transform="rotate(-20 17 25)" />
      <ellipse cx={31} cy={25} rx={4.5} ry={5.5} fill={INK} transform="rotate(20 31 25)" />
      <circle cx={17.5} cy={24.5} r={1.6} fill="#fff" />
      <circle cx={30.5} cy={24.5} r={1.6} fill="#fff" />
      <ellipse cx={24} cy={32} rx={2.6} ry={1.9} fill={INK} />
    </g>
  ),
  pig: (
    <g>
      <path d="M11 17 9 7l9 5M37 17l2-10-9 5" fill="#f6a5b8" {...st} />
      <circle cx={24} cy={27} r={16} fill="#f8b8c8" {...st} />
      {eyes(23, 7)}
      <ellipse cx={24} cy={31} rx={7} ry={5} fill="#f6a5b8" {...st} />
      <circle cx={21.5} cy={31} r={1.4} fill={INK} />
      <circle cx={26.5} cy={31} r={1.4} fill={INK} />
    </g>
  ),
  /* ---------- ひと ---------- */
  boy: (
    <g>
      <circle cx={24} cy={26} r={15} fill="#f7cfa8" {...st} />
      <path d="M9 24c0-10 7-15 15-15s15 5 15 15c-4-3-9-6-15-6s-11 3-15 6z" fill="#2b2f55" {...st} />
      {eyes(28)}
      <path d="M20.5 33c2 2 5 2 7 0" fill="none" {...st} />
    </g>
  ),
  girl: (
    <g>
      <circle cx={8} cy={24} r={5} fill="#2b2f55" {...st} />
      <circle cx={40} cy={24} r={5} fill="#2b2f55" {...st} />
      <circle cx={24} cy={26} r={15} fill="#f7cfa8" {...st} />
      <path d="M9 25c0-10 7-16 15-16s15 6 15 16c-5-6-10-8-15-8s-10 2-15 8z" fill="#2b2f55" {...st} />
      <circle cx={33} cy={12} r={3.5} fill="#ff5a4e" {...st} strokeWidth={2} />
      {eyes(28)}
      <path d="M20.5 33c2 2 5 2 7 0" fill="none" {...st} />
    </g>
  ),
  /* ---------- のりもの ---------- */
  car: (
    <g>
      <path d="M5 33v-8c0-2 1-3 3-3l5-8c1-2 2-2 4-2h14c2 0 3 0 4 2l5 8c2 0 3 1 3 3v8z" fill="#3a5bff" {...st} />
      <path d="M16 15h7v8H12zM26 15h5l4 8h-9z" fill="#cfe0ff" {...st} strokeWidth={2} />
      <rect x={4} y={27} width={6} height={3} rx={1.5} fill="#ffd23f" />
      <rect x={38} y={27} width={6} height={3} rx={1.5} fill="#ff5a4e" />
      <path d="M8 22h4" fill="none" stroke="#fff" strokeWidth={2.5} strokeLinecap="round" opacity={0.7} />
      <circle cx={14} cy={35} r={6} fill="#fff" {...st} />
      <circle cx={34} cy={35} r={6} fill="#fff" {...st} />
      <circle cx={14} cy={35} r={2} fill={INK} />
      <circle cx={34} cy={35} r={2} fill={INK} />
    </g>
  ),

  /* ---------- たべもの ---------- */
  apple: (
    <g>
      <path d="M24 14c-4-3-14-3-15 8-1 10 6 20 11 20 2 0 3-1 4-1s2 1 4 1c5 0 12-10 11-20-1-11-11-11-15-8z" fill="#ff5a4e" {...st} />
      <path d="M24 14c0-4 1-7 3-9" fill="none" {...st} />
      <path d="M27 9c3-4 8-4 10-2-2 4-7 5-10 2z" fill="#16a34a" {...st} strokeWidth={2} />
      <path d="M15 22c0-3 2-5 4-5" fill="none" stroke="#fff" strokeWidth={2.5} strokeLinecap="round" />
    </g>
  ),
  orange: (
    <g>
      <circle cx={24} cy={27} r={15} fill="#ff9f1c" {...st} />
      <path d="M24 12c3-4 8-4 10-2-3 4-7 4-10 2z" fill="#16a34a" {...st} strokeWidth={2} />
      <circle cx={18} cy={24} r={1.2} fill="#c46e00" />
      <circle cx={28} cy={31} r={1.2} fill="#c46e00" />
      <circle cx={30} cy={22} r={1.2} fill="#c46e00" />
      <path d="M15 31c1 3 3 5 6 6" fill="none" stroke="#fff" strokeWidth={2.5} strokeLinecap="round" />
    </g>
  ),
  banana: (
    <g>
      <path d="M36 9c4 15-3 31-23 32-5 0-7-3-5-5 14-2 22-11 23-25z" fill="#ffd23f" {...st} />
      <path d="M33 13c1 12-6 21-18 24" fill="none" stroke="#e0a800" strokeWidth={2} strokeLinecap="round" />
      <path d="M31 11l1-5h4l0 4" fill="#9c6136" {...st} strokeWidth={2} />
      <path d="M15 21c0-3 2-5 4-6" fill="none" stroke="#fff" strokeWidth={2.5} strokeLinecap="round" opacity={0.8} />
    </g>
  ),

  fish: (
    <g>
      <path d="M5 24c6-10 17-12 27-6l10-8v28l-10-8c-10 6-21 4-27-6z" fill="#5c8dff" {...st} />
      <path d="M24 17c-2 4-2 10 0 14" fill="none" {...st} strokeWidth={2} />
      <path d="M12 28c3 2 6 2 8 1" fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round" opacity={0.7} />
      <circle cx={13} cy={22} r={2.4} fill={INK} />
      <circle cx={13.8} cy={21.2} r={0.8} fill="#fff" />
      <path d="M30 22l3 2-3 2" fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" opacity={0.7} />
    </g>
  ),

  onigiri: (
    <g>
      <path d="M24 6c5 0 19 21 19 28 0 6-7 9-19 9S5 40 5 34C5 27 19 6 24 6z" fill="#fff" {...st} />
      <rect x={15} y={29} width={18} height={14} rx={2} fill="#2b2f55" {...st} />
      <path d="M18 33h12" stroke="#4a5080" strokeWidth={1.5} strokeLinecap="round" />
      <circle cx={18} cy={22} r={1.8} fill={INK} />
      <circle cx={30} cy={22} r={1.8} fill={INK} />
      <path d="M22 25c1 1.2 3 1.2 4 0" fill="none" stroke={INK} strokeWidth={2} strokeLinecap="round" />
      <ellipse cx={14.5} cy={25} rx={2.6} ry={1.6} fill="#ff9fb8" opacity={0.8} />
      <ellipse cx={33.5} cy={25} rx={2.6} ry={1.6} fill="#ff9fb8" opacity={0.8} />
    </g>
  ),

  flower: (
    <g>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx={24} cy={13} rx={6.5} ry={8.5} fill="#ff8fb8" {...st} transform={`rotate(${a} 24 24)`} />
      ))}
      <circle cx={24} cy={24} r={6} fill="#ffd23f" {...st} />
    </g>
  ),
  candy: (
    <g>
      <path d="M14 24 4 16v16zM34 24l10-8v16z" fill="#ffd23f" {...st} />
      <circle cx={24} cy={24} r={11} fill="#ff5a4e" {...st} />
      <path d="M18 19c4-3 9-3 12 1" fill="none" stroke="#fff" strokeWidth={2.5} strokeLinecap="round" />
    </g>
  ),
  pencil: (
    <g>
      <path d="M10 38l4-10 20-20 6 6-20 20z" fill="#ffd23f" {...st} />
      <path d="M10 38l4-10 6 6z" fill="#f7cfa8" {...st} />
      <path d="M10 38l1.5-4 2.5 2.5z" fill={INK} />
      <path d="M30 12l6 6" {...st} fill="none" />
    </g>
  ),
  notebook: (
    <g>
      <rect x={10} y={6} width={28} height={36} rx={3} fill="#3a5bff" {...st} />
      <rect x={16} y={12} width={16} height={8} rx={1.5} fill="#fff" {...st} strokeWidth={2} />
      {[12, 20, 28, 36].map((y) => (
        <path key={y} d={`M7 ${y}h6`} {...st} fill="none" />
      ))}
    </g>
  ),
  bread: (
    <g>
      <path d="M8 22c0-8 7-12 16-12s16 4 16 12c0 3-2 4-3 4v12H11V26c-1 0-3-1-3-4z" fill="#e6a65d" {...st} />
      <path d="M17 18l2 3M24 16l1 4M31 18l-1 3" fill="none" {...st} strokeWidth={2} />
    </g>
  ),
  juice: (
    <g>
      <path d="M30 4l-4 1v8" fill="none" {...st} />
      <path d="M14 13h20l2 4v25H12V17z" fill="#ff9f1c" {...st} />
      <path d="M12 17h24" {...st} fill="none" />
      <circle cx={24} cy={30} r={6} fill="#fff" {...st} strokeWidth={2} />
      <path d="M24 26v-2M27 24l-1 2" fill="none" stroke="#16a34a" strokeWidth={2} strokeLinecap="round" />
    </g>
  ),
  bento: (
    <g>
      <rect x={5} y={12} width={38} height={28} rx={4} fill="#ff5a4e" {...st} />
      <rect x={9} y={16} width={16} height={20} rx={2} fill="#fff" {...st} strokeWidth={2} />
      <rect x={25} y={16} width={14} height={20} rx={2} fill="#ffe8a3" {...st} strokeWidth={2} />
      <circle cx={17} cy={26} r={2.6} fill="#ff5a4e" />
      <path d="M28 21h8M28 26h8" stroke="#16a34a" strokeWidth={3} strokeLinecap="round" />
      <ellipse cx={32} cy={31.5} rx={4} ry={2.2} fill="#e6a65d" />
    </g>
  ),
  /* ---------- UI ---------- */
  logo: (
    <g>
      <path d="M24 13c-5-4-11-5-17-3v26c6-2 12-1 17 3 5-4 11-5 17-3V10c-6-2-12-1-17 3z" fill="#fff" {...st} />
      <path d="M24 13v26" fill="none" {...st} />
      <circle cx={15} cy={21} r={1.9} fill={INK} />
      <circle cx={33} cy={21} r={1.9} fill={INK} />
      <path d="M12.5 27c1.5 1.6 3.5 1.6 5 0M30.5 27c1.5 1.6 3.5 1.6 5 0" fill="none" {...st} strokeWidth={2} />
    </g>
  ),
  idea: (
    <g>
      <path d="M24 6c-8 0-13 6-13 12 0 6 5 9 6 14h14c1-5 6-8 6-14 0-6-5-12-13-12z" fill="#ffd23f" {...st} />
      <path d="M18 37h12M20 42h8" fill="none" {...st} />
      <path d="M21 24l3 3 3-3" fill="none" {...st} strokeWidth={2} />
    </g>
  ),
  book: (
    <g>
      <path d="M24 12c-5-4-12-4-18-2v28c6-2 13-2 18 2 5-4 12-4 18-2V10c-6-2-13-2-18 2z" fill="#fff" {...st} />
      <path d="M24 12v28" {...st} fill="none" />
      <path d="M11 18c3-1 6-1 9 0M11 24c3-1 6-1 9 0M28 18c3-1 6-1 9 0" fill="none" {...st} strokeWidth={2} />
    </g>
  ),
  play: (
    <g>
      <rect x={6} y={8} width={36} height={32} rx={8} fill="#fff" {...st} />
      <circle cx={16} cy={18} r={3} fill={INK} />
      <circle cx={32} cy={18} r={3} fill={INK} />
      <circle cx={24} cy={24} r={3} fill={INK} />
      <circle cx={16} cy={30} r={3} fill={INK} />
      <circle cx={32} cy={30} r={3} fill={INK} />
    </g>
  ),
  practice: (
    <g>
      <rect x={8} y={6} width={28} height={36} rx={4} fill="#fff" {...st} />
      <path d="M14 16l3 3 5-6M14 28l3 3 5-6" fill="none" {...st} />
      <path d="M26 17h5M26 29h5" fill="none" {...st} />
      <path d="M30 44l2-6 10-10 4 4-10 10z" fill="#ffd23f" {...st} strokeWidth={2} />
    </g>
  ),
  think: (
    <g>
      <path d="M8 20c0-8 7-13 16-13s16 5 16 13-7 13-16 13c-2 0-4 0-6-1l-8 5 2-7c-3-2-4-6-4-10z" fill="#fff" {...st} />
      <path d="M20 16c0-3 2-4 4-4s4 1.5 4 4c0 3-4 3-4 6" fill="none" {...st} />
      <circle cx={24} cy={26.5} r={1.8} fill={INK} />
    </g>
  ),
  home: (
    <g>
      <path d="M6 22 24 8l18 14" fill="none" {...st} />
      <path d="M11 19v21h26V19" fill="#fff" {...st} />
      <rect x={20} y={28} width={8} height={12} fill="#ffd23f" {...st} strokeWidth={2} />
    </g>
  ),
  parent: (
    <g>
      <circle cx={17} cy={14} r={6} fill="#f7cfa8" {...st} />
      <path d="M7 40c0-9 4-15 10-15s10 6 10 15z" fill="#3a5bff" {...st} />
      <circle cx={33} cy={22} r={5} fill="#f7cfa8" {...st} />
      <path d="M25 40c0-7 3-11 8-11s8 4 8 11z" fill="#ffd23f" {...st} />
    </g>
  ),
  star: (
    <g>
      <path d="M24 5l5.5 12 13 1.5-9.7 8.8 2.7 12.9L24 33.7 12.5 40.2l2.7-12.9L5.5 18.5l13-1.5z" fill="#ffd23f" {...st} />
    </g>
  ),
  /* ---------- きょうか ---------- */
  "s-sansu": (
    <g>
      <path d="M14 10v12M8 16h12M28 16h12M28 30h12M28 37h12" fill="none" {...st} stroke="#fff" strokeWidth={3.5} />
      <path d="M9 29l10 10M19 29 9 39" fill="none" stroke="#fff" strokeWidth={3.5} strokeLinecap="round" />
    </g>
  ),
  "s-kokugo": (
    <g>
      <path d="M12 38l4-12 18-18 6 6-18 18z" fill="#fff" {...st} />
      <path d="M12 38l2.5-7 4.5 4.5z" fill={INK} />
    </g>
  ),
  "s-seikatsu": (
    <g>
      <path d="M10 38C10 20 22 9 40 8c0 18-11 30-30 30z" fill="#fff" {...st} />
      <path d="M10 38 30 18" fill="none" {...st} />
    </g>
  ),
  "s-ongaku": (
    <g>
      <path d="M18 34V10l18-4v24" fill="none" {...st} stroke="#fff" strokeWidth={3.5} />
      <ellipse cx={14} cy={35} rx={5.5} ry={4.5} fill="#fff" {...st} />
      <ellipse cx={32} cy={31} rx={5.5} ry={4.5} fill="#fff" {...st} />
    </g>
  ),
  "s-zuko": (
    <g>
      <path d="M24 7C13 7 6 15 6 24s7 17 15 17c3 0 4-2 4-4s-2-3-2-5 2-4 5-4h5c5 0 9-3 9-8C42 13 34 7 24 7z" fill="#fff" {...st} />
      <circle cx={16} cy={20} r={3} fill="#ff5a4e" />
      <circle cx={25} cy={15} r={3} fill="#3a5bff" />
      <circle cx={34} cy={20} r={3} fill="#16a34a" />
    </g>
  ),
  "s-taiiku": (
    <g>
      <circle cx={24} cy={24} r={16} fill="#fff" {...st} />
      <path d="M24 8c-6 6-6 26 0 32M8 24h32M13 13c6 4 16 4 22 0M13 35c6-4 16-4 22 0" fill="none" {...st} strokeWidth={2} />
    </g>
  ),
  "s-doutoku": (
    <g>
      <path d="M24 40C10 31 6 24 6 17c0-6 5-10 10-10 4 0 7 2 8 5 1-3 4-5 8-5 5 0 10 4 10 10 0 7-4 14-18 23z" fill="#fff" {...st} />
    </g>
  ),
} as const;

export type IllustName = keyof typeof illusts;

/** 単体のイラスト(HTMLの中に置く) */
export function Illust({ name, size = 48, label }: { name: IllustName; size?: number; label?: string }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} style={{ display: "block", flex: "none" }}>
      {illusts[name]}
    </svg>
  );
}

/** SVGの中に置く(x, y は左上、size は一辺) */
export function IllustAt({ name, x, y, size }: { name: IllustName; x: number; y: number; size: number }) {
  return <g transform={`translate(${x},${y}) scale(${size / 48})`}>{illusts[name]}</g>;
}
