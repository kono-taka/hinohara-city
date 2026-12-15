import { Pict, Tag, Arrow, INK, RED, BLUE, SKY } from "./kit";
import { NIHON, NIHON_PT, CHIHOU, CHIHOU_PT, CHIBA, CHIBA_PT, SEKAI, SEKAI_PT, nihonXY } from "@/lib/manabi/chizu-data";

/*
 * 社会の地図。形は Natural Earth から scripts/chizu-tsukuru.mjs で作った本物の形。
 * 地名は ひらがな(絵の中は ふりがなが出ない)。
 */

const SEA = "#e6f3ff";
const LAND = "#f4efe2";
const C8: Record<string, string> = { hokkaido: "#8fc8f0", tohoku: "#9fd8a8", kanto: "#ffb3a0", chubu: "#ffd98a", kinki: "#c9b3f0", chugoku: "#f6b3d6", shikoku: "#a8e0d8", kyushu: "#e8c49a" };
/** 地方の名前と、名前を書く海の上の場所 [x, y, そろえ方] */
const NAME8: Record<string, [string, number, number, "start" | "middle" | "end"]> = {
  hokkaido: ["ほっかいどう", 196, 44, "end"], tohoku: ["とうほく", 334, 150, "end"], kanto: ["かんとう", 334, 292, "end"], chubu: ["ちゅうぶ", 150, 196, "end"],
  kinki: ["きんき", 172, 330, "middle"], chugoku: ["ちゅうごく", 66, 226, "middle"], shikoku: ["しこく", 132, 354, "middle"], kyushu: ["きゅうしゅう", 4, 366, "start"],
};

function Prefs({ fill, stroke = "#fff" }: { fill: (c: number) => string; stroke?: string }) {
  return (
    <g stroke={stroke} strokeWidth={0.6} strokeLinejoin="round">
      {Object.entries(NIHON.pref).map(([c, d]) => <path key={c} d={d} fill={fill(Number(c))} />)}
    </g>
  );
}
function Okinawa({ fill }: { fill: string }) {
  return (
    <g>
      <rect x={4} y={4} width={62} height={62} fill="none" stroke={INK} strokeWidth={1} strokeDasharray="3 3" />
      <g transform="translate(10 10)"><path d={NIHON.okinawa} fill={fill} stroke="#fff" strokeWidth={0.6} /></g>
      <text x={35} y={84} textAnchor="middle" fontSize={16} fontWeight={900} fill={INK}>おきなわ</text>
    </g>
  );
}
const chihouOf = (c: number) => Object.keys(CHIHOU).find((k) => CHIHOU[k].includes(c)) ?? "kanto";
const H = NIHON.h + 20;

function Mark({ at, children, dx = 8, dy = 4, anchor = "start" as "start" | "end" | "middle", color = RED, size = 16 }: { at: number[]; children: string; dx?: number; dy?: number; anchor?: "start" | "end" | "middle"; color?: string; size?: number }) {
  return (
    <g>
      <circle cx={at[0]} cy={at[1]} r={5} fill={color} stroke="#fff" strokeWidth={2} />
      <text x={at[0] + dx} y={at[1] + dy} textAnchor={anchor} fontSize={size} fontWeight={900} fill={color} stroke="#fff" strokeWidth={4} paintOrder="stroke">{children}</text>
    </g>
  );
}

/** 日本の8つの地方(色分け)と千葉県 */
function NihonChihou({ caption }: { caption?: string }) {
  return (
    <Pict w={NIHON.w} h={H} label="日本地図。北海道・東北・関東・中部・近畿・中国・四国・九州の 8つの 地方に 色を ぬって ある。千葉県は 関東地方。" caption={caption}>
      <rect width={NIHON.w} height={H} fill={SEA} rx={8} />
      <Prefs fill={(c) => C8[chihouOf(c)]} />
      <Okinawa fill={C8.kyushu} />
      {Object.entries(NAME8).map(([k, [n, x, y, a]]) => (
        <Tag key={k} x={x} y={y} to={CHIHOU_PT[k] as [number, number]} anchor={a} size={16}>{n}</Tag>
      ))}
      <Tag x={334} y={340} to={NIHON_PT.hinohara as [number, number]} anchor="end" hi size={16}>ちばけん</Tag>
    </Pict>
  );
}

