import { Pict, Tag, Arrow, INK, SOFT, RED, BLUE, GREEN, YELLOW, SKY, GROUND } from "./kit";

/* 3年 理科の 名前を指した絵。id は「単元-何の絵か」 */

const LEAF = "#6fbf73";
const LEAF2 = "#3f9a52";
const BROWN = "#7a5a34";
const WATER = "#3a9bdc";
const PAPER = "#fffdf5";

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
    <Pict w={340} h={236} label="観察カードの 見本。日づけ、場所、絵、気づいた ことを 書く。" caption={caption}>
      <rect x={10} y={8} width={320} height={220} rx={10} fill={PAPER} stroke={INK} strokeWidth={2.4} />
      <path d="M10 44H330M10 80H330M200 80V176M10 176H330" stroke={SOFT} strokeWidth={1.4} />
      <text x={22} y={32} fontSize={15} fontWeight={900} fill={INK}>ひづけ</text>
      <text x={96} y={32} fontSize={16} fontWeight={700} fill={BLUE}>4月18日</text>
      <text x={22} y={68} fontSize={15} fontWeight={900} fill={INK}>ばしょ</text>
      <text x={96} y={68} fontSize={16} fontWeight={700} fill={BLUE}>こうてい</text>
      <text x={22} y={100} fontSize={15} fontWeight={900} fill={INK}>え</text>
      <text x={210} y={100} fontSize={15} fontWeight={900} fill={INK}>きづいた こと</text>
      <text x={210} y={128} fontSize={15} fontWeight={700} fill={BLUE}>はが</text>
      <text x={210} y={148} fontSize={15} fontWeight={700} fill={BLUE}>ぎざぎざ</text>
      <text x={210} y={168} fontSize={15} fontWeight={700} fill={BLUE}>はなは きいろ</text>
      <g transform="translate(100 168) scale(0.9)">
        {[-12, -34, -148, -168].map((a, i) => <path key={i} d="M0 0Q14 -9 44 -3Q24 8 0 3Z" fill={LEAF} stroke={LEAF2} strokeWidth={1.6} transform={`rotate(${a})`} />)}
        <path d="M0 0V-46" stroke={LEAF2} strokeWidth={3.5} strokeLinecap="round" />
        <circle cx={0} cy={-56} r={12} fill={YELLOW} stroke={INK} strokeWidth={1.6} />
      </g>
      <text x={22} y={204} fontSize={15} fontWeight={900} fill={INK}>なまえ: タンポポ</text>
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

/** こん虫の体: あたま・むね・はら、あし6本はむねから、しょっ角 */
function KonchuKarada({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={230} label="こん虫の 体は あたま・むね・はらの 3つに 分かれ、むねから あしが 6本 出て いる。" caption={caption}>
      {/* あし(むねから 左右3本ずつ) */}
      <g stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round">
        <path d="M150 118L128 82L112 70" /><path d="M160 120L160 76L150 58" /><path d="M170 118L190 84L204 70" />
        <path d="M150 132L128 166L112 182" /><path d="M160 134L160 176L150 196" /><path d="M170 132L190 168L204 182" />
      </g>
      {/* しょっ角 */}
      <g stroke={INK} strokeWidth={2.5} fill="none" strokeLinecap="round">
        <path d="M96 116Q80 96 70 80" /><path d="M96 132Q80 152 70 168" />
      </g>
      {/* あたま・むね・はら */}
      <ellipse cx={108} cy={124} rx={16} ry={15} fill="#5b4a2f" stroke={INK} strokeWidth={2} />
      <ellipse cx={160} cy={125} rx={30} ry={20} fill="#7a6238" stroke={INK} strokeWidth={2} />
      <ellipse cx={240} cy={125} rx={52} ry={26} fill={GREEN} stroke={INK} strokeWidth={2} />
      <g stroke={INK} strokeWidth={1.4} opacity={0.5}>
        <path d="M214 102V148" /><path d="M234 100V150" /><path d="M254 101V149" /><path d="M274 106V144" />
      </g>
      <Tag x={60} y={40} to={[106, 116]} anchor="middle">あたま</Tag>
      <Tag x={160} y={30} to={[160, 112]} anchor="middle">むね</Tag>
      <Tag x={262} y={40} to={[246, 110]} anchor="middle">はら</Tag>
      <Tag x={20} y={210} to={[72, 166]}>しょっかく</Tag>
      <Tag x={226} y={214} to={[196, 176]}>あし(6本)</Tag>
    </Pict>
  );
}

