import type { ReactNode } from "react";
import { Pict, Tag as KitTag, Arrow, INK, SOFT, RED, BLUE, GREEN, YELLOW, SKY, GROUND } from "./kit";

/* 5年 理科の 名前を指した絵。id は「単元-何の絵か」。書き方は e3.tsx と kit.tsx を見る */

/** 線の ない 字(名前の 札では ない ひとこと) */
function T({ x, y, children, anchor = "middle", size = 16, color = INK }: { x: number; y: number; children: ReactNode; anchor?: "start" | "middle" | "end"; size?: number; color?: string }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={900} fill={color} stroke="#fff" strokeWidth={4} paintOrder="stroke">
      {children}
    </text>
  );
}

type P = { caption?: string };

/** 名前の 札(字は 16)。指し線は 字の はしから 出す(字の上を 通らない) */
function Tag({ x, y, to, children, anchor = "start", hi, size = 16 }: Parameters<typeof KitTag>[0]) {
  const color = hi ? RED : INK;
  const w = Array.from(children).reduce((a, c) => a + (c.charCodeAt(0) < 256 ? 0.6 : 1), 0) * size;
  const x0 = anchor === "start" ? x : anchor === "middle" ? x - w / 2 : x - w;
  let sx = x;
  let sy = y - size * 0.35;
  if (to) {
    if (to[1] < y - size) {
      sx = Math.min(Math.max(to[0], x0 + 4), x0 + w - 4);
      sy = y - size - 1;
    } else if (to[1] > y + 2) {
      sx = Math.min(Math.max(to[0], x0 + 4), x0 + w - 4);
      sy = y + 4;
    } else {
      sx = to[0] >= x0 + w / 2 ? x0 + w + 3 : x0 - 3;
    }
  }
  return (
    <g>
      {to && (
        <>
          <line x1={sx} y1={sy} x2={to[0]} y2={to[1]} stroke={color} strokeWidth={1.6} />
          <circle cx={to[0]} cy={to[1]} r={3} fill={color} />
        </>
      )}
      <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={900} fill={color} stroke="#fff" strokeWidth={4} paintOrder="stroke">
        {children}
      </text>
    </g>
  );
}

/* ================= 天気の へんか ================= */

