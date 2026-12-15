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

/** 名前の 札(字は 16) */
function Tag(p: Parameters<typeof KitTag>[0]) {
  return <KitTag size={16} {...p} />;
}

/* ================= 天気の へんか ================= */

/** 空を 10に わけて 雲の 量を 見る */
function TenkiSora10({ caption }: P) {
  const row = (y: number, n: number, label: string) => (
    <g>
      <T x={170} y={y - 10} size={16}>{label}</T>
      {Array.from({ length: 10 }, (_, i) => (
        <g key={i}>
          <rect x={30 + i * 28} y={y} width={28} height={36} fill={i < n ? "#eceef5" : SKY} stroke={INK} strokeWidth={1.5} />
          {i < n && <ellipse cx={44 + i * 28} cy={y + 18} rx={10} ry={7} fill="#fff" stroke={SOFT} strokeWidth={1.2} />}
        </g>
      ))}
    </g>
  );
  return (
    <Pict w={340} h={206} label="空ぜんたいを10に分けて、雲が3つぶんなら晴れ、9つぶんならくもり。" caption={caption}>
      <T x={170} y={20} size={16}>そらぜんたいを 10に わける</T>
      {row(56, 3, "くもが 3つぶん → はれ")}
      {row(130, 9, "くもが 9つぶん → くもり")}
      <T x={170} y={198} size={16}>0〜8つぶんは はれ、9と 10は くもり</T>
    </Pict>
  );
}

const TenkiKumo3 = (p: P) => <TenkiKumo {...p} />;
const TenkiKumo2 = (p: P) => <TenkiKumo {...p} hide3 />;

