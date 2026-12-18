/*
 * まなびのはらっぱ の イラストとアイコン(すべて手づくりのSVG)
 * 絵文字は端末ごとに見た目が変わり、安っぽく見えるので使わない。
 *
 * 描き方の決まり
 *  - 48×48 の枠に描く。外側に2の余白
 *  - 線はインク色(#1e2246)、太さ2.5、角は丸く
 *  - 塗りは まなびの色から選ぶ。1つの絵に3色まで
 *  - 顔は「点の目+小さな口」だけ。表情はつけすぎない
 */

import { characterInner, type CharacterId } from "@/lib/hinopon/art";

const INK = "#1e2246";
/** なかまたちの絵は -1〜49 の範囲に描かれているので、48の枠に縮めて入れる */
const chara = (id: CharacterId) => (
  <g transform="translate(0.96 0.96) scale(0.96)" dangerouslySetInnerHTML={{ __html: characterInner(id, "normal") }} />
);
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

  /* ---------- マスコット(日・野・原 から ひのぽん・のっぴー・はら先生) ---------- */
  // ひのぽんと なかまたち は共通の原本(src/lib/hinopon/art.ts)から描く。きまりは /hinopon
  hinopon: chara("hinopon"),
  noppy: chara("noppy"),
  harasensei: chara("harasensei"),
  kurumisensei: chara("kurumisensei"),
  pokosensei: chara("pokosensei"),
  /* ---------- きせつ・しぜん ---------- */
  sun: (
    <g>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <path key={a} d="M24 4v6" {...st} fill="none" stroke="#f59e0b" transform={`rotate(${a} 24 24)`} />
      ))}
      <circle cx={24} cy={24} r={11} fill="#ffd23f" {...st} />
      <circle cx={20} cy={23} r={1.6} fill={INK} />
      <circle cx={28} cy={23} r={1.6} fill={INK} />
      <path d="M21 27c2 2 4 2 6 0" fill="none" stroke={INK} strokeWidth={2} strokeLinecap="round" />
    </g>
  ),
  leaf: (
    <g>
      <path d="M9 39C8 22 18 9 40 8c1 21-10 32-31 31z" fill="#ff9f1c" {...st} />
      <path d="M9 39L32 16M18 30h7M23 25v-7" fill="none" {...st} strokeWidth={2} />
    </g>
  ),
  tree: (
    <g>
      <path d="M21 30h6v12h-6z" fill="#9c6136" {...st} />
      <path d="M24 5c9 0 15 6 15 14 0 7-5 12-15 12S9 26 9 19C9 11 15 5 24 5z" fill="#22a04b" {...st} />
      <circle cx={18} cy={17} r={2.2} fill="#ff5a4e" />
      <circle cx={29} cy={13} r={2.2} fill="#ff5a4e" />
      <circle cx={30} cy={23} r={2.2} fill="#ff5a4e" />
    </g>
  ),
  asagao: (
    <g>
      <path d="M24 30c0 6-2 10-6 12M24 34c4 0 8 2 9 6" fill="none" stroke="#16a34a" strokeWidth={2.5} strokeLinecap="round" />
      <path d="M8 16c3-8 29-8 32 0-2 8-9 13-16 13S10 24 8 16z" fill="#8b5cf6" {...st} />
      <ellipse cx={24} cy={15} rx={9} ry={4} fill="#fff" {...st} strokeWidth={2} />
      <circle cx={24} cy={15} r={2} fill="#ffd23f" />
    </g>
  ),
  bug: (
    <g>
      <path d="M18 12l-4-5M30 12l4-5" fill="none" {...st} />
      <circle cx={24} cy={14} r={6} fill={INK} />
      <path d="M8 28c0-9 7-15 16-15s16 6 16 15-7 14-16 14S8 37 8 28z" fill="#ff5a4e" {...st} />
      <path d="M24 14v28" {...st} />
      <circle cx={16} cy={26} r={2.6} fill={INK} />
      <circle cx={31} cy={24} r={2.6} fill={INK} />
      <circle cx={18} cy={35} r={2.2} fill={INK} />
      <circle cx={31} cy={34} r={2.2} fill={INK} />
    </g>
  ),
  umbrella: (
    <g>
      <path d="M5 24C6 13 14 7 24 7s18 6 19 17c-3-2-6-2-8 0-2-2-6-2-8 0-2-2-5-2-7 0-2-2-6-2-8 0-2-2-5-2-7 0z" fill="#14b8a6" {...st} />
      <path d="M24 24v13c0 3-2 5-5 5s-4-2-4-4" fill="none" {...st} />
      <path d="M24 7v-2" {...st} />
    </g>
  ),
  snowman: (
    <g>
      <circle cx={24} cy={32} r={11} fill="#fff" {...st} />
      <circle cx={24} cy={15} r={8} fill="#fff" {...st} />
      <path d="M16 9h16M19 9V3h10v6" fill="#ff5a4e" {...st} />
      <circle cx={21} cy={14} r={1.5} fill={INK} />
      <circle cx={27} cy={14} r={1.5} fill={INK} />
      <path d="M24 16l4 1.5-4 1z" fill="#ff9f1c" />
      <circle cx={24} cy={29} r={1.5} fill={INK} />
      <circle cx={24} cy={35} r={1.5} fill={INK} />
    </g>
  ),
  water: (
    <g>
      <path d="M24 5C18 15 11 22 11 30a13 13 0 0 0 26 0c0-8-7-15-13-25z" fill="#5cc8ff" {...st} />
      <path d="M17 30c0 4 3 7 6 7" fill="none" stroke="#fff" strokeWidth={2.5} strokeLinecap="round" />
    </g>
  ),
  /* ---------- がっこう・くらし ---------- */
  school: (
    <g>
      <path d="M6 20h36v20H6z" fill="#fff4d6" {...st} />
      <path d="M17 20V12h14v8" fill="#fff4d6" {...st} />
      <circle cx={24} cy={15} r={3} fill="#fff" {...st} strokeWidth={2} />
      <path d="M4 20l20-4 20 4" fill="none" {...st} />
      <path d="M20 40v-9h8v9" fill="#ff5a4e" {...st} />
      <rect x={10} y={25} width={6} height={5} fill="#cfe0ff" {...st} strokeWidth={2} />
      <rect x={32} y={25} width={6} height={5} fill="#cfe0ff" {...st} strokeWidth={2} />
    </g>
  ),
  bag: (
    <g>
      <path d="M12 14c0-5 5-8 12-8s12 3 12 8v24c0 2-1 3-3 3H15c-2 0-3-1-3-3z" fill="#ff5a4e" {...st} />
      <path d="M12 20c4 3 20 3 24 0" fill="none" {...st} />
      <rect x={21} y={22} width={6} height={4} rx={1} fill="#ffd23f" {...st} strokeWidth={2} />
    </g>
  ),
  heart: (
    <g>
      <path d="M24 41C10 32 6 25 6 18c0-6 5-10 10-10 4 0 7 2 8 5 1-3 4-5 8-5 5 0 10 4 10 10 0 7-4 14-18 23z" fill="#ff7aa8" {...st} />
      <path d="M13 17c0-2 1-4 3-4" fill="none" stroke="#fff" strokeWidth={2.5} strokeLinecap="round" />
    </g>
  ),
  hands: (
    <g>
      <path d="M6 30c3-1 6 0 8 2l5 4c2 2 5 2 7 0l2-2" fill="none" {...st} />
      <path d="M4 26l8-2 10 6c2 1 2 4 0 5l-3 1M44 26l-8-2-8 5" fill="#f4c690" {...st} />
      <path d="M17 22l7-5 7 4" fill="none" {...st} />
      <path d="M24 13c-2-3-6-2-6 1 0 3 6 6 6 6s6-3 6-6c0-3-4-4-6-1z" fill="#ff7aa8" {...st} strokeWidth={2} />
    </g>
  ),
  /* ---------- おんがく・ずこう・たいいく ---------- */
  drum: (
    <g>
      <ellipse cx={24} cy={17} rx={16} ry={6} fill="#fff4d6" {...st} />
      <path d="M8 17v15c0 4 7 7 16 7s16-3 16-7V17" fill="#ff5a4e" {...st} />
      <path d="M8 22l8 14M24 23v16M40 22l-8 14" fill="none" stroke="#ffd23f" strokeWidth={2.5} strokeLinecap="round" />
      <path d="M31 3l-6 12M38 5l-9 11" fill="none" stroke="#9c6136" strokeWidth={3} strokeLinecap="round" />
    </g>
  ),
  note: (
    <g>
      <ellipse cx={15} cy={36} rx={7} ry={5.5} fill="#8b5cf6" {...st} transform="rotate(-20 15 36)" />
      <ellipse cx={35} cy={32} rx={7} ry={5.5} fill="#8b5cf6" {...st} transform="rotate(-20 35 32)" />
      <path d="M21 34V10l20-4v26" fill="none" {...st} />
      <path d="M21 14l20-4" {...st} strokeWidth={5} />
    </g>
  ),
  crayon: (
    <g>
      <path d="M10 38l4-4 20-20 4 4-20 20-4 4z" fill="#3a5bff" {...st} />
      <path d="M34 14l4-4 4 4-4 4" fill="#ffd23f" {...st} />
      <path d="M18 26l4 4M24 20l4 4" fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round" />
      <path d="M10 38l-4 4 2-6" fill="#3a5bff" {...st} strokeWidth={2} />
    </g>
  ),
  scissors: (
    <g>
      <circle cx={13} cy={35} r={6} fill="#ff9f1c" {...st} />
      <circle cx={35} cy={35} r={6} fill="#ff9f1c" {...st} />
      <circle cx={13} cy={35} r={2} fill="#fff" />
      <circle cx={35} cy={35} r={2} fill="#fff" />
      <path d="M17 30L33 6M31 30L15 6" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
      <circle cx={24} cy={18} r={1.8} fill="#fff" stroke={INK} strokeWidth={1.5} />
    </g>
  ),
  clay: (
    <g>
      <path d="M8 34c0-8 7-12 16-12s16 4 16 12c0 5-7 7-16 7S8 39 8 34z" fill="#14b8a6" {...st} />
      <path d="M17 22c0-6 3-11 7-11s7 5 7 11" fill="#8b5cf6" {...st} />
      <circle cx={20} cy={31} r={1.6} fill={INK} />
      <circle cx={28} cy={31} r={1.6} fill={INK} />
      <path d="M22 34c1 1.2 3 1.2 4 0" fill="none" stroke={INK} strokeWidth={2} strokeLinecap="round" />
    </g>
  ),
  ball: (
    <g>
      <circle cx={24} cy={24} r={17} fill="#fff" {...st} />
      <path d="M24 16l7 5-3 8h-8l-3-8z" fill={INK} />
      <path d="M24 16V7M31 21l8-3M28 29l5 7M20 29l-5 7M17 21l-8-3" fill="none" {...st} strokeWidth={2} />
    </g>
  ),
  rope: (
    <g>
      <path d="M10 14c0 20 6 28 14 28s14-8 14-28" fill="none" stroke="#ff5a4e" strokeWidth={3} strokeLinecap="round" />
      <rect x={6} y={5} width={8} height={12} rx={3} fill="#ffd23f" {...st} />
      <rect x={34} y={5} width={8} height={12} rx={3} fill="#ffd23f" {...st} />
    </g>
  ),
  run: (
    <g>
      <circle cx={30} cy={9} r={5} fill="#f4c690" {...st} />
      <path d="M27 15l-6 11 8 5-3 11M21 26l-9 5M27 17l8 6 6-2M25 21l-8-3-5 4" fill="none" {...st} strokeWidth={3} />
      <path d="M22 27l-4 10" fill="none" stroke="#3a5bff" strokeWidth={0} />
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

  /** きんぎょ(赤) */
  kingyo: (
    <g>
      <path d="M30 24l12-9c2 6 2 12 0 18z" fill="#ffb3a8" {...st} />
      <ellipse cx={19} cy={24} rx={14} ry={10} fill="#ff5a4e" {...st} />
      <path d="M17 15c3-4 8-5 11-3" fill="#ffb3a8" {...st} strokeWidth={2} />
      <path d="M17 33c2 3 6 4 9 3" fill="#ffb3a8" {...st} strokeWidth={2} />
      <circle cx={11} cy={21} r={2.6} fill={INK} />
      <circle cx={11.8} cy={20.2} r={0.9} fill="#fff" />
      <path d="M14 28c3 2 7 2 10 0" fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round" opacity={0.55} />
    </g>
  ),
  /** きんぎょ(黒) */
  kingyoKuro: (
    <g>
      <path d="M30 24l12-9c2 6 2 12 0 18z" fill="#8a8a9a" {...st} />
      <ellipse cx={19} cy={24} rx={14} ry={10} fill="#3a3a4a" {...st} />
      <path d="M17 15c3-4 8-5 11-3" fill="#8a8a9a" {...st} strokeWidth={2} />
      <path d="M17 33c2 3 6 4 9 3" fill="#8a8a9a" {...st} strokeWidth={2} />
      <circle cx={11} cy={21} r={2.6} fill={INK} />
      <circle cx={11.8} cy={20.2} r={0.9} fill="#fff" />
      <path d="M14 28c3 2 7 2 10 0" fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round" opacity={0.55} />
    </g>
  ),

  /** どんぐり */
  donguri: (
    <g>
      <path d="M14 22c0 12 5 20 10 20s10-8 10-20z" fill="#c98a4b" {...st} />
      <path d="M11 22c0-7 6-11 13-11s13 4 13 11z" fill="#8b5a2b" {...st} />
      <path d="M24 11V6" fill="none" {...st} />
      <path d="M18 27c0 5 2 9 4 11" fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round" opacity={0.5} />
    </g>
  ),
  /** いす */
  isu: (
    <g>
      <path d="M14 8h20v18H14z" fill="#f2b04b" {...st} />
      <path d="M10 26h28v6H10z" fill="#e0913a" {...st} />
      <path d="M13 32v10M35 32v10" fill="none" {...st} />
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
  /* かるたの ふだ */
  fuda: (
    <g>
      <rect x={10} y={5} width={28} height={38} rx={4} fill="#fff" {...st} />
      <circle cx={18} cy={14} r={5} fill="#ff5a4e" />
      <text x={18} y={18} textAnchor="middle" fontSize={9} fontWeight={900} fill="#fff">い</text>
      <path d="M16 28h16M16 34h11" fill="none" stroke="#c9c4b8" strokeWidth={2.5} strokeLinecap="round" />
    </g>
  ),
  /* 10円玉(ばめんの おつりで つかう) */
  coin10: (
    <g>
      <circle cx={24} cy={24} r={19} fill="#c98a4b" {...st} />
      <circle cx={24} cy={24} r={14} fill="none" stroke="#8a5a2b" strokeWidth={1.5} />
      <text x={24} y={30} textAnchor="middle" fontSize={16} fontWeight={900} fill="#5c3a17">10</text>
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
  map: (
    <g>
      <path d="M6 12l11-4 14 4 11-4v28l-11 4-14-4-11 4z" fill="#e6f3ef" {...st} />
      <path d="M17 8v28M31 12v28" {...st} fill="none" strokeWidth={2} />
      <path d="M10 26c3-4 6-2 8-5s5-6 9-3 5 1 7-2" fill="none" stroke="#34ad9f" strokeWidth={3} strokeLinecap="round" />
      <circle cx={34} cy={22} r={3.5} fill="#ef6b5a" {...st} strokeWidth={2} />
    </g>
  ),
  book: (
    <g>
      <path d="M24 12c-5-4-12-4-18-2v28c6-2 13-2 18 2 5-4 12-4 18-2V10c-6-2-13-2-18 2z" fill="#fff" {...st} />
      <path d="M24 12v28" {...st} fill="none" />
      <path d="M11 18c3-1 6-1 9 0M11 24c3-1 6-1 9 0M28 18c3-1 6-1 9 0" fill="none" {...st} strokeWidth={2} />
    </g>
  ),
  tablet: (
    <g>
      <rect x={7} y={6} width={34} height={36} rx={5} fill="#3a4060" {...st} />
      <rect x={11} y={10} width={26} height={26} rx={2} fill="#dff3ff" />
      <path d="M11 30l7-6 5 4 6-7 8 8v7H11z" fill="#9fd36b" />
      <circle cx={21} cy={19} r={4.5} fill="#e94b3c" stroke={INK} strokeWidth={1.6} />
      <path d="M21 14.5v9" stroke={INK} strokeWidth={1.4} />
      <circle cx={19} cy={18} r={0.9} fill={INK} /><circle cx={23} cy={20} r={0.9} fill={INK} />
      <circle cx={24} cy={39} r={1.4} fill="#fff" />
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
  /* ---------- 3つの ちから ---------- */
  "s-shakai": (
    <g>
      <path d="M24 42s-13-13-13-23a13 13 0 0 1 26 0c0 10-13 23-13 23z" fill="#fff" {...st} />
      <circle cx={24} cy={19} r={5} fill="#fff" {...st} />
    </g>
  ),
  "s-rika": (
    <g>
      <path d="M19 7h10M21 7v12L10 37c-1 2 0 4 3 4h22c3 0 4-2 3-4L27 19V7" fill="#fff" {...st} />
      <path d="M14 31h20" fill="none" {...st} />
      <circle cx={21} cy={35} r={1.8} fill={INK} />
      <circle cx={28} cy={34} r={1.4} fill={INK} />
    </g>
  ),
  "s-gaikoku": (
    <g>
      <path d="M8 10h32v20H22l-8 8v-8H8z" fill="#fff" {...st} />
      <path d="M14 25l4-10 4 10M15.5 21.5h5M27 15v10h3.5a2.5 2.5 0 0 0 0-5H27m0 0h3a2.5 2.5 0 0 0 0-5h-3" fill="none" {...st} strokeWidth={2} />
    </g>
  ),
  "s-katei": (
    <g>
      <path d="M9 20h30v10a10 10 0 0 1-10 10H19A10 10 0 0 1 9 30z" fill="#fff" {...st} />
      <path d="M4 22h5M39 22h5M17 20v-3h14v3M18 13c0-3 3-3 3-6M27 13c0-3 3-3 3-6" fill="none" {...st} />
    </g>
  ),
  "s-okane": (
    <g>
      <circle cx={24} cy={24} r={16} fill="#fff" {...st} />
      <circle cx={24} cy={24} r={10.5} fill="none" {...st} strokeWidth={2} />
      <path d="M19 17l5 7 5-7M24 24v8M19.5 25.5h9M19.5 29h9" fill="none" {...st} strokeWidth={2.2} />
    </g>
  ),
  "s-joho": (
    <g>
      <rect x={6} y={8} width={30} height={22} rx={3} fill="#fff" {...st} />
      <path d="M15 36h12M21 30v6" fill="none" {...st} />
      <circle cx={30} cy={28} r={7} fill="#fff" {...st} />
      <path d="M35 33l6 6" fill="none" {...st} strokeWidth={3} />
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
