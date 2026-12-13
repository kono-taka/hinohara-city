import { Illust, type IllustName } from "./Illust";

/*
 * ことばの え(50おんひょう・ことばずかん用)。すべて手づくりの SVG。
 * 描き方は Illust.tsx と同じ決まり(48×48、インクの線2.5、1つの絵に3色まで)。
 * Illust にある絵は そちらを使い、ここには ことばずかん だけで使う絵を置く。
 */

const INK = "#1e2246";
const st = { stroke: INK, strokeWidth: 2.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const ln = { ...st, fill: "none" };
const E = (x: number, y: number, r = 2) => <circle cx={x} cy={y} r={r} fill={INK} />;

/* 色 */
const RED = "#ff5a4e";
const ORG = "#ff9a2e";
const YEL = "#ffd23f";
const GRN = "#3cb55a";
const LGR = "#a6dc7c";
const BLU = "#5c8dff";
const SKY = "#cfe6ff";
const BRN = "#9c6136";
const TAN = "#f4c690";
const PNK = "#ffb3c7";
const GRY = "#c9c4b8";
const WHT = "#ffffff";
const PUR = "#8a4fd8";

const art = {
  ari: (<g><ellipse cx={14} cy={28} rx={6} ry={5} fill={INK} /><circle cx={24} cy={27} r={4} fill={INK} /><ellipse cx={35} cy={27} rx={7} ry={6} fill={INK} /><path d="M20 30l-4 9M24 31v9M28 30l4 9M10 23l-4-6M12 23l1-7" {...ln} /></g>),
  ahiru: (<g><ellipse cx={22} cy={31} rx={15} ry={9} fill={YEL} {...st} /><circle cx={32} cy={18} r={7} fill={YEL} {...st} /><path d="M38 18l7 1-7 3z" fill={ORG} {...st} />{E(33, 17)}<path d="M14 30c4 3 10 3 14 0" {...ln} /></g>),
  ashi: (<g><path d="M18 6v26c0 4-2 6-6 7v3h22l-2-7-4-3V6z" fill={TAN} {...st} /><path d="M14 42h4M20 42h4" {...ln} /></g>),
  ichigo: (<g><path d="M24 14c12 0 16 8 12 18-3 8-9 12-12 12s-9-4-12-12c-4-10 0-18 12-18z" fill={RED} {...st} /><path d="M16 12l8 5 8-5-4-4-4 3-4-3z" fill={GRN} {...st} />{[[19, 24], [28, 23], [23, 31], [18, 34], [30, 32]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={1.2} fill={YEL} />)}</g>),
  isu: (<g><path d="M14 6v22h20" {...ln} /><rect x={14} y={24} width={22} height={6} rx={2} fill={TAN} {...st} /><path d="M16 30v14M34 30v14" {...ln} /><rect x={14} y={6} width={6} height={18} rx={2} fill={TAN} {...st} /></g>),
  ika: (<g><path d="M24 4l10 14v12H14V18z" fill={PNK} {...st} /><path d="M16 30v12M21 30v14M27 30v14M32 30v12" {...ln} />{E(20, 24)}{E(28, 24)}</g>),
  ushi: (<g><ellipse cx={24} cy={28} rx={15} ry={13} fill={WHT} {...st} /><path d="M12 22c4-2 6 2 4 6M30 18c4 1 6 4 4 8" fill={INK} /><ellipse cx={24} cy={35} rx={8} ry={5} fill={PNK} {...st} /><path d="M10 16l-4-6M38 16l4-6" {...ln} />{E(19, 26)}{E(29, 26)}</g>),
  umi: (<g><rect x={4} y={24} width={40} height={18} rx={4} fill={BLU} {...st} /><path d="M4 30c5-4 9 4 14 0s9 4 14 0 8 4 12 0" stroke={WHT} strokeWidth={2.5} fill="none" strokeLinecap="round" /><circle cx={34} cy={13} r={6} fill={YEL} {...st} /></g>),
  uma: (<g><path d="M14 40V22c0-8 6-14 14-14l6 6-4 4v22" fill={BRN} {...st} /><path d="M14 22c-4 0-8 4-8 8" {...ln} />{E(28, 15)}<path d="M20 10c-2 4-2 8 0 12" stroke={INK} strokeWidth={4} strokeLinecap="round" /></g>),
  uchiwa: (<g><circle cx={24} cy={18} r={14} fill={SKY} {...st} /><path d="M24 32v12" stroke={BRN} strokeWidth={4} strokeLinecap="round" /><path d="M16 16c4-4 12-4 16 0" stroke={RED} strokeWidth={2.5} fill="none" strokeLinecap="round" /></g>),
  ebi: (<g><path d="M36 12c-12-2-24 6-24 18 0 6 4 10 10 10" fill={ORG} {...st} /><path d="M22 40l-6 4 2-6M36 12l6-6M36 12l8 0" {...ln} /><path d="M26 18c-2 4-2 8 0 12M18 24c2 2 6 2 8 0" {...ln} />{E(32, 15)}</g>),
  eki: (<g><rect x={6} y={18} width={36} height={22} rx={2} fill={TAN} {...st} /><path d="M2 20l22-12 22 12z" fill={RED} {...st} /><rect x={18} y={26} width={12} height={14} fill={SKY} {...st} /><circle cx={24} cy={14} r={3} fill={WHT} {...st} /></g>),
  edamame: (<g><path d="M8 34c6-14 20-22 32-20-2 10-12 22-28 24z" fill={LGR} {...st} />{[[17, 29], [24, 24], [31, 19]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4} fill={GRN} {...st} />)}</g>),
  oni: (<g><circle cx={24} cy={27} r={15} fill={RED} {...st} /><path d="M14 14l2-9 5 7M34 14l-2-9-5 7" fill={YEL} {...st} />{E(19, 25)}{E(29, 25)}<path d="M18 33h12" {...ln} /><path d="M21 33v3M27 33v3" stroke={WHT} strokeWidth={2} /></g>),
  obake: (<g><path d="M10 42V22c0-9 6-16 14-16s14 7 14 16v20l-5-4-5 4-4-4-5 4-4-4z" fill={WHT} {...st} />{E(19, 21)}{E(29, 21)}<ellipse cx={24} cy={29} rx={3} ry={4} fill={INK} /></g>),
  ocha: (<g><path d="M10 18h26v12c0 8-6 12-13 12S10 38 10 30z" fill={WHT} {...st} /><path d="M12 22h22v8c0 6-5 9-11 9s-11-3-11-9z" fill={GRN} /><path d="M36 22c6 0 6 8 0 8" {...ln} /><path d="M18 12c-2-3 2-4 0-7M26 12c-2-3 2-4 0-7" {...ln} /></g>),
  origami: (<g><path d="M6 32L24 8l18 24z" fill={RED} {...st} /><path d="M24 8v24M6 32l18 8 18-8" fill={PNK} {...st} /></g>),
  kani: (<g><ellipse cx={24} cy={28} rx={14} ry={9} fill={RED} {...st} /><path d="M10 26c-6-2-6-10 0-12 2 3 1 5-1 6M38 26c6-2 6-10 0-12-2 3-1 5 1 6" fill={RED} {...st} /><path d="M12 34l-6 6M16 36l-4 7M36 34l6 6M32 36l4 7" {...ln} />{E(20, 22)}{E(28, 22)}</g>),
  kame: (<g><ellipse cx={22} cy={28} rx={14} ry={10} fill={GRN} {...st} /><path d="M14 24h16M22 18v20" stroke={INK} strokeWidth={2} /><circle cx={39} cy={26} r={5} fill={LGR} {...st} /><path d="M12 36l-2 5M30 36l2 5" {...ln} />{E(40, 25, 1.5)}</g>),
  kaki: (<g><circle cx={24} cy={28} r={14} fill={ORG} {...st} /><path d="M16 16l8 4 8-4-4-3-4 2-4-2z" fill={GRN} {...st} /><path d="M24 12V7" {...ln} /></g>),
  kagi: (<g><circle cx={15} cy={24} r={9} fill={YEL} {...st} /><circle cx={15} cy={24} r={3} fill={WHT} {...st} /><path d="M24 24h18M36 24v6M41 24v5" {...ln} /></g>),
  kirin: (<g><path d="M14 44V24l10-4V8l8 0v14l-6 4v18" fill={YEL} {...st} /><circle cx={19} cy={32} r={2} fill={BRN} /><circle cx={23} cy={38} r={2} fill={BRN} /><circle cx={27} cy={14} r={1.6} fill={BRN} />{E(30, 11, 1.6)}<path d="M26 8V4M30 8V4" {...ln} /></g>),
  kinoko: (<g><path d="M6 24c0-10 8-16 18-16s18 6 18 16z" fill={RED} {...st} /><rect x={18} y={24} width={12} height={16} rx={4} fill={WHT} {...st} /><circle cx={16} cy={16} r={3} fill={WHT} /><circle cx={30} cy={14} r={3} fill={WHT} /></g>),
  kitsune: (<g><path d="M8 10l10 8h12l10-8-4 18c-2 8-8 12-12 12s-10-4-12-12z" fill={ORG} {...st} /><path d="M20 34c2 4 6 4 8 0" fill={WHT} {...st} />{E(18, 24)}{E(30, 24)}<circle cx={24} cy={33} r={1.8} fill={INK} /></g>),
  kitte: (<g><rect x={10} y={8} width={28} height={32} fill={WHT} {...st} strokeDasharray="3 2" /><rect x={15} y={13} width={18} height={18} fill={SKY} /><circle cx={24} cy={22} r={5} fill={RED} /></g>),
  kutsu: (<g><path d="M8 18h14l4 8c8 0 14 4 14 10v4H8z" fill={BLU} {...st} /><path d="M8 36h32" stroke={WHT} strokeWidth={3} /><path d="M18 22l4 2M18 26l5 2" {...ln} /></g>),
  kumo: (<g><path d="M12 36c-6 0-8-8-2-10 0-8 10-10 14-4 4-6 14-4 14 4 6 0 8 10 0 10z" fill={WHT} {...st} /></g>),
  kuri: (<g><path d="M24 8c10 8 16 16 16 24 0 6-6 10-16 10S8 38 8 32c0-8 6-16 16-24z" fill={BRN} {...st} /><path d="M10 32c6 4 22 4 28 0" fill="none" stroke={TAN} strokeWidth={3} /></g>),
  keito: (<g><circle cx={22} cy={24} r={14} fill={PNK} {...st} /><path d="M12 16c6 4 14 4 20 0M10 26c8 4 16 4 24 0M14 34c6 2 12 2 16 0" {...ln} /><path d="M34 34c4 4 8 6 10 4" {...ln} /></g>),
  kemushi: (<g>{[10, 18, 26, 34].map((x, i) => <circle key={i} cx={x} cy={30 - (i % 2) * 3} r={6} fill={LGR} {...st} />)}<circle cx={40} cy={24} r={5} fill={GRN} {...st} />{E(41, 23, 1.5)}</g>),
  keshigomu: (<g><path d="M8 30l14-14 18 10-14 14z" fill={WHT} {...st} /><path d="M8 30l8-8 18 10-8 8z" fill={BLU} {...st} /></g>),
  kendama: (<g><circle cx={24} cy={12} r={8} fill={RED} {...st} /><path d="M24 22v20M14 26h20" stroke={BRN} strokeWidth={5} strokeLinecap="round" /></g>),
  koma: (<g><path d="M8 22h32L24 40z" fill={RED} {...st} /><path d="M8 22c0-4 8-6 16-6s16 2 16 6" fill={YEL} {...st} /><path d="M24 16V6" stroke={BRN} strokeWidth={4} strokeLinecap="round" /><path d="M14 28h20" stroke={WHT} strokeWidth={2.5} /></g>),
  koara: (<g><circle cx={12} cy={16} r={7} fill={GRY} {...st} /><circle cx={36} cy={16} r={7} fill={GRY} {...st} /><circle cx={24} cy={27} r={14} fill={GRY} {...st} /><ellipse cx={24} cy={30} rx={4} ry={5} fill={INK} />{E(18, 24)}{E(30, 24)}</g>),
  koi: (<g><path d="M6 24c8-10 22-10 30 0-8 10-22 10-30 0z" fill={RED} {...st} /><path d="M36 24l8-6v12z" fill={RED} {...st} /><path d="M16 18c4 4 4 8 0 12" fill={WHT} />{E(12, 22)}</g>),
  koori: (<g><path d="M10 18l14-8 14 8v16l-14 8-14-8z" fill={SKY} {...st} /><path d="M10 18l14 8 14-8M24 26v16" {...ln} /><path d="M16 20l4 2" stroke={WHT} strokeWidth={2.5} strokeLinecap="round" /></g>),
  saru: (<g><circle cx={10} cy={24} r={5} fill={TAN} {...st} /><circle cx={38} cy={24} r={5} fill={TAN} {...st} /><circle cx={24} cy={24} r={14} fill={BRN} {...st} /><path d="M16 26c0-6 4-8 8-6 4-2 8 0 8 6 0 6-4 10-8 10s-8-4-8-10z" fill={TAN} {...st} />{E(20, 25)}{E(28, 25)}</g>),
  sakura: (<g>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={24} cy={13} rx={6} ry={9} fill={PNK} {...st} transform={`rotate(${a} 24 24)`} />)}<circle cx={24} cy={24} r={4} fill={YEL} {...st} /></g>),
  sara: (<g><ellipse cx={24} cy={28} rx={20} ry={8} fill={WHT} {...st} /><ellipse cx={24} cy={27} rx={12} ry={4} fill={SKY} /></g>),
  satsumaimo: (<g><path d="M6 30c4-12 22-18 34-12 4 4 0 14-10 18-12 4-22 2-24-6z" fill={PUR} {...st} /><path d="M16 28c4 0 8-2 10-4" stroke={WHT} strokeWidth={2} fill="none" strokeLinecap="round" /></g>),
  shika: (<g><ellipse cx={24} cy={28} rx={11} ry={13} fill={TAN} {...st} /><path d="M16 16L10 6M12 11l-6 1M32 16l6-10M36 11l6 1" {...ln} /><ellipse cx={24} cy={36} rx={4} ry={3} fill={INK} />{E(19, 25)}{E(29, 25)}</g>),
  shingou: (<g><rect x={4} y={14} width={40} height={16} rx={8} fill={GRY} {...st} /><circle cx={13} cy={22} r={4.5} fill={GRN} {...st} /><circle cx={24} cy={22} r={4.5} fill={YEL} {...st} /><circle cx={35} cy={22} r={4.5} fill={RED} {...st} /><path d="M24 30v14" {...ln} /></g>),
  shimauma: (<g><path d="M8 40V24c0-8 6-14 14-14h8l8 8-4 4v18" fill={WHT} {...st} /><path d="M14 18v8M20 14v10M26 12v8M32 22v10M10 32h10" stroke={INK} strokeWidth={3} strokeLinecap="round" />{E(30, 16)}</g>),
  shiro: (<g><path d="M6 20h36l-6-8H12z" fill={GRY} {...st} /><rect x={10} y={20} width={28} height={10} fill={WHT} {...st} /><path d="M4 30h40l-4 12H8z" fill={GRY} {...st} /><rect x={20} y={33} width={8} height={9} fill={INK} /></g>),
  suika: (<g><path d="M4 18h40c0 12-9 22-20 22S4 30 4 18z" fill={GRN} {...st} /><path d="M8 18h32c0 9-7 17-16 17S8 27 8 18z" fill={RED} />{[[16, 24], [24, 28], [32, 24]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={1.4} ry={2.2} fill={INK} />)}</g>),
  suzume: (<g><ellipse cx={22} cy={28} rx={13} ry={10} fill={TAN} {...st} /><circle cx={32} cy={18} r={7} fill={BRN} {...st} /><path d="M39 18l5 2-5 2z" fill={YEL} {...st} /><path d="M10 26l-6 4 7 2" fill={BRN} {...st} />{E(33, 17)}</g>),
  suberidai: (<g><path d="M8 42V12h8v30M8 18h8M8 26h8M8 34h8" {...ln} /><path d="M16 12c10 0 14 26 26 30" stroke={RED} strokeWidth={5} fill="none" strokeLinecap="round" /></g>),
  sushi: (<g><rect x={8} y={26} width={32} height={12} rx={6} fill={WHT} {...st} /><path d="M6 26c4-8 32-8 36 0" fill={ORG} {...st} /><path d="M16 22l4 4M26 20l4 4" stroke={WHT} strokeWidth={2} /></g>),
  semi: (<g><ellipse cx={24} cy={26} rx={7} ry={13} fill={BRN} {...st} /><path d="M18 18c-10 0-14 10-10 18 4 0 8-6 10-10M30 18c10 0 14 10 10 18-4 0-8-6-10-10" fill={SKY} {...st} />{E(21, 14)}{E(27, 14)}</g>),
  senpuuki: (<g><circle cx={24} cy={18} r={14} fill={SKY} {...st} />{[0, 120, 240].map((a) => <ellipse key={a} cx={24} cy={11} rx={4} ry={7} fill={BLU} transform={`rotate(${a} 24 18)`} />)}<circle cx={24} cy={18} r={3} fill={WHT} {...st} /><path d="M24 32v8M14 42h20" {...ln} /></g>),
  sekken: (<g><rect x={8} y={20} width={32} height={18} rx={8} fill={PNK} {...st} /><circle cx={14} cy={12} r={4} fill={WHT} {...st} /><circle cx={24} cy={9} r={3} fill={WHT} {...st} /><circle cx={34} cy={13} r={5} fill={WHT} {...st} /></g>),
  sora: (<g><rect x={4} y={6} width={40} height={36} rx={8} fill={SKY} {...st} /><path d="M12 30c-4 0-4-6 0-6 0-4 6-6 8-2 2-2 8-2 8 2 4 0 4 6 0 6z" fill={WHT} {...st} /><circle cx={34} cy={15} r={5} fill={YEL} {...st} /></g>),
  sori: (<g><rect x={8} y={20} width={30} height={8} rx={2} fill={RED} {...st} /><path d="M10 28v6M34 28v6M4 34h32c6 0 8-4 8-6" {...ln} /></g>),
  soujiki: (<g><rect x={4} y={26} width={18} height={14} rx={6} fill={BLU} {...st} /><path d="M20 30L36 10l4 2-14 26" {...ln} /><path d="M36 38h8l-2 4h-6z" fill={GRY} {...st} /><circle cx={10} cy={40} r={3} fill={INK} /></g>),
  soba: (<g><path d="M6 24h36c0 10-8 16-18 16S6 34 6 24z" fill={BRN} {...st} /><path d="M12 24c2-10 6-14 8-14M20 24c2-8 4-12 6-12M28 24c0-8 4-12 6-12" stroke={TAN} strokeWidth={2.5} fill="none" strokeLinecap="round" /></g>),
  tamago: (<g><path d="M24 6c9 0 14 14 14 22 0 8-6 14-14 14s-14-6-14-14c0-8 5-22 14-22z" fill={WHT} {...st} /></g>),
  tako: (<g><path d="M10 26c0-12 6-18 14-18s14 6 14 18z" fill={RED} {...st} /><path d="M12 26c-2 8-6 10-6 14M18 26c0 8-2 12-2 16M24 26v16M30 26c0 8 2 12 2 16M36 26c2 8 6 10 6 14" stroke={RED} strokeWidth={4} fill="none" strokeLinecap="round" />{E(19, 19)}{E(29, 19)}</g>),
  takenoko: (<g><path d="M24 4L12 40h24z" fill={BRN} {...st} /><path d="M17 26l7 4 7-4M15 33l9 4 9-4M20 18l4 3 4-3" {...ln} /></g>),
  chou: (<g><path d="M24 24c-6-14-18-14-18-4 0 6 8 8 18 4zM24 24c6-14 18-14 18-4 0 6-8 8-18 4zM24 24c-4 8-14 12-14 6 0-4 6-6 14-6zM24 24c4 8 14 12 14 6 0-4-6-6-14-6z" fill={YEL} {...st} /><path d="M24 14v20M24 14l-4-6M24 14l4-6" {...ln} /></g>),
  chizu: (<g><path d="M4 12l12-4 16 4 12-4v28l-12 4-16-4-12 4z" fill={LGR} {...st} /><path d="M16 8v28M32 12v28" {...ln} /><path d="M10 26c6-6 10 2 16-4s8 2 14-2" stroke={RED} strokeWidth={2.5} fill="none" strokeDasharray="3 3" /></g>),
  chikuwa: (<g><rect x={4} y={16} width={40} height={16} rx={8} fill={TAN} {...st} /><ellipse cx={40} cy={24} rx={4} ry={8} fill={WHT} {...st} /><path d="M12 18v12M20 18v12M28 18v12" stroke={BRN} strokeWidth={2} /></g>),
  chiritori: (<g><path d="M6 24h24l6 16H12z" fill={YEL} {...st} /><path d="M18 24V8" stroke={BRN} strokeWidth={4} strokeLinecap="round" /></g>),
  tsuki: (<g><path d="M30 6C18 8 12 18 14 28s12 16 22 14C24 38 20 28 22 20s6-12 8-14z" fill={YEL} {...st} /></g>),
  tsukue: (<g><rect x={4} y={14} width={40} height={6} rx={2} fill={TAN} {...st} /><path d="M8 20v22M40 20v22" {...ln} /><rect x={26} y={20} width={14} height={10} fill={TAN} {...st} /></g>),
  tsumiki: (<g><rect x={8} y={28} width={14} height={14} fill={RED} {...st} /><rect x={24} y={28} width={14} height={14} fill={BLU} {...st} /><path d="M14 28l9-14 9 14z" fill={YEL} {...st} /></g>),
  tsubame: (<g><path d="M6 20c10 0 14 4 18 8 4-4 8-8 18-8-6 4-10 10-18 16-8-6-12-12-18-16z" fill={INK} {...st} /><path d="M18 30c4 2 8 2 12 0" fill={WHT} /></g>),
  tegami: (<g><rect x={6} y={12} width={36} height={24} rx={3} fill={WHT} {...st} /><path d="M6 14l18 12 18-12" {...ln} /><path d="M30 26l4 4" stroke={RED} strokeWidth={0} /></g>),
  tebukuro: (<g><path d="M12 42V22c0-4 2-6 4-6V8h4v10h2V6h4v12h2V8h4v14l4-4 3 2-7 10v12z" fill={RED} {...st} /><path d="M12 36h22" stroke={WHT} strokeWidth={3} /></g>),
  tokei: (<g><circle cx={24} cy={24} r={18} fill={WHT} {...st} /><path d="M24 12v12l8 4" {...ln} /><circle cx={24} cy={24} r={2} fill={INK} /></g>),
  tori: (<g><ellipse cx={22} cy={28} rx={14} ry={10} fill={BLU} {...st} /><circle cx={32} cy={18} r={7} fill={BLU} {...st} /><path d="M39 18l6 2-6 2z" fill={YEL} {...st} /><path d="M18 26c4 4 10 4 12 0" {...ln} />{E(33, 17)}</g>),
  tomato: (<g><circle cx={24} cy={27} r={15} fill={RED} {...st} /><path d="M16 14l8 4 8-4-3 6-5-2-5 2z" fill={GRN} {...st} /><path d="M16 22c2-2 4-3 6-3" stroke={WHT} strokeWidth={2.5} fill="none" strokeLinecap="round" /></g>),
  tora: (<g><circle cx={13} cy={14} r={5} fill={ORG} {...st} /><circle cx={35} cy={14} r={5} fill={ORG} {...st} /><circle cx={24} cy={26} r={15} fill={ORG} {...st} /><path d="M24 11v6M12 24h5M31 24h5M14 32l4-1M34 32l-4-1" stroke={INK} strokeWidth={2.5} strokeLinecap="round" />{E(19, 25)}{E(29, 25)}<path d="M21 31c2 2 4 2 6 0" {...ln} /></g>),
  tonbo: (<g><path d="M24 10v34" stroke={RED} strokeWidth={4} strokeLinecap="round" /><ellipse cx={14} cy={16} rx={10} ry={4} fill={SKY} {...st} /><ellipse cx={34} cy={16} rx={10} ry={4} fill={SKY} {...st} /><ellipse cx={14} cy={24} rx={9} ry={3.5} fill={SKY} {...st} /><ellipse cx={34} cy={24} rx={9} ry={3.5} fill={SKY} {...st} /><circle cx={24} cy={9} r={4} fill={RED} {...st} /></g>),
  nasu: (<g><path d="M20 14c10 0 20 8 20 18 0 6-6 10-12 10-10 0-16-12-12-20z" fill={PUR} {...st} /><path d="M12 14c4-6 10-6 14 0l-6 4z" fill={GRN} {...st} /></g>),
  nashi: (<g><circle cx={24} cy={27} r={15} fill="#e8d98a" {...st} /><path d="M24 12V6" {...ln} />{[[18, 24], [28, 22], [24, 32]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={1} fill={BRN} />)}</g>),
  nabe: (<g><path d="M8 20h32v10c0 8-6 12-16 12S8 38 8 30z" fill={GRY} {...st} /><path d="M4 22h4M40 22h4M18 14h12" {...ln} /></g>),
  ninjin: (<g><path d="M14 14l22 4L18 44z" fill={ORG} {...st} /><path d="M16 14l-4-8M20 14l0-9M24 15l4-8" stroke={GRN} strokeWidth={3} strokeLinecap="round" /><path d="M20 24l5 1M18 32l4 1" {...ln} /></g>),
  niwatori: (<g><ellipse cx={22} cy={30} rx={13} ry={11} fill={WHT} {...st} /><circle cx={30} cy={16} r={7} fill={WHT} {...st} /><path d="M26 9c0-4 4-4 4-1 2-3 5 0 3 2" fill={RED} {...st} /><path d="M37 16l5 2-5 2z" fill={YEL} {...st} /><path d="M33 22c0 3-2 4-3 2" fill={RED} />{E(31, 15)}</g>),
  niji: (<g><path d="M4 38a20 20 0 0 1 40 0" stroke={RED} strokeWidth={4} fill="none" /><path d="M9 38a15 15 0 0 1 30 0" stroke={YEL} strokeWidth={4} fill="none" /><path d="M14 38a10 10 0 0 1 20 0" stroke={GRN} strokeWidth={4} fill="none" /><path d="M19 38a5 5 0 0 1 10 0" stroke={BLU} strokeWidth={4} fill="none" /></g>),
  nuigurumi: (<g><circle cx={14} cy={12} r={5} fill={TAN} {...st} /><circle cx={34} cy={12} r={5} fill={TAN} {...st} /><circle cx={24} cy={20} r={11} fill={TAN} {...st} /><ellipse cx={24} cy={36} rx={11} ry={8} fill={TAN} {...st} />{E(20, 19)}{E(28, 19)}<path d="M22 24c1 1 3 1 4 0" {...ln} /></g>),
  nezumi: (<g><circle cx={14} cy={16} r={7} fill={PNK} {...st} /><ellipse cx={26} cy={28} rx={14} ry={10} fill={GRY} {...st} /><path d="M40 30c4 0 6 4 4 8" {...ln} /><circle cx={12} cy={30} r={2} fill={PNK} />{E(20, 25)}</g>),
  negi: (<g><path d="M18 44V20h12v24z" fill={WHT} {...st} /><path d="M18 20L12 4h6l4 16M30 20l6-16h-6l-4 16" fill={GRN} {...st} /></g>),
  nori: (<g><rect x={8} y={8} width={32} height={32} rx={3} fill="#2d4a3a" {...st} /><path d="M14 14h20" stroke="#4a6e58" strokeWidth={2} /></g>),
  nokogiri: (<g><path d="M6 20h30v10H10z" fill={GRY} {...st} /><path d="M10 30l2 3 2-3 2 3 2-3 2 3 2-3 2 3 2-3 2 3 2-3 2 3" {...ln} /><rect x={36} y={18} width={8} height={14} rx={3} fill={BRN} {...st} /></g>),
  hato: (<g><ellipse cx={22} cy={28} rx={14} ry={10} fill={GRY} {...st} /><circle cx={32} cy={17} r={7} fill={GRY} {...st} /><path d="M39 17l5 2-5 1z" fill={INK} /><path d="M28 24c2 2 4 2 6 0" stroke={PUR} strokeWidth={2.5} fill="none" />{E(33, 16)}</g>),
  hashi: (<g><path d="M14 6l8 36M22 6l4 36" stroke={BRN} strokeWidth={4} strokeLinecap="round" /><path d="M12 10h10" stroke={RED} strokeWidth={3} /></g>),
  hikouki: (<g><path d="M4 24l36-4c4 0 4 8 0 8z" fill={WHT} {...st} /><path d="M18 22l6-14h4l-2 14M18 26l6 14h4l-2-14M6 24l-2-6h4l4 5" fill={SKY} {...st} /></g>),
  hiyoko: (<g><circle cx={24} cy={26} r={15} fill={YEL} {...st} /><path d="M24 26l6 2-6 2z" fill={ORG} {...st} />{E(20, 22)}{E(30, 22)}<path d="M22 11c0-4 4-4 4 0" {...ln} /></g>),
  himawari: (<g>{Array.from({ length: 10 }, (_, i) => <ellipse key={i} cx={24} cy={8} rx={4} ry={7} fill={YEL} {...st} transform={`rotate(${i * 36} 24 20)`} />)}<circle cx={24} cy={20} r={8} fill={BRN} {...st} /><path d="M24 28v16" stroke={GRN} strokeWidth={4} strokeLinecap="round" /></g>),
  hitsuji: (<g><path d="M10 30c-6 0-6-10 0-10 0-6 8-8 10-4 2-4 10-4 12 0 4-2 10 2 8 6 6 2 4 10-2 10-2 4-10 4-12 2-4 2-12 2-16-4z" fill={WHT} {...st} /><ellipse cx={24} cy={27} rx={6} ry={7} fill={INK} /><circle cx={22} cy={26} r={1.2} fill={WHT} /><circle cx={26} cy={26} r={1.2} fill={WHT} /></g>),
  fune: (<g><path d="M4 30h40l-6 10H10z" fill={RED} {...st} /><path d="M22 30V6l14 20z" fill={WHT} {...st} /><path d="M2 42c6-3 10 3 16 0s10 3 16 0 10 3 14 0" stroke={BLU} strokeWidth={2.5} fill="none" strokeLinecap="round" /></g>),
  fuusen: (<g><ellipse cx={24} cy={18} rx={13} ry={15} fill={RED} {...st} /><path d="M24 33c-2 4 4 6 0 12" {...ln} /><path d="M17 12c1-3 3-5 6-5" stroke={WHT} strokeWidth={2.5} fill="none" strokeLinecap="round" /></g>),
  fukurou: (<g><ellipse cx={24} cy={26} rx={15} ry={17} fill={BRN} {...st} /><circle cx={18} cy={20} r={6} fill={WHT} {...st} /><circle cx={30} cy={20} r={6} fill={WHT} {...st} />{E(18, 20)}{E(30, 20)}<path d="M22 26l2 4 2-4z" fill={YEL} {...st} /><path d="M10 12l6 4M38 12l-6 4" {...ln} /></g>),
  fue: (<g><rect x={20} y={4} width={8} height={40} rx={4} fill={TAN} {...st} />{[14, 21, 28, 35].map((y) => <circle key={y} cx={24} cy={y} r={1.8} fill={INK} />)}</g>),
  hebi: (<g><path d="M8 38c6 4 14 0 14-6s-12-4-12-12 10-10 18-8 12 8 8 10" stroke={GRN} strokeWidth={7} fill="none" strokeLinecap="round" /><path d="M8 38c6 4 14 0 14-6s-12-4-12-12 10-10 18-8 12 8 8 10" {...ln} strokeWidth={1.5} /><circle cx={36} cy={13} r={1.6} fill={INK} /></g>),
  hechima: (<g><path d="M14 8c10 4 22 16 22 28 0 6-6 6-10 2C18 30 14 18 14 8z" fill={GRN} {...st} /><path d="M14 8l-4-4" {...ln} /></g>),
  hotaru: (<g><ellipse cx={24} cy={22} rx={6} ry={10} fill={INK} /><circle cx={24} cy={10} r={4} fill={RED} {...st} /><circle cx={24} cy={34} r={7} fill={YEL} opacity={0.6} /><circle cx={24} cy={34} r={4} fill={YEL} {...st} /></g>),
  houki: (<g><path d="M30 4L20 28" stroke={BRN} strokeWidth={4} strokeLinecap="round" /><path d="M14 26l12 4-4 14-14-4z" fill={YEL} {...st} /></g>),
  mado: (<g><rect x={8} y={6} width={32} height={36} rx={2} fill={SKY} {...st} /><path d="M24 6v36M8 24h32" {...ln} /></g>),
  mame: (<g>{[[14, 22], [26, 18], [22, 32], [34, 30]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={6} ry={5} fill={TAN} {...st} />)}</g>),
  makura: (<g><path d="M6 18c4-4 32-4 36 0 2 6 2 10 0 14-4 4-32 4-36 0-2-4-2-8 0-14z" fill={WHT} {...st} /><path d="M10 22c8 2 20 2 28 0" stroke={SKY} strokeWidth={2.5} fill="none" /></g>),
  matsu: (<g><path d="M24 4l-14 14h8L8 30h12L6 40h36L28 30h12L30 18h8z" fill={GRN} {...st} /><path d="M24 40v6" stroke={BRN} strokeWidth={4} /></g>),
  mimi: (<g><path d="M30 8c-10-2-18 6-18 16 0 6 4 8 4 12s4 8 10 6c4-2 2-6 6-10s6-8 4-16c-1-4-3-7-6-8z" fill={TAN} {...st} /><path d="M26 18c-4 0-6 4-4 8" {...ln} /></g>),
  minomushi: (<g><path d="M24 4v6" {...ln} /><path d="M24 10c8 0 10 10 8 20-2 8-6 12-8 12s-6-4-8-12c-2-10 0-20 8-20z" fill={BRN} {...st} /><path d="M18 18l12 2M16 26l14 2M18 34l10 1" stroke={TAN} strokeWidth={2} /></g>),
  mushimegane: (<g><circle cx={20} cy={20} r={12} fill={SKY} {...st} /><path d="M29 29l12 12" stroke={BRN} strokeWidth={5} strokeLinecap="round" /><path d="M14 16c2-3 4-4 6-4" stroke={WHT} strokeWidth={2.5} fill="none" strokeLinecap="round" /></g>),
  mugi: (<g><path d="M24 44V12" stroke={BRN} strokeWidth={2.5} />{[14, 20, 26].map((y) => <g key={y}><ellipse cx={20} cy={y} rx={3} ry={5} fill={YEL} {...st} transform={`rotate(-30 20 ${y})`} /><ellipse cx={28} cy={y} rx={3} ry={5} fill={YEL} {...st} transform={`rotate(30 28 ${y})`} /></g>)}</g>),
  megane: (<g><circle cx={14} cy={24} r={9} fill={SKY} {...st} /><circle cx={34} cy={24} r={9} fill={SKY} {...st} /><path d="M23 24h2M5 22L2 18M43 22l3-4" {...ln} /></g>),
  medaka: (<g><path d="M6 24c8-8 24-8 32 0-8 6-24 6-32 0z" fill="#e8d98a" {...st} /><path d="M38 24l6-5v10z" fill="#e8d98a" {...st} /><circle cx={13} cy={22} r={2.5} fill={INK} /></g>),
  meron: (<g><circle cx={24} cy={26} r={16} fill={LGR} {...st} /><path d="M12 18l24 18M10 28l20 12M18 12l20 16M36 16L14 36M40 26L24 40" stroke={WHT} strokeWidth={1.5} /><path d="M24 10V4" {...ln} /></g>),
  momo: (<g><path d="M24 42c-10 0-16-8-16-16 0-10 10-16 16-12 6-4 16 2 16 12 0 8-6 16-16 16z" fill={PNK} {...st} /><path d="M24 14c-2 8-2 18 0 28" {...ln} /><path d="M24 14c4-6 10-6 12-4-4 4-8 5-12 4z" fill={GRN} {...st} /></g>),
  mochi: (<g><ellipse cx={24} cy={32} rx={16} ry={9} fill={WHT} {...st} /><ellipse cx={24} cy={22} rx={12} ry={8} fill={WHT} {...st} /><circle cx={24} cy={12} r={4} fill={ORG} {...st} /></g>),
  mogura: (<g><path d="M2 38h44" {...ln} /><path d="M10 38c0-12 6-20 14-20s14 8 14 20z" fill={BRN} {...st} /><ellipse cx={24} cy={30} rx={4} ry={3} fill={PNK} {...st} /><path d="M18 26h2M28 26h2" {...ln} /></g>),
  momiji: (<g><path d="M24 4l3 10 9-6-3 11 11 1-10 6 6 8-10-3-2 10-4-9-4 9-2-10-10 3 6-8-10-6 11-1-3-11 9 6z" fill={RED} {...st} /><path d="M24 30v14" stroke={BRN} strokeWidth={2.5} strokeLinecap="round" /></g>),
  yama: (<g><path d="M2 40L18 12l8 12 6-8 14 24z" fill={GRN} {...st} /><path d="M14 19l4-7 4 6z" fill={WHT} /></g>),
  yagi: (<g><ellipse cx={24} cy={24} rx={11} ry={14} fill={WHT} {...st} /><path d="M16 12c-4-4-8-4-10 0M32 12c4-4 8-4 10 0" {...ln} /><path d="M22 38l2 6 2-6" fill={WHT} {...st} />{E(20, 22)}{E(28, 22)}</g>),
  yakan: (<g><path d="M10 40c0-14 6-22 14-22s14 8 14 22z" fill={GRY} {...st} /><path d="M38 30l8-6" {...ln} /><path d="M16 18c0-10 16-10 16 0" {...ln} /></g>),
  yasai: (<g><path d="M10 40c-4-8 0-20 8-22 8-2 14 6 12 16-2 8-14 12-20 6z" fill={GRN} {...st} /><path d="M28 30l12 12" stroke={ORG} strokeWidth={6} strokeLinecap="round" /><path d="M30 14c4-4 10-4 12 0" fill={RED} {...st} /></g>),
  yubiwa: (<g><circle cx={24} cy={28} r={12} fill="none" stroke={YEL} strokeWidth={5} /><circle cx={24} cy={28} r={12} {...ln} strokeWidth={1.5} /><path d="M18 14l6-8 6 8-6 4z" fill={SKY} {...st} /></g>),
  yuubin: (<g><rect x={12} y={6} width={24} height={36} rx={6} fill={RED} {...st} /><path d="M16 14h16" stroke={INK} strokeWidth={3} /><path d="M20 24h8M24 24v8M20 28h8" stroke={WHT} strokeWidth={2.5} /></g>),
  yoru: (<g><rect x={4} y={6} width={40} height={36} rx={8} fill="#2b3070" {...st} /><path d="M30 12c-6 2-8 10-4 14 3 3 8 2 10 0-6 1-10-8-6-14z" fill={YEL} />{[[12, 14], [16, 30], [34, 34]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={1.6} fill={WHT} />)}</g>),
  yotto: (<g><path d="M24 4v30" {...ln} /><path d="M24 6l14 24H24z" fill={WHT} {...st} /><path d="M22 10L10 30h12z" fill={SKY} {...st} /><path d="M6 34h36l-6 8H12z" fill={BLU} {...st} /></g>),
  youkan: (<g><path d="M6 20l10-8h26v16l-10 8H6z" fill="#7a2b3a" {...st} /><path d="M6 20h26l10-8M32 20v16" {...ln} /></g>),
  rappa: (<g><path d="M6 20h18l14-10v28L24 28H6z" fill={YEL} {...st} /><path d="M10 28v6h6v-6" {...ln} /></g>),
  raion: (<g>{Array.from({ length: 12 }, (_, i) => <circle key={i} cx={24 + 15 * Math.cos((i * Math.PI) / 6)} cy={24 + 15 * Math.sin((i * Math.PI) / 6)} r={6} fill={ORG} {...st} />)}<circle cx={24} cy={24} r={13} fill={YEL} {...st} />{E(19, 22)}{E(29, 22)}<path d="M22 28l2 2 2-2" {...ln} /></g>),
  rakuda: (<g><path d="M6 32c0-8 6-10 8-16 4 10 8 10 10 0 2 6 6 10 6 16" fill={TAN} {...st} /><path d="M30 32c4-6 6-14 10-14l4 2-4 4c0 4-2 6-4 8" fill={TAN} {...st} /><path d="M10 32v10M16 32v10M24 32v10M30 32v10" {...ln} /></g>),
  risu: (<g><path d="M34 40c10-4 12-18 4-26-6-6-14 0-10 8 4 6 10 6 6 18z" fill={BRN} {...st} /><circle cx={20} cy={18} r={8} fill={TAN} {...st} /><ellipse cx={20} cy={32} rx={8} ry={9} fill={TAN} {...st} /><path d="M16 10l1-5 3 4" fill={TAN} {...st} />{E(18, 17)}</g>),
  ryukku: (<g><rect x={10} y={10} width={28} height={32} rx={8} fill={GRN} {...st} /><rect x={14} y={26} width={20} height={10} rx={3} fill={LGR} {...st} /><path d="M18 10c0-6 12-6 12 0" {...ln} /></g>),
  remon: (<g><ellipse cx={24} cy={24} rx={17} ry={12} fill={YEL} {...st} /><path d="M5 24h2M41 24h2" {...ln} /></g>),
  reizouko: (<g><rect x={10} y={4} width={28} height={40} rx={4} fill={WHT} {...st} /><path d="M10 18h28M14 10v4M14 24v8" {...ln} /></g>),
  renkon: (<g><circle cx={24} cy={24} r={17} fill="#f3e3c3" {...st} />{[[24, 14], [15, 21], [33, 21], [18, 31], [30, 31], [24, 24]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3.2} fill={WHT} {...st} strokeWidth={2} />)}</g>),
  rousoku: (<g><rect x={16} y={18} width={16} height={24} rx={2} fill={WHT} {...st} /><path d="M24 18v-3" {...ln} /><path d="M24 4c4 4 4 9 0 10-4-1-4-6 0-10z" fill={ORG} {...st} /></g>),
  roketto: (<g><path d="M24 4c8 6 10 18 8 28H16c-2-10 0-22 8-28z" fill={WHT} {...st} /><circle cx={24} cy={18} r={4} fill={SKY} {...st} /><path d="M16 26l-6 8h6M32 26l6 8h-6" fill={RED} {...st} /><path d="M20 34l4 10 4-10" fill={ORG} {...st} /></g>),
  roba: (<g><path d="M12 40V24c0-6 4-10 10-10h4l10 6-2 4h-6v16" fill={GRY} {...st} /><path d="M24 14l-2-10 5 8M28 14l2-10-1 9" fill={GRY} {...st} />{E(30, 18)}</g>),
  wani: (<g><path d="M4 26c6-6 26-6 34-2l6 2-6 4c-8 4-28 4-34-4z" fill={GRN} {...st} /><path d="M24 22l2-4 2 4 2-4 2 4" {...ln} /><path d="M10 30l-2 6M20 32l-2 6" {...ln} />{E(30, 22)}</g>),
  wataame: (<g><circle cx={24} cy={18} r={13} fill={PNK} {...st} /><circle cx={16} cy={14} r={6} fill={PNK} /><path d="M24 30v14" stroke={BRN} strokeWidth={3} strokeLinecap="round" /></g>),
  wanage: (<g><path d="M24 14v28M16 42h16" stroke={BRN} strokeWidth={4} strokeLinecap="round" /><ellipse cx={24} cy={34} rx={12} ry={4} fill="none" stroke={RED} strokeWidth={4} /><ellipse cx={24} cy={10} rx={10} ry={3.5} fill="none" stroke={BLU} strokeWidth={4} /></g>),
  gachou: (<g><ellipse cx={20} cy={32} rx={14} ry={9} fill={WHT} {...st} /><path d="M28 26c4-6 0-16 6-18 4 0 6 4 4 6" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" /><path d="M28 26c4-6 0-16 6-18 4 0 6 4 4 6" fill="none" stroke={WHT} strokeWidth={3.5} strokeLinecap="round" /><path d="M38 12l6 2-6 2z" fill={ORG} {...st} /></g>),
  gyuunyuu: (<g><path d="M14 14l4-8h12l4 8v28H14z" fill={WHT} {...st} /><path d="M14 22h20" {...ln} /><path d="M18 28c2-2 6-2 6 2s4 4 6 2" stroke={BLU} strokeWidth={2.5} fill="none" /></g>),
  gunte: (<g><path d="M12 42V22c0-4 2-6 4-6V8h4v10h2V6h4v12h2V8h4v14l4-4 3 2-7 10v12z" fill={WHT} {...st} /><path d="M12 36h22" stroke={RED} strokeWidth={3} /></g>),
  geta: (<g><rect x={8} y={14} width={32} height={18} rx={4} fill={TAN} {...st} /><path d="M14 32v8M34 32v8" stroke={INK} strokeWidth={4} /><path d="M18 14l6 8 6-8" stroke={RED} strokeWidth={3} fill="none" /></g>),
  gorira: (<g><circle cx={24} cy={24} r={16} fill={INK} /><path d="M14 26c0-8 4-10 10-8 6-2 10 0 10 8 0 8-4 12-10 12s-10-4-10-12z" fill={GRY} {...st} /><circle cx={20} cy={24} r={1.8} fill={INK} /><circle cx={28} cy={24} r={1.8} fill={INK} /><path d="M20 32h8" {...ln} /></g>),
  gohan: (<g><path d="M6 24h36c0 10-8 18-18 18S6 34 6 24z" fill={RED} {...st} /><path d="M8 24c2-10 30-10 32 0z" fill={WHT} {...st} /></g>),
  zarigani: (<g><path d="M20 14c6 0 10 6 10 14s-4 14-6 14-6-6-6-14 0-14 2-14z" fill={RED} {...st} /><path d="M20 14c-6-8-14-6-14 0 4 2 8 0 10-2M28 14c6-8 14-6 14 0-4 2-8 0-10-2" fill={RED} {...st} /><path d="M18 22l-6 2M18 28l-6 2M30 22l6 2M30 28l6 2" {...ln} /></g>),
  jitensha: (<g><circle cx={12} cy={32} r={8} fill="none" {...st} /><circle cx={36} cy={32} r={8} fill="none" {...st} /><path d="M12 32l8-14h12l4 14M20 18l4 14h-12M18 14h6M32 18l-2-6h5" stroke={RED} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>),
  zenmai: (<g><path d="M24 44V26c0-10 14-10 14-2s-8 8-8 2" stroke={GRN} strokeWidth={4} fill="none" strokeLinecap="round" /><path d="M24 26c0-8-12-10-12-2s6 6 6 2" stroke={GRN} strokeWidth={4} fill="none" strokeLinecap="round" /></g>),
  zou: (<g><circle cx={22} cy={22} r={14} fill={GRY} {...st} /><path d="M8 16c-6 4-6 14 2 16" fill={GRY} {...st} /><path d="M28 26c4 4 4 10 8 14l4-2c-4-4-4-10-6-14" fill={GRY} {...st} />{E(26, 18)}</g>),
  dango: (<g><path d="M24 4v40" stroke={BRN} strokeWidth={3} strokeLinecap="round" /><circle cx={24} cy={11} r={7} fill={PNK} {...st} /><circle cx={24} cy={24} r={7} fill={WHT} {...st} /><circle cx={24} cy={37} r={7} fill={LGR} {...st} /></g>),
  densha: (<g><rect x={6} y={10} width={36} height={26} rx={6} fill={GRN} {...st} /><rect x={10} y={14} width={12} height={10} rx={2} fill={SKY} {...st} /><rect x={26} y={14} width={12} height={10} rx={2} fill={SKY} {...st} /><circle cx={14} cy={38} r={3} fill={INK} /><circle cx={34} cy={38} r={3} fill={INK} /><path d="M2 42h44" {...ln} /></g>),
  donguri: (<g><path d="M14 20h20c0 12-4 20-10 22-6-2-10-10-10-22z" fill={BRN} {...st} /><path d="M12 20c0-8 24-8 24 0z" fill={TAN} {...st} /><path d="M24 12V6" {...ln} /></g>),
  batta: (<g><ellipse cx={22} cy={28} rx={14} ry={6} fill={GRN} {...st} /><circle cx={36} cy={24} r={5} fill={GRN} {...st} /><path d="M18 26l10-12 6 18M36 20l6-10" {...ln} />{E(37, 23, 1.5)}</g>),
  bin: (<g><path d="M20 4h8v10c6 2 8 6 8 12v16H12V26c0-6 2-10 8-12z" fill={SKY} {...st} /><rect x={18} y={2} width={12} height={4} fill={GRN} {...st} /></g>),
  budou: (<g>{[[18, 14], [30, 14], [24, 20], [14, 22], [34, 22], [19, 28], [29, 28], [24, 35]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5.5} fill={PUR} {...st} />)}<path d="M24 9V4" {...ln} /></g>),
  boushi: (<g><path d="M10 30c0-14 6-20 14-20s14 6 14 20z" fill={YEL} {...st} /><path d="M2 32c8-4 36-4 44 0-8 4-36 4-44 0z" fill={YEL} {...st} /><path d="M10 26h28" stroke={RED} strokeWidth={3} /></g>),
  piano: (<g><rect x={4} y={14} width={40} height={22} rx={3} fill={INK} /><rect x={8} y={26} width={32} height={8} fill={WHT} />{[12, 16, 24, 28, 32].map((x) => <rect key={x} x={x} y={26} width={2.5} height={5} fill={INK} />)}<path d="M8 36v8M40 36v8" {...ln} /></g>),
  purin: (<g><path d="M12 40l4-26h16l4 26z" fill={YEL} {...st} /><path d="M16 14c0-4 16-4 16 0l-1 6H17z" fill={BRN} {...st} /><path d="M6 40h36" {...ln} /></g>),
  pengin: (<g><ellipse cx={24} cy={26} rx={13} ry={17} fill={INK} /><ellipse cx={24} cy={30} rx={8} ry={12} fill={WHT} /><path d="M22 20l2 3 2-3z" fill={ORG} />{[19, 29].map((x) => <circle key={x} cx={x} cy={16} r={2} fill={WHT} />)}<path d="M18 43h4M26 43h4" stroke={ORG} strokeWidth={3} strokeLinecap="round" /></g>),
  posuto: (<g><rect x={14} y={6} width={20} height={30} rx={6} fill={RED} {...st} /><path d="M18 14h12" stroke={INK} strokeWidth={3} /><path d="M24 36v8M16 44h16" {...ln} /></g>),
} as const;

export type ArtName = keyof typeof art;

/** ことばの え。Illust に あれば そちらを使う */
export function WordArt({ name, size = 56 }: { name: ArtName | IllustName; size?: number }) {
  if (name in art) {
    return (
      <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden style={{ display: "block", flex: "none" }}>
        {art[name as ArtName]}
      </svg>
    );
  }
  return <Illust name={name as IllustName} size={size} />;
}
