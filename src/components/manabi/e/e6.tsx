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

const VIEW_NAME = ["しんげつ", "みかづき", "はんげつ", "ふくらんだ つき", "まんげつ", "ふくらんだ つき", "はんげつ", "ほそい つき"];

/** 太陽・地球・月を 上から 見た 図。show は 見せる 月の 場所(0〜7)。小さい 月=宇宙での 月、大きい 月=地球から 見た 形 */
function TsukiIchi({ show = [0, 1, 2, 3, 4, 5, 6, 7], caption }: { show?: number[]; caption?: string }) {
  const cx = 208, cy = 186, r1 = 68, r2 = 122;
  const pos = (i: number, r: number): [number, number] => {
    const a = ((180 - 45 * i) * Math.PI) / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  };
  const labelAt = (i: number): [number, number] => {
    const [x, y] = pos(i, r2);
    return [x, y + 36];
  };
  return (
    <Pict w={372} h={436} label="太陽の光が左から当たる。地球のまわりを月が回り、月の光る側は、いつも太陽の方を向く。小さい月は宇宙で見た月、大きい月は地球から見える形。" caption={caption}>
      <circle cx={24} cy={cy} r={19} fill={SUN} stroke={INK} strokeWidth={2} />
      <Arrow from={[46, cy - 58]} to={[82, cy - 58]} color={SUN} width={4} />
      <Arrow from={[46, cy + 66]} to={[82, cy + 66]} color={SUN} width={4} />
      <T x={2} y={cy - 28}>たいよう</T>
      <T x={44} y={cy - 70}>ひかり</T>
      <circle cx={cx} cy={cy} r={r1} fill="none" stroke={SOFT} strokeWidth={1.5} strokeDasharray="4 4" />
      <circle cx={cx} cy={cy} r={21} fill="#5aa9ff" stroke={INK} strokeWidth={2} />
      <path d={`M${cx - 10} ${cy - 6}Q${cx - 2} ${cy - 12} ${cx + 5} ${cy - 4}Q${cx + 1} ${cy + 6} ${cx - 7} ${cy + 6}Z`} fill={GREEN} />
      <T x={cx} y={cy + 42} anchor="middle">ちきゅう</T>
      {show.map((i) => {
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
      <circle cx={26} cy={378} r={10} fill={NIGHT} stroke={INK} strokeWidth={1.5} />
      <path d="M26 368A10 10 0 0 0 26 388Z" fill={MOON} />
      <T x={46} y={384}>ちいさい つき: うちゅうで みた つき</T>
      <circle cx={26} cy={410} r={15} fill={NIGHT} stroke={INK} strokeWidth={1.5} />
      <path d="M26 395A15 15 0 0 1 26 425A7 15 0 0 0 26 395Z" fill={MOON} />
      <T x={46} y={416}>おおきい つき: ちきゅうから みた かたち</T>
    </Pict>
  );
}

function TsukiBall({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={220} label="ライトをボールに当てると、ライトの側だけが明るくなり、反対側は暗い。" caption={caption}>
      <rect x={16} y={86} width={34} height={48} rx={6} fill="#7d8aa8" stroke={INK} strokeWidth={2} />
      <circle cx={52} cy={110} r={14} fill={SUN} stroke={INK} strokeWidth={2} />
      <Arrow from={[74, 96]} to={[130, 96]} color={SUN} width={4} />
      <Arrow from={[74, 124]} to={[130, 124]} color={SUN} width={4} />
      <circle cx={210} cy={110} r={64} fill={NIGHT} stroke={INK} strokeWidth={2.5} />
      <path d="M210 46A64 64 0 0 0 210 174Z" fill={MOON} />
      <circle cx={210} cy={110} r={64} fill="none" stroke={INK} strokeWidth={2.5} />
      <T x={4} y={64} to={[34, 90]}>ライト</T>
      <T x={150} y={30} anchor="middle" hi to={[182, 70]}>ひかる がわ</T>
      <T x={290} y={30} anchor="middle" to={[246, 76]}>くらい がわ</T>
      <T x={210} y={206} anchor="middle">ボール</T>
    </Pict>
  );
}

function TsukiHiru({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={220} label="昼の青空に、太陽と半月が出ている。月の光っている側は、太陽の方を向いている。" caption={caption}>
      <rect x={0} y={0} width={340} height={170} fill="#bcd7f5" />
      <rect x={0} y={170} width={340} height={50} fill="#9bc07a" />
      <circle cx={282} cy={96} r={24} fill={SUN} stroke={INK} strokeWidth={2} />
      <circle cx={122} cy={58} r={24} fill="none" stroke={SOFT} strokeWidth={1.5} strokeDasharray="4 3" />
      <path d="M122 34A24 24 0 0 1 122 82Z" fill="#fffbe8" stroke={INK} strokeWidth={1.5} />
      <T x={6} y={30} to={[104, 52]}>ひるの はんげつ</T>
      <T x={214} y={60} to={[274, 84]}>たいよう</T>
      <T x={6} y={204}>ひるの そら</T>
    </Pict>
  );
}

function TsukiJunban({ caption }: { caption?: string }) {
  const cell = (i: number) => {
    const col = i % 4, row = Math.floor(i / 4);
    return [50 + col * 88, 46 + row * 112] as [number, number];
  };
  return (
    <Pict w={360} h={270} label="新月、三日月、半月、ふくらんだ月、満月、ふくらんだ月、半月、細い月と、上の段の左から順に形が変わり、下の段を通って、また新月にもどる。" caption={caption}>
      {Array.from({ length: 8 }, (_, i) => {
        const [x, y] = cell(i);
        const name = ["しんげつ", "みかづき", "はんげつ", "ふくらんだ", "まんげつ", "ふくらんだ", "はんげつ", "ほそい"][i];
        return (
          <g key={i}>
            <circle cx={x} cy={y} r={22} fill={NIGHT} stroke={INK} strokeWidth={1.5} />
            {moonShape(x, y, 22, i)}
            <circle cx={x} cy={y} r={22} fill="none" stroke={INK} strokeWidth={1.5} />
            <T x={x} y={y + 50} anchor="middle">{name}</T>
            {i % 4 !== 3 && <Arrow from={[x + 30, y]} to={[x + 58, y]} color={SOFT} width={3} />}
          </g>
        );
      })}
      <T x={4} y={262}>ひだりから みぎへ。つぎは した</T>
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

/** 手(上から おす 手)。(x, y) は 手の まん中 上 */
function Te({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 17} y={y} width={34} height={26} rx={10} fill="#fde9dc" stroke={INK} strokeWidth={2} />
      <path d={`M${x - 8} ${y + 3}V${y + 14}M${x} ${y + 3}V${y + 14}M${x + 8} ${y + 3}V${y + 14}`} stroke={INK} strokeWidth={1.5} />
      <rect x={x - 9} y={y - 14} width={18} height={18} rx={5} fill="#fde9dc" stroke={INK} strokeWidth={2} />
    </g>
  );
}

/** hi: 1つだけ 見せる 点(shi=支点, riki=力点, sayou=作用点)。なければ 道具の 名前 */
function TekoMittsu({ hi, caption }: { hi?: "shi" | "riki" | "sayou"; caption?: string }) {
  const label =
    hi === "shi" ? "石の下にぼうを入れ、ぼうの下に台を置く。ぼうを支えている台の所が、支点。"
    : hi === "riki" ? "石の下にぼうを入れ、ぼうのはしを手で下におす。手でおす所が、力点。"
    : hi === "sayou" ? "石の下にぼうを入れて、ぼうのはしを手でおす。ぼうが石にふれて、石を持ち上げる所が、作用点。"
    : "石の下にぼうを入れ、ぼうの下に台を置いて、ぼうのはしを手でおす。石、ぼう、台、手の名前。";
  return (
    <Pict w={340} h={240} label={label} caption={caption}>
      <rect x={0} y={196} width={340} height={44} fill={GROUND} />
      {/* 石 */}
      <path d="M42 160Q40 120 70 112Q100 108 108 140Q112 160 100 162Z" fill={GRAY} stroke={INK} strokeWidth={2} />
      {/* ぼう */}
      <line x1={46} y1={167} x2={320} y2={167} stroke={BROWN} strokeWidth={11} strokeLinecap="round" />
      {/* 台 */}
      <path d="M106 196L126 174L146 196Z" fill="#7d8aa8" stroke={INK} strokeWidth={2} />
      {/* 手の力 */}
      <Te x={300} y={70} />
      <Arrow from={[300, 104]} to={[300, 156]} color={RED} width={5} />
      {!hi && (
        <>
          <T x={4} y={78} to={[72, 118]}>いし</T>
          <T x={150} y={150} to={[200, 164]}>ぼう</T>
          <T x={96} y={226} to={[126, 190]}>だい</T>
          <T x={262} y={84} anchor="end" to={[282, 80]}>て</T>
        </>
      )}
      {hi === "shi" && (
        <>
          <circle cx={126} cy={176} r={13} fill="none" stroke={RED} strokeWidth={3} />
          <T x={96} y={226} to={[126, 190]} hi>してん</T>
          <T x={150} y={150} to={[200, 164]}>ぼう</T>
          <T x={4} y={78} to={[72, 118]}>いし</T>
        </>
      )}
      {hi === "riki" && (
        <>
          <circle cx={300} cy={167} r={13} fill="none" stroke={RED} strokeWidth={3} />
          <T x={262} y={84} anchor="end" to={[282, 80]}>て</T>
          <T x={150} y={226} to={[298, 184]} hi>りきてん</T>
          <T x={4} y={78} to={[72, 118]}>いし</T>
        </>
      )}
      {hi === "sayou" && (
        <>
          <circle cx={76} cy={165} r={13} fill="none" stroke={RED} strokeWidth={3} />
          <Arrow from={[76, 108]} to={[76, 80]} color={BLUE} width={4} />
          <T x={4} y={60}>いしが もち上がる</T>
          <T x={4} y={226} to={[76, 180]} hi>さようてん</T>
          <T x={262} y={84} anchor="end" to={[282, 80]}>て</T>
        </>
      )}
    </Pict>
  );
}

/** 同じ 石を 同じ 高さだけ 上げる ときの、手の おし方。上=支点に近い所、下=遠い所 */
function TekoUgoki({ caption }: { caption?: string }) {
  const piv = 120;
  const slope = 24 / 70;
  const panel = (y0: number, handX: number, len: number, wide: number, title: string, forceName: string, moveName: string) => {
    const py = y0 + 110;
    const yAt = (x: number) => py + (x - piv) * slope;
    const lx = 50, rx = 316;
    const end = yAt(handX) - 8;
    const start = end - len;
    const teY = start - 27;
    const sy = yAt(lx);
    return (
      <g>
        <rect x={0} y={py + 76} width={340} height={28} fill={GROUND} />
        <path d={`M${piv - 16} ${py + 76}L${piv} ${py + 6}L${piv + 16} ${py + 76}Z`} fill="#7d8aa8" stroke={INK} strokeWidth={2} />
        <line x1={lx} y1={py} x2={rx} y2={py} stroke={SOFT} strokeWidth={2} strokeDasharray="5 5" />
        <line x1={lx} y1={sy} x2={rx} y2={yAt(rx)} stroke={BROWN} strokeWidth={10} strokeLinecap="round" />
        <path d={`M${lx - 14} ${sy - 6}Q${lx - 16} ${sy - 34} ${lx + 8} ${sy - 38}Q${lx + 32} ${sy - 36} ${lx + 34} ${sy - 12}Q${lx + 32} ${sy - 6} ${lx + 24} ${sy - 6}Z`} fill={GRAY} stroke={INK} strokeWidth={2} />
        <T x={4} y={sy - 46} to={[lx + 8, sy - 22]}>いし</T>
        <Te x={handX} y={teY} />
        <Arrow from={[handX, start]} to={[handX, end]} color={RED} width={wide} />
        <line x1={handX + 26} y1={py} x2={handX + 26} y2={yAt(handX)} stroke={BLUE} strokeWidth={3} />
        <Arrow from={[handX + 26, yAt(handX) - 14]} to={[handX + 26, yAt(handX)]} color={BLUE} width={3} />
        <T x={4} y={y0 + 22}>{title}</T>
        <T x={handX > 250 ? 336 : handX + 24} y={handX > 250 ? teY - 20 : teY + 14} anchor={handX > 250 ? "end" : "start"} hi>{forceName}</T>
        <T x={336} y={py + 97} anchor="end">{moveName}</T>
      </g>
    );
  };
  return (
    <Pict w={340} h={432} label="同じ石を同じ高さだけ持ち上げる。支点の近くをおすと、手は少ししか動かないが大きな力がいる。支点から遠くをおすと、手は大きく動くが小さな力ですむ。" caption={caption}>
      {panel(0, 190, 56, 8, "してんの ちかくを おす", "おおきな ちから", "てが すこし うごく")}
      {panel(214, 280, 26, 3, "してんから とおくを おす", "ちいさな ちから", "てが おおきく うごく")}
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

/** はさみで 切る 物を、根もと と 先で くらべる。力点までの ながさは おなじ。作用点までが ちがう */
function TekoHasamiNemoto({ caption }: { caption?: string }) {
  const px = 130;
  const panel = (y0: number, d: number, title: string, word: string) => {
    const cy = y0 + 54;
    return (
      <g>
        <T x={4} y={y0 + 22} hi>{title}</T>
        <line x1={px - 100} y1={cy + 14} x2={px + 190} y2={cy - 14} stroke="#9aa3bd" strokeWidth={9} strokeLinecap="round" />
        <line x1={px - 100} y1={cy - 14} x2={px + 190} y2={cy + 14} stroke="#b7bfd6" strokeWidth={9} strokeLinecap="round" />
        <ellipse cx={px - 112} cy={cy - 14} rx={16} ry={11} fill="none" stroke={RED} strokeWidth={6} />
        <ellipse cx={px - 112} cy={cy + 14} rx={16} ry={11} fill="none" stroke={RED} strokeWidth={6} />
        <circle cx={px} cy={cy} r={8} fill="#6b7390" stroke={INK} strokeWidth={2} />
        <circle cx={px + d} cy={cy} r={7} fill="#c28a3e" stroke={INK} strokeWidth={2} />
        <T x={px + 24} y={y0 + 22} to={[px + 2, cy - 6]}>してん</T>
        <T x={px + 120} y={y0 + 22} to={[px + d, cy - 6]}>さようてん</T>
        <line x1={px - 100} y1={cy + 40} x2={px} y2={cy + 40} stroke={BLUE} strokeWidth={5} />
        <line x1={px} y1={cy + 40} x2={px + d} y2={cy + 40} stroke={RED} strokeWidth={5} />
        <text x={px - 100} y={cy + 66} fontSize={16} fontWeight={900} fill={BLUE} stroke="#fff" strokeWidth={4} paintOrder="stroke">してん → りきてん: おなじ ながさ</text>
        <text x={px - 100} y={cy + 88} fontSize={16} fontWeight={900} fill={RED} stroke="#fff" strokeWidth={4} paintOrder="stroke">{`してん → さようてん: ${word}`}</text>
      </g>
    );
  };
  return (
    <Pict w={340} h={312} label="はさみで、えだを根もとで切る場合と、先で切る場合。指で力を入れる力点までの長さは同じ。支点から作用点までは、根もとで切るほうが短い。" caption={caption}>
      {panel(0, 44, "ねもとで きる", "みじかい")}
      <line x1={0} y1={146} x2={340} y2={146} stroke={SOFT} strokeWidth={1} strokeDasharray="4 4" />
      {panel(148, 150, "さきで きる", "ながい")}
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
    <Pict w={340} h={340} label="上: 手回し発電機でつくった電気をコンデンサーにためる。下: ためた電気で豆電球の明かりをつける。" caption={caption}>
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
      <circle cx={214} cy={262} r={28} fill="#fff3a8" stroke={INK} strokeWidth={2.5} />
      <path d="M204 274Q209 254 214 262Q219 254 224 274" fill="none" stroke="#c27a00" strokeWidth={2.5} />
      <rect x={202} y={290} width={24} height={10} rx={3} fill="#9aa3bd" stroke={INK} strokeWidth={2} />
      <g stroke={SUN} strokeWidth={3} strokeLinecap="round"><path d="M214 222V230" /><path d="M254 234L247 241" /><path d="M174 234L181 241" /></g>
      <T x={214} y={334} anchor="middle" to={[214, 302]}>まめでんきゅう</T>
      <T x={4} y={236} to={[56, 250]}>コンデンサー</T>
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
      <T x={214} y={196}>あまり</T>
      <T x={214} y={216}>あつくならない</T>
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
    <Pict w={340} h={266} label="炭酸水から出るあわを、ガラスの管で石灰水に通すと、石灰水が白くにごる。右は、あわを通す前の、とうめいな石灰水。" caption={caption}>
      {/* 炭酸水のびん */}
      <path d="M24 100H92V196Q92 206 82 206H34Q24 206 24 196Z" fill="#dff1ff" stroke={INK} strokeWidth={2.5} />
      <rect x={42} y={84} width={32} height={18} rx={3} fill="#c28a3e" stroke={INK} strokeWidth={2} />
      {[[40, 170], [56, 150], [70, 176], [50, 130], [66, 120], [76, 150]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4} fill="#fff" stroke={BLUE} strokeWidth={1.5} />)}
      <path d="M58 84V56H160V150" fill="none" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {/* 試験管(白くにごった) */}
      <path d="M128 120H192V204Q192 226 160 226Q128 226 128 204Z" fill="#fff" stroke={INK} strokeWidth={2.5} />
      <path d="M130 150H190V204Q190 224 160 224Q130 224 130 204Z" fill="#f3f0e4" stroke="none" />
      {[[146, 176], [168, 168], [158, 196], [178, 190], [140, 200], [172, 210], [150, 158]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3} fill="#c9ccd6" />)}
      <path d="M130 150H190" stroke={INK} strokeWidth={1.5} />
      {[[150, 140], [168, 134]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3.5} fill="#fff" stroke={BLUE} strokeWidth={1.5} />)}
      {/* 試験管(まえ) */}
      <path d="M252 120H316V204Q316 226 284 226Q252 226 252 204Z" fill="#fff" stroke={INK} strokeWidth={2.5} />
      <path d="M254 150H314V204Q314 224 284 224Q254 224 254 204Z" fill="#dff1ff" stroke="none" />
      <path d="M254 150H314" stroke={INK} strokeWidth={1.5} />
      <T x={4} y={236} to={[50, 206]}>たんさんすい</T>
      <T x={104} y={104} to={[160, 190]}>せっかいすい</T>
      <T x={104} y={254} hi>しろく にごる</T>
      <T x={232} y={104} to={[284, 190]}>はじめは</T>
      <T x={232} y={254}>とうめい</T>
    </Pict>
  );
}

/** リトマス紙に 液を つける(つける前と あと) */
function SuiyouekiTsukeru({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={230} label="青いリトマス紙に、ガラスぼうで酸性の液を1てきつける。つけたあと、紙が赤くなる。" caption={caption}>
      <T x={8} y={26} hi>つける まえ</T>
      <T x={196} y={26} hi>つけた あと</T>
      {/* 青い紙 */}
      <rect x={20} y={110} width={118} height={62} rx={4} fill={BLUE} stroke={INK} strokeWidth={2.5} />
      <circle cx={80} cy={140} r={9} fill="#9bd" opacity={0.9} />
      {/* ガラスぼう */}
      <line x1={110} y1={40} x2={82} y2={124} stroke="#8fb7d9" strokeWidth={9} strokeLinecap="round" />
      <circle cx={80} cy={128} r={6} fill="#cfe9ff" stroke={INK} strokeWidth={1.5} />
      <Arrow from={[150, 140]} to={[190, 140]} color={SOFT} width={4} />
      {/* 赤くなった紙 */}
      <rect x={200} y={110} width={118} height={62} rx={4} fill={BLUE} stroke={INK} strokeWidth={2.5} />
      <path d="M200 110H318V172H200Z" fill={BLUE} />
      <path d="M232 112Q258 106 286 118Q300 140 284 166Q256 176 230 164Q218 136 232 112Z" fill={RED} />
      <rect x={200} y={110} width={118} height={62} rx={4} fill="none" stroke={INK} strokeWidth={2.5} />
      <T x={8} y={60} to={[96, 82]}>ガラスぼう</T>
      <T x={20} y={206} to={[40, 176]}>あおい かみ</T>
      <T x={200} y={206} to={[260, 176]}>あかく なった</T>
    </Pict>
  );
}

/** アルミニウムを 塩酸に とかして ようすを 見る(3こま) */
function SuiyouekiKinzoku({ caption }: { caption?: string }) {
  const tube = (x: number, liquid: string) => (
    <g>
      <path d={`M${x} 50H${x + 56}V120Q${x + 56} 140 ${x + 28} 140Q${x} 140 ${x} 120Z`} fill="#fff" stroke={INK} strokeWidth={2.5} />
      <path d={`M${x + 2} 76H${x + 54}V120Q${x + 54} 138 ${x + 28} 138Q${x + 2} 138 ${x + 2} 120Z`} fill={liquid} />
    </g>
  );
  return (
    <Pict w={340} h={250} label="1: アルミニウムを塩酸に入れると、あわが出てとける。2: とけた液を蒸発させると、白っぽい粉が残る。3: その粉に塩酸を入れても、あわは出ない。" caption={caption}>
      <T x={4} y={26} hi>①とかす</T>
      <T x={118} y={26} hi>②かわかす</T>
      <T x={238} y={26} hi>③ためす</T>
      {/* 1 */}
      {tube(24, "#dff1ff")}
      <rect x={38} y={116} width={10} height={8} fill="#c7ccd9" stroke={INK} strokeWidth={1.2} />
      <rect x={52} y={122} width={9} height={7} fill="#c7ccd9" stroke={INK} strokeWidth={1.2} />
      {[[38, 100], [58, 92], [48, 84], [64, 104], [34, 86]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4} fill="#fff" stroke={BLUE} strokeWidth={1.5} />)}
      {/* 2 */}
      <path d="M128 118Q170 156 212 118Z" fill="#f2f2f2" stroke={INK} strokeWidth={2.5} />
      <path d="M146 118Q170 124 194 118Q170 130 146 118Z" fill="#fff" stroke="none" />
      {[[152, 120], [164, 116], [176, 120], [188, 116], [170, 122]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3.5} fill="#e8e3d3" stroke={SOFT} strokeWidth={1} />)}
      {[[160, 90], [174, 80], [168, 100]].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y}Q${x + 6} ${y - 8} ${x} ${y - 16}`} fill="none" stroke={SOFT} strokeWidth={2.5} strokeLinecap="round" />
      ))}
      {/* 3 */}
      {tube(260, "#dff1ff")}
      {[[272, 128], [282, 132], [292, 128], [278, 122], [288, 122]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3.2} fill="#e8e3d3" stroke={SOFT} strokeWidth={1} />)}
      <T x={4} y={176} anchor="start">あわが でる</T>
      <T x={118} y={176} anchor="start">しろい こな</T>
      <T x={226} y={176} anchor="start">あわは でない</T>
      <T x={4} y={206} hi>こなは、アルミとは ちがう もの</T>
      <T x={4} y={232}>(アルミなら、えんさんで あわが でる)</T>
    </Pict>
  );
}

/** 洗ざいの ラベル。見分ける 字を 指す */
function SuiyouekiSentaku({ caption }: { caption?: string }) {
  const bottle = (x: number, name: string, color: string) => (
    <g>
      <rect x={x + 54} y={14} width={32} height={20} rx={4} fill="#7d8aa8" stroke={INK} strokeWidth={2} />
      <path d={`M${x + 34} 34H${x + 106}Q${x + 140} 40 ${x + 140} 70V180Q${x + 140} 196 ${x + 124} 196H${x + 16}Q${x} 196 ${x} 180V70Q${x} 40 ${x + 34} 34Z`} fill={color} stroke={INK} strokeWidth={2.5} />
      <rect x={x + 8} y={66} width={124} height={120} rx={5} fill="#fff" stroke={INK} strokeWidth={1.5} />
      <text x={x + 70} y={96} textAnchor="middle" fontSize={16} fontWeight={900} fill={INK}>{name}</text>
      <rect x={x + 14} y={124} width={112} height={50} rx={4} fill="#fff3c4" stroke={RED} strokeWidth={2.5} />
      <text x={x + 70} y={146} textAnchor="middle" fontSize={16} fontWeight={900} fill={RED}>まぜるな</text>
      <text x={x + 70} y={166} textAnchor="middle" fontSize={16} fontWeight={900} fill={RED}>きけん</text>
    </g>
  );
  return (
    <Pict w={340} h={312} label="洗ざいのボトル2本。1本のラベルには「さんせいタイプ」、もう1本には「えんそけい」と書いてあり、どちらにも「まぜるな きけん」と書いてある。この2本をまぜてはいけない。" caption={caption}>
      {bottle(10, "さんせいタイプ", "#cfe3ff")}
      {bottle(190, "えんそけい", "#e6f6e0")}
      <path d="M152 100L186 134M186 100L152 134" stroke={RED} strokeWidth={8} strokeLinecap="round" />
      <T x={170} y={222} anchor="middle" hi>まぜない</T>
      <T x={4} y={250}>ラベルの じを みる。</T>
      <T x={4} y={274}>「さんせいタイプ」「えんそけい」</T>
      <T x={4} y={298}>「まぜるな きけん」</T>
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
  const X = (n: number) => 40 + n * (252 / 25);
  return (
    <g>
      <T x={8} y={y0 + 18}>{name}</T>
      <path d={`M30 ${y0 + 62}L38 ${y0 + 52}V${y0 + 72}Z`} fill="#f3f8ff" stroke={INK} strokeWidth={2} />
      <path d={`M30 ${y0 + 52}H${X(25) + 20}L${X(25) + 30} ${y0 + 62}L${X(25) + 20} ${y0 + 72}H30L22 ${y0 + 62}Z`} fill="#f3f8ff" stroke={INK} strokeWidth={2.5} />
      <rect x={32} y={y0 + 55} width={X(v) - 32} height={14} fill="#e8a24a" />
      {[0, 5, 10, 15, 20, 25].map((n) => (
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
    <Pict w={340} h={144} label="酸素用の気体検知管。ガラスの細い管で、色が変わった所の目もりを読む。燃やす前の空気では、約21%。" caption={caption}>
      <Kenchi y0={6} v={21} name="もやす まえ" />
      <T x={190} y={132} to={[276, 80]}>ガラスの くだ</T>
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

/** show: so=層だけ(名前は「そう」)、tsubu=れき・砂・どろ、kazan=火山灰の層(4つの名前) */
function TochiChisou({ show = "kazan", caption }: { show?: "so" | "tsubu" | "kazan"; caption?: string }) {
  const all: { kind: "kazan" | "doro" | "suna" | "reki"; name: string }[] = [
    { kind: "kazan", name: "かざんばい" },
    { kind: "doro", name: "どろ" },
    { kind: "suna", name: "すな" },
    { kind: "reki", name: "れき" },
  ];
  const bands = show === "tsubu" ? all.slice(1) : all;
  const top = 30;
  const bh = show === "tsubu" ? 66 : 52;
  const label =
    show === "so" ? "がけの断面。しまもようの1つずつが、層。しまもよう全体が、地層。"
    : show === "tsubu" ? "地層の、上から、どろ、砂、れき。下の層ほど、つぶが大きい。"
    : "がけの断面。いちばん上の灰色の層が火山灰。下に、どろ、砂、れきの層が重なる。";
  return (
    <Pict w={340} h={top + bands.length * bh + 22} label={label} caption={caption}>
      <rect x={0} y={0} width={340} height={top} fill={SKY} />
      {bands.map((b, i) => (
        <g key={b.name}>
          <Tsubu kind={b.kind} x={20} y={top + i * bh} w={190} h={bh} seed={all.indexOf(b) * 17 + 3} />
          {show === "tsubu" && <T x={228} y={top + i * bh + bh / 2 + 6} to={[200, top + i * bh + bh / 2]}>{b.name}</T>}
          {show === "kazan" && <T x={228} y={top + i * bh + bh / 2 + 6} to={[200, top + i * bh + bh / 2]} hi={b.kind === "kazan"}>{b.name}</T>}
        </g>
      ))}
      {show === "so" && <T x={228} y={top + 2 * bh + 6} to={[200, top + 2.5 * bh]}>そう</T>}
      {show === "so" && <T x={228} y={top + 3 * bh - 8}>(1つずつ)</T>}
      <rect x={20} y={top} width={190} height={bands.length * bh} fill="none" stroke={INK} strokeWidth={2.5} />
      <T x={20} y={20}>ちそう(しまもよう ぜんたい)</T>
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

/** 海の底の層が、長い時間で もち上がって がけに なる(3こま) */
function TochiMochiagaru({ caption }: { caption?: string }) {
  const layers = (x: number, y: number, w: number, h: number) => (
    <g>
      <rect x={x} y={y} width={w} height={h / 3} fill="#e6cf9a" />
      <rect x={x} y={y + h / 3} width={w} height={h / 3} fill="#8f6a4a" />
      <rect x={x} y={y + (2 * h) / 3} width={w} height={h / 3} fill="#c9b79a" />
      <Kai x={x + w / 2} y={y + h / 6 + 4} s={0.7} />
      <rect x={x} y={y} width={w} height={h} fill="none" stroke={INK} strokeWidth={2.2} />
    </g>
  );
  return (
    <Pict w={340} h={250} label="海の底にできた層が、長い長い時間をかけて大きな力でもち上げられ、陸になって、山のがけになる。" caption={caption}>
      {/* 1 海の底 */}
      <T x={8} y={26} hi>うみの そこ</T>
      <rect x={8} y={40} width={96} height={130} fill="#8cc4f0" />
      {layers(8, 110, 96, 60)}
      <T x={8} y={196}>たまる</T>
      {/* 2 もち上がる */}
      <T x={122} y={26} hi>もち上がる</T>
      <rect x={122} y={40} width={96} height={130} fill={SKY} />
      <rect x={122} y={138} width={96} height={32} fill="#c9b79a" />
      {layers(122, 78, 96, 60)}
      <Arrow from={[170, 168]} to={[170, 146]} color={RED} width={5} />
      <T x={122} y={196}>ながい じかん</T>
      {/* 3 がけ */}
      <T x={236} y={26} hi>がけ</T>
      <rect x={236} y={40} width={96} height={130} fill={SKY} />
      {layers(236, 50, 96, 120)}
      <T x={236} y={196}>りく</T>
      <Arrow from={[106, 110]} to={[120, 110]} color={SOFT} width={3} />
      <Arrow from={[220, 110]} to={[234, 110]} color={SOFT} width={3} />
      <T x={8} y={236}>むかしの 海の そこが やまの がけに</T>
    </Pict>
  );
}

/** 火山の ふん火で、火山灰の 層が できる */
function TochiKazan({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={260} label="火山がふん火すると、よう岩が流れ出て、火山灰がふってくる。火山灰は、土地の上につもって、新しい層になる。" caption={caption}>
      <rect x={0} y={0} width={340} height={150} fill={SKY} />
      {/* 地面 */}
      <rect x={0} y={150} width={340} height={30} fill="#c9b79a" />
      <rect x={0} y={180} width={340} height={30} fill="#8f6a4a" />
      <rect x={0} y={210} width={340} height={30} fill="#e6cf9a" />
      {/* 新しい 灰の 層 */}
      <rect x={0} y={142} width={150} height={10} fill="#a5a8b0" />
      {/* 火山 */}
      <path d="M170 150L232 70L256 70L318 150Z" fill="#7a5f4b" stroke={INK} strokeWidth={2} />
      <path d="M232 70L244 86L256 70Z" fill="#e0414f" />
      <path d="M244 72Q232 52 250 40Q240 24 258 10" fill="none" stroke="#6b6e78" strokeWidth={14} strokeLinecap="round" opacity={0.55} />
      <path d="M254 80L268 130L254 128L250 100Z" fill="#f08a3c" />
      {[[40, 40], [70, 70], [100, 50], [120, 95], [60, 110], [140, 120], [90, 130], [150, 60]].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y - 4}L${x + 4} ${y + 3}L${x - 4} ${y + 3}Z`} fill="#5e6068" />
      ))}
      <T x={4} y={22}>かざんばいが ふる</T>
      <T x={4} y={136} to={[20, 147]}>あたらしい そう</T>
      <T x={188} y={34}>ふんか</T>
      <T x={268} y={150} to={[262, 118]}>ようがん</T>
      <T x={4} y={256}>ようがんは どろどろに とけた 岩</T>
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
        <T x={4} y={24}>やじるしは たべられる → たべる</T>
      )}
    </Pict>
  );
}

