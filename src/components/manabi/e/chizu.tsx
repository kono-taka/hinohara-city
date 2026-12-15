import { Pict, Tag, INK, RED } from "./kit";
import { NIHON, NIHON_PT, CHIHOU, CHIHOU_PT, CHIBA, CHIBA_PT, SEKAI, SEKAI_PT } from "@/lib/manabi/chizu-data";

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

function Mark({ at, children, dx = 8, dy = 4, anchor = "start" as "start" | "end" | "middle", color = RED }: { at: number[]; children: string; dx?: number; dy?: number; anchor?: "start" | "end" | "middle"; color?: string }) {
  return (
    <g>
      <circle cx={at[0]} cy={at[1]} r={5} fill={color} stroke="#fff" strokeWidth={2} />
      <text x={at[0] + dx} y={at[1] + dy} textAnchor={anchor} fontSize={16} fontWeight={900} fill={color} stroke="#fff" strokeWidth={4} paintOrder="stroke">{children}</text>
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

export const CHIZU = {
  "chizu-nihon-chihou": NihonChihou,
  "chizu-nihon-chiba": NihonChiba,
  "chizu-nihon-belt": NihonBelt,
  "chizu-nihon-nagasaki": NihonNagasaki,
  "chizu-chiba": ChibaKen,
  "chizu-sekai": Sekai,
};
