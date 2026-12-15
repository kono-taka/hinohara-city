import type { ComponentProps } from "react";
import { Pict, Tag, Arrow, INK, SOFT, RED, BLUE, GREEN, YELLOW, SKY, GROUND } from "./kit";

/* 6年 理科の 名前を指した絵。id は「単元-何の絵か」。書き方は e3.tsx と kit.tsx を見る */

/** 字は 17(390px の 画面で 読める 大きさ) */
const T = (p: ComponentProps<typeof Tag>) => <Tag size={17} {...p} />;
const BROWN = "#8a5a2b";
const GRAY = "#b9bcc9";
const NIGHT = "#3b3f66";
const MOON = "#ffe9a0";
const SUN = "#f5a623";
/** 同じ数の くりかえしで 同じ 形に なる 乱数(0〜1) */
const rnd = (n: number) => Math.abs((Math.sin(n * 12.9898) * 43758.5453) % 1);

/* ================= 月と太陽 ================= */

/** 地球から見た月。phase 0〜7(0=新月, 2=右が光る半月, 4=満月, 6=左が光る半月) */
function moonShape(cx: number, cy: number, r: number, phase: number) {
  const c = Math.round(Math.cos((phase * Math.PI) / 4) * 1000) / 1000;
  const rx = Math.abs(c) * r;
  if (phase === 0) return null;
  if (phase === 4) return <circle cx={cx} cy={cy} r={r} fill={MOON} />;
  const right = phase < 4;
  const d = right
    ? `M${cx} ${cy - r}A${r} ${r} 0 0 1 ${cx} ${cy + r}A${rx} ${r} 0 0 ${c > 0 ? 0 : 1} ${cx} ${cy - r}Z`
    : `M${cx} ${cy - r}A${r} ${r} 0 0 0 ${cx} ${cy + r}A${rx} ${r} 0 0 ${c > 0 ? 1 : 0} ${cx} ${cy - r}Z`;
  return <path d={d} fill={MOON} />;
}

const VIEW_NAME = ["しんげつ", "みかづき", "はんげつ", "ふくらんだ月", "まんげつ", "ふくらんだ月", "はんげつ", "ほそい月"];

function TsukiIchi({ caption }: { caption?: string }) {
  const cx = 208, cy = 196, r1 = 68, r2 = 122;
  const pos = (i: number, r: number): [number, number] => {
    const a = ((180 - 45 * i) * Math.PI) / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  };
  // 名前の位置(絵の外がわ)
  const labelAt = (i: number): [number, number] => {
    const [x, y] = pos(i, r2);
    return i === 0 || i === 4 || i === 2 || i === 1 || i === 3 ? [x, y + 36] : [x, y - 25];
  };
  return (
    <Pict w={372} h={384} label="太陽の光が左から当たる。地球のまわりを月が回り、月の光る側は、いつも太陽の方を向く。地球から見える月の形が、月の位置ごとに変わる。" caption={caption}>
      {/* 太陽の光 */}
      <circle cx={24} cy={196} r={19} fill={SUN} stroke={INK} strokeWidth={2} />
      <Arrow from={[46, 138]} to={[82, 138]} color={SUN} width={4} />
      <Arrow from={[46, 262]} to={[82, 262]} color={SUN} width={4} />
      <T x={2} y={168}>たいよう</T>
      <T x={44} y={124}>ひかり</T>
      {/* 月の通り道 */}
      <circle cx={cx} cy={cy} r={r1} fill="none" stroke={SOFT} strokeWidth={1.5} strokeDasharray="4 4" />
      <Arrow from={[156, 206]} to={[166, 230]} color={BLUE} width={3} />
      {/* 地球 */}
      <circle cx={cx} cy={cy} r={21} fill="#5aa9ff" stroke={INK} strokeWidth={2} />
      <path d="M198 190Q206 184 213 192Q209 202 201 202Z" fill={GREEN} />
      <T x={cx} y={238} anchor="middle">ちきゅう</T>
      {/* 月と、地球から見える形 */}
      {Array.from({ length: 8 }, (_, i) => {
        const [mx, my] = pos(i, r1);
        const [vx, vy] = pos(i, r2);
        const [sx, sy] = pos(i, r1 + 12);
        const [ex, ey] = pos(i, r2 - 20);
        const [lx, ly] = labelAt(i);
        return (
          <g key={i}>
            <line x1={sx} y1={sy} x2={ex} y2={ey} stroke={SOFT} strokeWidth={1.2} strokeDasharray="3 3" />
            <circle cx={mx} cy={my} r={10} fill={NIGHT} stroke={INK} strokeWidth={1.5} />
            <path d={`M${mx} ${my - 10}A10 10 0 0 0 ${mx} ${my + 10}Z`} fill={MOON} />
            <circle cx={vx} cy={vy} r={18} fill={NIGHT} stroke={INK} strokeWidth={1.5} />
            {moonShape(vx, vy, 18, i)}
            <circle cx={vx} cy={vy} r={18} fill="none" stroke={INK} strokeWidth={1.5} />
            <T x={lx} y={ly} anchor="middle">{VIEW_NAME[i]}</T>
          </g>
        );
      })}
    </Pict>
  );
}


function TsukiJunban({ caption }: { caption?: string }) {
  const order = [0, 1, 2, 3, 4, 5, 6, 7];
  const name: Record<number, string> = { 0: "しんげつ", 2: "はんげつ", 4: "まんげつ", 6: "はんげつ" };
  return (
    <Pict w={360} h={120} label="新月、三日月、半月、ふくらんだ月、満月、ふくらんだ月、半月、細い月と、左から順に形が変わり、また新月にもどる。" caption={caption}>
      {order.map((i) => {
        const x = 38 + i * 40;
        return (
          <g key={i}>
            <circle cx={x} cy={44} r={17} fill={NIGHT} stroke={INK} strokeWidth={1.5} />
            {moonShape(x, 44, 17, i)}
            <circle cx={x} cy={44} r={17} fill="none" stroke={INK} strokeWidth={1.5} />
            {name[i] && <T x={x} y={92} anchor="middle">{name[i]}</T>}
          </g>
        );
      })}
      <T x={4} y={116}>ひだり → みぎ。また しんげつへ</T>
    </Pict>
  );
}