/** 3日分の 雲画像(日本の 上を 雲が 西から 東へ) */
function TenkiKumo({ caption, hide3 }: P & { hide3?: boolean }) {
  const days = [
    { cx: 20, cloud: [28, 66], w: "はれ", d: "1にちめ" },
    { cx: 126, cloud: [52, 58], w: "くもり", d: "2にちめ" },
    { cx: 232, cloud: [68, 50], w: "あめ", d: "3にちめ" },
  ];
  return (
    <Pict w={340} h={286} label="3日分の雲の写真。雲のかたまりが、日本の上を西から東へ動いて、日野原市の上に来る。" caption={caption}>
      {days.map((d, di) => (
        <g key={d.d} transform={`translate(${d.cx} 30)`}>
          <rect width={96} height={110} rx={8} fill="#bfe0ff" stroke={INK} strokeWidth={2} />
          <path d="M8 86 L22 82 L32 74 L48 68 L62 58 L74 46 L84 34 L90 40 L84 58 L72 72 L56 84 L38 92 L18 96 Z" fill="#e5d7a8" stroke={INK} strokeWidth={1.6} />
          {!(hide3 && di === 2) && (
            <g fill="#fff" stroke={SOFT} strokeWidth={1.4}>
              <ellipse cx={d.cloud[0]} cy={d.cloud[1]} rx={22} ry={13} />
              <ellipse cx={d.cloud[0] - 12} cy={d.cloud[1] + 6} rx={14} ry={9} />
              <ellipse cx={d.cloud[0] + 13} cy={d.cloud[1] + 6} rx={15} ry={9} />
            </g>
          )}
          {hide3 && di === 2 && <T x={48} y={64} size={40} color={SOFT}>?</T>}
          <path d="M78 36 l5 8 l-10 0 z" fill={RED} stroke={INK} strokeWidth={1.2} />
          <T x={48} y={130} size={16}>{d.d}</T>
          <T x={48} y={152} size={16} color={RED}>{hide3 && di === 2 ? "?" : d.w}</T>
        </g>
      ))}
      <Arrow from={[48, 212]} to={[292, 212]} color={BLUE} width={4} />
      <T x={34} y={238} size={17}>にし</T>
      <T x={304} y={238} size={17}>ひがし</T>
      <T x={170} y={238} size={16}>くもは にしから ひがしへ</T>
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

type Dish = { name: string[]; water: "dry" | "damp" | "deep"; box?: boolean; temp?: string; sprout: boolean };

function DishPanel({ x, s }: { x: number; s: Dish }) {
  const seedY = s.water === "deep" ? 150 : 112;
  return (
    <g>
      {s.name.map((t, i) => (
        <T key={i} x={x} y={24 + i * 20} size={16}>{t}</T>
      ))}
      {/* 入れもの */}
      <path d={`M${x - 58} 104 L${x - 52} 176 L${x + 52} 176 L${x + 58} 104`} fill="#f4f8ff" stroke={INK} strokeWidth={2} />
      <rect x={x - 52} y={s.water === "deep" ? 130 : 118} width={104} height={s.water === "deep" ? 46 : 58} fill={s.water === "dry" ? "#fff6df" : "#e3eef7"} />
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
  const half = (x: number, after: boolean) => (
    <g>
      <ellipse cx={x} cy={106} rx={64} ry={40} fill="#b9743f" stroke={INK} strokeWidth={2} />
      <ellipse cx={x} cy={106} rx={55} ry={31} fill={after ? "#3b2a8a" : "#f8edc9"} stroke={INK} strokeWidth={1.5} />
    </g>
  );
  return (
    <Pict w={340} h={196} label="種を半分に切って、ヨウ素液をかける前は黄白色、かけたあとは子葉が青むらさき色になる。" caption={caption}>
      <T x={86} y={22} size={16}>ヨウそえきを</T>
      <T x={86} y={42} size={16}>かける まえ</T>
      <T x={254} y={22} size={16}>ヨウそえきを</T>
      <T x={254} y={42} size={16}>かけた あと</T>
      {half(86, false)}
      {half(254, true)}
      <T x={86} y={174} size={16}>うすい きいろ</T>
      <T x={254} y={174} size={16} color="#3b2a8a">あおむらさき</T>
      <line x1={170} y1={14} x2={170} y2={186} stroke={SOFT} strokeWidth={1.5} strokeDasharray="4 4" />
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
          <ellipse cx={128} cy={cy + 6} rx={44} ry={24} fill={body} stroke={INK} strokeWidth={2} />
          {[[110, 12], [124, 18], [138, 12], [118, 24], [132, 26]].map(([x, dy], i) => (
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
  return (
    <Pict w={340} h={350} label="メダカの卵の中の変化。うんですぐ、約4日め(目ができる)、約6日め(心臓が動き血が流れる)、約11日め(子メダカがかえる)。" caption={caption}>
      {pos.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={R} fill="#fdf3d2" stroke={INK} strokeWidth={2.5} />)}
      {/* うんですぐ */}
      <ellipse cx={pos[0][0]} cy={pos[0][1] - 8} rx={20} ry={12} fill="#f1e6a8" stroke={SOFT} strokeWidth={1.6} />
      <circle cx={pos[0][0] - 18} cy={pos[0][1] + 20} r={5} fill="#f5c14a" /><circle cx={pos[0][0] + 12} cy={pos[0][1] + 24} r={6} fill="#f5c14a" />
      {/* 4日め: 目 */}
      <path d={`M${pos[1][0] - 22} ${pos[1][1] + 18} Q${pos[1][0]} ${pos[1][1] - 40} ${pos[1][0] + 24} ${pos[1][1] + 14}`} fill="none" stroke="#a88a4a" strokeWidth={13} strokeLinecap="round" />
      <circle cx={pos[1][0] - 17} cy={pos[1][1] - 8} r={6} fill={INK} /><circle cx={pos[1][0] - 3} cy={pos[1][1] - 16} r={6} fill={INK} />
      {/* 6日め: 心臓・血 */}
      <path d={`M${pos[2][0] - 24} ${pos[2][1] + 18} Q${pos[2][0]} ${pos[2][1] - 44} ${pos[2][0] + 26} ${pos[2][1] + 10}`} fill="none" stroke="#a88a4a" strokeWidth={14} strokeLinecap="round" />
      <circle cx={pos[2][0] - 18} cy={pos[2][1] - 8} r={6} fill={INK} />
      <circle cx={pos[2][0] - 2} cy={pos[2][1] + 10} r={7} fill={RED} />
      <path d={`M${pos[2][0] + 4} ${pos[2][1] + 6} Q${pos[2][0] + 16} ${pos[2][1] - 12} ${pos[2][0] + 20} ${pos[2][1] + 12}`} fill="none" stroke={RED} strokeWidth={2.5} />
      {/* 11日め */}
      <path d={`M${pos[3][0] - 28} ${pos[3][1] + 10} Q${pos[3][0] - 14} ${pos[3][1] - 34} ${pos[3][0] + 14} ${pos[3][1] - 28} Q${pos[3][0] + 34} ${pos[3][1] - 16} ${pos[3][0] + 22} ${pos[3][1] + 22}`} fill="none" stroke="#a88a4a" strokeWidth={15} strokeLinecap="round" />
      <circle cx={pos[3][0] - 14} cy={pos[3][1] - 22} r={7} fill={INK} />
      <T x={pos[0][0]} y={pos[0][1] + 74} size={16}>1 うんだ すぐ</T>
      <T x={pos[1][0]} y={pos[1][1] + 74} size={16}>2 やく 4にち</T>
      <T x={pos[2][0]} y={pos[2][1] + 74} size={16}>3 やく 6にち</T>
      <T x={pos[3][0]} y={pos[3][1] + 74} size={16}>4 やく 11にち</T>
      <Tag x={pos[1][0] - 70} y={pos[1][1] - 54} to={[pos[1][0] - 12, pos[1][1] - 12]} anchor="middle">め</Tag>
      <Tag x={pos[2][0] + 56} y={pos[2][1] - 50} to={[pos[2][0] - 2, pos[2][1] + 10]} anchor="middle" hi>しんぞう</Tag>
      <Tag x={pos[2][0] - 40} y={pos[2][1] - 52} to={[pos[2][0] + 14, pos[2][1] + 8]} anchor="middle">ちの みち</Tag>
      <Tag x={pos[3][0] + 6} y={pos[3][1] - 56} to={[pos[3][0] - 10, pos[3][1] - 24]} anchor="middle">かえる</Tag>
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
  const row = (y: number, title: string, size: string, hint: string, shape: ReactNode) => (
    <g>
      <rect x={6} y={y} width={328} height={100} rx={10} fill="#fff" stroke={SOFT} strokeWidth={1.6} />
      {shape}
      <T x={128} y={y + 32} size={17} anchor="start">{title}</T>
      <T x={128} y={y + 60} size={17} anchor="start" color={RED}>{size}</T>
      <T x={128} y={y + 86} size={16} anchor="start">{hint}</T>
    </g>
  );
  const baby = (cx: number, cy: number, k: number) => (
    <g transform={`translate(${cx} ${cy}) scale(${k})`}>
      <circle cx={-10} cy={4} r={12} fill="#ffd9b8" stroke={INK} strokeWidth={2 / k} />
      <path d="M2 6 Q26 -4 22 18 Q14 30 -6 22" fill="#ffd9b8" stroke={INK} strokeWidth={2 / k} />
    </g>
  );
  return (
    <Pict w={340} h={430} label="受精卵(0.1mm)、4週(約5mm)、24週(約30cm)、38週(約50cm)の大きさ。" caption={caption}>
      {row(6, "じゅせいらん", "やく 0.1mm", "かみの毛の ふとさ", <circle cx={60} cy={56} r={1.8} fill={INK} />)}
      {row(112, "やく 4しゅう", "やく 5mm", "こめ1つぶ ぐらい", <g><ellipse cx={40} cy={166} rx={20} ry={9} fill="#f3efe0" stroke={INK} strokeWidth={1.5} /><circle cx={86} cy={164} r={5} fill="#ffd9b8" stroke={INK} strokeWidth={1.2} /></g>)}
      {row(218, "やく 24しゅう", "やく 30cm", "ペットボトル(2L)", <g><rect x={18} y={234} width={26} height={70} rx={9} fill="#dff1ff" stroke={INK} strokeWidth={1.8} />{baby(84, 268, 1.3)}</g>)}
      {row(324, "やく 38しゅう", "やく 50cm・3kg", "うまれる ころ", <g>{baby(62, 358, 1.8)}</g>)}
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
      <path d="M0 252 L0 190 Q70 170 130 210 L130 252 Z" fill="#b8a574" opacity={0.6} />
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
      <T x={252} y={190} size={16}>かりゅう</T>
      <T x={318} y={200} size={16}>うみ</T>
      <Tag x={6} y={140} to={[78, 72]} anchor="start" hi>しんしょく(けずる)</Tag>
      <Tag x={6} y={214} to={[158, 134]} anchor="start" hi>うんぱん(はこぶ)</Tag>
      <Tag x={120} y={240} to={[262, 160]} anchor="start" hi>たいせき(つもる)</Tag>
    </Pict>
  );
}

/** 上流と 下流: たにの 形と 石 */
function MizuJouge({ caption }: P) {
  return (
    <Pict w={340} h={236} label="上流はV字の谷で、大きくて角ばった石がある。下流は広い川原があり、小さくて丸い石がある。" caption={caption}>
      <T x={85} y={22} size={16}>じょうりゅう</T>
      <T x={255} y={22} size={16}>かりゅう</T>
      <path d="M6 40 L84 170 L162 40 L162 190 L6 190 Z" fill="#cdb98a" stroke={INK} strokeWidth={2} />
      <path d="M62 140 L84 170 L106 140 Z" fill="#8ec5ff" stroke={BLUE} strokeWidth={1.5} />
      <path d="M18 70 l10 -4 l6 8 l-8 7 l-10 -3 z M128 74 l9 -3 l5 8 l-9 5 z M70 152 l10 -6 l8 6 l-3 10 l-12 0 z" fill="#8a8a95" stroke={INK} strokeWidth={1.5} />
      <path d="M176 70 L210 150 L304 150 L334 70 L334 190 L176 190 Z" fill="#cdb98a" stroke={INK} strokeWidth={2} />
      <path d="M262 150 L304 150 L322 108 Q290 128 262 130 Z" fill="#8ec5ff" opacity={0.9} stroke={BLUE} strokeWidth={1.5} />
      {[[216, 144], [228, 146], [240, 143], [222, 136], [236, 135], [250, 146], [256, 140]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={4} fill="#8a8a95" stroke={INK} strokeWidth={1.2} />
      ))}
      <Tag x={10} y={214} to={[84, 168]} anchor="start">Vの かたちの たに</Tag>
      <Tag x={10} y={116} to={[28, 78]} anchor="start" size={16}>かどばった いし</Tag>
      <Tag x={192} y={214} to={[232, 146]} anchor="start">ひろい かわら</Tag>
      <Tag x={236} y={100} to={[250, 144]} anchor="start" size={16}>まるい いし</Tag>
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

/** ていぼう */
function MizuTeibou({ caption }: P) {
  return (
    <Pict w={340} h={200} label="川の両がわに土を高くもったていぼうが、大雨で水がふえても水をせきとめる。" caption={caption}>
      <path d="M0 80 L48 80 L100 140 L240 140 L292 80 L340 80 L340 200 L0 200 Z" fill="#cdb98a" stroke={INK} strokeWidth={2} />
      <path d="M0 80 L48 80 L66 104 L0 104 Z M340 80 L292 80 L274 104 L340 104 Z" fill="#6bbf6f" opacity={0.85} />
      <path d="M100 140 L240 140 L232 156 L108 156 Z" fill="#8ec5ff" stroke={BLUE} strokeWidth={1.5} />
      <path d="M62 100 L86 124 L254 124 L278 100 L240 62 L100 62 Z" fill="#8ec5ff" opacity={0.0} />
      <path d="M72 112 L254 112" stroke={BLUE} strokeWidth={2} strokeDasharray="6 5" />
      <Tag x={104} y={36} to={[52, 78]} anchor="start">ていぼう</Tag>
      <Tag x={190} y={36} to={[290, 78]} anchor="start">ていぼう</Tag>
      <T x={170} y={134} size={16} color={BLUE}>おおあめの ときの みずの たかさ</T>
      <T x={170} y={184} size={16}>ふだんの みず</T>
    </Pict>
  );
}

/* ================= ふりこの きまり ================= */

const FurikoNaga = (p: P) => <FurikoNa {...p} focus="naga" />;
const FurikoHabaga = (p: P) => <FurikoNa {...p} focus="habaga" />;
const FurikoOuhuku = (p: P) => <FurikoNa {...p} focus="ouhuku" />;

/** ふりこの ながさ・ふれはば・1おうふく */
function FurikoNa({ caption, focus }: P & { focus?: "naga" | "habaga" | "ouhuku" }) {
  const cl = (k: "naga" | "habaga" | "ouhuku", on: string) => (!focus || focus === k ? on : SOFT);
  const P0: [number, number] = [170, 28];
  return (
    <Pict w={340} h={250} label="ふりこの絵。ささえる所からおもりの真ん中までがふりこの長さ。真ん中の位置からはしまでの角がふれはば。はしから、反対のはしまでいって、もとにもどるまでが1往復。" caption={caption}>
      <rect x={104} y={14} width={132} height={10} rx={3} fill="#8a6a3c" stroke={INK} strokeWidth={2} />
      {/* はしの 位置(うすく) */}
      <line x1={170} y1={28} x2={84} y2={151} stroke={SOFT} strokeWidth={2} strokeDasharray="5 4" />
      <line x1={170} y1={28} x2={256} y2={151} stroke={SOFT} strokeWidth={2} strokeDasharray="5 4" />
      <circle cx={84} cy={151} r={13} fill="none" stroke={SOFT} strokeWidth={2} strokeDasharray="4 3" />
      <circle cx={256} cy={151} r={13} fill="none" stroke={SOFT} strokeWidth={2} strokeDasharray="4 3" />
      {/* 1往復の 通り道 */}
      <path d="M72 167 A170 170 0 0 0 268 167" fill="none" stroke={cl("ouhuku", BLUE)} strokeWidth={3} />
      <Arrow from={[253, 177]} to={[268, 167]} color={cl("ouhuku", BLUE)} width={3} />
      <Arrow from={[87, 177]} to={[72, 167]} color={cl("ouhuku", BLUE)} width={3} />
      {/* ふりこ */}
      <line x1={P0[0]} y1={P0[1]} x2={170} y2={178} stroke={INK} strokeWidth={2.5} />
      <circle cx={170} cy={178} r={16} fill="#6c7aa8" stroke={INK} strokeWidth={2.5} />
      <circle cx={170} cy={28} r={4} fill={INK} />
      {/* 長さ */}
      <path d="M152 28 L152 178 M146 28 L158 28 M146 178 L158 178" stroke={cl("naga", RED)} strokeWidth={2.2} fill="none" />
      {/* ふれはば */}
      <path d="M170 84 A56 56 0 0 0 202 74" fill="none" stroke={cl("habaga", RED)} strokeWidth={2.5} />
      <Tag x={244} y={96} to={[193, 84]} anchor="start" hi={!focus || focus === "habaga"}>ふれはば</Tag>
      <Tag x={8} y={64} to={[150, 64]} anchor="start" hi={!focus || focus === "naga"}>ふりこの ながさ</Tag>
      <Tag x={8} y={38} to={[104, 22]} anchor="start" size={16}>ささえる ところ</Tag>
      <Tag x={222} y={206} to={[182, 188]} anchor="start" size={16}>おもり</Tag>
      <T x={170} y={218} size={16} color={cl("ouhuku", BLUE)}>1おうふく</T>
      <T x={170} y={238} size={16}>はしから はしへ いって もどる</T>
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
    <Pict w={340} h={250} label="同じふれはばでふらせたとき、長いふりこは、通る道が長い。短いふりこは、通る道が短い。" caption={caption}>
      {one(86, 70, a, GREEN)}
      {one(254, 130, b, RED)}
      <T x={86} y={196} size={16}>ながさ みじかい</T>
      <T x={254} y={196} size={16}>ながさ ながい</T>
      <T x={86} y={218} size={16} color={GREEN}>とおる みちが みじかい</T>
      <T x={254} y={218} size={16} color={RED}>とおる みちが ながい</T>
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
      <Tag x={20} y={216} to={[134, 210]} anchor="start" hi>さきを かべに つける</Tag>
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
      <Tag x={92} y={168} to={[132, cy + 6]} anchor="start" hi>てっしん</Tag>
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
    <Pict w={340} h={300} label="花を縦に切った絵。花びら、おしべ(先に花粉)、めしべ(先がねばねば)、めしべのもと(あとで実になる)、がく。" caption={caption}>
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
      <T x={86} y={22} size={16}>ふくろを</T>
      <T x={86} y={42} size={16}>かぶせた まま</T>
      <T x={254} y={22} size={16}>ふくろを とって</T>
      <T x={254} y={42} size={16}>かふんを つける</T>
      {/* 左上: ふくろ */}
      <path d="M86 170 L86 108" stroke="#5cae5c" strokeWidth={5} strokeLinecap="round" />
      <Petals cx={86} cy={116} s={0.55} />
      <path d="M50 58 L122 58 L130 124 L42 124 Z" fill="#fff" stroke={SOFT} strokeWidth={2} opacity={0.75} />
      <path d="M72 124 L100 124" stroke={RED} strokeWidth={4} />
      {/* 右上: 花粉を つける */}
      <path d="M254 170 L254 108" stroke="#5cae5c" strokeWidth={5} strokeLinecap="round" />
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
  return (
    <Pict w={340} h={220} label="日本の上の高い空で、いつも西から東へ強い風がふいている。雲はその風に流される。" caption={caption}>
      <rect x={0} y={0} width={340} height={220} rx={8} fill="#e6f3ff" />
      <path d="M70 200 L110 186 L150 176 L200 168 L238 160 L262 150 L262 200 Z" fill="#e5d7a8" stroke={INK} strokeWidth={1.8} />
      <path d="M20 200 L70 200" stroke={BLUE} strokeWidth={4} />
      <g stroke={BLUE} strokeWidth={5} strokeLinecap="round" fill="none">
        <path d="M16 54 H250" /><path d="M16 90 H250" />
      </g>
      <Arrow from={[236, 54]} to={[318, 54]} color={BLUE} width={5} />
      <Arrow from={[236, 90]} to={[318, 90]} color={BLUE} width={5} />
      <g fill="#fff" stroke={SOFT} strokeWidth={1.5}>
        <ellipse cx={76} cy={122} rx={24} ry={13} /><ellipse cx={64} cy={128} rx={16} ry={9} /><ellipse cx={90} cy={128} rx={16} ry={9} />
      </g>
      <Arrow from={[110, 124]} to={[170, 124]} color={RED} width={4} />
      <T x={170} y={28} size={16}>うえの たかい そらの つよい かぜ</T>
      <T x={30} y={216} size={16} anchor="start">にし</T>
      <T x={310} y={216} size={16} anchor="end">ひがし</T>
      <Tag x={100} y={160} to={[78, 134]} anchor="start" size={16}>くも</Tag>
    </Pict>
  );
}

/** とける量には 限りが ある */
function TokekataGen({ caption }: P) {
  const box = (x: number, n: number, extra: number, no: string, label: string) => (
    <g>
      <T x={x + 45} y={26} size={17}>{no}</T>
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
    <Pict w={340} h={220} label="どう線1本に電流を流すと、まわりに小さな磁石の力ができる。ぐるぐるまくと、その力がかさなって強くなる。" caption={caption}>
      <T x={72} y={24} size={16}>どうせん 1ぽん</T>
      <T x={246} y={24} size={16}>ぐるぐる まく</T>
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
  "hatsuga-nikkou": hNikkou,
  "hatsuga-hiryou": hHiryou,
  "hatsuga-youso": HatsugaYouso,
  "hatsuga-shiboru": HatsugaShiboru,
  "medaka-osumesu": MedakaOsuMesu,
  "medaka-tamago": MedakaTamago,
  "medaka-ko": MedakaKo,
  "hito-onaka": HitoOnaka,
  "hito-koukan": HitoKoukan,
  "hito-sodachi": HitoSodachi,
  "mizu-kawa": MizuKawa,
  "mizu-jouge": MizuJouge,
  "mizu-ishi": MizuIshi,
  "mizu-magari": MizuMagari,
  "mizu-teibou": MizuTeibou,
  "furiko-na": FurikoNa,
  "furiko-naga": FurikoNaga,
  "furiko-habaga": FurikoHabaga,
  "furiko-ouhuku": FurikoOuhuku,
  "furiko-nagasa": FurikoNagasa,
  "furiko-buranko": FurikoBuranko,
  "tokekata-tsubu": TokekataTsubu,
  "tokekata-roka": TokekataRoka,
  "denji-coil": DenjiCoil,
  "denji-kyoku": DenjiKyoku,
  "denji-maki": DenjiMaki,
  "denji-crane": DenjiCrane,
  "hana-tsukuri": HanaTsukuri,
  "hana-kabocha": HanaKabocha,
  "hana-jikken": HanaJikken,
  "hana-hachi": HanaHachi,
};