/** ヨウ素液を つけた 葉の くらべ */
function ShokubutsuHa({ caption }: { caption?: string }) {
  const leaf = (cx: number, cy: number, fill: string) => (
    <g>
      <path d={`M${cx} ${cy + 46}Q${cx - 60} ${cy} ${cx} ${cy - 46}Q${cx + 60} ${cy} ${cx} ${cy + 46}Z`} fill={fill} stroke={INK} strokeWidth={2.5} />
      <path d={`M${cx} ${cy + 44}V${cy - 36}M${cx} ${cy + 6}L${cx - 24} ${cy - 10}M${cx} ${cy + 6}L${cx + 24} ${cy - 10}M${cx} ${cy + 26}L${cx - 20} ${cy + 12}M${cx} ${cy + 26}L${cx + 20} ${cy + 12}`} fill="none" stroke={INK} strokeWidth={1.5} opacity={0.45} />
    </g>
  );
  return (
    <Pict w={340} h={290} label="ヨウ素液をつけた葉を2まい。日光を当てた葉は青むらさき色になり、でんぷんがある。日光をさえぎった葉は色が変わらず、でんぷんがない。" caption={caption}>
      <T x={4} y={24} hi>にっこうを あてた はっぱ</T>
      {leaf(70, 80, "#5b4aa8")}
      <T x={150} y={76} hi>あおむらさき</T>
      <T x={150} y={102}>でんぷんが ある</T>
      <line x1={0} y1={142} x2={340} y2={142} stroke={SOFT} strokeWidth={1} strokeDasharray="4 4" />
      <T x={4} y={168} hi>にっこうを さえぎった はっぱ</T>
      {leaf(70, 224, "#d9e8a8")}
      <T x={150} y={220}>いろが かわらない</T>
      <T x={150} y={246}>でんぷんが ない</T>
    </Pict>
  );
}