function TsukiYuugata({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={240} label="夕方、西の空の低い所に太陽がしずみかけている。そのそばに、太陽の側が光る、細い三日月が見える。" caption={caption}>
      <rect x={0} y={0} width={340} height={176} fill="#ffd9b0" />
      <rect x={0} y={0} width={340} height={110} fill="#bcd7f5" />
      <circle cx={262} cy={176} r={34} fill={SUN} />
      <rect x={0} y={176} width={340} height={64} fill="#4a4f6a" />
      <circle cx={196} cy={92} r={20} fill={NIGHT} opacity={0.15} />
      {moonShape(196, 92, 20, 1)}
      <T x={8} y={34} to={[178, 84]}>ほそい 三日月</T>
      <T x={166} y={150} to={[250, 160]}>たいよう</T>
      <T x={252} y={214} anchor="middle" >にしの 方角</T>
    </Pict>
  );
}

/* ================= てこ ================= */

function TekoMittsu({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={240} label="石の下にぼうを入れ、ぼうの下に台を置いて、ぼうのはしを手でおす。台が支点、手でおす所が力点、石にぼうがふれる所が作用点。" caption={caption}>
      <rect x={0} y={196} width={340} height={44} fill={GROUND} />
      {/* 石 */}
      <path d="M42 160Q40 120 70 112Q100 108 108 140Q112 160 100 162Z" fill={GRAY} stroke={INK} strokeWidth={2} />
      {/* ぼう */}
      <line x1={46} y1={167} x2={320} y2={167} stroke={BROWN} strokeWidth={11} strokeLinecap="round" />
      {/* 台(支点) */}
      <path d="M106 196L126 174L146 196Z" fill="#7d8aa8" stroke={INK} strokeWidth={2} />
      {/* 手の力 */}
      <Arrow from={[300, 100]} to={[300, 156]} color={RED} width={5} />
      <T x={4} y={78} to={[88, 164]}>さようてん</T>
      <T x={96} y={226} to={[126, 190]}>してん</T>
      <T x={196} y={86} to={[298, 130]}>りきてん</T>
    </Pict>
  );
}

function TekoUgoki({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={240} label="ぼうの支点に近い方は少しだけ動き、支点から遠い方は大きく動く。" caption={caption}>
      <rect x={0} y={206} width={340} height={34} fill={GROUND} />
      <path d="M100 206L120 182L140 206Z" fill="#7d8aa8" stroke={INK} strokeWidth={2} />
      {/* もとの ぼう(点線) */}
      <line x1={50} y1={176} x2={320} y2={176} stroke={SOFT} strokeWidth={3} strokeDasharray="6 5" />
      {/* かたむいた ぼう: 支点(120,176) を中心に 右がわが 下がる */}
      <line x1={64} y1={160} x2={310} y2={228 - 2} stroke={BROWN} strokeWidth={11} strokeLinecap="round" />
      <Arrow from={[64, 176]} to={[64, 162]} color={BLUE} width={4} />
      <Arrow from={[310, 178]} to={[310, 220]} color={RED} width={4} />
      <T x={4} y={118} to={[64, 150]}>すこし うごく</T>
      <T x={190} y={120} to={[300, 214]}>大きく うごく</T>
      <T x={100} y={232} to={[120, 202]}>してん</T>
    </Pict>
  );
}

/** 実験用てこ: 左右のうでに 1〜6 の目もり。left/right は [目もり, 重さ] */
function Jikken({ left, right, caption, label }: { left: [number, number | string]; right: [number, number | string]; caption?: string; label: string }) {
  const cx = 170, step = 25, y = 90;
  const hang = (side: -1 | 1, pos: number, g: number | string) => {
    const x = cx + side * pos * step;
    return (
      <g key={side}>
        <line x1={x} y1={y + 5} x2={x} y2={y + 52} stroke={INK} strokeWidth={2} />
        <rect x={x - 19} y={y + 52} width={38} height={30} rx={5} fill={g === "?" ? "#fff" : "#9fb4ff"} stroke={INK} strokeWidth={2} />
        <text x={x} y={y + 73} textAnchor="middle" fontSize={15} fontWeight={900} fill={INK}>{typeof g === "number" ? `${g}g` : g}</text>
      </g>
    );
  };
  return (
    <Pict w={340} h={250} label={label} caption={caption}>
      <path d={`M${cx - 18} 190L${cx} ${y + 10}L${cx + 18} 190Z`} fill="#7d8aa8" stroke={INK} strokeWidth={2} />
      <rect x={cx - 6 * step - 14} y={y - 5} width={12 * step + 28} height={10} rx={4} fill="#e9d8b8" stroke={INK} strokeWidth={2} />
      {[1, 2, 3, 4, 5, 6].flatMap((n) => [-1, 1].map((s) => (
        <g key={`${n}${s}`}>
          <line x1={cx + s * n * step} y1={y - 5} x2={cx + s * n * step} y2={y - 14} stroke={INK} strokeWidth={2} />
          <text x={cx + s * n * step} y={y - 18} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>{n}</text>
        </g>
      )))}
      {hang(-1, left[0], left[1])}
      {hang(1, right[0], right[1])}
      <T x={cx} y={222} anchor="middle" to={[cx, 190]}>してん</T>
    </Pict>
  );
}

function TekoTsuriai({ caption }: { caption?: string }) {
  return <Jikken left={[2, 30]} right={[3, 20]} caption={caption} label="目もりの付いた実験用てこ。左の2に30g、右の3に20gをつるして、つり合っている。" />;
}

function TekoHasami({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={240} label="はさみは2本の刃が1か所で交わる。交わる所が支点、指で力を入れる持つ所が力点、紙などを切る刃の先の方が作用点。" caption={caption}>
      {/* 刃 */}
      <line x1={40} y1={78} x2={310} y2={168} stroke="#9aa3bd" strokeWidth={9} strokeLinecap="round" />
      <line x1={40} y1={168} x2={310} y2={78} stroke="#b7bfd6" strokeWidth={9} strokeLinecap="round" />
      {/* 持つ所 */}
      <ellipse cx={30} cy={74} rx={26} ry={16} fill="none" stroke={RED} strokeWidth={7} />
      <ellipse cx={30} cy={172} rx={26} ry={16} fill="none" stroke={RED} strokeWidth={7} />
      {/* 切るもの */}
      <line x1={262} y1={96} x2={262} y2={150} stroke="#c28a3e" strokeWidth={9} strokeLinecap="round" />
      <circle cx={175} cy={123} r={9} fill="#6b7390" stroke={INK} strokeWidth={2} />
      <T x={110} y={36} to={[173, 114]}>してん</T>
      <T x={4} y={226} to={[22, 184]}>りきてん</T>
      <T x={236} y={36} to={[262, 100]}>さようてん</T>
    </Pict>
  );
}

