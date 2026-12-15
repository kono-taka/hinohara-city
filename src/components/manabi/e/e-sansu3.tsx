import type { ReactNode } from "react";
import { Pict, Arrow, INK, SOFT, RED, BLUE, GREEN, YELLOW } from "./kit";

/*
 * 3年 算数の 名前を指した絵。id は「単元の頭文字-何の絵か」。字は ふりがなが 出ないので ひらがな(数・単位・記号は そのまま)。
 * 字の大きさは 16 いじょう。書き方は e3.tsx と kit.tsx を見る。
 */

const PINK = "#ff7a93";
const ORANGE = "#f59a3a";
const PURPLE = "#8a5cf6";
const PALE = "#eef3ff";
const PAPER = "#fffdf5";
const WOOD = "#e8c98f";
const RB = [BLUE, GREEN, ORANGE, PURPLE, PINK];

function Txt({ x, y, anchor = "middle", color = INK, size = 16, children }: { x: number; y: number; anchor?: "start" | "middle" | "end"; color?: string; size?: number; children: ReactNode }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={900} fill={color} stroke="#fff" strokeWidth={4} paintOrder="stroke">
      {children}
    </text>
  );
}

/** 指す線と点 */
function Pt({ from, to, color = INK }: { from: [number, number]; to: [number, number]; color?: string }) {
  return (
    <g>
      <line x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} stroke={color} strokeWidth={1.6} />
      <circle cx={to[0]} cy={to[1]} r={3} fill={color} />
    </g>
  );
}

/** ●を 格子に ならべる。(x,y) は 左上の まん中 */
function Balls({ x, y, n, cols, gap = 24, r = 9, fill = YELLOW, fills }: { x: number; y: number; n: number; cols: number; gap?: number; r?: number; fill?: string; fills?: string[] }) {
  return (
    <g>
      {Array.from({ length: n }, (_, i) => (
        <circle key={i} cx={x + (i % cols) * gap} cy={y + Math.floor(i / cols) * gap} r={r} fill={fills ? fills[i] : fill} stroke={INK} strokeWidth={1.6} />
      ))}
    </g>
  );
}

function Sara({ x, y, rx = 34 }: { x: number; y: number; rx?: number }) {
  return <ellipse cx={x} cy={y} rx={rx} ry={rx * 0.34} fill="#fff" stroke={INK} strokeWidth={2} />;
}

/** かご */
function Kago({ x, y, w = 110, h = 64 }: { x: number; y: number; w?: number; h?: number }) {
  return <path d={`M${x - w / 2} ${y}L${x + w / 2} ${y}L${x + w / 2 - 14} ${y + h}L${x - w / 2 + 14} ${y + h}Z`} fill={WOOD} stroke={INK} strokeWidth={2.2} />;
}

/** 時計(長いはり・みじかいはり)。arc=[m1,m2] は 長いはりが 動いた 所(m1→m2 に 右まわり) */
function Clock({ cx, cy, r = 34, h, m, arc, color = RED }: { cx: number; cy: number; r?: number; h: number; m: number; arc?: [number, number]; color?: string }) {
  const pt = (deg: number, len: number): [number, number] => [cx + len * Math.sin((deg * Math.PI) / 180), cy - len * Math.cos((deg * Math.PI) / 180)];
  const ha = ((h % 12) + m / 60) * 30;
  const ma = m * 6;
  let arcEl: ReactNode = null;
  if (arc) {
    const a1 = arc[0] * 6;
    let a2 = arc[1] * 6;
    if (a2 <= a1) a2 += 360;
    const [x1, y1] = pt(a1, r - 7);
    const [x2, y2] = pt(a2, r - 7);
    arcEl = <path d={`M${x1} ${y1}A${r - 7} ${r - 7} 0 ${a2 - a1 > 180 ? 1 : 0} 1 ${x2} ${y2}`} fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" opacity={0.75} />;
  }
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#fff" stroke={INK} strokeWidth={2.4} />
      {Array.from({ length: 12 }, (_, i) => {
        const [a, b] = pt(i * 30, r - 3);
        const [c, d] = pt(i * 30, r - 9);
        return <line key={i} x1={a} y1={b} x2={c} y2={d} stroke={INK} strokeWidth={i % 3 === 0 ? 2.4 : 1.2} />;
      })}
      {arcEl}
      <line x1={cx} y1={cy} x2={pt(ha, r * 0.5)[0]} y2={pt(ha, r * 0.5)[1]} stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <line x1={cx} y1={cy} x2={pt(ma, r * 0.82)[0]} y2={pt(ma, r * 0.82)[1]} stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={2.6} fill={INK} />
    </g>
  );
}

/* ================= 1 かけ算の きまり ================= */

function KkKago({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={214} label="3点の かごには 玉が 1こも 入って いない。1こ 0円の おまけが 5こ ある。" caption={caption}>
      <Txt x={90} y={26}>3点の かご</Txt>
      <Kago x={90} y={44} />
      <Txt x={90} y={92} size={16} color={SOFT}>からっぽ</Txt>
      <Txt x={90} y={146}>3点が 0こ分</Txt>
      <Txt x={90} y={176} size={22}>3×0=0</Txt>
      <Txt x={250} y={26}>1こ 0円の おまけ</Txt>
      {[0, 1, 2, 3, 4].map((i) => <g key={i}><circle cx={190 + i * 30} cy={78} r={13} fill={ORANGE} stroke={INK} strokeWidth={1.6} /><text x={190 + i * 30} y={84} textAnchor="middle" fontSize={16} fontWeight={900} fill={INK}>0</text></g>)}
      <Txt x={250} y={116} size={16} color={SOFT}>おまけが 5こ</Txt>
      <Txt x={250} y={146}>0円が 5こ分</Txt>
      <Txt x={250} y={176} size={22}>0×5=0</Txt>
    </Pict>
  );
}

function KkToru({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={232} label="6この ならびが 5れつ。いちばん下の 1れつを とると、4れつに なる。" caption={caption}>
      {Array.from({ length: 5 }, (_, row) => (
        <Balls key={row} x={80} y={28 + row * 32} n={6} cols={6} gap={32} r={11} fill={row === 4 ? "#fff" : BLUE} />
      ))}
      <rect x={58} y={134} width={214} height={36} rx={10} fill="none" stroke={RED} strokeWidth={2.4} strokeDasharray="6 5" />
      <Txt x={296} y={158} color={RED} size={16}>とる</Txt>
      <Txt x={10} y={80} anchor="start" size={16}>のこり</Txt>
      <Txt x={10} y={100} anchor="start" size={16}>4れつ</Txt>
      <Txt x={170} y={204} size={18}>6×5=30 から 6を とると 6×4</Txt>
    </Pict>
  );
}

function KkJuu({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={170} label="10こずつの れつが 3れつ。10が 3つで 10×3。" caption={caption}>
      {[0, 1, 2].map((row) => <Balls key={row} x={60} y={24 + row * 32} n={10} cols={10} gap={24} r={10} fill={BLUE} />)}
      <Txt x={170} y={136} size={18}>10が 3つ分で 10×3</Txt>
    </Pict>
  );
}

function Kk12x4({ caption }: { caption?: string }) {
  const fills = Array.from({ length: 12 }, (_, i) => (i < 10 ? BLUE : ORANGE));
  return (
    <Pict w={340} h={240} label="12こずつの れつが 4れつ。12を 10と 2に わけると、10×4と 2×4に なる。" caption={caption}>
      <Txt x={170} y={22} size={16}>12こが 4れつ</Txt>
      {[0, 1, 2, 3].map((row) => <Balls key={row} x={30} y={50 + row * 26} n={12} cols={12} gap={24} r={9} fills={fills} />)}
      <path d="M21 150V158H245V150" fill="none" stroke={BLUE} strokeWidth={2.4} />
      <path d="M255 150V158H299V150" fill="none" stroke={ORANGE} strokeWidth={2.4} />
      <Txt x={133} y={182} color={BLUE} size={18}>10×4=40</Txt>
      <Txt x={277} y={182} color={ORANGE} size={18}>2×4=8</Txt>
      <Txt x={170} y={222} size={20}>あわせて 40+8=48</Txt>
    </Pict>
  );
}

/* ================= 2 時こくと 時間 ================= */

function JkHajime({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={170} label="9時40分と 10時20分の とけい。長いはりが 動いた 所に 色が ついている。" caption={caption}>
      <Clock cx={80} cy={70} r={50} h={9} m={40} />
      <Clock cx={260} cy={70} r={50} h={10} m={20} arc={[40, 20]} />
      <Arrow from={[142, 70]} to={[198, 70]} color={BLUE} />
      <Txt x={80} y={144}>いえを でた 9:40</Txt>
      <Txt x={260} y={144}>公園に ついた 10:20</Txt>
    </Pict>
  );
}

function JkSen({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={216} label="9時40分から 10時までと、10時から 10時20分まで。ちょうどの10時で 区切ると、どちらも 20分。" caption={caption}>
      <Clock cx={56} cy={50} r={40} h={9} m={40} />
      <Clock cx={170} cy={50} r={40} h={10} m={0} arc={[40, 0]} color={RED} />
      <Clock cx={284} cy={50} r={40} h={10} m={20} arc={[0, 20]} color={BLUE} />
      <line x1={56} y1={142} x2={284} y2={142} stroke={INK} strokeWidth={3} />
      {[56, 170, 284].map((x, i) => <circle key={x} cx={x} cy={142} r={6} fill={i === 1 ? RED : INK} />)}
      <Txt x={56} y={174}>9:40</Txt>
      <Txt x={170} y={174} color={RED}>10:00</Txt>
      <Txt x={284} y={174}>10:20</Txt>
      <Txt x={113} y={130} color={RED}>20分</Txt>
      <Txt x={227} y={130} color={BLUE}>20分</Txt>
      <Txt x={170} y={206} size={17}>ちょうどの 10:00で 区切る</Txt>
    </Pict>
  );
}

function JkSusumeru({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={150} label="2時45分から 15分すすめて 3時。3時から 15分すすめて 3時15分。" caption={caption}>
      <Clock cx={56} cy={50} r={40} h={2} m={45} />
      <Clock cx={170} cy={50} r={40} h={3} m={0} arc={[45, 0]} />
      <Clock cx={284} cy={50} r={40} h={3} m={15} arc={[0, 15]} color={BLUE} />
      <Arrow from={[100, 50]} to={[124, 50]} color={RED} />
      <Arrow from={[214, 50]} to={[238, 50]} color={BLUE} />
      <Txt x={56} y={120}>2:45</Txt>
      <Txt x={170} y={120}>3:00</Txt>
      <Txt x={284} y={120}>3:15</Txt>
      <Txt x={113} y={144} color={RED}>15分</Txt>
      <Txt x={227} y={144} color={BLUE}>15分</Txt>
    </Pict>
  );
}

function JkModosu({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={150} label="1時15分から 15分もどって 1時。そこから 15分もどって 12時45分。" caption={caption}>
      <Clock cx={56} cy={50} r={40} h={12} m={45} arc={[45, 0]} color={BLUE} />
      <Clock cx={170} cy={50} r={40} h={1} m={0} arc={[0, 15]} />
      <Clock cx={284} cy={50} r={40} h={1} m={15} />
      <Arrow from={[238, 50]} to={[214, 50]} color={RED} />
      <Arrow from={[124, 50]} to={[100, 50]} color={BLUE} />
      <Txt x={56} y={120}>12:45</Txt>
      <Txt x={170} y={120}>1:00</Txt>
      <Txt x={284} y={120}>1:15</Txt>
      <Txt x={113} y={144} color={BLUE}>15分前</Txt>
      <Txt x={227} y={144} color={RED}>15分前</Txt>
    </Pict>
  );
}