/** 色水を すわせた くき(切ると 通り道が 赤く 見える) */
function ShokubutsuIromizu({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={250} label="赤い色水を吸わせた植物。くきを切ると、切り口に赤い点が輪のようにならんでいる。そこが水の通り道。" caption={caption}>
      {/* コップと 植物 */}
      <path d="M30 150H94L88 226H36Z" fill="#fde0e0" stroke={INK} strokeWidth={2.5} />
      <path d="M34 176H90L88 226H36Z" fill="#e0414f" opacity={0.75} />
      <line x1={62} y1={226} x2={62} y2={56} stroke={GREEN} strokeWidth={8} strokeLinecap="round" />
      <path d="M62 96Q22 78 14 90Q26 116 62 106Z" fill="#6fcf8c" stroke={INK} strokeWidth={2} />
      <path d="M62 70Q100 46 114 56Q102 86 62 78Z" fill="#6fcf8c" stroke={INK} strokeWidth={2} />
      <line x1={62} y1={176} x2={62} y2={100} stroke="#e0414f" strokeWidth={3} opacity={0.8} />
      {/* 切り口 */}
      <circle cx={246} cy={130} r={62} fill="#c8efd0" stroke={INK} strokeWidth={2.5} />
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2;
        return <circle key={i} cx={246 + Math.cos(a) * 36} cy={130 + Math.sin(a) * 36} r={6} fill="#e0414f" stroke={INK} strokeWidth={1} />;
      })}
      <Arrow from={[112, 140]} to={[170, 130]} color={SOFT} width={3} />
      <T x={110} y={112}>きって みる</T>
      <T x={4} y={26} to={[56, 200]}>あかい いろみず</T>
      <T x={246} y={228} anchor="middle" to={[246, 168]}>みずの とおり みち</T>
    </Pict>
  );
}