function TekoSeesaw({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={250} label="シーソー。重い人が支点に近く、軽い人が支点から遠くにすわると、つり合う。" caption={caption}>
      <rect x={0} y={214} width={340} height={36} fill={GROUND} />
      <path d="M150 214L170 176L190 214Z" fill="#7d8aa8" stroke={INK} strokeWidth={2} />
      <line x1={20} y1={176} x2={320} y2={176} stroke={BROWN} strokeWidth={11} strokeLinecap="round" />
      {/* 重い人(支点の近く) */}
      <g transform="translate(130 0)">
        <circle cx={0} cy={86} r={17} fill="#fde9dc" stroke={INK} strokeWidth={2} />
        <rect x={-24} y={104} width={48} height={64} rx={14} fill="#3a6bff" stroke={INK} strokeWidth={2} />
      </g>
      {/* 軽い人(はなれた所) */}
      <g transform="translate(284 0)">
        <circle cx={0} cy={118} r={13} fill="#fde9dc" stroke={INK} strokeWidth={2} />
        <rect x={-15} y={132} width={30} height={38} rx={10} fill="#e0414f" stroke={INK} strokeWidth={2} />
      </g>
      <T x={70} y={64} to={[120, 100]}>おもい 人</T>
      <T x={228} y={64} to={[282, 112]}>かるい 人</T>
      <T x={176} y={238} anchor="middle" to={[170, 208]}>してん</T>
    </Pict>
  );
}

/* ================= 電気 ================= */

function DenkiHatsuden({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={240} label="手回し発電機のハンドルを回すと、どう線でつないだ豆電球に明かりがつく。" caption={caption}>
      {/* 本体 */}
      <rect x={30} y={120} width={118} height={70} rx={12} fill="#f08a4b" stroke={INK} strokeWidth={2.5} />
      <rect x={52} y={132} width={74} height={22} rx={5} fill="#fff3e0" stroke={INK} strokeWidth={1.5} />
      {/* ハンドル */}
      <line x1={89} y1={120} x2={89} y2={86} stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <line x1={89} y1={86} x2={130} y2={66} stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <circle cx={134} cy={64} r={9} fill={RED} stroke={INK} strokeWidth={2} />
      <path d="M150 90Q168 76 160 56" fill="none" stroke={BLUE} strokeWidth={3} strokeLinecap="round" />
      <path d="M160 56l-9 4l11 5z" fill={BLUE} stroke={BLUE} strokeWidth={1.5} />
      {/* どう線 */}
      <path d="M148 150H210Q222 150 226 160" fill="none" stroke={INK} strokeWidth={3} />
      <path d="M148 172H250Q262 172 262 160" fill="none" stroke={INK} strokeWidth={3} />
      {/* 豆電球 */}
      <circle cx={244} cy={116} r={30} fill="#fff3a8" stroke={INK} strokeWidth={2.5} />
      <path d="M232 128Q238 106 244 116Q250 106 256 128" fill="none" stroke="#c27a00" strokeWidth={2.5} />
      <rect x={230} y={142} width={28} height={16} rx={3} fill="#9aa3bd" stroke={INK} strokeWidth={2} />
      <g stroke={SUN} strokeWidth={3} strokeLinecap="round"><path d="M244 72V82" /><path d="M284 84L277 91" /><path d="M204 84L211 91" /><path d="M292 116H282" /><path d="M196 116H206" /></g>
      <T x={168} y={34} to={[134, 60]}>ハンドル</T>
      <T x={22} y={218} to={[70, 188]}>てまわしはつでんき</T>
      <T x={238} y={206} to={[244, 160]} anchor="middle">まめでんきゅう</T>
    </Pict>
  );
}

function Conden({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <line x1={x + 14} y1={y + 44} x2={x + 14} y2={y + 66} stroke={INK} strokeWidth={3} />
      <line x1={x + 38} y1={y + 44} x2={x + 38} y2={y + 66} stroke={INK} strokeWidth={3} />
      <rect x={x} y={y} width={52} height={46} rx={8} fill="#3aa6a0" stroke={INK} strokeWidth={2.5} />
      <rect x={x + 2} y={y + 4} width={9} height={38} rx={3} fill="#e8f7f6" />
    </g>
  );
}

function DenkiConden({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={340} label="上: 手回し発電機でつくった電気をコンデンサーにためる。下: ためた電気でLEDの明かりをつける。" caption={caption}>
      <T x={8} y={24}>1 ためる</T>
      <rect x={14} y={64} width={86} height={50} rx={10} fill="#f08a4b" stroke={INK} strokeWidth={2.5} />
      <line x1={57} y1={64} x2={57} y2={50} stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <circle cx={57} cy={44} r={7} fill={RED} stroke={INK} strokeWidth={2} />
      <path d="M100 78H146V140H190V128" fill="none" stroke={INK} strokeWidth={3} />
      <path d="M100 100H130V152H214V128" fill="none" stroke={INK} strokeWidth={3} />
      <Conden x={176} y={62} />
      <T x={150} y={46} to={[200, 66]}>コンデンサー</T>
      <line x1={8} y1={178} x2={332} y2={178} stroke={SOFT} strokeWidth={1.5} strokeDasharray="5 5" />
      <T x={8} y={206}>2 つかう</T>
      <Conden x={50} y={232} />
      <path d="M64 298V318H226V292" fill="none" stroke={INK} strokeWidth={3} />
      <path d="M88 298V306H202V292" fill="none" stroke={INK} strokeWidth={3} />
      <path d="M190 292V262Q190 236 214 236Q238 236 238 262V292Z" fill="#ffdf7a" stroke={INK} strokeWidth={2.5} />
      <g stroke={SUN} strokeWidth={3} strokeLinecap="round"><path d="M214 214V224" /><path d="M250 226L243 233" /><path d="M178 226L185 233" /></g>
      <T x={262} y={268} to={[240, 266]}>LED</T>
    </Pict>
  );
}