function JkByou({ caption }: { caption?: string }) {
  const cx = 100;
  const cy = 108;
  const r = 84;
  const pt = (deg: number, len: number): [number, number] => [cx + len * Math.sin((deg * Math.PI) / 180), cy - len * Math.cos((deg * Math.PI) / 180)];
  return (
    <Pict w={340} h={216} label="秒はりの ある とけい。秒はりが 1まわりすると 60秒で、長いはりが 1めもり(1分)すすむ。" caption={caption}>
      <circle cx={cx} cy={cy} r={r} fill="#fff" stroke={INK} strokeWidth={3} />
      {Array.from({ length: 60 }, (_, i) => {
        const [a, b] = pt(i * 6, r - 2);
        const [c, d] = pt(i * 6, r - (i % 5 === 0 ? 11 : 6));
        return <line key={i} x1={a} y1={b} x2={c} y2={d} stroke={INK} strokeWidth={i % 5 === 0 ? 2.2 : 1} />;
      })}
      {[12, 3, 6, 9].map((n) => {
        const [x, y] = pt((n % 12) * 30, r - 26);
        return <text key={n} x={x} y={y + 6} textAnchor="middle" fontSize={18} fontWeight={900} fill={INK}>{n}</text>;
      })}
      <line x1={cx} y1={cy} x2={pt(0, r - 20)[0]} y2={pt(0, r - 20)[1]} stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <line x1={cx} y1={cy} x2={pt(120, r - 14)[0]} y2={pt(120, r - 14)[1]} stroke={RED} strokeWidth={2.6} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={4} fill={RED} />
      <Pt from={[262, 42]} to={[pt(0, r - 20)[0] + 1, pt(0, r - 20)[1] + 4]} />
      <Txt x={200} y={34} anchor="start">ながい はり</Txt>
      <Pt from={[262, 172]} to={[pt(120, r - 22)[0], pt(120, r - 22)[1]]} color={RED} />
      <Txt x={196} y={184} anchor="start" color={RED}>びょうはり</Txt>
      <Txt x={206} y={98} anchor="start">びょうはりが</Txt>
      <Txt x={206} y={120} anchor="start">1まわり すると</Txt>
      <Txt x={206} y={142} anchor="start" color={RED}>60秒=1分</Txt>
    </Pict>
  );
}

/* ================= 3 わり算 ================= */

function WzSara({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={246} label="3人の おさらに、あめを 4こずつ。12÷3=4。12は ぜんぶの あめ、3は 人数、4は 1人分。" caption={caption}>
      {["Aさん", "Bさん", "Cさん"].map((n, i) => {
        const x = 62 + i * 108;
        return (
          <g key={n}>
            <Txt x={x} y={26}>{n}</Txt>
            <Sara x={x} y={124} rx={42} />
            <Balls x={x - 12} y={86} n={4} cols={2} gap={24} r={10} fill={YELLOW} />
          </g>
        );
      })}
      <Txt x={170} y={186} size={30}>12 ÷ 3 = 4</Txt>
      <Pt from={[92, 220]} to={[96, 203]} />
      <Txt x={92} y={238}>あめ ぜんぶ</Txt>
      <Txt x={192} y={238}>人数</Txt>
      <Pt from={[192, 222]} to={[183, 203]} />
      <Txt x={284} y={238}>1人分</Txt>
      <Pt from={[284, 222]} to={[270, 203]} />
    </Pict>
  );
}

function WzKubaru({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={280} label="3人に 1こずつ くばるのを 4回。1回で 3こ へる。4回で 3×4=12。" caption={caption}>
      <Txt x={170} y={22}>3人に 1こずつ くばる</Txt>
      {[0, 1, 2].map((p) => <Sara key={p} x={150 + p * 76} y={196} rx={32} />)}
      {[0, 1, 2, 3].map((round) => (
        <g key={round}>
          <Txt x={10} y={184 - round * 28} anchor="start" color={RB[round]}>{`${round + 1}回め`}</Txt>
          {[0, 1, 2].map((p) => <circle key={p} cx={150 + p * 76} cy={178 - round * 28} r={11} fill={RB[round]} stroke={INK} strokeWidth={1.6} />)}
        </g>
      ))}
      <Txt x={170} y={236} size={22}>3×4=12</Txt>
      <Txt x={170} y={268} size={22}>12 ÷ 3 = 4</Txt>
      <Pt from={[196, 248]} to={[170, 258]} />
      <Txt x={262} y={246} anchor="start" color={RED}>わる数</Txt>
    </Pict>
  );
}

function WzHikaku({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={290} label="12÷3=4 には 2つの 場面が ある。3人に 分けると 1人 4こ。3こずつ 分けると 4人に 分けられる。" caption={caption}>
      <Txt x={10} y={22} anchor="start">3人で 分ける</Txt>
      {[0, 1, 2].map((p) => (
        <g key={p}>
          <Sara x={50 + p * 76} y={104} rx={32} />
          <Balls x={38 + p * 76} y={64} n={4} cols={2} gap={24} r={10} />
        </g>
      ))}
      <Txt x={286} y={72} size={18}>12÷3=4</Txt>
      <Txt x={286} y={96} size={18} color={RED}>1人 4こ</Txt>
      <line x1={10} y1={130} x2={330} y2={130} stroke={SOFT} strokeWidth={1.2} strokeDasharray="4 5" />
      <Txt x={10} y={156} anchor="start">3こずつ 分ける</Txt>
      {[0, 1, 2, 3].map((p) => (
        <g key={p}>
          <Sara x={36 + p * 58} y={240} rx={26} />
          <Balls x={26 + p * 58} y={206} n={3} cols={2} gap={20} r={8} />
        </g>
      ))}
      <Txt x={286} y={198} size={18}>12÷3=4</Txt>
      <Txt x={286} y={222} size={18} color={RED}>4人に</Txt>
      <Txt x={286} y={244} size={18} color={RED}>分けられる</Txt>
    </Pict>
  );
}

function WzIchi({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={290} label="6÷6=1 は 6人に 1こずつ。6÷1=6 は 1人で 6こ ぜんぶ。" caption={caption}>
      <Txt x={10} y={22} anchor="start">6こを 6人で 分ける</Txt>
      {[0, 1, 2, 3, 4, 5].map((p) => (
        <g key={p}>
          <Sara x={30 + p * 56} y={90} rx={24} />
          <circle cx={30 + p * 56} cy={72} r={10} fill={YELLOW} stroke={INK} strokeWidth={1.6} />
        </g>
      ))}
      <Txt x={170} y={128} size={20}>6÷6=1(1人 1こ)</Txt>
      <line x1={10} y1={146} x2={330} y2={146} stroke={SOFT} strokeWidth={1.2} strokeDasharray="4 5" />
      <Txt x={10} y={172} anchor="start">6こを 1人で ぜんぶ</Txt>
      <Sara x={170} y={244} rx={52} />
      <Balls x={125} y={206} n={6} cols={3} gap={22} r={10} />
      <Txt x={170} y={284} size={20}>6÷1=6(1人 6こ)</Txt>
    </Pict>
  );
}

function WzZero({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={150} label="0÷3=0。分ける ものが 1こも ないので、3人とも 0こ。" caption={caption}>
      <Txt x={170} y={22}>分ける あめは 0こ</Txt>
      {[0, 1, 2].map((p) => <Sara key={p} x={60 + p * 110} y={78} rx={38} />)}
      <Txt x={170} y={134} size={20}>0÷3=0(1人 0こ)</Txt>
    </Pict>
  );
}


/* ================= 4 たし算と ひき算の ひっ算 ================= */

/** ひき算の ひっ算の 位ごとの 数。orig=ひかれる数、cross=線で けす、neu=かきかえた 数、sub=ひく数、ans=答え */
function Hiki({ orig, cross, neu, sub, ans, names }: { orig: string[]; cross: boolean[]; neu: string[]; sub: string[]; ans: string[]; names: string[] }) {
  const k = orig.length;
  const xs = orig.map((_, i) => 170 + (i - (k - 1) / 2) * 70);
  return (
    <g>
      {xs.map((x, i) => (
        <g key={i}>
          <Txt x={x} y={24} size={16} color={SOFT}>{names[i]}</Txt>
          <text x={x} y={66} textAnchor="middle" fontSize={22} fontWeight={900} fill={RED}>{neu[i]}</text>
          <text x={x} y={110} textAnchor="middle" fontSize={30} fontWeight={900} fill={INK}>{orig[i]}</text>
          {cross[i] && <line x1={x - 14} y1={118} x2={x + 14} y2={84} stroke={RED} strokeWidth={3} />}
          <text x={x} y={152} textAnchor="middle" fontSize={30} fontWeight={900} fill={INK}>{sub[i]}</text>
          <text x={x} y={200} textAnchor="middle" fontSize={30} fontWeight={900} fill={BLUE}>{ans[i]}</text>
        </g>
      ))}
      <text x={xs[0] - 52} y={152} textAnchor="middle" fontSize={30} fontWeight={900} fill={INK}>−</text>
      <line x1={xs[0] - 40} y1={164} x2={xs[k - 1] + 36} y2={164} stroke={INK} strokeWidth={3} />
    </g>
  );
}

function HsKari({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={290} label="403−157。百の位から 1かりて 十の位は 10。十の位から 1かりて 一の位は 13、十の位は 9。" caption={caption}>
      <Hiki orig={["4", "0", "3"]} cross={[true, true, false]} neu={["3", "9", "13"]} sub={["1", "5", "7"]} ans={["2", "4", "6"]} names={["ひゃく", "じゅう", "いち"]} />
      <Txt x={170} y={236} size={17} anchor="middle">① 百の位から 1かりて、十の位は 10</Txt>
      <Txt x={170} y={262} size={17} anchor="middle">② 十の位から 1かりて、一は 13、十は 9</Txt>
    </Pict>
  );
}

function HsKari2({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={290} label="700−248。百の位から 1かりて 十の位は 10。十の位から 1かりて 一の位は 10、十の位は 9。" caption={caption}>
      <Hiki orig={["7", "0", "0"]} cross={[true, true, true]} neu={["6", "9", "10"]} sub={["2", "4", "8"]} ans={["4", "5", "2"]} names={["ひゃく", "じゅう", "いち"]} />
      <Txt x={170} y={236} size={17}>① 百の位から 1かりて、十の位は 10</Txt>
      <Txt x={170} y={262} size={17}>② 十の位から 1かりて、一は 10、十は 9</Txt>
    </Pict>
  );
}

function HsTashikame({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={236} label="631−284=347 を 347+284 で たしかめると 631 に もどる。631が ひかれる数、284が ひく数、347が 答え。" caption={caption}>
      <Txt x={170} y={30} size={30}>631 − 284 = 347</Txt>
      <Pt from={[84, 62]} to={[84, 42]} />
      <Txt x={84} y={80}>ひかれる数</Txt>
      <Pt from={[170, 62]} to={[168, 42]} />
      <Txt x={170} y={104}>ひく数</Txt>
      <Pt from={[262, 62]} to={[262, 42]} />
      <Txt x={262} y={80}>答え</Txt>
      <Arrow from={[170, 118]} to={[170, 146]} color={RED} />
      <Txt x={170} y={188} size={30} color={RED}>347 + 284 = 631</Txt>
      <Txt x={170} y={222} size={17}>たして もとの 631に もどれば せいかい</Txt>
    </Pict>
  );
}

/* ================= 5 長い 長さ(km) ================= */

function KmIchi({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={188} label="100mの ならびが 10こ分で 1km=1000m。歩くと 15分くらい。" caption={caption}>
      {Array.from({ length: 10 }, (_, i) => <rect key={i} x={20 + i * 30} y={70} width={30} height={30} fill={i % 2 ? "#cfe3ff" : "#a9c9ff"} stroke={INK} strokeWidth={1.6} />)}
      <path d="M20 62V54H320V62" fill="none" stroke={RED} strokeWidth={2.4} />
      <Txt x={170} y={42} color={RED} size={18}>1km=1000m</Txt>
      <Pt from={[60, 126]} to={[50, 102]} />
      <Txt x={60} y={146} size={16}>1こ 100m</Txt>
      <Txt x={20} y={176} anchor="start" size={18}>スタート</Txt>
      <Txt x={320} y={176} anchor="end" size={18}>ゴール</Txt>
      <Txt x={170} y={176} size={17} color={BLUE}>歩くと 15分くらい</Txt>
    </Pict>
  );
}

function KmMichi({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={300} label="上から 見た 地図。家から 学校まで、まがった 道は 600mと 800mで 道のりは 1400m。まっすぐに はかると きょりは 1km。" caption={caption}>
      <rect x={4} y={4} width={332} height={292} rx={14} fill="#e5f5dc" />
      <polyline points="50,262 200,262 200,62" fill="none" stroke="#b9b9c4" strokeWidth={16} strokeLinejoin="round" strokeLinecap="round" />
      <polyline points="50,262 200,262 200,62" fill="none" stroke="#fff" strokeWidth={2} strokeDasharray="8 8" />
      <line x1={50} y1={262} x2={200} y2={62} stroke={RED} strokeWidth={3.4} strokeDasharray="3 7" strokeLinecap="round" />
      <rect x={32} y={254} width={36} height={26} fill={ORANGE} stroke={INK} strokeWidth={2} />
      <path d="M28 254L50 234L72 254Z" fill={RED} stroke={INK} strokeWidth={2} />
      <rect x={184} y={30} width={44} height={30} fill="#ffe08a" stroke={INK} strokeWidth={2} />
      <line x1={206} y1={30} x2={206} y2={12} stroke={INK} strokeWidth={2} />
      <path d="M206 12L222 18L206 24Z" fill={RED} />
      <Txt x={50} y={296} size={16}>いえ</Txt>
      <Txt x={254} y={52} anchor="start" size={16}>がっこう</Txt>
      <Txt x={126} y={288} color={BLUE} size={17}>600m</Txt>
      <Txt x={214} y={170} anchor="start" color={BLUE} size={17}>800m</Txt>
      <Txt x={32} y={140} anchor="start" color={RED} size={17}>きょり</Txt>
      <Txt x={32} y={162} anchor="start" color={RED} size={17}>1km</Txt>
      <Txt x={214} y={196} anchor="start" size={16}>道のり</Txt>
      <Txt x={214} y={218} anchor="start" size={18}>600+800</Txt>
      <Txt x={214} y={240} anchor="start" size={18}>=1400m</Txt>
    </Pict>
  );
}