/** まとめ: 日光で でんぷんを つくり、水が くきを 通る */
function ShokubutsuMatome({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={270} label="植物のまとめ。葉に日光が当たるとでんぷんができる。根から吸った水は、くきを通って葉へ行き、水蒸気になって出ていく。" caption={caption}>
      <Plant>
        <Arrow from={[132, 214]} to={[132, 130]} color={BLUE} width={5} />
        <circle cx={292} cy={34} r={20} fill={SUN} stroke={INK} strokeWidth={2} />
        <Arrow from={[272, 46]} to={[232, 70]} color={SUN} width={4} />
      </Plant>
      <T x={198} y={246} to={[170, 232]}>根</T>
      <T x={196} y={160} to={[154, 150]}>くき</T>
      <T x={12} y={130} to={[90, 106]}>葉</T>
      <T x={196} y={26}>にっこう</T>
      <T x={4} y={34} hi>はで</T>
      <T x={4} y={58} hi>でんぷんが できる</T>
      <T x={4} y={236} hi>みずが のぼる</T>
    </Pict>
  );
}

/* ================= 人の体 ================= */

/** 食べ物の 通り道。しょうか(とかす)と きゅうしゅう(とり入れる)の 場所 */
function KaradaShouka({ kyuu = true, caption }: { kyuu?: boolean; caption?: string }) {
  return (
    <Pict w={340} h={330} label="食べ物の通り道。口、食道、胃、小腸、大腸、こう門の順。胃と小腸で食べ物がとかされる(消化)。小腸で養分が吸収される。大腸で水分が吸収される。" caption={caption}>
      {/* 口・食道 */}
      <ellipse cx={164} cy={28} rx={22} ry={10} fill="#e0414f" stroke={INK} strokeWidth={2} />
      <path d="M164 38V102" fill="none" stroke="#e39a86" strokeWidth={10} strokeLinecap="round" />
      {/* 胃 */}
      <path d="M144 100Q198 94 208 128Q214 162 178 168Q154 170 150 148Q168 146 170 134Q156 122 144 100Z" fill="#f0a070" stroke={INK} strokeWidth={2} />
      {/* 大腸と小腸 */}
      <path d="M122 274V180H222V274H182V298" fill="none" stroke="#c98a5a" strokeWidth={13} strokeLinejoin="round" />
      <path d="M170 172C130 182 200 194 140 206S200 226 140 236S190 256 150 264" fill="none" stroke="#f6c08a" strokeWidth={9} strokeLinecap="round" />
      <T x={4} y={34} to={[140, 28]}>くち</T>
      <T x={4} y={88} to={[158, 76]}>しょくどう</T>
      <T x={236} y={118} to={[208, 122]}>い</T>
      <T x={236} y={142} hi>しょうか</T>
      <T x={4} y={226} to={[136, 220]}>しょうちょう</T>
      <T x={4} y={252} hi>しょうか</T>
      {kyuu && <T x={4} y={276} hi>きゅうしゅう</T>}
      <T x={236} y={190} to={[224, 196]}>だいちょう</T>
      {kyuu && <T x={236} y={216} hi>すいぶんを</T>}
      {kyuu && <T x={236} y={238} hi>きゅうしゅう</T>}
      <T x={236} y={310} to={[186, 296]}>こうもん</T>
    </Pict>
  );
}