function DenkiLed({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={230} label="豆電球は光るとあつくなり、電気の一部が熱になってにげる。LEDはあまりあつくならない。" caption={caption}>
      {/* 豆電球 */}
      <circle cx={92} cy={110} r={38} fill="#fff3a8" stroke={INK} strokeWidth={2.5} />
      <path d="M78 124Q86 96 92 110Q98 96 106 124" fill="none" stroke="#c27a00" strokeWidth={2.5} />
      <rect x={76} y={146} width={32} height={18} rx={3} fill="#9aa3bd" stroke={INK} strokeWidth={2} />
      <g fill="none" stroke={RED} strokeWidth={3} strokeLinecap="round">
        <path d="M140 80Q148 70 140 60Q132 50 140 40" /><path d="M156 86Q164 76 156 66Q148 56 156 46" />
      </g>
      <T x={14} y={34} to={[70, 86]}>まめでんきゅう</T>
      <T x={166} y={72} hi>あつい</T>
      <T x={18} y={196}>電気が 熱に にげる</T>
      {/* LED */}
      <path d="M232 144V114Q232 82 262 82Q292 82 292 114V144Z" fill="#ffdf7a" stroke={INK} strokeWidth={2.5} />
      <line x1={246} y1={144} x2={246} y2={170} stroke={INK} strokeWidth={3} />
      <line x1={278} y1={144} x2={278} y2={170} stroke={INK} strokeWidth={3} />
      <T x={248} y={36} to={[262, 76]}>LED</T>
      <T x={214} y={196}>あつくならない</T>
    </Pict>
  );
}

/* ================= 水よう液 ================= */

function Paper({ x, y, c }: { x: number; y: number; c: "b" | "r" }) {
  return <rect x={x} y={y} width={48} height={26} rx={3} fill={c === "b" ? BLUE : RED} stroke={INK} strokeWidth={2} />;
}

type LitRow = "san" | "alk" | "chu";
function Lit({ rows, caption, label }: { rows: LitRow[]; caption?: string; label: string }) {
  let y = 8;
  const out: React.ReactNode[] = [];
  rows.forEach((r) => {
    const tall = r === "chu" ? 80 : 46;
    const mid = y + (r === "chu" ? 44 : 28);
    const name = r === "san" ? "さんせいの 液" : r === "alk" ? "アルカリせいの 液" : "ちゅうせいの 液";
    const pairs: ["b" | "r", "b" | "r"][] = r === "san" ? [["b", "r"]] : r === "alk" ? [["r", "b"]] : [["b", "b"], ["r", "r"]];
    out.push(<T key={`${r}t`} x={8} y={mid} >{name}</T>);
    pairs.forEach(([from, to], i) => {
      const py = y + 4 + i * 40;
      out.push(<g key={`${r}${i}`}><Paper x={172} y={py} c={from} /><Arrow from={[226, py + 13]} to={[258, py + 13]} /><Paper x={266} y={py} c={to} /></g>);
    });
    y += tall;
    out.push(<line key={`${r}l`} x1={8} y1={y + 4} x2={332} y2={y + 4} stroke={SOFT} strokeWidth={1} strokeDasharray="4 4" />);
    y += 12;
  });
  if (rows.includes("chu")) out.push(<T key="d" x={172} y={y + 12}>どちらも かわらない</T>);
  return (
    <Pict w={340} h={y + (rows.includes("chu") ? 28 : 6)} label={label} caption={caption}>
      {out}
    </Pict>
  );
}

const LIT_SAN = "酸性の水よう液は、青いリトマス紙を赤くする。";
const LIT_ALK = "アルカリ性の水よう液は、赤いリトマス紙を青くする。";
const LIT_CHU = "中性の水よう液は、青いリトマス紙も赤いリトマス紙も変えない。";
function SuiyouekiSansei({ caption }: { caption?: string }) { return <Lit rows={["san"]} caption={caption} label={LIT_SAN} />; }
function SuiyouekiAlkali({ caption }: { caption?: string }) { return <Lit rows={["alk"]} caption={caption} label={LIT_ALK} />; }
function SuiyouekiChusei({ caption }: { caption?: string }) { return <Lit rows={["chu"]} caption={caption} label={LIT_CHU} />; }
function SuiyouekiLitmus({ caption }: { caption?: string }) { return <Lit rows={["san", "alk", "chu"]} caption={caption} label={`${LIT_SAN}${LIT_ALK}${LIT_CHU}`} />; }

function SuiyouekiTansan({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={266} label="炭酸水から出るあわを、ガラスの管で石灰水に通すと、石灰水が白くにごる。" caption={caption}>
      {/* 炭酸水のびん */}
      <path d="M44 100H112V196Q112 206 102 206H54Q44 206 44 196Z" fill="#dff1ff" stroke={INK} strokeWidth={2.5} />
      <rect x={62} y={84} width={32} height={18} rx={3} fill="#c28a3e" stroke={INK} strokeWidth={2} />
      {[[60, 170], [76, 150], [90, 176], [70, 130], [86, 120], [96, 150]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4} fill="#fff" stroke={BLUE} strokeWidth={1.5} />)}
      <path d="M78 84V56H222V150" fill="none" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {/* 試験管 */}
      <path d="M190 120H254V204Q254 226 222 226Q190 226 190 204Z" fill="#fff" stroke={INK} strokeWidth={2.5} />
      <path d="M192 168H252V204Q252 224 222 224Q192 224 192 204Z" fill="#e9ecf5" stroke="none" />
      <path d="M192 168H252" stroke={INK} strokeWidth={1.5} />
      {[[212, 160], [230, 150], [222, 178]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3.5} fill="#fff" stroke={BLUE} strokeWidth={1.5} />)}
      <T x={14} y={236} to={[70, 206]}>たんさんすい</T>
      <T x={226} y={96} to={[222, 190]}>せっかいすい</T>
      <T x={176} y={254} hi>しろく にごる</T>
    </Pict>
  );
}