/** 日本の中の千葉県 */
function NihonChiba({ caption }: { caption?: string }) {
  return (
    <Pict w={NIHON.w} h={H} label="日本地図。千葉県に 色を ぬって ある。千葉県は 東京の となりで、太平洋に つき出て いる。" caption={caption}>
      <rect width={NIHON.w} height={H} fill={SEA} rx={8} />
      <Prefs fill={(c) => (c === 12 ? RED : c === 13 ? "#ffd0c4" : LAND)} stroke="#bbb" />
      <Okinawa fill={LAND} />
      <Tag x={334} y={320} to={[NIHON_PT.chiba[0] + 4, NIHON_PT.chiba[1] + 10]} anchor="end" hi size={16}>ちばけん</Tag>
      <Tag x={200} y={214} to={NIHON_PT.tokyo as [number, number]} anchor="end" size={16}>とうきょう</Tag>
      <text x={334} y={366} textAnchor="end" fontSize={16} fontWeight={900} fill="#3a6bff">たいへいよう</text>
      <text x={100} y={160} fontSize={16} fontWeight={900} fill="#3a6bff">にほんかい</text>
    </Pict>
  );
}

/** 太平洋ベルト(工業のさかんな所) */
function NihonBelt({ caption }: { caption?: string }) {
  const P = NIHON_PT;
  const line = [P.tokyo, P.nagoya, P.osaka, P.hiroshima, P.kitakyushu, P.fukuoka].map((p) => p.join(" ")).join("L");
  return (
    <Pict w={NIHON.w} h={H} label="日本地図。関東から 九州の 北まで、海ぞいに 工業の さかんな 所が 帯のように つながって いる(太平洋ベルト)。" caption={caption}>
      <rect width={NIHON.w} height={H} fill={SEA} rx={8} />
      <Prefs fill={() => LAND} stroke="#bbb" />
      <Okinawa fill={LAND} />
      <path d={`M${line}`} fill="none" stroke="#ff8a3d" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" opacity={0.55} />
      <Mark at={P.tokyo} dx={8} dy={-6}>とうきょう</Mark>
      <Mark at={P.nagoya} dx={0} dy={-12} anchor="middle">なごや</Mark>
      <Mark at={P.osaka} dx={0} dy={26} anchor="middle">おおさか</Mark>
      <Mark at={P.kitakyushu} dx={-36} dy={-14}>きたきゅうしゅう</Mark>
      <text x={334} y={366} textAnchor="end" fontSize={16} fontWeight={900} fill="#c25a12" stroke="#fff" strokeWidth={4} paintOrder="stroke">たいへいようベルト</text>
    </Pict>
  );
}

/** 長崎と広島(原子爆弾)・出島 などの場所 */
function NihonNagasaki({ caption }: { caption?: string }) {
  return (
    <Pict w={NIHON.w} h={H} label="日本地図。長崎と 広島の 場所に 印。" caption={caption}>
      <rect width={NIHON.w} height={H} fill={SEA} rx={8} />
      <Prefs fill={() => LAND} stroke="#bbb" />
      <Okinawa fill={LAND} />
      <Mark at={NIHON_PT.hiroshima} dx={0} dy={-12} anchor="middle">ひろしま</Mark>
      <Mark at={NIHON_PT.nagasaki} dx={-14} dy={26}>ながさき</Mark>
      <Mark at={NIHON_PT.tokyo} color={INK}>とうきょう</Mark>
    </Pict>
  );
}