function KmMaki({ caption }: { caption?: string }) {
  const nums = [0, 10, 20, 30, 40];
  return (
    <Pict w={340} h={204} label="まきじゃく。はしの 金具から 少し はなれた 所に 0の めもりが ある。" caption={caption}>
      <circle cx={48} cy={92} r={40} fill="#ffd36a" stroke={INK} strokeWidth={2.4} />
      <circle cx={48} cy={92} r={14} fill="#fff" stroke={INK} strokeWidth={2} />
      <rect x={86} y={66} width={238} height={44} fill="#fff7cf" stroke={INK} strokeWidth={2.2} />
      <rect x={78} y={66} width={16} height={44} fill="#9aa3b5" stroke={INK} strokeWidth={2} />
      {nums.map((n, i) => {
        const x = 112 + i * 52;
        return (
          <g key={n}>
            <line x1={x} y1={66} x2={x} y2={90} stroke={INK} strokeWidth={2.4} />
            <text x={x} y={108} textAnchor="middle" fontSize={19} fontWeight={900} fill={n === 0 ? RED : INK}>{n}</text>
            {i < 4 && <line x1={x + 26} y1={66} x2={x + 26} y2={80} stroke={INK} strokeWidth={1.4} />}
          </g>
        );
      })}
      <Pt from={[70, 150]} to={[86, 112]} />
      <Txt x={20} y={170} anchor="start">はしの 金具</Txt>
      <Pt from={[190, 150]} to={[113, 94]} color={RED} />
      <Txt x={150} y={170} anchor="start" color={RED}>0の めもり</Txt>
      <Txt x={150} y={192} anchor="start" size={17} color={RED}>(はしでは ない)</Txt>
      <Txt x={200} y={44} size={16} color={SOFT}>数は cm</Txt>
    </Pict>
  );
}

/* ================= 6 あまりの ある わり算 ================= */

function AmSara({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={236} label="3人の おさらに 4こずつ くばると、2こ あまる。14÷3=4あまり2。" caption={caption}>
      {["Aさん", "Bさん", "Cさん"].map((n, i) => {
        const x = 50 + i * 84;
        return (
          <g key={n}>
            <Txt x={x} y={26} size={16}>{n}</Txt>
            <Sara x={x} y={124} rx={36} />
            <Balls x={x - 11} y={88} n={4} cols={2} gap={22} r={9} />
          </g>
        );
      })}
      <circle cx={304} cy={102} r={30} fill="none" stroke={RED} strokeWidth={2.4} strokeDasharray="5 5" />
      <Balls x={294} y={102} n={2} cols={2} gap={20} r={9} fill={PINK} />
      <Txt x={304} y={26} color={RED}>あまり</Txt>
      <Txt x={304} y={152} color={RED}>2こ</Txt>
      <Txt x={170} y={206} size={26}>14 ÷ 3 = 4 あまり 2</Txt>
    </Pict>
  );
}

function AmTashikame({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={266} label="3人に 4こずつ くばって 2こ あまる。3×4+2=14。" caption={caption}>
      {[0, 1, 2].map((i) => {
        const x = 50 + i * 84;
        return (
          <g key={i}>
            <Sara x={x} y={92} rx={36} />
            <Balls x={x - 11} y={56} n={4} cols={2} gap={22} r={9} fill={GREEN} />
          </g>
        );
      })}
      <circle cx={304} cy={70} r={28} fill="none" stroke={RED} strokeWidth={2.4} strokeDasharray="5 5" />
      <Balls x={294} y={70} n={2} cols={2} gap={20} r={9} fill={RED} />
      <Txt x={50} y={26} size={16} color={BLUE}>3人</Txt>
      <Txt x={304} y={26} size={16} color={RED}>あまり</Txt>
      {[["3", 62, BLUE], ["×", 100, INK], ["4", 138, GREEN], ["+", 176, INK], ["2", 214, RED], ["=", 252, INK], ["14", 298, INK]].map(([t, x, c]) => (
        <Txt key={String(x)} x={Number(x)} y={172} size={34} color={String(c)}>{String(t)}</Txt>
      ))}
      <Txt x={62} y={206} color={BLUE}>人数</Txt>
      <Txt x={138} y={206} color={GREEN}>1人分</Txt>
      <Txt x={214} y={206} color={RED}>あまり</Txt>
      <Txt x={298} y={206}>ぜんぶ</Txt>
      <Txt x={170} y={248} size={17}>わる数 × 答え + あまり = わられる数</Txt>
    </Pict>
  );
}

function Kuruma({ x, y, n, last }: { x: number; y: number; n: number; last?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={98} height={46} rx={12} fill={last ? "#ffe3e3" : "#dff1ff"} stroke={last ? RED : INK} strokeWidth={last ? 3 : 2} />
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={x + 17 + i * 21} cy={y + 20} r={8} fill={i < n ? YELLOW : "#fff"} stroke={i < n ? INK : SOFT} strokeWidth={1.6} strokeDasharray={i < n ? undefined : "3 3"} />)}
      <circle cx={x + 24} cy={y + 50} r={8} fill={INK} />
      <circle cx={x + 74} cy={y + 50} r={8} fill={INK} />
    </g>
  );
}

function AmKuruma({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={330} label="子ども23人が 4人のりの 車に のる。4人ずつで 5台、のこりの 3人の ために もう1台。ぜんぶで 6台。" caption={caption}>
      <Txt x={170} y={22} size={16}>子ども 23人。1台に 4人</Txt>
      {[0, 1, 2, 3, 4, 5].map((i) => <Kuruma key={i} x={10 + (i % 3) * 112} y={44 + Math.floor(i / 3) * 84} n={i === 5 ? 3 : 4} last={i === 5} />)}
      <Txt x={170} y={222} size={17}>23÷4=5あまり3</Txt>
      <Txt x={170} y={250} size={17}>5台は 4人ずつ。のこりの 3人も</Txt>
      <Txt x={170} y={274} size={17} color={RED}>のるので、もう1台 ふやす</Txt>
      <Txt x={170} y={298} size={17} color={RED}>ぜんぶで 6台</Txt>
    </Pict>
  );
}

function Fukuro({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x} y={y} width={98} height={52} rx={12} fill="#fff3d6" stroke={INK} strokeWidth={2} />
      <Balls x={x + 22} y={y + 26} n={3} cols={3} gap={27} r={10} />
    </g>
  );
}

function AmFukuro({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={330} label="ボール20こを 1ふくろに 3こずつ。6ふくろ できて、2こは あまる。あまりの 2こでは ふくろは できない。" caption={caption}>
      {[0, 1, 2, 3, 4, 5].map((i) => <Fukuro key={i} x={10 + (i % 3) * 112} y={14 + Math.floor(i / 3) * 70} />)}
      <Balls x={140} y={190} n={2} cols={2} gap={30} r={10} fill={PINK} />
      <rect x={116} y={168} width={108} height={44} rx={22} fill="none" stroke={RED} strokeWidth={2.4} strokeDasharray="5 5" />
      <Txt x={170} y={238} color={RED} size={17}>あまりの 2こ(ふくろに ならない)</Txt>
      <Txt x={170} y={274} size={17}>20÷3=6あまり2</Txt>
      <Txt x={170} y={302} size={17} color={BLUE}>ふくろは 6ふくろ。あまりは つかわない</Txt>
    </Pict>
  );
}


/* ================= 7 大きい 数 ================= */

/** 位の ひょう(1行)。cols は 左から。divAt は その 左に 太い 線 */
function PlaceRow({ x, y, cols, digits, cw, divAt, hide }: { x: number; y: number; cols: string[]; digits: string[]; cw: number; divAt?: number; hide?: boolean }) {
  return (
    <g>
      {cols.map((c, i) => (
        <g key={i}>
          <rect x={x + i * cw} y={y} width={cw} height={30} fill={PALE} stroke={INK} strokeWidth={1.6} />
          <text x={x + i * cw + cw / 2} y={y + 21} textAnchor="middle" fontSize={16} fontWeight={900} fill={INK}>{c}</text>
          <rect x={x + i * cw} y={y + 30} width={cw} height={44} fill="#fff" stroke={INK} strokeWidth={1.6} />
          {!hide && <text x={x + i * cw + cw / 2} y={y + 62} textAnchor="middle" fontSize={30} fontWeight={900} fill={INK}>{digits[i]}</text>}
        </g>
      ))}
      {divAt !== undefined && <line x1={x + divAt * cw} y1={y - 8} x2={x + divAt * cw} y2={y + 82} stroke={RED} strokeWidth={4} />}
    </g>
  );
}

function OkKugiri1({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={216} label="35200の 位の ひょう。右から 4けたで 区切ると、左は 三万、右は 五千二百。" caption={caption}>
      <PlaceRow x={35} y={44} cols={["万", "千", "百", "十", "一"]} digits={["3", "5", "2", "0", "0"]} cw={54} divAt={1} />
      <Txt x={89} y={24} color={RED}>ここで 区切る</Txt>
      <path d="M37 132V140H87V132" fill="none" stroke={BLUE} strokeWidth={2.4} />
      <path d="M93 132V140H303V132" fill="none" stroke={GREEN} strokeWidth={2.4} />
      <Txt x={62} y={164} color={BLUE}>三万</Txt>
      <Txt x={198} y={164} color={GREEN}>五千二百</Txt>
      <Txt x={170} y={200} size={18}>三万 五千二百</Txt>
    </Pict>
  );
}

function OkKugiri2({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={216} label="24060000の 位の ひょう。右から 4けたで 区切ると、左は 二千四百六 万、右は 0000。" caption={caption}>
      <PlaceRow x={18} y={44} cols={["千万", "百万", "十万", "一万", "千", "百", "十", "一"]} digits={["2", "4", "0", "6", "0", "0", "0", "0"]} cw={38} divAt={4} />
      <Txt x={170} y={24} color={RED}>4けたずつ 区切る</Txt>
      <path d="M20 132V140H168V132" fill="none" stroke={BLUE} strokeWidth={2.4} />
      <path d="M176 132V140H320V132" fill="none" stroke={GREEN} strokeWidth={2.4} />
      <Txt x={94} y={164} color={BLUE}>二千四百六 万</Txt>
      <Txt x={248} y={164} color={GREEN}>0000は よまない</Txt>
      <Txt x={170} y={200} size={18}>二千四百六万</Txt>
    </Pict>
  );
}

function Cell({ x, y, t, color = INK, w = 54 }: { x: number; y: number; t: string; color?: string; w?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={44} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <text x={x + w / 2} y={y + 33} textAnchor="middle" fontSize={30} fontWeight={900} fill={color}>{t}</text>
    </g>
  );
}

function Ok10bai({ caption }: { caption?: string }) {
  const X0 = 100;
  const cw = 54;
  const col = (i: number) => X0 + i * cw;
  return (
    <Pict w={340} h={312} label="23を 10倍すると 230、100倍すると 2300。2と3が 1つずつ 左の 位へ うつる。" caption={caption}>
      {["千", "百", "十", "一"].map((c, i) => (
        <g key={c}><rect x={col(i)} y={8} width={cw} height={30} fill={PALE} stroke={INK} strokeWidth={1.6} /><text x={col(i) + cw / 2} y={29} textAnchor="middle" fontSize={16} fontWeight={900} fill={INK}>{c}</text></g>
      ))}
      <Txt x={50} y={86}>もとの数</Txt>
      <Cell x={col(2)} y={52} t="2" color={BLUE} /><Cell x={col(3)} y={52} t="3" color={GREEN} />
      <Arrow from={[col(2) + 20, 98]} to={[col(1) + 34, 140]} color={BLUE} />
      <Arrow from={[col(3) + 20, 98]} to={[col(2) + 34, 140]} color={GREEN} />
      <Txt x={50} y={176}>10倍</Txt>
      <Cell x={col(1)} y={146} t="2" color={BLUE} /><Cell x={col(2)} y={146} t="3" color={GREEN} /><Cell x={col(3)} y={146} t="0" color={SOFT} />
      <Arrow from={[col(1) + 20, 192]} to={[col(0) + 34, 234]} color={BLUE} />
      <Arrow from={[col(2) + 20, 192]} to={[col(1) + 34, 234]} color={GREEN} />
      <Txt x={50} y={268}>100倍</Txt>
      <Cell x={col(0)} y={240} t="2" color={BLUE} /><Cell x={col(1)} y={240} t="3" color={GREEN} /><Cell x={col(2)} y={240} t="0" color={SOFT} /><Cell x={col(3)} y={240} t="0" color={SOFT} />
    </Pict>
  );
}