function SuiyouekiKagu({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={240} label="試験管の口から出るにおいを、手で風を送って鼻によせてかぐ。鼻を近づけて直接すいこまない。" caption={caption}>
      {/* 試験管 */}
      <path d="M44 120H84V196Q84 214 64 214Q44 214 44 196Z" fill="#dff1ff" stroke={INK} strokeWidth={2.5} />
      <path d="M46 160H82V196Q82 212 64 212Q46 212 46 196Z" fill="#a9d8ff" />
      {/* におい */}
      <g fill="none" stroke={SOFT} strokeWidth={2.5} strokeLinecap="round">
        <path d="M54 108Q62 98 54 88Q46 78 54 68" /><path d="M74 108Q82 98 74 88Q66 78 74 68" />
      </g>
      {/* 手 */}
      <path d="M96 66Q116 52 150 60L158 80Q130 92 100 84Z" fill="#fde9dc" stroke={INK} strokeWidth={2} />
      <path d="M150 60L172 56M154 70L176 68M156 80L176 80" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <Arrow from={[186, 74]} to={[232, 100]} color={BLUE} width={4} />
      {/* 顔 */}
      <circle cx={282} cy={118} r={40} fill="#fde9dc" stroke={INK} strokeWidth={2.5} />
      <path d="M246 118L228 134L246 138" fill="#fde9dc" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
      <circle cx={262} cy={104} r={4} fill={INK} />
      <T x={96} y={30} to={[124, 62]}>てで あおぐ</T>
      <T x={30} y={234} to={[56, 82]}>におい</T>
      <T x={238} y={186} to={[236, 140]}>はな</T>
    </Pict>
  );
}

/* ================= ものの燃え方 ================= */

function Kenchi({ y0, v, name }: { y0: number; v: number; name: string }) {
  const X = (n: number) => 40 + (n - 10) * (252 / 15);
  return (
    <g>
      <T x={8} y={y0 + 18}>{name}</T>
      <path d={`M30 ${y0 + 62}L38 ${y0 + 52}V${y0 + 72}Z`} fill="#f3f8ff" stroke={INK} strokeWidth={2} />
      <path d={`M30 ${y0 + 52}H${X(25) + 20}L${X(25) + 30} ${y0 + 62}L${X(25) + 20} ${y0 + 72}H30L22 ${y0 + 62}Z`} fill="#f3f8ff" stroke={INK} strokeWidth={2.5} />
      <rect x={32} y={y0 + 55} width={X(v) - 32} height={14} fill="#e8a24a" />
      {[10, 15, 20, 25].map((n) => (
        <g key={n}>
          <line x1={X(n)} y1={y0 + 52} x2={X(n)} y2={y0 + 44} stroke={INK} strokeWidth={2} />
          <text x={X(n)} y={y0 + 40} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>{n}</text>
        </g>
      ))}
      <line x1={X(v)} y1={y0 + 46} x2={X(v)} y2={y0 + 78} stroke={RED} strokeWidth={3} />
      <T x={X(v)} y={y0 + 98} anchor="middle" hi>{`${v}%`}</T>
    </g>
  );
}

function NenshouKenchi({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={250} label="酸素用の気体検知管。ガラスの細い管で、色が変わった所の目もりを読む。燃やす前は約21%、燃やした後は約17%。" caption={caption}>
      <Kenchi y0={6} v={21} name="もやす まえ" />
      <Kenchi y0={126} v={17} name="もやした あと" />
      <T x={210} y={22} to={[260, 56]}>ガラスの くだ</T>
    </Pict>
  );
}

function Bin({ x, cloud, name, note }: { x: number; cloud: boolean; name: string; note: string }) {
  return (
    <g>
      <path d={`M${x - 36} 70H${x + 36}L${x + 36} 176Q${x + 36} 188 ${x + 24} 188H${x - 24}Q${x - 36} 188 ${x - 36} 176Z`} fill="#f3f8ff" stroke={INK} strokeWidth={2.5} />
      <path d={`M${x - 34} 112H${x + 34}V176Q${x + 34} 186 ${x + 24} 186H${x - 24}Q${x - 34} 186 ${x - 34} 176Z`} fill={cloud ? "#ece9e1" : "#dff1ff"} opacity={cloud ? 1 : 0.8} />
      {cloud && [[-20, 130], [10, 124], [-6, 150], [20, 158], [-22, 168], [4, 174], [22, 134]].map(([dx, dy], i) => <circle key={i} cx={x + dx} cy={dy} r={3} fill="#c9c6bd" />)}
      <line x1={x - 34} y1={112} x2={x + 34} y2={112} stroke={INK} strokeWidth={1.5} />
      <T x={x} y={214} anchor="middle">{name}</T>
      <T x={x} y={236} anchor="middle" hi={cloud}>{note}</T>
    </g>
  );
}

function NenshouSekkai({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={250} label="石灰水はとうめいなうすい薬の水。二酸化炭素にふれてふると、白くにごる。" caption={caption}>
      <Bin x={84} cloud={false} name="せっかいすい" note="とうめい" />
      <Arrow from={[132, 130]} to={[204, 130]} />
      <text x={168} y={116} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK} stroke="#fff" strokeWidth={4} paintOrder="stroke">いれて ふる</text>
      <Bin x={256} cloud name="にさんかたんそ" note="しろく にごる" />
    </Pict>
  );
}

/* ================= 土地のつくり ================= */

/** つぶ(れき・砂・どろ・火山灰)を、四角い わくの 中に ならべる */
function Tsubu({ kind, x, y, w, h, seed }: { kind: "reki" | "suna" | "doro" | "kazan"; x: number; y: number; w: number; h: number; seed: number }) {
  const bg = { reki: "#c9b79a", suna: "#e6cf9a", doro: "#8f6a4a", kazan: "#a5a8b0" }[kind];
  const items: React.ReactNode[] = [];
  if (kind === "reki") {
    for (let i = 0; i < 9; i++) {
      const cx = x + 14 + ((i % 5) * (w - 28)) / 4 + (rnd(seed + i) - 0.5) * 10;
      const cy = y + 14 + Math.floor(i / 5) * (h - 28) + (rnd(seed + i + 9) - 0.5) * 6;
      items.push(<ellipse key={i} cx={cx} cy={cy} rx={9 + rnd(seed + i + 3) * 5} ry={7 + rnd(seed + i + 5) * 4} fill={["#8c8f99", "#a77f5a", "#7b7f8c"][i % 3]} stroke={INK} strokeWidth={1} />);
    }
  } else if (kind === "suna") {
    for (let i = 0; i < 40; i++) items.push(<circle key={i} cx={x + 4 + rnd(seed + i) * (w - 8)} cy={y + 4 + rnd(seed + i + 50) * (h - 8)} r={2} fill={i % 2 ? "#b88a4a" : "#f6e7c0"} />);
  } else if (kind === "kazan") {
    for (let i = 0; i < 26; i++) {
      const cx = x + 6 + rnd(seed + i) * (w - 12);
      const cy = y + 6 + rnd(seed + i + 40) * (h - 12);
      items.push(<path key={i} d={`M${cx} ${cy - 3.5}L${cx + 3.5} ${cy + 2}L${cx - 3} ${cy + 3}Z`} fill={i % 2 ? "#5e6068" : "#dfe1e6"} />);
    }
  }
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={bg} />
      {items}
    </g>
  );
}