/** 千葉県(主な市と日野原市、東京湾と太平洋) */
function ChibaKen({ caption }: { caption?: string }) {
  const P = CHIBA_PT;
  return (
    <Pict w={CHIBA.w} h={CHIBA.h} label="千葉県の 地図。西は 東京湾、東と 南は 太平洋。北には 利根川。千葉市・成田市・銚子市と、県の 南の 山の 中に 日野原市が ある。" caption={caption}>
      <rect width={CHIBA.w} height={CHIBA.h} fill={SEA} rx={8} />
      {Object.entries(CHIBA.ken).map(([k, d]) => <path key={k} d={d} fill={k === "chiba" ? "#fbe7c6" : "#ece9e2"} stroke={k === "chiba" ? INK : "#bbb"} strokeWidth={k === "chiba" ? 1.4 : 0.8} />)}
      <text x={P.tokyowan[0]} y={P.tokyowan[1]} textAnchor="middle" fontSize={15} fontWeight={900} fill="#3a6bff">とうきょうわん</text>
      <text x={P.taiheiyou[0]} y={P.taiheiyou[1] + 30} textAnchor="middle" fontSize={15} fontWeight={900} fill="#3a6bff">たいへいよう</text>
      <text x={40} y={34} fontSize={14} fontWeight={700} fill="#888">とうきょう</text>
      <text x={220} y={24} fontSize={14} fontWeight={700} fill="#888">いばらき</text>
      <Mark at={P.chibashi} color={INK}>ちばし</Mark>
      <Mark at={P.narita} color={INK}>なりた</Mark>
      <Mark at={P.choshi} color={INK} dx={-8} dy={22} anchor="end">ちょうし</Mark>
      <Mark at={P.hinohara} dx={10} dy={6}>ひのはらし</Mark>
      <Kita x={306} y={196} />
    </Pict>
  );
}

