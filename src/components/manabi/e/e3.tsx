import type { ReactNode } from "react";
import { Pict, Tag, Arrow, INK, SOFT, RED, BLUE, GREEN, YELLOW, SKY, GROUND } from "./kit";

/* 3年 理科の 名前を指した絵。id は「単元-何の絵か」 */

const LEAF = "#6fbf73";
const LEAF2 = "#3f9a52";
const BROWN = "#7a5a34";
const WATER = "#3a9bdc";
const PAPER = "#fffdf5";

/** 指す線と点(字から はなして 引く。Tag の 線が 字に かぶる ときに つかう) */
function Dot({ from, to, hi }: { from: [number, number]; to: [number, number]; hi?: boolean }) {
  const c = hi ? RED : INK;
  return (
    <g>
      <line x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} stroke={c} strokeWidth={1.6} />
      <circle cx={to[0]} cy={to[1]} r={3} fill={c} />
    </g>
  );
}

/** 色つきの 字(Tag は 色が 2 しゅるい だけ なので) */
function Txt({ x, y, anchor = "start", color = INK, size = 15, children }: { x: number; y: number; anchor?: "start" | "middle" | "end"; color?: string; size?: number; children: string }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={900} fill={color} stroke="#fff" strokeWidth={4} paintOrder="stroke">
      {children}
    </text>
  );
}

/** タンポポ: ふまれる みちばたと、草の 中で 葉の すがたが ちがう */
function Tanpopo({ x, tall }: { x: number; tall: boolean }) {
  const leaf = (a: number, len: number) => (
    <path d={`M0 0Q${len * 0.3} -9 ${len} -3Q${len * 0.55} 8 0 3Z`} fill={LEAF} stroke={LEAF2} strokeWidth={1.8} transform={`rotate(${a})`} />
  );
  return (
    <g transform={`translate(${x} 150)`}>
      {tall ? (
        <>
          {[-70, -50, -112, -130].map((a, i) => <g key={i}>{leaf(a, 62 - (i % 2) * 8)}</g>)}
          <path d="M0 0V-92" stroke={LEAF2} strokeWidth={4} strokeLinecap="round" />
          <circle cx={0} cy={-100} r={14} fill={YELLOW} stroke={INK} strokeWidth={1.8} />
        </>
      ) : (
        <>
          {[-8, -28, -152, -172, -188].map((a, i) => <g key={i}>{leaf(a, 46 - (i % 2) * 6)}</g>)}
          <path d="M0 0V-30" stroke={LEAF2} strokeWidth={4} strokeLinecap="round" />
          <circle cx={0} cy={-38} r={13} fill={YELLOW} stroke={INK} strokeWidth={1.8} />
        </>
      )}
    </g>
  );
}

function ShizenTanpopo({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={236} label="同じ タンポポでも、人に ふまれる みちばたでは 葉が 地面に ひらたく ひろがり、草の 中では 葉が 上へ 長く のびる。" caption={caption}>
      <rect x={0} y={150} width={340} height={86} fill={GROUND} />
      <rect x={174} y={60} width={166} height={90} fill="#dff1d8" />
      {[196, 210, 232, 252, 286, 304, 322].map((x, i) => <path key={x} d={`M${x} 150Q${x - 4} ${110 - (i % 3) * 8} ${x + (i % 2 ? 6 : -6)} ${84 - (i % 3) * 6}`} stroke="#8fcf7e" strokeWidth={3} fill="none" strokeLinecap="round" />)}
      <path d="M0 150H340" stroke={BROWN} strokeWidth={2} />
      <line x1={170} y1={20} x2={170} y2={224} stroke={SOFT} strokeWidth={1.2} strokeDasharray="4 5" />
      <Tanpopo x={80} tall={false} />
      <Tanpopo x={254} tall />
      <Tag x={80} y={26} anchor="middle">みちばた</Tag>
      <Tag x={254} y={26} anchor="middle">くさの なか</Tag>
      <Tag x={20} y={188} to={[48, 148]} anchor="start">は</Tag>
      <Tag x={20} y={210} anchor="start">ひらたく ひろがる</Tag>
      <Tag x={190} y={188} to={[222, 140]} anchor="start">は</Tag>
      <Tag x={190} y={210} anchor="start">ながく のびる</Tag>
    </Pict>
  );
}

/** かんさつカードの 見本 */
function ShizenCard({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={248} label="観察カードの 見本。日づけ、場所、絵、気づいた こと、見つけた もの、書いた 人の 名前を 書く。" caption={caption}>
      <rect x={10} y={8} width={320} height={232} rx={10} fill={PAPER} stroke={INK} strokeWidth={2.4} />
      <path d="M10 44H330M10 80H330M200 80V176M10 176H330" stroke={SOFT} strokeWidth={1.4} />
      <text x={22} y={32} fontSize={15} fontWeight={900} fill={INK}>ひづけ</text>
      <text x={96} y={32} fontSize={16} fontWeight={700} fill={BLUE}>4月18日</text>
      <text x={22} y={68} fontSize={15} fontWeight={900} fill={INK}>ばしょ</text>
      <text x={96} y={68} fontSize={16} fontWeight={700} fill={BLUE}>こうてい</text>
      <text x={22} y={100} fontSize={15} fontWeight={900} fill={INK}>え</text>
      <text x={210} y={100} fontSize={15} fontWeight={900} fill={INK}>きづいた こと</text>
      <text x={210} y={128} fontSize={16} fontWeight={700} fill={BLUE}>はが</text>
      <text x={210} y={148} fontSize={15} fontWeight={700} fill={BLUE}>ぎざぎざ</text>
      <text x={210} y={168} fontSize={15} fontWeight={700} fill={BLUE}>はなは きいろ</text>
      <g transform="translate(100 168) scale(0.9)">
        {[-12, -34, -148, -168].map((a, i) => <path key={i} d="M0 0Q14 -9 44 -3Q24 8 0 3Z" fill={LEAF} stroke={LEAF2} strokeWidth={1.6} transform={`rotate(${a})`} />)}
        <path d="M0 0V-46" stroke={LEAF2} strokeWidth={3.5} strokeLinecap="round" />
        <circle cx={0} cy={-56} r={12} fill={YELLOW} stroke={INK} strokeWidth={1.6} />
      </g>
      <text x={22} y={198} fontSize={15} fontWeight={900} fill={INK}>みつけた もの: タンポポ</text>
      <text x={22} y={224} fontSize={15} fontWeight={900} fill={INK}>かいた 人: ひのはら たろう</text>
    </Pict>
  );
}

/** むしめがねの つかい方 */
function ShizenMushimegane({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={196} label="虫めがねは 目に ちかづけて もち、見る ものの ほうを 前後に うごかして ピントを あわせる。" caption={caption}>
      {/* め */}
      <ellipse cx={46} cy={84} rx={26} ry={17} fill="#fff" stroke={INK} strokeWidth={2.2} />
      <circle cx={54} cy={84} r={9} fill="#5b4a2f" /><circle cx={56} cy={82} r={3} fill="#fff" />
      <path d="M22 66Q46 52 70 66" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      {/* むしめがね */}
      <circle cx={110} cy={84} r={30} fill="#dff1ff" fillOpacity={0.6} stroke={INK} strokeWidth={4} />
      <path d="M112 116L124 160" stroke={BROWN} strokeWidth={8} strokeLinecap="round" />
      <path d="M96 70Q104 62 116 64" stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" />
      {/* は */}
      <path d="M240 60Q282 50 312 84Q272 118 240 100Q232 80 240 60Z" fill={LEAF} stroke={LEAF2} strokeWidth={2.2} />
      <path d="M246 82Q276 80 306 84" stroke={LEAF2} strokeWidth={1.6} fill="none" />
      <Arrow from={[262, 142]} to={[218, 142]} color={BLUE} width={3} />
      <Arrow from={[218, 142]} to={[262, 142]} color={BLUE} width={3} />
      <Tag x={110} y={30} to={[110, 56]} anchor="middle">むしめがね</Tag>
      <Tag x={24} y={142} to={[44, 104]} anchor="start" hi>めに ちかく</Tag>
      <Tag x={240} y={176} anchor="middle">みる ものを うごかす</Tag>
    </Pict>
  );
}

/** こん虫の体: あたま・むね(ふし3つ)・はら、あし6本はむねから、しょっ角 */
function KonchuKarada({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={230} label="こん虫の 体は あたま・むね・はらの 3つに 分かれ、むねから あしが 6本 出て いる。はらの 線は ふし(体の つぎめ)。" caption={caption}>
      {/* あし(むねから 左右3本ずつ) */}
      <g stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round">
        <path d="M140 118L120 84L106 72" /><path d="M160 120L160 76L150 58" /><path d="M180 118L198 86L212 74" />
        <path d="M140 132L120 166L106 180" /><path d="M160 134L160 176L150 196" /><path d="M180 132L198 168L212 182" />
      </g>
      {/* しょっ角 */}
      <g stroke={INK} strokeWidth={2.5} fill="none" strokeLinecap="round">
        <path d="M96 116Q80 96 70 80" /><path d="M96 132Q80 152 70 168" />
      </g>
      {/* あたま・むね・はら */}
      <ellipse cx={108} cy={124} rx={16} ry={15} fill="#5b4a2f" stroke={INK} strokeWidth={2} />
      <ellipse cx={240} cy={125} rx={52} ry={26} fill={GREEN} stroke={INK} strokeWidth={2} />
      <rect x={128} y={106} width={64} height={38} rx={14} fill="#7a6238" stroke={INK} strokeWidth={2} />
      <path d="M149 107V143M170 107V143" stroke="#fff" strokeWidth={1.6} opacity={0.7} />
      <g stroke={INK} strokeWidth={1.4} opacity={0.5}>
        <path d="M214 102V148" /><path d="M234 100V150" /><path d="M254 101V149" /><path d="M274 106V144" />
      </g>
      <Tag x={60} y={40} to={[106, 116]} anchor="middle">あたま</Tag>
      <Tag x={160} y={30} to={[168, 108]} anchor="middle">むね</Tag>
      <Tag x={262} y={40} to={[246, 110]} anchor="middle">はら</Tag>
      <Tag x={20} y={210} to={[72, 166]}>しょっかく</Tag>
      <Tag x={226} y={214} to={[204, 178]}>あし(6本)</Tag>
      <Tag x={296} y={196} to={[274, 146]} anchor="start">ふし</Tag>
    </Pict>
  );
}

/** あしの つけね: むねの 3つの ふしから 2本ずつ */
function KonchuMune({ caption }: { caption?: string }) {
  const cols = [RED, BLUE, GREEN];
  const dx = [-16, 0, 16];
  return (
    <Pict w={340} h={244} label="むねには ふしが 3つ ある。1つの ふしから、あしが 2本ずつ(右と左に 1本ずつ) 出て いる。だから あしは ぜんぶで 6本。" caption={caption}>
      {/* あし */}
      {[0, 1, 2].map((i) => {
        const xc = 110 + i * 60;
        const d = dx[i];
        return (
          <g key={i} stroke={cols[i]} strokeWidth={4.5} fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d={`M${xc} 92L${xc + d} 62L${xc + d * 1.7} 46`} />
            <path d={`M${xc} 144L${xc + d} 174L${xc + d * 1.7} 190`} />
          </g>
        );
      })}
      {/* あたま・はら(うすく) */}
      <circle cx={52} cy={118} r={22} fill="#5b4a2f" stroke={INK} strokeWidth={2} opacity={0.5} />
      <ellipse cx={304} cy={118} rx={34} ry={22} fill={GREEN} stroke={INK} strokeWidth={2} opacity={0.4} />
      {/* むね: 3つの ふし */}
      {[0, 1, 2].map((i) => <rect key={i} x={80 + i * 60} y={92} width={60} height={52} rx={i === 1 ? 4 : 10} fill="#7a6238" stroke={INK} strokeWidth={2.4} />)}
      <path d="M82 28V22H258V28" fill="none" stroke={INK} strokeWidth={2} />
      <Tag x={170} y={16} anchor="middle" hi>むねの ふし 3つ</Tag>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <Txt x={110 + i * 60} y={118} anchor="middle" color="#fff" size={22}>{String(i + 1)}</Txt>
          <Txt x={110 + i * 60} y={214} anchor="middle" color={cols[i]}>{`ふし ${i + 1}`}</Txt>
          <Txt x={110 + i * 60} y={234} anchor="middle" color={cols[i]}>2本</Txt>
        </g>
      ))}
      <Tag x={34} y={172} anchor="middle">あたま</Tag>
      <Tag x={304} y={172} anchor="middle">はら</Tag>
    </Pict>
  );
}

/** チョウの育ち: たまご → ようちゅう(あおむし) → さなぎ → せいちゅう */
function KonchuSodachi({ caption }: { caption?: string }) {
  const cx = [42, 127, 212, 297];
  return (
    <Pict w={340} h={150} label="モンシロチョウは、たまご、ようちゅう(こどもの あおむし)、さなぎ、せいちゅう(おとなの チョウ)の じゅんに 育つ。" caption={caption}>
      <g transform="translate(0 -26)">
      {/* たまご: キャベツの葉の上 */}
      <g>
        <path d="M14 108Q40 66 72 96Q64 118 34 120Q18 120 14 108Z" fill={LEAF} stroke={LEAF2} strokeWidth={2} />
        <path d="M20 110Q42 94 66 98" stroke={LEAF2} strokeWidth={1.5} fill="none" />
        {[34, 44, 54].map((x, i) => <ellipse key={x} cx={x} cy={84 - (i === 1 ? 2 : 0)} rx={3.4} ry={7} fill="#f6d94a" stroke={INK} strokeWidth={1.4} />)}
      </g>
      {/* ようちゅう(あおむし) */}
      <g>
        <path d="M96 112H160" stroke={GREEN} strokeWidth={3} strokeLinecap="round" />
        {[102, 114, 126, 138].map((x) => <circle key={x} cx={x} cy={96} r={9} fill={LEAF} stroke={INK} strokeWidth={1.6} />)}
        <circle cx={152} cy={94} r={11} fill="#a5db8a" stroke={INK} strokeWidth={1.8} />
        <circle cx={156} cy={91} r={2} fill={INK} />
        {[104, 116, 128, 140].map((x) => <path key={x} d={`M${x} 104v8`} stroke={INK} strokeWidth={2} strokeLinecap="round" />)}
      </g>
      {/* さなぎ */}
      <g>
        <path d="M212 40V62" stroke={SOFT} strokeWidth={2} />
        <path d="M212 56Q198 62 198 88Q198 114 212 124Q226 114 226 88Q226 62 212 56Z" fill="#b9c98a" stroke={INK} strokeWidth={2} />
        <path d="M200 80Q212 86 224 80M200 96Q212 102 224 96M202 110Q212 114 222 110" stroke={INK} strokeWidth={1.3} opacity={0.5} fill="none" />
      </g>
      {/* せいちゅう(チョウ) */}
      <g>
        <ellipse cx={282} cy={78} rx={15} ry={20} fill="#fff" stroke={INK} strokeWidth={2} transform="rotate(-25 282 78)" />
        <ellipse cx={312} cy={78} rx={15} ry={20} fill="#fff" stroke={INK} strokeWidth={2} transform="rotate(25 312 78)" />
        <ellipse cx={284} cy={102} rx={11} ry={14} fill="#fff" stroke={INK} strokeWidth={2} transform="rotate(15 284 102)" />
        <ellipse cx={310} cy={102} rx={11} ry={14} fill="#fff" stroke={INK} strokeWidth={2} transform="rotate(-15 310 102)" />
        <circle cx={278} cy={68} r={3} fill={INK} /><circle cx={316} cy={68} r={3} fill={INK} />
        <ellipse cx={297} cy={92} rx={4.5} ry={22} fill="#5b4a2f" stroke={INK} strokeWidth={1.5} />
        <path d="M295 70Q290 58 286 54M299 70Q304 58 308 54" stroke={INK} strokeWidth={1.8} fill="none" strokeLinecap="round" />
      </g>
      {[0, 1, 2].map((i) => <Arrow key={i} from={[cx[i] + 36, 92]} to={[cx[i + 1] - 36, 92]} color={SOFT} width={2.5} />)}
      <Tag x={42} y={150} anchor="middle">たまご</Tag>
      <Tag x={127} y={150} anchor="middle">ようちゅう</Tag>
      <Tag x={127} y={168} anchor="middle">こども(あおむし)</Tag>
      <Tag x={212} y={150} anchor="middle">さなぎ</Tag>
      <Tag x={297} y={150} anchor="middle">せいちゅう</Tag>
      <Tag x={297} y={168} anchor="middle">おとな</Tag>
      </g>
    </Pict>
  );
}

