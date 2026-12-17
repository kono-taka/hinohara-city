/* 1年 算数の 絵。書き方は e3.tsx と kit.tsx を見る。絵の中の字は ひらがな(物の名前の カタカナは 可)、数と単位は そのまま */
import type { ReactNode } from "react";
import { IllustAt } from "../Illust";
import type { IllustName } from "../Illust";
import { Pict, INK, SOFT, RED, BLUE, GREEN, YELLOW } from "./kit";

const PAPER = "#fffdf5";
const WATER = "#7ec0ea";

/** 字(うしろに 白ぶち。色は えらべる) */
function T({ x, y, anchor = "middle", color = INK, size = 16, children }: { x: number; y: number; anchor?: "start" | "middle" | "end"; color?: string; size?: number; children: string }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={900} fill={color} stroke="#fff" strokeWidth={4} paintOrder="stroke">
      {children}
    </text>
  );
}

/* ---------------- とけい ---------------- */

const rad = (deg: number) => (deg * Math.PI) / 180;
const pt = (cx: number, cy: number, r: number, deg: number): [number, number] => [Math.round((cx + r * Math.sin(rad(deg))) * 100) / 100, Math.round((cy - r * Math.cos(rad(deg))) * 100) / 100];

/**
 * 1つの とけい。数字は はりの 上に 白ぶちで 出す(はりが 数字を かくさない)。
 * lit: 色を つける 数字(1〜12)。hiTicks: 色を つける めもり(分)。outer: 外がわに 5、10、…60 を 書く。
 */
function Clock({ cx, cy, r, h, m, lit = [], hiTicks, outer }: { cx: number; cy: number; r: number; h: number; m: number; lit?: number[]; hiTicks?: [number, number]; outer?: boolean }) {
  const hourDeg = (h % 12) * 30 + m * 0.5;
  const minDeg = m * 6;
  const hp = pt(cx, cy, r * 0.46, hourDeg);
  const mp = pt(cx, cy, r * 0.88, minDeg);
  return (
    <g>
      <circle cx={cx} cy={cy} r={r + 2} fill={PAPER} stroke={INK} strokeWidth={3} />
      {Array.from({ length: 60 }, (_, i) => {
        const big = i % 5 === 0;
        const on = hiTicks && i >= hiTicks[0] && i <= hiTicks[1];
        const a = pt(cx, cy, r - (big ? 10 : 6), i * 6);
        const b = pt(cx, cy, r, i * 6);
        return <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={on ? RED : INK} strokeWidth={on ? 3 : big ? 2 : 1} />;
      })}
      <line x1={cx} y1={cy} x2={mp[0]} y2={mp[1]} stroke={RED} strokeWidth={4} strokeLinecap="round" />
      <line x1={cx} y1={cy} x2={hp[0]} y2={hp[1]} stroke={BLUE} strokeWidth={8} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={5} fill={INK} />
      {Array.from({ length: 12 }, (_, i) => {
        const n = i + 1;
        const p = pt(cx, cy, r * 0.72, n * 30);
        return (
          <g key={n}>
            {lit.includes(n) && <circle cx={p[0]} cy={p[1] - 5} r={14} fill={YELLOW} opacity={0.75} />}
            <T x={p[0]} y={p[1]} size={17}>{String(n)}</T>
          </g>
        );
      })}
      {outer &&
        Array.from({ length: 11 }, (_, i) => {
          // 12の ところ(60)は 1年では 書かない(0ぷん・ちょうど)
          const p = pt(cx, cy, r + 21, (i + 1) * 30);
          return <T key={i} x={p[0]} y={p[1] + 5} size={15} color={GREEN}>{String((i + 1) * 5)}</T>;
        })}
    </g>
  );
}

/** はりの 見本: みじかい はり(あお・ふとい)・ながい はり(あか) */
function TokeiHari({ caption }: { caption?: string }) {
  return (
    <Pict w={360} h={200} label="3じの とけい。みじかい はりは あおくて ふとく、ながい はりは あかくて ほそい。" caption={caption}>
      <Clock cx={100} cy={100} r={84} h={3} m={0} />
      <line x1={200} y1={70} x2={235} y2={70} stroke={BLUE} strokeWidth={8} strokeLinecap="round" />
      <T x={243} y={76} anchor="start" size={17}>みじかい はり</T>
      <line x1={200} y1={125} x2={235} y2={125} stroke={RED} strokeWidth={4} strokeLinecap="round" />
      <T x={243} y={131} anchor="start" size={17}>ながい はり</T>
    </Pict>
  );
}

/** ながい はりが 12 の とけい 2つ */
function TokeiChoudo({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={190} label="ながい はりが 12を さして いる とけいが 2つ。3じと 10じ。" caption={caption}>
      <Clock cx={85} cy={85} r={72} h={3} m={0} lit={[12]} />
      <Clock cx={255} cy={85} r={72} h={10} m={0} lit={[12]} />
      <T x={85} y={182} size={18}>3じ</T>
      <T x={255} y={182} size={18}>10じ</T>
    </Pict>
  );
}

/** 4じ から 4じはんへ。みじかい はりが 4から 5へ すこし うごく(4と 5の あいだ。小さい ほうの 4を よむ) */
function TokeiHan({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={200} label="2つの とけい。左は 4じで、みじかい はりは 4。右は 4じはんで、ながい はりが 6に なり、みじかい はりは 4と 5の あいだに すすんで いる。" caption={caption}>
      <Clock cx={80} cy={88} r={72} h={4} m={0} lit={[4]} />
      <Clock cx={260} cy={88} r={72} h={4} m={30} lit={[4]} />
      <path d="M156 88h26" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <path d="M186 88l-12 -9v18z" fill={INK} />
      <T x={80} y={190} size={18}>4じ</T>
      <T x={260} y={190} size={18}>4じはん</T>
    </Pict>
  );
}