/** 見上げた 空を 10に わけて 雲の 量を 見る */
function TenkiSora10({ caption }: P) {
  const R = 62;
  const dome = (cx: number, cy: number, n: number) => (
    <g>
      <circle cx={cx} cy={cy} r={R} fill={SKY} stroke={INK} strokeWidth={2} />
      {Array.from({ length: 10 }, (_, i) => {
        const a0 = (i * 36 - 90) * (Math.PI / 180);
        const a1 = ((i + 1) * 36 - 90) * (Math.PI / 180);
        const am = (a0 + a1) / 2;
        return (
          <g key={i}>
            {i < n && <path d={`M${cx} ${cy} L${cx + R * Math.cos(a0)} ${cy + R * Math.sin(a0)} A${R} ${R} 0 0 1 ${cx + R * Math.cos(a1)} ${cy + R * Math.sin(a1)} Z`} fill="#f4f5fa" />}
            {i < n && <ellipse cx={cx + R * 0.58 * Math.cos(am)} cy={cy + R * 0.58 * Math.sin(am)} rx={11} ry={7} fill="#fff" stroke={SOFT} strokeWidth={1.2} />}
            <line x1={cx} y1={cy} x2={cx + R * Math.cos(a0)} y2={cy + R * Math.sin(a0)} stroke={INK} strokeWidth={1} opacity={0.55} />
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={INK} strokeWidth={2} />
    </g>
  );
  return (
    <Pict w={340} h={250} label="見上げた空ぜんたいを、まるい空として10に分けた絵。左は雲が3つぶんで晴れ、右は雲が9つぶんでくもり。" caption={caption}>
      <T x={170} y={20} size={16}>みあげた そらを 10に わける</T>
      {dome(86, 98, 3)}
      {dome(254, 98, 9)}
      <T x={86} y={190} size={16}>くもが 3つぶん</T>
      <T x={86} y={210} size={16} color={RED}>はれ</T>
      <T x={254} y={190} size={16}>くもが 9つぶん</T>
      <T x={254} y={210} size={16} color={RED}>くもり</T>
      <T x={170} y={238} size={16}>0〜8つぶんは はれ、9と 10は くもり</T>
    </Pict>
  );
}

const TenkiKumo3 = (p: P) => <TenkiKumo {...p} />;
const TenkiKumo2 = (p: P) => <TenkiKumo {...p} hide3 variant="b" />;

/** 日本の かたち(1まいの 雲画像の 中) */
function Nihon() {
  return (
    <g fill="#e5d7a8" stroke={INK} strokeWidth={1.5} strokeLinejoin="round">
      <path d="M8 78 L20 72 L34 66 L46 62 L56 58 L64 50 L70 44 L72 34 L68 26 L74 20 L80 26 L80 40 L84 48 L82 58 L74 62 L66 70 L54 74 L40 76 L26 82 L12 84 Z" />
      <path d="M70 6 L82 3 L92 9 L88 16 L76 16 Z" />
      <path d="M4 88 L14 86 L16 96 L8 102 L2 96 Z" />
      <path d="M22 86 L36 84 L38 90 L26 92 Z" />
    </g>
  );
}

/** 3日分の 雲画像(日本の 上を 雲が 西から 東へ)。variant b は 西の 空が はれていく 日 */
function TenkiKumo({ caption, hide3, variant = "a" }: P & { hide3?: boolean; variant?: "a" | "b" }) {
  const days = variant === "a"
    ? [
        { cx: 20, cloud: [[20, 58]], w: "はれ", d: "1にちめ" },
        { cx: 126, cloud: [[40, 56]], w: "くもり", d: "2にちめ" },
        { cx: 232, cloud: [[62, 54]], w: "あめ", d: "3にちめ" },
      ]
    : [
        { cx: 20, cloud: [[48, 58], [64, 46], [60, 66], [74, 32]], w: "くもり", d: "1にちめ" },
        { cx: 126, cloud: [[74, 28], [76, 14]], w: "はれ", d: "2にちめ" },
        { cx: 232, cloud: [], w: "", d: "3にちめ" },
      ];
  return (
    <Pict w={340} h={286} label={variant === "a" ? "3日分の雲の写真。雲のかたまりが、日本の上を西から東へ動いて、日野原市の上に来る。" : "2日分の雲の写真。1日目は日野原市の上に雲があるが、2日目は雲が東へ動いて、日野原市の西の空に雲がない。3日目は?"} caption={caption}>
      {days.map((d, di) => (
        <g key={d.d} transform={`translate(${d.cx} 30)`}>
          <rect width={96} height={110} rx={8} fill="#bfe0ff" stroke={INK} strokeWidth={2} />
          <Nihon />
          {di === 0 && <T x={6} y={22} size={16} anchor="start">にほん</T>}
          {!(hide3 && di === 2) && d.cloud.map(([cx, cy], k) => (
            <g key={k} fill="#fff" stroke={SOFT} strokeWidth={1.4} opacity={0.95}>
              <ellipse cx={cx} cy={cy} rx={16} ry={10} />
              <ellipse cx={cx - 9} cy={cy + 5} rx={10} ry={7} />
              <ellipse cx={cx + 10} cy={cy + 5} rx={11} ry={7} />
            </g>
          ))}
          {hide3 && di === 2 && <T x={48} y={64} size={40} color={SOFT}>?</T>}
          <path d="M60 58 l6 -10 l6 10 z" fill={RED} stroke={INK} strokeWidth={1.2} />
          <T x={48} y={130} size={16}>{d.d}</T>
          <T x={48} y={152} size={16} color={RED}>{hide3 && di === 2 ? "?" : d.w}</T>
        </g>
      ))}
      <Arrow from={[48, 212]} to={[292, 212]} color={BLUE} width={4} />
      <T x={34} y={238} size={17}>にし</T>
      <T x={304} y={238} size={17}>ひがし</T>
      <T x={170} y={238} size={16}>{variant === "a" ? "くもは にしから ひがしへ" : "あかい さんかくが ひのはら"}</T>
      <path d="M20 272 l6 -10 l6 10 z" fill={RED} stroke={INK} strokeWidth={1} />
      <T x={40} y={274} size={16} anchor="start" color={RED}>ひのはらの ばしょ</T>
    </Pict>
  );
}

/* ================= 植物の 発芽と 成長 ================= */

/** インゲンマメの たねを 半分に 切った ところ */
function HatsugaMame({ caption }: P) {
  return (
    <Pict w={340} h={230} label="インゲンマメの種を半分に切った絵。かわ、子葉、芽や根になるところ。" caption={caption}>
      <ellipse cx={176} cy={116} rx={122} ry={64} fill="#b9743f" stroke={INK} strokeWidth={2.5} />
      <ellipse cx={176} cy={116} rx={110} ry={52} fill="#f8edc9" stroke={INK} strokeWidth={1.5} />
      <path d="M72 100 Q60 86 66 74" fill="none" stroke={GREEN} strokeWidth={9} strokeLinecap="round" />
      <path d="M70 110 Q64 128 74 140" fill="none" stroke="#c9a46a" strokeWidth={8} strokeLinecap="round" />
      <Tag x={20} y={30} to={[62, 76]}>めに なる ところ</Tag>
      <Tag x={20} y={206} to={[72, 136]}>ねに なる ところ</Tag>
      <Tag x={214} y={36} to={[206, 90]} anchor="start">しよう</Tag>
      <T x={332} y={58} size={16} anchor="end">(でんぷんが ある)</T>
      <Tag x={238} y={206} to={[270, 160]}>たねの かわ</Tag>
    </Pict>
  );
}

type Dish = { name: string[]; water: "dry" | "damp" | "deep" | "soil"; box?: boolean; temp?: string; sprout: boolean };

function DishPanel({ x, s }: { x: number; s: Dish }) {
  const seedY = s.water === "deep" ? 150 : s.water === "soil" ? 124 : 112;
  return (
    <g>
      {s.name.map((t, i) => (
        <T key={i} x={x} y={24 + i * 20} size={16}>{t}</T>
      ))}
      {/* 入れもの */}
      <path d={`M${x - 58} 104 L${x - 52} 176 L${x + 52} 176 L${x + 58} 104`} fill="#f4f8ff" stroke={INK} strokeWidth={2} />
      <rect x={x - 52} y={s.water === "deep" ? 130 : 118} width={104} height={s.water === "deep" ? 46 : 58} fill={s.water === "dry" ? "#fff6df" : s.water === "soil" ? "#8b6a47" : "#e3eef7"} />
      {s.water === "deep" && <rect x={x - 54} y={92} width={108} height={84} fill={BLUE} opacity={0.28} />}
      {s.water === "deep" && <path d={`M${x - 54} 92 L${x + 54} 92`} stroke={BLUE} strokeWidth={2} />}
      {[-22, 20].map((dx) => (
        <g key={dx}>
          <ellipse cx={x + dx} cy={seedY} rx={13} ry={8} fill="#b9743f" stroke={INK} strokeWidth={1.5} />
          {s.sprout && (
            <>
              <path d={`M${x + dx} ${seedY - 6} Q${x + dx + 6} ${seedY - 22} ${x + dx + 2} ${seedY - 36}`} fill="none" stroke={GREEN} strokeWidth={4} strokeLinecap="round" />
              <path d={`M${x + dx - 6} ${seedY + 5} Q${x + dx - 10} ${seedY + 14} ${x + dx - 4} ${seedY + 22}`} fill="none" stroke="#c9a46a" strokeWidth={3} strokeLinecap="round" />
            </>
          )}
        </g>
      ))}
      {s.box && <rect x={x - 62} y={56} width={124} height={124} rx={6} fill="#222" opacity={0.4} />}
      {s.box && <text x={x} y={80} textAnchor="middle" fontSize={16} fontWeight={900} fill="#fff" stroke="#222" strokeWidth={4} paintOrder="stroke">はこで くらく</text>}
      {s.temp && <T x={x} y={198} size={16}>{s.temp}</T>}
      <T x={x} y={226} size={16} color={s.sprout ? GREEN : RED}>{s.sprout ? "めが でた" : "めが でない"}</T>
    </g>
  );
}

function JikkenPair({ a, b, note, caption, label }: { a: Dish; b: Dish; note: string; caption?: string; label: string }) {
  return (
    <Pict w={340} h={266} label={label} caption={caption}>
      <DishPanel x={86} s={a} />
      <DishPanel x={254} s={b} />
      <line x1={170} y1={14} x2={170} y2={236} stroke={SOFT} strokeWidth={1.5} strokeDasharray="4 4" />
      <T x={170} y={258} size={16}>{note}</T>
    </Pict>
  );
}

const hMizu = (p: P) => (
  <JikkenPair {...p} label="水がある種は芽が出て、水がない種は芽が出ない。" note="かえたのは みずだけ(ほかは おなじ)"
    a={{ name: ["みずが ある", "(しめった わた)"], water: "damp", sprout: true }}
    b={{ name: ["みずが ない", "(かわいた わた)"], water: "dry", sprout: false }} />
);
const hKuuki = (p: P) => (
  <JikkenPair {...p} label="水にしずめた種は芽が出ず、しめった綿にのせた種は芽が出る。" note="かえたのは くうきだけ(ほかは おなじ)"
    a={{ name: ["くうきが ある", "(わたに のせる)"], water: "damp", sprout: true }}
    b={{ name: ["くうきが ない", "(みずに しずめる)"], water: "deep", sprout: false }} />
);
const hOndo = (p: P) => (
  <JikkenPair {...p} label="へやに置いた種は芽が出て、冷蔵庫に入れた種は芽が出ない。どちらも箱をかぶせて暗くしてある。" note="かえたのは おんどだけ(どちらも くらい)"
    a={{ name: ["へや", "(あたたかい)"], water: "damp", box: true, temp: "20℃ ぐらい", sprout: true }}
    b={{ name: ["れいぞうこ", "(つめたい)"], water: "damp", box: true, temp: "5℃ ぐらい", sprout: false }} />
);
const hTsuchi = (p: P) => (
  <JikkenPair {...p} label="土にまいた種も、綿にのせた種も、芽が出る。" note="かえたのは つちだけ(ほかは おなじ)"
    a={{ name: ["つちに まく", "(みずは やる)"], water: "soil", sprout: true }}
    b={{ name: ["わたに のせる", "(みずは やる)"], water: "damp", sprout: true }} />
);
const hHikari = (p: P) => (
  <JikkenPair {...p} label="箱をかぶせた種もかぶせない種も、芽が出る。" note="かえたのは ひかりだけ(ほかは おなじ)"
    a={{ name: ["ひかりが ある", "(はこなし)"], water: "damp", sprout: true }}
    b={{ name: ["ひかりが ない", "(はこを かぶせる)"], water: "damp", box: true, sprout: true }} />
);

type Plant = { x: number; kind: "big" | "small" | "pale"; name: string[]; note: string };
function PlantPanel({ x, kind, name, note }: Plant) {
  const h = kind === "big" ? 104 : kind === "small" ? 46 : 118;
  const col = kind === "pale" ? "#c8d46a" : GREEN;
  const sw = kind === "big" ? 7 : kind === "small" ? 3.5 : 3;
  const leaf = kind === "big" ? 24 : kind === "small" ? 12 : 9;
  const top = 196 - h;
  return (
    <g>
      {name.map((t, i) => (
        <T key={i} x={x} y={22 + i * 20} size={16}>{t}</T>
      ))}
      <path d={`M${x - 36} 196 L${x - 30} 232 L${x + 30} 232 L${x + 36} 196 Z`} fill="#c9703f" stroke={INK} strokeWidth={2} />
      <rect x={x - 38} y={190} width={76} height={10} rx={3} fill="#7a4a2a" />
      <path d={kind === "pale" ? `M${x} 192 Q${x + 10} ${top + 40} ${x + 4} ${top}` : `M${x} 192 L${x} ${top}`} fill="none" stroke={col} strokeWidth={sw} strokeLinecap="round" />
      <ellipse cx={x - leaf * 0.9} cy={top + h * 0.35} rx={leaf} ry={leaf * 0.5} fill={col} stroke={INK} strokeWidth={1.2} transform={`rotate(-25 ${x - leaf * 0.9} ${top + h * 0.35})`} />
      <ellipse cx={x + leaf * 0.9} cy={top + h * 0.35 + 10} rx={leaf} ry={leaf * 0.5} fill={col} stroke={INK} strokeWidth={1.2} transform={`rotate(25 ${x + leaf * 0.9} ${top + h * 0.35 + 10})`} />
      <ellipse cx={x} cy={top - 4} rx={leaf * 0.7} ry={leaf * 0.9} fill={col} stroke={INK} strokeWidth={1.2} />
      <T x={x} y={254} size={16}>{note}</T>
    </g>
  );
}
function PlantPair({ a, b, label, caption, rule }: { a: Omit<Plant, "x">; b: Omit<Plant, "x">; label: string; caption?: string; rule: string }) {
  return (
    <Pict w={340} h={290} label={label} caption={caption}>
      <PlantPanel x={86} {...a} />
      <PlantPanel x={254} {...b} />
      <line x1={170} y1={12} x2={170} y2={262} stroke={SOFT} strokeWidth={1.5} strokeDasharray="4 4" />
      <T x={170} y={282} size={16}>{rule}</T>
    </Pict>
  );
}
const hNikkou = (p: P) => (
  <PlantPair {...p} label="日光に当てた苗は太く育ち、日光に当てない苗はひょろひょろにのびる。" rule="かえたのは ひかり だけ(ほかは おなじ)"
    a={{ kind: "big", name: ["にっこうに", "あてる"], note: "がっしり そだつ" }}
    b={{ kind: "pale", name: ["にっこうに", "あてない"], note: "ひょろひょろ" }} />
);
const hHiryou = (p: P) => (
  <PlantPair {...p} label="肥料をあたえた苗は大きく育ち、あたえない苗は小さいまま。" rule="かえたのは ひりょう だけ(ほかは おなじ)"
    a={{ kind: "big", name: ["ひりょうを", "あたえる"], note: "おおきく そだつ" }}
    b={{ kind: "small", name: ["ひりょうを", "あたえない"], note: "ちいさい まま" }} />
);

/** ヨウ素液: かける 前と 後 */
function HatsugaYouso({ caption }: P) {
  const BROWN = "#8b5a2b";
  const half = (x: number, after: boolean) => (
    <g>
      <ellipse cx={x} cy={152} rx={52} ry={34} fill="#b9743f" stroke={INK} strokeWidth={2} />
      <ellipse cx={x} cy={152} rx={44} ry={26} fill={after ? "#3b2a8a" : "#f8edc9"} stroke={INK} strokeWidth={1.5} />
    </g>
  );
  return (
    <Pict w={340} h={240} label="ヨウ素液は茶色の液。種を半分に切って、ヨウ素液をかける前の子葉はうすい黄色、かけたあとは青むらさき色になる。" caption={caption}>
      <T x={100} y={22} size={16}>かける まえ</T>
      <T x={262} y={22} size={16}>かけた あと</T>
      {/* ヨウ素液の びん(スポイトつき) */}
      <rect x={12} y={60} width={30} height={44} rx={5} fill={BROWN} stroke={INK} strokeWidth={2} />
      <rect x={20} y={50} width={14} height={10} fill={BROWN} stroke={INK} strokeWidth={2} />
      <rect x={21} y={34} width={12} height={16} rx={5} fill="#444" stroke={INK} strokeWidth={2} />
      <T x={54} y={64} size={16} anchor="start">ヨウそえき</T>
      <T x={54} y={86} size={16} anchor="start" color={BROWN}>ちゃいろの えき</T>
      {half(100, false)}
      {half(262, true)}
      <T x={100} y={206} size={16}>うすい きいろ</T>
      <T x={262} y={206} size={16} color="#3b2a8a">あおむらさき</T>
      <T x={262} y={228} size={16}>でんぷんが ある</T>
      <line x1={181} y1={110} x2={181} y2={232} stroke={SOFT} strokeWidth={1.5} strokeDasharray="4 4" />
    </Pict>
  );
}

/** たねの 中の ようぶんを つかう: たね → 芽 → はが ひらく */
function HatsugaShiboru({ caption }: P) {
  const ground = (x: number) => <path d={`M${x - 48} 176 L${x + 48} 176`} stroke="#7a4a2a" strokeWidth={5} strokeLinecap="round" />;
  return (
    <Pict w={340} h={240} label="種、芽が出たころ(子葉がふくらんでいる)、葉が開いたころ(子葉はしぼんでいる)の3まいの絵。" caption={caption}>
      <T x={58} y={24} size={17}>1 たね</T>
      <T x={170} y={24} size={17}>2 めが でた</T>
      <T x={282} y={24} size={17}>3 はが でた</T>
      {ground(58)}{ground(170)}{ground(282)}
      <ellipse cx={58} cy={162} rx={22} ry={13} fill="#b9743f" stroke={INK} strokeWidth={2} />
      {/* 2 */}
      <path d="M170 176 L170 108" stroke={GREEN} strokeWidth={5} strokeLinecap="round" />
      <ellipse cx={150} cy={104} rx={20} ry={13} fill="#d9d36a" stroke={INK} strokeWidth={1.8} transform="rotate(-20 150 104)" />
      <ellipse cx={190} cy={104} rx={20} ry={13} fill="#d9d36a" stroke={INK} strokeWidth={1.8} transform="rotate(20 190 104)" />
      {/* 3 */}
      <path d="M282 176 L282 70" stroke={GREEN} strokeWidth={5} strokeLinecap="round" />
      <ellipse cx={268} cy={118} rx={9} ry={5} fill="#a98d4a" stroke={INK} strokeWidth={1.4} transform="rotate(-20 268 118)" />
      <ellipse cx={296} cy={118} rx={9} ry={5} fill="#a98d4a" stroke={INK} strokeWidth={1.4} transform="rotate(20 296 118)" />
      <ellipse cx={258} cy={78} rx={24} ry={13} fill={GREEN} stroke={INK} strokeWidth={1.6} transform="rotate(-20 258 78)" />
      <ellipse cx={306} cy={78} rx={24} ry={13} fill={GREEN} stroke={INK} strokeWidth={1.6} transform="rotate(20 306 78)" />
      <Tag x={100} y={72} to={[148, 100]}>しよう</Tag>
      <T x={170} y={204} size={16}>しようは</T>
      <T x={170} y={224} size={16}>ふくらんで いる</T>
      <Tag x={206} y={150} to={[268, 118]} anchor="start">しよう</Tag>
      <T x={282} y={204} size={16}>しようは</T>
      <T x={282} y={224} size={16}>しぼんで いる</T>
    </Pict>
  );
}

/* ================= メダカの たんじょう ================= */

function Fish({ cy, male }: { cy: number; male: boolean }) {
  const body = "#e9c27a";
  return (
    <g>
      {/* 尾 */}
      <path d={`M205 ${cy} L250 ${cy - 22} L250 ${cy + 22} Z`} fill={body} stroke={INK} strokeWidth={2} />
      {/* せびれ(おすは 切れこみ) */}
      {male ? (
        <path d={`M150 ${cy - 20} L156 ${cy - 40} L166 ${cy - 30} L172 ${cy - 42} L190 ${cy - 18} Z`} fill={body} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      ) : (
        <path d={`M160 ${cy - 21} L176 ${cy - 38} L190 ${cy - 18} Z`} fill={body} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      )}
      {/* しりびれ(おすは 大きい) */}
      {male ? (
        <path d={`M112 ${cy + 18} L124 ${cy + 44} L206 ${cy + 36} L200 ${cy + 8} Z`} fill={body} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      ) : (
        <path d={`M150 ${cy + 20} L156 ${cy + 34} L198 ${cy + 28} L196 ${cy + 8} Z`} fill={body} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      )}
      {/* 体 */}
      <ellipse cx={140} cy={cy} rx={78} ry={22} fill={body} stroke={INK} strokeWidth={2} />
      {!male && (
        <>
          <ellipse cx={152} cy={cy + 9} rx={34} ry={21} fill={body} stroke={INK} strokeWidth={2} />
          {[[138, 10], [152, 15], [166, 10], [144, 22], [158, 23]].map(([x, dy], i) => (
            <circle key={i} cx={x} cy={cy + dy} r={4.5} fill="#fff6c9" stroke={INK} strokeWidth={1} />
          ))}
        </>
      )}
      <circle cx={92} cy={cy - 6} r={5} fill={INK} />
    </g>
  );
}


function MedakaOsuMesu({ caption }: P) {
  return (
    <Pict w={340} h={324} label="おすのメダカは、せびれに切れこみがあり、しりびれが大きい。めすは、せびれに切れこみがなく、はらがふくらんで卵がある。" caption={caption}>
      <T x={10} y={24} size={17} anchor="start">おす</T>
      <Fish cy={86} male />
      <circle cx={164} cy={58} r={14} fill="none" stroke={RED} strokeWidth={2.5} />
      <Tag x={150} y={26} to={[168, 46]} hi anchor="start">せびれ(きれこみ)</Tag>
      <Tag x={10} y={146} to={[150, 118]} anchor="start">しりびれ(おおきい)</Tag>
      <line x1={10} y1={160} x2={330} y2={160} stroke={SOFT} strokeWidth={1.5} strokeDasharray="4 4" />
      <T x={10} y={186} size={17} anchor="start">めす</T>
      <Fish cy={244} male={false} />
      <Tag x={130} y={190} to={[174, 210]} anchor="start">せびれ(きれこみ なし)</Tag>
      <Tag x={10} y={306} to={[122, 262]} anchor="start" hi>はら(ふくらむ)</Tag>
      <Tag x={166} y={310} to={[176, 274]} anchor="start">しりびれ(みじかい)</Tag>
    </Pict>
  );
}

function MedakaTamago({ caption }: P) {
  const pos: [number, number][] = [[86, 86], [254, 86], [86, 252], [254, 252]];
  const R = 46;
  /** たまごの 中の メダカ(きいろい ようぶんの 上に のる) */
  const embryo = (cx: number, cy: number, heart: boolean) => (
    <g>
      <circle cx={cx + 2} cy={cy + 8} r={25} fill="#f7c85a" stroke="#d9962a" strokeWidth={1.5} />
      <path d={`M${cx - 20} ${cy - 18} Q${cx + 12} ${cy - 40} ${cx + 30} ${cy - 6} Q${cx + 34} ${cy + 8} ${cx + 24} ${cy + 22}`} fill="none" stroke="#b9955a" strokeWidth={10} strokeLinecap="round" />
      <circle cx={cx - 21} cy={cy - 18} r={10} fill="#b9955a" />
      <circle cx={cx - 24} cy={cy - 21} r={5} fill="#fff" stroke={INK} strokeWidth={1} />
      <circle cx={cx - 24} cy={cy - 21} r={2.6} fill={INK} />
      {heart && (
        <g>
          <path d={`M${cx - 12} ${cy - 6} Q${cx - 2} ${cy + 12} ${cx + 8} ${cy + 24} M${cx - 12} ${cy - 6} Q${cx - 18} ${cy + 10} ${cx - 16} ${cy + 26} M${cx - 12} ${cy - 6} Q${cx + 10} ${cy - 2} ${cx + 20} ${cy + 10}`} fill="none" stroke={RED} strokeWidth={2} />
          <circle cx={cx - 12} cy={cy - 6} r={5.5} fill={RED} stroke="#fff" strokeWidth={1.2} />
        </g>
      )}
    </g>
  );
  return (
    <Pict w={340} h={350} label="メダカの卵の中の変化。うんですぐは丸い卵、約4日めは黄色い養分の上にメダカの頭と目ができる、約6日めは心臓が動いて血の通る道が見える、約11日めは卵から子メダカが出てくる。" caption={caption}>
      {pos.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={R} fill="#fdf3d2" stroke={INK} strokeWidth={i === 3 ? 1.5 : 2.5} strokeDasharray={i === 3 ? "6 5" : undefined} />)}
      {/* うんですぐ */}
      <ellipse cx={pos[0][0]} cy={pos[0][1] - 8} rx={20} ry={12} fill="#f1e6a8" stroke={SOFT} strokeWidth={1.6} />
      <circle cx={pos[0][0] - 18} cy={pos[0][1] + 20} r={5} fill="#f5c14a" /><circle cx={pos[0][0] + 12} cy={pos[0][1] + 24} r={6} fill="#f5c14a" />
      {embryo(pos[1][0], pos[1][1], false)}
      {embryo(pos[2][0], pos[2][1], true)}
      {/* 11日め: 子メダカが 出てくる */}
      <g>
        <ellipse cx={pos[3][0] + 6} cy={pos[3][1] + 4} rx={34} ry={11} fill="#e6d9b0" stroke={INK} strokeWidth={2} transform={`rotate(-12 ${pos[3][0] + 6} ${pos[3][1] + 4})`} />
        <path d={`M${pos[3][0] + 38} ${pos[3][1] - 2} L${pos[3][0] + 62} ${pos[3][1] - 14} L${pos[3][0] + 62} ${pos[3][1] + 8} Z`} fill="#e6d9b0" stroke={INK} strokeWidth={2} />
        <ellipse cx={pos[3][0] - 8} cy={pos[3][1] + 14} rx={12} ry={8} fill="#f5b04a" stroke={INK} strokeWidth={1.6} />
        <circle cx={pos[3][0] - 20} cy={pos[3][1] + 2} r={5} fill={INK} />
      </g>
      <T x={pos[0][0]} y={pos[0][1] + 74} size={16}>1 うんだ すぐ</T>
      <T x={pos[1][0]} y={pos[1][1] + 74} size={16}>2 やく 4にち</T>
      <T x={pos[2][0]} y={pos[2][1] + 74} size={16}>3 やく 6にち</T>
      <T x={pos[3][0]} y={pos[3][1] + 74} size={16}>4 やく 11にち</T>
      <Tag x={pos[1][0] - 12} y={pos[1][1] - 60} to={[pos[1][0] - 24, pos[1][1] - 22]} anchor="middle">め</Tag>
      <Tag x={pos[2][0] + 34} y={pos[2][1] - 60} to={[pos[2][0] - 12, pos[2][1] - 6]} anchor="middle" hi>しんぞう</Tag>
      <Tag x={pos[2][0] + 50} y={pos[2][1] + 24} to={[pos[2][0] + 20, pos[2][1] + 10]} anchor="start" size={17}>ちの みち</Tag>
      <Tag x={pos[3][0] + 10} y={pos[3][1] - 60} to={[pos[3][0] + 6, pos[3][1] - 8]} anchor="middle">うまれる</Tag>
    </Pict>
  );
}

/** 卵と 精子: 受精 */
function MedakaJusei({ caption }: P) {
  const sperm = (x: number, y: number, rot: number, o = 1) => (
    <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={o}>
      <path d="M0 0 Q-8 -5 -14 0 Q-20 5 -26 0" fill="none" stroke={BLUE} strokeWidth={1.8} />
      <circle cx={0} cy={0} r={3.6} fill={BLUE} />
    </g>
  );
  return (
    <Pict w={340} h={250} label="メダカの卵と精子の絵。精子は卵よりずっと小さい。精子がたくさん卵に近づき、そのうち1つが卵の中に入ることを受精という。" caption={caption}>
      <T x={86} y={20} size={16}>1 せいしが ちかづく</T>
      <T x={254} y={20} size={16}>2 1つが はいる</T>
      {/* 左 */}
      <circle cx={86} cy={112} r={42} fill="#fdf3d2" stroke={INK} strokeWidth={2.5} />
      <ellipse cx={86} cy={104} rx={18} ry={11} fill="#f1e6a8" stroke={SOFT} strokeWidth={1.5} />
      {sperm(36, 56, 150)}{sperm(144, 66, 30 + 120)}{sperm(34, 158, -150)}{sperm(146, 156, 200)}{sperm(40, 112, 180)}
      {/* 右 */}
      <circle cx={254} cy={112} r={42} fill="#fdf3d2" stroke={INK} strokeWidth={2.5} />
      <ellipse cx={254} cy={104} rx={18} ry={11} fill="#f1e6a8" stroke={SOFT} strokeWidth={1.5} />
      {sperm(246, 124, 0)}
      {sperm(318, 70, -30, 0.5)}{sperm(320, 150, 10, 0.5)}{sperm(196, 160, 180, 0.5)}
      <Arrow from={[166, 112]} to={[186, 112]} color={SOFT} width={3} />
      <Tag x={8} y={186} to={[60, 150]} anchor="start" hi>たまご</Tag>
      <Tag x={136} y={196} to={[146, 160]} anchor="start" hi>せいし</Tag>
      <T x={170} y={214} size={16}>せいしは たまごより ずっと ちいさい</T>
      <T x={170} y={238} size={16}>1つ はいる ことを じゅせい</T>
    </Pict>
  );
}

/** そうがんじっけんけんび鏡(かいぼうけんび鏡) */
function MedakaKenbikyo({ caption }: P) {
  return (
    <Pict w={340} h={262} label="かいぼうけんび鏡の絵。両目でのぞく2つの筒、レンズ、卵をおく台、支える柱とそこ。" caption={caption}>
      <rect x={70} y={226} width={200} height={16} rx={7} fill="#6c7aa8" stroke={INK} strokeWidth={2} />
      <rect x={246} y={62} width={18} height={166} fill="#8c93b8" stroke={INK} strokeWidth={2} />
      <rect x={196} y={64} width={56} height={14} rx={4} fill="#8c93b8" stroke={INK} strokeWidth={2} />
      <path d="M136 60 L118 18 M206 60 L224 18" stroke="#444" strokeWidth={15} strokeLinecap="round" />
      <circle cx={118} cy={18} r={9} fill="#9fb0ff" stroke={INK} strokeWidth={2} />
      <circle cx={224} cy={18} r={9} fill="#9fb0ff" stroke={INK} strokeWidth={2} />
      <rect x={112} y={58} width={118} height={38} rx={8} fill="#6c7aa8" stroke={INK} strokeWidth={2} />
      <rect x={160} y={96} width={22} height={26} rx={4} fill="#444" stroke={INK} strokeWidth={2} />
      <circle cx={171} cy={125} r={7} fill="#9fb0ff" stroke={INK} strokeWidth={2} />
      <rect x={96} y={188} width={150} height={10} rx={3} fill="#8c93b8" stroke={INK} strokeWidth={2} />
      <path d="M130 188 L134 168 L208 168 L212 188 Z" fill="#e8f4ff" stroke={INK} strokeWidth={2} />
      <circle cx={158} cy={178} r={5} fill="#fdf3d2" stroke={INK} strokeWidth={1.4} />
      <circle cx={178} cy={180} r={5} fill="#fdf3d2" stroke={INK} strokeWidth={1.4} />
      <circle cx={196} cy={177} r={5} fill="#fdf3d2" stroke={INK} strokeWidth={1.4} />
      <Tag x={232} y={42} to={[224, 22]} anchor="start" hi>のぞく ところ</Tag>
      <Tag x={8} y={150} to={[152, 176]} anchor="start" hi>たまご</Tag>
      <Tag x={8} y={218} to={[126, 193]} anchor="start">おく だい</Tag>
      <Tag x={150} y={116} to={[165, 124]} anchor="end" size={17}>レンズ</Tag>
    </Pict>
  );
}

/** かえったばかりの 子メダカ */
function MedakaKo({ caption }: P) {
  return (
    <Pict w={340} h={224} label="かえったばかりの子メダカ。はらに、養分の入ったふくろがある。" caption={caption}>
      <path d="M232 100 L282 84 L282 116 Z" fill="#e6d9b0" stroke={INK} strokeWidth={2} />
      <ellipse cx={160} cy={100} rx={80} ry={22} fill="#e6d9b0" stroke={INK} strokeWidth={2} />
      <ellipse cx={120} cy={122} rx={36} ry={24} fill="#f5b04a" stroke={INK} strokeWidth={2} />
      <circle cx={100} cy={94} r={9} fill={INK} />
      <Tag x={20} y={36} to={[100, 88]} anchor="start">め</Tag>
      <Tag x={20} y={186} to={[112, 138]} anchor="start" hi>はらの ふくろ</Tag>
      <T x={20} y={208} size={16} anchor="start">(ようぶんが はいっている)</T>
      <Tag x={230} y={50} to={[258, 92]} anchor="start">おびれ</Tag>
    </Pict>
  );
}

/* ================= 人の たんじょう ================= */

/** おなかの 中の 赤ちゃん(横から 切った 絵) */
function HitoOnaka({ caption }: P) {
  return (
    <Pict w={360} h={300} label="お母さんのおなかの中の絵。子宮の中の羊水にういた赤ちゃんが、へそのおで、子宮のかべについたたいばんとつながっている。" caption={caption}>
      <path d="M30 40 Q10 120 36 190 Q60 260 120 286 L210 286 Q252 200 240 110 Q232 40 150 24 Q70 14 30 40 Z" fill="#ffe6d4" stroke={INK} strokeWidth={2.5} />
      <ellipse cx={128} cy={158} rx={86} ry={102} fill="#f7a8a8" stroke={INK} strokeWidth={2.5} />
      <ellipse cx={122} cy={158} rx={70} ry={86} fill="#cfe9ff" stroke={INK} strokeWidth={1.8} />
      {/* たいばん */}
      <ellipse cx={198} cy={112} rx={15} ry={42} fill="#a82f3a" stroke={INK} strokeWidth={2} transform="rotate(-12 198 112)" />
      {/* へそのお */}
      <path d="M186 112 Q160 150 136 172" fill="none" stroke="#e66a5a" strokeWidth={6} strokeLinecap="round" />
      {/* 赤ちゃん */}
      <ellipse cx={120} cy={176} rx={26} ry={36} fill="#ffd9b8" stroke={INK} strokeWidth={2} transform="rotate(-10 120 176)" />
      <circle cx={104} cy={226} r={24} fill="#ffd9b8" stroke={INK} strokeWidth={2} />
      <path d="M96 226 q6 4 12 0" fill="none" stroke={INK} strokeWidth={1.8} />
      <path d="M130 142 Q150 120 128 112 Q106 110 98 136" fill="none" stroke="#ffd9b8" strokeWidth={14} strokeLinecap="round" />
      <path d="M130 142 Q150 120 128 112 Q106 110 98 136" fill="none" stroke={INK} strokeWidth={1.4} />
      <Tag x={262} y={52} to={[214, 82]} anchor="start">しきゅう</Tag>
      <Tag x={262} y={112} to={[210, 116]} anchor="start" hi>たいばん</Tag>
      <Tag x={262} y={162} to={[160, 150]} anchor="start" hi>へそのお</Tag>
      <Tag x={262} y={212} to={[178, 200]} anchor="start">ようすい</Tag>
      <Tag x={262} y={262} to={[128, 236]} anchor="start">あかちゃん</Tag>
    </Pict>
  );
}

/** お母さんと 赤ちゃんの やりとり */
function HitoKoukan({ caption }: P) {
  return (
    <Pict w={340} h={220} label="お母さんの血と赤ちゃんの血が、たいばんとへそのおを通して、養分と酸素を赤ちゃんへ、いらない物をお母さんへやりとりする。" caption={caption}>
      <rect x={10} y={50} width={96} height={110} rx={16} fill="#ffe6d4" stroke={INK} strokeWidth={2.5} />
      <T x={58} y={110} size={16}>おかあさん</T>
      <circle cx={282} cy={104} r={34} fill="#ffd9b8" stroke={INK} strokeWidth={2.5} />
      <path d="M270 100 q5 4 10 0 M286 100 q5 4 10 0 M274 116 q8 6 16 0" fill="none" stroke={INK} strokeWidth={2} />
      <T x={282} y={160} size={16}>あかちゃん</T>
      <ellipse cx={106} cy={105} rx={14} ry={34} fill="#a82f3a" stroke={INK} strokeWidth={2} />
      <path d="M118 105 L248 105" stroke="#e66a5a" strokeWidth={16} strokeLinecap="round" />
      <Arrow from={[124, 80]} to={[246, 80]} color={GREEN} width={4} />
      <T x={185} y={62} size={16} color={GREEN}>ようぶん・さんそ</T>
      <Arrow from={[246, 132]} to={[124, 132]} color={SOFT} width={4} />
      <T x={185} y={160} size={16} color="#5a5f80">いらない もの</T>
      <Tag x={30} y={196} to={[106, 138]} anchor="start">たいばん</Tag>
      <Tag x={190} y={204} to={[190, 114]} anchor="start">へそのお</Tag>
    </Pict>
  );
}

function HitoSodachi({ caption }: P) {
  const SKIN = "#ffd9b8";
  const row = (y: number, title: string, size: string, hint: string, shape: ReactNode) => (
    <g>
      <rect x={6} y={y} width={328} height={100} rx={10} fill="#fff" stroke={SOFT} strokeWidth={1.6} />
      {shape}
      <T x={128} y={y + 32} size={17} anchor="start">{title}</T>
      <T x={128} y={y + 60} size={17} anchor="start" color={RED}>{size}</T>
      <T x={128} y={y + 86} size={16} anchor="start">{hint}</T>
    </g>
  );
  /** 手足の ある 赤ちゃん(ひざを かかえた ポーズ)。k は 大きさ */
  const baby = (cx: number, cy: number, k: number) => {
    const limb = (d: string) => (
      <g fill="none" strokeLinecap="round">
        <path d={d} stroke={INK} strokeWidth={9} />
        <path d={d} stroke={SKIN} strokeWidth={5.4} />
      </g>
    );
    return (
      <g transform={`translate(${cx} ${cy}) scale(${k})`}>
        {limb("M10 24 Q30 30 24 -4")}
        {limb("M4 28 Q-10 40 6 46")}
        <ellipse cx={8} cy={8} rx={14} ry={22} fill={SKIN} stroke={INK} strokeWidth={2} transform="rotate(14 8 8)" />
        {limb("M2 -6 Q-6 8 -16 -6")}
        <circle cx={-12} cy={-20} r={16} fill={SKIN} stroke={INK} strokeWidth={2} />
        <path d="M-22 -22 q4 3 8 0" fill="none" stroke={INK} strokeWidth={1.6} strokeLinecap="round" />
        <path d="M-17 -12 q4 3 8 0" fill="none" stroke={INK} strokeWidth={1.4} strokeLinecap="round" />
      </g>
    );
  };
  /** 4週の ようす(おおきく して 見せる): 大きな 頭と 小さな しっぽ、赤い 心臓 */
  const embryo = (cx: number, cy: number) => (
    <g transform={`translate(${cx} ${cy})`}>
      <path d="M-4 -18 Q-26 8 -4 24 Q14 32 24 20 L34 26 L30 14 Q30 0 18 -4" fill="none" stroke={INK} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M-4 -18 Q-26 8 -4 24 Q14 32 24 20 L34 26 L30 14 Q30 0 18 -4" fill="none" stroke={SKIN} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={-2} cy={-14} r={14} fill={SKIN} stroke={INK} strokeWidth={2} />
      <circle cx={-8} cy={-16} r={2.4} fill={INK} />
      <circle cx={-8} cy={4} r={4.5} fill={RED} stroke="#fff" strokeWidth={1.2} />
    </g>
  );
  return (
    <Pict w={340} h={430} label="受精卵(0.1mm)、4週(約5mm、頭と小さなしっぽ、心臓が動く)、24週(約30cm、頭と手足がある)、38週(約50cm、生まれるころの赤ちゃん)の姿と大きさ。" caption={caption}>
      {row(6, "じゅせいらん", "やく 0.1mm", "かみの毛の ふとさ", <circle cx={60} cy={56} r={1.8} fill={INK} />)}
      {row(112, "やく 4しゅう", "やく 5mm", "こめ1つぶ ぐらい", <g><circle cx={64} cy={162} r={40} fill="#fff7ee" stroke={SOFT} strokeWidth={1.5} strokeDasharray="4 3" />{embryo(62, 166)}</g>)}
      {row(218, "やく 24しゅう", "やく 30cm", "て・あしが でき、うごく", <g>{baby(64, 264, 0.9)}</g>)}
      {row(324, "やく 38しゅう", "やく 50cm・3kg", "うまれる ころ", <g>{baby(66, 368, 1.08)}</g>)}
    </Pict>
  );
}

/** メダカと 人の そだち方(ならべて くらべる) */
function HitoHikaku({ caption }: P) {
  const SKIN = "#ffd9b8";
  return (
    <Pict w={340} h={240} label="メダカと人の育ち方をならべた絵。左は、水の中の卵で、卵の中の養分で育つメダカ。右は、お母さんの子宮の中で、へそのおから養分をもらう赤ちゃん。" caption={caption}>
      <T x={86} y={22} size={17}>メダカ</T>
      <T x={254} y={22} size={17}>ひと</T>
      <line x1={170} y1={12} x2={170} y2={226} stroke={SOFT} strokeWidth={1.5} strokeDasharray="4 4" />
      {/* メダカの たまご */}
      <circle cx={86} cy={96} r={42} fill="#fdf3d2" stroke={INK} strokeWidth={2.5} />
      <circle cx={88} cy={104} r={24} fill="#f7c85a" stroke="#d9962a" strokeWidth={1.5} />
      <path d="M68 78 Q92 56 108 92" fill="none" stroke="#b9955a" strokeWidth={9} strokeLinecap="round" />
      <circle cx={67} cy={80} r={9} fill="#b9955a" />
      <circle cx={64} cy={77} r={3} fill={INK} />
      <T x={86} y={168} size={16}>みずの なかに うむ</T>
      <T x={86} y={192} size={16} color={GREEN}>たまごの なかの</T>
      <T x={86} y={212} size={16} color={GREEN}>ようぶんで そだつ</T>
      {/* ひとの しきゅう */}
      <ellipse cx={246} cy={96} rx={48} ry={54} fill="#f7a8a8" stroke={INK} strokeWidth={2.5} />
      <ellipse cx={244} cy={96} rx={38} ry={44} fill="#cfe9ff" stroke={INK} strokeWidth={1.6} />
      <ellipse cx={290} cy={80} rx={8} ry={24} fill="#a82f3a" stroke={INK} strokeWidth={1.6} transform="rotate(-10 290 80)" />
      <path d="M283 82 Q262 100 250 112" fill="none" stroke="#e66a5a" strokeWidth={4} strokeLinecap="round" />
      <ellipse cx={246} cy={108} rx={13} ry={18} fill={SKIN} stroke={INK} strokeWidth={1.8} transform="rotate(14 246 108)" />
      <circle cx={236} cy={82} r={13} fill={SKIN} stroke={INK} strokeWidth={1.8} />
      <path d="M229 80 q4 3 8 0" fill="none" stroke={INK} strokeWidth={1.4} strokeLinecap="round" />
      <T x={254} y={168} size={16}>しきゅうで そだつ</T>
      <T x={254} y={192} size={16} color={GREEN}>へそのおで</T>
      <T x={254} y={212} size={16} color={GREEN}>ようぶんを もらう</T>
    </Pict>
  );
}

/* ================= 流れる 水の はたらき ================= */

/** 1本の 川(山 → 平地 → 海)。けずる・はこぶ・つもる */
function MizuKawa({ caption }: P) {
  return (
    <Pict w={340} h={256} label="山から海へ流れる1本の川。山に近い所ではけずり、中ほどで石や土を運び、平地や海に近い所で積もらせる。" caption={caption}>
      <rect x={296} y={150} width={44} height={100} fill="#8ec5ff" />
      <path d="M0 56 Q60 58 110 96 Q160 136 220 152 Q270 162 300 164 L300 250 L0 250 Z" fill="#cdb98a" stroke={INK} strokeWidth={2} />
      <path d="M0 52 Q60 54 110 92 Q160 132 220 148 Q270 158 300 160" fill="none" stroke={BLUE} strokeWidth={9} strokeLinecap="round" />
      {/* 上流: 大きく かどばった 石 */}
      <path d="M22 40 l9 -2 l4 8 l-10 4 z M44 44 l10 -3 l3 9 l-11 3 z" fill="#8a8a95" stroke={INK} strokeWidth={1.5} />
      {/* 中ほど */}
      <ellipse cx={150} cy={128} rx={8} ry={6} fill="#8a8a95" stroke={INK} strokeWidth={1.4} />
      <ellipse cx={168} cy={136} rx={7} ry={5} fill="#8a8a95" stroke={INK} strokeWidth={1.4} />
      {/* 下流: 小さく まるい */}
      <circle cx={250} cy={152} r={4} fill="#8a8a95" stroke={INK} strokeWidth={1.2} />
      <circle cx={262} cy={156} r={3.5} fill="#8a8a95" stroke={INK} strokeWidth={1.2} />
      <circle cx={275} cy={157} r={3} fill="#8a8a95" stroke={INK} strokeWidth={1.2} />
      <Arrow from={[96, 70]} to={[132, 100]} color={RED} width={3} />
      <Arrow from={[172, 116]} to={[212, 138]} color={RED} width={3} />
      <T x={6} y={22} size={16} anchor="start">じょうりゅう</T>
      <T x={252} y={196} size={16}>かりゅう</T>
      <T x={318} y={218} size={16}>うみ</T>
      <Tag x={118} y={40} to={[96, 72]} anchor="start" hi>しんしょく(けずる)</Tag>
      <Tag x={176} y={96} to={[160, 126]} anchor="start" hi>うんぱん(はこぶ)</Tag>
      <Tag x={120} y={232} to={[258, 164]} anchor="start" hi>たいせき(つもる)</Tag>
    </Pict>
  );
}

/** 上流と 下流: たにの 形と 石 */
function MizuJouge({ caption }: P) {
  return (
    <Pict w={340} h={250} label="上流は流れが速く、V字の深い谷で、大きくて角ばった石がある。下流は流れがゆるやかで、谷はなく平らで広い川原があり、小さくて丸い石がある。" caption={caption}>
      <T x={85} y={22} size={16}>じょうりゅう</T>
      <T x={255} y={22} size={16}>かりゅう</T>
      <path d="M6 40 L84 170 L162 40 L162 190 L6 190 Z" fill="#cdb98a" stroke={INK} strokeWidth={2} />
      <path d="M62 140 L84 170 L106 140 Z" fill="#8ec5ff" stroke={BLUE} strokeWidth={1.5} />
      <path d="M18 70 l10 -4 l6 8 l-8 7 l-10 -3 z M128 74 l9 -3 l5 8 l-9 5 z M70 152 l10 -6 l8 6 l-3 10 l-12 0 z" fill="#8a8a95" stroke={INK} strokeWidth={1.5} />
      {/* 下流: たいらで ひろい 川原 */}
      <path d="M176 128 Q196 148 212 152 L318 152 Q330 146 334 140 L334 190 L176 190 Z" fill="#cdb98a" stroke={INK} strokeWidth={2} />
      <path d="M270 152 Q276 166 292 166 Q308 166 314 152 Z" fill="#8ec5ff" stroke={BLUE} strokeWidth={1.5} />
      {[[216, 148], [228, 149], [240, 147], [222, 141], [236, 140], [250, 149], [256, 143]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={4} fill="#8a8a95" stroke={INK} strokeWidth={1.2} />
      ))}
      {/* ながれの はやさ(やじるしの ながさ) */}
      <Arrow from={[48, 112]} to={[120, 112]} color={RED} width={5} />
      <T x={84} y={98} size={16} color={RED}>はやい</T>
      <Arrow from={[272, 132]} to={[298, 132]} color={BLUE} width={3} />
      <T x={285} y={118} size={16} color={BLUE}>ゆっくり</T>
      <Tag x={40} y={214} to={[84, 168]} anchor="start">Vの たに</Tag>
      <Tag x={10} y={238} to={[28, 78]} anchor="start" size={16}>かどばった いし</Tag>
      <Tag x={240} y={214} to={[232, 150]} anchor="end">ひろい かわら</Tag>
      <Tag x={176} y={238} to={[250, 148]} anchor="start" size={16}>まるい いし</Tag>
    </Pict>
  );
}

/** 流れる あいだに 石が まるく なる */
function MizuIshi({ caption }: P) {
  return (
    <Pict w={340} h={224} label="上流の大きくて角ばった石は、流れてくるあいだにぶつかって角がとれ、下流では小さくて丸い石になる。" caption={caption}>
      <path d="M32 78 l22 -22 l30 6 l12 26 l-18 24 l-32 -4 z" fill="#8a8a95" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
      <path d="M142 86 q12 -26 36 -20 q22 8 18 30 q-8 18 -30 16 q-22 -4 -24 -26 z" fill="#8a8a95" stroke={INK} strokeWidth={2.5} />
      <ellipse cx={278} cy={88} rx={22} ry={18} fill="#8a8a95" stroke={INK} strokeWidth={2.5} />
      <Arrow from={[100, 132]} to={[132, 132]} color={BLUE} width={3} />
      <Arrow from={[208, 132]} to={[238, 132]} color={BLUE} width={3} />
      <T x={64} y={26} size={16}>じょうりゅう</T>
      <T x={166} y={26} size={16}>なかほど</T>
      <T x={278} y={26} size={16}>かりゅう</T>
      <T x={64} y={160} size={16}>おおきい</T>
      <T x={64} y={180} size={16}>かどばる</T>
      <T x={166} y={160} size={16}>すこし</T>
      <T x={166} y={180} size={16}>まるい</T>
      <T x={278} y={160} size={16}>ちいさい</T>
      <T x={278} y={180} size={16}>まるい</T>
      <T x={170} y={212} size={16}>ぶつかって かどが とれる</T>
    </Pict>
  );
}

/** 曲がった 川(上から) */
function MizuMagari({ caption }: P) {
  return (
    <Pict w={340} h={260} label="曲がった川を上から見た絵。曲がりの外側は流れが速く岸がけずられ、内側は流れがゆるやかで土や砂が積もる。" caption={caption}>
      <rect x={0} y={0} width={340} height={260} fill="#d9c9a0" />
      <path d="M0 64 L170 64 Q250 64 250 144 L250 260" fill="none" stroke="#8ec5ff" strokeWidth={64} />
      <path d="M0 32 L170 32 Q282 32 282 144 L282 260" fill="none" stroke="#8a6a3c" strokeWidth={5} />
      <path d="M0 96 L160 96 Q218 96 218 150 L218 260" fill="none" stroke="#f1e2b4" strokeWidth={5} />
      <path d="M0 98 L158 98 Q216 98 216 152 L216 260 L0 260 Z" fill="#f1e2b4" opacity={0.0} />
      <Arrow from={[30, 50]} to={[150, 50]} color={RED} width={5} />
      <Arrow from={[236, 90]} to={[266, 170]} color={RED} width={5} />
      <Arrow from={[30, 84]} to={[100, 84]} color={BLUE} width={3} />
      <Arrow from={[232, 190]} to={[232, 234]} color={BLUE} width={3} />
      <Tag x={20} y={150} to={[110, 130]} anchor="start">うちがわ</Tag>
      <T x={20} y={172} size={16} anchor="start">ながれが ゆるやか</T>
      <T x={20} y={190} size={16} anchor="start">つちが つもる</T>
      <Tag x={20} y={226} to={[110, 200]} size={16} anchor="start">すなや つちの ところ</Tag>
      <Tag x={222} y={20} to={[262, 80]} anchor="start" hi>そとがわ</Tag>
      <T x={338} y={110} size={16} anchor="end" color={RED}>はやい</T>
      <T x={338} y={130} size={16} anchor="end" color={RED}>けずれる</T>
    </Pict>
  );
}

/** 増水と ていぼう(levee: ていぼうが ある) */
function MizuTeibouBase({ caption, levee }: P & { levee: boolean }) {
  return (
    <Pict w={340} h={224} label={levee ? "川の両がわに土を高くもったていぼうがある。大雨で水がふえて増水しても、水はていぼうの高さまでは届かず、あふれない。" : "ふだんの川は水が少ないが、大雨で増水すると水の高さが上がり、川の岸をこえてあふれそうになる。やじるしが長いほど流れが速い。"} caption={caption}>
      <path d="M0 122 L96 122 L116 170 L224 170 L244 122 L340 122 L340 224 L0 224 Z" fill="#cdb98a" stroke={INK} strokeWidth={2} />
      <path d="M0 122 L96 122 L100 132 L0 132 Z M340 122 L244 122 L240 132 L340 132 Z" fill="#6bbf6f" opacity={0.85} />
      {levee ? (
        <g>
          <path d="M14 122 L44 86 L70 86 L96 122 Z" fill="#8bc66f" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
          <path d="M326 122 L296 86 L270 86 L244 122 Z" fill="#8bc66f" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
          <path d="M86 108 L254 108 L244 122 L224 170 L116 170 L96 122 Z" fill="#8ec5ff" opacity={0.75} />
        </g>
      ) : (
        <path d="M60 110 L280 110 L280 122 L244 122 L224 170 L116 170 L96 122 L60 122 Z" fill="#8ec5ff" opacity={0.75} />
      )}
      <path d="M108 150 L232 150 L224 170 L116 170 Z" fill="#8ec5ff" stroke={BLUE} strokeWidth={1.5} />
      <path d={levee ? "M86 108 L254 108" : "M60 110 L280 110"} stroke={BLUE} strokeWidth={2.5} strokeDasharray="6 5" />
      <Arrow from={[120, 160]} to={[170, 160]} color={BLUE} width={3} />
      <Arrow from={[levee ? 110 : 80, levee ? 118 : 118]} to={[levee ? 230 : 262, levee ? 118 : 118]} color={BLUE} width={5} />
      {levee ? (
        <g>
          <Tag x={14} y={60} to={[57, 87]} anchor="start">ていぼう</Tag>
          <Tag x={246} y={60} to={[283, 87]} anchor="start">ていぼう</Tag>
          <T x={170} y={78} size={16} color={BLUE}>おおあめの ときの</T>
          <T x={170} y={98} size={16} color={BLUE}>みずの たかさ</T>
        </g>
      ) : (
        <g>
          <T x={170} y={80} size={16} color={BLUE}>おおあめの ときの</T>
          <T x={170} y={100} size={16} color={BLUE}>みずの たかさ</T>
        </g>
      )}
      <T x={170} y={192} size={16}>ふだんの みず</T>
      <T x={170} y={214} size={16}>やじるしが ながい ほど ながれが はやい</T>
    </Pict>
  );
}
const MizuTeibou = (p: P) => <MizuTeibouBase {...p} levee />;
const MizuZousui = (p: P) => <MizuTeibouBase {...p} levee={false} />;

/* ================= ふりこの きまり ================= */

const FurikoNaga = (p: P) => <FurikoNa {...p} focus="naga" />;
const FurikoHabaga = (p: P) => <FurikoNa {...p} focus="habaga" />;
const FurikoOuhuku = (p: P) => <FurikoNa {...p} focus="ouhuku" />;

/** ふりこの ながさ・ふれはば・1おうふく */
function FurikoNa({ caption, focus }: P & { focus?: "naga" | "habaga" | "ouhuku" }) {
  const P0: [number, number] = [170, 28];
  return (
    <Pict w={340} h={250} label="ふりこの絵。ささえる所からおもりの真ん中までがふりこの長さ。真ん中の位置からはしまでの角がふれはば。はしから、反対のはしまでいって、もとにもどるまでが1往復。" caption={caption}>
      <rect x={104} y={14} width={132} height={10} rx={3} fill="#8a6a3c" stroke={INK} strokeWidth={2} />
      {/* はしの 位置(うすく)。ふれはば・1往復の ときだけ */}
      {focus !== "naga" && (
        <g>
          <line x1={170} y1={28} x2={84} y2={151} stroke={SOFT} strokeWidth={2} strokeDasharray="5 4" />
          <line x1={170} y1={28} x2={256} y2={151} stroke={SOFT} strokeWidth={2} strokeDasharray="5 4" />
          <circle cx={84} cy={151} r={13} fill="none" stroke={SOFT} strokeWidth={2} strokeDasharray="4 3" />
          <circle cx={256} cy={151} r={13} fill="none" stroke={SOFT} strokeWidth={2} strokeDasharray="4 3" />
        </g>
      )}
      {/* 1往復の 通り道 */}
      {focus === "ouhuku" && (
        <g>
          <path d="M72 167 A170 170 0 0 0 268 167" fill="none" stroke={BLUE} strokeWidth={3} />
          <Arrow from={[253, 177]} to={[268, 167]} color={BLUE} width={3} />
          <Arrow from={[87, 177]} to={[72, 167]} color={BLUE} width={3} />
        </g>
      )}
      {/* ふりこ */}
      <line x1={P0[0]} y1={P0[1]} x2={170} y2={178} stroke={INK} strokeWidth={2.5} />
      <circle cx={170} cy={178} r={16} fill="#6c7aa8" stroke={INK} strokeWidth={2.5} />
      <circle cx={170} cy={28} r={4} fill={INK} />
      {/* 長さ */}
      {focus === "naga" && (
        <g>
          <path d="M152 28 L152 178 M146 28 L158 28 M146 178 L158 178" stroke={RED} strokeWidth={2.2} fill="none" />
          <Tag x={8} y={64} to={[150, 64]} anchor="start" hi>ふりこの ながさ</Tag>
        </g>
      )}
      {/* ふれはば */}
      {focus === "habaga" && (
        <g>
          <path d="M170 98 A70 70 0 0 0 210.2 85.3" fill="none" stroke={RED} strokeWidth={3} />
          <Tag x={232} y={74} to={[207, 87]} anchor="start" hi>ふれはば</Tag>
          <T x={232} y={98} anchor="start" size={16} color={RED}>35度</T>
        </g>
      )}
      <Tag x={122} y={44} to={[110, 22]} anchor="end" size={16}>ささえる ところ</Tag>
      <Tag x={222} y={206} to={[182, 188]} anchor="start" size={16}>おもり</Tag>
      {focus === "ouhuku" && (
        <g>
          <T x={170} y={218} size={16} color={BLUE}>1おうふく</T>
          <T x={170} y={238} size={16}>はしから はしへ いって もどる</T>
        </g>
      )}
    </Pict>
  );
}

/** 長さが ちがう 2つの ふりこ */
function FurikoNagasa({ caption }: P) {
  const sw = (cx: number, L: number) => {
    const dx = L * Math.sin(Math.PI / 6);
    const dy = L * Math.cos(Math.PI / 6);
    return { dx, dy, y: 28 + dy };
  };
  const a = sw(86, 70);
  const b = sw(254, 130);
  const one = (cx: number, L: number, s: ReturnType<typeof sw>, color: string) => (
    <g>
      <rect x={cx - 50} y={14} width={100} height={10} rx={3} fill="#8a6a3c" stroke={INK} strokeWidth={2} />
      <line x1={cx} y1={28} x2={cx - s.dx} y2={s.y} stroke={SOFT} strokeWidth={2} strokeDasharray="5 4" />
      <line x1={cx} y1={28} x2={cx + s.dx} y2={s.y} stroke={SOFT} strokeWidth={2} strokeDasharray="5 4" />
      <path d={`M${cx - s.dx} ${s.y} A${L} ${L} 0 0 0 ${cx + s.dx} ${s.y}`} fill="none" stroke={color} strokeWidth={4} />
      <line x1={cx} y1={28} x2={cx} y2={28 + L} stroke={INK} strokeWidth={2.5} />
      <circle cx={cx} cy={28 + L} r={13} fill="#6c7aa8" stroke={INK} strokeWidth={2.5} />
    </g>
  );
  return (
    <Pict w={340} h={250} label="同じふれはばでふらせたとき、短いふりこは急なさかを下りるように速く動き、長いふりこはゆるいさかを下りるようにゆっくり動く。" caption={caption}>
      {one(86, 70, a, GREEN)}
      {one(254, 130, b, RED)}
      <T x={86} y={196} size={16}>ながさ みじかい</T>
      <T x={254} y={196} size={16}>ながさ ながい</T>
      <T x={86} y={218} size={16} color={GREEN}>はやく ゆれる</T>
      <T x={254} y={218} size={16} color={RED}>ゆっくり ゆれる</T>
      <T x={170} y={242} size={16}>ふれはばは どちらも おなじ</T>
    </Pict>
  );
}

/** ブランコも ふりこ */
function FurikoBuranko({ caption }: P) {
  return (
    <Pict w={340} h={250} label="ブランコの絵。上のはりが、ささえる所。くさりがひも、すわる所がおもり。ブランコもふりこ。" caption={caption}>
      <g transform="translate(-30 0)">
      <path d="M80 210 L130 30 M260 210 L210 30" stroke="#8a6a3c" strokeWidth={9} strokeLinecap="round" />
      <rect x={110} y={24} width={120} height={10} rx={4} fill="#8a6a3c" stroke={INK} strokeWidth={2} />
      <line x1={0} y1={212} x2={340} y2={212} stroke={GROUND} strokeWidth={6} />
      {/* うすい ブランコ(はしまで ふった ところ) */}
      <g opacity={0.4} stroke={INK} strokeWidth={2}>
        <line x1={140} y1={34} x2={226} y2={150} /><line x1={200} y1={34} x2={286} y2={150} />
        <rect x={218} y={148} width={76} height={9} rx={3} fill="#c97a3a" />
      </g>
      <line x1={140} y1={34} x2={140} y2={162} stroke={INK} strokeWidth={2.5} />
      <line x1={200} y1={34} x2={200} y2={162} stroke={INK} strokeWidth={2.5} />
      <rect x={128} y={160} width={84} height={10} rx={3} fill="#c97a3a" stroke={INK} strokeWidth={2} />
      <circle cx={170} cy={118} r={11} fill="#ffd9b8" stroke={INK} strokeWidth={2} />
      <path d="M170 129 L170 158 M170 140 L150 154 M170 140 L190 154" stroke={INK} strokeWidth={5} strokeLinecap="round" fill="none" />
      </g>
      <Tag x={206} y={22} to={[196, 30]} anchor="start" size={16}>ささえる ところ</Tag>
      <Tag x={8} y={90} to={[108, 96]} anchor="start" size={16}>くさり(ひも)</Tag>
      <Tag x={8} y={198} to={[100, 168]} anchor="start" size={16}>ざせき(おもり)</Tag>
      <T x={170} y={242} size={16}>ブランコも ふりこ</T>
    </Pict>
  );
}

/* ================= ものの とけ方 ================= */

function Beaker({ x, w = 100, top = 72, bottom = 192, water = 108, children }: { x: number; w?: number; top?: number; bottom?: number; water?: number; children?: ReactNode }) {
  return (
    <g>
      <rect x={x} y={water} width={w} height={bottom - water} fill="#cfe9ff" />
      {children}
      <path d={`M${x} ${top} L${x} ${bottom} L${x + w} ${bottom} L${x + w} ${top}`} fill="none" stroke={INK} strokeWidth={2.5} />
    </g>
  );
}

/** とけると 目に 見えない 小さな つぶ */
function TokekataTsubu({ caption }: P) {
  const dots: [number, number][] = [];
  for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) dots.push([226 + i * 14 + (j % 2) * 6, 118 + j * 12]);
  return (
    <Pict w={340} h={296} label="食塩を水に入れると、とける前は食塩のつぶが底にある。とけると、目に見えないほど小さなつぶになって水の中に広がる。重さは、水と食塩を足した重さのまま。" caption={caption}>
      <T x={80} y={30} size={16}>みず 100g + しお 10g</T>
      <T x={260} y={30} size={16}>ぜんぶで 110g</T>
      <Beaker x={30}>
        {[[44, 180], [58, 182], [72, 180], [86, 182], [100, 180], [114, 182], [51, 172], [66, 173], [80, 172], [94, 173], [108, 172], [72, 164], [88, 164]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={5} fill="#fff" stroke={SOFT} strokeWidth={1.5} />
        ))}
      </Beaker>
      <Beaker x={216} w={112}>
        {dots.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={2.2} fill="#5a7bd6" />
        ))}
      </Beaker>
      <Arrow from={[146, 140]} to={[200, 140]} color={BLUE} width={4} />
      <T x={173} y={128} size={16}>とかす</T>
      <Tag x={20} y={226} to={[66, 176]} anchor="start" size={16}>しおの つぶ</Tag>
      <T x={262} y={218} size={16}>めに みえない ほど</T>
      <T x={262} y={238} size={16}>ちいさな つぶ</T>
      <T x={170} y={266} size={16}>つぶは なくならない</T>
      <T x={170} y={286} size={16}>だから おもさは かわらない</T>
    </Pict>
  );
}