/** バッタの育ち: たまご → ようちゅう(小さなバッタ) → せいちゅう。さなぎは ない */
function Batta({ x, y, s, wing, c = "#8fbf4e" }: { x: number; y: number; s: number; wing?: boolean; c?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-22 6L-34 -10L-26 -22M-10 8L-14 -14L-4 -26" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M2 8L-4 26L10 28L24 20" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx={0} cy={0} rx={30} ry={11} fill={c} stroke={INK} strokeWidth={2} />
      {wing && <path d="M-26 -6Q4 -16 38 4Q10 8 -26 -2Z" fill="#c9a96a" stroke={INK} strokeWidth={1.5} />}
      <ellipse cx={-32} cy={-6} rx={11} ry={10} fill={c} stroke={INK} strokeWidth={2} />
      <circle cx={-36} cy={-9} r={2.2} fill={INK} />
      <path d="M-40 -14Q-50 -26 -56 -28" stroke={INK} strokeWidth={1.8} fill="none" strokeLinecap="round" />
    </g>
  );
}

function KonchuBatta({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={176} label="バッタは、たまご、ようちゅう(小さな バッタ)、せいちゅうの じゅんに 育ち、さなぎには ならない。" caption={caption}>
      {/* たまご: 土の中のかたまり */}
      <ellipse cx={52} cy={92} rx={36} ry={20} fill={GROUND} stroke={BROWN} strokeWidth={2} />
      {[36, 50, 64, 44, 58].map((x, i) => <ellipse key={i} cx={x} cy={88 + (i % 2) * 8} rx={4} ry={7} fill="#f3e6a6" stroke={BROWN} strokeWidth={1.2} transform={`rotate(${i * 20 - 30} ${x} ${88 + (i % 2) * 8})`} />)}
      <Batta x={170} y={92} s={0.9} />
      <Batta x={284} y={86} s={1.15} wing />
      <Arrow from={[96, 92]} to={[116, 92]} color={SOFT} width={2.5} />
      <Arrow from={[216, 92]} to={[236, 92]} color={SOFT} width={2.5} />
      <Tag x={52} y={150} anchor="middle">たまご</Tag>
      <Tag x={170} y={150} anchor="middle">ようちゅう</Tag>
      <Tag x={284} y={150} anchor="middle">せいちゅう</Tag>
      <Tag x={170} y={30} anchor="middle">さなぎは ない</Tag>
    </Pict>
  );
}

/** あしが6本: 3本ずつ地面について あるく */
function KonchuAshi({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={236} label="あるくとき、こん虫は あし6本のうち 3本を 地面に つけ、のこりの 3本を あげる。つけた 3本の あしで さんかくが できて、たおれない。" caption={caption}>
      {/* つけた3本で できる さんかく */}
      <polygon points="106,72 212,74 150,196" fill={RED} opacity={0.12} stroke={RED} strokeWidth={2} strokeDasharray="6 5" />
      {/* あげている3本 */}
      <g stroke={SOFT} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.85}>
        <path d="M160 120L160 76L150 58" /><path d="M140 132L120 166L106 180" /><path d="M180 132L198 168L212 182" />
      </g>
      {/* つけている3本 */}
      <g stroke={RED} strokeWidth={4} fill="none" strokeLinecap="round">
        <path d="M140 118L120 84L106 72" /><path d="M180 118L198 86L212 74" /><path d="M160 134L160 176L150 196" />
      </g>
      {[[106, 72], [212, 74], [150, 196]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={6} fill={RED} stroke="#fff" strokeWidth={2} />)}
      {[[106, 180], [212, 182], [150, 58]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={4.5} fill="#fff" stroke={SOFT} strokeWidth={2} />)}
      <ellipse cx={108} cy={124} rx={16} ry={15} fill="#5b4a2f" stroke={INK} strokeWidth={2} />
      <ellipse cx={240} cy={125} rx={52} ry={26} fill={GREEN} stroke={INK} strokeWidth={2} />
      <rect x={128} y={106} width={64} height={38} rx={14} fill="#7a6238" stroke={INK} strokeWidth={2} />
      <path d="M149 107V143M170 107V143" stroke="#fff" strokeWidth={1.6} opacity={0.7} />
      <Tag x={256} y={46} to={[214, 74]} anchor="middle" hi>じめんに つけた 3本</Tag>
      <Tag x={268} y={214} to={[214, 184]} anchor="middle">あげた 3本</Tag>
      <Tag x={22} y={218} anchor="start">しろい ○ は あげた あし</Tag>
    </Pict>
  );
}

/** こん虫と クモ: 体の分かれ方と あしの数 */
function KonchuKumo({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={232} label="こん虫は 体が 3つに 分かれて あし6本。クモは 体が 2つに 分かれて あし8本で、こんちゅうでは ない。" caption={caption}>
      <line x1={170} y1={20} x2={170} y2={170} stroke={SOFT} strokeWidth={1.5} strokeDasharray="5 5" />
      {/* こん虫(アリ) */}
      <g stroke={INK} strokeWidth={2.6} fill="none" strokeLinecap="round">
        <path d="M70 84L56 60M84 86L84 56M98 84L112 62M70 98L54 124M84 100L84 130M98 98L114 122" />
      </g>
      <circle cx={48} cy={92} r={10} fill="#5b4a2f" stroke={INK} strokeWidth={2} />
      <ellipse cx={84} cy={92} rx={17} ry={11} fill="#7a6238" stroke={INK} strokeWidth={2} />
      <ellipse cx={128} cy={92} rx={24} ry={15} fill={GREEN} stroke={INK} strokeWidth={2} />
      <path d="M40 86Q34 74 28 70M40 98Q34 110 28 114" stroke={INK} strokeWidth={2} fill="none" strokeLinecap="round" />
      <Tag x={85} y={30} anchor="middle">こんちゅう</Tag>
      <Tag x={85} y={160} anchor="middle">3つに わかれる</Tag>
      <Tag x={85} y={184} anchor="middle">あし 6本</Tag>
      {/* クモ */}
      <g stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M246 88L228 62L214 62M246 94L222 84L208 90M246 100L222 112L208 108M246 106L228 130L214 134" />
        <path d="M266 88L284 62L298 62M266 94L290 84L304 90M266 100L290 112L304 108M266 106L284 130L298 134" />
      </g>
      <ellipse cx={256} cy={96} rx={14} ry={13} fill="#6a5a7a" stroke={INK} strokeWidth={2} />
      <ellipse cx={256} cy={122} rx={19} ry={22} fill="#8a7a9a" stroke={INK} strokeWidth={2} />
      <Tag x={255} y={30} anchor="middle">クモ</Tag>
      <Tag x={255} y={160} anchor="middle">2つに わかれる</Tag>
      <Tag x={255} y={184} anchor="middle">あし 8本</Tag>
      <Tag x={255} y={216} anchor="middle" hi>こんちゅうでは ない</Tag>
    </Pict>
  );
}

function Aomushi({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-30 12H30" stroke={GREEN} strokeWidth={3} strokeLinecap="round" />
      {[-28, -14, 0, 14].map((dx) => <circle key={dx} cx={dx} cy={0} r={10} fill={LEAF} stroke={INK} strokeWidth={1.6} />)}
      <circle cx={28} cy={-3} r={12} fill="#a5db8a" stroke={INK} strokeWidth={1.8} />
      <circle cx={33} cy={-6} r={2.2} fill={INK} />
      {[-26, -12, 2, 16].map((dx) => <path key={dx} d={`M${dx} 8v8`} stroke={INK} strokeWidth={2} strokeLinecap="round" />)}
    </g>
  );
}

function Chou({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={-14} cy={-14} rx={15} ry={20} fill="#fff" stroke={INK} strokeWidth={2} transform="rotate(-25 -14 -14)" />
      <ellipse cx={16} cy={-14} rx={15} ry={20} fill="#fff" stroke={INK} strokeWidth={2} transform="rotate(25 16 -14)" />
      <ellipse cx={-12} cy={10} rx={11} ry={14} fill="#fff" stroke={INK} strokeWidth={2} transform="rotate(15 -12 10)" />
      <ellipse cx={14} cy={10} rx={11} ry={14} fill="#fff" stroke={INK} strokeWidth={2} transform="rotate(-15 14 10)" />
      <ellipse cx={1} cy={0} rx={4.5} ry={22} fill="#5b4a2f" stroke={INK} strokeWidth={1.5} />
      <path d="M-1 -22Q-6 -34 -10 -38M3 -22Q8 -34 12 -38" stroke={INK} strokeWidth={1.8} fill="none" strokeLinecap="round" />
    </g>
  );
}

/** さなぎの 中: あおむしの 体が どろどろに なって、チョウの 体に つくりかわる */
function KonchuSanagi({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={236} label="あおむしが さなぎに なる。さなぎの 中では、あおむしの 体が いったん どろどろに とけて、チョウの 体に つくりかわる。そして チョウが 出て くる。" caption={caption}>
      <Aomushi x={52} y={112} />
      <Arrow from={[94, 112]} to={[128, 112]} color={SOFT} width={2.5} />
      {/* さなぎ(きりひらいた ところ) */}
      <path d="M170 30V46" stroke={SOFT} strokeWidth={2} />
      <g transform="translate(170 108) scale(1.85)">
        <path d="M0 -32Q-14 -26 -14 0Q-14 26 0 36Q14 26 14 0Q14 -26 0 -32Z" fill="#b9c98a" stroke={INK} strokeWidth={1.4} />
        <path d="M0 -24Q-9 -18 -9 0Q-9 20 0 28Q9 20 9 0Q9 -18 0 -24Z" fill="#f5e6b0" stroke={INK} strokeWidth={0.9} strokeDasharray="2 2" />
        {[[-3, -12, "#e8a05a"], [3, -3, "#d98aa5"], [-2, 6, "#8fbf4e"], [4, 14, "#e8c25a"], [-4, 18, "#d98aa5"]].map(([cx, cy, c], i) => <circle key={i} cx={cx as number} cy={cy as number} r={2.6} fill={c as string} />)}
      </g>
      <Arrow from={[212, 112]} to={[246, 112]} color={SOFT} width={2.5} />
      <Chou x={290} y={112} />
      <Tag x={52} y={196} anchor="middle">あおむし</Tag>
      <Tag x={170} y={196} anchor="middle" hi>さなぎの なか</Tag>
      <Tag x={170} y={218} anchor="middle">どろどろに とける</Tag>
      <Tag x={290} y={196} anchor="middle">チョウ</Tag>
    </Pict>
  );
}

function Hana({ x, y, kona }: { x: number; y: number; kona?: boolean }) {
  return (
    <g>
      <path d={`M${x} ${y + 16}V${y + 92}`} stroke={GREEN} strokeWidth={4} strokeLinecap="round" />
      <ellipse cx={x - 22} cy={y + 70} rx={14} ry={6} fill={LEAF} stroke={LEAF2} strokeWidth={1.6} transform={`rotate(-20 ${x - 22} ${y + 70})`} />
      {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={x} cy={y - 14} rx={8} ry={13} fill="#ffb7c9" stroke={INK} strokeWidth={1.5} transform={`rotate(${a} ${x} ${y})`} />)}
      <circle cx={x} cy={y} r={8} fill={YELLOW} stroke={INK} strokeWidth={1.5} />
      {kona && [[-4, -3], [3, -4], [4, 3], [-3, 4], [0, 0]].map(([dx, dy], i) => <circle key={i} cx={x + dx} cy={y + dy} r={1.8} fill="#fff7c2" stroke={INK} strokeWidth={0.8} />)}
    </g>
  );
}

function Hachi({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={0} cy={0} rx={14} ry={9} fill={YELLOW} stroke={INK} strokeWidth={2} />
      <path d="M-6 -8V8M2 -8V8" stroke={INK} strokeWidth={2.4} />
      <ellipse cx={-4} cy={-14} rx={9} ry={5} fill="#dff1ff" stroke={INK} strokeWidth={1.3} />
      <circle cx={16} cy={-1} r={5} fill="#5b4a2f" />
    </g>
  );
}

/** 花から 花へ: ミツバチが こなを はこぶと 実が できる */
function KonchuKafun({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={266} label="ミツバチは 花の こなを つけて、べつの 花へ とんで いく。べつの 花の こなが 花に つくと、実が できる。" caption={caption}>
      <Hana x={58} y={74} kona />
      <Hana x={282} y={74} />
      <path d="M84 62Q170 -2 256 62" fill="none" stroke={SOFT} strokeWidth={2.4} strokeDasharray="5 6" />
      <Arrow from={[236, 50]} to={[256, 64]} color={SOFT} width={2.4} />
      <Hachi x={170} y={26} />
      <Tag x={58} y={22} anchor="middle">はな</Tag>
      <Tag x={12} y={122} to={[54, 76]} anchor="start" hi>こな</Tag>
      <Tag x={282} y={22} anchor="middle">べつの はな</Tag>
      <Tag x={170} y={60} anchor="middle">ハチ</Tag>
      <Arrow from={[282, 178]} to={[282, 198]} color={RED} width={3} />
      <ellipse cx={282} cy={214} rx={12} ry={16} fill="#a5db8a" stroke={INK} strokeWidth={1.8} />
      <Tag x={262} y={218} anchor="end">み が できる</Tag>
      <Tag x={170} y={254} anchor="middle" hi>べつの はなの こなが つくと</Tag>
    </Pict>
  );
}