/** 方位の しるし(北が上) */
function Kita({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x} ${y - 16}L${x + 8} ${y + 8}L${x} ${y + 3}L${x - 8} ${y + 8}Z`} fill={INK} />
      <text x={x} y={y + 26} textAnchor="middle" fontSize={16} fontWeight={900} fill={INK}>きた</text>
    </g>
  );
}

/** 千葉県の 土地の高さ(北は 平らな 土地、南は 低い 山や 丘) */
function ChibaTakasa({ caption }: { caption?: string }) {
  const P = CHIBA_PT;
  return (
    <Pict w={CHIBA.w} h={CHIBA.h} label="千葉県の 土地の 高さの 地図。北や まん中は みどり色で 平らな 土地。南は ちゃいろで 低い 山や 丘。日野原市は 南の 山の 中。" caption={caption}>
      <defs><clipPath id="cz-chiba"><path d={CHIBA.ken.chiba} /></clipPath></defs>
      <rect width={CHIBA.w} height={CHIBA.h} fill={SEA} rx={8} />
      {Object.entries(CHIBA.ken).map(([k, d]) => <path key={k} d={d} fill={k === "chiba" ? "#bfe3b0" : "#ece9e2"} stroke={k === "chiba" ? INK : "#bbb"} strokeWidth={k === "chiba" ? 1.4 : 0.8} />)}
      <g clipPath="url(#cz-chiba)">
        <rect x={0} y={222} width={CHIBA.w} height={CHIBA.h} fill="#c99a62" />
        <rect x={0} y={208} width={CHIBA.w} height={14} fill="#dcc08a" />
      </g>
      <path d={CHIBA.ken.chiba} fill="none" stroke={INK} strokeWidth={1.4} />
      <Mark at={P.hinohara} dx={10} dy={6}>ひのはらし</Mark>
      <Mark at={P.chibashi} color={INK}>ちばし</Mark>
      <Kita x={300} y={300} />
      <rect x={196} y={6} width={130} height={52} rx={6} fill="#fff" opacity={0.9} />
      <rect x={202} y={14} width={14} height={14} fill="#bfe3b0" stroke={INK} />
      <text x={222} y={27} fontSize={16} fontWeight={900} fill={INK}>たいら</text>
      <rect x={202} y={36} width={14} height={14} fill="#c99a62" stroke={INK} />
      <text x={222} y={49} fontSize={16} fontWeight={900} fill={INK}>ひくい やま</text>
    </Pict>
  );
}

const CC: Record<string, string> = { asia: "#ffd98a", europe: "#c9b3f0", africa: "#e8c49a", nAmerica: "#9fd8a8", sAmerica: "#a8e0d8", oceania: "#f6b3d6" };
const CN: Record<string, string> = { asia: "ユーラシア", europe: "", africa: "アフリカ", nAmerica: "きたアメリカ", sAmerica: "みなみアメリカ", oceania: "オーストラリア" };

/** 世界の6つの大陸・3つの大洋と日本 */
function Sekai({ caption }: { caption?: string }) {
  const P = SEKAI_PT;
  return (
    <Pict w={SEKAI.w} h={SEKAI.h} label="世界地図。日本が まん中。6つの 大陸のうち 5つ(ユーラシア・アフリカ・北アメリカ・南アメリカ・オーストラリア。南極大陸は 地図の 下に はみ出して いる)と、3つの 大洋(太平洋・大西洋・インド洋)。" caption={caption}>
      <rect width={SEKAI.w} height={SEKAI.h} fill={SEA} rx={8} />
      {Object.entries(CC).map(([k, c]) => <path key={k} d={SEKAI.land[k]} fill={k === "europe" ? CC.asia : c} />)}
      <path d={SEKAI.land.japan} fill={RED} />
      {Object.entries(CN).filter(([, n]) => n).map(([k, n]) => (
        <text key={k} x={k === "sAmerica" ? 356 : k === "oceania" ? 190 : P[k as keyof typeof P][0]} y={k === "sAmerica" ? 150 : k === "oceania" ? 182 : P[k as keyof typeof P][1]} textAnchor={k === "sAmerica" ? "end" : "middle"} fontSize={17} fontWeight={900} fill={INK} stroke="#fff" strokeWidth={3} paintOrder="stroke">{n}</text>
      ))}
      <text x={P.taiheiyou[0]} y={P.taiheiyou[1]} textAnchor="middle" fontSize={17} fontWeight={900} fill="#3a6bff">たいへいよう</text>
      <text x={4} y={184} textAnchor="start" fontSize={17} fontWeight={900} fill="#3a6bff">たいせいよう</text>
      <text x={P.indoyou[0] - 6} y={P.indoyou[1] + 4} textAnchor="middle" fontSize={17} fontWeight={900} fill="#3a6bff">インドよう</text>
      <Tag x={P.japan[0] + 20} y={P.japan[1] - 30} to={P.japan as [number, number]} anchor="start" hi size={17}>にほん</Tag>
    </Pict>
  );
}


/** 方位の十字(北が上) */
function Houi({ caption }: { caption?: string }) {
  const c = 170;
  const cy = 140;
  return (
    <Pict w={340} h={290} label="地図の 方位の 図。地図の 上が 北、右が 東、下が 南、左が 西。まん中に 学校。" caption={caption}>
      <rect x={4} y={4} width={332} height={282} rx={10} fill="#fffdf6" stroke={INK} strokeWidth={2} />
      <line x1={c} y1={46} x2={c} y2={234} stroke="#bbb" strokeWidth={2} strokeDasharray="5 5" />
      <line x1={64} y1={cy} x2={276} y2={cy} stroke="#bbb" strokeWidth={2} strokeDasharray="5 5" />
      <Arrow from={[c, cy - 26]} to={[c, 50]} color={RED} width={4} />
      <Arrow from={[c + 26, cy]} to={[270, cy]} color={BLUE} />
      <Arrow from={[c, cy + 26]} to={[c, 230]} color={BLUE} />
      <Arrow from={[c - 26, cy]} to={[70, cy]} color={BLUE} />
      <rect x={c - 22} y={cy - 22} width={44} height={44} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      <text x={c} y={cy + 8} textAnchor="middle" fontSize={24} fontWeight={900} fill={INK}>文</text>
      <text x={c} y={32} textAnchor="middle" fontSize={20} fontWeight={900} fill={RED} stroke="#fff" strokeWidth={4} paintOrder="stroke">きた</text>
      <text x={c} y={262} textAnchor="middle" fontSize={20} fontWeight={900} fill={INK}>みなみ</text>
      <text x={332} y={cy - 12} textAnchor="end" fontSize={20} fontWeight={900} fill={INK}>ひがし</text>
      <text x={8} y={cy - 12} textAnchor="start" fontSize={20} fontWeight={900} fill={INK}>にし</text>
      <text x={c + 10} y={66} fontSize={16} fontWeight={900} fill={RED}>ちずの うえ</text>
      <text x={c + 36} y={cy + 28} fontSize={16} fontWeight={900} fill={INK}>がっこう</text>
    </Pict>
  );
}

/** 日本のまわりのプレート(地図)。地図は 0.8倍に ちぢめて、右に 字の場所を あける */
const PS = 0.8;
const PH = 372;
function px(lon: number, lat: number): [number, number] { const [x, y] = nihonXY(lon, lat); return [x * PS, y * PS + 4]; }
function pline(pts: number[][]) { return "M" + pts.map(([lo, la]) => px(lo, la).map((v) => v.toFixed(1)).join(" ")).join("L"); }
function PlateText({ x, y, anchor = "middle", children, color = INK }: { x: number; y: number; anchor?: "start" | "middle" | "end"; children: string; color?: string }) {
  return <text x={x} y={y} textAnchor={anchor} fontSize={17} fontWeight={900} fill={color} stroke="#fff" strokeWidth={4} paintOrder="stroke">{children}</text>;
}
function Plate({ caption }: { caption?: string }) {
  const kuril = pline([[146.2, 43.3], [145.4, 42.0], [144.6, 41.0], [144.3, 39.5], [143.9, 38.0], [143.4, 36.5], [142.6, 35.2], [141.8, 34.3]]);
  const izu = pline([[141.8, 34.3], [141.9, 32.5], [142.0, 31.0]]);
  const sagami = pline([[141.8, 34.3], [140.8, 34.2], [139.9, 34.5], [139.3, 35.0]]);
  const nankai = pline([[139.3, 35.0], [138.6, 34.6], [137.6, 33.8], [136.0, 33.0], [134.2, 32.4], [132.6, 31.7], [131.5, 31.0]]);
  const sakai = pline([[140.2, 45.4], [139.7, 43.0], [139.2, 40.5], [138.6, 38.0], [138.2, 36.6], [138.3, 35.4]]);
  const toh = px(141.3, 39.6);
  const W = 340;
  return (
    <Pict w={W} h={PH} label="日本のまわりの 地図。日本の 下には 4まいの プレートが ある。東の 太平洋プレート、南の フィリピン海プレート、東日本の 下の 北アメリカプレート、西日本の 下の ユーラシアプレート。太平洋プレートは 日本海溝から、フィリピン海プレートは 南海トラフと 相模トラフから、日本の 下へ しずみこむ。" caption={caption}>
      <rect width={W} height={PH} fill={SEA} rx={8} />
      <g transform={`translate(0 4) scale(${PS})`}>
        <Prefs fill={() => LAND} stroke="#bbb" />
      </g>
      <path d={kuril} fill="none" stroke="#2a4bd0" strokeWidth={4} />
      <path d={izu} fill="none" stroke="#2a4bd0" strokeWidth={4} />
      <path d={sagami} fill="none" stroke={RED} strokeWidth={4} />
      <path d={nankai} fill="none" stroke={RED} strokeWidth={4} />
      <path d={sakai} fill="none" stroke="#8a6d00" strokeWidth={3.5} strokeDasharray="7 5" />
      <PlateText x={336} y={226} anchor="end" color="#2a4bd0">たいへいよう</PlateText>
      <PlateText x={336} y={246} anchor="end" color="#2a4bd0">プレート</PlateText>
      <Tag x={150} y={34} to={toh} anchor="end" size={17}>きたアメリカ</Tag>
      <PlateText x={150} y={54} anchor="end">プレート</PlateText>
      <PlateText x={4} y={150} anchor="start">ユーラシア</PlateText>
      <PlateText x={4} y={170} anchor="start">プレート</PlateText>
      <PlateText x={252} y={272} anchor="end" color="#b6283a">フィリピンかい</PlateText>
      <PlateText x={252} y={292} anchor="end" color="#b6283a">プレート</PlateText>
      <text x={4} y={326} fontSize={17} fontWeight={900} fill="#2a4bd0">あお・<tspan fill="#e0414f">あか</tspan>の せん: うみの そこの</text>
      <text x={4} y={346} fontSize={17} fontWeight={900} fill="#2a4bd0">みぞ(プレートが しずみこむ)</text>
      <text x={4} y={366} fontSize={17} fontWeight={900} fill="#8a6d00">ちゃいろの てんせん: プレートの さかい</text>
    </Pict>
  );
}

/** 海のプレートが陸の下へしずみこむ断面 */
function PlateDanmen({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={280} label="断面図。左の 海の プレートが、右の 陸の プレートの 下へ、ななめに しずみこんで いく。陸の プレートの はしが 引きずりこまれ、たえきれなく なると はね上がって 地震が 起きる。海の 水が おし上げられて 津波が 起きる。" caption={caption}>
      <rect width={340} height={280} fill={SKY} rx={8} />
      <path d="M0 104L124 104L108 134L0 134Z" fill="#bfe3ff" />
      <path d="M124 104L340 76L340 224L108 134Z" fill="#cdb58a" stroke="#8d7547" strokeWidth={1.5} />
      <path d="M0 134L108 134L340 224L340 262L336 262L96 170L0 170Z" fill="#8fb0d4" stroke="#4d6f96" strokeWidth={1.5} />
      <path d="M2 104Q16 96 30 104T58 104T86 104T114 104" fill="none" stroke="#3a6bff" strokeWidth={2.5} />
      <text x={6} y={158} fontSize={17} fontWeight={900} fill={INK}>うみの プレート</text>
      <text x={150} y={130} fontSize={17} fontWeight={900} fill={INK}>りくの プレート</text>
      <Arrow from={[20, 200]} to={[100, 200]} color={BLUE} width={4} />
      <Arrow from={[124, 200]} to={[204, 238]} color={BLUE} width={4} />
      <text x={20} y={228} fontSize={16} fontWeight={900} fill={BLUE}>ゆっくり おす</text>
      <text x={150} y={266} fontSize={16} fontWeight={900} fill={BLUE} stroke={SKY} strokeWidth={3} paintOrder="stroke">しずみこむ</text>
      <path d="M108 134l5 -14l5 14l-14 -9h18z" fill={RED} />
      <Tag x={150} y={44} to={[112, 126]} anchor="end" hi size={17}>じしんが おきる</Tag>
      <Tag x={10} y={80} to={[44, 99]} anchor="start" size={17}>つなみ</Tag>
    </Pict>
  );
}

/** 三権分立の三角(おたがいを見はる矢じるし6本) */
const K_RED = "#d6455a";
const K_BLUE = "#3a6bff";
const K_GREEN = "#2f9e5b";
function SankenBox({ x, y, w, a, b, color }: { x: number; y: number; w: number; a: string; b: string; color: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={62} rx={10} fill="#fff" stroke={color} strokeWidth={3} />
      <text x={x + w / 2} y={y + 26} textAnchor="middle" fontSize={20} fontWeight={900} fill={INK}>{a}</text>
      <text x={x + w / 2} y={y + 50} textAnchor="middle" fontSize={16} fontWeight={700} fill={INK}>{b}</text>
    </g>
  );
}
function Sanken({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={340} label="三権分立の 図。上に 国会、左下に 内閣、右下に 裁判所。この 3つの あいだに、おたがいを 見はる 矢じるしが 2本ずつ、ぜんぶで 6本 ある。まん中の 国民は、選挙で 国会議員を えらび、世論で 内閣に 声を とどけ、国民審査で 最高裁判所の 裁判官を みる。" caption={caption}>
      <rect width={340} height={340} fill="#fffdf6" rx={8} />
      <Arrow from={[112, 76]} to={[56, 256]} color={K_RED} width={4} />
      <Arrow from={[82, 256]} to={[138, 76]} color={K_BLUE} width={4} />
      <Arrow from={[228, 76]} to={[284, 256]} color={K_RED} width={4} />
      <Arrow from={[258, 256]} to={[202, 76]} color={K_GREEN} width={4} />
      <Arrow from={[142, 282]} to={[198, 282]} color={K_BLUE} width={4} />
      <Arrow from={[198, 306]} to={[142, 306]} color={K_GREEN} width={4} />
      <circle cx={170} cy={172} r={44} fill="#fff4d6" stroke="#e0a526" strokeWidth={3} />
      <text x={170} y={179} textAnchor="middle" fontSize={20} fontWeight={900} fill={INK}>こくみん</text>
      <Arrow from={[170, 128]} to={[170, 74]} color="#e0a526" width={4} />
      <text x={178} y={106} fontSize={16} fontWeight={900} fill="#a87400" stroke="#fffdf6" strokeWidth={4} paintOrder="stroke">せんきょ</text>
      <Arrow from={[140, 204]} to={[112, 256]} color="#e0a526" width={4} />
      <text x={96} y={222} textAnchor="end" fontSize={16} fontWeight={900} fill="#a87400" stroke="#fffdf6" strokeWidth={4} paintOrder="stroke">よろん</text>
      <Arrow from={[200, 204]} to={[228, 256]} color="#e0a526" width={4} />
      <text x={226} y={214} fontSize={16} fontWeight={900} fill="#a87400" stroke="#fffdf6" strokeWidth={4} paintOrder="stroke">しんさ</text>
      <SankenBox x={85} y={8} w={170} a="こっかい" b="きまりを つくる" color={K_RED} />
      <SankenBox x={0} y={262} w={140} a="ないかく" b="きまりを おこなう" color={K_BLUE} />
      <SankenBox x={200} y={262} w={140} a="さいばんしょ" b="あらそいを きめる" color={K_GREEN} />
    </Pict>
  );
}


/** 大和朝廷の広がり(九州から東北地方の南まで) */
function NihonYamato({ caption }: { caption?: string }) {
  const IN = new Set([4, 7, ...Array.from({ length: 40 }, (_, i) => i + 8)].filter((c) => c !== 5 && c !== 6));
  return (
    <Pict w={NIHON.w} h={H} label="日本地図。九州から 東北地方の 南までが 色が ついて いる。これが 大和朝廷の 力が およんだ 広さ。奈良県の あたりが 中心。北海道と 東北地方の 北は 入って いない。" caption={caption}>
      <rect width={NIHON.w} height={H} fill={SEA} rx={8} />
      <Prefs fill={(c) => (c === 29 ? RED : IN.has(c) ? "#ffd98a" : LAND)} stroke="#bbb" />
      <Okinawa fill={LAND} />
      <Tag x={334} y={110} to={[nihonXY(140.9, 38.2)[0], nihonXY(140.9, 38.2)[1]]} anchor="end" size={16}>ここまで</Tag>
      <Tag x={150} y={340} to={NIHON_PT.nara as [number, number]} anchor="end" hi size={16}>やまと(ならけん)</Tag>
      <text x={334} y={346} textAnchor="end" fontSize={16} fontWeight={900} fill="#a87400" stroke="#fff" strokeWidth={4} paintOrder="stroke">いろの ところが</text>
      <text x={334} y={366} textAnchor="end" fontSize={16} fontWeight={900} fill="#a87400" stroke="#fff" strokeWidth={4} paintOrder="stroke">ちょうていの ひろがり</text>
    </Pict>
  );
}

/** 米づくりのさかんな県(新潟・秋田・北海道) */
function NihonKome({ caption }: { caption?: string }) {
  const K = new Set([1, 5, 15]);
  return (
    <Pict w={NIHON.w} h={H} label="日本地図。米づくりが さかんな 北海道・秋田県・新潟県に 色が ついて いる。どこも 日本の 北がわの 地方。" caption={caption}>
      <rect width={NIHON.w} height={H} fill={SEA} rx={8} />
      <Prefs fill={(c) => (K.has(c) ? "#f5b82e" : LAND)} stroke="#bbb" />
      <Okinawa fill={LAND} />
      <Tag x={190} y={30} to={nihonXY(142.9, 43.2) as [number, number]} anchor="end" hi size={16}>ほっかいどう</Tag>
      <Tag x={150} y={110} to={nihonXY(140.3, 39.7) as [number, number]} anchor="end" hi size={16}>あきたけん</Tag>
      <Tag x={110} y={196} to={nihonXY(138.9, 37.5) as [number, number]} anchor="end" hi size={16}>にいがたけん</Tag>
      <Tag x={334} y={320} to={NIHON_PT.chiba as [number, number]} anchor="end" size={16}>ちばけん</Tag>
    </Pict>
  );
}

/** 出島のある長崎(鎖国のころ、外国と行き来した港) */
function NihonDejima({ caption }: { caption?: string }) {
  return (
    <Pict w={NIHON.w} h={H} label="日本地図。九州の 西の はしの 長崎に 印。江戸(今の 東京)は 東の ほうに ある。長崎の 出島で、オランダと 中国と 貿易を した。" caption={caption}>
      <rect width={NIHON.w} height={H} fill={SEA} rx={8} />
      <Prefs fill={() => LAND} stroke="#bbb" />
      <Okinawa fill={LAND} />
      <Mark at={NIHON_PT.nagasaki} dx={-12} dy={26}>ながさき(でじま)</Mark>
      <Mark at={NIHON_PT.tokyo} color={INK} dx={-8} dy={-10} anchor="end">えど(いまの とうきょう)</Mark>
      <text x={4} y={H - 8} fontSize={16} fontWeight={900} fill={BLUE} stroke="#fff" strokeWidth={4} paintOrder="stroke">オランダ・ちゅうごくの ふね</text>
    </Pict>
  );
}

/** 日本とつながりの深い国(世界地図) */
function SekaiKuni({ caption }: { caption?: string }) {
  const P = SEKAI_PT;
  const line = (to: number[], c = "#3a6bff") => <path d={`M${P.japan[0]} ${P.japan[1]}L${to[0]} ${to[1]}`} stroke={c} strokeWidth={2} strokeDasharray="5 4" fill="none" />;
  return (
    <Pict w={SEKAI.w} h={SEKAI.h} label="世界地図。まん中の 日本から、中国・アメリカ・サウジアラビア・ブラジルへ 線が のびて いる。中国は 日本の 西の となり、アメリカは 太平洋の むこう、サウジアラビアは 日本の 西の ずっと 遠く、ブラジルは 地球の 反対がわ。" caption={caption}>
      <rect width={SEKAI.w} height={SEKAI.h} fill={SEA} rx={8} />
      {Object.entries(SEKAI.land).filter(([k]) => k !== "japan").map(([k, d]) => <path key={k} d={d} fill={LAND} stroke="#cfc8b4" strokeWidth={0.6} />)}
      <path d={SEKAI.land.japan} fill={RED} />
      {line(P.usa)}
      {line(P.china)}
      {line(P.saudi)}
      <Mark at={P.usa} color={INK} dx={4} dy={22} anchor="middle" size={17}>アメリカ</Mark>
      <Mark at={P.china} color={INK} dx={-4} dy={22} anchor="middle" size={17}>ちゅうごく</Mark>
      <Mark at={P.saudi} color={INK} dx={6} dy={24} anchor="middle" size={17}>サウジアラビア</Mark>
      <Mark at={P.brazil} color={INK} dx={-8} dy={22} anchor="end" size={17}>ブラジル</Mark>
      <Tag x={P.japan[0] + 22} y={22} to={P.japan as [number, number]} anchor="start" hi size={17}>にほん</Tag>
    </Pict>
  );
}

export const CHIZU = {
  "chizu-nihon-chihou": NihonChihou,
  "chizu-nihon-chiba": NihonChiba,
  "chizu-nihon-belt": NihonBelt,
  "chizu-nihon-nagasaki": NihonNagasaki,
  "chizu-chiba": ChibaKen,
  "chizu-chiba-takasa": ChibaTakasa,
  "chizu-sekai": Sekai,
  "chizu-houi": Houi,
  "chizu-plate": Plate,
  "chizu-plate-danmen": PlateDanmen,
  "chizu-sanken": Sanken,
  "chizu-yamato": NihonYamato,
  "chizu-kome": NihonKome,
  "chizu-dejima": NihonDejima,
  "chizu-sekai-kuni": SekaiKuni,
};