/** 12じ から 12じはんへ。みじかい はりが 12から 1へ すこし うごく */
function TokeiHan12({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={200} label="2つの とけい。左は 12じで、みじかい はりは 12。右は 12じはんで、ながい はりが 6に なり、みじかい はりは 12と 1の あいだに すすんで いる。" caption={caption}>
      <Clock cx={80} cy={88} r={72} h={12} m={0} lit={[12]} />
      <Clock cx={260} cy={88} r={72} h={12} m={30} lit={[12]} />
      <path d="M156 88h26" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <path d="M186 88l-12 -9v18z" fill={INK} />
      <T x={80} y={190} size={18}>12じ</T>
      <T x={260} y={190} size={18}>12じはん</T>
    </Pict>
  );
}

/** 12から 1までに、せんと せんの あいだが 5つ(1つぶんが 1めもり=1ぷん) */
function TokeiMemori({ caption }: { caption?: string }) {
  const x0 = 34;
  const dx = 54;
  return (
    <Pict w={340} h={330} label="ながい はりが 12から 1まで すすむ。小さい せんと せんの あいだが 5つ あって、1から 5までの ばんごうが ついて いる。あいだ 1つぶんが 1めもりで 1ぷん。" caption={caption}>
      <Clock cx={170} cy={100} r={88} h={12} m={5} hiTicks={[0, 5]} />
      <line x1={x0} y1={252} x2={x0 + dx * 5} y2={252} stroke={INK} strokeWidth={3} />
      {Array.from({ length: 6 }, (_, i) => (
        <g key={i}>
          <line x1={x0 + dx * i} y1={238} x2={x0 + dx * i} y2={266} stroke={INK} strokeWidth={3} />
          {(i === 0 || i === 5) && <T x={x0 + dx * i} y={292} size={18}>{i === 0 ? "12" : "1"}</T>}
        </g>
      ))}
      {Array.from({ length: 5 }, (_, i) => (
        <g key={i}>
          <circle cx={x0 + dx * i + dx / 2} cy={222} r={14} fill={RED} stroke={INK} strokeWidth={2} />
          <text x={x0 + dx * i + dx / 2} y={228} textAnchor="middle" fontSize={17} fontWeight={900} fill="#fff">{i + 1}</text>
        </g>
      ))}
      <T x={170} y={322} size={16} color={RED}>あかい かずが、せんと せんの あいだ</T>
    </Pict>
  );
}

/** すうじの ところは 5、10、15… */
function Tokei5zutsu({ caption }: { caption?: string }) {
  return (
    <Pict w={260} h={260} label="とけいの そとがわに 5、10、15、20 …55 と みどりの すうじが ならんで いる。" caption={caption}>
      <Clock cx={130} cy={130} r={84} h={9} m={15} outer />
    </Pict>
  );
}

/** みじかい はりが 8と 9の あいだ(8じ20ぷん。ながい はりは 4。8に かさならない) */
function TokeiAida({ caption }: { caption?: string }) {
  return (
    <Pict w={360} h={210} label="8じ20ぷんの とけい。みじかい はりは 8を とおりすぎて、9の 前に ある。ながい はりは 4を さして いる。" caption={caption}>
      <Clock cx={105} cy={105} r={84} h={8} m={20} lit={[8]} />
      <T x={205} y={70} anchor="start" size={17}>みじかい はりは</T>
      <T x={205} y={98} anchor="start" size={17}>8を すぎて、</T>
      <T x={205} y={126} anchor="start" size={17}>9には まだ。</T>
      <T x={205} y={160} anchor="start" size={19} color={RED}>だから 8じ</T>
    </Pict>
  );
}

/** 30(6の ところ)から 1、2、3 と かぞえて 33ぷん。みじかい はりは 2と 3の あいだ */
function Tokei48({ caption }: { caption?: string }) {
  return (
    <Pict w={360} h={230} label="2じ33ぷんの とけい。ながい はりは 6の ところから、小さい めもりを 3つ すすんで いる。みじかい はりは 2を とおりすぎて、3の 前に ある。" caption={caption}>
      <Clock cx={105} cy={115} r={84} h={2} m={33} hiTicks={[30, 33]} lit={[2]} />
      <T x={205} y={62} anchor="start" size={17}>6で 30ぷん。</T>
      <T x={205} y={90} anchor="start" size={17}>あかい めもりを</T>
      <T x={205} y={118} anchor="start" size={17}>1、2、3 と</T>
      <T x={205} y={146} anchor="start" size={17}>かぞえて 33ぷん。</T>
      <T x={205} y={186} anchor="start" size={17}>みじかい はりは</T>
      <T x={205} y={212} anchor="start" size={17}>2を すぎて 3の 前</T>
    </Pict>
  );
}

/* ---------------- 数の線(4 + 3) ---------------- */

function LineTobu({ caption }: { caption?: string }) {
  const x0 = 20;
  const dx = 30;
  const y = 92;
  return (
    <Pict w={340} h={150} label="かずの せん。4から 1、2、3 と 3つ とんで 7に なる。" caption={caption}>
      <line x1={x0} y1={y} x2={x0 + dx * 10} y2={y} stroke={INK} strokeWidth={2} />
      {Array.from({ length: 11 }, (_, i) => (
        <g key={i}>
          <line x1={x0 + dx * i} y1={y - 7} x2={x0 + dx * i} y2={y + 7} stroke={INK} strokeWidth={2} />
          <T x={x0 + dx * i} y={y + 30} size={17} color={i === 4 ? RED : i === 7 ? GREEN : INK}>{String(i)}</T>
        </g>
      ))}
      {[4, 5, 6].map((v, k) => (
        <g key={v}>
          <path d={`M${x0 + dx * v} ${y - 6}Q${x0 + dx * (v + 0.5)} ${y - 46} ${x0 + dx * (v + 1) - 3} ${y - 9}`} fill="none" stroke={BLUE} strokeWidth={3} />
          <path d={`M${x0 + dx * (v + 1)} ${y - 7}l-9 -3l4 -8z`} fill={BLUE} />
          <T x={x0 + dx * (v + 0.5)} y={y - 40} size={17} color={BLUE}>{String(k + 1)}</T>
        </g>
      ))}
      <T x={x0 + dx * 4} y={26} size={15} color={RED}>ここから</T>
    </Pict>
  );
}