/** チョウの育ち: たまご → ようちゅう(あおむし) → さなぎ → せいちゅう */
function KonchuSodachi({ caption }: { caption?: string }) {
  const cx = [42, 127, 212, 297];
  return (
    <Pict w={340} h={150} label="モンシロチョウは、たまご、ようちゅう(あおむし)、さなぎ、せいちゅう(おとなの チョウ)の じゅんに 育つ。" caption={caption}>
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
      <Tag x={127} y={168} anchor="middle">(あおむし)</Tag>
      <Tag x={212} y={150} anchor="middle">さなぎ</Tag>
      <Tag x={297} y={150} anchor="middle">せいちゅう</Tag>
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
  const on: [number, number, number, number][] = [[150, 118, 128, 82], [170, 132, 190, 168], [150, 132, 128, 166]];
  return (
    <Pict w={340} h={236} label="あるくとき、こん虫は あし6本のうち 3本を 地面に つけ、のこりの 3本を あげる。つけた 3本の あしで さんかくが できて、たおれない。" caption={caption}>
      {/* つけた3本で できる さんかく */}
      <polygon points="112,70 204,70 150,196" fill={RED} opacity={0.12} stroke={RED} strokeWidth={2} strokeDasharray="6 5" />
      {/* あげている3本 */}
      <g stroke={SOFT} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.85}>
        <path d="M160 120L160 76L150 58" /><path d="M150 132L128 166L112 182" /><path d="M170 132L190 168L204 182" />
      </g>
      {/* つけている3本 */}
      <g stroke={RED} strokeWidth={4} fill="none" strokeLinecap="round">
        <path d="M150 118L128 82L112 70" /><path d="M170 118L190 84L204 70" /><path d="M160 134L160 176L150 196" />
      </g>
      {[[112, 70], [204, 70], [150, 196]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={6} fill={RED} stroke="#fff" strokeWidth={2} />)}
      {[[112, 182], [204, 182], [150, 58]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={4.5} fill="#fff" stroke={SOFT} strokeWidth={2} />)}
      <ellipse cx={108} cy={124} rx={16} ry={15} fill="#5b4a2f" stroke={INK} strokeWidth={2} />
      <ellipse cx={160} cy={125} rx={30} ry={20} fill="#7a6238" stroke={INK} strokeWidth={2} />
      <ellipse cx={240} cy={125} rx={52} ry={26} fill={GREEN} stroke={INK} strokeWidth={2} />
      <Tag x={262} y={46} to={[206, 70]} anchor="middle" hi>じめんに つけた 3本</Tag>
      <Tag x={268} y={214} to={[206, 182]} anchor="middle">あげた 3本</Tag>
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
    <Pict w={340} h={206} label="植物は、たね、め(ふたば)、はが ふえる、はな、み(たね)の じゅんに 育つ。" caption={caption}>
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
      <Tag x={cx(1)} y={186} anchor="middle">ふたば</Tag>
      <Tag x={cx(2)} y={186} anchor="middle">はが</Tag>
      <Tag x={cx(2)} y={204} anchor="middle">ふえる</Tag>
      <Tag x={cx(3)} y={186} anchor="middle">はな</Tag>
      <Tag x={cx(4)} y={186} anchor="middle">み・たね</Tag>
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
        <line x1={64} y1={50} x2={150} y2={78} /><line x1={70} y1={36} x2={158} y2={64} /><line x1={58} y1={66} x2={116} y2={85} />
        <line x1={196} y1={22} x2={330} y2={64} opacity={0.55} /><line x1={226} y1={14} x2={340} y2={50} opacity={0.55} />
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

/** あさ・ひる・ゆうがた: うえから 見た たいようと かげ */
function KageUgoki({ caption }: { caption?: string }) {
  const cx = 170, cy = 142;
  return (
    <Pict w={340} h={290} label="ぼうを 上から 見た ところ。朝は 東に 太陽が あり、かげは 西。昼は 南に 太陽が あり、かげは 北で 短い。夕方は 西に 太陽が あり、かげは 東。かげは いつも 太陽の はんたいがわ。" caption={caption}>
      <circle cx={cx} cy={cy} r={104} fill="#e8f3df" stroke={LEAF2} strokeWidth={2} />
      <Tag x={cx} y={24} anchor="middle">きた</Tag>
      <Tag x={cx} y={284} anchor="middle">みなみ</Tag>
      <Tag x={332} y={cy + 5} anchor="end">ひがし</Tag>
      <Tag x={8} y={cy + 5} anchor="start">にし</Tag>
      {/* かげ(ぼうから たいようの はんたいへ) */}
      <path d={`M${cx} ${cy}L${cx - 84} ${cy}`} stroke="#e08a1f" strokeWidth={9} strokeLinecap="round" opacity={0.75} />
      <path d={`M${cx} ${cy}L${cx} ${cy - 38}`} stroke={RED} strokeWidth={9} strokeLinecap="round" opacity={0.75} />
      <path d={`M${cx} ${cy}L${cx + 84} ${cy}`} stroke="#8a5bd0" strokeWidth={9} strokeLinecap="round" opacity={0.75} />
      {/* たいよう */}
      <Taiyou x={cx + 86} y={cy} r={11} ray={false} />
      <Taiyou x={cx} y={cy + 86} r={11} ray={false} />
      <Taiyou x={cx - 86} y={cy} r={11} ray={false} />
      <circle cx={cx} cy={cy} r={6} fill="#c98a3f" stroke={INK} strokeWidth={2} />
      {/* 名前: あさ=東(右)、ひる=南(下)、ゆうがた=西(左) */}
      <Tag x={cx + 66} y={cy - 22} anchor="middle" hi>あさ</Tag>
      <Tag x={cx + 52} y={cy + 100} anchor="start" hi>ひる</Tag>
      <Tag x={cx - 66} y={cy - 22} anchor="middle" hi>ゆうがた</Tag>
      <Tag x={cx - 6} y={cy + 28} anchor="end">あさの かげ</Tag>
      <Tag x={cx + 52} y={cy - 56} anchor="middle">ひるの かげ</Tag>
      <Tag x={cx + 6} y={cy + 50} anchor="start">ゆうがたの かげ</Tag>
    </Pict>
  );
}

/** 太陽の みち(ひがし → みなみ → にし) */
function KageSora({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={196} label="南を むいて 見た 空。太陽は 東から のぼり、南の 高い ところを 通って、西へ しずむように 動いて 見える。" caption={caption}>
      <rect x={0} y={0} width={340} height={150} fill={SKY} />
      <rect x={0} y={150} width={340} height={46} fill="#cfe7bd" />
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
    </Pict>
  );
}

/** ひどけい */
function KageHidokei({ caption }: { caption?: string }) {
  const nums = [["9", 150], ["10", 125], ["11", 100], ["12", 75], ["1", 50], ["2", 25], ["3", 0]] as const;
  void nums;
  const pts: [string, number][] = [["9", 180], ["10", 210], ["11", 240], ["12", 270], ["1", 300], ["2", 330], ["3", 360]];
  const cx = 170, cy = 150;
  return (
    <Pict w={340} h={206} label="日時計。ぼうの かげが 文字ばんの 数字を さして、時こくが わかる。" caption={caption}>
      <path d={`M${cx - 120} ${cy}A120 120 0 0 1 ${cx + 120} ${cy}Z`} fill="#f1e4c6" stroke={BROWN} strokeWidth={2.5} />
      {pts.map(([n, deg]) => {
        const a = (deg * Math.PI) / 180;
        return (
          <g key={n}>
            <line x1={cx + 90 * Math.cos(a)} y1={cy + 90 * Math.sin(a)} x2={cx + 112 * Math.cos(a)} y2={cy + 112 * Math.sin(a)} stroke={BROWN} strokeWidth={2} />
            <text x={cx + 74 * Math.cos(a)} y={cy + 74 * Math.sin(a) + 5} textAnchor="middle" fontSize={16} fontWeight={900} fill={INK}>{n}</text>
          </g>
        );
      })}
      {/* かげ(1を さす) */}
      <path d={`M${cx} ${cy}L${cx + 52 * Math.cos((300 * Math.PI) / 180) * 1.6} ${cy + 52 * Math.sin((300 * Math.PI) / 180) * 1.6}`} stroke={INK} strokeWidth={8} strokeLinecap="round" opacity={0.45} />
      <path d={`M${cx - 14} ${cy + 10}L${cx} ${cy - 40}L${cx + 14} ${cy + 10}Z`} fill="#c98a3f" stroke={INK} strokeWidth={2} />
      <rect x={cx - 130} y={cy + 6} width={260} height={16} rx={4} fill="#c9a96a" stroke={BROWN} strokeWidth={2} />
      <Tag x={30} y={60} to={[cx - 6, cy - 26]} anchor="start">ぼう</Tag>
      <Tag x={328} y={44} to={[cx + 78, cy - 78]} anchor="end" hi>ぼうの かげ</Tag>
      <Tag x={328} y={64} anchor="end">が さす かず</Tag>
      <Tag x={30} y={196} anchor="start">この ときは 1じ</Tag>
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
      <Tag x={120} y={190} anchor="middle">かべ</Tag>
      <Tag x={50} y={78} anchor="start">ひかりの</Tag>
      <Tag x={50} y={96} anchor="start">みち</Tag>
      <Tag x={168} y={210} anchor="middle" hi>かがみの むきを かえると まるが うごく</Tag>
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
    <Pict w={340} h={186} label="鏡の 数を 1まい、2まい、3まいと ふやして 光を 同じ ところに かさねると、その ところは もっと 明るく、あたたかく なる。" caption={caption}>
      {panel(14, 1)}
      {panel(122, 2)}
      {panel(230, 3)}
      <Tag x={62} y={156} anchor="middle">1まい分</Tag>
      <Tag x={170} y={156} anchor="middle">2まい分</Tag>
      <Tag x={278} y={156} anchor="middle" hi>3まい分</Tag>
      <Tag x={170} y={180} anchor="middle">かさなる ほど あかるい</Tag>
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
      <ellipse cx={170} cy={186} rx={13} ry={18} fill="#ffcf9a" stroke={INK} strokeWidth={2} />
      <path d="M170 168V150M160 172L152 156M180 172L188 156" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
      <g stroke={RED} strokeWidth={3} strokeLinecap="round"><path d="M296 204L322 230M322 204L296 230" /></g>
      <g stroke={RED} strokeWidth={2.6} fill="none" strokeLinecap="round"><path d="M30 172Q22 186 30 200" /><path d="M20 166Q8 186 20 206" /></g>
      <Tag x={170} y={232} anchor="middle" hi>つまむと とまる</Tag>
      <Tag x={286} y={252} anchor="middle">きこえない</Tag>
    </Pict>
  );
}

/** たいこ: 小さい 音は 小さく、大きい 音は 大きく ふるえる */
function OtoTaiko({ caption }: { caption?: string }) {
  const drum = (ox: number, amp: number) => (
    <g>
      <rect x={ox + 14} y={110} width={112} height={50} rx={4} fill="#c94f3f" stroke={INK} strokeWidth={2} />
      <path d={`M${ox + 14} 110Q${ox + 70} ${110 - amp * 1.7} ${ox + 126} 110`} fill="none" stroke={INK} strokeWidth={3} />
      <path d={`M${ox + 14} 110Q${ox + 70} ${110 + amp * 1.7} ${ox + 126} 110`} fill="none" stroke={BLUE} strokeWidth={3} strokeDasharray="4 4" />
      <Arrow from={[ox + 98, 96 - amp]} to={[ox + 98, 96 - amp - 14]} color={RED} width={3} />
      <Arrow from={[ox + 98, 96 - amp]} to={[ox + 98, 96 + amp + 8]} color={RED} width={3} />
    </g>
  );
  return (
    <Pict w={340} h={206} label="たいこの 皮は、音が 小さい ときは 小さく、大きい ときは 大きく ふるえる。" caption={caption} >
      <line x1={170} y1={14} x2={170} y2={176} stroke={SOFT} strokeWidth={1.2} strokeDasharray="4 5" />
      {drum(14, 8)}
      {drum(184, 24)}
      <Tag x={84} y={30} anchor="middle">ちいさい おと</Tag>
      <Tag x={254} y={30} anchor="middle" hi>おおきい おと</Tag>
      <Tag x={84} y={196} anchor="middle">ちいさく ふるえる</Tag>
      <Tag x={254} y={196} anchor="middle">おおきく ふるえる</Tag>
    </Pict>
  );
}

/** ふるえが 空気を つたわって 耳に とどく */
function OtoMimi({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={186} label="たいこの ふるえが 空気を ゆらして つたわり、耳に とどく。" caption={caption}>
      <rect x={14} y={70} width={52} height={66} rx={4} fill="#c94f3f" stroke={INK} strokeWidth={2} />
      <path d="M14 70Q40 56 66 70" fill="none" stroke={INK} strokeWidth={3} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${86 + i * 34} ${58 - i * 2}Q${100 + i * 34} 103 ${86 + i * 34} ${148 + i * 2}`} fill="none" stroke={BLUE} strokeWidth={2.6} strokeLinecap="round" />)}
      {/* あたまと みみ */}
      <ellipse cx={290} cy={100} rx={36} ry={46} fill="#ffe0bd" stroke={INK} strokeWidth={2.4} />
      <path d="M262 92Q250 98 262 114Q254 106 264 100" fill="none" stroke={INK} strokeWidth={2.4} />
      <ellipse cx={262} cy={102} rx={9} ry={15} fill="#ffcf9a" stroke={INK} strokeWidth={2.4} />
      <Arrow from={[236, 102]} to={[256, 102]} color={RED} width={3} />
      <Tag x={40} y={166} anchor="middle">たいこ</Tag>
      <Tag x={150} y={30} anchor="middle">くうきが ゆれて</Tag>
      <Tag x={150} y={50} anchor="middle">つたわる</Tag>
      <Tag x={266} y={166} anchor="middle" hi>みみに とどく</Tag>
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

/** どれなら つく?(3つの つなぎ方) */
function DenkiTsunagi({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={170} label="かん電池と 豆電球と どう線の 3つの つなぎ方。あは どう線が とちゅうで 切れて いる。いは 電池の プラスきょくと マイナスきょくに つながって いる。うは 2本とも 電池の プラスきょくに つながって いる。" caption={caption}>
      <Kairo x={4} y={8} mode="kire" />
      <Kairo x={118} y={8} mode="wa" />
      <Kairo x={232} y={8} mode="doukyoku" />
      <line x1={113} y1={14} x2={113} y2={150} stroke={SOFT} strokeWidth={1.2} strokeDasharray="4 5" />
      <line x1={227} y1={14} x2={227} y2={150} stroke={SOFT} strokeWidth={1.2} strokeDasharray="4 5" />
      <Tag x={56} y={162} anchor="middle">(あ)</Tag>
      <Tag x={170} y={162} anchor="middle">(い)</Tag>
      <Tag x={284} y={162} anchor="middle">(う)</Tag>
    </Pict>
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
    <Pict w={340} h={250} label="豆電球、かん電池、どう線。かん電池には プラスきょくと マイナスきょくが ある。" caption={caption}>
      <Kairo x={96} y={14} s={1.5} mode="wa" />
      <Tag x={330} y={34} to={[210, 70]} anchor="end">まめでんきゅう</Tag>
      <Tag x={330} y={140} to={[258, 150]} anchor="end" hi>どうせん</Tag>
      <Tag x={20} y={232} to={[148, 202]} anchor="start">マイナスきょく</Tag>
      <Tag size={17} x={190} y={240} to={[190, 206]} anchor="middle">かんでんち</Tag>
      <Tag x={330} y={232} to={[238, 202]} anchor="end">プラスきょく</Tag>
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

export const E3 = {
  "shizen-tanpopo": ShizenTanpopo,
  "shizen-card": ShizenCard,
  "shizen-mushimegane": ShizenMushimegane,
  "shokubutsu-karada": ShokubutsuKarada,
  "shokubutsu-sodachi": ShokubutsuSodachi,
  "konchu-karada": KonchuKarada,
  "konchu-sodachi": KonchuSodachi,
  "konchu-batta": KonchuBatta,
  "konchu-ashi": KonchuAshi,
  "konchu-kumo": KonchuKumo,
  "konchu-yaku": KonchuYaku,
  "kage-dekiru": KageDekiru,
  "kage-ugoki": KageUgoki,
  "kage-sora": KageSora,
  "kage-hidokei": KageHidokei,
  "kage-ondo": KageOndo,
  "gomu-kuruma": GomuKuruma,
  "kaze-ho": KazeHo,
  "hikari-michi": HikariMichi,
  "hikari-atatakai": HikariAtatakai,
  "hikari-kasaneru": HikariKasaneru,
  "hikari-mushimegane": HikariMushimegane,
  "oto-itodenwa": OtoItodenwa,
  "oto-taiko": OtoTaiko,
  "oto-mimi": OtoMimi,
  "denki-buhin": DenkiBuhin,
  "denki-tsunagi": DenkiTsunagi,
  "denki-wa": DenkiWa,
  "denki-tameshi": DenkiTameshi,
  "jishaku-kyoku": JishakuKyoku,
  "jishaku-hikiau": JishakuHikiau,
  "jishaku-chikyu": JishakuChikyu,
  "omosa-nendo": OmosaNendo,
  "omosa-block": OmosaBlock,
};