function Ok10wari({ caption }: { caption?: string }) {
  const X0 = 100;
  const cw = 54;
  const col = (i: number) => X0 + i * cw;
  return (
    <Pict w={340} h={216} label="230を 10でわると 23。2と3が 1つずつ 右の 位へ うつり、一の 位の 0が なくなる。" caption={caption}>
      {["百", "十", "一"].map((c, i) => (
        <g key={c}><rect x={col(i)} y={8} width={cw} height={30} fill={PALE} stroke={INK} strokeWidth={1.6} /><text x={col(i) + cw / 2} y={29} textAnchor="middle" fontSize={16} fontWeight={900} fill={INK}>{c}</text></g>
      ))}
      <Txt x={50} y={86}>230</Txt>
      <Cell x={col(0)} y={52} t="2" color={BLUE} /><Cell x={col(1)} y={52} t="3" color={GREEN} /><Cell x={col(2)} y={52} t="0" color={SOFT} />
      <Arrow from={[col(0) + 20, 98]} to={[col(1) + 34, 140]} color={BLUE} />
      <Arrow from={[col(1) + 20, 98]} to={[col(2) + 34, 140]} color={GREEN} />
      <Txt x={50} y={176}>÷10</Txt>
      <Cell x={col(1)} y={146} t="2" color={BLUE} /><Cell x={col(2)} y={146} t="3" color={GREEN} />
    </Pict>
  );
}

/* ================= 8 かけ算の ひっ算(1) ================= */

/** かけ算の ひっ算。top=かけられる数、m=かける数、carry=くり上げた 数(上の 位から)、ans=答え、notes=下の 説明 */
function Kake({ top, m, carry, ans, notes, head }: { top: string[]; m: string; carry: string[]; ans: string[]; notes: string[]; head: string }) {
  const k = ans.length;
  const xs = Array.from({ length: k }, (_, i) => 170 + (i - (k - 1) / 2) * 52);
  const off = k - top.length;
  return (
    <g>
      <Txt x={170} y={24} size={16}>{head}</Txt>
      {top.map((d, i) => <text key={i} x={xs[i + off]} y={96} textAnchor="middle" fontSize={34} fontWeight={900} fill={INK}>{d}</text>)}
      {carry.map((d, i) => d && <text key={i} x={xs[i + off]} y={50} textAnchor="middle" fontSize={20} fontWeight={900} fill={RED}>{d}</text>)}
      <text x={xs[0] - 38} y={138} textAnchor="middle" fontSize={34} fontWeight={900} fill={INK}>×</text>
      <text x={xs[k - 1]} y={138} textAnchor="middle" fontSize={34} fontWeight={900} fill={INK}>{m}</text>
      <line x1={xs[0] - 46} y1={152} x2={xs[k - 1] + 28} y2={152} stroke={INK} strokeWidth={3} />
      {ans.map((d, i) => <text key={i} x={xs[i]} y={192} textAnchor="middle" fontSize={34} fontWeight={900} fill={BLUE}>{d}</text>)}
      {notes.map((t, i) => <Txt key={i} x={170} y={230 + i * 26} size={17}>{t}</Txt>)}
    </g>
  );
}

function Kh23({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={300} label="23×4 の ひっ算。3×4=12 で 2を 書いて 1を くり上げ、2×4=8 と くり上げた 1で 9。答えは 92。" caption={caption}>
      <Kake head="23 を 20と 3に わけて 考える" top={["2", "3"]} m="4" carry={["1", ""]} ans={["9", "2"]} notes={["① 3×4=12。2を 書いて、1を くり上げる", "② 2×4=8。くり上げた 1を たして 9", "20×4=80 と 3×4=12 で 92"]} />
    </Pict>
  );
}

function Kh67({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={300} label="67×8 の ひっ算。7×8=56 で 6を 書いて 5を くり上げ、6×8=48 と 5で 53。答えは 536。" caption={caption}>
      <Kake head="67×8 の ひっ算" top={["6", "7"]} m="8" carry={["5", ""]} ans={["5", "3", "6"]} notes={["① 7×8=56。6を 書いて、5を くり上げる", "② 6×8=48。くり上げた 5を たして 53", "53を そのまま 左に 書く"]} />
    </Pict>
  );
}

/* ================= 9 円と 球 ================= */

function EnWanage({ caption }: { caption?: string }) {
  const kids = Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2 + 0.3;
    return [170 + 100 * Math.cos(a), 140 + 100 * Math.sin(a)] as [number, number];
  });
  return (
    <Pict w={340} h={300} label="上から 見た わなげ。ぼうを まん中に、みんなが 同じ 長さの 所に 立つと、ならんだ 形は 円に なる。" caption={caption}>
      <circle cx={170} cy={140} r={100} fill="#f3fbef" stroke={GREEN} strokeWidth={3} strokeDasharray="7 6" />
      {kids.map(([x, y], i) => (
        <g key={i}>
          <line x1={170} y1={140} x2={x} y2={y} stroke={BLUE} strokeWidth={1.6} />
          <circle cx={x} cy={y} r={12} fill={RB[i % 5]} stroke={INK} strokeWidth={1.8} />
        </g>
      ))}
      <circle cx={170} cy={140} r={9} fill={RED} stroke={INK} strokeWidth={2} />
      <Pt from={[170, 22]} to={[170, 131]} color={RED} />
      <Txt x={170} y={18} color={RED}>わなげの ぼう</Txt>
      <Txt x={170} y={284} size={17}>みんなを つなぐと 円になる</Txt>
    </Pict>
  );
}

function EnCompass({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={250} label="コンパス。はりを さした 点が 中心。はりと えんぴつの 間の ひらきを かえると、円の 大きさが かわる。" caption={caption}>
      <line x1={110} y1={40} x2={60} y2={176} stroke="#7b8296" strokeWidth={8} strokeLinecap="round" />
      <line x1={110} y1={40} x2={170} y2={176} stroke="#7b8296" strokeWidth={8} strokeLinecap="round" />
      <circle cx={110} cy={36} r={10} fill="#c7cbd6" stroke={INK} strokeWidth={2.4} />
      <line x1={110} y1={26} x2={110} y2={8} stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <path d="M60 176L55 196L65 180Z" fill={INK} />
      <path d="M163 170L176 170L172 198L168 198Z" fill={ORANGE} stroke={INK} strokeWidth={1.8} />
      <path d="M168 198L172 198L170 208Z" fill={INK} />
      <Arrow from={[70, 160]} to={[160, 160]} color={BLUE} width={2.6} />
      <Arrow from={[160, 160]} to={[70, 160]} color={BLUE} width={2.6} />
      <Txt x={115} y={148} color={BLUE}>ひらき</Txt>
      <Pt from={[250, 66]} to={[62, 192]} />
      <Txt x={206} y={52} anchor="start">はり</Txt>
      <Txt x={206} y={76} anchor="start" size={16}>(ここが 中心)</Txt>
      <Pt from={[250, 126]} to={[170, 192]} />
      <Txt x={206} y={116} anchor="start">えんぴつ</Txt>
      <Txt x={170} y={236} size={17}>ひらきを かえると 大きさが かわる</Txt>
    </Pict>
  );
}

function EnHankei({ caption }: { caption?: string }) {
  const r = 86;
  const cx = 170;
  const cy = 118;
  const angs = [-20, 35, 100, 160, 225, 290];
  return (
    <Pict w={340} h={258} label="円の 中心から 円の まわりまで いろいろな 向きに 直線を ひく。どれも 同じ 長さで、これが 半径。" caption={caption}>
      <circle cx={cx} cy={cy} r={r} fill="#f3f8ff" stroke={INK} strokeWidth={2.6} />
      {angs.map((a, i) => (
        <line key={i} x1={cx} y1={cy} x2={cx + r * Math.cos((a * Math.PI) / 180)} y2={cy + r * Math.sin((a * Math.PI) / 180)} stroke={i === 0 ? RED : BLUE} strokeWidth={3} />
      ))}
      <circle cx={cx} cy={cy} r={6} fill={RED} stroke={INK} strokeWidth={1.8} />
      <Txt x={cx} y={16} size={16}>中心</Txt>
      <Pt from={[cx, 22]} to={[cx, cy - 6]} />
      <Txt x={170} y={236} size={17}>どの 向きでも 同じ 長さ。これが 半径</Txt>
    </Pict>
  );
}

function EnChokkei({ caption }: { caption?: string }) {
  const cx = 170;
  const cy = 108;
  const r = 84;
  const on = (deg: number): [number, number] => [cx + r * Math.cos((deg * Math.PI) / 180), cy + r * Math.sin((deg * Math.PI) / 180)];
  const [a1, b1] = [on(-155), on(-40)];
  const [a2, b2] = [on(140), on(35)];
  return (
    <Pict w={340} h={250} label="円の 中心を 通って、まわりから まわりまで ひいた 直線が 直径。直径は 半径の 2つ分で、円の 中の 直線で いちばん 長い。" caption={caption}>
      <circle cx={cx} cy={cy} r={r} fill="#f3f8ff" stroke={INK} strokeWidth={2.6} />
      <line x1={a1[0]} y1={a1[1]} x2={b1[0]} y2={b1[1]} stroke={SOFT} strokeWidth={3} />
      <line x1={a2[0]} y1={a2[1]} x2={b2[0]} y2={b2[1]} stroke={SOFT} strokeWidth={3} />
      <line x1={cx - r} y1={cy} x2={cx + r} y2={cy} stroke={BLUE} strokeWidth={4} />
      <line x1={cx} y1={cy} x2={cx + r} y2={cy} stroke={RED} strokeWidth={4} />
      <circle cx={cx} cy={cy} r={6} fill={RED} stroke={INK} strokeWidth={1.8} />
      <Arrow from={[cx - r + 6, cy + 18]} to={[cx + r - 6, cy + 18]} color={BLUE} width={2.6} />
      <Arrow from={[cx + r - 6, cy + 18]} to={[cx - r + 6, cy + 18]} color={BLUE} width={2.6} />
      <Txt x={cx} y={cy + 42} color={BLUE} size={16}>ちょっけい(はしから はしまで)</Txt>
      <Txt x={cx + 44} y={cy - 12} color={RED} size={16}>はんけい</Txt>
      <Txt x={170} y={218} size={16} color={SOFT}>はいいろの 線は 中心を 通らない</Txt>
      <Txt x={170} y={242} size={17}>中心を 通る 線が いちばん 長い</Txt>
    </Pict>
  );
}

function EnKyu({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={270} label="ボールの 形の 球。半分に きると、切り口は 円。球にも 中心・半径・直径が ある。" caption={caption}>
      <defs>
        <radialGradient id="en-kyu-g" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#fff" />
          <stop offset="100%" stopColor="#ff9aa8" />
        </radialGradient>
      </defs>
      <circle cx={58} cy={92} r={46} fill="url(#en-kyu-g)" stroke={INK} strokeWidth={2.4} />
      <Txt x={58} y={170}>ボール(球)</Txt>
      <Arrow from={[112, 92]} to={[160, 92]} color={BLUE} />
      <Txt x={136} y={62} size={16}>半分に</Txt>
      <Txt x={136} y={80} size={16}>きる</Txt>
      <circle cx={246} cy={92} r={70} fill="#ffd7dc" stroke={INK} strokeWidth={2.6} />
      <line x1={176} y1={92} x2={316} y2={92} stroke={BLUE} strokeWidth={3.4} />
      <line x1={246} y1={92} x2={246 + 49.5} y2={92 - 49.5} stroke={RED} strokeWidth={3.4} />
      <circle cx={246} cy={92} r={6} fill={RED} stroke={INK} strokeWidth={1.8} />
      <Txt x={246} y={206}>きり口は 円</Txt>
      <Pt from={[246, 184]} to={[246, 98]} />
      <Txt x={170} y={244} size={16}>中心・半径・直径は 円と 同じ</Txt>
      <Txt x={210} y={82} size={16} color={BLUE}>ちょっけい</Txt>
      <Txt x={296} y={14} size={16} color={RED}>はんけい</Txt>
      <Pt from={[290, 20]} to={[272, 66]} color={RED} />
    </Pict>
  );
}


/* ================= 10 小数 ================= */