/* ---------------- なんばんめ・ずを つかって ---------------- */

/**
 * ともだちと むかいあって、ふたりで 右手を あげた ところを、きみの 目から 見た 絵。
 * ともだちの 右手は 画面の 左に、きみの 右手は 画面の 右に 見える。
 * (前の 絵は いぬの 顔と きみの うしろすがたを 上から 見て いて、だれの 目で 見て いるのか わからなかった。たか 12/17)
 */
function NanbanmeMukai({ caption }: { caption?: string }) {
  const SKIN = "#f6d2b0";
  const HAND_OFF = "#e6e8f2";
  const arm = (x1: number, y1: number, x2: number, y2: number, w: number, fill: string) => (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK} strokeWidth={w + 5} strokeLinecap="round" />
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={fill} strokeWidth={w} strokeLinecap="round" />
    </g>
  );
  return (
    <Pict w={340} h={340} label="きみの 目から 見た 絵。下に、きみから 見て ひだりと みぎが 書いて ある。まえに ともだちが こちらを むいて 立って いる。ふたりとも みぎてを あげて いる。ともだちの みぎては 画面の 左がわ、きみの みぎては 画面の 右がわに 見える。" caption={caption}>
      {/* ともだち(こちらを むいて 立つ) */}
      {arm(146, 122, 112, 58, 13, "#8fd0a0")}
      {arm(194, 122, 208, 168, 13, "#8fd0a0")}
      <line x1={158} y1={176} x2={156} y2={214} stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <line x1={182} y1={176} x2={184} y2={214} stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <rect x={140} y={108} width={60} height={72} rx={18} fill="#8fd0a0" stroke={INK} strokeWidth={2.5} />
      <circle cx={170} cy={80} r={29} fill={SKIN} stroke={INK} strokeWidth={2.5} />
      <path d="M141 76Q144 47 170 47Q196 47 199 76Q186 62 170 63Q154 62 141 76Z" fill="#5b3a22" stroke={INK} strokeWidth={2} />
      <circle cx={160} cy={83} r={3.2} fill={INK} />
      <circle cx={180} cy={83} r={3.2} fill={INK} />
      <path d="M161 95Q170 102 179 95" fill="none" stroke={INK} strokeWidth={2.2} strokeLinecap="round" />
      <circle cx={109} cy={50} r={13} fill={RED} stroke={INK} strokeWidth={2.5} />
      <circle cx={209} cy={174} r={10} fill={HAND_OFF} stroke={INK} strokeWidth={2} />
      <T x={8} y={24} anchor="start" size={16} color={RED}>ともだちの みぎて</T>
      <line x1={70} y1={32} x2={98} y2={44} stroke={RED} strokeWidth={2} />
      <T x={250} y={98} anchor="start" size={16}>ともだち</T>
      {/* きみの 手(きみの 目から 見える。下から のびる) */}
      {arm(322, 330, 282, 200, 24, "#cfe0ff")}
      {arm(22, 330, 58, 266, 24, "#cfe0ff")}
      <circle cx={278} cy={190} r={17} fill={RED} stroke={INK} strokeWidth={2.5} />
      <circle cx={62} cy={258} r={15} fill={HAND_OFF} stroke={INK} strokeWidth={2.5} />
      <T x={334} y={146} anchor="end" size={16} color={RED}>きみの みぎて</T>
      <line x1={304} y1={152} x2={286} y2={174} stroke={RED} strokeWidth={2} />
      <T x={86} y={264} anchor="start" size={15} color={SOFT}>きみの ひだりて</T>
      {/* きみから 見た ひだり・みぎ */}
      <rect x={0} y={300} width={340} height={40} fill="#fff" />
      <line x1={8} y1={304} x2={332} y2={304} stroke={SOFT} strokeWidth={1.5} strokeDasharray="4 4" />
      <T x={8} y={330} anchor="start" size={17}>← ひだり</T>
      <T x={332} y={330} anchor="end" size={17}>みぎ →</T>
      <T x={170} y={329} size={14} color={SOFT}>きみから 見て</T>
    </Pict>
  );
}

function Row8({ y, items, lit, size = 34, gap = 40 }: { y: number; items: IllustName[]; lit: number; size?: number; gap?: number }) {
  return (
    <g>
      {items.map((n, i) => (
        <g key={i}>
          {i === lit && <rect x={10 + i * gap - 2} y={y - 3} width={size + 4} height={size + 6} rx={8} fill={YELLOW} opacity={0.8} />}
          <IllustAt name={n} x={10 + i * gap} y={y} size={size} />
        </g>
      ))}
    </g>
  );
}

/** ぼくの 前に 4人、ぼく、うしろに 3人(ぼくも いれて 8人) */
function ZuBoku({ caption }: { caption?: string }) {
  const gap = 40;
  const b: IllustName[] = ["girl", "boy", "girl", "boy", "boy", "girl", "boy", "girl"];
  return (
    <Pict w={340} h={190} label="8人が 1れつに ならんで いる。ぼくの 前に 4人、ぼく、うしろに 3人。ぜんぶで 8人。" caption={caption}>
      <T x={10} y={20} anchor="start" size={17} color={RED}>まえ ←</T>
      <Row8 y={30} items={b} lit={4} />
      {b.map((_, i) => (
        <T key={i} x={10 + i * gap + 17} y={88} size={17} color={i < 4 ? RED : i === 4 ? INK : SOFT}>{i < 4 ? String(i + 1) : i === 4 ? "ぼく" : String(i - 4)}</T>
      ))}
      <T x={10} y={120} anchor="start" size={17}>まえに 4にん + ぼく + うしろに 3にん</T>
      <T x={10} y={146} anchor="start" size={17} color={RED}>4 + 1 + 3 = 8にん</T>
      <T x={10} y={176} anchor="start" size={17}>(ぼくも いれるよ)</T>
    </Pict>
  );
}