/** 食塩と ミョウバンの つぶ(ならべて) */
function TokekataMyouban({ caption }: P) {
  const dish = (x: number) => <path d={`M${x - 56} 96 Q${x} 168 ${x + 56} 96 Z`} fill="#f0ede4" stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />;
  const salt: [number, number][] = [];
  for (let j = 0; j < 4; j++) for (let i = 0; i < 9; i++) salt.push([54 + i * 8 + (j % 2) * 4, 100 + j * 7]);
  const alum: [number, number][] = [[226, 108], [246, 112], [266, 108], [236, 122], [258, 124], [250, 100], [276, 118], [220, 118]];
  return (
    <Pict w={340} h={236} label="食塩とミョウバンのつぶをならべた絵。食塩はこまかい白いつぶ、ミョウバンは食塩より大きな、すきとおったつぶ。" caption={caption}>
      <T x={86} y={26} size={17}>しょくえん</T>
      <T x={254} y={26} size={17}>ミョウバン</T>
      {dish(86)}
      {salt.map(([x, y], i) => <rect key={i} x={x - 20} y={y} width={5} height={5} fill="#fff" stroke={SOFT} strokeWidth={1} />)}
      {dish(254)}
      {alum.map(([x, y], i) => (
        <g key={i}>
          <path d={`M${x} ${y - 11} L${x + 9} ${y} L${x} ${y + 11} L${x - 9} ${y} Z`} fill="#f4fbff" stroke="#6b8cc4" strokeWidth={1.4} />
          <path d={`M${x} ${y - 11} L${x} ${y + 11} M${x - 9} ${y} L${x + 9} ${y}`} stroke="#b9cff0" strokeWidth={1} />
        </g>
      ))}
      <T x={86} y={196} size={16}>こまかい しろい つぶ</T>
      <T x={254} y={196} size={16}>すこし おおきい</T>
      <T x={254} y={216} size={16}>すきとおった つぶ</T>
    </Pict>
  );
}