function TochiChisou({ caption }: { caption?: string }) {
  const bands: { kind: "kazan" | "doro" | "suna" | "reki"; name: string }[] = [
    { kind: "kazan", name: "かざんばい" },
    { kind: "doro", name: "どろ" },
    { kind: "suna", name: "すな" },
    { kind: "reki", name: "れき" },
  ];
  return (
    <Pict w={340} h={250} label="がけの断面。上から火山灰、どろ、砂、れきの層が重なって、しまもようになっている。" caption={caption}>
      <rect x={0} y={0} width={340} height={30} fill={SKY} />
      {bands.map((b, i) => (
        <g key={b.name}>
          <Tsubu kind={b.kind} x={20} y={30 + i * 52} w={190} h={52} seed={i * 17 + 3} />
          <T x={228} y={62 + i * 52} to={[200, 56 + i * 52]}>{b.name}</T>
        </g>
      ))}
      <rect x={20} y={30} width={190} height={208} fill="none" stroke={INK} strokeWidth={2.5} />
      <T x={20} y={20}>ちそう(しまもよう)</T>
    </Pict>
  );
}

function TochiDekikata({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={250} label="川が運んできた土砂は、海や湖の底にたまる。大きなれきは岸の近くにしずみ、砂、どろの順に遠くまで運ばれる。" caption={caption}>
      <rect x={0} y={20} width={340} height={20} fill={SKY} />
      {/* 川と海 */}
      <path d="M0 40H100Q150 40 190 70L340 70V190H60Q30 190 0 190Z" fill="#8cc4f0" />
      <path d="M0 150Q60 150 120 190L340 190V230H0Z" fill="#c9b79a" />
      {/* 海そこの つぶ */}
      <Tsubu kind="reki" x={90} y={160} w={70} h={30} seed={5} />
      <Tsubu kind="suna" x={160} y={180} w={80} h={20} seed={9} />
      <Tsubu kind="doro" x={240} y={188} w={100} h={14} seed={12} />
      <path d="M0 150Q60 150 120 190L340 190V232H0Z" fill="none" stroke={INK} strokeWidth={2} />
      <Arrow from={[20, 60]} to={[110, 62]} color={BLUE} width={4} />
      <T x={8} y={90}>かわ</T>
      <T x={232} y={110}>うみ</T>
      <T x={20} y={222} to={[112, 186]}>れき</T>
      <T x={168} y={226} to={[200, 198]}>すな</T>
      <T x={262} y={226} to={[290, 202]}>どろ</T>
    </Pict>
  );
}

function TochiKasanaru({ caption }: { caption?: string }) {
  const stack = (x: number, n: number, name: string) => (
    <g>
      <rect x={x} y={40} width={90} height={130} fill="#8cc4f0" />
      {Array.from({ length: n }, (_, i) => (
        <g key={i}>
          <rect x={x} y={170 - (i + 1) * 28} width={90} height={14} fill="#c9b79a" stroke={INK} strokeWidth={1} />
          <rect x={x} y={170 - (i + 1) * 28 + 14} width={90} height={14} fill="#8f6a4a" stroke={INK} strokeWidth={1} />
        </g>
      ))}
      <rect x={x} y={40} width={90} height={130} fill="none" stroke={INK} strokeWidth={2.5} />
      <T x={x + 45} y={198} anchor="middle">{name}</T>
    </g>
  );
  return (
    <Pict w={340} h={216} label="海の底に、つぶが何回もくり返しつもって、層が下から上へ重なっていく。" caption={caption}>
      {stack(10, 1, "1かいめ")}
      {stack(125, 2, "2かいめ")}
      {stack(240, 3, "3かいめ")}
      <Arrow from={[104, 100]} to={[122, 100]} color={SOFT} width={3} />
      <Arrow from={[219, 100]} to={[237, 100]} color={SOFT} width={3} />
    </Pict>
  );
}

function Grain({ cx, cy, round, s = 1 }: { cx: number; cy: number; round: boolean; s?: number }) {
  return round ? (
    <ellipse cx={cx} cy={cy} rx={20 * s} ry={16 * s} fill="#b6a58d" stroke={INK} strokeWidth={2} />
  ) : (
    <path d={`M${cx - 18 * s} ${cy + 6 * s}L${cx - 8 * s} ${cy - 16 * s}L${cx + 10 * s} ${cy - 12 * s}L${cx + 20 * s} ${cy + 4 * s}L${cx + 2 * s} ${cy + 16 * s}Z`} fill="#9a9ca6" stroke={INK} strokeWidth={2} />
  );
}

function TochiTsubu({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={230} label="ルーペで見たつぶ。水に運ばれたつぶは角がとれて丸く、火山灰のつぶは角ばっている。" caption={caption}>
      <rect x={10} y={40} width={150} height={130} rx={10} fill="#fff" stroke={INK} strokeWidth={2} />
      <rect x={180} y={40} width={150} height={130} rx={10} fill="#fff" stroke={INK} strokeWidth={2} />
      <Grain cx={50} cy={80} round /><Grain cx={110} cy={100} round s={1.1} /><Grain cx={62} cy={140} round s={0.9} /><Grain cx={124} cy={146} round s={0.8} />
      <Grain cx={220} cy={80} round={false} /><Grain cx={284} cy={98} round={false} s={1.1} /><Grain cx={232} cy={140} round={false} s={0.9} /><Grain cx={296} cy={148} round={false} s={0.8} />
      <T x={85} y={198} anchor="middle">まるい つぶ</T>
      <T x={255} y={198} anchor="middle">かくばった つぶ</T>
      <T x={85} y={28} anchor="middle" hi>みずの はたらき</T>
      <T x={255} y={28} anchor="middle" hi>かざんの はたらき</T>
    </Pict>
  );
}