/** 「まえから 4ばんめ」(ゆいさんまでで 4にん)と「ぼくの まえに 4にん」の ちがい。どちらも まえは ひだり */
function ZuMae({ caption }: { caption?: string }) {
  const gap = 40;
  const a: IllustName[] = ["boy", "boy", "boy", "girl", "boy", "boy", "boy"];
  const b: IllustName[] = ["girl", "boy", "girl", "boy", "boy", "girl", "boy", "girl"];
  return (
    <Pict w={340} h={370} label="2つの れつ。上は 前から 4ばんめの ゆいさんまでで 4人、うしろに 3人で ぜんぶで 7人。下は ぼくの 前に 4人、ぼく、うしろに 3人で ぜんぶで 8人。どちらも ひだりが 前。" caption={caption}>
      <T x={10} y={20} anchor="start" size={17}>まえから 4ばんめ(ゆいさん)</T>
      <T x={330} y={44} anchor="end" size={17} color={RED}>まえ ←</T>
      <Row8 y={52} items={a} lit={3} />
      {a.map((_, i) => (
        <T key={i} x={10 + i * gap + 17} y={108} size={17} color={i < 4 ? RED : SOFT}>{String(i + 1)}</T>
      ))}
      <T x={10} y={138} anchor="start" size={17}>ゆいさんまでで 4にん + うしろ 3にん</T>
      <T x={10} y={164} anchor="start" size={17} color={RED}>4 + 3 = 7にん</T>
      <line x1={10} y1={182} x2={330} y2={182} stroke={SOFT} strokeWidth={1.5} strokeDasharray="4 4" />
      <T x={10} y={208} anchor="start" size={17}>ぼくの まえに 4にん</T>
      <T x={330} y={232} anchor="end" size={17} color={RED}>まえ ←</T>
      <Row8 y={240} items={b} lit={4} />
      {b.map((_, i) => (
        <T key={i} x={10 + i * gap + 17} y={296} size={17} color={i < 4 ? RED : i === 4 ? INK : SOFT}>{i < 4 ? String(i + 1) : i === 4 ? "ぼく" : String(i - 4)}</T>
      ))}
      <T x={10} y={326} anchor="start" size={17} color={RED}>4 + 1 + 3 = 8にん</T>
      <T x={10} y={354} anchor="start" size={17}>(ぼくも いれるよ)</T>
    </Pict>
  );
}

/* ---------------- せいり ---------------- */

function Col({ x, floor, icon, n, size = 32, lift = 0 }: { x: number; floor: number; icon: IllustName; n: number; size?: number; lift?: number }) {
  return (
    <g>
      {Array.from({ length: n }, (_, i) => (
        <IllustAt key={i} name={icon} x={x} y={floor - lift - (i + 1) * size} size={size} />
      ))}
    </g>
  );
}

/** したを そろえないと まちがえる */
function SeiriSorosu({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={230} label="りんごが 3こと ばななが 2こ。左は ばななを 1こぶん うかせて ならべた ので、同じ 高さに 見える。右は 下を そろえて ならべた ので、りんごが 1こ 多いと わかる。" caption={caption}>
      <T x={85} y={24} size={16} color={RED}>そろえて いない</T>
      <T x={255} y={24} size={16} color={GREEN}>下を そろえた</T>
      <line x1={20} y1={170} x2={160} y2={170} stroke={INK} strokeWidth={2} />
      <line x1={190} y1={170} x2={330} y2={170} stroke={INK} strokeWidth={2} />
      <Col x={42} floor={170} icon="apple" n={3} />
      <Col x={102} floor={170} icon="banana" n={2} lift={32} />
      <Col x={212} floor={170} icon="apple" n={3} />
      <Col x={272} floor={170} icon="banana" n={2} />
      <T x={85} y={196} size={16} color={RED}>おなじ 高さに 見える</T>
      <T x={255} y={196} size={16} color={GREEN}>りんごが 1こ 多い</T>
      <T x={170} y={222} size={15}>したを そろえて ならべよう</T>
    </Pict>
  );
}

/** はみだした ぶんが ちがい(りんご 3こ と ばなな 2こ) */
function SeiriHamidashi({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={230} label="りんごが 3こ、ばななが 2こ。ばななの 高さに よこせんを ひくと、りんごの うえの 1こが はみだして いる。これが ちがい。" caption={caption}>
      <line x1={20} y1={170} x2={200} y2={170} stroke={INK} strokeWidth={2} />
      <rect x={54} y={66} width={44} height={36} rx={8} fill={YELLOW} opacity={0.8} />
      <Col x={58} floor={170} icon="apple" n={3} size={34} />
      <Col x={128} floor={170} icon="banana" n={2} size={34} />
      <line x1={30} y1={102} x2={200} y2={102} stroke={RED} strokeWidth={2.5} strokeDasharray="6 4" />
      <T x={72} y={196} size={16}>りんご</T>
      <T x={145} y={196} size={16}>ばなな</T>
      <T x={215} y={64} anchor="start" size={17} color={RED}>はみだした</T>
      <T x={215} y={92} anchor="start" size={17} color={RED}>1こが</T>
      <T x={215} y={120} anchor="start" size={17} color={RED}>ちがい!</T>
    </Pict>
  );
}

/* ---------------- ながさ ---------------- */