/** 水よう液を ひやす(60℃ → 20℃) */
function TokekataHiyasu({ caption }: P) {
  const crystal = (x: number, y: number) => (
    <g>
      <path d={`M${x} ${y - 9} L${x + 8} ${y} L${x} ${y + 9} L${x - 8} ${y} Z`} fill="#f4fbff" stroke="#6b8cc4" strokeWidth={1.4} />
    </g>
  );
  return (
    <Pict w={340} h={262} label="ミョウバンの水よう液を60℃から20℃に冷やす絵。60℃ではとうめいでぜんぶとけている。20℃に冷やすと、ビーカーの底に、ミョウバンのつぶが出てくる。" caption={caption}>
      <T x={80} y={26} size={17}>60℃</T>
      <T x={260} y={26} size={17}>20℃に ひやす</T>
      <Beaker x={30} w={100} top={64} bottom={196} water={88} />
      <Beaker x={210} w={100} top={64} bottom={196} water={88}>
        {[[236, 186], [252, 188], [268, 186], [284, 188], [244, 174], [260, 176], [276, 174], [252, 163], [268, 163]].map(([x, y], i) => <g key={i}>{crystal(x, y)}</g>)}
      </Beaker>
      <Arrow from={[142, 140]} to={[198, 140]} color={BLUE} width={4} />
      <T x={170} y={126} size={16} color={BLUE}>ひやす</T>
      <Tag x={186} y={54} to={[262, 178]} anchor="start" hi>ミョウバンの つぶ</Tag>
      <T x={80} y={226} size={16}>ぜんぶ とけて</T>
      <T x={80} y={246} size={16}>とうめい</T>
      <T x={260} y={226} size={16}>とけきれなくて</T>
      <T x={260} y={246} size={16} color={RED}>つぶが でてきた</T>
    </Pict>
  );
}