function Masu({ x, y, fill, w = 64, h = 150 }: { x: number; y: number; fill: number; w?: number; h?: number }) {
  const ch = h / 10;
  return (
    <g>
      {Array.from({ length: 10 }, (_, i) => (
        <rect key={i} x={x} y={y + i * ch} width={w} height={ch} fill={9 - i < fill ? "#7fb8ff" : "#fff"} stroke={INK} strokeWidth={1.6} />
      ))}
      <rect x={x} y={y} width={w} height={h} fill="none" stroke={INK} strokeWidth={3} />
    </g>
  );
}

function ShMasu1({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={216} label="1Lますを 10に 分けた 1つ分が 0.1L。3つ分 色を ぬると 0.3L。" caption={caption}>
      <Masu x={120} y={24} fill={3} />
      <path d="M200 24H210V174H200" fill="none" stroke={RED} strokeWidth={2.4} />
      <Txt x={216} y={104} anchor="start" color={RED}>1L</Txt>
      <Pt from={[60, 166]} to={[118, 166]} />
      <Txt x={10} y={186} anchor="start">0.1L(1つ分)</Txt>
      <Txt x={216} y={150} anchor="start" size={16}>10こに 分ける</Txt>
      <Txt x={170} y={204} size={18}>0.1Lが 3つで 0.3L</Txt>
    </Pict>
  );
}

function ShMasu2({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={226} label="1Lの ますが 1つと、0.4L。あわせて 1.4L。" caption={caption}>
      <Masu x={70} y={24} fill={10} />
      <Masu x={206} y={24} fill={4} />
      <Txt x={102} y={198}>1L</Txt>
      <Txt x={238} y={198}>0.4L</Txt>
      <Txt x={154} y={110} size={26}>+</Txt>
      <Txt x={170} y={220} size={17}>あわせて 1.4L</Txt>
    </Pict>
  );
}

/** 小数の たて書き。3つの 列(整数・小数点・小数第1位) */
function ShTate({ op, top, neu, cross, sub, ans, notes }: { op: string; top: string[]; neu: string[]; cross: boolean[]; sub: string[]; ans: string[]; notes: string[] }) {
  const xs = [140, 178, 216];
  return (
    <g>
      {xs.map((x, i) => (
        <g key={i}>
          {neu[i] && <text x={x} y={46} textAnchor="middle" fontSize={20} fontWeight={900} fill={RED}>{neu[i]}</text>}
          <text x={x} y={84} textAnchor="middle" fontSize={34} fontWeight={900} fill={i === 1 ? RED : INK}>{top[i]}</text>
          {cross[i] && <line x1={x - 13} y1={90} x2={x + 13} y2={58} stroke={RED} strokeWidth={3} />}
          <text x={x} y={128} textAnchor="middle" fontSize={34} fontWeight={900} fill={i === 1 ? RED : INK}>{sub[i]}</text>
          <text x={x} y={174} textAnchor="middle" fontSize={34} fontWeight={900} fill={i === 1 ? RED : BLUE}>{ans[i]}</text>
        </g>
      ))}
      <text x={96} y={128} textAnchor="middle" fontSize={34} fontWeight={900} fill={INK}>{op}</text>
      <line x1={88} y1={140} x2={240} y2={140} stroke={INK} strokeWidth={3} />
      {notes.map((t, i) => <Txt key={i} x={170} y={212 + i * 26} size={17}>{t}</Txt>)}
    </g>
  );
}

function ShTateTasu({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={262} label="1.5+2.3 の ひっ算。小数点を たてに そろえて 書く。答えは 3.8。" caption={caption}>
      <ShTate op="+" top={["1", ".", "5"]} neu={["", "", ""]} cross={[false, false, false]} sub={["2", ".", "3"]} ans={["3", ".", "8"]} notes={["小数点を たてに そろえる", "あとは 整数と 同じ ひっ算"]} />
    </Pict>
  );
}

function ShTateHiku1({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={290} label="3.2−1.5 の ひっ算。小数点の 右の 2から 5は ひけないので、左の 3から 1かりて 12−5=7。答えは 1.7。" caption={caption}>
      <ShTate op="−" top={["3", ".", "2"]} neu={["2", "", "12"]} cross={[true, false, true]} sub={["1", ".", "5"]} ans={["1", ".", "7"]} notes={["小数点の 右の 2から 5は ひけない", "左の 3から 1かりて 12", "12−5=7、2−1=1。小数点は そのまま"]} />
    </Pict>
  );
}

function ShTateHiku2({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={262} label="4−0.6 の ひっ算。4は 4.0と 同じ。4から 1かりて 10−6=4。答えは 3.4。" caption={caption}>
      <ShTate op="−" top={["4", ".", "0"]} neu={["3", "", "10"]} cross={[true, false, true]} sub={["0", ".", "6"]} ans={["3", ".", "4"]} notes={["4は 4.0と 同じ。0から 6は ひけない", "4から 1かりて 10。10−6=4"]} />
    </Pict>
  );
}

/* ================= 11 重さ ================= */

function Hakari({ x, y, text, children }: { x: number; y: number; text: string; children?: ReactNode }) {
  return (
    <g>
      {children}
      <rect x={x - 56} y={y} width={112} height={10} rx={4} fill="#c9ced9" stroke={INK} strokeWidth={2} />
      <rect x={x - 66} y={y + 10} width={132} height={56} rx={10} fill="#eef0f6" stroke={INK} strokeWidth={2.4} />
      <rect x={x - 44} y={y + 20} width={88} height={30} rx={5} fill="#d9f0d0" stroke={INK} strokeWidth={1.8} />
      <text x={x} y={y + 43} textAnchor="middle" fontSize={20} fontWeight={900} fill={INK}>{text}</text>
    </g>
  );
}

function OmHakari({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={176} label="はかりの 上に 1円玉を 1まい のせると、1gと 出る。" caption={caption}>
      <Hakari x={110} y={78} text="1g">
        <circle cx={110} cy={68} r={10} fill="#e4e8ef" stroke={INK} strokeWidth={2} />
      </Hakari>
      <Pt from={[234, 40]} to={[121, 66]} />
      <Txt x={210} y={30} anchor="start">1円玉 1まい</Txt>
      <Txt x={250} y={116} size={17}>=1g</Txt>
    </Pict>
  );
}

function OmKago({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={176} label="かごに りんごを 入れて はかると 1100g。1000gを こえたら 1kg100gと いえる。" caption={caption}>
      <Hakari x={110} y={78} text="1100g">
        <path d="M60 48H160L148 76H72Z" fill={WOOD} stroke={INK} strokeWidth={2} />
        <circle cx={90} cy={40} r={13} fill={RED} stroke={INK} strokeWidth={2} />
        <circle cx={118} cy={40} r={13} fill={RED} stroke={INK} strokeWidth={2} />
        <circle cx={104} cy={26} r={13} fill={RED} stroke={INK} strokeWidth={2} />
      </Hakari>
      <Txt x={250} y={50} anchor="start" size={16}>1000gを</Txt>
      <Txt x={250} y={72} anchor="start" size={16}>こえた!</Txt>
      <Txt x={250} y={116} anchor="start" size={17} color={RED}>1kg100g</Txt>
    </Pict>
  );
}

function OmKurabe({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={222} label="ランドセルは およそ1kg200g、ずかんは およそ800g。ランドセルの ほうが 重い。" caption={caption}>
      <Hakari x={86} y={92} text="1200g">
        <rect x={50} y={30} width={72} height={60} rx={10} fill={RED} stroke={INK} strokeWidth={2.4} />
        <rect x={58} y={54} width={56} height={22} rx={5} fill="#ff9aa6" stroke={INK} strokeWidth={1.8} />
      </Hakari>
      <Hakari x={254} y={92} text="800g">
        <rect x={218} y={46} width={72} height={44} fill="#9bd0ff" stroke={INK} strokeWidth={2.4} />
        <line x1={226} y1={46} x2={226} y2={90} stroke={INK} strokeWidth={2} />
      </Hakari>
      <Txt x={86} y={186}>ランドセル</Txt>
      <Txt x={86} y={208} size={16}>1kg200g</Txt>
      <Txt x={254} y={186}>ずかん</Txt>
      <Txt x={254} y={208} size={16}>800g</Txt>
    </Pict>
  );
}

function OmKg({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={220} label="1Lの 水の ペットボトルは およそ1kg。1円玉 1000まいの 重さも 1kg。" caption={caption}>
      <rect x={52} y={70} width={60} height={110} rx={12} fill="#bfe3ff" stroke={INK} strokeWidth={2.4} />
      <rect x={72} y={44} width={20} height={30} fill="#bfe3ff" stroke={INK} strokeWidth={2.4} />
      <rect x={70} y={32} width={24} height={14} rx={3} fill={BLUE} stroke={INK} strokeWidth={2} />
      <Txt x={82} y={134} size={18}>1L</Txt>
      <Txt x={82} y={206}>1kg</Txt>
      <Txt x={170} y={134} size={26}>=</Txt>
      {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={252} cy={160 - i * 16} rx={46} ry={11} fill="#e4e8ef" stroke={INK} strokeWidth={2} />)}
      <Txt x={252} y={86} size={17}>1円玉 1000まい</Txt>
      <Txt x={252} y={206}>1000g</Txt>
    </Pict>
  );
}

function OmTruck({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={216} label="トラックの 重さは およそ4t。3年生は およそ30kg。1tは 1000kg。" caption={caption}>
      <rect x={20} y={50} width={150} height={80} rx={6} fill="#ffe08a" stroke={INK} strokeWidth={2.4} />
      <path d="M170 76H214L236 104V130H170Z" fill="#9bd0ff" stroke={INK} strokeWidth={2.4} />
      <circle cx={64} cy={138} r={16} fill={INK} /><circle cx={196} cy={138} r={16} fill={INK} />
      <Txt x={95} y={96} size={18}>およそ 4t</Txt>
      <Txt x={120} y={26}>トラック</Txt>
      <circle cx={290} cy={86} r={12} fill="#ffd9b3" stroke={INK} strokeWidth={2} />
      <line x1={290} y1={98} x2={290} y2={130} stroke={INK} strokeWidth={4} />
      <line x1={290} y1={106} x2={274} y2={122} stroke={INK} strokeWidth={4} /><line x1={290} y1={106} x2={306} y2={122} stroke={INK} strokeWidth={4} />
      <line x1={290} y1={130} x2={278} y2={152} stroke={INK} strokeWidth={4} /><line x1={290} y1={130} x2={302} y2={152} stroke={INK} strokeWidth={4} />
      <Txt x={286} y={26}>3年生</Txt>
      <Txt x={286} y={176} size={16}>およそ 30kg</Txt>
      <Txt x={170} y={206} size={17}>1t=1000kg</Txt>
    </Pict>
  );
}

function OmDial({ caption }: { caption?: string }) {
  const cx = 170;
  const cy = 136;
  const r = 116;
  const pt = (deg: number, len: number): [number, number] => [cx + len * Math.sin((deg * Math.PI) / 180), cy - len * Math.cos((deg * Math.PI) / 180)];
  return (
    <Pict w={340} h={290} label="まるい はかり。はりが 指す 所を 読む。大きい めもりは 100g、小さい めもりは 10g。はりは 200gを 指している。" caption={caption}>
      <circle cx={cx} cy={cy} r={r} fill="#fff" stroke={INK} strokeWidth={3} />
      {Array.from({ length: 100 }, (_, i) => {
        const [a, b] = pt(i * 3.6, r - 3);
        const [c, d] = pt(i * 3.6, r - (i % 10 === 0 ? 17 : 9));
        return <line key={i} x1={a} y1={b} x2={c} y2={d} stroke={INK} strokeWidth={i % 10 === 0 ? 2.8 : 1.2} />;
      })}
      {Array.from({ length: 10 }, (_, i) => {
        const [x, y] = pt(i * 36, r - 36);
        return <text key={i} x={x} y={y + 6} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>{i * 100}</text>;
      })}
      <line x1={cx} y1={cy} x2={pt(72, r - 22)[0]} y2={pt(72, r - 22)[1]} stroke={RED} strokeWidth={4} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={6} fill={RED} />
      <Txt x={cx} y={cy + 24} size={17}>1めもり 10g</Txt>
      <Txt x={cx} y={cy + 46} size={17}>はりは 200g</Txt>
    </Pict>
  );
}

/* ================= 12 分数 ================= */

/** たての 分数 */
function F({ x, y, n, d, size = 20, color = INK }: { x: number; y: number; n: string; d: string; size?: number; color?: string }) {
  const w = Math.max(n.length, d.length) * size * 0.62 + 8;
  return (
    <g>
      <Txt x={x} y={y - 5} size={size} color={color}>{n}</Txt>
      <line x1={x - w / 2} y1={y} x2={x + w / 2} y2={y} stroke={color} strokeWidth={2.4} />
      <Txt x={x} y={y + size + 2} size={size} color={color}>{d}</Txt>
    </g>
  );
}