/** ろうそくと 体の にている ところ(同じ 色の しるし) */
function KaradaRosoku({ caption }: { caption?: string }) {
  const marks = (x: number) => (
    <g>
      <rect x={x} y={150} width={14} height={14} rx={3} fill={BLUE} />
      <T x={x + 20} y={164}>さんそを</T>
      <T x={x + 20} y={184}>つかう</T>
      <rect x={x} y={208} width={14} height={14} rx={3} fill="#8e6bd8" />
      <T x={x + 20} y={222}>にさんかたんそ</T>
      <T x={x + 20} y={242}>が できる</T>
    </g>
  );
  return (
    <Pict w={340} h={270} label="ろうそくの火と、わたしたちの体を、左右にならべて、にている所を同じ色のしるしで示す。どちらも、酸素を使い、二酸化炭素ができる。" caption={caption}>
      <T x={16} y={26} hi>ろうそく</T>
      <T x={190} y={26} hi>からだ</T>
      {/* ろうそく */}
      <rect x={60} y={86} width={30} height={52} rx={3} fill="#fff3c4" stroke={INK} strokeWidth={2} />
      <path d="M75 50Q64 68 70 82Q75 86 80 82Q86 68 75 50Z" fill="#f5a623" stroke={INK} strokeWidth={1.8} />
      <line x1={75} y1={84} x2={75} y2={88} stroke={INK} strokeWidth={2} />
      {/* 人 */}
      <circle cx={248} cy={64} r={15} fill="#fde9dc" stroke={INK} strokeWidth={2} />
      <rect x={228} y={82} width={40} height={56} rx={14} fill="#3a6bff" stroke={INK} strokeWidth={2} />
      <line x1={170} y1={40} x2={170} y2={256} stroke={SOFT} strokeWidth={1.2} strokeDasharray="4 4" />
      {marks(8)}
      {marks(180)}
    </Pict>
  );
}