/** 水を 蒸発させて 食塩を とり出す */
function TokekataJouhatsu({ caption }: P) {
  const dish = (x: number, water: boolean) => (
    <g>
      <path d={`M${x - 50} 112 Q${x} 168 ${x + 50} 112 Z`} fill="#f0ede4" stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
      {water && <path d={`M${x - 44} 118 Q${x} 160 ${x + 44} 118 Z`} fill="#cfe9ff" />}
      {!water && [-20, -8, 4, 16, -14, 0, 12].map((dx, i) => <rect key={i} x={x + dx - 2} y={140 + (i % 2) * -4 - (i > 3 ? 6 : 0)} width={6} height={6} fill="#fff" stroke={SOFT} strokeWidth={1} />)}
      <line x1={x - 56} y1={112} x2={x + 56} y2={112} stroke={INK} strokeWidth={2.5} />
    </g>
  );
  return (
    <Pict w={340} h={262} label="食塩水を蒸発皿に入れて熱すると、水が湯気になって出ていく。水がなくなると、皿に白い食塩のつぶが残る。" caption={caption}>
      <T x={86} y={22} size={16}>1 ねっする</T>
      <T x={254} y={22} size={16}>2 みずが なくなる</T>
      {dish(86, true)}
      {dish(254, false)}
      {/* ゆげ */}
      <g fill="none" stroke={SOFT} strokeWidth={3} strokeLinecap="round">
        <path d="M66 96 q8 -10 0 -20 q-8 -10 0 -20" /><path d="M86 96 q8 -10 0 -20 q-8 -10 0 -20" /><path d="M106 96 q8 -10 0 -20 q-8 -10 0 -20" />
      </g>
      {/* ほのお */}
      <path d="M86 208 Q70 190 86 168 Q102 190 86 208 Z" fill="#ff9a3c" stroke={RED} strokeWidth={1.8} />
      <rect x={70} y={208} width={32} height={14} rx={3} fill="#8c93b8" stroke={INK} strokeWidth={2} />
      <T x={86} y={244} size={16}>みずが ゆげに なる</T>
      <T x={254} y={196} size={16}>しろい つぶが</T>
      <T x={254} y={216} size={16} color={GREEN}>のこった</T>
      <Tag x={190} y={74} to={[222, 118]} anchor="start" size={16}>じょうはつざら</Tag>
    </Pict>
  );
}