/** おちば → 虫 → ふん → つち */
function KonchuTsuchi({ caption }: { caption?: string }) {
  const cx = [42, 127, 212, 297];
  return (
    <Pict w={340} h={206} label="虫が おちばを 食べて、ふんを する。その ふんが やがて 土に なる。" caption={caption}>
      {/* おちば */}
      <path d="M20 96Q42 66 66 92Q44 116 20 96Z" fill="#c98a3f" stroke={INK} strokeWidth={1.8} />
      <path d="M24 96Q44 88 62 92" stroke={INK} strokeWidth={1.2} fill="none" />
      {/* 虫(ダンゴムシ) */}
      <ellipse cx={127} cy={94} rx={26} ry={15} fill="#5b4a2f" stroke={INK} strokeWidth={1.8} />
      <path d="M112 82Q127 76 142 82M110 90H144M112 98H142" stroke="#8a7a5a" strokeWidth={1.4} fill="none" />
      <circle cx={150} cy={90} r={6} fill="#7a6238" stroke={INK} strokeWidth={1.5} />
      <path d="M114 106l-4 8M127 108v8M140 106l4 8" stroke={INK} strokeWidth={2} strokeLinecap="round" />
      {/* ふん */}
      {[[196, 100], [212, 92], [228, 102], [206, 108]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={9} ry={5.5} fill="#6b4a2a" stroke={INK} strokeWidth={1.4} transform={`rotate(${i * 25 - 20} ${x} ${y})`} />)}
      {/* つち */}
      <path d="M262 112Q297 70 332 112Z" fill="#8b6b43" stroke={INK} strokeWidth={1.8} />
      <path d="M297 78V62M297 66Q287 58 283 62M297 70Q307 60 313 64" stroke={LEAF2} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      {[0, 1, 2].map((i) => <Arrow key={i} from={[cx[i] + 32, 92]} to={[cx[i + 1] - 32, 92]} color={SOFT} width={2.4} />)}
      <Tag x={42} y={142} anchor="middle">おちば</Tag>
      <Tag x={127} y={142} anchor="middle">むし</Tag>
      <Tag x={212} y={142} anchor="middle">ふん</Tag>
      <Tag x={297} y={142} anchor="middle" hi>つち</Tag>
      <Tag size={16} x={85} y={170} anchor="middle">たべる</Tag>
      <Tag size={16} x={170} y={170} anchor="middle">ふんを</Tag>
      <Tag size={16} x={170} y={190} anchor="middle">だす</Tag>
      <Tag size={16} x={255} y={170} anchor="middle">つちに</Tag>
      <Tag size={16} x={255} y={190} anchor="middle">なる</Tag>
    </Pict>
  );
}

/** 虫の やくだち: 花の こな・土にもどす・鳥の ごはん */
function KonchuYaku({ caption }: { caption?: string }) {
  return (
    <Pict w={360} h={210} label="こん虫は、花の こなを はこんで 実を つくり、おちばを 土に もどし、鳥や 魚の ごはんにも なっている。" caption={caption}>
      <line x1={120} y1={16} x2={120} y2={150} stroke={SOFT} strokeWidth={1.2} strokeDasharray="4 5" />
      <line x1={240} y1={16} x2={240} y2={150} stroke={SOFT} strokeWidth={1.2} strokeDasharray="4 5" />
      {/* 1 花の こなを はこぶ(ミツバチ) */}
      <g>
        <path d="M60 140V96" stroke={GREEN} strokeWidth={3} />
        {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={60} cy={76} rx={8} ry={14} fill="#ffb7c9" stroke={INK} strokeWidth={1.5} transform={`rotate(${a} 60 88) translate(0 -12)`} />)}
        <circle cx={60} cy={88} r={7} fill={YELLOW} stroke={INK} strokeWidth={1.5} />
        <ellipse cx={96} cy={52} rx={11} ry={7} fill={YELLOW} stroke={INK} strokeWidth={1.8} />
        <path d="M92 46V58M98 46V58" stroke={INK} strokeWidth={2} />
        <ellipse cx={92} cy={42} rx={7} ry={4} fill="#dff1ff" stroke={INK} strokeWidth={1.2} />
        <circle cx={104} cy={52} r={4} fill="#5b4a2f" />
        <Arrow from={[92, 62]} to={[70, 82]} color={RED} width={2.5} />
      </g>
      {/* 2 おちばを 土に もどす(ダンゴムシ) */}
      <g>
        <path d="M134 126H226" stroke={BROWN} strokeWidth={14} strokeLinecap="round" opacity={0.55} />
        <path d="M146 108Q176 86 206 106Q180 126 146 108Z" fill="#c98a3f" stroke={INK} strokeWidth={1.8} />
        <path d="M154 88L148 96M168 90V99M182 88L188 96" stroke={INK} strokeWidth={2} strokeLinecap="round" />
        <ellipse cx={168} cy={80} rx={16} ry={9} fill="#5b4a2f" stroke={INK} strokeWidth={1.8} />
        <circle cx={186} cy={78} r={5} fill="#7a6238" stroke={INK} strokeWidth={1.5} />
        <Arrow from={[176, 90]} to={[184, 118]} color={RED} width={2.5} />
      </g>
      {/* 3 鳥の ごはん */}
      <g>
        <ellipse cx={318} cy={78} rx={20} ry={15} fill="#e4a14b" stroke={INK} strokeWidth={2} />
        <circle cx={298} cy={66} r={10} fill="#e4a14b" stroke={INK} strokeWidth={2} />
        <circle cx={295} cy={64} r={2} fill={INK} />
        <path d="M288 68L276 72L288 74" fill={YELLOW} stroke={INK} strokeWidth={1.5} strokeLinejoin="round" />
        <path d="M310 92V104M322 92V104" stroke={INK} strokeWidth={2.5} strokeLinecap="round" />
        <ellipse cx={266} cy={118} rx={10} ry={6} fill={LEAF} stroke={INK} strokeWidth={1.5} />
        <circle cx={278} cy={116} r={4} fill="#a5db8a" stroke={INK} strokeWidth={1.2} />
        <Arrow from={[272, 110]} to={[288, 86]} color={RED} width={2.5} />
      </g>
      <Tag size={17} x={60} y={172} anchor="middle">はなの こなを</Tag>
      <Tag size={17} x={60} y={192} anchor="middle">はこぶ</Tag>
      <Tag size={17} x={180} y={172} anchor="middle">おちばを</Tag>
      <Tag size={17} x={180} y={192} anchor="middle">つちに もどす</Tag>
      <Tag size={17} x={300} y={172} anchor="middle">とりの</Tag>
      <Tag size={17} x={300} y={192} anchor="middle">ごはんに なる</Tag>
    </Pict>
  );
}

/** しょくぶつ(ホウセンカ)の 体: は・くき・ね。みずと にっこうの みち */
function ShokubutsuKarada({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={290} label="植物の体は、葉・くき・根の3つ。根が土の中の水を すい、くきが 水を 葉に はこび、葉が 日光を うける。" caption={caption}>
      <rect x={0} y={150} width={340} height={140} fill={GROUND} />
      <path d="M0 150H340" stroke={BROWN} strokeWidth={2} />
      {/* ね */}
      <g stroke="#a98757" strokeWidth={3.2} fill="none" strokeLinecap="round">
        <path d="M170 150V196" /><path d="M170 168L146 202L138 226" /><path d="M170 176L196 206L206 232" /><path d="M170 190L160 236" />
        <path d="M153 190L134 196M188 194L212 196M164 214L150 220" strokeWidth={2} />
      </g>
      {/* くき */}
      <path d="M170 150V52" stroke={LEAF2} strokeWidth={9} strokeLinecap="round" />
      {/* は */}
      <path d="M170 110Q120 88 96 112Q130 134 170 118Z" fill={LEAF} stroke={LEAF2} strokeWidth={2} />
      <path d="M170 80Q220 56 244 80Q210 104 170 88Z" fill={LEAF} stroke={LEAF2} strokeWidth={2} />
      <path d="M170 56Q134 30 112 40Q132 66 170 62Z" fill={LEAF} stroke={LEAF2} strokeWidth={2} />
      <path d="M170 56Q198 28 226 34Q206 64 170 62Z" fill={LEAF} stroke={LEAF2} strokeWidth={2} />
      <path d="M100 112Q132 118 168 117M172 85Q208 86 240 80" stroke={LEAF2} strokeWidth={1.4} fill="none" />
      {/* みず(ね → くき → は) */}
      <Arrow from={[186, 196]} to={[186, 132]} color={WATER} width={3} />
      {/* にっこう */}
      <g>
        <circle cx={300} cy={36} r={14} fill={YELLOW} stroke={INK} strokeWidth={1.5} />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <line key={a} x1={300 + 19 * Math.cos((a * Math.PI) / 180)} y1={36 + 19 * Math.sin((a * Math.PI) / 180)} x2={300 + 26 * Math.cos((a * Math.PI) / 180)} y2={36 + 26 * Math.sin((a * Math.PI) / 180)} stroke={YELLOW} strokeWidth={3} strokeLinecap="round" />)}
        <Arrow from={[282, 52]} to={[246, 78]} color={YELLOW} width={3.5} />
      </g>
      <Tag x={22} y={40} to={[120, 112]} anchor="start">は(はっぱ)</Tag>
      <Tag x={22} y={74} anchor="start">にっこうを うける</Tag>
      <Tag x={250} y={136} to={[174, 140]} anchor="start">くき</Tag>
      <Tag x={250} y={156} anchor="start">みずを</Tag>
      <Tag x={250} y={174} anchor="start">はこぶ</Tag>
      <Tag x={22} y={226} to={[140, 220]} anchor="start">ね</Tag>
      <Tag x={22} y={250} anchor="start">みずを すう</Tag>
      <Tag x={222} y={240} to={[188, 176]} anchor="start" hi>みずの みち</Tag>
    </Pict>
  );
}

/** しょくぶつの そだち: たね → め・ふたば → はが ふえる → はな → み・たね */
function ShokubutsuSodachi({ caption }: { caption?: string }) {
  const w = 64;
  const cx = (i: number) => 36 + i * w;
  return (
    <Pict w={340} h={216} label="植物は、たね、め(ふたば)、はが ふえる、はな、みと たねの じゅんに 育つ。" caption={caption}>
      <rect x={0} y={118} width={340} height={46} fill={GROUND} />
      <path d="M0 118H340" stroke={BROWN} strokeWidth={2} />
      {/* 1 たね */}
      <ellipse cx={cx(0)} cy={104} rx={9} ry={12} fill="#7a5a34" stroke={INK} strokeWidth={1.8} />
      <ellipse cx={cx(0)} cy={104} rx={3} ry={5} fill="#a98757" />
      {/* 2 め・ふたば */}
      <path d={`M${cx(1)} 118V90`} stroke={LEAF2} strokeWidth={4} strokeLinecap="round" />
      <ellipse cx={cx(1) - 11} cy={86} rx={12} ry={7} fill={LEAF} stroke={LEAF2} strokeWidth={1.8} transform={`rotate(-20 ${cx(1) - 11} 86)`} />
      <ellipse cx={cx(1) + 11} cy={86} rx={12} ry={7} fill={LEAF} stroke={LEAF2} strokeWidth={1.8} transform={`rotate(20 ${cx(1) + 11} 86)`} />
      {/* 3 は が ふえる */}
      <path d={`M${cx(2)} 118V52`} stroke={LEAF2} strokeWidth={5} strokeLinecap="round" />
      {[[-1, 100], [1, 84], [-1, 68], [1, 54]].map(([d, y], i) => <ellipse key={i} cx={cx(2) + d * 14} cy={y} rx={14} ry={7} fill={LEAF} stroke={LEAF2} strokeWidth={1.8} transform={`rotate(${d * -22} ${cx(2) + d * 14} ${y})`} />)}
      {/* 4 はな */}
      <path d={`M${cx(3)} 118V56`} stroke={LEAF2} strokeWidth={5} strokeLinecap="round" />
      {[[-1, 100], [1, 88]].map(([d, y], i) => <ellipse key={i} cx={cx(3) + d * 14} cy={y} rx={14} ry={7} fill={LEAF} stroke={LEAF2} strokeWidth={1.8} transform={`rotate(${d * -22} ${cx(3) + d * 14} ${y})`} />)}
      {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={cx(3)} cy={36} rx={7} ry={12} fill="#ffb7c9" stroke={INK} strokeWidth={1.4} transform={`rotate(${a} ${cx(3)} 48) translate(0 -2)`} />)}
      <circle cx={cx(3)} cy={48} r={6} fill={YELLOW} stroke={INK} strokeWidth={1.4} />
      {/* 5 み・たね */}
      <path d={`M${cx(4)} 118V62`} stroke={LEAF2} strokeWidth={5} strokeLinecap="round" />
      <ellipse cx={cx(4) - 14} cy={98} rx={14} ry={7} fill={LEAF} stroke={LEAF2} strokeWidth={1.8} transform={`rotate(22 ${cx(4) - 14} 98)`} />
      <ellipse cx={cx(4)} cy={50} rx={8} ry={14} fill="#a5db8a" stroke={INK} strokeWidth={1.8} />
      <path d={`M${cx(4) - 4} 44V58M${cx(4) + 4} 44V58`} stroke={INK} strokeWidth={1} opacity={0.4} />
      {[0, 1, 2, 3].map((i) => <Arrow key={i} from={[cx(i) + 28, 181]} to={[cx(i + 1) - 28, 181]} color={SOFT} width={2.2} />)}
      <Tag x={cx(0)} y={186} anchor="middle">たね</Tag>
      <Tag x={cx(1)} y={186} anchor="middle">め</Tag>
      <Tag x={cx(1)} y={204} anchor="middle">(ふたば)</Tag>
      <Tag x={cx(2)} y={186} anchor="middle">はが</Tag>
      <Tag x={cx(2)} y={204} anchor="middle">ふえる</Tag>
      <Tag x={cx(3)} y={186} anchor="middle">はな</Tag>
      <Tag x={cx(4)} y={186} anchor="middle">み</Tag>
      <Tag x={cx(4)} y={204} anchor="middle">なかに たね</Tag>
    </Pict>
  );
}

function Taiyou({ x, y, r = 14, ray = true }: { x: number; y: number; r?: number; ray?: boolean }) {
  return (
    <g>
      {ray && [0, 45, 90, 135, 180, 225, 270, 315].map((a) => <line key={a} x1={x + (r + 4) * Math.cos((a * Math.PI) / 180)} y1={y + (r + 4) * Math.sin((a * Math.PI) / 180)} x2={x + (r + 11) * Math.cos((a * Math.PI) / 180)} y2={y + (r + 11) * Math.sin((a * Math.PI) / 180)} stroke={YELLOW} strokeWidth={3} strokeLinecap="round" />)}
      <circle cx={x} cy={y} r={r} fill={YELLOW} stroke={INK} strokeWidth={1.5} />
    </g>
  );
}

/** おんどけい。t = 0〜1 で 赤い 線の 高さ */
function Ondo({ x, y, h = 90, t, label }: { x: number; y: number; h?: number; t: number; label?: string }) {
  return (
    <g>
      <rect x={x - 6} y={y} width={12} height={h} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <circle cx={x} cy={y + h + 6} r={11} fill={RED} stroke={INK} strokeWidth={2} />
      <rect x={x - 3} y={y + h - h * t + 6} width={6} height={h * t} fill={RED} />
      {[0.2, 0.4, 0.6, 0.8].map((k) => <line key={k} x1={x + 6} y1={y + h * k + 6} x2={x + 12} y2={y + h * k + 6} stroke={INK} strokeWidth={1.4} />)}
      {label && <Tag x={x} y={y + h + 40} anchor="middle">{label}</Tag>}
    </g>
  );
}