/** 空気を通した つながり: 植物と 動物の あいだを 気体が いききする(上から y0 の 位置に 描く) */
function KuukiPart({ y0 }: { y0: number }) {
  return (
    <g>
      {/* 植物 */}
      <rect x={20} y={y0 + 118} width={96} height={8} rx={3} fill="#a98655" />
      <line x1={68} y1={y0 + 118} x2={68} y2={y0 + 46} stroke={GREEN} strokeWidth={7} strokeLinecap="round" />
      <path d="M68 96Q30 76 22 88Q36 114 68 104Z" transform={`translate(0 ${y0 - 40})`} fill="#6fcf8c" stroke={INK} strokeWidth={2} />
      <path d="M68 78Q104 52 120 62Q108 92 68 86Z" transform={`translate(0 ${y0 - 40})`} fill="#6fcf8c" stroke={INK} strokeWidth={2} />
      <T x={68} y={y0 + 148} anchor="middle">しょくぶつ</T>
      {/* 動物 */}
      <g transform={`translate(0 ${y0 + 6}) scale(0.8)`}>
        <Sagi x={360} y={50} />
      </g>
      <T x={292} y={y0 + 148} anchor="middle">どうぶつ</T>
      {/* 気体 */}
      <T x={170} y={y0 + 52} anchor="middle" hi>さんそ</T>
      <Arrow from={[126, y0 + 64]} to={[214, y0 + 64]} color={BLUE} width={4} />
      <Arrow from={[214, y0 + 100]} to={[126, y0 + 100]} color={RED} width={4} />
      <T x={170} y={y0 + 130} anchor="middle" hi>にさんかたんそ</T>
    </g>
  );
}