/** ろ過 */
function TokekataRoka({ caption }: P) {
  return (
    <Pict w={340} h={274} label="ろ過の絵。ろうとにろ紙をしき、ガラスぼうをつたわらせて液を注ぐ。ろうとの先はビーカーのかべにつける。とけ残りはろ紙に残り、ろ紙を通った透明な液がビーカーにたまる。" caption={caption}>
      <path d="M86 70 L194 70 L142 150 Z" fill="#f4f8ff" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
      <path d="M96 74 L184 74 L142 144 Z" fill="#fff" stroke={SOFT} strokeWidth={1.6} />
      <path d="M142 150 L142 214" stroke={INK} strokeWidth={5} />
      <path d="M120 78 L164 78 L142 112 Z" fill="#b8905a" opacity={0.85} />
      <line x1={238} y1={28} x2={150} y2={92} stroke="#6e7ea6" strokeWidth={7} strokeLinecap="round" />
      <path d="M232 42 Q196 56 158 88" fill="none" stroke="#b8905a" strokeWidth={5} strokeLinecap="round" />
      <path d="M132 192 L132 258 L256 258 L256 192" fill="none" stroke={INK} strokeWidth={2.5} />
      <rect x={134} y={228} width={120} height={28} fill="#cfe9ff" />
      <path d="M142 214 L142 222" stroke="#8ec5ff" strokeWidth={3} />
      <Tag x={8} y={52} to={[96, 76]} anchor="start">ろうと</Tag>
      <Tag x={8} y={112} to={[106, 100]} anchor="start">ろし(かみ)</Tag>
      <Tag x={8} y={158} to={[134, 100]} anchor="start" hi>とけのこりが のこる</Tag>
      <Tag x={190} y={22} to={[220, 36]} anchor="start">ガラスぼう</Tag>
      <circle cx={138} cy={212} r={11} fill="none" stroke={RED} strokeWidth={2.4} />
      <Tag x={8} y={196} to={[130, 210]} anchor="start" hi>ろうとの さきを</Tag>
      <Tag x={8} y={218} to={[130, 214]} anchor="start" hi>かべに つける</Tag>
      <Tag x={262} y={216} to={[256, 214]} anchor="start" size={16}>ビーカー</Tag>
      <Tag x={198} y={268} to={[220, 246]} anchor="start" size={16}>とうめいな えき</Tag>
    </Pict>
  );
}

/* ================= 電じしゃくの せいしつ ================= */

/** コイルを まいた かずの 例(まき数) */
function Coil({ x0, x1, cy, n, r = 22 }: { x0: number; x1: number; cy: number; n: number; r?: number }) {
  const step = (x1 - x0) / n;
  return (
    <g stroke="#c9702b" strokeWidth={4} strokeLinecap="round" fill="none">
      {Array.from({ length: n }, (_, i) => {
        const x = x0 + i * step;
        return <path key={i} d={`M${x} ${cy - r} L${x + step * 0.7} ${cy + r}`} />;
      })}
    </g>
  );
}
const NAIL = "#b8bdc9";

/** 電磁石の つくり */
function DenjiCoil({ caption }: P) {
  const cy = 112;
  return (
    <Pict w={340} h={270} label="電磁石の絵。てっしん(くぎ)に、どう線をぐるぐるまいたコイル。かん電池とスイッチにつなぎ、先にクリップがつく。" caption={caption}>
      {/* どう線 */}
      <path d="M150 90 L150 40 L52 40 L52 76 M52 150 L52 224 L250 224 L250 134" fill="none" stroke="#c9702b" strokeWidth={4} strokeLinejoin="round" />
      {/* 電池 */}
      <rect x={32} y={76} width={40} height={74} rx={6} fill="#4a5a8a" stroke={INK} strokeWidth={2.5} />
      <rect x={42} y={68} width={20} height={8} fill="#c9ced9" stroke={INK} strokeWidth={2} />
      <text x={52} y={104} textAnchor="middle" fontSize={20} fontWeight={900} fill="#fff">+</text>
      <text x={52} y={136} textAnchor="middle" fontSize={22} fontWeight={900} fill="#fff">−</text>
      {/* スイッチ */}
      <circle cx={130} cy={224} r={4.5} fill={INK} /><circle cx={190} cy={224} r={4.5} fill={INK} />
      <path d="M130 224 L180 202" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      {/* てっしんと コイル */}
      <rect x={116} y={cy - 7} width={170} height={14} rx={4} fill={NAIL} stroke={INK} strokeWidth={2} />
      <Coil x0={146} x1={252} cy={cy} n={9} />
      {/* クリップ */}
      <g fill="none" stroke="#7a8095" strokeWidth={2.5}>
        <rect x={278} y={cy + 8} width={14} height={28} rx={6} transform={`rotate(-10 285 ${cy + 22})`} />
        <rect x={290} y={cy + 6} width={14} height={28} rx={6} transform={`rotate(10 297 ${cy + 20})`} />
      </g>
      <Tag x={8} y={22} to={[48, 66]} anchor="start">かんでんち</Tag>
      <Tag x={92} y={262} to={[160, 214]} anchor="start">スイッチ</Tag>
      <Tag x={190} y={24} to={[210, 90]} anchor="start" hi>コイル</Tag>
      <Tag x={92} y={168} to={[132, cy + 6]} anchor="start">てっしん</Tag>
      <Tag x={218} y={178} to={[290, cy + 36]} anchor="start">クリップ</Tag>
      <Tag x={100} y={34} to={[120, 40]} anchor="start" size={16}>どうせん</Tag>
    </Pict>
  );
}