function Pencil({ x, y, len }: { x: number; y: number; len: number }) {
  return (
    <g stroke={INK} strokeWidth={2}>
      <rect x={x} y={y} width={len - 24} height={22} fill={YELLOW} />
      <rect x={x} y={y} width={16} height={22} fill="#f2a6b3" />
      <path d={`M${x + len - 24} ${y}L${x + len} ${y + 11}L${x + len - 24} ${y + 22}Z`} fill="#f3d9b1" />
      <path d={`M${x + len - 8} ${y + 7}L${x + len} ${y + 11}L${x + len - 8} ${y + 15}Z`} fill={INK} />
    </g>
  );
}
function Crayon({ x, y, len }: { x: number; y: number; len: number }) {
  return (
    <g stroke={INK} strokeWidth={2}>
      <rect x={x} y={y} width={len - 12} height={22} fill={RED} />
      <rect x={x + 22} y={y} width={len - 56} height={22} fill="#f6efe0" />
      <path d={`M${x + len - 12} ${y}L${x + len} ${y + 11}L${x + len - 12} ${y + 22}Z`} fill={RED} />
    </g>
  );
}

/** はしが ずれて いると、ほんとうと ぎゃくに 見える */
function NagasaZure({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={236} label="うえは えんぴつと くれよんの はしが ずれて いて、くれよんが 長く 見える。したは 左の はしを そろえると、えんぴつの ほうが 長い。" caption={caption}>
      <T x={10} y={22} anchor="start" size={17} color={RED}>はしが ずれて いる</T>
      <Pencil x={30} y={38} len={200} />
      <Crayon x={80} y={80} len={160} />
      <T x={236} y={55} anchor="start" size={16}>えんぴつ</T>
      <T x={246} y={97} anchor="start" size={16}>くれよん</T>
      <T x={10} y={146} anchor="start" size={17} color={GREEN}>はしを そろえた</T>
      <line x1={30} y1={156} x2={30} y2={226} stroke={SOFT} strokeWidth={2} strokeDasharray="5 4" />
      <Pencil x={30} y={160} len={200} />
      <Crayon x={30} y={196} len={160} />
      <T x={236} y={177} anchor="start" size={16}>えんぴつ</T>
      <T x={196} y={213} anchor="start" size={16}>くれよん</T>
    </Pict>
  );
}

/** 手のひらの 絵(ゆび 4本と おやゆび)。中の すうじは なんこめか */
function Palm({ x, y, w, n }: { x: number; y: number; w: number; n: number }) {
  const f = w / 5;
  return (
    <g stroke={INK} strokeWidth={1.6} fill="#ffd9bd">
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={x + 2 + i * f} y={y} width={f - 1} height={w * 0.5} rx={f / 2.2} />
      ))}
      <rect x={x + 1} y={y + w * 0.34} width={w - 2} height={w * 0.62} rx={w * 0.18} />
      <ellipse cx={x + w - 1} cy={y + w * 0.62} rx={f * 0.5} ry={w * 0.16} />
      <T x={x + w / 2} y={y + w * 0.8} size={Math.min(18, w * 0.5)}>{String(n)}</T>
    </g>
  );
}

/** おなじ つくえを、大きい 手と 小さい 手で はかる */
function NagasaTe({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={210} label="おなじ つくえの 長さを、大きな 手では 手 6つぶん、小さな 手では 手 9つぶん。人に よって 数が ちがう。" caption={caption}>
      <T x={10} y={24} anchor="start" size={16}>おおきい てで はかる: て 6つぶん</T>
      {Array.from({ length: 6 }, (_, i) => (
        <Palm key={i} x={20 + i * 50} y={34} w={50} n={i + 1} />
      ))}
      <T x={10} y={118} anchor="start" size={16}>ちいさい てで はかる: て 9つぶん</T>
      {Array.from({ length: 9 }, (_, i) => (
        <Palm key={i} x={20 + i * 33.3} y={132} w={33.3} n={i + 1} />
      ))}
      <line x1={20} y1={30} x2={20} y2={184} stroke={SOFT} strokeWidth={2} strokeDasharray="5 4" />
      <line x1={320} y1={30} x2={320} y2={184} stroke={SOFT} strokeWidth={2} strokeDasharray="5 4" />
      <T x={170} y={204} size={15}>おなじ つくえ(はしから はしまで)</T>
    </Pict>
  );
}

/** ますで くらべる: 長い ほうの はみだした ますに いろ */
function NagasaHamidashi({ caption }: { caption?: string }) {
  const w = 32;
  const row = (y: number, n: number, label: string, extra: number) => (
    <g>
      <T x={14} y={y + 22} size={18}>{label}</T>
      {Array.from({ length: n }, (_, i) => (
        <rect key={i} x={50 + i * w} y={y} width={w} height={30} fill={i >= n - extra ? "#ffb4a8" : "#cfe0ff"} stroke={INK} strokeWidth={2} />
      ))}
    </g>
  );
  return (
    <Pict w={340} h={170} label="あは ますが 7こ、いは ますが 5こ。あの 右に はみだして いる ますが 2こ あって、あかい いろが ついて いる。" caption={caption}>
      {row(16, 7, "あ", 2)}
      {row(64, 5, "い", 0)}
      <line x1={50 + 5 * w} y1={10} x2={50 + 5 * w} y2={100} stroke={RED} strokeWidth={2.5} strokeDasharray="6 4" />
      <T x={50 + 5 * w + w} y={124} size={17} color={RED}>はみだした</T>
      <T x={50 + 5 * w + w} y={150} size={17} color={RED}>ます 2こ</T>
    </Pict>
  );
}

/* ---------------- 数の線で とぶ(ひく・あと いくつ) ---------------- */