function SeibutsuKuuki({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={166} label="空気を通したつながり。植物は酸素を出し、動物はそれを吸う。動物は二酸化炭素を出し、植物はそれを取り入れる。" caption={caption}>
      <KuukiPart y0={0} />
    </Pict>
  );
}

function SeibutsuMatome({ caption }: { caption?: string }) {
  const box = (x: number, a: string, b?: string) => (
    <g>
      <rect x={x} y={34} width={96} height={56} rx={10} fill="#eaf6ff" stroke={INK} strokeWidth={2} />
      <T x={x + 48} y={b ? 58 : 68} anchor="middle">{a}</T>
      {b && <T x={x + 48} y={80} anchor="middle">{b}</T>}
    </g>
  );
  return (
    <Pict w={340} h={304} label="生き物のつながりのまとめ。食べる・食べられるでは、小さな生き物がメダカに、メダカがサギに食べられる。空気を通しては、植物の出す酸素を動物が吸い、動物の出す二酸化炭素を植物が取り入れる。" caption={caption}>
      <T x={4} y={22} hi>たべる・たべられる</T>
      {box(8, "ちいさな", "いきもの")}
      {box(122, "メダカ")}
      {box(236, "サギ")}
      <Arrow from={[106, 62]} to={[120, 62]} color={BLUE} width={4} />
      <Arrow from={[220, 62]} to={[234, 62]} color={BLUE} width={4} />
      <line x1={0} y1={106} x2={340} y2={106} stroke={SOFT} strokeWidth={1} strokeDasharray="4 4" />
      <T x={4} y={134} hi>くうきの つながり</T>
      <KuukiPart y0={140} />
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
    <Pict w={340} h={270} label="植物の水の通り道。根から吸った水が、くきを通って、葉まで上がり、葉から水蒸気になって出ていく。" caption={caption}>
      <Plant>
        <Arrow from={[132, 214]} to={[132, 130]} color={BLUE} width={5} />
        <g fill="none" stroke="#6fb6e6" strokeWidth={3} strokeLinecap="round" strokeDasharray="2 6">
          <path d="M92 90Q80 64 90 44" /><path d="M214 66Q232 44 222 22" />
        </g>
      </Plant>
      <T x={198} y={246} to={[170, 232]}>根</T>
      <T x={196} y={160} to={[154, 150]}>くき</T>
      <T x={12} y={130} to={[90, 106]}>葉</T>
      <T x={236} y={90} to={[216, 70]} hi>すいじょうき</T>
      <T x={4} y={236} hi>みずが のぼる</T>
    </Pict>
  );
}