function TapeRow({ x, y, w = 250, h = 36, d, from = 0, n, color = BLUE, dash = 0 }: { x: number; y: number; w?: number; h?: number; d: number; from?: number; n: number; color?: string; dash?: number }) {
  const cw = w / d;
  return (
    <g>
      {Array.from({ length: d }, (_, i) => {
        const on = i >= from && i < from + n;
        const off = on && i >= from + n - dash;
        return <rect key={i} x={x + i * cw} y={y} width={cw} height={h} fill={off ? "#fff" : on ? color : "#fff"} stroke={off ? RED : INK} strokeWidth={off ? 2.6 : 1.8} strokeDasharray={off ? "5 4" : undefined} opacity={on ? 1 : 1} />;
      })}
      <rect x={x} y={y} width={w} height={h} fill="none" stroke={INK} strokeWidth={3} />
    </g>
  );
}

function BnTape1({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={196} label="1mの テープを 同じ 長さに 5つに 分けた 1つ分は、5分の1m。" caption={caption}>
      <path d="M30 40V32H300V40" fill="none" stroke={RED} strokeWidth={2.4} />
      <Txt x={165} y={24} color={RED}>1m</Txt>
      <TapeRow x={30} y={52} w={270} d={5} n={1} />
      <Pt from={[60, 150]} to={[57, 90]} />
      <F x={60} y={158} n="1" d="5" size={20} />
      <Txt x={96} y={168} anchor="start">m</Txt>
      <Txt x={150} y={160} anchor="start" size={16}>5つに 分けた 1つ分</Txt>
    </Pict>
  );
}

function BnBunbo({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={236} label="1mを 5つに 分けた 2つ分は 5分の2m。下の 5は 分けた 数で 分母、上の 2は ぬった 数で 分子。" caption={caption}>
      <path d="M30 40V32H300V40" fill="none" stroke={RED} strokeWidth={2.4} />
      <Txt x={165} y={24} color={RED}>1m</Txt>
      <TapeRow x={30} y={52} w={270} d={5} n={2} />
      <F x={70} y={150} n="2" d="5" size={38} />
      <Txt x={104} y={178} anchor="start">m</Txt>
      <Txt x={150} y={130} anchor="start" color={RED}>ぶんし</Txt>
      <Txt x={150} y={150} anchor="start" size={16}>うえの 数。ぬった 数</Txt>
      <Pt from={[148, 126]} to={[88, 128]} color={RED} />
      <Txt x={150} y={196} anchor="start" color={BLUE}>ぶんぼ</Txt>
      <Txt x={150} y={216} anchor="start" size={16}>したの 数。分けた 数</Txt>
      <Pt from={[148, 192]} to={[88, 166]} color={BLUE} />
    </Pict>
  );
}

function BnIchi({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={262} label="5分の1mの テープを 5こ あつめると、もとの 1mに なる。5分の5は 1。" caption={caption}>
      <Txt x={165} y={22}>小さい テープを 5こ あつめる</Txt>
      {Array.from({ length: 5 }, (_, i) => (
        <g key={i}>
          <rect x={20 + i * 62} y={36} width={56} height={56} fill={RB[i % 5]} fillOpacity={0.35} stroke={INK} strokeWidth={2} />
          <F x={48 + i * 62} y={66} n="1" d="5" size={19} />
        </g>
      ))}
      <Arrow from={[170, 100]} to={[170, 126]} color={BLUE} />
      <rect x={20} y={134} width={300} height={44} fill={BLUE} fillOpacity={0.35} stroke={INK} strokeWidth={3} />
      <Txt x={170} y={163}>もとの 1m</Txt>
      <F x={120} y={222} n="5" d="5" size={24} />
      <Txt x={170} y={226} size={26}>=</Txt>
      <Txt x={206} y={226} size={26}>1</Txt>
    </Pict>
  );
}

function BnTasu({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={246} label="5分の1と 5分の2を たすと、5分の1が 1こと 2こで 3こ分。5分の3。" caption={caption}>
      <TapeRow x={20} y={16} w={250} d={5} n={1} color={BLUE} />
      <F x={304} y={32} n="1" d="5" size={20} />
      <Txt x={170} y={86} size={26}>+</Txt>
      <TapeRow x={20} y={98} w={250} d={5} n={2} color={GREEN} />
      <F x={304} y={114} n="2" d="5" size={20} />
      <Txt x={170} y={170} size={26}>=</Txt>
      <TapeRow x={20} y={182} w={250} d={5} n={1} color={BLUE} />
      <rect x={70} y={182} width={100} height={36} fill={GREEN} stroke={INK} strokeWidth={1.8} />
      <rect x={20} y={182} width={250} height={36} fill="none" stroke={INK} strokeWidth={3} />
      <F x={304} y={198} n="3" d="5" size={20} />
      <Txt x={170} y={242} size={16}>分母は そのまま、分子だけ たす</Txt>
    </Pict>
  );
}

function BnHikuBase({ d, a, b, one, caption }: { d: number; a: number; b: number; one?: boolean; caption?: string }) {
  const r = a - b;
  return (
    <Pict w={340} h={246} label={`${d}分の${a}から ${d}分の${b}を とると ${d}分の${r}。`} caption={caption}>
      <TapeRow x={20} y={16} w={250} d={d} n={a} color={BLUE} />
      <F x={304} y={32} n={String(a)} d={String(d)} size={20} />
      {one && <Txt x={20} y={76} anchor="start" size={16}>1と おなじ</Txt>}
      <Txt x={170} y={86} size={26}>−</Txt>
      <TapeRow x={20} y={98} w={250} d={d} n={b} color={RED} />
      <F x={304} y={114} n={String(b)} d={String(d)} size={20} color={RED} />
      <Txt x={170} y={170} size={26}>=</Txt>
      <TapeRow x={20} y={182} w={250} d={d} n={r} color={BLUE} />
      <F x={304} y={198} n={String(r)} d={String(d)} size={20} />
      <Txt x={170} y={242} size={16}>とった 分だけ へる</Txt>
    </Pict>
  );
}

function BnHiku({ caption }: { caption?: string }) {
  return <BnHikuBase d={5} a={4} b={1} caption={caption} />;
}
function BnHiku1({ caption }: { caption?: string }) {
  return <BnHikuBase d={4} a={4} b={1} one caption={caption} />;
}

function BnKurabe({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={150} label="5分の2mと 5分の4mを ならべると、5分の4mの ほうが 長い。" caption={caption}>
      <TapeRow x={20} y={16} w={250} d={5} n={2} color={GREEN} />
      <F x={304} y={32} n="2" d="5" size={20} />
      <TapeRow x={20} y={86} w={250} d={5} n={4} color={BLUE} />
      <F x={304} y={102} n="4" d="5" size={20} />
      <Txt x={150} y={142} size={16}>分子が 大きい ほうが 大きい</Txt>
    </Pict>
  );
}

function BnHanbun({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={170} label="1mを 10に 分けた 5つ分(0.5m)と、1mを 2つに 分けた 1つ分(2分の1m)は、同じ 長さ。" caption={caption}>
      <TapeRow x={20} y={16} w={250} d={10} n={5} color={ORANGE} />
      <Txt x={304} y={40} size={18}>0.5m</Txt>
      <TapeRow x={20} y={92} w={250} d={2} n={1} color={ORANGE} />
      <F x={304} y={104} n="1" d="2" size={20} />
      <Txt x={316} y={126} size={16}>m</Txt>
      <line x1={145} y1={56} x2={145} y2={92} stroke={RED} strokeWidth={2.4} strokeDasharray="4 4" />
      <Txt x={170} y={156} size={16}>どちらも 1mの はんぶん。同じ 長さ</Txt>
    </Pict>
  );
}


/* ================= 14 かけ算の ひっ算(2) ================= */

function K2Ame({ caption }: { caption?: string }) {
  const fills = Array.from({ length: 13 }, (_, i) => (i < 10 ? BLUE : ORANGE));
  return (
    <Pict w={340} h={196} label="あめ13こを 10こと 3こに わける。24円×10と 24円×3を あわせる。" caption={caption}>
      <Txt x={170} y={22}>あめ 13こ(1こ 24円)</Txt>
      <Balls x={30} y={56} n={13} cols={13} gap={22} r={9} fills={fills} />
      <path d="M21 76V84H238V76" fill="none" stroke={BLUE} strokeWidth={2.4} />
      <path d="M245 76V84H304V76" fill="none" stroke={ORANGE} strokeWidth={2.4} />
      <Txt x={130} y={108} size={18} color={BLUE}>10こ</Txt>
      <Txt x={274} y={108} size={18} color={ORANGE}>3こ</Txt>
      <Txt x={130} y={136} color={BLUE} size={17}>24×10=240</Txt>
      <Txt x={274} y={136} color={ORANGE} size={17}>24×3=72</Txt>
      <Txt x={170} y={178} size={18}>240+72=312 だから 24×13=312</Txt>
    </Pict>
  );
}

function K210bai({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={246} label="24×10は 24が 10こ分で 240。24×30は 24×3=72の 10倍で 720。" caption={caption}>
      <Txt x={10} y={22} anchor="start" size={18}>24が 10こ分</Txt>
      {Array.from({ length: 10 }, (_, i) => (
        <g key={i}><rect x={20 + i * 30} y={34} width={28} height={30} fill={BLUE} stroke={INK} strokeWidth={1.6} /><text x={34 + i * 30} y={55} textAnchor="middle" fontSize={16} fontWeight={900} fill="#fff">24</text></g>
      ))}
      <Txt x={170} y={90} size={18}>24×10=240(0が 1つ ふえる)</Txt>
      <line x1={10} y1={108} x2={330} y2={108} stroke={SOFT} strokeWidth={1.2} strokeDasharray="4 5" />
      <Txt x={10} y={134} anchor="start">24×30 は 24×3 の 10倍</Txt>
      {[0, 1, 2].map((i) => (
        <g key={i}><rect x={20 + i * 30} y={146} width={28} height={30} fill={ORANGE} stroke={INK} strokeWidth={1.6} /><text x={34 + i * 30} y={167} textAnchor="middle" fontSize={16} fontWeight={900} fill="#fff">24</text></g>
      ))}
      <Txt x={150} y={168} anchor="start">=72</Txt>
      <Arrow from={[206, 162]} to={[250, 162]} color={RED} />
      <Txt x={228} y={150} size={16} color={RED}>10倍</Txt>
      <Txt x={290} y={170} size={22}>720</Txt>
      <Txt x={170} y={226} size={16}>24×3=72 の 右に 0を 1つ つける</Txt>
    </Pict>
  );
}

function K22dan({ caption }: { caption?: string }) {
  const X = [130, 180, 230];
  const T = (x: number, y: number, t: string, c = INK) => <text key={`${x}-${y}`} x={x} y={y} textAnchor="middle" fontSize={32} fontWeight={900} fill={c}>{t}</text>;
  return (
    <Pict w={340} h={296} label="24×13 の ひっ算。24×3=72を 書き、24×10の 24は 十の位から 書いて、たして 312。" caption={caption}>
      {T(X[1], 40, "2")}{T(X[2], 40, "4")}
      <text x={X[0] - 4} y={80} textAnchor="middle" fontSize={32} fontWeight={900} fill={INK}>×</text>
      {T(X[1], 80, "1")}{T(X[2], 80, "3")}
      <line x1={90} y1={92} x2={254} y2={92} stroke={INK} strokeWidth={3} />
      {T(X[1], 130, "7", BLUE)}{T(X[2], 130, "2", BLUE)}
      <Txt x={262} y={128} anchor="start" size={16} color={BLUE}>24×3</Txt>
      {T(X[0], 176, "2", ORANGE)}{T(X[1], 176, "4", ORANGE)}
      <Txt x={262} y={174} anchor="start" size={16} color={ORANGE}>24×10</Txt>
      <line x1={90} y1={190} x2={254} y2={190} stroke={INK} strokeWidth={3} />
      {T(X[0], 232, "3")}{T(X[1], 232, "1")}{T(X[2], 232, "2")}
      <Txt x={170} y={266} size={16}>24×10=240 の 右の 0は 書かない</Txt>
      <Txt x={170} y={288} size={16}>24を 十の位から 書く</Txt>
    </Pict>
  );
}

/* ================= 15 三角形と 角 ================= */

function Straw({ a, b, color }: { a: [number, number]; b: [number, number]; color: string }) {
  return <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={color} strokeWidth={9} strokeLinecap="round" />;
}