function Kai({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-14 8Q-16 -12 0 -14Q16 -12 14 8Z" fill="#f4d9b8" stroke={INK} strokeWidth={1.8} />
      <path d="M0 -14V8M-7 -12L-9 8M7 -12L9 8" stroke={INK} strokeWidth={1.2} fill="none" />
    </g>
  );
}

function TochiKaseki({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={250} label="山のがけの層から貝の化石が見つかった。その層は、むかし海の底だったと分かる。" caption={caption}>
      <Tsubu kind="suna" x={14} y={50} w={150} h={44} seed={3} />
      <rect x={14} y={94} width={150} height={52} fill="#e6cf9a" />
      <Kai x={44} y={120} /><Kai x={90} y={112} s={1.1} /><Kai x={134} y={124} s={0.9} />
      <Tsubu kind="doro" x={14} y={146} w={150} h={44} seed={8} />
      <rect x={14} y={50} width={150} height={140} fill="none" stroke={INK} strokeWidth={2.5} />
      <T x={14} y={218} to={[90, 128]}>かいの かせき</T>
      <Arrow from={[176, 120]} to={[206, 120]} color={SOFT} width={4} />
      {/* むかしの海 */}
      <rect x={214} y={50} width={116} height={140} fill="#8cc4f0" stroke={INK} strokeWidth={2.5} />
      <rect x={214} y={160} width={116} height={30} fill="#e6cf9a" />
      <Kai x={248} y={166} s={0.8} /><Kai x={300} y={168} s={0.8} />
      <path d="M244 100Q262 88 280 100Q262 112 244 100ZM280 100L296 90V110Z" fill="#f2a65a" stroke={INK} strokeWidth={1.8} />
      <T x={222} y={218}>むかしの うみ</T>
    </Pict>
  );
}

function TochiDanso({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={240} label="地震で大きな力がはたらくと、地層が切れてずれることがある。" caption={caption}>
      {/* 左: 下がった */}
      <g>
        <rect x={20} y={84} width={150} height={32} fill="#e6cf9a" />
        <rect x={20} y={116} width={150} height={32} fill="#8f6a4a" />
        <rect x={20} y={148} width={150} height={32} fill="#c9b79a" />
        <rect x={20} y={180} width={150} height={32} fill="#a5a8b0" />
      </g>
      {/* 右: 上にあがった */}
      <g>
        <rect x={170} y={52} width={150} height={32} fill="#e6cf9a" />
        <rect x={170} y={84} width={150} height={32} fill="#8f6a4a" />
        <rect x={170} y={116} width={150} height={32} fill="#c9b79a" />
        <rect x={170} y={148} width={150} height={32} fill="#a5a8b0" />
        <rect x={170} y={180} width={150} height={32} fill="#e6cf9a" />
      </g>
      <line x1={170} y1={52} x2={170} y2={212} stroke={RED} strokeWidth={3} strokeDasharray="6 4" />
      <rect x={20} y={52} width={300} height={160} fill="none" stroke={INK} strokeWidth={2.5} />
      <Arrow from={[190, 150]} to={[190, 118]} color={BLUE} width={4} />
      <Arrow from={[150, 120]} to={[150, 152]} color={BLUE} width={4} />
      <T x={20} y={36} hi to={[170, 58]}>ずれた ところ</T>
      <T x={140} y={236}>じしんで ずれた</T>
    </Pict>
  );
}

/* ================= 生き物と環境 ================= */