/** かげが できる わけ: たいよう → ぼう → かげ */
function KageDekiru({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={216} label="太陽の 光が ぼうに さえぎられて、ぼうの うしろに かげが できる。" caption={caption}>
      <rect x={0} y={160} width={340} height={56} fill={GROUND} />
      <path d="M0 160H340" stroke={BROWN} strokeWidth={2} />
      <polygon points="170,160 170,100 290,160" fill={INK} opacity={0.25} />
      <path d="M170 160L290 160" stroke={INK} strokeWidth={9} opacity={0.4} strokeLinecap="round" />
      {/* 光 */}
      <g stroke={YELLOW} strokeWidth={3} strokeLinecap="round">
        <line x1={80} y1={69} x2={162} y2={112} /><line x1={80} y1={86} x2={162} y2={129} />
        <line x1={70} y1={36} x2={309} y2={160} opacity={0.6} /><line x1={74} y1={20} x2={330} y2={153} opacity={0.6} />
      </g>
      <line x1={170} y1={100} x2={290} y2={160} stroke={YELLOW} strokeWidth={3} strokeDasharray="2 6" strokeLinecap="round" />
      <Taiyou x={42} y={34} />
      <rect x={164} y={100} width={12} height={60} rx={3} fill="#c98a3f" stroke={INK} strokeWidth={2} />
      <Tag x={42} y={86} anchor="middle" to={[42, 52]}>たいよう</Tag>
      <Tag x={128} y={134} to={[164, 128]} anchor="end">ぼう</Tag>
      <Tag x={190} y={196} anchor="start" hi>かげ</Tag>
      <Tag x={214} y={96} anchor="start">ひかりが</Tag>
      <Tag x={214} y={116} anchor="start">とどかない</Tag>
    </Pict>
  );
}

type JiKoku = "asa" | "hiru" | "yuu";

/** ぼうを 上から 見た ところ。東=右、南=下。時こくごとに たいようと かげを 同じ 色で 見せる */
function KageTop({ caption, show, person, label }: { caption?: string; show: JiKoku[]; person?: boolean; label: string }) {
  const cx = 170, cy = 140, R = 96, S = 84;
  const info: Record<JiKoku, { c: string; sun: [number, number]; sh: [number, number]; sunName: string; shName: string; sunAt: [number, number, "start" | "middle" | "end"]; shAt: [number, number, "start" | "middle" | "end"] }> = {
    asa: { c: "#e08a1f", sun: [cx + S, cy], sh: [cx - 60, cy], sunName: "あさの たいよう", shName: "あさの かげ", sunAt: [cx + S, cy - 24, "middle"], shAt: [cx - 62, cy + 26, "middle"] },
    hiru: { c: RED, sun: [cx, cy + S], sh: [cx, cy - 40], sunName: "ひるの たいよう", shName: "ひるの かげ", sunAt: [cx + 20, cy + S + 5, "start"], shAt: [cx + 10, cy - 48, "start"] },
    yuu: { c: "#8a5bd0", sun: [cx - S, cy], sh: [cx + 60, cy], sunName: "ゆうがたの たいよう", shName: "ゆうがたの かげ", sunAt: [cx - S, cy - 24, "middle"], shAt: [cx + 64, cy + 26, "middle"] },
  };
  return (
    <Pict w={340} h={274} label={label} caption={caption}>
      <circle cx={cx} cy={cy} r={R} fill="#e8f3df" stroke={LEAF2} strokeWidth={2} />
      <Tag x={cx} y={34} anchor="middle">きた</Tag>
      <Tag x={cx} y={268} anchor="middle">みなみ</Tag>
      <Tag x={334} y={cy + 5} anchor="end">ひがし</Tag>
      <Tag x={6} y={cy + 5} anchor="start">にし</Tag>
      {show.map((k) => {
        const t = info[k];
        return (
          <g key={k}>
            <path d={`M${cx} ${cy}L${t.sh[0]} ${t.sh[1]}`} stroke={t.c} strokeWidth={9} strokeLinecap="round" opacity={0.8} />
            <circle cx={t.sun[0]} cy={t.sun[1]} r={11} fill={YELLOW} stroke={t.c} strokeWidth={3.5} />
            <Txt x={t.sunAt[0]} y={t.sunAt[1]} anchor={t.sunAt[2]} color={t.c}>{t.sunName}</Txt>
            <Txt x={t.shAt[0]} y={t.shAt[1]} anchor={t.shAt[2]} color={t.c}>{t.shName}</Txt>
          </g>
        );
      })}
      {person ? (
        <g>
          {/* 東を むいて 立つ 人(上から) */}
          <ellipse cx={cx} cy={cy} rx={8} ry={19} fill="#6c8ebf" stroke={INK} strokeWidth={2} />
          <circle cx={cx + 2} cy={cy} r={9} fill="#ffe0bd" stroke={INK} strokeWidth={2} />
          <path d={`M${cx + 11} ${cy - 5}L${cx + 18} ${cy}L${cx + 11} ${cy + 5}Z`} fill="#ffe0bd" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
          <Arrow from={[cx + 26, cy]} to={[cx + 58, cy]} color={RED} width={3.5} />
          <Txt x={cx + 26} y={cy + 20} color={RED}>むく</Txt>
          <Dot from={[cx - 14, cy + 48]} to={[cx - 2, cy + 18]} />
          <Txt x={cx - 18} y={cy + 62} anchor="end">みぎて</Txt>
          <Dot from={[cx - 14, cy - 48]} to={[cx - 2, cy - 18]} />
          <Txt x={cx - 18} y={cy - 42} anchor="end">ひだりて</Txt>
          <circle cx={cx + S} cy={cy} r={11} fill={YELLOW} stroke={INK} strokeWidth={2} />
          <Txt x={cx + S} y={cy - 24} anchor="middle">あさ、たいようが</Txt>
          <Txt x={cx + S} y={cy + 42} anchor="middle">でる ほう</Txt>
        </g>
      ) : (
        <circle cx={cx} cy={cy} r={6} fill="#c98a3f" stroke={INK} strokeWidth={2} />
      )}
    </Pict>
  );
}

function KageHoui({ caption }: { caption?: string }) {
  return <KageTop caption={caption} show={[]} person label="上から 見た ところ。朝、太陽が 出てくる ほうが 東。東を むいて 立つと、右が 南、左が 北。" />;
}
function KageAsa({ caption }: { caption?: string }) {
  return <KageTop caption={caption} show={["asa"]} label="ぼうを 上から 見た ところ。朝は 太陽が 東に あり、かげは はんたいの 西に のびる。" />;
}
function KageUgoki({ caption }: { caption?: string }) {
  return <KageTop caption={caption} show={["asa", "hiru", "yuu"]} label="ぼうを 上から 見た ところ。朝は 東に 太陽が あり、かげは 西。昼は 南に 太陽が あり、かげは 北で 短い。夕方は 西に 太陽が あり、かげは 東。かげは いつも 太陽の はんたいがわ。" />;
}

/** 太陽の みち(ひがし → みなみ → にし) */
function KageSora({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={268} label="南を むいて 見た 空。太陽は 東から のぼり、南の 高い ところを 通って、西へ しずむように 動いて 見える。南を むいて 立つと、左が 東、右が 西。" caption={caption}>
      <rect x={0} y={0} width={340} height={150} fill={SKY} />
      <rect x={0} y={150} width={340} height={118} fill="#cfe7bd" />
      <path d="M30 150Q170 -40 310 150" stroke={YELLOW} strokeWidth={3} strokeDasharray="3 7" fill="none" strokeLinecap="round" />
      <Taiyou x={52} y={104} r={12} />
      <Taiyou x={170} y={22} r={12} />
      <Taiyou x={288} y={104} r={12} />
      <Arrow from={[96, 62]} to={[124, 40]} color={YELLOW} width={3.5} />
      <Arrow from={[216, 40]} to={[244, 62]} color={YELLOW} width={3.5} />
      <Tag x={30} y={178} anchor="middle" hi>ひがし</Tag>
      <Tag x={170} y={178} anchor="middle" hi>みなみ</Tag>
      <Tag x={310} y={178} anchor="middle" hi>にし</Tag>
      <Tag x={52} y={140} anchor="middle">あさ</Tag>
      <Tag x={288} y={140} anchor="middle">ゆうがた</Tag>
      {/* みなみを むいて 立つ 人(うしろすがた) */}
      <circle cx={170} cy={206} r={9} fill="#5b4a2f" stroke={INK} strokeWidth={2} />
      <rect x={158} y={216} width={24} height={30} rx={8} fill="#6c8ebf" stroke={INK} strokeWidth={2} />
      <Tag x={198} y={220} anchor="start" hi>みなみを むいて</Tag>
      <Tag x={198} y={240} anchor="start" hi>たって いる</Tag>
      <Tag x={20} y={258} anchor="start">ひだりが ひがし、みぎが にし</Tag>
    </Pict>
  );
}

/** ひどけい */
function KageHidokei({ caption }: { caption?: string }) {
  const pts: [string, number][] = [["9", 180], ["10", 210], ["11", 240], ["12", 270], ["1", 300], ["2", 330], ["3", 360]];
  const cx = 170, cy = 150;
  return (
    <Pict w={340} h={210} label="日時計。太陽の 光が ぼうに あたって、ぼうの かげが 文字ばんの 数字を さして、時こくが わかる。" caption={caption}>
      <path d={`M${cx - 120} ${cy}A120 120 0 0 1 ${cx + 120} ${cy}Z`} fill="#f1e4c6" stroke={BROWN} strokeWidth={2.5} />
      {pts.map(([n, deg]) => {
        const a = (deg * Math.PI) / 180;
        return (
          <g key={n}>
            <line x1={cx + 90 * Math.cos(a)} y1={cy + 90 * Math.sin(a)} x2={cx + 112 * Math.cos(a)} y2={cy + 112 * Math.sin(a)} stroke={BROWN} strokeWidth={2} />
            <text x={cx + 74 * Math.cos(a)} y={cy + 74 * Math.sin(a) + 5} textAnchor="middle" fontSize={18} fontWeight={900} fill={INK}>{n}</text>
          </g>
        );
      })}
      {/* ひかり: たいよう → ぼうの さき */}
      <line x1={50} y1={176} x2={cx - 4} y2={cy - 38} stroke={YELLOW} strokeWidth={3} strokeDasharray="2 6" strokeLinecap="round" />
      <Taiyou x={34} y={186} r={11} />
      {/* かげ(1を さす) */}
      <path d={`M${cx} ${cy}L${cx + 52 * Math.cos((300 * Math.PI) / 180) * 1.6} ${cy + 52 * Math.sin((300 * Math.PI) / 180) * 1.6}`} stroke={INK} strokeWidth={8} strokeLinecap="round" opacity={0.45} />
      <path d={`M${cx - 14} ${cy + 10}L${cx} ${cy - 40}L${cx + 14} ${cy + 10}Z`} fill="#c98a3f" stroke={INK} strokeWidth={2} />
      <rect x={cx - 130} y={cy + 6} width={260} height={16} rx={4} fill="#c9a96a" stroke={BROWN} strokeWidth={2} />
      <Tag x={236} y={190} anchor="start">ぼう</Tag>
      <Dot from={[234, 186]} to={[cx + 8, cy - 4]} />
      <Tag x={270} y={24} anchor="middle" hi>ぼうの かげが</Tag>
      <Tag x={270} y={42} anchor="middle" hi>さす かず</Tag>
      <Dot from={[248, 48]} to={[cx + 51, cy - 88]} hi />
      <Tag x={70} y={204} anchor="start">この ときは 1じ</Tag>
    </Pict>
  );
}

/** 日なたと 日かげの おんど */
function KageOndo({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={226} label="日なたの 地面に さした 温度計は 27度、日かげの 地面に さした 温度計は 22度。日なたの ほうが あたたかい。" caption={caption}>
      <rect x={0} y={0} width={170} height={226} fill="#fff6d6" />
      <rect x={170} y={0} width={170} height={226} fill="#cdd5e8" />
      <rect x={0} y={130} width={340} height={96} fill={GROUND} />
      <path d="M0 130H340" stroke={BROWN} strokeWidth={2} />
      <Taiyou x={40} y={36} />
      <g stroke={YELLOW} strokeWidth={3} strokeLinecap="round" opacity={0.8}>
        <line x1={66} y1={56} x2={100} y2={82} /><line x1={80} y1={42} x2={118} y2={70} />
      </g>
      <path d="M200 40H320V80H200Z" fill="#9aa5c4" stroke={INK} strokeWidth={2} />
      <Ondo x={104} y={52} h={88} t={0.72} />
      <Ondo x={256} y={52} h={88} t={0.55} />
      <Tag x={85} y={186} anchor="middle" hi>ひなた</Tag>
      <Tag x={85} y={208} anchor="middle">27℃</Tag>
      <Tag x={255} y={186} anchor="middle">ひかげ</Tag>
      <Tag x={255} y={208} anchor="middle">22℃</Tag>
    </Pict>
  );
}

/** わゴムの くるま */
function Kuruma({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={0} y={-22} width={46} height={16} rx={4} fill="#e8553f" stroke={INK} strokeWidth={2} />
      <rect x={8} y={-32} width={22} height={11} rx={3} fill="#f4a24a" stroke={INK} strokeWidth={2} />
      <circle cx={10} cy={-4} r={7} fill="#444" stroke={INK} strokeWidth={1.5} /><circle cx={36} cy={-4} r={7} fill="#444" stroke={INK} strokeWidth={1.5} />
    </g>
  );
}