function ShokubutsuKiko({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={262} label="葉のうらの表面をけんび鏡で見ると、気こうという小さなあながある。水は水蒸気になって、気こうから出ていく。" caption={caption}>
      <rect x={20} y={90} width={300} height={110} rx={10} fill="#a4e0b3" stroke={INK} strokeWidth={2.5} />
      {/* 細ぼう */}
      <g stroke="#5fae78" strokeWidth={2} fill="none">
        {[[60, 125], [60, 170], [118, 110], [118, 160], [250, 118], [250, 170], [300, 140]].map(([x, y], i) => <rect key={i} x={x - 24} y={y - 20} width={48} height={40} rx={10} />)}
      </g>
      {/* 気こう(2つの くちびる形)。小さな あなが いくつも ある */}
      {[[190, 145, 1], [86, 146, 0.55], [284, 156, 0.55], [140, 188, 0.45]].map(([x, y, k]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`}>
          <path d={`M${x - 30} ${y}Q${x} ${y - 36} ${x + 30} ${y}Q${x} ${y - 8} ${x - 30} ${y}Z`} fill="#2f9e5b" stroke={INK} strokeWidth={2 / k} />
          <path d={`M${x - 30} ${y}Q${x} ${y + 36} ${x + 30} ${y}Q${x} ${y + 8} ${x - 30} ${y}Z`} fill="#2f9e5b" stroke={INK} strokeWidth={2 / k} />
        </g>
      ))}
      <g fill="none" stroke="#6fb6e6" strokeWidth={3} strokeLinecap="round" strokeDasharray="2 6"><path d="M180 128Q170 100 182 70" /><path d="M200 128Q212 100 202 70" /></g>
      <T x={214} y={70} hi>すいじょうき</T>
      <Arrow from={[190, 112]} to={[190, 60]} color="#6fb6e6" width={4} />
      <T x={214} y={226} to={[200, 156]}>きこう</T>
      <T x={20} y={250}>ちいさな あなが たくさん ある</T>
      <T x={20} y={30}>けんびきょうで みた はの うら</T>
    </Pict>
  );
}

export const E6 = {
  "tsuki-ichi": TsukiIchi,
  "tsuki-ichi-3": (p: { caption?: string }) => <TsukiIchi show={[0, 2, 4]} {...p} />,
  "tsuki-ichi-man": (p: { caption?: string }) => <TsukiIchi show={[4]} {...p} />,
  "tsuki-ichi-shin": (p: { caption?: string }) => <TsukiIchi show={[0]} {...p} />,
  "tsuki-ball": TsukiBall,
  "tsuki-hiru": TsukiHiru,
  "tsuki-junban": TsukiJunban,
  "tsuki-yuugata": TsukiYuugata,
  "teko-mittsu": TekoMittsu,
  "teko-ugoki": TekoUgoki,
  "teko-tsuriai": TekoTsuriai,
  "teko-hasami": TekoHasami,
  "teko-hasami-nemoto": TekoHasamiNemoto,
  "teko-mittsu-shi": (p: { caption?: string }) => <TekoMittsu hi="shi" {...p} />,
  "teko-mittsu-riki": (p: { caption?: string }) => <TekoMittsu hi="riki" {...p} />,
  "teko-mittsu-sayou": (p: { caption?: string }) => <TekoMittsu hi="sayou" {...p} />,
  "teko-seesaw": TekoSeesaw,
  "denki-hatsuden": DenkiHatsuden,
  "denki-conden": DenkiConden,
  "denki-led": DenkiLed,
  "suiyoueki-litmus": SuiyouekiLitmus,
  "suiyoueki-sansei": SuiyouekiSansei,
  "suiyoueki-alkali": SuiyouekiAlkali,
  "suiyoueki-chusei": SuiyouekiChusei,
  "suiyoueki-tansan": SuiyouekiTansan,
  "suiyoueki-tsukeru": SuiyouekiTsukeru,
  "suiyoueki-kinzoku": SuiyouekiKinzoku,
  "suiyoueki-sentaku": SuiyouekiSentaku,
  "suiyoueki-kagu": SuiyouekiKagu,
  "nenshou-kenchi": NenshouKenchi,
  "nenshou-sekkai": NenshouSekkai,
  "tochi-chisou": TochiChisou,
  "tochi-so": (p: { caption?: string }) => <TochiChisou show="so" {...p} />,
  "tochi-tsubu-ookisa": (p: { caption?: string }) => <TochiChisou show="tsubu" {...p} />,
  "tochi-mochiagaru": TochiMochiagaru,
  "tochi-kazan": TochiKazan,
  "tochi-dekikata": TochiDekikata,
  "tochi-kasanaru": TochiKasanaru,
  "tochi-tsubu": TochiTsubu,
  "tochi-kaseki": TochiKaseki,
  "tochi-danso": TochiDanso,
  "seibutsu-mizu": (p: { caption?: string }) => <Mizu {...p} />,
  "seibutsu-inai": (p: { caption?: string }) => <Mizu gone {...p} />,
  "karada-shouka": KaradaShouka,
  "karada-shouka-1": (p: { caption?: string }) => <KaradaShouka kyuu={false} {...p} />,
  "karada-rosoku": KaradaRosoku,
  "seibutsu-kuuki": SeibutsuKuuki,
  "seibutsu-matome": SeibutsuMatome,
  "shokubutsu-mizu": ShokubutsuMizu,
  "shokubutsu-ha": ShokubutsuHa,
  "shokubutsu-iromizu": ShokubutsuIromizu,
  "shokubutsu-matome": ShokubutsuMatome,
  "shokubutsu-kiko": ShokubutsuKiko,
};