function SkStraw({ caption }: { caption?: string }) {
  const A: [number, number] = [38, 170];
  const B: [number, number] = [110, 170];
  const C: [number, number] = [74, 56];
  const D: [number, number] = [204, 170];
  const E: [number, number] = [300, 170];
  const G: [number, number] = [252, 87];
  return (
    <Pict w={340} h={236} label="ストローの 三角形。左は 2本が 5cmで 同じ長さ、右は 3本とも 4cmで 同じ長さ。" caption={caption}>
      <Straw a={A} b={B} color={BLUE} /><Straw a={A} b={C} color={ORANGE} /><Straw a={B} b={C} color={ORANGE} />
      <Txt x={74} y={198}>3cm</Txt>
      <Txt x={46} y={104} anchor="end">5cm</Txt>
      <Txt x={104} y={104} anchor="start">5cm</Txt>
      <Straw a={D} b={E} color={GREEN} /><Straw a={D} b={G} color={GREEN} /><Straw a={E} b={G} color={GREEN} />
      <Txt x={252} y={198}>4cm</Txt>
      <Txt x={214} y={120} anchor="end">4cm</Txt>
      <Txt x={292} y={120} anchor="start">4cm</Txt>
      <Txt x={74} y={226} size={16} color={ORANGE}>2本が 同じ</Txt>
      <Txt x={252} y={226} size={16} color={GREEN}>3本とも 同じ</Txt>
    </Pict>
  );
}

function SkNito({ caption }: { caption?: string }) {
  const A: [number, number] = [70, 170];
  const B: [number, number] = [270, 170];
  const C: [number, number] = [170, 36];
  return (
    <Pict w={340} h={226} label="二等辺三角形。2つの辺が 同じ長さで、同じ 色と しるしを つけた。" caption={caption}>
      <Straw a={A} b={B} color={BLUE} /><Straw a={A} b={C} color={ORANGE} /><Straw a={B} b={C} color={ORANGE} />
      <line x1={104} y1={96} x2={124} y2={108} stroke={INK} strokeWidth={3} />
      <line x1={110} y1={86} x2={130} y2={98} stroke={INK} strokeWidth={3} />
      <line x1={216} y1={108} x2={236} y2={96} stroke={INK} strokeWidth={3} />
      <line x1={210} y1={98} x2={230} y2={86} stroke={INK} strokeWidth={3} />
      <Txt x={170} y={206} color={BLUE}>ほかの 1本</Txt>
      <Txt x={30} y={88} anchor="middle" color={ORANGE}>同じ</Txt>
      <Txt x={30} y={108} anchor="middle" color={ORANGE}>長さ</Txt>
      <Txt x={310} y={88} anchor="middle" color={ORANGE}>同じ</Txt>
      <Txt x={310} y={108} anchor="middle" color={ORANGE}>長さ</Txt>
    </Pict>
  );
}

function SkKado({ caption }: { caption?: string }) {
  const rad = (d: number) => (d * Math.PI) / 180;
  const arcAt = (ox: number, oy: number, deg: number, r: number) => `M${ox + r} ${oy}A${r} ${r} 0 0 0 ${ox + r * Math.cos(rad(deg))} ${oy - r * Math.sin(rad(deg))}`;
  return (
    <Pict w={340} h={236} label="角の 大きさは 辺の 長さでは なく ひらきぐあいで きまる。左は 辺が 長いが ひらきは 小さい。右は 辺が みじかいが ひらきは 大きい。" caption={caption}>
      <line x1={20} y1={150} x2={150} y2={150} stroke={BLUE} strokeWidth={5} strokeLinecap="round" />
      <line x1={20} y1={150} x2={20 + 130 * Math.cos(rad(30))} y2={150 - 130 * Math.sin(rad(30))} stroke={BLUE} strokeWidth={5} strokeLinecap="round" />
      <path d={arcAt(20, 150, 30, 40)} fill="none" stroke={RED} strokeWidth={4} />
      <line x1={196} y1={150} x2={266} y2={150} stroke={ORANGE} strokeWidth={5} strokeLinecap="round" />
      <line x1={196} y1={150} x2={196 + 70 * Math.cos(rad(80))} y2={150 - 70 * Math.sin(rad(80))} stroke={ORANGE} strokeWidth={5} strokeLinecap="round" />
      <path d={arcAt(196, 150, 80, 36)} fill="none" stroke={RED} strokeWidth={4} />
      <Txt x={84} y={188}>辺は 長い</Txt>
      <Txt x={84} y={212} color={RED}>ひらきは 小さい</Txt>
      <Txt x={238} y={188}>辺は みじかい</Txt>
      <Txt x={238} y={212} color={RED}>ひらきは 大きい</Txt>
      <Txt x={170} y={28} size={17}>大きい 角は どっち?</Txt>
    </Pict>
  );
}

function SkOru({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={256} label="二等辺三角形を 半分に おると、左と 右の 角が ぴったり 重なる。" caption={caption}>
      <g transform="translate(0 20)">
      <polygon points="170,30 80,170 260,170" fill="#eaf3ff" stroke={INK} strokeWidth={3} />
      <line x1={170} y1={14} x2={170} y2={184} stroke={RED} strokeWidth={2.6} strokeDasharray="7 5" />
      <path d="M104 170A24 24 0 0 0 99 154L80 170Z" fill={ORANGE} stroke={INK} strokeWidth={1.6} />
      <path d="M236 170A24 24 0 0 1 241 154L260 170Z" fill={ORANGE} stroke={INK} strokeWidth={1.6} />
      <Txt x={170} y={10} size={16} color={RED}>おり目</Txt>
      <Txt x={170} y={216} size={17}>色を ぬった 2つの 角が ぴったり 重なる</Txt>
      <Txt x={58} y={192} size={18} color={ORANGE}>同じ 角</Txt>
      <Txt x={282} y={192} size={18} color={ORANGE}>同じ 角</Txt>
      </g>
    </Pict>
  );
}

function SkCompass({ caption }: { caption?: string }) {
  const r = 80;
  const rad = (d: number) => (d * Math.PI) / 180;
  const A = (ox: number, oy: number): [number, number] => [ox + 24, oy + 94];
  const B = (ox: number, oy: number): [number, number] => [ox + 124, oy + 94];
  const arc = (c: [number, number], a1: number, a2: number) => `M${c[0] + r * Math.cos(rad(a1))} ${c[1] + r * Math.sin(rad(a1))}A${r} ${r} 0 0 1 ${c[0] + r * Math.cos(rad(a2))} ${c[1] + r * Math.sin(rad(a2))}`;
  const panel = (i: number) => {
    const ox = (i % 2) * 170;
    const oy = Math.floor(i / 2) * 184;
    const a = A(ox, oy);
    const b = B(ox, oy);
    const cpt: [number, number] = [ox + 74, oy + 94 - 62.4];
    return (
      <g key={i}>
        <rect x={ox + 2} y={oy + 2} width={166} height={142} rx={10} fill={PAPER} stroke={SOFT} strokeWidth={1.4} />
        <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={INK} strokeWidth={3} />
        {i >= 1 && <path d={arc(a, -75, -30)} fill="none" stroke={BLUE} strokeWidth={2.6} />}
        {i >= 2 && <path d={arc(b, -150, -105)} fill="none" stroke={GREEN} strokeWidth={2.6} />}
        {i === 3 && <polyline points={`${a[0]},${a[1]} ${cpt[0]},${cpt[1]} ${b[0]},${b[1]}`} fill="none" stroke={RED} strokeWidth={3.4} />}
        {i >= 2 && <circle cx={cpt[0]} cy={cpt[1]} r={4} fill={RED} />}
        <Txt x={a[0]} y={a[1] + 22} size={19}>A</Txt>
        <Txt x={b[0]} y={b[1] + 22} size={19}>B</Txt>
        {i >= 2 && <Txt x={cpt[0] + 2} y={cpt[1] - 10} size={19} color={RED}>C</Txt>}
        <Txt x={ox + 12} y={oy + 24} anchor="start" size={18} color={RED}>{["①", "②", "③", "④"][i]}</Txt>
      </g>
    );
  };
  return (
    <Pict w={340} h={372} label="コンパスで 二等辺三角形を かく 4つの 手順。辺ABを かき、Aから 円の 一部、Bから 同じ 長さで 円の 一部。交わった 点Cと A、Bを むすぶ。" caption={caption}>
      {[0, 1, 2, 3].map(panel)}
      <Txt x={85} y={168} size={16}>辺ABを かく</Txt>
      <Txt x={255} y={168} size={16}>Aから 円の 一部</Txt>
      <Txt x={85} y={352} size={16}>Bから 同じ 長さで</Txt>
      <Txt x={255} y={352} size={16}>交わった 点Cと むすぶ</Txt>
    </Pict>
  );
}

function SkHankei({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={246} label="円の 中心Oと、円の まわりの 2点A、Bを むすぶと、OAと OBは どちらも 半径3cmで 同じ長さの 二等辺三角形。" caption={caption}>
      <circle cx={170} cy={116} r={92} fill="#f3f8ff" stroke={INK} strokeWidth={2.6} />
      <polygon points="170,116 112,45.6 230,45.6" fill="#ffe9b8" stroke={INK} strokeWidth={0} />
      <line x1={170} y1={116} x2={112} y2={45.6} stroke={BLUE} strokeWidth={4} />
      <line x1={170} y1={116} x2={230} y2={45.6} stroke={BLUE} strokeWidth={4} />
      <line x1={112} y1={45.6} x2={230} y2={45.6} stroke={RED} strokeWidth={4} />
      <circle cx={170} cy={116} r={5} fill={RED} stroke={INK} strokeWidth={1.6} />
      <Txt x={170} y={142} size={19}>O</Txt>
      <Txt x={100} y={40} size={19}>A</Txt>
      <Txt x={240} y={40} size={19}>B</Txt>
      <Txt x={120} y={96} anchor="end" size={16} color={BLUE}>3cm</Txt>
      <Txt x={222} y={96} anchor="start" size={16} color={BLUE}>3cm</Txt>
      <Txt x={170} y={232} size={17}>OAと OBは どちらも 半径。同じ 長さ</Txt>
    </Pict>
  );
}

function SkKuzure({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={246} label="ストローの 四角形は 上から おすと ななめに つぶれるが、三角形は おしても 形が かわらない。" caption={caption}>
      <Txt x={85} y={24}>四角形</Txt>
      <rect x={46} y={80} width={80} height={80} fill="none" stroke={BLUE} strokeWidth={8} strokeLinejoin="round" />
      <polygon points="78,80 158,80 126,160 46,160" fill="none" stroke={RED} strokeWidth={4} strokeDasharray="7 5" />
      <Arrow from={[86, 50]} to={[110, 74]} color={RED} />
      <Txt x={85} y={196} color={RED}>つぶれる</Txt>
      <Txt x={255} y={24}>三角形</Txt>
      <polygon points="255,70 215,160 295,160" fill="none" stroke={GREEN} strokeWidth={8} strokeLinejoin="round" />
      <Arrow from={[255, 40]} to={[255, 62]} color={RED} />
      <Txt x={255} y={196} color={GREEN}>つぶれない</Txt>
    </Pict>
  );
}


/* ================= 17 そろばん ================= */

const BEAD_ON = "#b4531f";
const BEAD_OFF = "#e6d3b8";

/** そろばん。digits は 左の けたから。tei は 定位点の けた。ring で 動かした 玉を 赤い わくで しめす */
function Soroban({ x, y, digits, pw = 48, tei, hi, ringLower, ringUpper }: { x: number; y: number; digits: number[]; pw?: number; tei?: number; hi?: boolean; ringLower?: boolean; ringUpper?: boolean }) {
  const H = 170;
  const W = digits.length * pw + 16;
  const yb = y + 58;
  return (
    <g>
      <rect x={x} y={y} width={W} height={H} rx={6} fill="#f6e8cf" stroke="#7a4a22" strokeWidth={5} />
      {digits.map((d, i) => {
        const cx = x + 8 + i * pw + pw / 2;
        const u = d >= 5 ? 1 : 0;
        const l = d % 5;
        return (
          <g key={i}>
            <line x1={cx} y1={y + 4} x2={cx} y2={y + H - 4} stroke="#7a4a22" strokeWidth={2.6} />
            <ellipse cx={cx} cy={u ? yb - 15 : y + 20} rx={17} ry={11} fill={u ? (hi ? RED : BEAD_ON) : BEAD_OFF} stroke={INK} strokeWidth={1.8} />
            {ringUpper && !u && <ellipse cx={cx} cy={y + 20} rx={21} ry={15} fill="none" stroke={RED} strokeWidth={2.6} strokeDasharray="4 3" />}
            {Array.from({ length: 4 }, (_, j) => {
              const on = j < l;
              const cy = on ? yb + 15 + j * 23 : y + H - 14 - (3 - j) * 23;
              return (
                <g key={j}>
                  <ellipse cx={cx} cy={cy} rx={17} ry={11} fill={on ? (hi ? RED : BEAD_ON) : BEAD_OFF} stroke={INK} strokeWidth={1.8} />
                  {ringLower && !on && <ellipse cx={cx} cy={cy} rx={21} ry={15} fill="none" stroke={RED} strokeWidth={2.6} strokeDasharray="4 3" />}
                </g>
              );
            })}
          </g>
        );
      })}
      <rect x={x + 4} y={yb - 3} width={W - 8} height={6} fill="#7a4a22" />
      {tei !== undefined && <circle cx={x + 8 + tei * pw + pw / 2} cy={yb} r={4.5} fill="#fff" stroke={INK} strokeWidth={1.6} />}
    </g>
  );
}