function Zigzag({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  const n = 8;
  const pts = Array.from({ length: n + 1 }, (_, i) => `${x1 + ((x2 - x1) * i) / n},${y + (i % 2 ? 4 : -4)}`).join(" ");
  return <polyline points={pts} fill="none" stroke="#d9822b" strokeWidth={2.4} strokeLinejoin="round" />;
}

/** ゴムを 5cm と 10cm のばした くるまの はしる きょり */
function GomuKuruma({ caption }: { caption?: string }) {
  const row = (y: number, pull: number, stop: number, cm: string) => (
    <g>
      <path d={`M16 ${y}H330`} stroke={INK} strokeWidth={2} />
      <Kuruma x={104} y={y} />
      <Zigzag x1={104 - pull} x2={104} y={y - 14} />
      <circle cx={104 - pull} cy={y - 14} r={6} fill="#ffcf9a" stroke={INK} strokeWidth={1.6} />
      <path d={`M${stop} ${y}v-38`} stroke={RED} strokeWidth={3} />
      <path d={`M${stop} ${y - 38}h16l-4 7l4 7h-16z`} fill={RED} />
      <line x1={150} y1={y + 12} x2={stop} y2={y + 12} stroke={BLUE} strokeWidth={2.6} />
      <line x1={150} y1={y + 7} x2={150} y2={y + 17} stroke={BLUE} strokeWidth={2.6} />
      <line x1={stop} y1={y + 7} x2={stop} y2={y + 17} stroke={BLUE} strokeWidth={2.6} />
      <Tag x={20} y={y - 40} anchor="start" hi>{cm}</Tag>
    </g>
  );
  return (
    <Pict w={340} h={246} label="ゴムを 5cm のばして はなした くるまより、10cm のばして はなした くるまの ほうが、とおくまで すすむ。" caption={caption}>
      <line x1={104} y1={20} x2={104} y2={170} stroke={SOFT} strokeWidth={1.4} strokeDasharray="4 4" />
      <Tag x={104} y={18} anchor="middle">スタート</Tag>
      {row(92, 30, 208, "5cm のばす")}
      {row(160, 60, 296, "10cm のばす")}
      <Tag x={228} y={122} anchor="middle">すすんだ きょり</Tag>
      <Tag x={20} y={206} anchor="start">おなじ: くるま・ゴム 1ぽん・ばしょ</Tag>
      <Tag x={20} y={230} anchor="start" hi>ちがう: のばす ながさ だけ</Tag>
    </Pict>
  );
}

/** 風: よわい 風と つよい 風で ほの くるまの とまる ところが ちがう */
function KazeHo({ caption }: { caption?: string }) {
  const row = (y: number, lines: number, stop: number, name: string) => (
    <g>
      <path d={`M16 ${y}H330`} stroke={INK} strokeWidth={2} />
      <Kuruma x={110} y={y} />
      <path d={`M126 ${y - 28}V${y - 62}`} stroke={INK} strokeWidth={2.4} />
      <path d={`M126 ${y - 62}L150 ${y - 28}H126Z`} fill="#fff" stroke={INK} strokeWidth={2} />
      {Array.from({ length: lines }, (_, i) => <Arrow key={i} from={[24, y - 56 + i * 14]} to={[112, y - 56 + i * 14]} color={WATER} width={3} />)}
      <path d={`M${stop} ${y}v-30`} stroke={RED} strokeWidth={3} />
      <path d={`M${stop} ${y - 30}h14l-3 6l3 6h-14z`} fill={RED} />
      <Tag x={20} y={y + 22} anchor="start" hi>{name}</Tag>
    </g>
  );
  return (
    <Pict w={340} h={226} label="ほを つけた くるまに 風を 当てる。弱い 風より 強い 風の ほうが、くるまは とおくまで すすむ。" caption={caption}>
      {row(82, 1, 188, "よわい かぜ")}
      {row(176, 3, 296, "つよい かぜ")}
    </Pict>
  );
}

/** 鏡の 向きと かべの 光(反射の 法則で 鏡の 向きを きめる) */
function MiruHikari({ ox, spotY }: { ox: number; spotY: number }) {
  const sun: [number, number] = [ox + 24, 28];
  const m: [number, number] = [ox + 64, 128];
  const wallX = ox + 150;
  const d = [m[0] - sun[0], m[1] - sun[1]];
  const dl = Math.hypot(d[0], d[1]);
  const di = [d[0] / dl, d[1] / dl];
  const t = [wallX - m[0], spotY - m[1]];
  const tl = Math.hypot(t[0], t[1]);
  const r = [t[0] / tl, t[1] / tl];
  const n = [r[0] - di[0], r[1] - di[1]];
  const nl = Math.hypot(n[0], n[1]);
  const nu = [n[0] / nl, n[1] / nl];
  const tan = [-nu[1], nu[0]];
  return (
    <g>
      <rect x={wallX} y={10} width={10} height={150} fill="#d9d2c0" stroke={INK} strokeWidth={1.6} />
      <line x1={sun[0]} y1={sun[1]} x2={m[0]} y2={m[1]} stroke={YELLOW} strokeWidth={3.4} strokeLinecap="round" />
      <line x1={m[0]} y1={m[1]} x2={wallX} y2={spotY} stroke={YELLOW} strokeWidth={3.4} strokeLinecap="round" />
      <ellipse cx={wallX} cy={spotY} rx={6} ry={13} fill={YELLOW} stroke={INK} strokeWidth={1.4} />
      <line x1={m[0] - tan[0] * 20} y1={m[1] - tan[1] * 20} x2={m[0] + tan[0] * 20} y2={m[1] + tan[1] * 20} stroke="#7aa6c9" strokeWidth={8} strokeLinecap="round" />
      <line x1={m[0] - tan[0] * 20} y1={m[1] - tan[1] * 20} x2={m[0] + tan[0] * 20} y2={m[1] + tan[1] * 20} stroke={INK} strokeWidth={2} strokeLinecap="round" />
      <Taiyou x={sun[0]} y={sun[1]} r={11} />
    </g>
  );
}

function HikariMichi({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={218} label="太陽の 光を 鏡で はねかえすと、光は まっすぐ すすんで かべに 明るい 丸を つくる。鏡の 向きを かえると、かべの 丸の 場所が かわる。" caption={caption}>
      <MiruHikari ox={0} spotY={44} />
      <MiruHikari ox={170} spotY={116} />
      <line x1={168} y1={10} x2={168} y2={170} stroke={SOFT} strokeWidth={1.2} strokeDasharray="4 5" />
      <Tag x={42} y={158} to={[64, 138]} anchor="middle">かがみ</Tag>
      <Tag x={146} y={192} anchor="end">かべ</Tag>
      <Dot from={[150, 186]} to={[154, 152]} />
      <Tag x={328} y={192} anchor="end">かべ</Tag>
      <Dot from={[300, 186]} to={[324, 152]} />
      <Tag x={50} y={78} anchor="start">ひかりの</Tag>
      <Tag x={50} y={96} anchor="start">みち</Tag>
      <Tag x={168} y={212} anchor="middle" hi>かがみの むきを かえると まるが うごく</Tag>
    </Pict>
  );
}

/** あたった ところの あたたかさ */
function HikariAtatakai({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={210} label="鏡ではねかえした 光が あたった ところは、あたって いない ところより 明るく、温度も 高い。" caption={caption}>
      <rect x={10} y={10} width={320} height={150} rx={6} fill="#ece6d4" stroke={INK} strokeWidth={2} />
      <ellipse cx={100} cy={84} rx={56} ry={52} fill={YELLOW} opacity={0.75} stroke={INK} strokeWidth={1.6} />
      <Ondo x={100} y={44} h={70} t={0.7} />
      <Ondo x={250} y={44} h={70} t={0.52} />
      <Tag x={100} y={186} anchor="middle" hi>ひかりが あたった</Tag>
      <Tag x={250} y={186} anchor="middle">あたって いない</Tag>
      <Tag x={100} y={206} anchor="middle">30℃</Tag>
      <Tag x={250} y={206} anchor="middle">25℃</Tag>
    </Pict>
  );
}

/** 1まい・2まい・3まい分の 光を 同じ ところに かさねる */
function HikariKasaneru({ caption }: { caption?: string }) {
  const panel = (ox: number, n: number) => {
    const spots = [[0, 0], [-10, 10], [10, 8]].slice(0, n);
    return (
      <g>
        <rect x={ox} y={20} width={96} height={110} rx={6} fill="#ece6d4" stroke={INK} strokeWidth={2} />
        {spots.map(([dx, dy], i) => <circle key={i} cx={ox + 56 + dx} cy={75 + dy} r={24} fill={YELLOW} opacity={0.4} stroke={YELLOW} strokeWidth={1.5} />)}
        {Array.from({ length: n }, (_, i) => <Arrow key={i} from={[ox + 4, 50 + i * 18]} to={[ox + 28, 68 + i * 8]} color={RED} width={2.4} />)}
      </g>
    );
  };
  return (
    <Pict w={340} h={212} label="鏡の 数を 1まい、2まい、3まいと ふやして 光を 同じ ところに かさねると、その ところは もっと 明るく、あたたかく なる。" caption={caption}>
      {panel(14, 1)}
      {panel(122, 2)}
      {panel(230, 3)}
      <Tag x={62} y={154} anchor="middle">1まい分</Tag>
      <Tag x={170} y={154} anchor="middle">2まい分</Tag>
      <Tag x={278} y={154} anchor="middle" hi>3まい分</Tag>
      <Tag x={62} y={176} anchor="middle">25℃</Tag>
      <Tag x={170} y={176} anchor="middle">28℃</Tag>
      <Tag x={278} y={176} anchor="middle" hi>32℃</Tag>
      <Tag x={170} y={204} anchor="middle">かさなる ほど あかるく、あたたかい</Tag>
    </Pict>
  );
}

/** むしめがね: 光が 1つの 点に あつまる */
function HikariMushimegane({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={246} label="虫めがねで 日光を あつめると、光が 小さな 点に あつまって、その ところが とても 明るく、あつく なる。" caption={caption}>
      <g stroke={YELLOW} strokeWidth={3.4} strokeLinecap="round">
        <line x1={110} y1={6} x2={110} y2={80} /><line x1={140} y1={6} x2={140} y2={80} /><line x1={170} y1={6} x2={170} y2={80} /><line x1={200} y1={6} x2={200} y2={80} /><line x1={230} y1={6} x2={230} y2={80} />
      </g>
      <g stroke={YELLOW} strokeWidth={3.4} strokeLinecap="round">
        <line x1={110} y1={80} x2={170} y2={184} /><line x1={140} y1={80} x2={170} y2={184} /><line x1={200} y1={80} x2={170} y2={184} /><line x1={230} y1={80} x2={170} y2={184} />
      </g>
      <line x1={170} y1={80} x2={170} y2={184} stroke={YELLOW} strokeWidth={3.4} />
      <ellipse cx={170} cy={80} rx={74} ry={13} fill="#dff1ff" fillOpacity={0.75} stroke={INK} strokeWidth={3} />
      <rect x={60} y={186} width={220} height={12} rx={3} fill="#6b6257" stroke={INK} strokeWidth={2} />
      <circle cx={170} cy={184} r={7} fill={RED} stroke={INK} strokeWidth={1.4} />
      <Tag x={256} y={50} to={[236, 72]} anchor="start">むしめがね</Tag>
      <Tag x={20} y={150} anchor="start">ひかりが</Tag>
      <Tag x={20} y={170} anchor="start">あつまる</Tag>
      <Tag x={190} y={224} to={[176, 190]} anchor="start" hi>ちいさな てん</Tag>
      <Tag x={20} y={224} anchor="start">くろい かみ</Tag>
    </Pict>
  );
}

function Cup({ x, y, flip }: { x: number; y: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      <path d="M0 -22L26 -30V30L0 22Z" fill="#fff" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
      <ellipse cx={0} cy={0} rx={6} ry={22} fill="#e9e3d2" stroke={INK} strokeWidth={2.4} />
    </g>
  );
}

function Wave({ x1, x2, y, amp }: { x1: number; x2: number; y: number; amp: number }) {
  const n = 14;
  const pts = Array.from({ length: n * 4 + 1 }, (_, i) => `${x1 + ((x2 - x1) * i) / (n * 4)},${y + amp * Math.sin((i / 4) * Math.PI * 2 * 0.5 * 1.0)}`).join(" ");
  return <polyline points={pts} fill="none" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />;
}

/** 糸電話: ふるえが 糸を つたわる。つまむと とまる */
function OtoItodenwa({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={258} label="糸電話。声で コップが ふるえ、そのふるえが 糸を つたわって 相手の コップを ふるわせる。糸を ゆびで つまむと ふるえが とまり、聞こえなくなる。" caption={caption}>
      {/* 上: はなす */}
      <Cup x={60} y={64} /><Cup x={280} y={64} flip />
      <Wave x1={86} x2={254} y={64} amp={6} />
      <g stroke={RED} strokeWidth={2.6} fill="none" strokeLinecap="round">
        <path d="M30 50Q22 64 30 78" /><path d="M20 44Q8 64 20 84" />
        <path d="M310 50Q318 64 310 78" /><path d="M320 44Q332 64 320 84" />
      </g>
      <Tag x={40} y={118} anchor="middle">こえを だす</Tag>
      <Tag x={170} y={34} anchor="middle">いとが ふるえる</Tag>
      <Tag x={300} y={118} anchor="middle">きこえる</Tag>
      <line x1={14} y1={136} x2={326} y2={136} stroke={SOFT} strokeWidth={1.2} strokeDasharray="4 5" />
      {/* 下: つまむ */}
      <Cup x={60} y={186} /><Cup x={280} y={186} flip />
      <path d="M86 186H254" stroke={INK} strokeWidth={2.4} />
      <path d="M160 148V176Q160 186 170 186Q180 186 180 176V148Z" fill="#ffcf9a" stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
      <path d="M180 224L176 198Q174 188 168 190Q162 192 164 200L168 224Z" fill="#ffcf9a" stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
      <Tag x={214} y={150} anchor="start">ゆび 2本で</Tag>
      <Dot from={[212, 146]} to={[182, 164]} />
      <g stroke={RED} strokeWidth={3} strokeLinecap="round"><path d="M296 204L322 230M322 204L296 230" /></g>
      <g stroke={RED} strokeWidth={2.6} fill="none" strokeLinecap="round"><path d="M30 172Q22 186 30 200" /><path d="M20 166Q8 186 20 206" /></g>
      <Tag x={170} y={246} anchor="middle" hi>つまむと とまる</Tag>
      <Tag x={286} y={252} anchor="middle">きこえない</Tag>
    </Pict>
  );
}

/** たいこ: 小さい 音は 皮の 上の つぶが 小さく、大きい 音は 大きく はねる */
function OtoTaiko({ caption }: { caption?: string }) {
  const drum = (ox: number, amp: number, big: boolean) => {
    const cx = ox + 70;
    return (
      <g>
        <rect x={cx - 52} y={132} width={104} height={54} fill="#c94f3f" stroke={INK} strokeWidth={2.2} />
        <path d={`M${cx - 52} 146H${cx + 52}M${cx - 52} 172H${cx + 52}`} stroke="#f6ead2" strokeWidth={2} />
        <ellipse cx={cx} cy={186} rx={52} ry={8} fill="#c94f3f" stroke={INK} strokeWidth={2.2} />
        <ellipse cx={cx} cy={132} rx={52} ry={10} fill="#f6ead2" stroke={INK} strokeWidth={2.2} />
        {[-22, 0, 22].map((dx, i) => (
          <g key={i}>
            <circle cx={cx + dx} cy={122 - amp * (i === 1 ? 1 : 0.8)} r={5} fill="#3a6bff" stroke={INK} strokeWidth={1.4} />
            {big && <path d={`M${cx + dx - 9} ${122 - amp * 0.4}v-8M${cx + dx + 9} ${122 - amp * 0.4}v-8`} stroke={RED} strokeWidth={2.4} strokeLinecap="round" />}
          </g>
        ))}
      </g>
    );
  };
  return (
    <Pict w={340} h={236} label="たいこの 皮の 上に つぶを のせて たたく。小さい 音の ときは つぶが 小さく はね、大きい 音の ときは 大きく はねる。つぶが 大きく はねるほど、皮は 大きく ふるえて いる。" caption={caption}>
      <line x1={170} y1={14} x2={170} y2={206} stroke={SOFT} strokeWidth={1.2} strokeDasharray="4 5" />
      {drum(14, 8, false)}
      {drum(184, 38, true)}
      <Tag size={16} x={84} y={30} anchor="middle">ちいさい おと</Tag>
      <Tag size={16} x={254} y={30} anchor="middle" hi>おおきい おと</Tag>
      <Tag x={84} y={228} anchor="middle">ちいさく はねる</Tag>
      <Tag x={254} y={228} anchor="middle">おおきく はねる</Tag>
      <Tag size={17} x={16} y={90} anchor="start">つぶ</Tag>
      <Dot from={[44, 86]} to={[62, 112]} />
      <Tag x={186} y={206} anchor="start">かわ</Tag>
      <Dot from={[214, 200]} to={[226, 136]} />
    </Pict>
  );
}

/** ふるえが 空気を つたわって 耳に とどく */
function OtoMimi({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={196} label="たいこの ふるえが 空気を ゆらして つたわり、耳に とどく。横を 向いた 子どもの 顔で、耳は 顔の よこに ある。" caption={caption}>
      <rect x={14} y={70} width={52} height={66} rx={4} fill="#c94f3f" stroke={INK} strokeWidth={2} />
      <path d="M14 70Q40 56 66 70" fill="none" stroke={INK} strokeWidth={3} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${86 + i * 30} ${58 - i * 2}Q${100 + i * 30} 103 ${86 + i * 30} ${148 + i * 2}`} fill="none" stroke={BLUE} strokeWidth={2.6} strokeLinecap="round" />)}
      {/* よこを むいた 顔 */}
      <circle cx={288} cy={100} r={42} fill="#ffe0bd" stroke={INK} strokeWidth={2.4} />
      <path d="M248 96A42 42 0 0 1 328 90Q300 70 248 96Z" fill="#5b4a2f" stroke={INK} strokeWidth={2} />
      <circle cx={306} cy={100} r={3.4} fill={INK} />
      <path d="M330 104L340 112L330 114" fill="#ffe0bd" stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <path d="M300 124Q310 130 320 122" fill="none" stroke={INK} strokeWidth={2} strokeLinecap="round" />
      {/* みみ */}
      <ellipse cx={262} cy={108} rx={10} ry={16} fill="#ffcf9a" stroke={INK} strokeWidth={2.4} />
      <path d="M262 100Q258 108 262 116" fill="none" stroke={INK} strokeWidth={1.8} strokeLinecap="round" />
      <Arrow from={[222, 108]} to={[248, 108]} color={RED} width={3} />
      <Tag x={40} y={166} anchor="middle">たいこ</Tag>
      <Tag x={150} y={30} anchor="middle">くうきが ゆれて</Tag>
      <Tag x={150} y={50} anchor="middle">つたわる</Tag>
      <Tag x={236} y={178} anchor="middle" hi>みみに とどく</Tag>
      <Tag x={288} y={30} anchor="middle">あたま</Tag>
      <Dot from={[288, 36]} to={[288, 60]} />
    </Pict>
  );
}

/** かん電池・豆電球・どう線の 回路(1つぶんの 絵。x,y は 左上、ふつうは 106×130) */
type Mode = "wa" | "kire" | "doukyoku" | "tameshi";
function Kairo({ x, y, s = 1, mode, on, flow }: { x: number; y: number; s?: number; mode: Mode; on?: boolean; flow?: boolean }) {
  const wire = { stroke: "#d9822b", strokeWidth: 3.2, fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* どう線 + きょく(電池の みぎ=プラス) */}
      {mode === "wa" && <path d="M88 118H100V78H53V61" {...wire} />}
      {mode === "wa" && <path d="M23 118H8V50H39" {...wire} />}
      {mode === "kire" && <path d="M88 118H100V78H53V61" {...wire} />}
      {mode === "kire" && <path d="M23 118H8V74" {...wire} />}
      {mode === "doukyoku" && <path d="M88 118H100V78H53V61" {...wire} />}
      {mode === "doukyoku" && <path d="M88 118V134H4V50H39" {...wire} />}
      {mode === "tameshi" && <path d="M88 118H100V78H53V61" {...wire} />}
      {mode === "tameshi" && <path d="M23 118H8V102M8 70V50H39" {...wire} />}
      {mode === "tameshi" && <rect x={-2} y={70} width={20} height={32} rx={3} fill="#e8dcc0" stroke={INK} strokeWidth={2.4} />}
      {/* かん電池 */}
      <rect x={20} y={108} width={68} height={20} rx={4} fill="#3a6bff" stroke={INK} strokeWidth={2} />
      <rect x={20} y={108} width={22} height={20} rx={4} fill="#9aa5c4" stroke={INK} strokeWidth={2} />
      <rect x={88} y={114} width={6} height={8} fill="#9aa5c4" stroke={INK} strokeWidth={1.5} />
      <text x={30} y={123} textAnchor="middle" fontSize={18} fontWeight={900} fill="#fff">−</text>
      <text x={66} y={123} textAnchor="middle" fontSize={18} fontWeight={900} fill="#fff">+</text>
      {/* 豆電球 */}
      {on && [0, 40, 80, 120, 160, 200, 240, 280, 320].map((a) => <line key={a} x1={53 + 22 * Math.cos((a * Math.PI) / 180)} y1={42 + 22 * Math.sin((a * Math.PI) / 180)} x2={53 + 32 * Math.cos((a * Math.PI) / 180)} y2={42 + 32 * Math.sin((a * Math.PI) / 180)} stroke={YELLOW} strokeWidth={3.4} strokeLinecap="round" />)}
      <circle cx={53} cy={42} r={17} fill={on ? "#fff2a0" : "#eef1f6"} stroke={INK} strokeWidth={2.2} />
      <path d="M46 52Q47 40 53 40Q59 40 60 52" fill="none" stroke={on ? "#e08a1f" : SOFT} strokeWidth={2} />
      <rect x={43} y={56} width={20} height={7} rx={2} fill="#9aa5c4" stroke={INK} strokeWidth={1.6} />
      <circle cx={53} cy={63} r={2.6} fill="#9aa5c4" stroke={INK} strokeWidth={1.4} />
      {flow && <g>
        <Arrow from={[96, 108]} to={[102, 92]} color={RED} width={2.6} />
        <Arrow from={[96, 74]} to={[62, 74]} color={RED} width={2.6} />
        <Arrow from={[8, 62]} to={[8, 92]} color={RED} width={2.6} />
      </g>}
    </g>
  );
}

/** わ: 電気は ぐるっと まわって もどる。きれると もどれない */
function DenkiWa({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={226} label="電気は かん電池の プラスきょくから 出て、豆電球を 通って、マイナスきょくに もどる。1つの わに なると 明かりが つく。とちゅうが 切れると もどれないので つかない。" caption={caption}>
      <Kairo x={6} y={22} s={1.4} mode="wa" on flow />
      <Kairo x={186} y={22} s={1.4} mode="kire" />
      <line x1={170} y1={14} x2={170} y2={190} stroke={SOFT} strokeWidth={1.2} strokeDasharray="4 5" />
      <g stroke={RED} strokeWidth={3.4} strokeLinecap="round"><path d="M200 126L224 150M224 126L200 150" transform="translate(-6 0)" /></g>
      <Tag x={85} y={214} anchor="middle" hi>わに なって いる</Tag>
      <Tag x={255} y={214} anchor="middle">きれて いる</Tag>
      <Tag x={8} y={16} anchor="start">あかい やじるし: でんきの むき</Tag>
    </Pict>
  );
}

/** ためす もの: どう線の とちゅうに はさむ */
function DenkiTameshi({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={232} label="どう線の とちゅうに、ためしたい ものを はさむ。電気を 通す ものなら 明かりが つく。" caption={caption}>
      <Kairo x={106} y={18} s={1.4} mode="tameshi" on />
      <Tag x={22} y={46} to={[118, 126]} anchor="start" hi>ためす もの</Tag>
      <Tag x={22} y={70} anchor="start">を はさむ</Tag>
      <Tag x={330} y={34} to={[208, 62]} anchor="end">まめでんきゅう</Tag>
      <Tag x={250} y={224} to={[226, 192]} anchor="middle">かんでんち</Tag>
    </Pict>
  );
}

/** つかう 物: 豆電球・かん電池・どう線 */
function DenkiBuhin({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={258} label="豆電球、かん電池、どう線。かん電池には プラスきょくと マイナスきょくが ある。" caption={caption}>
      <Kairo x={96} y={14} s={1.5} mode="wa" />
      <Tag x={330} y={40} anchor="end">まめでんきゅう</Tag>
      <Dot from={[222, 34]} to={[198, 66]} />
      <Tag x={330} y={140} anchor="end" hi>どうせん</Tag>
      <Dot from={[266, 134]} to={[248, 150]} hi />
      <Tag x={20} y={236} anchor="start">マイナスきょく</Tag>
      <Dot from={[126, 230]} to={[144, 202]} />
      <Tag size={17} x={190} y={246} anchor="middle">かんでんち</Tag>
      <Dot from={[190, 230]} to={[190, 209]} />
      <Tag x={330} y={236} anchor="end">プラスきょく</Tag>
      <Dot from={[250, 230]} to={[226, 202]} />
    </Pict>
  );
}

function Bar({ x, y, w = 150, h = 34, left = "S", right = "N", flip }: { x: number; y: number; w?: number; h?: number; left?: string; right?: string; flip?: boolean }) {
  void flip;
  const col = (c: string) => (c === "N" ? "#e0414f" : "#3a6bff");
  return (
    <g>
      <rect x={x} y={y} width={w / 2} height={h} fill={col(left)} stroke={INK} strokeWidth={2} />
      <rect x={x + w / 2} y={y} width={w / 2} height={h} fill={col(right)} stroke={INK} strokeWidth={2} />
      <text x={x + w / 4} y={y + h / 2 + 7} textAnchor="middle" fontSize={20} fontWeight={900} fill="#fff">{left}</text>
      <text x={x + (w * 3) / 4} y={y + h / 2 + 7} textAnchor="middle" fontSize={20} fontWeight={900} fill="#fff">{right}</text>
    </g>
  );
}

function Clip({ x, y, r = 0 }: { x: number; y: number; r?: number }) {
  return <path d="M-8 4V-5Q-8 -9 -4 -9H4Q8 -9 8 -5V6Q8 9 5 9H-1Q-4 9 -4 6V-3" fill="none" stroke="#7b8190" strokeWidth={2} strokeLinecap="round" transform={`translate(${x} ${y}) rotate(${r})`} />;
}

/** ぼうじしゃく: N きょく・S きょく。クリップは はしに あつまる */
function JishakuKyoku({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={206} label="ぼうじしゃくの 両はしが 極。N極(赤)と S極(青)。クリップは 両はしに たくさん つく。まんなかには ほとんど つかない。" caption={caption}>
      <Bar x={80} y={80} w={180} h={42} />
      {[[70, 88, 20], [68, 104, -10], [60, 120, 30], [74, 134, 0], [66, 74, -30], [58, 98, 50]].map(([x, y, r], i) => <Clip key={`l${i}`} x={x} y={y} r={r} />)}
      {[[270, 88, -20], [272, 104, 10], [280, 120, -30], [266, 134, 0], [274, 74, 30], [284, 98, -50]].map(([x, y, r], i) => <Clip key={`r${i}`} x={x} y={y} r={r} />)}
      <Clip x={170} y={142} r={90} />
      <Tag x={110} y={46} to={[120, 78]} anchor="middle" hi>S きょく</Tag>
      <Tag x={230} y={46} to={[220, 78]} anchor="middle" hi>N きょく</Tag>
      <Tag x={170} y={176} to={[170, 152]} anchor="middle">まんなかは あまり つかない</Tag>
      <Tag x={170} y={198} anchor="middle">はしを きょくと いう</Tag>
    </Pict>
  );
}

/** ひきあう・しりぞけあう */
function JishakuHikiau({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={226} label="N極と S極を ちかづけると ひきあう。N極と N極(おなじ 極)を ちかづけると おしかえして はなれる(しりぞけあう)。" caption={caption}>
      <Bar x={10} y={36} w={80} h={30} left="S" right="N" />
      <Bar x={150} y={36} w={80} h={30} left="S" right="N" />
      <Arrow from={[94, 51]} to={[118, 51]} color={GREEN} width={3.5} />
      <Arrow from={[146, 51]} to={[122, 51]} color={GREEN} width={3.5} />
      <Tag x={120} y={24} anchor="middle">N と S</Tag>
      <Tag x={242} y={46} anchor="start" hi>ひきあう</Tag>
      <Tag x={242} y={66} anchor="start">くっつく</Tag>
      <line x1={14} y1={106} x2={326} y2={106} stroke={SOFT} strokeWidth={1.2} strokeDasharray="4 5" />
      <Bar x={10} y={146} w={80} h={30} left="S" right="N" />
      <Bar x={150} y={146} w={80} h={30} left="N" right="S" />
      <Arrow from={[116, 161]} to={[94, 161]} color={RED} width={3.5} />
      <Arrow from={[124, 161]} to={[146, 161]} color={RED} width={3.5} />
      <Tag x={120} y={134} anchor="middle">N と N</Tag>
      <Tag x={242} y={156} anchor="start" hi>しりぞけあう</Tag>
      <Tag x={242} y={176} anchor="start">はなれる</Tag>
    </Pict>
  );
}

/** ちきゅうは 大きな じしゃく */
function JishakuChikyu({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={250} label="地球は 大きな じしゃく。北の ほうに S極、南の ほうに N極が ある。方位じしんの はりの N極(赤)は、地球の S極に ひかれて 北を さす。" caption={caption}>
      <circle cx={112} cy={136} r={86} fill="#7ec0e8" stroke={INK} strokeWidth={2.4} />
      <path d="M62 94Q86 68 118 80Q140 94 128 118Q98 126 76 116Z" fill="#8fcf7e" />
      <path d="M118 150Q150 140 168 164Q154 198 126 198Q108 176 118 150Z" fill="#8fcf7e" />
      <g transform="translate(112 136)">
        <rect x={-15} y={-70} width={30} height={70} fill="#3a6bff" stroke={INK} strokeWidth={2} />
        <rect x={-15} y={0} width={30} height={70} fill="#e0414f" stroke={INK} strokeWidth={2} />
        <text x={0} y={-30} textAnchor="middle" fontSize={22} fontWeight={900} fill="#fff">S</text>
        <text x={0} y={42} textAnchor="middle" fontSize={22} fontWeight={900} fill="#fff">N</text>
      </g>
      {/* ほういじしん */}
      <circle cx={278} cy={112} r={40} fill="#fff" stroke={INK} strokeWidth={3} />
      <path d="M278 112L270 112L278 76L286 112Z" fill="#e0414f" stroke={INK} strokeWidth={1.5} />
      <path d="M278 112L270 112L278 148L286 112Z" fill="#3a6bff" stroke={INK} strokeWidth={1.5} />
      <circle cx={278} cy={112} r={3} fill={INK} />
      <Arrow from={[238, 78]} to={[158, 66]} color={RED} width={3} />
      <Tag x={112} y={20} to={[112, 72]} anchor="middle" hi>きた</Tag>
      <Tag x={112} y={246} to={[112, 214]} anchor="middle">みなみ</Tag>
      <Tag x={28} y={30} anchor="start">ちきゅう</Tag>
      <Tag x={278} y={184} to={[278, 156]} anchor="middle">ほういじしん</Tag>
      <Tag x={290} y={52} anchor="middle">ひく</Tag>
    </Pict>
  );
}

function Hakari({ x, y, g }: { x: number; y: number; g: string }) {
  return (
    <g>
      <rect x={x} y={y} width={92} height={34} rx={6} fill="#dfe3ec" stroke={INK} strokeWidth={2.2} />
      <rect x={x + 8} y={y + 8} width={52} height={18} rx={3} fill="#d9f2d0" stroke={INK} strokeWidth={1.5} />
      <text x={x + 34} y={y + 22} textAnchor="middle" fontSize={15} fontWeight={900} fill={INK}>{g}</text>
      <circle cx={x + 76} cy={y + 17} r={5} fill="#9aa5c4" stroke={INK} strokeWidth={1.4} />
    </g>
  );
}

/** ねん土: まるめる・たいらにする・こまかく わける。どれも 100g */
function OmosaNendo({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={196} label="ねん土を まるめても、たいらにしても、こまかく わけて ぜんぶ のせても、はかりは どれも 100g。" caption={caption}>
      {[0, 1, 2].map((i) => <Hakari key={i} x={12 + i * 112} y={106} g="100g" />)}
      <ellipse cx={58} cy={92} rx={22} ry={20} fill="#c98a6a" stroke={INK} strokeWidth={2} />
      <ellipse cx={170} cy={98} rx={42} ry={8} fill="#c98a6a" stroke={INK} strokeWidth={2} />
      {[[262, 94], [280, 98], [298, 94], [270, 84], [288, 86]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={8} fill="#c98a6a" stroke={INK} strokeWidth={1.8} />)}
      <Tag x={58} y={170} anchor="middle">まるめる</Tag>
      <Tag x={170} y={170} anchor="middle">たいらに</Tag>
      <Tag x={282} y={170} anchor="middle">わける</Tag>
      <Tag x={170} y={30} anchor="middle" hi>どれも 100g</Tag>
    </Pict>
  );
}

/** おなじ 大きさの ブロック: き・プラスチック・てつ */
function OmosaBlock({ caption }: { caption?: string }) {
  const block = (x: number, fill: string, g: string, n1: string, n2: string) => (
    <g>
      <Hakari x={x} y={110} g={g} />
      <rect x={x + 22} y={70} width={44} height={40} rx={3} fill={fill} stroke={INK} strokeWidth={2.2} />
      <path d={`M${x + 22} 70L${x + 32} 60H${x + 76}L${x + 66} 70Z`} fill={fill} stroke={INK} strokeWidth={2.2} opacity={0.85} />
      <path d={`M${x + 66} 70L${x + 76} 60V100L${x + 66} 110Z`} fill={fill} stroke={INK} strokeWidth={2.2} opacity={0.7} />
      <Tag x={x + 46} y={170} anchor="middle">{n1}</Tag>
      <Tag x={x + 46} y={190} anchor="middle" size={17}>{n2}</Tag>
    </g>
  );
  return (
    <Pict w={340} h={214} label="おなじ 大きさの ブロックを はかると、木は 15g、プラスチックは 30g、鉄は 210g。物に よって 重さが ちがう。" caption={caption}>
      {block(8, "#d9a85f", "15g", "きの", "ブロック")}
      {block(124, "#8ec5f0", "30g", "プラスチックの", "ブロック")}
      {block(240, "#9aa0ab", "210g", "てつの", "ブロック")}
      <Tag x={170} y={32} anchor="middle" hi>おなじ おおきさ</Tag>
    </Pict>
  );
}

/** ゴムを フックに かけて 5cm・10cm のばす(まだ はなさない) */
function GomuNobasu({ caption }: { caption?: string }) {
  const row = (y: number, pull: number, cm: string) => (
    <g>
      <path d={`M16 ${y}H330`} stroke={INK} strokeWidth={2} />
      <Kuruma x={140} y={y} />
      <rect x={132} y={y - 20} width={8} height={10} rx={2} fill="#9aa5c4" stroke={INK} strokeWidth={1.5} />
      <Zigzag x1={140 - pull} x2={134} y={y - 14} />
      <circle cx={140 - pull} cy={y - 14} r={7} fill="#ffcf9a" stroke={INK} strokeWidth={1.6} />
      <line x1={140 - pull} y1={y + 14} x2={134} y2={y + 14} stroke={BLUE} strokeWidth={2.6} />
      <line x1={140 - pull} y1={y + 9} x2={140 - pull} y2={y + 19} stroke={BLUE} strokeWidth={2.6} />
      <line x1={134} y1={y + 9} x2={134} y2={y + 19} stroke={BLUE} strokeWidth={2.6} />
      <Tag x={(140 - pull + 134) / 2} y={y + 40} anchor="middle" hi>{cm}</Tag>
    </g>
  );
  return (
    <Pict w={340} h={232} label="ゴムの 一方を 車の フックに かけて、もう 一方を ゆびで ひっぱる。5cm のばした 車と、10cm のばした 車。まだ ゆびは はなして いない。" caption={caption}>
      {row(78, 30, "5cm のばす")}
      {row(176, 60, "10cm のばす")}
      <Tag x={214} y={32} anchor="start">フック</Tag>
      <Dot from={[212, 28]} to={[137, 60]} />
      <Tag x={84} y={24} anchor="start">ゴム</Tag>
      <Dot from={[102, 28]} to={[122, 63]} />
      <Tag size={17} x={20} y={46} anchor="start">ゆび</Tag>
      <Dot from={[52, 42]} to={[107, 62]} />
    </Pict>
  );
}

/** ゴムが もとに もどろうとして 車を おす(3コマ) */
function GomuModoru({ caption }: { caption?: string }) {
  const koma = (ox: number) => <path d={`M${ox} 124H${ox + 108}`} stroke={INK} strokeWidth={2} />;
  return (
    <Pict w={340} h={236} label="3コマ。1 ゴムを のばす。2 ゆびを はなすと、ゴムは もとに もどろうと する。3 ゴムが ちぢんで、車を おして 進む。" caption={caption}>
      {koma(4)}{koma(116)}{koma(228)}
      <line x1={112} y1={40} x2={112} y2={170} stroke={SOFT} strokeWidth={1.2} strokeDasharray="4 5" />
      <line x1={224} y1={40} x2={224} y2={170} stroke={SOFT} strokeWidth={1.2} strokeDasharray="4 5" />
      {/* 1 のばす */}
      <Kuruma x={58} y={124} s={0.8} />
      <Zigzag x1={14} x2={58} y={113} />
      <circle cx={12} cy={113} r={6} fill="#ffcf9a" stroke={INK} strokeWidth={1.6} />
      <Arrow from={[34, 84]} to={[10, 84]} color={BLUE} width={3} />
      {/* 2 はなす */}
      <Kuruma x={170} y={124} s={0.8} />
      <Zigzag x1={126} x2={170} y={113} />
      <Arrow from={[128, 92]} to={[158, 92]} color={RED} width={3} />
      {/* 3 ちぢんで おす */}
      <rect x={284} y={98} width={37} height={26} rx={4} fill="none" stroke={SOFT} strokeWidth={1.6} strokeDasharray="4 4" />
      <Kuruma x={296} y={124} s={0.8} />
      <Zigzag x1={272} x2={296} y={113} />
      <Arrow from={[262, 84]} to={[318, 84]} color={RED} width={3.5} />
      <Tag x={58} y={160} anchor="middle" hi size={17}>1 のばす</Tag>
      <Tag x={170} y={160} anchor="middle" hi size={17}>2 はなす</Tag>
      <Tag x={282} y={160} anchor="middle" hi size={17}>3 ちぢむ</Tag>
      <Tag x={58} y={188} anchor="middle">ゆびで ひく</Tag>
      <Tag x={170} y={188} anchor="middle">もどろうと する</Tag>
      <Tag x={282} y={188} anchor="middle">くるまを おす</Tag>
      <Tag x={170} y={22} anchor="middle">ゴムが もとの 長さに もどる ちから</Tag>
    </Pict>
  );
}

/** 方位じしん: 赤い はしが N きょく。北を さす */
function JishakuHoui({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={250} label="方位じしん。はりも 小さな じしゃく。北を さす 赤い はしが N極、青い はしが S極。" caption={caption}>
      <circle cx={150} cy={130} r={86} fill="#fff" stroke={INK} strokeWidth={3.4} />
      <circle cx={150} cy={130} r={72} fill="#f4f8ff" stroke={SOFT} strokeWidth={1.4} />
      <path d="M150 130L138 130L150 62L162 130Z" fill="#e0414f" stroke={INK} strokeWidth={1.8} />
      <path d="M150 130L138 130L150 198L162 130Z" fill="#3a6bff" stroke={INK} strokeWidth={1.8} />
      <circle cx={150} cy={130} r={5} fill={INK} />
      <Tag x={150} y={22} anchor="middle" hi>きた</Tag>
      <Arrow from={[150, 36]} to={[150, 54]} color={RED} width={3} />
      <Tag x={330} y={66} anchor="end" hi>N きょく</Tag>
      <Tag x={330} y={86} anchor="end">(あかい はし)</Tag>
      <Dot from={[240, 62]} to={[152, 76]} hi />
      <Tag x={330} y={196} anchor="end">S きょく</Tag>
      <Tag x={330} y={216} anchor="end">(あおい はし)</Tag>
      <Dot from={[250, 192]} to={[152, 182]} />
      <Tag x={150} y={246} anchor="middle">きたを さす はしが N きょく</Tag>
    </Pict>
  );
}

/** うらがえしの 回路(う): 2本とも プラスきょくに つながる */
function DenkiU({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={292} label="(う)。どう線2本が、どちらも かん電池の プラスきょくに つながって いる。マイナスきょくには つながって いないので、わに ならず、明かりは つかない。" caption={caption}>
      <Kairo x={64} y={8} s={1.6} mode="doukyoku" />
      <circle cx={211} cy={203} r={27} fill="none" stroke={RED} strokeWidth={3.2} strokeDasharray="6 5" />
      <Tag x={22} y={34} anchor="start" hi>(う)</Tag>
      <Tag x={170} y={254} anchor="middle" hi>2本とも プラスきょくに つながる</Tag>
      <Dot from={[252, 240]} to={[230, 222]} hi />
      <Tag x={170} y={280} anchor="middle">マイナスきょくには つながって いない</Tag>
    </Pict>
  );
}

/** どれなら つく?(3つの つなぎ方。1列に1つ) */
function DenkiTsunagi({ caption }: { caption?: string }) {
  const rows: [number, string, Mode][] = [[6, "(あ)", "kire"], [160, "(い)", "wa"], [314, "(う)", "doukyoku"]];
  return (
    <Pict w={340} h={470} label="かん電池と 豆電球と どう線の 3つの つなぎ方。あは どう線が とちゅうで 切れて いる。いは 電池の プラスきょくと マイナスきょくに つながって いる。うは 2本とも 電池の プラスきょくに つながって いる。" caption={caption}>
      {rows.map(([y, name, mode]) => <Kairo key={name} x={124} y={y} s={1.1} mode={mode} />)}
      {rows.map(([y, name]) => <Tag key={name} x={64} y={y + 80} anchor="middle" size={22} hi>{name}</Tag>)}
      <line x1={14} y1={154} x2={326} y2={154} stroke={SOFT} strokeWidth={1.2} strokeDasharray="4 5" />
      <line x1={14} y1={308} x2={326} y2={308} stroke={SOFT} strokeWidth={1.2} strokeDasharray="4 5" />
    </Pict>
  );
}

/** なかを 大きく した 絵(イメージ): すきまの おおい 木、ぎっしり つまった 鉄 */
function OmosaNaka({ caption }: { caption?: string }) {
  const box = (ox: number, on: number[], name: string, memo: string, fill: string) => (
    <g>
      <rect x={ox} y={44} width={96} height={96} rx={6} fill="#fff" stroke={INK} strokeWidth={2.2} />
      {Array.from({ length: 16 }, (_, i) => {
        const r = Math.floor(i / 4), c = i % 4;
        return on.includes(i) ? <circle key={i} cx={ox + 14 + c * 22.7} cy={58 + r * 22.7} r={10.5} fill={fill} stroke={INK} strokeWidth={1.4} /> : null;
      })}
      <Tag x={ox + 48} y={170} anchor="middle">{name}</Tag>
      <Tag x={ox + 48} y={192} anchor="middle" hi>{memo}</Tag>
    </g>
  );
  return (
    <Pict w={340} h={212} label="なかを 大きく した 絵(イメージ)。木は つぶが すくなく、すきまが おおい。プラスチックは その 中くらい。鉄は つぶが ぎっしり つまって いる。" caption={caption}>
      {box(8, [0, 5, 10, 15, 3], "き", "すきま おおい", "#d9a85f")}
      {box(122, [0, 1, 2, 5, 6, 8, 11, 13, 14], "プラスチック", "ふつう", "#8ec5f0")}
      {box(236, Array.from({ length: 16 }, (_, i) => i), "てつ", "ぎっしり", "#9aa0ab")}
      <Tag x={170} y={26} anchor="middle">なかを 大きく した 絵(イメージ)</Tag>
    </Pict>
  );
}

/** みずと にっこうが そろうと 大きく なる */
function ShokubutsuPlant({ x, s, big }: { x: number; s: number; big?: boolean }) {
  return (
    <g transform={`translate(${x} 190) scale(${s})`}>
      <g stroke="#a98757" strokeWidth={3.4} fill="none" strokeLinecap="round">
        <path d="M0 0V34" /><path d="M0 12L-22 34L-28 50" /><path d="M0 18L24 40L30 54" />
      </g>
      <path d="M0 0V-112" stroke={LEAF2} strokeWidth={8} strokeLinecap="round" />
      <path d="M0 -50Q-46 -74 -66 -50Q-34 -28 0 -40Z" fill={LEAF} stroke={LEAF2} strokeWidth={2.2} />
      <path d="M0 -80Q44 -104 66 -80Q34 -56 0 -68Z" fill={LEAF} stroke={LEAF2} strokeWidth={2.2} />
      <path d="M0 -108Q-30 -132 -50 -122Q-30 -98 0 -100Z" fill={LEAF} stroke={LEAF2} strokeWidth={2.2} />
      {big && (
        <g>
          <path d="M0 -108Q30 -132 50 -122Q30 -98 0 -100Z" fill={LEAF} stroke={LEAF2} strokeWidth={2.2} />
          {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-150} rx={8} ry={14} fill="#ffb7c9" stroke={INK} strokeWidth={1.4} transform={`rotate(${a} 0 -138)`} />)}
          <circle cx={0} cy={-138} r={8} fill={YELLOW} stroke={INK} strokeWidth={1.4} />
        </g>
      )}
    </g>
  );
}

function ShokubutsuWake({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={300} label="根から 来た 水と、葉が うけた 日光の 2つが 葉に あつまって そろうと、植物は 大きく なる。どちらかが ないと 元気が なくなる。" caption={caption}>
      <rect x={0} y={190} width={340} height={64} fill={GROUND} />
      <path d="M0 190H340" stroke={BROWN} strokeWidth={2} />
      <ShokubutsuPlant x={92} s={0.85} />
      <ShokubutsuPlant x={266} s={1.0} big />
      {/* みず */}
      <Arrow from={[128, 240]} to={[128, 138]} color={WATER} width={4} />
      <Tag x={146} y={232} anchor="start" hi>みず</Tag>
      <Dot from={[144, 226]} to={[130, 214]} hi />
      {/* にっこう */}
      <Taiyou x={30} y={34} r={13} />
      <Arrow from={[48, 56]} to={[66, 112]} color={YELLOW} width={4} />
      <Tag x={60} y={34} anchor="start" hi>にっこう</Tag>
      <Arrow from={[166, 124]} to={[196, 124]} color={RED} width={4} />
      <Tag x={170} y={284} anchor="middle">みずと にっこうが そろうと、おおきく なる</Tag>
    </Pict>
  );
}

/** はな → み → みの なかに たね */
function ShokubutsuMi({ caption }: { caption?: string }) {
  const seeds: [number, number, number][] = [[258, 96, -20], [276, 92, 10], [294, 98, 30], [264, 116, 0], [286, 116, -30]];
  return (
    <Pict w={340} h={206} label="花が おわると、実が できる。実を わって 見ると、中に たねが 入って いる。実と たねは べつの もの。" caption={caption}>
      <Hana x={50} y={64} />
      <Arrow from={[84, 90]} to={[116, 90]} color={SOFT} width={2.5} />
      <path d="M172 40V58" stroke={LEAF2} strokeWidth={4} strokeLinecap="round" />
      <ellipse cx={172} cy={92} rx={26} ry={34} fill="#a5db8a" stroke={INK} strokeWidth={2.2} />
      <path d="M160 74Q164 62 172 60" stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.7} />
      <Arrow from={[208, 90]} to={[228, 90]} color={SOFT} width={2.5} />
      <ellipse cx={276} cy={104} rx={46} ry={40} fill="#a5db8a" stroke={INK} strokeWidth={2.2} />
      <ellipse cx={276} cy={106} rx={34} ry={28} fill="#e9f5d6" stroke={INK} strokeWidth={1.4} />
      {seeds.map(([x, y, r], i) => <ellipse key={i} cx={x + 6} cy={y + 8} rx={6} ry={9} fill="#7a5a34" stroke={INK} strokeWidth={1.4} transform={`rotate(${r} ${x + 6} ${y + 8})`} />)}
      <Tag x={50} y={178} anchor="middle">はな</Tag>
      <Tag x={172} y={178} anchor="middle" hi>み</Tag>
      <Tag x={262} y={178} anchor="middle">みを わった ところ</Tag>
      <Tag x={330} y={34} to={[296, 108]} anchor="end" hi>たね</Tag>
    </Pict>
  );
}

/** すむ ばしょと 生き物: 石の下・水の中・草や花の上 */
function ShizenBasho({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={218} label="生き物は 自分に あった 場所に すんで いる。石の 下には ダンゴムシ、水の 中には オタマジャクシ、草や 花の 上には テントウムシや モンシロチョウ。" caption={caption}>
      <line x1={113} y1={14} x2={113} y2={160} stroke={SOFT} strokeWidth={1.2} strokeDasharray="4 5" />
      <line x1={227} y1={14} x2={227} y2={160} stroke={SOFT} strokeWidth={1.2} strokeDasharray="4 5" />
      {/* 石の 下 */}
      <rect x={6} y={118} width={100} height={42} fill={GROUND} />
      <path d="M12 118Q16 62 56 60Q98 62 100 118Z" fill="#a9adb8" stroke={INK} strokeWidth={2.2} />
      <path d="M26 100Q34 78 52 72" stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.6} />
      <ellipse cx={60} cy={134} rx={22} ry={11} fill="#5b4a2f" stroke={INK} strokeWidth={1.8} />
      <path d="M46 126Q60 121 74 126M44 133H76M47 140Q60 144 73 140" stroke="#8a7a5a" strokeWidth={1.3} fill="none" />
      <circle cx={82} cy={130} r={5} fill="#7a6238" stroke={INK} strokeWidth={1.4} />
      {/* 水の 中 */}
      <rect x={120} y={50} width={100} height={110} rx={6} fill="#bfe1f7" stroke={INK} strokeWidth={2.2} />
      <path d="M124 66Q140 60 156 66T188 66T216 66" stroke="#fff" strokeWidth={2.4} fill="none" opacity={0.8} />
      <ellipse cx={162} cy={118} rx={16} ry={11} fill="#3d3a4a" stroke={INK} strokeWidth={1.8} />
      <path d="M178 118Q196 108 206 120Q196 130 178 120Z" fill="#6b6880" stroke={INK} strokeWidth={1.5} />
      <circle cx={154} cy={114} r={2} fill="#fff" />
      {/* 草や 花の 上 */}
      <rect x={234} y={140} width={100} height={20} fill="#cfe7bd" />
      <path d="M262 140V92M300 140V80" stroke={GREEN} strokeWidth={4} strokeLinecap="round" />
      <path d="M262 112Q238 100 240 82Q262 90 262 112Z" fill={LEAF} stroke={LEAF2} strokeWidth={1.8} />
      <path d="M300 112Q324 102 324 86Q302 92 300 112Z" fill={LEAF} stroke={LEAF2} strokeWidth={1.8} />
      <circle cx={300} cy={72} r={10} fill="#ffb7c9" stroke={INK} strokeWidth={1.6} />
      <circle cx={300} cy={72} r={4} fill={YELLOW} />
      <circle cx={262} cy={84} r={9} fill={RED} stroke={INK} strokeWidth={1.8} />
      <circle cx={262} cy={78} r={4} fill={INK} />
      <path d="M262 76V92" stroke={INK} strokeWidth={1.4} />
      <g transform="translate(250 60) scale(0.6)">
        <ellipse cx={-14} cy={-14} rx={15} ry={20} fill="#fff" stroke={INK} strokeWidth={2.4} transform="rotate(-25 -14 -14)" />
        <ellipse cx={16} cy={-14} rx={15} ry={20} fill="#fff" stroke={INK} strokeWidth={2.4} transform="rotate(25 16 -14)" />
        <ellipse cx={1} cy={0} rx={4} ry={16} fill="#5b4a2f" stroke={INK} strokeWidth={1.6} />
      </g>
      <Tag x={56} y={30} anchor="middle" hi>いしの した</Tag>
      <Tag x={170} y={30} anchor="middle" hi>みずの なか</Tag>
      <Tag x={284} y={30} anchor="middle" hi>くさや はな</Tag>
      <Tag x={56} y={184} anchor="middle">ダンゴムシ</Tag>
      <Tag x={170} y={184} anchor="middle">オタマジャクシ</Tag>
      <Tag x={284} y={184} anchor="middle">テントウムシ</Tag>
      <Tag x={284} y={206} anchor="middle">モンシロチョウ</Tag>
    </Pict>
  );
}

/** たたいた トライアングルに 玉を さわらせると 玉が はねる */
function OtoTama({ caption }: { caption?: string }) {
  const tri = (ox: number, shake?: boolean) => (
    <g>
      <path d={`M${ox + 60} 14V50`} stroke={SOFT} strokeWidth={2.4} />
      <path d={`M${ox + 60} 50L${ox + 22} 128H${ox + 98}Z`} fill="none" stroke="#7b8190" strokeWidth={5} strokeLinejoin="round" />
      {shake && (
        <g stroke={RED} strokeWidth={2.6} fill="none" strokeLinecap="round">
          <path d={`M${ox + 8} 88Q${ox} 98 ${ox + 8} 108`} /><path d={`M${ox - 4} 82Q${ox - 14} 98 ${ox - 4} 114`} />
          <path d={`M${ox + 112} 88Q${ox + 120} 98 ${ox + 112} 108`} />
        </g>
      )}
    </g>
  );
  return (
    <Pict w={340} h={214} label="たたく まえは、糸で つるした 玉は じっと して いる。たたいて 音が 出ている トライアングルに 玉を さわらせると、玉が はねとばされる。" caption={caption}>
      <line x1={170} y1={14} x2={170} y2={170} stroke={SOFT} strokeWidth={1.2} strokeDasharray="4 5" />
      {tri(10)}
      <path d="M126 10V104" stroke={SOFT} strokeWidth={1.8} />
      <circle cx={126} cy={112} r={9} fill="#fff" stroke={INK} strokeWidth={2} />
      {tri(180, true)}
      <path d="M296 10L318 84" stroke={SOFT} strokeWidth={1.8} />
      <circle cx={321} cy={93} r={9} fill="#fff" stroke={INK} strokeWidth={2} />
      <Arrow from={[300, 124]} to={[320, 108]} color={RED} width={3} />
      <Tag x={70} y={196} anchor="middle">たたく まえ</Tag>
      <Tag x={242} y={196} anchor="middle" hi>たたいた あと</Tag>
      <Tag x={146} y={150} anchor="start">たま</Tag>
      <Dot from={[150, 142]} to={[130, 120]} />
      <Tag x={200} y={160} anchor="start" hi>ふるえて いる</Tag>
    </Pict>
  );
}

/** あんぜんに: コンセントは ×、かんでんちは ○ */
function DenkiAnzen({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={216} label="家の かべの コンセントの 電気は 強くて あぶないので、実験には つかわない。実験は かんでんちだけで やる。" caption={caption}>
      <line x1={170} y1={14} x2={170} y2={170} stroke={SOFT} strokeWidth={1.2} strokeDasharray="4 5" />
      {/* コンセント */}
      <rect x={42} y={36} width={86} height={96} rx={12} fill="#f3efe4" stroke={INK} strokeWidth={2.4} />
      <rect x={66} y={62} width={8} height={22} rx={2} fill={INK} /><rect x={96} y={62} width={8} height={22} rx={2} fill={INK} />
      <circle cx={85} cy={106} r={5} fill={INK} />
      <g stroke={RED} strokeWidth={7} strokeLinecap="round"><path d="M52 46L118 122M118 46L52 122" /></g>
      <Tag x={85} y={160} anchor="middle" hi>コンセント</Tag>
      <Tag x={85} y={186} anchor="middle" hi>つかわない</Tag>
      {/* かんでんち */}
      <rect x={196} y={70} width={96} height={34} rx={6} fill="#3a6bff" stroke={INK} strokeWidth={2.2} />
      <rect x={196} y={70} width={30} height={34} rx={6} fill="#9aa5c4" stroke={INK} strokeWidth={2.2} />
      <rect x={292} y={79} width={8} height={16} fill="#9aa5c4" stroke={INK} strokeWidth={1.6} />
      <circle cx={244} cy={87} r={52} fill="none" stroke={GREEN} strokeWidth={5} opacity={0.7} />
      <Tag x={244} y={160} anchor="middle">かんでんち</Tag>
      <Tag x={244} y={186} anchor="middle" hi>これだけ つかう</Tag>
    </Pict>
  );
}

/** しらべた けっか: 6つの 物に 豆電球 */
function DenkiShirabe({ caption }: { caption?: string }) {
  const bulb = (x: number, y: number, on: boolean) => (
    <g>
      {on && [200, 240, 270, 300, 340].map((a) => <line key={a} x1={x + 17 * Math.cos((a * Math.PI) / 180)} y1={y + 17 * Math.sin((a * Math.PI) / 180)} x2={x + 25 * Math.cos((a * Math.PI) / 180)} y2={y + 25 * Math.sin((a * Math.PI) / 180)} stroke={YELLOW} strokeWidth={3} strokeLinecap="round" />)}
      <circle cx={x} cy={y} r={13} fill={on ? "#fff2a0" : "#eef1f6"} stroke={INK} strokeWidth={1.8} />
      <rect x={x - 7} y={y + 11} width={14} height={6} rx={2} fill="#9aa5c4" stroke={INK} strokeWidth={1.3} />
    </g>
  );
  const item = (cx: number, y: number, on: boolean, name: string, art: ReactNode) => (
    <g>
      {bulb(cx, y, on)}
      <path d={`M${cx} ${y + 17}V${y + 30}`} stroke="#d9822b" strokeWidth={3} />
      <g transform={`translate(${cx} ${y + 52})`}>{art}</g>
      <Tag x={cx} y={y + 96} anchor="middle" size={16}>{name}</Tag>
    </g>
  );
  const nail = <g><rect x={-3} y={-22} width={6} height={42} fill="#9aa0ab" stroke={INK} strokeWidth={1.6} /><rect x={-9} y={-24} width={18} height={5} rx={2} fill="#9aa0ab" stroke={INK} strokeWidth={1.6} /></g>;
  const coin = <g><circle r={20} fill="#c98a5a" stroke={INK} strokeWidth={2} /><text y={6} textAnchor="middle" fontSize={16} fontWeight={900} fill="#fff">10</text></g>;
  const foil = <path d="M-20 12L-14 -16L-4 -6L6 -20L16 -4L22 14L8 20L-6 14Z" fill="#dfe4ea" stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />;
  const sticks = <g><rect x={-20} y={-6} width={40} height={9} rx={3} fill="#e6c78a" stroke={INK} strokeWidth={1.6} transform="rotate(-18)" /><rect x={-20} y={4} width={40} height={9} rx={3} fill="#e6c78a" stroke={INK} strokeWidth={1.6} transform="rotate(14)" /></g>;
  const eraser = <g><rect x={-22} y={-12} width={44} height={26} rx={4} fill="#fff" stroke={INK} strokeWidth={2} /><rect x={-22} y={-4} width={44} height={10} fill="#3a6bff" opacity={0.85} /></g>;
  const note = <g><rect x={-18} y={-20} width={36} height={42} rx={3} fill="#fffdf5" stroke={INK} strokeWidth={2} /><path d="M-10 -8H10M-10 0H10M-10 8H10" stroke={SOFT} strokeWidth={1.6} /><path d="M-18 -20V22" stroke={RED} strokeWidth={3} /></g>;
  return (
    <Pict w={340} h={332} label="しらべた けっか。鉄の くぎ・10円玉・アルミはくは 明かりが つく。わりばし・けしゴム・ノートは つかない。" caption={caption}>
      <Tag x={10} y={18} anchor="start" hi>あかりが つく(でんきを とおす)</Tag>
      {item(60, 58, true, "てつの くぎ", nail)}
      {item(170, 58, true, "10えんだま", coin)}
      {item(280, 58, true, "アルミはく", foil)}
      <line x1={10} y1={170} x2={330} y2={170} stroke={SOFT} strokeWidth={1.2} strokeDasharray="4 5" />
      <Tag x={10} y={190} anchor="start">あかりが つかない(とおさない)</Tag>
      {item(60, 214, false, "わりばし", sticks)}
      {item(170, 214, false, "けしゴム", eraser)}
      {item(280, 214, false, "ノート", note)}
    </Pict>
  );
}

export const E3 = {
  "shizen-tanpopo": ShizenTanpopo,
  "shizen-card": ShizenCard,
  "shizen-mushimegane": ShizenMushimegane,
  "shizen-basho": ShizenBasho,
  "shokubutsu-karada": ShokubutsuKarada,
  "shokubutsu-sodachi": ShokubutsuSodachi,
  "shokubutsu-wake": ShokubutsuWake,
  "shokubutsu-mi": ShokubutsuMi,
  "konchu-karada": KonchuKarada,
  "konchu-mune": KonchuMune,
  "konchu-sanagi": KonchuSanagi,
  "konchu-kafun": KonchuKafun,
  "konchu-tsuchi": KonchuTsuchi,
  "konchu-sodachi": KonchuSodachi,
  "konchu-batta": KonchuBatta,
  "konchu-ashi": KonchuAshi,
  "konchu-kumo": KonchuKumo,
  "konchu-yaku": KonchuYaku,
  "kage-dekiru": KageDekiru,
  "kage-houi": KageHoui,
  "kage-asa": KageAsa,
  "kage-ugoki": KageUgoki,
  "kage-sora": KageSora,
  "kage-hidokei": KageHidokei,
  "kage-ondo": KageOndo,
  "gomu-nobasu": GomuNobasu,
  "gomu-modoru": GomuModoru,
  "gomu-kuruma": GomuKuruma,
  "kaze-ho": KazeHo,
  "hikari-michi": HikariMichi,
  "hikari-atatakai": HikariAtatakai,
  "hikari-kasaneru": HikariKasaneru,
  "hikari-mushimegane": HikariMushimegane,
  "oto-tama": OtoTama,
  "oto-itodenwa": OtoItodenwa,
  "oto-taiko": OtoTaiko,
  "oto-mimi": OtoMimi,
  "denki-buhin": DenkiBuhin,
  "denki-tsunagi": DenkiTsunagi,
  "denki-wa": DenkiWa,
  "denki-u": DenkiU,
  "denki-tameshi": DenkiTameshi,
  "denki-shirabe": DenkiShirabe,
  "denki-anzen": DenkiAnzen,
  "jishaku-kyoku": JishakuKyoku,
  "jishaku-hikiau": JishakuHikiau,
  "jishaku-houi": JishakuHoui,
  "jishaku-chikyu": JishakuChikyu,
  "omosa-nendo": OmosaNendo,
  "omosa-block": OmosaBlock,
  "omosa-naka": OmosaNaka,
};