type Hop = { from: number; to: number; color?: string };
/** かずの せん 0〜10。from から to へ 1つずつ とぶ(右へ・左へ)。start に「ここから」、さいごに こたえの いろ */
function HopLine({ hops, caption, label, startTag, endColor = GREEN, lo = 0 }: { hops: Hop[]; caption?: string; label: string; startTag: string; endColor?: string; lo?: number }) {
  const x0 = 20;
  const dx = 30;
  const y = 100;
  const start = hops[0].from - lo;
  const end = hops[hops.length - 1].to - lo;
  return (
    <Pict w={340} h={150} label={label} caption={caption}>
      <line x1={x0} y1={y} x2={x0 + dx * 10} y2={y} stroke={INK} strokeWidth={2} />
      {Array.from({ length: 11 }, (_, i) => (
        <g key={i}>
          <line x1={x0 + dx * i} y1={y - 7} x2={x0 + dx * i} y2={y + 7} stroke={INK} strokeWidth={2} />
          <T x={x0 + dx * i} y={y + 32} size={17} color={i === start ? RED : i === end ? endColor : INK}>{String(lo + i)}</T>
        </g>
      ))}
      {hops.flatMap((h) => {
        const dir = h.to > h.from ? 1 : -1;
        const n = Math.abs(h.to - h.from);
        return Array.from({ length: n }, (_, k) => {
          const a = h.from - lo + dir * k;
          const b = a + dir;
          const c = h.color ?? BLUE;
          return (
            <g key={`${h.from}-${k}`}>
              <path d={`M${x0 + dx * a + dir * 2} ${y - 6}Q${x0 + dx * (a + b) / 2} ${y - 44} ${x0 + dx * b - dir * 3} ${y - 9}`} fill="none" stroke={c} strokeWidth={3} />
              <path d={`M${x0 + dx * b} ${y - 7}l${-dir * 9} ${-3}l${dir * 4} ${-8}z`} fill={c} />
            </g>
          );
        });
      })}
      <T x={Math.min(x0 + dx * start, x0 + dx * 10 - 28)} y={26} size={15} color={RED}>{startTag}</T>
    </Pict>
  );
}

function LineIkutsu({ caption }: { caption?: string }) {
  return <HopLine hops={[{ from: 6, to: 10 }]} startTag="ここから" label="かずの せん。6から 1、2、3、4 と 4つ とんで 10に なる。" caption={caption} />;
}
function LineModoru({ caption }: { caption?: string }) {
  return <HopLine hops={[{ from: 8, to: 5 }]} startTag="ここから" label="かずの せん。8から 左へ 1、2、3 と 3つ もどると 5。" caption={caption} />;
}
function LineKazu20({ caption }: { caption?: string }) {
  return <HopLine lo={10} hops={[{ from: 13, to: 16 }]} startTag="ここから" label="かずの せん 10から 20。13から 右へ 1、2、3 と 3つ すすむと 16。" caption={caption} />;
}
function LineModoru2({ caption }: { caption?: string }) {
  return <HopLine hops={[{ from: 10, to: 5 }, { from: 5, to: 4, color: RED }]} startTag="ここから" label="かずの せん。10から 左へ 5つ もどって 5、さらに 1つ もどって 4。" caption={caption} />;
}

/* ---------------- かさ ---------------- */

function CupShape({ x, y, w, h, fill }: { x: number; y: number; w: number; h: number; fill?: boolean }) {
  return (
    <g>
      {fill && <path d={`M${x + 3} ${y + h * 0.25}H${x + w - 3}L${x + w - 6} ${y + h}H${x + 6}Z`} fill={WATER} />}
      <path d={`M${x} ${y}L${x + 5} ${y + h}H${x + w - 5}L${x + w} ${y}`} fill="none" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
    </g>
  );
}

/** ペットボトルと すいとうの 水を、同じ コップに うつす */
function KasaUtsusu({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={280} label="ペットボトルの 水は コップ 4はい、すいとうの 水は コップ 5はい。せが ひくい すいとうの ほうが 多い。" caption={caption}>
      <T x={10} y={24} anchor="start" size={16}>ペットボトル → コップ 4はい</T>
      <rect x={34} y={32} width={14} height={14} fill="#dff1ff" stroke={INK} strokeWidth={2} />
      <rect x={20} y={46} width={42} height={80} rx={8} fill={WATER} stroke={INK} strokeWidth={2.5} />
      {Array.from({ length: 4 }, (_, i) => (
        <g key={i}>
          <CupShape x={96 + i * 54} y={86} w={42} h={40} fill />
          <T x={96 + i * 54 + 21} y={150} size={16} color={RED}>{String(i + 1)}</T>
        </g>
      ))}
      <T x={10} y={172} anchor="start" size={16}>すいとう → コップ 5はい</T>
      <rect x={30} y={184} width={14} height={8} fill="#dff1ff" stroke={INK} strokeWidth={2} />
      <rect x={14} y={192} width={58} height={44} rx={10} fill={WATER} stroke={INK} strokeWidth={2.5} />
      {Array.from({ length: 5 }, (_, i) => (
        <g key={i}>
          <CupShape x={96 + i * 46} y={196} w={36} h={40} fill />
          <T x={96 + i * 46 + 18} y={260} size={16} color={RED}>{String(i + 1)}</T>
        </g>
      ))}
    </Pict>
  );
}

/** 大きさの ちがう コップで 5はい ずつ */
function KasaOnaji({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={250} label="大きい コップ 5はいと、小さい コップ 5はい。おなじ 5はいでも、水の 多さが ちがう。" caption={caption}>
      <T x={10} y={24} anchor="start" size={16}>おおきい コップ 5はい</T>
      {Array.from({ length: 5 }, (_, i) => (
        <g key={i}>
          <CupShape x={12 + i * 64} y={34} w={54} h={62} fill />
          <T x={12 + i * 64 + 27} y={118} size={16} color={RED}>{String(i + 1)}</T>
        </g>
      ))}
      <T x={10} y={150} anchor="start" size={16}>ちいさい コップ 5はい</T>
      {Array.from({ length: 5 }, (_, i) => (
        <g key={i}>
          <CupShape x={12 + i * 64} y={164} w={34} h={40} fill />
          <T x={12 + i * 64 + 17} y={228} size={16} color={RED}>{String(i + 1)}</T>
        </g>
      ))}
    </Pict>
  );
}