/** 電流の 向きと 極 */
function DenjiKyoku({ caption }: P) {
  const panel = (y: number, flip: boolean) => {
    const L = flip ? "N" : "S";
    const R = flip ? "S" : "N";
    const lc = flip ? RED : BLUE;
    const rc = flip ? BLUE : RED;
    return (
      <g>
        <rect x={104} y={y + 36} width={120} height={36} rx={6} fill={NAIL} stroke={INK} strokeWidth={2} />
        <Coil x0={112} x1={216} cy={y + 54} n={8} r={24} />
        <circle cx={78} cy={y + 54} r={18} fill={lc} stroke={INK} strokeWidth={2} />
        <text x={78} y={y + 61} textAnchor="middle" fontSize={20} fontWeight={900} fill="#fff">{L}</text>
        <circle cx={250} cy={y + 54} r={18} fill={rc} stroke={INK} strokeWidth={2} />
        <text x={250} y={y + 61} textAnchor="middle" fontSize={20} fontWeight={900} fill="#fff">{R}</text>
        {/* 電流 */}
        {flip ? <Arrow from={[216, y + 100]} to={[112, y + 100]} color={GREEN} width={4} /> : <Arrow from={[112, y + 100]} to={[216, y + 100]} color={GREEN} width={4} />}
        <T x={164} y={y + 124} size={16} color={GREEN}>でんりゅうの むき</T>
        <T x={334} y={y + 100} size={16} anchor="end" color={RED}>あかい ほうが N</T>
        {/* 方位じしん */}
        <circle cx={306} cy={y + 54} r={22} fill="#fff" stroke={INK} strokeWidth={2} />
        <path d={flip ? `M306 ${y + 54} L288 ${y + 54}` : `M306 ${y + 54} L324 ${y + 54}`} stroke={RED} strokeWidth={7} strokeLinecap="round" />
        <path d={flip ? `M306 ${y + 54} L322 ${y + 54}` : `M306 ${y + 54} L290 ${y + 54}`} stroke={BLUE} strokeWidth={7} strokeLinecap="round" />
      </g>
    );
  };
  return (
    <Pict w={340} h={316} label="電流の向きを反対にすると、電磁石のN極とS極が入れかわり、方位じしんのはりも反対を向く。" caption={caption}>
      {panel(6, false)}
      <line x1={10} y1={160} x2={330} y2={160} stroke={SOFT} strokeWidth={1.5} strokeDasharray="4 4" />
      {panel(166, true)}
      <T x={306} y={24} size={16}>はり</T>
      <T x={306} y={190} size={16}>はり</T>
    </Pict>
  );
}

/** まき数と クリップの 数(れい) */
function DenjiMaki({ caption }: P) {
  const side = (x: number, n: number, clips: number, label: string) => (
    <g>
      <T x={x + 76} y={26} size={17}>{label}</T>
      <path d={`M${x} 74 L${x - 12} 74`} stroke="#c9702b" strokeWidth={4} />
      <rect x={x} y={68} width={152} height={14} rx={4} fill={NAIL} stroke={INK} strokeWidth={2} />
      <Coil x0={x + 16} x1={x + 120} cy={75} n={n} r={20} />
      {Array.from({ length: clips }, (_, i) => (
        <rect key={i} x={x + 86 + (i % 5) * 12} y={106 + Math.floor(i / 5) * 22} width={10} height={18} rx={5} fill="none" stroke="#7a8095" strokeWidth={2.2} transform={`rotate(${(i % 2) * 14 - 7} ${x + 91 + (i % 5) * 12} ${115 + Math.floor(i / 5) * 22})`} />
      ))}
      <T x={x + 76} y={178} size={16} color={RED}>{`クリップ ${clips}こ`}</T>
    </g>
  );
  return (
    <Pict w={340} h={226} label="コイルのまき数を50回から100回にふやすと、くっつくクリップの数がふえる(実験の例)。" caption={caption}>
      {side(6, 5, 5, "まきすう 50かい")}
      <line x1={170} y1={10} x2={170} y2={196} stroke={SOFT} strokeWidth={1.5} strokeDasharray="4 4" />
      {side(182, 10, 10, "まきすう 100かい")}
      <T x={170} y={214} size={16}>(じっけんの れい)</T>
    </Pict>
  );
}