function Medaka({ x, y, ghost }: { x: number; y: number; ghost?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`} opacity={ghost ? 0.4 : 1} strokeDasharray={ghost ? "5 4" : undefined}>
      <path d="M-34 0Q-14 -18 16 -6L36 -16V16L16 6Q-14 18 -34 0Z" fill="#f2a65a" stroke={INK} strokeWidth={2} />
      <circle cx={-20} cy={-3} r={3} fill={INK} />
    </g>
  );
}

function Sagi({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <line x1={-4} y1={36} x2={-4} y2={76} stroke="#c28a3e" strokeWidth={3} />
      <line x1={10} y1={36} x2={10} y2={76} stroke="#c28a3e" strokeWidth={3} />
      <ellipse cx={4} cy={18} rx={26} ry={20} fill="#fff" stroke={INK} strokeWidth={2} />
      <path d="M-14 8Q-30 -18 -22 -34" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <path d="M-14 8Q-30 -18 -22 -34" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" />
      <circle cx={-22} cy={-38} r={8} fill="#fff" stroke={INK} strokeWidth={2} />
      <path d="M-28 -38L-52 -30L-28 -34Z" fill={YELLOW} stroke={INK} strokeWidth={1.5} />
      <circle cx={-24} cy={-40} r={1.8} fill={INK} />
    </g>
  );
}

function Plankton({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: n }, (_, i) => {
        const px = (rnd(i + 3) - 0.5) * 56;
        const py = (rnd(i + 11) - 0.5) * 44;
        return (
          <g key={i}>
            <ellipse cx={px} cy={py} rx={7} ry={4.5} fill="#7fcf8f" stroke={INK} strokeWidth={1.4} />
            <path d={`M${px + 7} ${py}l6 -3M${px + 7} ${py}l6 3`} stroke={INK} strokeWidth={1.2} fill="none" />
          </g>
        );
      })}
    </g>
  );
}

function Mizu({ gone, caption }: { gone?: boolean; caption?: string }) {
  return (
    <Pict w={340} h={250} label={gone ? "メダカがいなくなると、メダカを食べるサギはえさがへり、メダカに食べられていた小さな生き物はふえる。" : "水の中の食べる・食べられるのつながり。小さな生き物がメダカに食べられ、メダカがサギに食べられる。"} caption={caption}>
      <rect x={0} y={90} width={236} height={130} fill="#cfe9fb" />
      <path d="M0 90Q30 84 60 90T120 90T180 90T236 90" fill="none" stroke="#6fb6e6" strokeWidth={3} />
      <Plankton x={52} y={156} n={gone ? 14 : 7} />
      <Medaka x={150} y={156} ghost={gone} />
      {gone && (
        <g stroke={RED} strokeWidth={5} strokeLinecap="round"><path d="M126 138L174 174" /><path d="M174 138L126 174" /></g>
      )}
      <Sagi x={290} y={92} />
      <Arrow from={[92, 156]} to={[108, 156]} color={BLUE} width={4} />
      <Arrow from={[196, 150]} to={[246, 120]} color={BLUE} width={4} />
      <T x={14} y={214}>ちいさな いきもの</T>
      <T x={142} y={110} anchor="middle" hi={gone}>{gone ? "いなく なる" : "メダカ"}</T>
      <T x={290} y={206} anchor="middle">サギ</T>
      {gone ? (
        <>
          <T x={14} y={50} hi>ふえる</T>
          <Arrow from={[34, 134]} to={[34, 58]} color={RED} width={3} />
          <T x={252} y={26} hi anchor="middle">えさが へる</T>
        </>
      ) : (
        <T x={14} y={50}>やじるしは たべられる → たべる</T>
      )}
    </Pict>
  );
}

/* ================= 植物の養分と水 ================= */

function Plant({ children }: { children?: React.ReactNode }) {
  return (
    <>
      <rect x={0} y={170} width={340} height={100} fill="#c9a77a" />
      <rect x={0} y={170} width={340} height={5} fill="#a98655" />
      {/* 根 */}
      <g stroke="#7a5230" strokeWidth={4} fill="none" strokeLinecap="round">
        <path d="M150 170V224" /><path d="M150 190L120 216" /><path d="M150 200L184 226" /><path d="M150 224L136 252" /><path d="M150 224L166 252" />
      </g>
      {/* くき */}
      <line x1={150} y1={170} x2={150} y2={50} stroke={GREEN} strokeWidth={9} strokeLinecap="round" />
      {/* 葉 */}
      <path d="M150 110Q96 84 78 96Q92 138 150 118Z" fill="#6fcf8c" stroke={INK} strokeWidth={2} />
      <path d="M150 78Q204 46 226 60Q208 100 150 88Z" fill="#6fcf8c" stroke={INK} strokeWidth={2} />
      <path d="M150 50Q132 26 146 14Q164 28 150 50Z" fill="#6fcf8c" stroke={INK} strokeWidth={2} />
      {children}
    </>
  );
}

function ShokubutsuMizu({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={270} label="植物の水の通り道。根から吸った水が、くきを通って、葉まで上がり、葉から水じょう気になって出ていく。" caption={caption}>
      <Plant>
        <Arrow from={[132, 214]} to={[132, 130]} color={BLUE} width={5} />
        <g fill="none" stroke="#6fb6e6" strokeWidth={3} strokeLinecap="round" strokeDasharray="2 6">
          <path d="M92 90Q80 64 90 44" /><path d="M214 66Q232 44 222 22" />
        </g>
      </Plant>
      <T x={198} y={246} to={[170, 232]}>根</T>
      <T x={196} y={160} to={[154, 150]}>くき</T>
      <T x={12} y={130} to={[90, 106]}>葉</T>
      <T x={236} y={90} to={[216, 70]} hi>みずじょうき</T>
      <T x={4} y={236} hi>みずが のぼる</T>
    </Pict>
  );
}

function ShokubutsuKiko({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={262} label="葉のうらの表面をけんび鏡で見ると、気こうという小さなあながある。水は水じょう気になって、気こうから出ていく。" caption={caption}>
      <rect x={20} y={90} width={300} height={110} rx={10} fill="#a4e0b3" stroke={INK} strokeWidth={2.5} />
      {/* 細ぼう */}
      <g stroke="#5fae78" strokeWidth={2} fill="none">
        {[[60, 125], [60, 170], [118, 110], [118, 160], [250, 118], [250, 170], [300, 140]].map(([x, y], i) => <rect key={i} x={x - 24} y={y - 20} width={48} height={40} rx={10} />)}
      </g>
      {/* 気こう(2つの くちびる形) */}
      {[[190, 145]].map(([x, y]) => (
        <g key={x}>
          <path d={`M${x - 30} ${y}Q${x} ${y - 36} ${x + 30} ${y}Q${x} ${y - 8} ${x - 30} ${y}Z`} fill="#2f9e5b" stroke={INK} strokeWidth={2} />
          <path d={`M${x - 30} ${y}Q${x} ${y + 36} ${x + 30} ${y}Q${x} ${y + 8} ${x - 30} ${y}Z`} fill="#2f9e5b" stroke={INK} strokeWidth={2} />
        </g>
      ))}
      <g fill="none" stroke="#6fb6e6" strokeWidth={3} strokeLinecap="round" strokeDasharray="2 6"><path d="M180 128Q170 100 182 70" /><path d="M200 128Q212 100 202 70" /></g>
      <T x={20} y={30} hi>みずじょうき</T>
      <Arrow from={[190, 112]} to={[190, 60]} color="#6fb6e6" width={4} />
      <T x={214} y={226} to={[200, 156]}>きこう</T>
      <T x={190} y={250}>(ちいさな あな)</T>
      <T x={20} y={226}>葉の うらがわ</T>
    </Pict>
  );
}

export const E6 = {
  "tsuki-ichi": TsukiIchi,
  "tsuki-junban": TsukiJunban,
  "tsuki-yuugata": TsukiYuugata,
  "teko-mittsu": TekoMittsu,
  "teko-ugoki": TekoUgoki,
  "teko-tsuriai": TekoTsuriai,
  "teko-hasami": TekoHasami,
  "teko-seesaw": TekoSeesaw,
  "denki-hatsuden": DenkiHatsuden,
  "denki-conden": DenkiConden,
  "denki-led": DenkiLed,
  "suiyoueki-litmus": SuiyouekiLitmus,
  "suiyoueki-sansei": SuiyouekiSansei,
  "suiyoueki-alkali": SuiyouekiAlkali,
  "suiyoueki-chusei": SuiyouekiChusei,
  "suiyoueki-tansan": SuiyouekiTansan,
  "suiyoueki-kagu": SuiyouekiKagu,
  "nenshou-kenchi": NenshouKenchi,
  "nenshou-sekkai": NenshouSekkai,
  "tochi-chisou": TochiChisou,
  "tochi-dekikata": TochiDekikata,
  "tochi-kasanaru": TochiKasanaru,
  "tochi-tsubu": TochiTsubu,
  "tochi-kaseki": TochiKaseki,
  "tochi-danso": TochiDanso,
  "seibutsu-mizu": (p: { caption?: string }) => <Mizu {...p} />,
  "seibutsu-inai": (p: { caption?: string }) => <Mizu gone {...p} />,
  "shokubutsu-mizu": ShokubutsuMizu,
  "shokubutsu-kiko": ShokubutsuKiko,
};