/* ---------------- ひろさ ---------------- */

/** きいろい シートに あおい シートを かさねる */
function HirosaKasane({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={220} label="きいろい シートの 上に あおい シートを かさねたら、きいろい シートが まわりに はみだした。" caption={caption}>
      <rect x={30} y={20} width={280} height={150} fill="#ffe27a" stroke={INK} strokeWidth={2.5} />
      <rect x={72} y={52} width={180} height={90} fill="#7aa8ff" stroke={INK} strokeWidth={2.5} />
      <T x={162} y={104} size={20}>あお</T>
      <T x={52} y={42} size={15}>きいろ</T>
      <T x={170} y={196} size={18} color={RED}>きいろが はみだした!</T>
    </Pict>
  );
}

/* ---------------- かたち ---------------- */

function BoxS({ x, y, w, h, d, dots }: { x: number; y: number; w: number; h: number; d: number; dots?: boolean }) {
  return (
    <g stroke={INK} strokeWidth={2} strokeLinejoin="round">
      <path d={`M${x} ${y}h${w}v${h}h${-w}z`} fill="#e6ebff" />
      <path d={`M${x} ${y}l${d} ${-d}h${w}l${-d} ${d}z`} fill="#c9d4ff" />
      <path d={`M${x + w} ${y}l${d} ${-d}v${h}l${-d} ${d}z`} fill="#a9baff" />
      {dots && (
        <g fill={INK} stroke="none">
          <circle cx={x + w / 2} cy={y + h / 2} r={3} />
          <circle cx={x + w * 0.25} cy={y + h * 0.25} r={3} />
          <circle cx={x + w * 0.75} cy={y + h * 0.75} r={3} />
        </g>
      )}
    </g>
  );
}
function TsutsuS({ x, y, w, h, side }: { x: number; y: number; w: number; h: number; side?: boolean }) {
  // 立てた つつ(side=false)と、よこに ねかせた つつ(side=true)
  if (side) {
    const ry = h / 2;
    return (
      <g stroke={INK} strokeWidth={2}>
        <path d={`M${x + 12} ${y}h${w - 24}a12 ${ry} 0 0 1 0 ${h}h${-(w - 24)}a12 ${ry} 0 0 1 0 ${-h}z`} fill="#ffe0a8" />
        <ellipse cx={x + w - 12} cy={y + ry} rx={12} ry={ry} fill="#ffd07a" />
      </g>
    );
  }
  const rx = w / 2;
  return (
    <g stroke={INK} strokeWidth={2}>
      <path d={`M${x} ${y}v${h}a${rx} 9 0 0 0 ${w} 0v${-h}z`} fill="#ffe0a8" />
      <ellipse cx={x + rx} cy={y} rx={rx} ry={9} fill="#ffd07a" />
    </g>
  );
}
function BallS({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g stroke={INK} strokeWidth={2}>
      <circle cx={cx} cy={cy} r={r} fill="#ffb3b3" />
      <path d={`M${cx - r * 0.55} ${cy - r * 0.45}a${r * 0.7} ${r * 0.7} 0 0 1 ${r * 0.5} ${-r * 0.3}`} fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" />
    </g>
  );
}

/** はこ・さいころ・つつ・ボール の 名前 */
function KatachiNames({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={150} label="4つの 形。はこの 形、さいころの 形、つつの 形、ボールの 形。" caption={caption}>
      <BoxS x={14} y={54} w={44} h={34} d={16} />
      <BoxS x={102} y={52} w={38} h={38} d={14} dots />
      <TsutsuS x={196} y={52} w={44} h={42} />
      <BallS cx={298} cy={72} r={26} />
      <T x={44} y={128} size={17}>はこ</T>
      <T x={125} y={128} size={17}>さいころ</T>
      <T x={218} y={128} size={17}>つつ</T>
      <T x={298} y={128} size={17}>ボール</T>
    </Pict>
  );
}

function Mark({ x, y, ok }: { x: number; y: number; ok: boolean }) {
  return ok ? (
    <circle cx={x} cy={y} r={11} fill="none" stroke={GREEN} strokeWidth={4} />
  ) : (
    <path d={`M${x - 10} ${y - 10}l20 20M${x + 10} ${y - 10}l-20 20`} stroke={RED} strokeWidth={4} strokeLinecap="round" />
  );
}

/** ころがる? ころがらない? */
function KatachiKorogaru({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={290} label="ボールは どの むきにも ころがる。つつは よこに すると ころがり、立てると ころがらない。はこは ころがらない。" caption={caption}>
      <BallS cx={85} cy={62} r={30} />
      <path d="M40 98l-14 0M40 98l8 -6M40 98l8 6M130 98l14 0M130 98l-8 -6M130 98l-8 6" stroke={BLUE} strokeWidth={3} strokeLinecap="round" fill="none" />
      <Mark x={150} y={26} ok />
      <T x={85} y={134} size={16}>ボール</T>
      <T x={85} y={154} size={15}>どの むきでも</T>
      <TsutsuS x={205} y={44} w={80} h={36} side />
      <path d="M300 62h22M322 62l-8 -6M322 62l-8 6" stroke={BLUE} strokeWidth={3} strokeLinecap="round" fill="none" />
      <Mark x={320} y={26} ok />
      <T x={255} y={134} size={16}>つつ(よこ)</T>
      <T x={255} y={154} size={15}>ころがる</T>
      <TsutsuS x={62} y={196} w={44} h={44} />
      <Mark x={150} y={196} ok={false} />
      <T x={85} y={272} size={16}>つつ(立てる)</T>
      <BoxS x={205} y={196} w={52} h={42} d={18} />
      <Mark x={320} y={196} ok={false} />
      <T x={255} y={272} size={16}>はこ</T>
    </Pict>
  );
}