/** 小さな 電じしゃくと クリップ(スイッチ いれる / きる) */
function DenjiClip({ caption }: P) {
  const clip = (x: number, y: number, rot = 0) => (
    <rect x={x - 5} y={y - 10} width={10} height={20} rx={5} fill="none" stroke="#7a8095" strokeWidth={2.4} transform={`rotate(${rot} ${x} ${y})`} />
  );
  const magnet = (x: number) => (
    <g>
      <rect x={x - 80} y={50} width={160} height={10} fill="#8c93b8" stroke={INK} strokeWidth={2} />
      <rect x={x - 8} y={60} width={16} height={72} rx={4} fill={NAIL} stroke={INK} strokeWidth={2} />
      <g stroke="#c9702b" strokeWidth={4} strokeLinecap="round">
        {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${x - 13} ${66 + i * 10} L${x + 13} ${72 + i * 10}`} />)}
      </g>
    </g>
  );
  return (
    <Pict w={340} h={250} label="小さな電磁石の絵。スイッチを入れて電流を流すと、先にクリップがくっつく。スイッチを切ると、クリップは落ちる。" caption={caption}>
      {magnet(86)}
      {magnet(254)}
      {/* 入れる: クリップが くっつく */}
      {clip(86, 144, 0)}{clip(86, 164, 8)}{clip(86, 184, -8)}
      {/* 切る: 落ちた */}
      {clip(222, 214, 70)}{clip(250, 220, 100)}{clip(280, 214, 80)}
      <line x1={0} y1={232} x2={340} y2={232} stroke={GROUND} strokeWidth={6} />
      <T x={86} y={20} size={17} color={GREEN}>スイッチを いれる</T>
      <T x={254} y={20} size={17} color={RED}>スイッチを きる</T>
      <T x={86} y={39} size={16}>クリップが くっつく</T>
      <T x={254} y={39} size={16}>クリップが おちる</T>
      <Tag x={8} y={110} to={[76, 98]} anchor="start" size={17}>コイル</Tag>
      <line x1={170} y1={14} x2={170} y2={236} stroke={SOFT} strokeWidth={1.5} strokeDasharray="4 4" />
    </Pict>
  );
}

/** クレーンの 電じしゃく */
function DenjiCrane({ caption }: P) {
  const scraps = (x: number, y: number) => (
    <g fill="#8a8a95" stroke={INK} strokeWidth={1.6}>
      <path d={`M${x - 36} ${y} l12 -2 l6 10 l-12 6 z`} />
      <path d={`M${x - 14} ${y} l14 -2 l4 12 l-14 4 z`} />
      <path d={`M${x + 10} ${y} l12 0 l6 10 l-14 4 z`} />
      <path d={`M${x - 24} ${y + 12} l12 -2 l4 10 l-12 4 z`} />
      <path d={`M${x + 2} ${y + 14} l12 -2 l4 10 l-12 4 z`} />
    </g>
  );
  return (
    <Pict w={340} h={250} label="クレーンの電磁石。スイッチを入れると鉄くずがくっつき、切るとはなれて落ちる。" caption={caption}>
      <line x1={0} y1={222} x2={340} y2={222} stroke={GROUND} strokeWidth={8} />
      {[86, 254].map((x, i) => (
        <g key={x}>
          <line x1={x} y1={0} x2={x} y2={52} stroke={INK} strokeWidth={3} />
          <rect x={x - 44} y={52} width={88} height={30} rx={6} fill="#4a5a8a" stroke={INK} strokeWidth={2.5} />
        </g>
      ))}
      {scraps(86, 88)}
      {scraps(254, 198)}
      {[[238, 142], [270, 160], [250, 120]].map(([x, y], i) => <path key={i} d={`M${x} ${y} l10 -2 l5 8 l-10 5 z`} fill="#8a8a95" stroke={INK} strokeWidth={1.4} opacity={0.8} />)}
      <T x={86} y={150} size={17} color={GREEN}>スイッチを いれる</T>
      <T x={86} y={172} size={16}>くっつく</T>
      <T x={254} y={36} size={17} color={RED}>スイッチを きる</T>
      <T x={254} y={244} size={16}>はなれて おちる</T>
      <Tag x={8} y={32} to={[50, 66]} anchor="start">でんじしゃく</Tag>
      <Tag x={136} y={120} to={[112, 104]} anchor="start" size={16}>てつくず</Tag>
    </Pict>
  );
}

/* ================= 花から 実へ ================= */

function Petals({ cx, cy, s = 1, fill = "#ffd54a" }: { cx: number; cy: number; s?: number; fill?: string }) {
  return (
    <path
      d={`M${cx} ${cy} Q${cx - 52 * s} ${cy - 10 * s} ${cx - 58 * s} ${cy - 62 * s} Q${cx - 28 * s} ${cy - 40 * s} ${cx} ${cy - 40 * s} Q${cx + 28 * s} ${cy - 40 * s} ${cx + 58 * s} ${cy - 62 * s} Q${cx + 52 * s} ${cy - 10 * s} ${cx} ${cy} Z`}
      fill={fill}
      stroke={INK}
      strokeWidth={2}
      strokeLinejoin="round"
    />
  );
}

/** 花の つくり(たてに 切った 絵) */
function HanaTsukuri({ caption }: P) {
  const anther = (x: number, y: number) => (
    <g>
      <ellipse cx={x} cy={y} rx={7} ry={10} fill="#f5b82e" stroke={INK} strokeWidth={1.6} />
      <circle cx={x - 3} cy={y - 14} r={2.2} fill="#f5b82e" /><circle cx={x + 4} cy={y - 16} r={2.2} fill="#f5b82e" />
    </g>
  );
  return (
    <Pict w={340} h={326} label="アサガオの花を縦に切った絵。花びら、おしべ(先に花粉)、めしべ(先がねばねば)、めしべのもと(あとで実になる)、がく。" caption={caption}>
      <Petals cx={170} cy={224} s={1.55} fill="#e8a2ff" />
      {/* おしべ */}
      <g stroke="#9bd17a" strokeWidth={3} fill="none">
        <path d="M158 214 Q140 170 138 120" /><path d="M164 214 Q154 170 152 114" /><path d="M182 214 Q192 170 196 114" /><path d="M188 214 Q206 170 210 120" />
      </g>
      {anther(138, 112)}{anther(152, 104)}{anther(196, 104)}{anther(210, 112)}
      {/* めしべ */}
      <path d="M170 226 L170 96" stroke="#7cc65a" strokeWidth={9} strokeLinecap="round" />
      <circle cx={170} cy={86} r={11} fill="#ffe08a" stroke={INK} strokeWidth={2} />
      <ellipse cx={170} cy={212} rx={17} ry={22} fill="#7cc65a" stroke={INK} strokeWidth={2} />
      {/* がく */}
      <path d="M130 244 Q170 220 210 244 Q170 272 130 244 Z" fill="#3f9e5a" stroke={INK} strokeWidth={2} />
      <Tag x={8} y={60} to={[92, 150]} anchor="start">はなびら</Tag>
      <Tag x={8} y={108} to={[130, 112]} anchor="start" hi>おしべ</Tag>
      <T x={8} y={128} size={16} anchor="start">さきに かふん</T>
      <Tag x={214} y={40} to={[178, 80]} anchor="start" hi>めしべ</Tag>
      <T x={214} y={60} size={16} anchor="start">さきが ねばねば</T>
      <Tag x={208} y={192} to={[184, 208]} anchor="start" size={17} hi>めしべの もと</Tag>
      <T x={212} y={212} size={16} anchor="start">あとで みに なる</T>
      <Tag x={218} y={284} to={[196, 252]} anchor="start">がく</Tag>
      <T x={170} y={304} size={16}>アサガオの はな</T>
      <T x={170} y={322} size={16}>(1つの はなに おしべと めしべ)</T>
    </Pict>
  );
}

/** かぼちゃの おばなと めばな */
function HanaKabocha({ caption }: P) {
  return (
    <Pict w={340} h={290} label="かぼちゃのおばなは、おしべだけがある。めばなは、めしべがあり、花の下に小さな実がついている。" caption={caption}>
      <T x={86} y={26} size={17}>おばな</T>
      <T x={254} y={26} size={17}>めばな</T>
      {/* おばな */}
      <path d="M86 270 L86 150" stroke="#5cae5c" strokeWidth={6} strokeLinecap="round" />
      <Petals cx={86} cy={150} s={1.1} />
      <path d="M86 150 L86 96" stroke="#e3b63a" strokeWidth={7} strokeLinecap="round" />
      <ellipse cx={86} cy={90} rx={11} ry={9} fill="#f5b82e" stroke={INK} strokeWidth={1.6} />
      {/* めばな */}
      <path d="M254 270 L254 186" stroke="#5cae5c" strokeWidth={9} strokeLinecap="round" />
      <ellipse cx={254} cy={166} rx={22} ry={26} fill="#7cc65a" stroke={INK} strokeWidth={2} />
      <Petals cx={254} cy={150} s={1.1} />
      <path d="M254 150 L254 104" stroke="#7cc65a" strokeWidth={8} strokeLinecap="round" />
      <path d="M240 98 Q254 86 268 98" fill="#ffe08a" stroke={INK} strokeWidth={2} />
      <Tag x={8} y={70} to={[78, 88]} anchor="start" hi>おしべ</Tag>
      <T x={86} y={286} size={16}>みは できない</T>
      <Tag x={270} y={70} to={[262, 96]} anchor="start" hi>めしべ</Tag>
      <Tag x={250} y={240} to={[262, 178]} anchor="start" hi>ちいさな み</Tag>
    </Pict>
  );
}

/** ふくろを かぶせる 実験 */
function HanaJikken({ caption }: P) {
  return (
    <Pict w={340} h={340} label="ふくろをかぶせたままの花は実にならず、ふくろをとって花粉をつけた花は実ができる。" caption={caption}>
      <T x={86} y={22} size={16}>めばなに ふくろを</T>
      <T x={86} y={42} size={16}>かぶせた まま</T>
      <T x={254} y={22} size={16}>ふくろを とって</T>
      <T x={254} y={42} size={16}>かふんを つける</T>
      {/* 左上: ふくろ */}
      <path d="M86 170 L86 108" stroke="#5cae5c" strokeWidth={5} strokeLinecap="round" />
      <ellipse cx={86} cy={138} rx={9} ry={12} fill="#7cc65a" stroke={INK} strokeWidth={1.5} />
      <Petals cx={86} cy={116} s={0.55} />
      <path d="M50 58 L122 58 L130 124 L42 124 Z" fill="#fff" stroke={SOFT} strokeWidth={2} opacity={0.75} />
      <path d="M72 124 L100 124" stroke={RED} strokeWidth={4} />
      {/* 右上: 花粉を つける */}
      <path d="M254 170 L254 108" stroke="#5cae5c" strokeWidth={5} strokeLinecap="round" />
      <ellipse cx={254} cy={138} rx={9} ry={12} fill="#7cc65a" stroke={INK} strokeWidth={1.5} />
      <Petals cx={254} cy={116} s={0.7} />
      <path d="M254 88 L254 80" stroke="#7cc65a" strokeWidth={5} />
      <line x1={300} y1={60} x2={262} y2={84} stroke="#8a6a3c" strokeWidth={4} strokeLinecap="round" />
      <circle cx={262} cy={84} r={6} fill="#f5b82e" stroke={INK} strokeWidth={1.2} />
      <line x1={10} y1={186} x2={330} y2={186} stroke={SOFT} strokeWidth={1.5} strokeDasharray="4 4" />
      <T x={170} y={210} size={17}>すうじつ あと</T>
      {/* 左下: かれる */}
      <path d="M86 306 L86 244" stroke="#5cae5c" strokeWidth={5} strokeLinecap="round" />
      <path d="M86 244 Q70 252 70 270 Q80 262 90 256 Z" fill="#a8855a" stroke={INK} strokeWidth={1.6} />
      <T x={86} y={332} size={17} color={RED}>みに ならない</T>
      {/* 右下: 実 */}
      <path d="M254 306 L254 244" stroke="#5cae5c" strokeWidth={5} strokeLinecap="round" />
      <ellipse cx={254} cy={256} rx={22} ry={26} fill="#7cc65a" stroke={INK} strokeWidth={2.2} />
      <T x={254} y={332} size={17} color={GREEN}>みが できた</T>
    </Pict>
  );
}

/** ミツバチが 花粉を はこぶ */
function HanaHachi({ caption }: P) {
  return (
    <Pict w={340} h={250} label="ミツバチが花のみつをすうとき、体に花粉がつく。その花粉を、つぎの花のめしべへ運ぶ。" caption={caption}>
      {/* 花1 */}
      <path d="M70 230 L70 150" stroke="#5cae5c" strokeWidth={6} strokeLinecap="round" />
      <Petals cx={70} cy={150} s={0.9} fill="#ffd54a" />
      <path d="M70 150 L70 112" stroke="#e8e0a0" strokeWidth={5} />
      <circle cx={64} cy={108} r={4} fill="#f5b82e" /><circle cx={76} cy={106} r={4} fill="#f5b82e" />
      {/* 花2 */}
      <path d="M270 230 L270 150" stroke="#5cae5c" strokeWidth={6} strokeLinecap="round" />
      <Petals cx={270} cy={150} s={0.9} fill="#ffd54a" />
      <path d="M270 150 L270 108" stroke="#7cc65a" strokeWidth={6} strokeLinecap="round" />
      <circle cx={270} cy={102} r={7} fill="#ffe08a" stroke={INK} strokeWidth={1.6} />
      {/* ハチ */}
      <ellipse cx={168} cy={70} rx={30} ry={18} fill="#ffe14a" stroke={INK} strokeWidth={2.2} />
      <path d="M156 54 L156 86 M170 52 L170 88 M184 54 L184 86" stroke={INK} strokeWidth={5} />
      <circle cx={140} cy={70} r={10} fill="#5a4a2a" stroke={INK} strokeWidth={2} />
      <ellipse cx={164} cy={44} rx={18} ry={10} fill="#e9f5ff" stroke={SOFT} strokeWidth={1.6} opacity={0.9} />
      <ellipse cx={178} cy={42} rx={16} ry={9} fill="#e9f5ff" stroke={SOFT} strokeWidth={1.6} opacity={0.9} />
      <circle cx={160} cy={90} r={4} fill="#f5b82e" /><circle cx={172} cy={92} r={4} fill="#f5b82e" /><circle cx={184} cy={90} r={4} fill="#f5b82e" />
      <Arrow from={[100, 120]} to={[130, 84]} color={BLUE} width={3} />
      <Arrow from={[204, 84]} to={[248, 100]} color={BLUE} width={3} />
      <Tag x={8} y={30} to={[64, 104]} anchor="start" hi>かふん</Tag>
      <Tag x={134} y={186} to={[172, 94]} anchor="start" hi>からだに ついた</Tag>
      <T x={134} y={206} size={16} anchor="start" color={RED}>かふん</T>
      <Tag x={284} y={60} to={[272, 98]} anchor="start">めしべ</Tag>
      <T x={70} y={246} size={16}>みつを すう</T>
    </Pict>
  );
}


/** へんせい風(日本の 上の 高い空で 西から 東へ ふく 強い風) */
function TenkiHensei({ caption }: P) {
  const cloud = (cx: number, cy: number, o: number) => (
    <g fill="#fff" stroke={SOFT} strokeWidth={1.5} opacity={o}>
      <ellipse cx={cx} cy={cy} rx={26} ry={14} /><ellipse cx={cx - 15} cy={cy + 6} rx={17} ry={10} /><ellipse cx={cx + 15} cy={cy + 6} rx={18} ry={10} />
    </g>
  );
  return (
    <Pict w={340} h={236} label="日本の上の高い空で、いつも西から東へ強い風(へんせい風)がふいている。雲はその風の中にあって、風に流されて西から東へ動く。" caption={caption}>
      <rect x={0} y={0} width={340} height={236} rx={8} fill="#e6f3ff" />
      <T x={170} y={26} size={16}>たかい そらの つよい かぜ</T>
      <rect x={8} y={40} width={324} height={102} rx={46} fill="#cfe3ff" stroke={BLUE} strokeWidth={2} strokeDasharray="6 5" />
      <Arrow from={[24, 58]} to={[312, 58]} color={BLUE} width={4} />
      <Arrow from={[24, 126]} to={[312, 126]} color={BLUE} width={4} />
      {cloud(66, 94, 0.4)}
      {cloud(160, 94, 0.7)}
      {cloud(254, 94, 1)}
      <Arrow from={[96, 98]} to={[130, 98]} color={RED} width={3} />
      <Arrow from={[190, 98]} to={[224, 98]} color={RED} width={3} />
      <path d="M0 200 L340 200 L340 236 L0 236 Z" fill="#8bc66f" stroke={INK} strokeWidth={1.8} />
      <T x={30} y={224} size={17}>にし</T>
      <T x={310} y={224} size={17}>ひがし</T>
      <T x={170} y={224} size={16}>ちじょう</T>
      <Tag x={296} y={172} to={[270, 108]} anchor="middle" size={16}>くも</Tag>
      <T x={140} y={172} size={16} color={RED}>くもは かぜに ながされる</T>
    </Pict>
  );
}

/** とける量には 限りが ある */
function TokekataGen({ caption }: P) {
  const box = (x: number, n: number, extra: number, _no: string, label: string) => (
    <g>
      <Beaker x={x} w={90} top={44} bottom={150} water={70}>
        {Array.from({ length: n }, (_, i) => (
          <circle key={i} cx={x + 14 + (i % 4) * 20 + ((i * 7) % 5)} cy={84 + Math.floor(i / 4) * 16} r={2.4} fill="#5a7bd6" />
        ))}
        {Array.from({ length: extra }, (_, i) => (
          <circle key={`e${i}`} cx={x + 14 + i * 12} cy={142 - (i % 2) * 7} r={5.5} fill="#fff" stroke={SOFT} strokeWidth={1.5} />
        ))}
      </Beaker>
      <T x={x + 45} y={176} size={16}>{label}</T>
    </g>
  );
  return (
    <Pict w={340} h={236} label="食塩をだんだんふやして水に入れた3つのビーカー。1つめと2つめは全部とけた。3つめは入れすぎて、とけ残りが底にたまった。" caption={caption}>
      {box(10, 3, 0, "1", "すこし")}
      {box(125, 8, 0, "2", "もっと")}
      {box(240, 8, 6, "3", "いれすぎ")}
      <Tag x={190} y={222} to={[262, 144]} anchor="start" hi>とけのこり</Tag>
    </Pict>
  );
}

/** 電流の まわりに じしゃくの 力 */
function DenjiChikara({ caption }: P) {
  const ring = (cx: number, cy: number, op: number) => (
    <g fill="none" stroke={BLUE} strokeWidth={2.2} opacity={op}>
      <circle cx={cx} cy={cy} r={14} /><circle cx={cx} cy={cy} r={26} />
    </g>
  );
  return (
    <Pict w={340} h={244} label="どう線1本をはしから見た絵。電流を流すと、まわりに小さな磁石の力ができる。ぐるぐるまくと、その力がかさなって強くなる。" caption={caption}>
      <T x={72} y={22} size={16}>どうせん 1ぽんを</T>
      <T x={72} y={42} size={16}>はしから みた</T>
      <T x={246} y={22} size={16}>ぐるぐる まいた</T>
      <T x={246} y={42} size={16}>どうせんを みた</T>
      {ring(72, 90, 0.7)}
      <circle cx={72} cy={90} r={6} fill="#c9702b" stroke={INK} strokeWidth={1.5} />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>{ring(190 + i * 24, 90, 0.38)}<circle cx={190 + i * 24} cy={90} r={5} fill="#c9702b" stroke={INK} strokeWidth={1.5} /></g>
      ))}
      <T x={72} y={158} size={16}>ちからは</T>
      <T x={72} y={178} size={16}>ちいさい</T>
      <T x={246} y={158} size={16} color={RED}>ちからが</T>
      <T x={246} y={178} size={16} color={RED}>かさなって つよい</T>
      <line x1={140} y1={20} x2={140} y2={196} stroke={SOFT} strokeWidth={1.5} strokeDasharray="4 4" />
      <T x={170} y={212} size={16} color={BLUE}>あおい わ = じしゃくの ちから</T>
      <T x={170} y={234} size={16} color="#c9702b">だいだいの まる = どうせん</T>
    </Pict>
  );
}

export const E5 = {
  "tenki-sora10": TenkiSora10,
  "tenki-kumo3": TenkiKumo3,
  "tenki-kumo2": TenkiKumo2,
  "tenki-hensei": TenkiHensei,
  "tokekata-gen": TokekataGen,
  "denji-chikara": DenjiChikara,
  "hatsuga-mame": HatsugaMame,
  "hatsuga-mizu": hMizu,
  "hatsuga-kuuki": hKuuki,
  "hatsuga-ondo": hOndo,
  "hatsuga-hikari": hHikari,
  "hatsuga-tsuchi": hTsuchi,
  "hatsuga-nikkou": hNikkou,
  "hatsuga-hiryou": hHiryou,
  "hatsuga-youso": HatsugaYouso,
  "hatsuga-shiboru": HatsugaShiboru,
  "medaka-osumesu": MedakaOsuMesu,
  "medaka-jusei": MedakaJusei,
  "medaka-kenbikyo": MedakaKenbikyo,
  "medaka-tamago": MedakaTamago,
  "medaka-ko": MedakaKo,
  "hito-onaka": HitoOnaka,
  "hito-koukan": HitoKoukan,
  "hito-sodachi": HitoSodachi,
  "hito-hikaku": HitoHikaku,
  "mizu-kawa": MizuKawa,
  "mizu-jouge": MizuJouge,
  "mizu-ishi": MizuIshi,
  "mizu-magari": MizuMagari,
  "mizu-teibou": MizuTeibou,
  "mizu-zousui": MizuZousui,
  "furiko-na": FurikoNa,
  "furiko-naga": FurikoNaga,
  "furiko-habaga": FurikoHabaga,
  "furiko-ouhuku": FurikoOuhuku,
  "furiko-nagasa": FurikoNagasa,
  "furiko-buranko": FurikoBuranko,
  "tokekata-tsubu": TokekataTsubu,
  "tokekata-myouban": TokekataMyouban,
  "tokekata-hiyasu": TokekataHiyasu,
  "tokekata-jouhatsu": TokekataJouhatsu,
  "tokekata-roka": TokekataRoka,
  "denji-coil": DenjiCoil,
  "denji-kyoku": DenjiKyoku,
  "denji-maki": DenjiMaki,
  "denji-clip": DenjiClip,
  "denji-crane": DenjiCrane,
  "hana-tsukuri": HanaTsukuri,
  "hana-kabocha": HanaKabocha,
  "hana-jikken": HanaJikken,
  "hana-hachi": HanaHachi,
};