function SrNamae({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={262} label="そろばん。上の 玉は ごだまで 5、下の 玉は いちだまで 1。まん中の よこぼうが はり。はりに くっついた 玉が 数を あらわす。たての ぼう 1本が 1つの けた。" caption={caption}>
      <Soroban x={10} y={26} digits={[0, 0, 0, 7]} tei={3} />
      <Pt from={[240, 40]} to={[200, 60]} />
      <Txt x={240} y={34} anchor="start">ごだま</Txt>
      <Txt x={240} y={56} anchor="start" size={16}>1つで 5</Txt>
      <Pt from={[240, 108]} to={[218, 86]} />
      <Txt x={240} y={118} anchor="start">はり</Txt>
      <Pt from={[240, 158]} to={[200, 124]} />
      <Txt x={240} y={158} anchor="start">いちだま</Txt>
      <Txt x={240} y={180} anchor="start" size={16}>1つで 1</Txt>
      <Pt from={[50, 232]} to={[42, 192]} />
      <Txt x={10} y={252} anchor="start">たての ぼう 1本が 1つの けた</Txt>
    </Pict>
  );
}

function Sr07({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={262} label="0の ときは 玉が はりから はなれている。7は ごだま1つと いちだま2つを はりに くっつけた 形。" caption={caption}>
      <Soroban x={30} y={20} digits={[0]} pw={56} />
      <Txt x={66} y={216} size={18}>0</Txt>
      <Txt x={84} y={240} size={16}>玉は はなれている</Txt>
      <Arrow from={[120, 100]} to={[196, 100]} color={BLUE} />
      <Txt x={158} y={82} size={16} color={BLUE}>はりに</Txt>
      <Txt x={158} y={122} size={16} color={BLUE}>よせる</Txt>
      <Soroban x={238} y={20} digits={[7]} pw={56} hi />
      <Txt x={274} y={216} size={18}>7</Txt>
      <Txt x={274} y={240} size={16}>5+1+1=7</Txt>
    </Pict>
  );
}

function SrKeta({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={270} label="5本の ぼうの そろばん。左の けたほど 大きい 位。定位点の ある けたが 一の 位で、左へ 十の 位、百の 位。" caption={caption}>
      <Txt x={120} y={20} size={16}>左ほど 大きい 位</Txt>
      <Soroban x={10} y={34} digits={[0, 0, 0, 3, 6]} pw={44} tei={4} />
      <Txt x={128} y={236} size={18}>百</Txt>
      <Txt x={172} y={236} size={18}>十</Txt>
      <Txt x={216} y={236} size={18}>一</Txt>
      <Pt from={[250, 70]} to={[222, 90]} />
      <Txt x={244} y={66} anchor="start" size={17}>ていいてん</Txt>
      <Txt x={250} y={94} anchor="start" size={16}>(はりの 点)</Txt>
      <Txt x={250} y={126} anchor="start" size={16}>ここが</Txt>
      <Txt x={250} y={148} anchor="start" size={16}>一の 位</Txt>
      <Txt x={170} y={262} size={16}>一の 左が 十、その 左が 百</Txt>
    </Pict>
  );
}

function SrTashi({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={282} label="4+3。4が おいてある。いちだまが たりないので ごだまを おろして 9。多すぎた 2を いちだまから はらうと 7。" caption={caption}>
      <Soroban x={20} y={14} digits={[4]} pw={56} />
      <Soroban x={134} y={14} digits={[9]} pw={56} hi />
      <Soroban x={248} y={14} digits={[7]} pw={56} ringLower />
      <Txt x={56} y={222} size={16}>① 4が</Txt>
      <Txt x={56} y={244} size={16}>おいてある</Txt>
      <Txt x={170} y={222} size={16}>② ごだまを</Txt>
      <Txt x={170} y={244} size={16} color={RED}>おろす(+5)</Txt>
      <Txt x={284} y={222} size={16}>③ 2つを</Txt>
      <Txt x={284} y={244} size={16} color={RED}>はらう(−2)</Txt>
      <Txt x={170} y={272} size={16}>4+3 は 4+5−2 と 同じ。答えは 7</Txt>
    </Pict>
  );
}

function SrHiki({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={262} label="9−5。ごだまを はらうと 4が のこる。" caption={caption}>
      <Soroban x={36} y={14} digits={[9]} pw={56} />
      <Txt x={72} y={216} size={16}>① 9が おいてある</Txt>
      <Arrow from={[126, 100]} to={[196, 100]} color={BLUE} />
      <Soroban x={232} y={14} digits={[4]} pw={56} ringUpper />
      <Txt x={268} y={216} size={16}>② ごだまを はらう</Txt>
      <Txt x={170} y={246} size={16}>9−5=4。のこった 玉が 答え</Txt>
    </Pict>
  );
}

function SrWake({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={236} label="9を いちだまだけで あらわすと 玉が 9こ。ごだまを つかうと ごだま1つと いちだま4つで 5こですむ。" caption={caption}>
      <Txt x={170} y={24}>いちだまだけで 9を あらわす</Txt>
      {Array.from({ length: 9 }, (_, i) => <ellipse key={i} cx={36 + i * 33} cy={62} rx={14} ry={10} fill={BEAD_ON} stroke={INK} strokeWidth={1.8} />)}
      <Txt x={170} y={96} size={17}>玉が 9こ</Txt>
      <line x1={10} y1={112} x2={330} y2={112} stroke={SOFT} strokeWidth={1.2} strokeDasharray="4 5" />
      <Txt x={170} y={138}>ごだまを つかって 9を あらわす</Txt>
      <ellipse cx={60} cy={172} rx={22} ry={14} fill={RED} stroke={INK} strokeWidth={1.8} />
      {Array.from({ length: 4 }, (_, i) => <ellipse key={i} cx={120 + i * 33} cy={172} rx={14} ry={10} fill={BEAD_ON} stroke={INK} strokeWidth={1.8} />)}
      <Txt x={60} y={208} size={16} color={RED}>ごだま</Txt>
      <Txt x={186} y={208} size={16}>いちだま 4つ</Txt>
      <Txt x={300} y={178} size={17}>5こ</Txt>
    </Pict>
  );
}

/* ================= 18 大きい 数の わり算 ================= */

function Taba({ x, y, w = 56, h = 40 }: { x: number; y: number; w?: number; h?: number }) {
  return (
    <g>
      {[3, 2, 1, 0].map((i) => <rect key={i} x={x + i * 2} y={y - i * 2} width={w} height={h} fill={i % 2 ? "#ffb3c0" : "#ff8fa3"} stroke={INK} strokeWidth={1.6} />)}
    </g>
  );
}

function OwTaba6({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={214} label="色紙10まいを かさねた たばが 6つ。1たばは 10まい。" caption={caption}>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i}>
          <Taba x={22 + (i % 3) * 104} y={50 + Math.floor(i / 3) * 80} />
          <Txt x={50 + (i % 3) * 104} y={92 + Math.floor(i / 3) * 80} size={16}>10まい</Txt>
        </g>
      ))}
      <Txt x={170} y={206} size={16}>色紙は 四角い 紙。10まいで 1たば</Txt>
    </Pict>
  );
}

function OwWake1({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={226} label="6たばを 3人で 分けると、1人 2たば。2たばは 20まい。60÷3=20。" caption={caption}>
      {["Aさん", "Bさん", "Cさん"].map((n, i) => (
        <g key={n}>
          <Txt x={56 + i * 114} y={24}>{n}</Txt>
          <Taba x={26 + i * 114} y={78} />
          <Taba x={26 + i * 114} y={134} />
          <Txt x={56 + i * 114} y={190} size={16}>2たば=20まい</Txt>
        </g>
      ))}
      <Txt x={170} y={216} size={17}>60÷3=20</Txt>
    </Pict>
  );
}

function OwWake2({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={374} label="69まいは、6たばと ばら9まい。3人で 分けると、1人 2たばと 3まい。20+3=23。69÷3=23。" caption={caption}>
      <Txt x={170} y={22}>69まい = 6たば と ばら9まい</Txt>
      {[0, 1, 2, 3, 4, 5].map((i) => <Taba key={i} x={16 + i * 40} y={42} w={32} h={26} />)}
      {Array.from({ length: 9 }, (_, k) => <rect key={k} x={262 + (k % 3) * 20} y={40 + Math.floor(k / 3) * 22} width={16} height={19} fill="#ff8fa3" stroke={INK} strokeWidth={1.4} />)}
      <Arrow from={[170, 112]} to={[170, 132]} color={BLUE} />
      {["Aさん", "Bさん", "Cさん"].map((n, i) => (
        <g key={n}>
          <Txt x={56 + i * 114} y={152}>{n}</Txt>
          <Taba x={26 + i * 114} y={188} />
          <Taba x={26 + i * 114} y={244} />
          {[0, 1, 2].map((k) => <rect key={k} x={28 + i * 114 + k * 22} y={292} width={18} height={24} fill="#ff8fa3" stroke={INK} strokeWidth={1.4} />)}
          <Txt x={56 + i * 114} y={338} size={16}>20+3=23</Txt>
        </g>
      ))}
      <Txt x={170} y={364} size={16}>60÷3=20 と 9÷3=3</Txt>
    </Pict>
  );
}

export const S3 = {
  "kk-kago": KkKago,
  "kk-toru": KkToru,
  "kk-10x3": KkJuu,
  "kk-12x4": Kk12x4,
  "jk-hajime": JkHajime,
  "jk-sen": JkSen,
  "jk-susumeru": JkSusumeru,
  "jk-modosu": JkModosu,
  "jk-byou": JkByou,
  "wz-sara": WzSara,
  "wz-kubaru": WzKubaru,
  "wz-hikaku": WzHikaku,
  "wz-ichi": WzIchi,
  "wz-zero": WzZero,
  "hs-kari": HsKari,
  "hs-kari2": HsKari2,
  "hs-tashikame": HsTashikame,
  "km-ichi": KmIchi,
  "km-michi": KmMichi,
  "km-maki": KmMaki,
  "am-sara": AmSara,
  "am-tashikame": AmTashikame,
  "am-kuruma": AmKuruma,
  "am-fukuro": AmFukuro,
  "ok-kugiri1": OkKugiri1,
  "ok-kugiri2": OkKugiri2,
  "ok-10bai": Ok10bai,
  "ok-10wari": Ok10wari,
  "kh-23": Kh23,
  "kh-67": Kh67,
  "en-wanage": EnWanage,
  "en-compass": EnCompass,
  "en-hankei": EnHankei,
  "en-chokkei": EnChokkei,
  "en-kyu": EnKyu,
  "sh-masu1": ShMasu1,
  "sh-masu2": ShMasu2,
  "sh-tate-tasu": ShTateTasu,
  "sh-tate-hiku1": ShTateHiku1,
  "sh-tate-hiku2": ShTateHiku2,
  "om-hakari": OmHakari,
  "om-kago": OmKago,
  "om-kurabe": OmKurabe,
  "om-kg": OmKg,
  "om-truck": OmTruck,
  "om-dial": OmDial,
  "bn-tape1": BnTape1,
  "bn-bunbo": BnBunbo,
  "bn-ichi": BnIchi,
  "bn-tasu": BnTasu,
  "bn-hiku": BnHiku,
  "bn-hiku1": BnHiku1,
  "bn-kurabe": BnKurabe,
  "bn-hanbun": BnHanbun,
  "k2-ame": K2Ame,
  "k2-10bai": K210bai,
  "k2-2dan": K22dan,
  "sk-straw": SkStraw,
  "sk-nito": SkNito,
  "sk-kado": SkKado,
  "sk-oru": SkOru,
  "sk-compass": SkCompass,
  "sk-hankei": SkHankei,
  "sk-kuzure": SkKuzure,
  "sr-namae": SrNamae,
  "sr-07": Sr07,
  "sr-keta": SrKeta,
  "sr-tashi": SrTashi,
  "sr-hiki": SrHiki,
  "sr-wake": SrWake,
  "ow-taba6": OwTaba6,
  "ow-wake1": OwWake1,
  "ow-wake2": OwWake2,
};