/** つみやすい かたち(たいらな めん) */
function KatachiTsumu({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={220} label="はこは 上に つみ かさねられる。ボールは はこの 上に のせると ころがって おちる。たいらな めんに いろが ついて いる。" caption={caption}>
      <g stroke={INK} strokeWidth={2} strokeLinejoin="round">
        <path d="M30 150h70v44h-70z" fill="#e6ebff" />
        <path d="M30 150l16 -14h70l-16 14z" fill="#ffd23f" />
        <path d="M100 150l16 -14v44l-16 14z" fill="#a9baff" />
        <path d="M30 106h70v44h-70z" fill="#e6ebff" />
        <path d="M30 106l16 -14h70l-16 14z" fill="#ffd23f" />
        <path d="M100 106l16 -14v44l-16 14z" fill="#a9baff" />
      </g>
      <Mark x={150} y={104} ok />
      <T x={72} y={216} size={16}>はこは つめる</T>
      <g stroke={INK} strokeWidth={2} strokeLinejoin="round">
        <path d="M210 150h70v44h-70z" fill="#e6ebff" />
        <path d="M210 150l16 -14h70l-16 14z" fill="#ffd23f" />
        <path d="M280 150l16 -14v44l-16 14z" fill="#a9baff" />
      </g>
      <BallS cx={262} cy={104} r={24} />
      <path d="M290 118q18 14 24 40" stroke={BLUE} strokeWidth={3} fill="none" strokeLinecap="round" />
      <path d="M314 158l-8 -8l-4 12z" fill={BLUE} />
      <Mark x={320} y={96} ok={false} />
      <T x={255} y={216} size={16}>ボールは おちる</T>
      <T x={170} y={20} size={15} color="#b8860b">きいろい ところが たいらな めん</T>
    </Pict>
  );
}

function Koma({ x, y, children }: { x: number; y: number; children: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={0} y={0} width={96} height={86} rx={6} fill={PAPER} stroke={SOFT} strokeWidth={2} />
      {children}
    </g>
  );
}

/** はこ・つつを 紙に おいて、まわりを なぞる */
function KatachiNazoru({ caption }: { caption?: string }) {
  const arrow = (x: number, y: number) => <path d={`M${x} ${y}h14M${x + 14} ${y}l-6 -5M${x + 14} ${y}l-6 5`} stroke={INK} strokeWidth={2.5} fill="none" strokeLinecap="round" />;
  return (
    <Pict w={340} h={290} label="はこを 紙に おいて、えんぴつで まわりを なぞって、はこを どけると しかくが のこる。つつも おなじで、まるが のこる。" caption={caption}>
      <Koma x={4} y={8}><BoxS x={22} y={30} w={40} h={32} d={14} /></Koma>
      {arrow(102, 51)}
      <Koma x={122} y={8}>
        <rect x={20} y={28} width={52} height={36} fill="none" stroke={BLUE} strokeWidth={3} strokeDasharray="6 4" />
        <BoxS x={22} y={30} w={40} h={32} d={14} />
      </Koma>
      {arrow(222, 51)}
      <Koma x={240} y={8}>
        <rect x={22} y={26} width={52} height={36} fill="#dbe6ff" stroke={BLUE} strokeWidth={3.5} />
      </Koma>
      <T x={52} y={118} size={15}>1 おく</T>
      <T x={170} y={118} size={15}>2 なぞる</T>
      <T x={288} y={118} size={15}>3 どける</T>
      <Koma x={4} y={146}><TsutsuS x={28} y={32} w={42} h={30} /></Koma>
      {arrow(102, 189)}
      <Koma x={122} y={146}>
        <ellipse cx={49} cy={62} rx={22} ry={11} fill="none" stroke={BLUE} strokeWidth={3} strokeDasharray="6 4" />
        <TsutsuS x={28} y={32} w={42} h={30} />
      </Koma>
      {arrow(222, 189)}
      <Koma x={240} y={146}>
        <ellipse cx={48} cy={44} rx={24} ry={24} fill="#dbe6ff" stroke={BLUE} strokeWidth={3.5} />
      </Koma>
      <T x={52} y={256} size={15}>1 おく</T>
      <T x={170} y={256} size={15}>2 なぞる</T>
      <T x={288} y={256} size={15}>3 どける</T>
      <T x={170} y={282} size={16} color={RED}>はこ → しかく、つつ → まる</T>
    </Pict>
  );
}

export const S1 = {
  "s1-tokei-hari": TokeiHari,
  "s1-tokei-choudo": TokeiChoudo,
  "s1-tokei-han": TokeiHan,
  "s1-tokei-memori": TokeiMemori,
  "s1-tokei-5zutsu": Tokei5zutsu,
  "s1-tokei-aida": TokeiAida,
  "s1-tokei-48": Tokei48,
  "s1-line-tobu": LineTobu,
  "s1-nanbanme-mukai": NanbanmeMukai,
  "s1-nagasa-hamidashi": NagasaHamidashi,
  "s1-line-ikutsu": LineIkutsu,
  "s1-line-modoru": LineModoru,
  "s1-line-modoru2": LineModoru2,
  "s1-line-kazu20": LineKazu20,
  "s1-tokei-han12": TokeiHan12,
  "s1-zu-boku": ZuBoku,
  "s1-zu-mae": ZuMae,
  "s1-seiri-sorosu": SeiriSorosu,
  "s1-seiri-hamidashi": SeiriHamidashi,
  "s1-nagasa-zure": NagasaZure,
  "s1-nagasa-te": NagasaTe,
  "s1-kasa-utsusu": KasaUtsusu,
  "s1-kasa-onaji": KasaOnaji,
  "s1-hirosa-kasane": HirosaKasane,
  "s1-katachi-names": KatachiNames,
  "s1-katachi-korogaru": KatachiKorogaru,
  "s1-katachi-tsumu": KatachiTsumu,
  "s1-katachi-nazoru": KatachiNazoru,
};
