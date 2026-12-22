import type { ReactNode } from "react";
import { Pict, Tag as KitTag, Arrow, INK, SOFT, RED, BLUE, GREEN, YELLOW, SKY, GROUND } from "./kit";

/* 4年 理科の 名前を指した絵。id は「単元-何の絵か」。書き方は e3.tsx と kit.tsx を見る */

/** 名前札(字は 16) */
function T(p: Parameters<typeof KitTag>[0]) {
  return <KitTag size={17} {...p} />;
}

const BROWN = "#8a6a3a";
const ORANGE = "#e8893a";
const PINK = "#f6a9c0";
const WATER = "#bfe3ff";
const STEEL = "#c9cfdc";
const WARM = "#ffd9d2";

/** 名前札のない、ふつうの 字 */
function Tx({ x, y, children, anchor = "start", size = 15, fill = INK }: { x: number; y: number; children: ReactNode; anchor?: "start" | "middle" | "end"; size?: number; fill?: string }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={900} fill={fill} stroke="#fff" strokeWidth={4} paintOrder="stroke">
      {children}
    </text>
  );
}

/** テントウムシ */
function Ladybug({ x, y, r = 6 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <ellipse cx={x} cy={y} rx={r} ry={r * 0.85} fill={RED} stroke={INK} strokeWidth={1.2} />
      <circle cx={x - r * 0.35} cy={y - r * 0.2} r={r * 0.2} fill={INK} />
      <circle cx={x + r * 0.35} cy={y + r * 0.2} r={r * 0.2} fill={INK} />
    </g>
  );
}

/** 月。lit は 光る 側(right=ふえていく月、left=かけていく月)、f は 光る 割合(0〜1) */
function Moon({ cx, cy, r, lit, f }: { cx: number; cy: number; r: number; lit: "right" | "left"; f: number }) {
  const rx = Math.abs(1 - 2 * f) * r;
  const inner = f < 0.5 ? 0 : 1;
  const d = f <= 0 ? "" : `M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${rx} ${r} 0 0 ${inner} 0 ${-r}Z`;
  return (
    <g transform={`translate(${cx},${cy})${lit === "left" ? " scale(-1,1)" : ""}`}>
      <circle r={r} fill="#3b4067" stroke={INK} strokeWidth={1.5} />
      {f >= 1 ? <circle r={r} fill="#fff3b0" /> : d && <path d={d} fill="#fff3b0" />}
      <circle r={r} fill="none" stroke={INK} strokeWidth={1.5} />
    </g>
  );
}

/* ================= きせつと 生きもの ================= */

/** チョウ */
function Chou({ x, y, r = 8 }: { x: number; y: number; r?: number }) {
  return (
    <g stroke={INK} strokeWidth={1.2}>
      <ellipse cx={x - r * 0.6} cy={y - r * 0.2} rx={r * 0.6} ry={r * 0.75} fill="#fff" />
      <ellipse cx={x + r * 0.6} cy={y - r * 0.2} rx={r * 0.6} ry={r * 0.75} fill="#fff" />
      <path d={`M${x} ${y - r * 0.6}V${y + r * 0.7}`} strokeWidth={2.4} strokeLinecap="round" />
    </g>
  );
}

/** アリ */
function Ari({ x, y, r = 7 }: { x: number; y: number; r?: number }) {
  return (
    <g stroke={INK} strokeWidth={1.2} strokeLinecap="round" fill={INK}>
      <path d={`M${x - r * 0.5} ${y}v${r * 0.8}M${x} ${y}v${r * 0.8}M${x + r * 0.5} ${y}v${r * 0.8}`} />
      <circle cx={x - r * 0.9} cy={y} r={r * 0.4} />
      <circle cx={x} cy={y} r={r * 0.3} />
      <ellipse cx={x + r * 0.9} cy={y} rx={r * 0.55} ry={r * 0.42} />
    </g>
  );
}

/** きせつの 絵に かく 虫の しゅるい */
const MUSHI = { ten: Ladybug, chou: Chou, ari: Ari };
type Mushi = [keyof typeof MUSHI, number, number];

/** 同じ サクラの木の 4つの きせつ。気温と 見つけた 虫の 数(暑い夏に テントウムシは へるので、1しゅるいに しない) */
function KisetsuYonkisetsu({ caption }: { caption?: string }) {
  const P: { x: number; y: number; name: string; ond: string; crown: string; bugs: Mushi[]; bud: boolean }[] = [
    { x: 10, y: 8, name: "はる", ond: "15ど", crown: PINK, bugs: [["ten", 60, 58], ["chou", 134, 72]], bud: false },
    { x: 180, y: 8, name: "なつ", ond: "28ど", crown: "#4caf6a", bugs: [["chou", 26, 62], ["chou", 136, 52], ["ari", 34, 112], ["ari", 60, 112], ["ari", 116, 112]], bud: false },
    { x: 10, y: 178, name: "あき", ond: "12ど", crown: ORANGE, bugs: [["ari", 116, 112]], bud: false },
    { x: 180, y: 178, name: "ふゆ", ond: "3ど", crown: "", bugs: [], bud: true },
  ];
  return (
    <Pict w={350} h={348} label="同じ サクラの 木の 春・夏・秋・冬。気温が 高い 夏は 見つかる 虫が 多く、冬は 見えない。冬の えだには めが ついて いる。" caption={caption}>
      {P.map((p) => (
        <g key={p.name} transform={`translate(${p.x},${p.y})`}>
          <rect width={160} height={160} rx={10} fill={SKY} stroke={SOFT} strokeWidth={1.5} />
          <rect y={104} width={160} height={56} fill={GROUND} />
          <rect x={72} y={52} width={14} height={54} fill={BROWN} />
          {p.crown ? (
            <g fill={p.crown}>
              <circle cx={79} cy={44} r={24} /><circle cx={58} cy={58} r={16} /><circle cx={100} cy={58} r={16} />
            </g>
          ) : (
            <g stroke={BROWN} strokeWidth={3} strokeLinecap="round" fill="none">
              <path d="M79 54L58 30M79 54L100 30M79 54V24M68 40L54 44M90 40L106 44" />
            </g>
          )}
          {p.bud && <g fill="#7a4a2a" stroke={INK} strokeWidth={1}><ellipse cx={58} cy={28} rx={4} ry={7} /><ellipse cx={100} cy={28} rx={4} ry={7} /><ellipse cx={79} cy={22} rx={4} ry={7} /><ellipse cx={54} cy={44} rx={4} ry={6} /><ellipse cx={106} cy={44} rx={4} ry={6} /></g>}
          {p.bud && <T x={118} y={62} to={[102, 32]} hi>め</T>}
          <Tx x={8} y={22} size={17}>{p.name}  {p.ond}</Tx>
          {p.bugs.map(([name, bx, by], i) => {
            const M = MUSHI[name];
            return <M key={i} x={bx} y={by} />;
          })}
          <Tx x={80} y={140} anchor="middle" size={17}>むし {p.bugs.length}ひき</Tx>
        </g>
      ))}
    </Pict>
  );
}

/** 冬の 生きものの すごす 場所(断面) */
function KisetsuFuyugoshi({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={260} label="冬、カマキリは えだの たまご、テントウムシは おちばの 下、カエルは 土の 中で すごす。" caption={caption}>
      <rect width={340} height={118} fill={SKY} />
      <rect y={118} width={340} height={142} fill="#b88a5a" />
      <path d="M0 118H340" stroke={BROWN} strokeWidth={3} />
      {/* 木 */}
      <g stroke={BROWN} strokeWidth={9} strokeLinecap="round" fill="none"><path d="M290 118V40M290 70L250 52" /></g>
      <ellipse cx={250} cy={52} rx={9} ry={13} fill="#c9a36a" stroke={INK} strokeWidth={2} transform="rotate(-25 250 52)" />
      {/* おちば */}
      <g stroke={INK} strokeWidth={1.2}>
        <ellipse cx={40} cy={116} rx={26} ry={8} fill={ORANGE} /><ellipse cx={82} cy={114} rx={28} ry={8} fill="#c2692a" /><ellipse cx={122} cy={116} rx={24} ry={8} fill="#d9a03a" />
      </g>
      <Ladybug x={60} y={132} r={7} /><Ladybug x={96} y={134} r={7} />
      {/* カエル */}
      <ellipse cx={200} cy={205} rx={30} ry={17} fill="#6aa84f" stroke={INK} strokeWidth={2} />
      <circle cx={188} cy={190} r={6} fill="#6aa84f" stroke={INK} strokeWidth={2} /><circle cx={212} cy={190} r={6} fill="#6aa84f" stroke={INK} strokeWidth={2} />
      <path d="M184 190h8M208 190h8" stroke={INK} strokeWidth={2} />
      <T x={14} y={28} to={[246, 48]} hi>えだの たまご(カマキリ)</T>
      <T x={14} y={168} to={[70, 134]} hi>おちばの した(テントウムシ)</T>
      <T x={96} y={246} to={[190, 212]} hi>つちの なか(カエル)</T>
    </Pict>
  );
}

/** 冬の め と 春の 花・葉 */
function KisetsuFuyume({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={200} label="冬の サクラの えだには め が ついて いて、春に 花や 葉に なる。" caption={caption}>
      {[0, 175].map((ox, i) => (
        <g key={i} transform={`translate(${ox},0)`}>
          <rect x={6} y={6} width={158} height={188} rx={10} fill={SKY} stroke={SOFT} strokeWidth={1.5} />
          <Tx x={85} y={30} anchor="middle" size={17}>{i === 0 ? "ふゆ" : "はる"}</Tx>
          <path d="M14 170Q70 120 156 70" stroke={BROWN} strokeWidth={7} fill="none" strokeLinecap="round" />
          <path d="M70 134Q80 100 100 90" stroke={BROWN} strokeWidth={5} fill="none" strokeLinecap="round" />
          {i === 0 ? (
            <g fill="#7a4a2a" stroke={INK} strokeWidth={1.2}>
              <ellipse cx={100} cy={87} rx={5} ry={9} transform="rotate(40 100 87)" /><ellipse cx={140} cy={80} rx={5} ry={9} transform="rotate(40 140 80)" /><ellipse cx={46} cy={150} rx={5} ry={9} transform="rotate(40 46 150)" />
            </g>
          ) : (
            <g stroke={INK} strokeWidth={1}>
              <circle cx={100} cy={87} r={11} fill={PINK} /><circle cx={140} cy={80} r={11} fill={PINK} /><circle cx={46} cy={150} r={11} fill={PINK} />
              <ellipse cx={118} cy={104} rx={11} ry={6} fill="#4caf6a" /><ellipse cx={62} cy={132} rx={11} ry={6} fill="#4caf6a" />
            </g>
          )}
          {i === 0 ? <T x={20} y={110} to={[98, 90]} hi>め</T> : <T x={20} y={110} to={[98, 90]} hi>はな</T>}
        </g>
      ))}
    </Pict>
  );
}

/* ================= 天気と 1日の 気おん ================= */

function TenkiTaiyou({ caption }: { caption?: string }) {
  const X = [6, 130, 254];
  return (
    <Pict w={360} h={236} label="日光が 地面に あたり、地面が あたたまり、そのあと 地面が 空気を あたためる。12時、1時、2時の じゅんに 気温が 上がる。" caption={caption}>
      {X.map((x, i) => (
        <g key={i} transform={`translate(${x},6)`}>
          <rect width={100} height={150} rx={8} fill={SKY} stroke={SOFT} strokeWidth={1.5} />
          <rect y={104} width={100} height={46} fill={i >= 1 ? "#d9a070" : GROUND} />
          {i === 0 && <g><circle cx={30} cy={28} r={16} fill={YELLOW} stroke={INK} strokeWidth={1.5} /><path d="M44 38L80 98M52 30L90 88M40 46L68 100" stroke={YELLOW} strokeWidth={4} strokeLinecap="round" /></g>}
          {i === 1 && <g stroke={RED} strokeWidth={3} strokeLinecap="round" fill="none"><path d="M20 98q5-6 0-12M48 98q5-6 0-12M76 98q5-6 0-12" /></g>}
          {i === 2 && <g stroke={RED} strokeWidth={3.5} strokeLinecap="round" fill="none"><path d="M22 98V50M50 98V40M78 98V54" /><path d="M16 58l6-10 6 10M44 48l6-10 6 10M72 62l6-10 6 10" /><rect x={6} y={14} width={88} height={24} rx={6} fill={WARM} stroke="none" /></g>}
          <Tx x={50} y={176} anchor="middle" size={17}>{["ひかりが", "じめんが", "くうきが"][i]}</Tx>
          <Tx x={50} y={196} anchor="middle" size={17}>{["あたる", "あたたまる", "あたたまる"][i]}</Tx>
          <Tx x={50} y={222} anchor="middle" size={17} fill={RED}>{["12じ", "1じ", "2じ"][i]}</Tx>
        </g>
      ))}
      <Arrow from={[110, 80]} to={[126, 80]} color={INK} width={4} />
      <Arrow from={[234, 80]} to={[250, 80]} color={INK} width={4} />
    </Pict>
  );
}

/** 晴れと 雨の 気温を 1つの グラフに かさねる */
function TenkiKurabe({ caption }: { caption?: string }) {
  const hours = ["6じ", "8じ", "10じ", "12じ", "14じ", "16じ", "18じ"];
  const sun = [12, 16, 21, 25, 27, 26, 22];
  const rain = [15, 15, 16, 16, 17, 16, 15];
  const X = (i: number) => 66 + i * 45;
  const Y = (v: number) => 200 - (v - 10) * 8.5;
  const pts = (a: number[]) => a.map((v, i) => `${X(i)},${Y(v)}`).join(" ");
  return (
    <Pict w={360} h={264} label="晴れの 日と 雨の 日の 気温を 1つの グラフに かさねた もの。晴れの 日は 朝は ひくく 昼すぎに 27度まで 上がり、雨の 日は 15度から 17度で ほとんど かわらない。" caption={caption}>
      {[10, 15, 20, 25, 30].map((v) => (
        <g key={v}>
          <line x1={58} y1={Y(v)} x2={350} y2={Y(v)} stroke="#d9dcec" strokeWidth={1.5} />
          <Tx x={50} y={Y(v) + 6} anchor="end" size={17}>{String(v)}</Tx>
        </g>
      ))}
      <Tx x={4} y={18} size={17}>(ど)</Tx>
      <polyline points={pts(rain)} fill="none" stroke={BLUE} strokeWidth={4} strokeLinejoin="round" />
      {rain.map((v, i) => <circle key={i} cx={X(i)} cy={Y(v)} r={4.5} fill={BLUE} stroke="#fff" strokeWidth={1.5} />)}
      <polyline points={pts(sun)} fill="none" stroke={RED} strokeWidth={4} strokeLinejoin="round" />
      {sun.map((v, i) => <circle key={i} cx={X(i)} cy={Y(v)} r={4.5} fill={RED} stroke="#fff" strokeWidth={1.5} />)}
      <Tx x={X(4)} y={Y(27) - 12} anchor="middle" size={17} fill={RED}>27ど</Tx>
      {hours.map((h, i) => <Tx key={h} x={X(i)} y={226} anchor="middle" size={17}>{h}</Tx>)}
      <T x={72} y={52} to={[X(2), Y(21)]} hi>はれの ひ</T>
      <T x={150} y={196} to={[X(3), Y(16)]}>あめの ひ</T>
      <Tx x={X(4)} y={252} anchor="middle" size={17}>14じ = ごご 2じ</Tx>
    </Pict>
  );
}

/** 百葉箱 */
function TenkiHyakuyobako({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={250} label="百葉箱。地面から 1.2〜1.5m の 高さに ある 白い 箱で、中に 温度計が 入って いる。" caption={caption}>
      <rect width={340} height={250} fill={SKY} />
      <rect y={210} width={340} height={40} fill="#8bc47a" />
      <g stroke={INK} strokeWidth={2} fill="#fff">
        <path d="M120 120L108 210M220 120L232 210" strokeWidth={6} stroke={BROWN} />
        <rect x={100} y={50} width={140} height={78} rx={4} />
        <path d="M100 66H240M100 82H240M100 98H240M100 114H240" strokeWidth={1.5} />
        <path d="M96 50L170 28L244 50Z" fill="#e8e8f0" />
      </g>
      {/* 中の 温度計 */}
      <rect x={160} y={74} width={22} height={44} rx={3} fill="#fff" stroke={RED} strokeWidth={2} />
      <path d="M171 80V108" stroke={RED} strokeWidth={4} />
      <g stroke={INK} strokeWidth={2}><path d="M326 100V210" /><path d="M318 100h16M318 210h16" /></g>
      <T x={20} y={30} to={[130, 66]} hi>ひゃくようばこ</T>
      <T x={20} y={150} to={[160, 100]}>おんどけい</T>
      <Tx x={318} y={160} anchor="end" size={17}>1.2〜1.5m</Tx>
    </Pict>
  );
}

/* ================= 体の ほねと きん肉 ================= */

/** うで(横から)。肩が 左、ひじが まんなか。bent=ひじを 曲げて こぶしが 上。ちぢんだ きんにくは ふとく 濃く、ゆるんだ きんにくは 細く うすい */
function Arm({ bent, oy = 0 }: { bent: boolean; oy?: number }) {
  const hand: [number, number] = bent ? [170, 22] : [290, 100];
  const skin = `M50 100H170L${hand[0]} ${hand[1]}`;
  const bone = (a: [number, number], b: [number, number]) => (
    <g strokeLinecap="round">
      <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={INK} strokeWidth={14} />
      <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#f5ecd2" strokeWidth={9} />
    </g>
  );
  const biceps = bent
    ? { d: "M68 96C92 56 142 52 168 74C148 86 104 100 68 96Z", c: RED, o: 1 }
    : { d: "M68 96C100 86 160 86 196 98C160 102 100 102 68 96Z", c: "#e9a0a0", o: 0.85 };
  const triceps = bent
    ? { d: "M70 104C100 114 146 114 172 104C146 110 100 110 70 104Z", c: "#9db8ff", o: 0.85 }
    : { d: "M70 104C96 142 146 142 174 104C146 114 96 114 70 104Z", c: BLUE, o: 1 };
  return (
    <g transform={`translate(0,${oy})`}>
      <path d={skin} fill="none" stroke={INK} strokeWidth={76} strokeLinecap="round" strokeLinejoin="round" />
      <path d={skin} fill="none" stroke="#ffe3cc" strokeWidth={72} strokeLinecap="round" strokeLinejoin="round" />
      {bone([50, 100], [170, 100])}
      {bone([170, 100], hand)}
      <path d={biceps.d} fill={biceps.c} opacity={biceps.o} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <path d={triceps.d} fill={triceps.c} opacity={triceps.o} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <circle cx={170} cy={100} r={11} fill={YELLOW} stroke={INK} strokeWidth={2} />
    </g>
  );
}

/** うでの 中: ほね・かんせつ・2つの きんにく の 名前。きんにくの はしは ほねに ついて いる */
function KaradaUde({ caption }: { caption?: string }) {
  return (
    <Pict w={360} h={226} label="ひじを 曲げた うでの 中。上と 下の ほねが ひじの かんせつで つながり、うちがわの きんにく(ちからこぶ)は、かんせつを またいで 下の ほねに ついて いる。" caption={caption}>
      <Arm bent oy={40} />
      <T x={8} y={26} to={[112, 104]} hi>うちがわの きんにく</T>
      <T x={218} y={104} to={[168, 112]} hi>ほねを ひっぱる</T>
      <T x={218} y={64} to={[170, 74]}>ほね</T>
      <T x={218} y={172} to={[179, 144]} hi>かんせつ</T>
      <T x={8} y={214} to={[100, 158]}>そとがわの きんにく</T>
      <T x={218} y={206} to={[110, 142]}>ほね</T>
    </Pict>
  );
}

/** 曲げる・のばす で ちぢむ きんにく */
function KaradaMagenobi({ caption }: { caption?: string }) {
  return (
    <Pict w={360} h={346} label="うでを 曲げると うちがわの きんにくが ちぢんで 太く なり、のばすと そとがわの きんにくが ちぢんで 太く なる。" caption={caption}>
      <Tx x={8} y={24} size={17}>まげる</Tx>
      <Arm bent oy={20} />
      <T x={218} y={120} to={[130, 100]} hi>ちぢむ</T>
      <Tx x={8} y={190} size={17}>のばす</Tx>
      <Arm bent={false} oy={186} />
      <T x={218} y={338} to={[130, 318]} hi>ちぢむ</T>
    </Pict>
  );
}

/** 全身の ほねと、まもられる もの */
function KaradaZenshin({ caption }: { caption?: string }) {
  return (
    <Pict w={360} h={300} label="頭の 骨は のうを、ろっ骨は しんぞうを まもっている。" caption={caption}>
      <g stroke={INK} strokeWidth={2} fill="#f5ecd2" strokeLinecap="round">
        <path d="M180 76V176" strokeWidth={9} />
        <path d="M148 88Q180 78 212 88" fill="none" strokeWidth={5} />
        <ellipse cx={180} cy={190} rx={30} ry={14} />
        <path d="M144 90L136 178M216 90L224 178" fill="none" strokeWidth={11} />
        <path d="M168 200L160 290M192 200L200 290" fill="none" strokeWidth={13} />
        <circle cx={180} cy={48} r={28} />
        <ellipse cx={180} cy={118} rx={36} ry={40} fill="#fff" />
        <path d="M146 100H214M144 116H216M146 132H214" fill="none" />
      </g>
      <g stroke="#f5ecd2" strokeWidth={6} strokeLinecap="round" fill="none"><path d="M144 90L136 178M216 90L224 178" /><path d="M168 200L160 290M192 200L200 290" strokeWidth={8} /></g>
      <ellipse cx={180} cy={44} rx={19} ry={15} fill={PINK} stroke={INK} strokeWidth={1.5} />
      <path d="M180 138C160 124 162 106 172 106C177 106 180 110 180 112C180 110 183 106 188 106C198 106 200 124 180 138Z" fill={RED} stroke={INK} strokeWidth={1.5} />
      <T x={246} y={34} to={[206, 40]}>あたまの ほね</T>
      <T x={10} y={44} to={[168, 44]} hi>のう</T>
      <T x={252} y={116} to={[216, 112]}>ろっこつ</T>
      <T x={10} y={150} to={[174, 120]} hi>しんぞう</T>
    </Pict>
  );
}

/* ================= 電気の はたらき ================= */

/** かん電池(よこ向き)。+ は ふつう 右。flip で 左 */
function Cell({ x, y, w = 40, flip }: { x: number; y: number; w?: number; flip?: boolean }) {
  return (
    <g>
      <rect x={x} y={y - 12} width={w} height={24} rx={3} fill={YELLOW} stroke={INK} strokeWidth={2} />
      <rect x={flip ? x - 6 : x + w} y={y - 6} width={6} height={12} fill={STEEL} stroke={INK} strokeWidth={1.5} />
      <text x={flip ? x + 10 : x + w - 10} y={y + 5} fontSize={17} fontWeight={900} fill={INK} textAnchor="middle">+</text>
      <text x={flip ? x + w - 10 : x + 10} y={y + 5} fontSize={17} fontWeight={900} fill={INK} textAnchor="middle">−</text>
    </g>
  );
}

/** ちょくれつ と へいれつ の つなぎ方 */
function DenryuuTsunagikata({ caption }: { caption?: string }) {
  const W = { stroke: INK, strokeWidth: 3, fill: "none", strokeLinecap: "round" as const };
  return (
    <Pict w={350} h={250} label="電池2この つなぎ方。ちょくれつは 電池を 1れつに つなぎ、へいれつは +どうし、−どうしを つなぐ。" caption={caption}>
      <g>
        <Tx x={88} y={22} anchor="middle" size={17}>ちょくれつ</Tx>
        <path {...W} d="M20 54H30M76 54H92M138 54H152V150H104M70 150H20V54" />
        <Cell x={30} y={54} /><Cell x={92} y={54} />
        <circle cx={87} cy={150} r={17} fill="#d8dcea" stroke={INK} strokeWidth={2} />
        <Tx x={87} y={156} anchor="middle" size={17}>M</Tx>
        <Arrow from={[152, 92]} to={[152, 118]} />
        <Arrow from={[20, 118]} to={[20, 92]} />
        <Tx x={88} y={100} anchor="middle" size={17} fill={BLUE}>でんりゅう</Tx>
        <Tx x={88} y={204} anchor="middle" size={17}>+と−を</Tx>
        <Tx x={88} y={224} anchor="middle" size={17}>つぎつぎに つなぐ</Tx>
      </g>
      <g transform="translate(185,0)">
        <Tx x={78} y={22} anchor="middle" size={17}>へいれつ</Tx>
        <path {...W} d="M20 44V150H60M94 150H135V44M20 44H34M80 44H135M20 84H34M80 84H135" />
        <Cell x={34} y={44} /><Cell x={34} y={84} />
        <circle cx={77} cy={150} r={17} fill="#d8dcea" stroke={INK} strokeWidth={2} />
        <Tx x={77} y={156} anchor="middle" size={17}>M</Tx>
        <Arrow from={[135, 104]} to={[135, 128]} />
        <Arrow from={[20, 128]} to={[20, 104]} />
        <Tx x={78} y={118} anchor="middle" size={17} fill={BLUE}>でんりゅう</Tx>
        <Tx x={78} y={204} anchor="middle" size={17}>+どうし −どうしを</Tx>
        <Tx x={78} y={224} anchor="middle" size={17}>まとめて つなぐ</Tx>
      </g>
    </Pict>
  );
}

/** 電池の 向きを 反対に: 電流の 向きと モーターの 回る 向きが ともに 反対 */
function DenryuuHantai({ caption }: { caption?: string }) {
  const W = { stroke: INK, strokeWidth: 3, fill: "none", strokeLinecap: "round" as const };
  const Motor = ({ cx, cy, cw }: { cx: number; cy: number; cw: boolean }) => {
    const r = 30;
    const [a0, a1] = cw ? [200, 340] : [340, 200];
    const P = (d: number): [number, number] => [cx + r * Math.cos((d * Math.PI) / 180), cy + r * Math.sin((d * Math.PI) / 180)];
    const p0 = P(a0);
    const p1 = P(a1);
    const t = (a1 * Math.PI) / 180;
    const dir: [number, number] = cw ? [-Math.sin(t), Math.cos(t)] : [Math.sin(t), -Math.cos(t)];
    const tip: [number, number] = [p1[0] + dir[0] * 6, p1[1] + dir[1] * 6];
    return (
      <g>
        <circle cx={cx} cy={cy} r={18} fill="#d8dcea" stroke={INK} strokeWidth={2} />
        <Tx x={cx} y={cy + 6} anchor="middle" size={17}>M</Tx>
        <path d={`M${p0[0]} ${p0[1]}A${r} ${r} 0 0 ${cw ? 1 : 0} ${p1[0]} ${p1[1]}`} fill="none" stroke={RED} strokeWidth={4} strokeLinecap="round" />
        <Arrow from={p1} to={tip} color={RED} width={4} />
      </g>
    );
  };
  const Panel = ({ ox, flip }: { ox: number; flip: boolean }) => (
    <g transform={`translate(${ox},0)`}>
      <path {...W} d={flip ? "M20 70H44M100 70H155V160H114M68 160H20V70" : "M20 70H50M106 70H155V160H114M68 160H20V70"} />
      <Cell x={50} y={70} w={50} flip={flip} />
      <Motor cx={91} cy={160} cw={!flip} />
      {flip ? (
        <g><Arrow from={[155, 128]} to={[155, 104]} color={BLUE} /><Arrow from={[20, 104]} to={[20, 128]} color={BLUE} /></g>
      ) : (
        <g><Arrow from={[155, 104]} to={[155, 128]} color={BLUE} /><Arrow from={[20, 128]} to={[20, 104]} color={BLUE} /></g>
      )}
    </g>
  );
  return (
    <Pict w={360} h={290} label="電池の 向きを 反対に した 絵。左は もとの 向き、右は 電池を 反対に した とき。電流の 向きも、モーターの 回る 向きも 反対に なる。" caption={caption}>
      <Tx x={92} y={26} anchor="middle" size={17}>もとの むき</Tx>
      <Tx x={272} y={26} anchor="middle" size={17}>でんちを はんたい</Tx>
      {Panel({ ox: 4, flip: false })}
      {Panel({ ox: 184, flip: true })}
      <Tx x={95} y={222} anchor="middle" size={17} fill={RED}>みぎまわり</Tx>
      <Tx x={275} y={222} anchor="middle" size={17} fill={RED}>ひだりまわり</Tx>
      <Tx x={180} y={256} anchor="middle" size={17} fill={BLUE}>あおい やじるし = でんりゅう</Tx>
      <Tx x={180} y={280} anchor="middle" size={17} fill={RED}>あかい やじるし = モーターの まわる むき</Tx>
    </Pict>
  );
}

/** 電流の 大きさの めやす(でんち1こを 1と する) */
function DenryuuGraph({ caption }: { caption?: string }) {
  const C = [
    { x: 70, n: 1, a: "でんち 1こ", b: "" , c: GREEN },
    { x: 180, n: 2, a: "でんち 2こ", b: "ちょくれつ", c: RED },
    { x: 290, n: 1, a: "でんち 2こ", b: "へいれつ", c: BLUE },
  ];
  return (
    <Pict w={360} h={290} label="電流の 大きさの めやす。電池1こを 1と すると、電池2この 直列は 2、並列は 1。" caption={caption}>
      <Tx x={180} y={22} anchor="middle" size={17}>でんりゅうの おおきさ</Tx>
      <Tx x={180} y={44} anchor="middle" size={17}>(でんち 1この ときを 1と する)</Tx>
      <path d="M20 226H340" stroke={INK} strokeWidth={3} />
      {C.map((c) => (
        <g key={c.a + c.b}>
          <rect x={c.x - 34} y={226 - c.n * 70} width={68} height={c.n * 70} fill={c.c} stroke={INK} strokeWidth={2.5} />
          <Tx x={c.x} y={226 - c.n * 70 - 8} anchor="middle" size={17}>{String(c.n)}</Tx>
          <Tx x={c.x} y={250} anchor="middle" size={17}>{c.a}</Tx>
          {c.b && <Tx x={c.x} y={274} anchor="middle" size={17}>{c.b}</Tx>}
        </g>
      ))}
    </Pict>
  );
}

/** けんりゅうけい */
function DenryuuKenryuukei({ caption }: { caption?: string }) {
  const ticks = Array.from({ length: 11 }, (_, i) => {
    const a = Math.PI + (Math.PI * i) / 10;
    return <line key={i} x1={170 + 82 * Math.cos(a)} y1={150 + 82 * Math.sin(a)} x2={170 + 94 * Math.cos(a)} y2={150 + 94 * Math.sin(a)} stroke={INK} strokeWidth={i % 5 === 0 ? 3 : 1.5} />;
  });
  const a = Math.PI + Math.PI * 0.78;
  const ex = 170 + 80 * Math.cos(a);
  const ey = 150 + 80 * Math.sin(a);
  return (
    <Pict w={340} h={236} label="けんりゅうけい。はりが 大きく ふれる ほど、電流が 大きい。" caption={caption}>
      <rect x={50} y={30} width={240} height={170} rx={14} fill="#dfe6f7" stroke={INK} strokeWidth={2.5} />
      <path d="M72 150A98 98 0 0 1 268 150Z" fill="#fff" stroke={INK} strokeWidth={2} />
      {ticks}
      <line x1={170} y1={150} x2={ex} y2={ey} stroke={RED} strokeWidth={4} strokeLinecap="round" />
      <circle cx={170} cy={150} r={7} fill={INK} />
      <circle cx={110} cy={186} r={8} fill={RED} stroke={INK} strokeWidth={2} /><circle cx={230} cy={186} r={8} fill={INK} stroke={INK} strokeWidth={2} />
      <T x={262} y={60} to={[ex, ey]} hi>はり</T>
      <T x={16} y={112} to={[99, 98]}>めもり</T>
      <T x={80} y={226} to={[106, 190]} anchor="middle">+の たんし</T>
      <T x={262} y={226} to={[232, 190]} anchor="middle">−の たんし</T>
    </Pict>
  );
}

/** かい中電灯の 中 */
function DenryuuKaichu({ caption }: { caption?: string }) {
  return (
    <Pict w={350} h={190} label="かい中電灯の 中。電池2こが 1れつに ならび、+と−が くっついて いる(ちょくれつ)。" caption={caption}>
      <rect x={30} y={62} width={300} height={66} rx={10} fill="#e4e8f3" stroke={INK} strokeWidth={2.5} />
      <path d="M30 62L12 36V154L30 128Z" fill="#c9cfdc" stroke={INK} strokeWidth={2} />
      <circle cx={52} cy={95} r={14} fill="#fff3a0" stroke={INK} strokeWidth={2} />
      <Cell x={96} y={95} w={74} flip /><Cell x={176} y={95} w={74} flip />
      <path d="M250 95H312" stroke={INK} strokeWidth={4} strokeDasharray="6 4" />
      <rect x={230} y={50} width={36} height={14} rx={4} fill={BLUE} stroke={INK} strokeWidth={1.5} />
      <T x={10} y={26} to={[52, 88]}>でんきゅう</T>
      <T x={120} y={26} to={[134, 86]}>でんち</T>
      <T x={236} y={26} to={[248, 52]}>スイッチ</T>
      <T x={110} y={172} to={[173, 108]} hi>+と−が くっついて いる</T>
    </Pict>
  );
}

/* ================= 雨水の ゆくえ ================= */

/** 校庭の 横から。水は たかい ところから ひくい ところへ(あ・い・う) */
function AmamizuNagare({ caption }: { caption?: string }) {
  return (
    <Pict w={350} h={230} label="校庭を 横から 見た 絵。雨が ふって、水は 高い 所から 低い 所へ 流れる。あ・い・う の 3つの 場所が ある。" caption={caption}>
      <rect width={350} height={230} fill={SKY} />
      <g stroke={BLUE} strokeWidth={2} strokeLinecap="round" opacity={0.6}>
        <path d="M30 6l-6 14M70 2l-6 14M110 8l-6 14M150 2l-6 14M190 8l-6 14M230 2l-6 14M270 8l-6 14M310 2l-6 14" />
      </g>
      <path d="M0 96L150 150L250 172H350V230H0Z" fill="#b88a5a" stroke={BROWN} strokeWidth={3} />
      <Arrow from={[50, 100]} to={[110, 124]} />
      <Arrow from={[126, 132]} to={[200, 156]} />
      <Arrow from={[222, 160]} to={[262, 168]} />
      {[["あ", 20, 82], ["い", 160, 126], ["う", 300, 150]].map(([t, x, y]) => (
        <g key={t as string}>
          <circle cx={x as number} cy={y as number} r={13} fill="#fff" stroke={INK} strokeWidth={2} />
          <text x={x as number} y={(y as number) + 5} textAnchor="middle" fontSize={15} fontWeight={900} fill={INK}>{t}</text>
        </g>
      ))}
      <T x={70} y={44} to={[28, 76]}>たかい ところ</T>
      <T x={336} y={124} to={[308, 142]} anchor="end">ひくい ところ</T>
      <Tx x={180} y={214} anchor="middle" size={17} fill={BLUE}>あおい やじるし = みずの ながれ</Tx>
    </Pict>
  );
}

/** すなと ねんどの つぶ */
function AmamizuTsubu({ caption }: { caption?: string }) {
  const sand: ReactNode[] = [];
  for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) sand.push(<circle key={`s${r}${c}`} cx={32 + c * 20 + (r % 2) * 10} cy={98 + r * 16} r={7.5} fill="#e6c27a" stroke="#a98a3f" strokeWidth={1} />);
  const clay: ReactNode[] = [];
  for (let r = 0; r < 16; r++) for (let c = 0; c < 20; c++) clay.push(<circle key={`c${r}${c}`} cx={200 + c * 6.6 + (r % 2) * 3} cy={96 + r * 5.8} r={3.4} fill="#b86a4a" />);
  return (
    <Pict w={350} h={250} label="すなは つぶが 大きくて すきまが 大きいので 水が 通る。ねん土は つぶが 小さくて すきまが 小さいので 水が たまる。" caption={caption}>
      <Tx x={85} y={26} anchor="middle" size={17}>すな</Tx>
      <Tx x={267} y={26} anchor="middle" size={17}>ねんど</Tx>
      <rect x={22} y={86} width={126} height={106} fill="#f3e2b4" />
      <rect x={196} y={86} width={140} height={106} fill="#e0a98f" />
      {sand}
      {clay}
      <rect x={22} y={52} width={126} height={34} fill="#6bb4f0" opacity={0.7} />
      <rect x={196} y={52} width={140} height={34} fill="#6bb4f0" opacity={0.7} />
      <path d="M22 52V192H148V52M196 52V192H336V52" fill="none" stroke={INK} strokeWidth={3} />
      <Arrow from={[62, 112]} to={[62, 178]} />
      <Arrow from={[106, 112]} to={[106, 178]} />
      <T x={85} y={220} to={[85, 196]} anchor="middle">すきまが 大きい</T>
      <T x={267} y={220} to={[267, 196]} anchor="middle">すきまが 小さい</T>
      <Tx x={85} y={242} anchor="middle" size={17}>つぶが 大きい</Tx>
      <Tx x={267} y={242} anchor="middle" size={17}>つぶが 小さい</Tx>
    </Pict>
  );
}

/** 町の 横から。低い 所の ちかどうに 水が たまる */
function AmamizuMachi({ caption }: { caption?: string }) {
  return (
    <Pict w={350} h={250} label="町を 横から 見た 絵。高い 土地の いえより、低い 道路や ちかどうに 水が 流れこんで たまる。" caption={caption}>
      <rect width={350} height={250} fill={SKY} />
      <g stroke={BLUE} strokeWidth={2} strokeLinecap="round" opacity={0.6}><path d="M60 6l-6 14M120 2l-6 14M180 8l-6 14M240 2l-6 14M300 8l-6 14" /></g>
      <path d="M0 80L120 138L168 158L186 206H262L280 158L350 130V250H0Z" fill="#b88a5a" stroke={BROWN} strokeWidth={3} strokeLinejoin="round" />
      <path d="M187 176H261L262 206H186Z" fill="#6bb4f0" />
      <path d="M190 178q10-6 20 0t20 0t20 0t12 0" fill="none" stroke="#fff" strokeWidth={2} />
      <g stroke={INK} strokeWidth={1.8}>
        <rect x={14} y={62} width={32} height={24} fill="#fff3d6" /><path d="M10 62L30 44L50 62Z" fill={RED} />
        <rect x={300} y={106} width={32} height={24} fill="#fff3d6" /><path d="M296 106L316 88L336 106Z" fill={RED} />
      </g>
      <Arrow from={[40, 100]} to={[100, 126]} />
      <Arrow from={[128, 144]} to={[176, 164]} />
      <Arrow from={[176, 168]} to={[198, 196]} />
      <T x={70} y={30} to={[34, 52]}>たかい ところ</T>
      <T x={130} y={236} to={[214, 200]} hi>ちかどう</T>
      <T x={196} y={110} to={[150, 148]} hi anchor="middle">ひくい どうろ</T>
      <Tx x={346} y={240} anchor="end" size={17} fill={BLUE}>みずが ながれこむ</Tx>
    </Pict>
  );
}

/* ================= もののあたたまり方 ================= */

/** 金属の 板: 熱した ところから じゅんに */
function AtatamarikataKinzoku({ caption }: { caption?: string }) {
  const dots = [0, 1, 2, 3, 4, 5].map((i) => ({ x: 82 + i * 46, melt: i < 3 }));
  return (
    <Pict w={350} h={190} label="金属の 板の 左はしを 熱すると、ろうが 熱した ところに 近い 方から じゅんに とけて いく。" caption={caption}>
      <rect x={52} y={80} width={280} height={34} rx={4} fill={STEEL} stroke={INK} strokeWidth={2.5} />
      {dots.map((d, i) => (
        <g key={i}>
          <circle cx={d.x} cy={97} r={10} fill={d.melt ? RED : "#fff3b0"} stroke={INK} strokeWidth={1.5} />
          <text x={d.x} y={102} textAnchor="middle" fontSize={15} fontWeight={900} fill={d.melt ? "#fff" : INK}>{i + 1}</text>
        </g>
      ))}
      <path d="M30 150C12 130 24 110 30 90C40 108 52 124 30 150Z" fill={YELLOW} stroke={RED} strokeWidth={2} />
      <path d="M30 150C22 138 28 128 30 118C36 128 38 138 30 150Z" fill={RED} />
      <Arrow from={[70, 66]} to={[290, 66]} color={RED} width={4} />
      <T x={4} y={176} to={[30, 146]}>ほのお</T>
      <T x={190} y={36} to={[190, 62]} anchor="middle" hi>ねつが つたわる</T>
      <T x={340} y={176} to={[266, 108]} anchor="end">ろう(まだ)</T>
      <T x={110} y={176} to={[128, 108]} hi>ろう(とけた)</T>
    </Pict>
  );
}

/** 水の あたたまり方: ぐるっと めぐる */
function AtatamarikataMizu({ caption }: { caption?: string }) {
  const R = { strokeLinecap: "round" as const, fill: "none" };
  return (
    <Pict w={350} h={270} label="ビーカーの 水の 下の 左はしを 熱すると、あたたまった 水は 上へ、つめたい 水は 下へ 動いて ぐるっと めぐる。" caption={caption}>
      <path d="M100 30V200Q100 218 118 218H252Q270 218 270 200V30" fill={WATER} stroke={INK} strokeWidth={3} />
      <path d="M110 190V72M110 72L101 86M110 72L119 86" stroke={RED} strokeWidth={5} {...R} />
      <path d="M124 60H236M236 60L224 54M236 60L224 66" stroke={RED} strokeWidth={4} opacity={0.75} {...R} />
      <path d="M258 76V190M258 190L249 176M258 190L267 176" stroke={BLUE} strokeWidth={5} {...R} />
      <path d="M244 206H128M128 206L140 200M128 206L140 212" stroke={BLUE} strokeWidth={4} opacity={0.75} {...R} />
      <path d="M114 262C96 244 108 232 114 222C122 236 134 248 114 262Z" fill={YELLOW} stroke={RED} strokeWidth={2} />
      <T x={4} y={100} to={[106, 126]} hi>あたたまった</T>
      <Tx x={4} y={120} size={17} fill={RED}>みず</Tx>
      <T x={276} y={140} to={[262, 140]}>つめたい</T>
      <Tx x={276} y={160} size={17}>みず</Tx>
      <T x={4} y={256} to={[104, 252]}>ほのお</T>
    </Pict>
  );
}

/** おふろ: 上は あつく 下は ぬるい。かきまぜると ぜんたいが 同じ */
function AtatamarikataFuro({ caption }: { caption?: string }) {
  const Tub = ({ x, mixed }: { x: number; mixed?: boolean }) => (
    <g>
      <path d={`M${x} 60V198Q${x} 220 ${x + 20} 220H${x + 90}Q${x + 110} 220 ${x + 110} 198V60Z`} fill="#fff" />
      {mixed ? (
        <path d={`M${x + 2} 84V198Q${x + 2} 218 ${x + 20} 218H${x + 90}Q${x + 108} 218 ${x + 108} 198V84Z`} fill="#ffc9a0" />
      ) : (
        <g>
          <path d={`M${x + 2} 84H${x + 108}V146H${x + 2}Z`} fill="#ff9c8a" />
          <path d={`M${x + 2} 146H${x + 108}V198Q${x + 108} 218 ${x + 90} 218H${x + 20}Q${x + 2} 218 ${x + 2} 198Z`} fill="#9fd0ff" />
        </g>
      )}
      <path d={`M${x} 60V198Q${x} 220 ${x + 20} 220H${x + 90}Q${x + 110} 220 ${x + 110} 198V60`} fill="none" stroke={INK} strokeWidth={3} />
    </g>
  );
  return (
    <Pict w={360} h={290} label="おふろの 水の ようす。そのままだと、あたたかい 水は 上に たまって、上は あつく 下は ぬるい。かきまぜると、ぜんたいが 同じ あつさに なる。" caption={caption}>
      {Tub({ x: 96 })}
      {Tub({ x: 240, mixed: true })}
      <Arrow from={[150, 190]} to={[150, 160]} color={RED} width={4} />
      <T x={4} y={112} to={[120, 112]} hi>あつい</T>
      <T x={4} y={192} to={[120, 188]}>ぬるい</T>
      <path d="M262 150q16-26 40-6M318 150q-16 26-40 6" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Arrow from={[300, 142]} to={[306, 148]} color={INK} width={3} />
      <Arrow from={[280, 156]} to={[274, 150]} color={INK} width={3} />
      <Tx x={151} y={252} anchor="middle" size={17}>そのまま</Tx>
      <Tx x={295} y={252} anchor="middle" size={17}>かきまぜると</Tx>
      <Tx x={295} y={276} anchor="middle" size={17}>おなじ あつさ</Tx>
    </Pict>
  );
}

/** へやの あたたまり方(エアコン) */
function AtatamarikataHeya({ caption }: { caption?: string }) {
  return (
    <Pict w={350} h={250} label="へやを 横から 見た 絵。エアコンの あたたかい 風を 下に 向けると、あたたかい 空気が 上へ のぼって へやが ぜんたい あたたまる。" caption={caption}>
      <rect x={20} y={20} width={310} height={210} fill="#fffaf0" stroke={INK} strokeWidth={3} />
      <rect x={20} y={20} width={310} height={44} fill={WARM} opacity={0.7} />
      <rect x={20} y={198} width={310} height={32} fill="#e6e0cf" />
      <rect x={30} y={30} width={86} height={26} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <path d="M40 50H106" stroke={SOFT} strokeWidth={3} />
      <Arrow from={[60, 62]} to={[60, 184]} color={RED} width={5} />
      <Arrow from={[60, 188]} to={[290, 188]} color={RED} width={4} />
      <Arrow from={[304, 180]} to={[304, 86]} color={RED} width={4} />
      <Arrow from={[290, 44]} to={[130, 44]} color="#e8805a" width={4} />
      <T x={216} y={96} to={[114, 54]}>エアコン</T>
      <Tx x={76} y={124} size={17}>した むきの かぜ</Tx>
      <Tx x={96} y={152} size={17} fill={RED}>あたたかい くうきは</Tx>
      <Tx x={96} y={174} size={17} fill={RED}>うえへ のぼる</Tx>
    </Pict>
  );
}

/* ================= とじこめた 空気と 水 ================= */

/** 空気でっぽう */
function KuukiDeppou({ caption }: { caption?: string }) {
  return (
    <Pict w={350} h={210} label="空気でっぽう。つつの 中の まえの 玉と うしろの 玉の あいだに 空気が とじこめられて いる。おしぼうで うしろを おす。" caption={caption}>
      <rect x={30} y={86} width={230} height={44} rx={6} fill="#eef3ff" stroke={INK} strokeWidth={2.5} />
      <rect x={80} y={90} width={124} height={36} fill="#cfe7ff" />
      {[[94, 100], [112, 114], [132, 98], [152, 116], [172, 102], [190, 116]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3} fill="#5aa0d8" />)}
      <circle cx={58} cy={108} r={20} fill={ORANGE} stroke={INK} strokeWidth={2} />
      <circle cx={226} cy={108} r={20} fill={YELLOW} stroke={INK} strokeWidth={2} />
      <path d="M246 108H330" stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <rect x={326} y={92} width={14} height={32} rx={5} fill={BLUE} stroke={INK} strokeWidth={2} />
      <T x={60} y={34} to={[70, 86]} anchor="middle">つつ</T>
      <T x={10} y={176} to={[56, 128]} hi>まえの たま</T>
      <T x={146} y={176} to={[226, 128]} hi>うしろの たま</T>
      <T x={140} y={62} to={[140, 98]}>あいだの くうき</T>
      <T x={300} y={160} to={[296, 112]} anchor="middle">おしぼう</T>
    </Pict>
  );
}

/** 空気でっぽうの 3コマ */
function KuukiSankoma({ caption }: { caption?: string }) {
  const Row = ({ y, back, front, air, title, fly }: { y: number; back: number; front: number; air: boolean; title: string; fly?: boolean }) => (
    <g transform={`translate(0,${y})`}>
      <Tx x={12} y={18} size={17}>{title}</Tx>
      <rect x={62} y={30} width={220} height={36} rx={5} fill="#eef3ff" stroke={INK} strokeWidth={2.2} />
      <rect x={front + 16} y={34} width={Math.max(0, back - front - 32)} height={28} fill={air ? "#8cc6ff" : "#cfe7ff"} />
      <circle cx={front} cy={48} r={16} fill={ORANGE} stroke={INK} strokeWidth={2} />
      <circle cx={back} cy={48} r={16} fill={YELLOW} stroke={INK} strokeWidth={2} />
      <path d={`M${back + 16} 48H320`} stroke={INK} strokeWidth={8} strokeLinecap="round" />
      {fly && <g stroke={INK} strokeWidth={2.5} strokeLinecap="round"><path d="M20 38H6M20 48H2M20 58H6" /></g>}
    </g>
  );
  return (
    <Pict w={350} h={280} label="空気でっぽうの 3コマ。おす まえ、おして 空気が ちぢむ、空気が もとに もどろうとして 玉が とぶ。" caption={caption}>
      {Row({ y: 4, back: 246, front: 84, air: false, title: "1 おす まえ" })}
      {Row({ y: 96, back: 150, front: 84, air: true, title: "2 おして いる" })}
      <Arrow from={[346, 144]} to={[326, 144]} color={RED} width={5} />
      <Tx x={175} y={180} size={17} anchor="middle" fill={BLUE}>(くうきが ちぢんで、おしかえす)</Tx>
      {Row({ y: 196, back: 130, front: 40, air: false, title: "3 たまが とぶ", fly: true })}
    </Pict>
  );
}

/** ちゅうしゃき: 先に ふたを して とじこめた 空気を おす */
function KuukiChuusha({ caption }: { caption?: string }) {
  return (
    <Pict w={360} h={344} label="ちゅうしゃきの 先に ふたを して 空気を とじこめ、おす。空気は 目もりが 20から 10に ちぢみ、おし返す 力を 感じる。" caption={caption}>
      <Syringe cx={78} top={110} kind="air" mark="20" />
      <Syringe cx={222} top={160} kind="air" mark="10" push />
      <Arrow from={[258, 220]} to={[258, 180]} color={BLUE} width={5} />
      <Tx x={268} y={174} size={17} fill={BLUE}>おしかえす</Tx>
      <T x={104} y={266} to={[86, 254]}>ふた</T>
      <Tx x={78} y={300} anchor="middle" size={17}>まえ</Tx>
      <Tx x={222} y={300} anchor="middle" size={17}>あと</Tx>
      <Tx x={150} y={334} anchor="middle" size={17} fill={BLUE}>20 → 10 ちぢむ</Tx>
    </Pict>
  );
}

/** ちゅうしゃき: 先に ふたを して とじこめた 水を おす */
function KuukiChuushaMizu({ caption }: { caption?: string }) {
  return (
    <Pict w={360} h={344} label="ちゅうしゃきに 水だけを とじこめて おす。水は おしても 目もりが 20の まま ちぢまない。" caption={caption}>
      <Syringe cx={78} top={110} kind="water" mark="20" />
      <Syringe cx={222} top={110} kind="water" mark="20" push />
      <T x={104} y={266} to={[86, 254]}>ふた</T>
      <Tx x={78} y={300} anchor="middle" size={17}>まえ</Tx>
      <Tx x={222} y={300} anchor="middle" size={17}>あと</Tx>
      <Tx x={268} y={150} size={17} fill={BLUE}>おしても</Tx>
      <Tx x={268} y={172} size={17} fill={BLUE}>うごかない</Tx>
      <Tx x={150} y={334} anchor="middle" size={17} fill={BLUE}>20 → 20 かわらない</Tx>
    </Pict>
  );
}

/** ちゅうしゃき 1本。cx=まんなか、top=おしぼうの 先の いち、push=手で おして いる */
function Syringe({ cx, top, kind, mark, push }: { cx: number; top: number; kind: "air" | "water"; mark: string; push?: boolean }) {
  return (
    <g>
      <rect x={cx - 20} y={top} width={40} height={230 - top} fill={kind === "air" ? "#eef6ff" : "#8fc7f5"} />
      {kind === "air" && [0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={cx - 10 + (i % 2) * 20} cy={top + 14 + Math.floor(i / 2) * 18} r={2.5} fill="#5aa0d8" />)}
      <path d={`M${cx - 20} 60V230H${cx + 20}V60M${cx - 4} 230V246H${cx + 4}V230`} fill="none" stroke={INK} strokeWidth={2.5} />
      <rect x={cx - 8} y={244} width={16} height={18} rx={3} fill="#555b73" stroke={INK} strokeWidth={2} />
      <rect x={cx - 20} y={top - 8} width={40} height={10} rx={3} fill={INK} />
      <path d={`M${cx} ${top - 8}V${top - 40}`} stroke={INK} strokeWidth={6} />
      <rect x={cx - 18} y={top - 50} width={36} height={10} rx={3} fill={BLUE} stroke={INK} strokeWidth={1.5} />
      {push && <Arrow from={[cx, top - 78]} to={[cx, top - 56]} color={RED} width={4} />}
      <Tx x={cx - 24} y={top + 6} anchor="end" size={17}>{mark}</Tx>
    </g>
  );
}

/** 空気と 水の つぶ(おす まえ と おした あと) */
function KuukiTsubu({ caption }: { caption?: string }) {
  const air = (pos: [number, number][]) => pos.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill="#9fd0ff" stroke="#3a86c9" strokeWidth={1} />);
  const water: ReactNode[] = [];
  for (let r = 0; r < 6; r++) for (let c = 0; c < 8; c++) water.push(<circle key={`${r}${c}`} cx={32 + c * 17 + (r % 2) * 8} cy={72 + r * 15} r={7} fill="#6bb4f0" stroke="#3a86c9" strokeWidth={1} />);
  const Box = ({ x, y, plate, children }: { x: number; y: number; plate: number; children: ReactNode }) => (
    <g transform={`translate(${x},${y})`}>
      <rect x={0} y={0} width={156} height={100} rx={6} fill="#f4f9ff" stroke={INK} strokeWidth={2.5} />
      <rect x={0} y={0} width={156} height={plate} fill="#e4e8f3" stroke={INK} strokeWidth={2} />
      {children}
    </g>
  );
  const sparse: [number, number][] = [[24, 56], [64, 42], [104, 64], [140, 48], [44, 84], [84, 86], [124, 88], [20, 30]].map(([a, b]) => [a, b]);
  const squeezed: [number, number][] = [[16, 80], [36, 90], [56, 80], [76, 90], [96, 80], [116, 90], [136, 80], [26, 70]];
  return (
    <Pict w={360} h={330} label="空気は 目に 見えない 小さな つぶの あいだが すかすか。おすと つぶが 近づいて ちぢむ。水は つぶが ぎっしりで、おしても これ以上 ちぢまない。" caption={caption}>
      <Tx x={92} y={24} anchor="middle" size={17}>くうき</Tx>
      <Tx x={268} y={24} anchor="middle" size={17}>みず</Tx>
      {Box({ x: 14, y: 34, plate: 14, children: air(sparse.map(([a, b]) => [a, b] as [number, number])) })}
      <Tx x={92} y={158} anchor="middle" size={17}>おす まえ</Tx>
      {Box({ x: 14, y: 178, plate: 46, children: air(squeezed) })}
      <Arrow from={[92, 176]} to={[92, 200]} color={RED} width={4} />
      <Tx x={92} y={302} anchor="middle" size={17}>おした あと</Tx>
      <Tx x={92} y={324} anchor="middle" size={17} fill={BLUE}>つぶが ちかづく</Tx>
      <rect x={190} y={34} width={156} height={100} rx={6} fill="#f4f9ff" stroke={INK} strokeWidth={2.5} />
      <g transform="translate(176,-18)">{water}</g>
      <rect x={190} y={34} width={156} height={14} fill="#e4e8f3" stroke={INK} strokeWidth={2} />
      <Tx x={268} y={158} anchor="middle" size={17}>おす まえ</Tx>
      <rect x={190} y={178} width={156} height={100} rx={6} fill="#f4f9ff" stroke={INK} strokeWidth={2.5} />
      <g transform="translate(176,126)">{water}</g>
      <rect x={190} y={178} width={156} height={14} fill="#e4e8f3" stroke={INK} strokeWidth={2} />
      <Arrow from={[268, 176]} to={[268, 200]} color={RED} width={4} />
      <Tx x={268} y={302} anchor="middle" size={17}>おした あと</Tx>
      <Tx x={268} y={324} anchor="middle" size={17} fill={BLUE}>おしても ちぢまない</Tx>
    </Pict>
  );
}

/* ================= 水の すがたの へんか ================= */

/** ぬれた シャツから 水が 見えない つぶに なって 出て いく */
function MizuJouhatsu({ caption }: { caption?: string }) {
  return (
    <Pict w={350} h={236} label="ぬれた シャツを ほすと、シャツの 水が 目に 見えない すいじょうきに なって 空気の 中へ 出て いく。" caption={caption}>
      <rect width={350} height={236} fill={SKY} />
      <path d="M30 34H230" stroke={INK} strokeWidth={3} />
      <path d="M96 34L110 46M182 34L168 46" stroke={INK} strokeWidth={2} />
      <path d="M92 66L120 50Q140 70 160 50L188 66L212 104L190 116L184 102V176H96V102L90 116L68 104Z" fill="#b8d8f5" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" transform="translate(0,2)" />
      <g fill={BLUE} opacity={0.6}><circle cx={118} cy={120} r={4} /><circle cx={150} cy={140} r={4} /><circle cx={130} cy={160} r={4} /><circle cx={166} cy={116} r={4} /></g>
      {[[226, 84], [256, 58], [284, 84], [262, 108], [300, 50], [238, 40]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={6} fill="none" stroke={BLUE} strokeWidth={2} strokeDasharray="3 3" />)}
      <Arrow from={[204, 110]} to={[250, 70]} color={BLUE} />
      <T x={20} y={206} to={[120, 150]}>ぬれた シャツ</T>
      <T x={336} y={224} to={[286, 90]} anchor="end" hi>すいじょうき(めに みえない)</T>
    </Pict>
  );
}

/** こおり・みず・すいじょうき と あたためる・ひやす。すいじょうきは 見えないので 点線の まる */
function MizuSugata({ caption }: { caption?: string }) {
  return (
    <Pict w={360} h={236} label="水は ひやすと 氷に、あたためると 水蒸気に 変わる。水蒸気は 目に 見えない。" caption={caption}>
      {/* こおり */}
      <g stroke={INK} strokeWidth={2.5}>
        <rect x={10} y={80} width={46} height={46} rx={6} fill="#d6efff" />
        <path d="M18 90L32 90M18 98L24 98" stroke="#fff" strokeWidth={3} />
      </g>
      {/* みず(コップ) */}
      <path d="M124 70H176L170 130H130Z" fill="#fff" stroke={INK} strokeWidth={2.5} />
      <path d="M127 92H173L170 130H130Z" fill="#6bb4f0" />
      {/* すいじょうき(空気の中の 点線の まる) */}
      <rect x={254} y={52} width={92} height={96} rx={10} fill="none" stroke={SOFT} strokeWidth={1.5} strokeDasharray="2 5" />
      {[[274, 74], [306, 68], [328, 96], [288, 102], [316, 128], [274, 130]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={6} fill="none" stroke={BLUE} strokeWidth={2} strokeDasharray="3 3" />)}
      <Arrow from={[64, 92]} to={[114, 92]} color={RED} width={4} />
      <Arrow from={[114, 120]} to={[64, 120]} color={BLUE} width={4} />
      <Arrow from={[186, 92]} to={[240, 92]} color={RED} width={4} />
      <Arrow from={[240, 120]} to={[186, 120]} color={BLUE} width={4} />
      <Tx x={89} y={76} anchor="middle" size={17} fill={RED}>あたためる</Tx>
      <Tx x={89} y={146} anchor="middle" size={17} fill={BLUE}>ひやす</Tx>
      <Tx x={216} y={76} anchor="middle" size={17} fill={RED}>あたためる</Tx>
      <Tx x={216} y={146} anchor="middle" size={17} fill={BLUE}>ひやす</Tx>
      <Tx x={89} y={168} anchor="middle" size={17}>0どで</Tx>
      <Tx x={216} y={168} anchor="middle" size={17}>100どで</Tx>
      <Tx x={33} y={204} anchor="middle" size={17}>こおり</Tx>
      <Tx x={150} y={204} anchor="middle" size={17}>みず</Tx>
      <Tx x={300} y={184} anchor="middle" size={17}>すいじょうき</Tx>
      <Tx x={300} y={206} anchor="middle" size={17}>(めに みえない)</Tx>
    </Pict>
  );
}

/** じょうはつ: お皿の 水が 見えない すいじょうきに なって 空気の 中へ */
function MizuJouhatsu2({ caption }: { caption?: string }) {
  return (
    <Pict w={350} h={230} label="お皿の 水が、目に 見えない 水蒸気に なって 空気の 中へ 出て いく。これを じょうはつと いう。" caption={caption}>
      <rect width={350} height={230} fill={SKY} />
      <path d="M40 160H200L188 196H52Z" fill="#fff" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
      <path d="M46 166H194L189 190H51Z" fill="#6bb4f0" />
      {[[70, 124], [112, 96], [150, 132], [96, 150], [168, 88], [64, 82]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill="none" stroke={BLUE} strokeWidth={2} strokeDasharray="3 3" />)}
      <Arrow from={[224, 150]} to={[224, 70]} color={BLUE} width={4} />
      <T x={236} y={116} to={[226, 110]} hi>じょうはつ</T>
      <T x={4} y={30} to={[62, 78]}>すいじょうき(めに みえない)</T>
      <T x={232} y={206} to={[190, 182]} >おさらの みず</T>
    </Pict>
  );
}

/** 水の めぐり(海・空・雲・雨・川) */
function MizuMeguri({ caption }: { caption?: string }) {
  return (
    <Pict w={360} h={296} label="水の めぐり。海の 水が じょうはつして 水蒸気に なって 空へ のぼり、雲に なる。雲から 雨が ふり、山から 川を 流れて 海へ もどる。" caption={caption}>
      <rect width={360} height={296} fill={SKY} />
      <circle cx={326} cy={34} r={16} fill={YELLOW} stroke={INK} strokeWidth={2} />
      {/* 山と 土 */}
      <path d="M176 296V220L228 204L286 124L338 196L360 204V296Z" fill="#8bc47a" stroke="#5c9a52" strokeWidth={2} />
      {/* 川 */}
      <path d="M278 152Q268 188 236 208Q206 222 170 232" fill="none" stroke="#4a9be0" strokeWidth={7} strokeLinecap="round" />
      {/* 海 */}
      <path d="M0 222Q30 214 60 222T120 222T180 222V296H0Z" fill="#6bb4f0" />
      <g stroke="#fff" strokeWidth={2} fill="none" strokeLinecap="round"><path d="M16 250q8-6 16 0t16 0M80 270q8-6 16 0t16 0M110 244q8-6 16 0t16 0" /></g>
      {/* 雲 */}
      <g fill="#fff" stroke={SOFT} strokeWidth={2}>
        <ellipse cx={142} cy={58} rx={26} ry={15} /><ellipse cx={170} cy={46} rx={26} ry={15} /><ellipse cx={196} cy={60} rx={22} ry={13} /><ellipse cx={166} cy={66} rx={26} ry={13} />
      </g>
      {/* あめ */}
      <g stroke={BLUE} strokeWidth={2.5} strokeLinecap="round"><path d="M196 86l-6 14M216 90l-6 14M236 94l-6 14M206 106l-6 14M226 110l-6 14" /></g>
      {/* すいじょうき(見えない ので 点線) */}
      {[[56, 196], [76, 166], [52, 140], [82, 120], [108, 100]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={6} fill="none" stroke={BLUE} strokeWidth={2} strokeDasharray="3 3" />)}
      <Arrow from={[26, 214]} to={[40, 90]} color={RED} width={4} />
      <Arrow from={[206, 122]} to={[246, 176]} color={RED} width={4} />
      <Arrow from={[262, 178]} to={[224, 206]} color={RED} width={4} />
      <Tx x={92} y={196} size={17} fill={RED}>じょうはつ</Tx>
      <T x={4} y={22} to={[82, 120]}>すいじょうき(めに みえない)</T>
      <T x={104} y={78} to={[130, 62]} anchor="end">くも</T>
      <T x={236} y={90} to={[222, 98]} hi>あめ</T>
      <T x={306} y={170} to={[284, 160]}>かわ</T>
      <T x={20} y={284} to={[44, 264]}>うみ</T>
    </Pict>
  );
}

/** ゆげ と すいじょうき */
function MizuYuge({ caption }: { caption?: string }) {
  return (
    <Pict w={360} h={270} label="ふっとうした ビーカーの 上。水面の すぐ 上の 見えない ところが すいじょうき、少し 上の 白い ものが ゆげ(小さな 水の つぶ)。" caption={caption}>
      <rect x={120} y={120} width={100} height={102} fill="#fff" stroke={INK} strokeWidth={3} />
      <rect x={122} y={150} width={96} height={70} fill="#9fd0ff" />
      {[[140, 190], [162, 176], [188, 196], [200, 170], [150, 160]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5} fill="#fff" stroke="#3a86c9" strokeWidth={1.2} />)}
      <g fill="none" stroke={BLUE} strokeWidth={2} strokeDasharray="3 3">
        {[[140, 138], [164, 128], [188, 140], [206, 128], [152, 118]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5.5} />)}
      </g>
      <g fill="#fff" stroke={SOFT} strokeWidth={2}>
        <ellipse cx={160} cy={78} rx={24} ry={14} /><ellipse cx={188} cy={64} rx={24} ry={14} /><ellipse cx={206} cy={84} rx={20} ry={12} /><ellipse cx={176} cy={90} rx={20} ry={11} />
      </g>
      <path d="M170 262C152 244 164 232 170 222C178 236 190 248 170 262Z" fill={YELLOW} stroke={RED} strokeWidth={2} />
      <T x={112} y={128} to={[146, 130]} anchor="end" hi>すいじょうき</T>
      <Tx x={112} y={150} size={17} anchor="end">めに みえない</Tx>
      <T x={244} y={62} to={[212, 76]} hi>ゆげ</T>
      <Tx x={244} y={82} size={17}>ちいさな</Tx>
      <Tx x={244} y={100} size={17}>みずの つぶ</Tx>
    </Pict>
  );
}

/** みずが こおると ふえる */
function MizuKoori({ caption }: { caption?: string }) {
  const bottle = (cx: number, bulge: number) => `M${cx - 18} 70H${cx + 18}V90Q${cx + 18 + bulge} 100 ${cx + 24 + bulge} 130V200Q${cx + 24 + bulge} 220 ${cx + 8} 220H${cx - 8}Q${cx - 24 - bulge} 220 ${cx - 24 - bulge} 200V130Q${cx - 18 - bulge} 100 ${cx - 18} 90Z`;
  return (
    <Pict w={350} h={260} label="水を ペットボトルに 入れて こおらせると、氷に なって かさが 増え、ボトルが ふくらむ。" caption={caption}>
      <path d={bottle(90, 0)} fill="#fff" stroke={INK} strokeWidth={2.5} />
      <path d="M66 140H114V200Q114 214 98 214H82Q66 214 66 200Z" fill="#6bb4f0" />
      <path d={bottle(260, 8)} fill="#fff" stroke={INK} strokeWidth={2.5} />
      <path d="M236 120H284V200Q284 214 268 214H252Q236 214 236 200Z" fill="#d6efff" stroke="#8fc7f5" strokeWidth={1.5} />
      <path d="M244 140L258 156L250 176M272 130L264 150" fill="none" stroke="#fff" strokeWidth={2.5} />
      <path d="M40 140H130" stroke={RED} strokeWidth={2} strokeDasharray="5 4" />
      <path d="M200 140H320" stroke={RED} strokeWidth={2} strokeDasharray="5 4" />
      <Arrow from={[176, 150]} to={[176, 124]} color={RED} width={4} />
      <Tx x={90} y={248} anchor="middle" size={17}>みず</Tx>
      <Tx x={260} y={248} anchor="middle" size={17}>こおり</Tx>
      <T x={120} y={44} to={[130, 140]} hi>もとの たかさ</T>
      <T x={296} y={80} to={[284, 122]} anchor="middle" hi>ふえた</T>
    </Pict>
  );
}

/** けつろ: つめたい コップの 外に 水てき */
function MizuKetsuro({ caption }: { caption?: string }) {
  return (
    <Pict w={350} h={240} label="冷たい 水の 入った コップの 外がわに 水てきが つく。まわりの 空気の 中の 水蒸気が 冷えて 水に もどった。" caption={caption}>
      <path d="M118 70H202L192 190H128Z" fill="#fff" stroke={INK} strokeWidth={3} />
      <path d="M121 100H199L192 190H128Z" fill="#8fc7f5" />
      <rect x={140} y={118} width={20} height={20} rx={3} fill="#e6f6ff" stroke="#8fc7f5" strokeWidth={1.5} /><rect x={166} y={134} width={18} height={18} rx={3} fill="#e6f6ff" stroke="#8fc7f5" strokeWidth={1.5} />
      <g fill={BLUE} stroke="#fff" strokeWidth={1}>
        {[[112, 100], [108, 130], [114, 158], [210, 110], [206, 142], [200, 168]].map(([x, y], i) => <path key={i} d={`M${x} ${y - 7}Q${x + 6} ${y + 2} ${x} ${y + 6}Q${x - 6} ${y + 2} ${x} ${y - 7}Z`} />)}
      </g>
      {[[30, 100], [70, 130], [40, 176], [290, 80], [270, 140], [304, 180]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={6} fill="none" stroke={BLUE} strokeWidth={2} strokeDasharray="3 3" />)}
      <Arrow from={[80, 112]} to={[100, 120]} color={BLUE} /><Arrow from={[258, 130]} to={[222, 130]} color={BLUE} />
      <T x={346} y={34} to={[160, 120]} anchor="end">つめたい みず</T>
      <T x={230} y={214} to={[208, 146]} hi>みずてき</T>
      <Tx x={4} y={30} size={17}>くうきの なかの</Tx>
      <Tx x={4} y={52} size={17}>すいじょうき</Tx>
    </Pict>
  );
}

/* ================= 温ども 体せきも かわる ================= */

/** へこんだ ピンポン玉が お湯で もどる */
function TaisekiPingpong({ caption }: { caption?: string }) {
  return (
    <Pict w={350} h={236} label="ピンポン玉の 中には 空気が 入って いる。へこんだ 玉を お湯に 入れると、中の 空気が あたためられて ふくらみ、へこみを 内がわから おし出す。" caption={caption}>
      <Tx x={80} y={28} anchor="middle" size={17}>まえ</Tx>
      <Tx x={270} y={28} anchor="middle" size={17}>あと</Tx>
      <circle cx={80} cy={112} r={44} fill="#fff" stroke={INK} strokeWidth={3} />
      <circle cx={80} cy={112} r={34} fill="#dff0ff" opacity={0.9} />
      <path d="M44 84Q76 112 44 140Q34 112 44 84Z" fill="#9aa3c7" stroke={INK} strokeWidth={2} />
      <circle cx={270} cy={112} r={46} fill="#fff" stroke={INK} strokeWidth={3} />
      <circle cx={270} cy={112} r={38} fill="#ffe0da" opacity={0.9} />
      <Arrow from={[262, 112]} to={[232, 112]} color={RED} width={4} />
      <Arrow from={[266, 90]} to={[240, 78]} color={RED} width={3} />
      <Arrow from={[266, 134]} to={[240, 146]} color={RED} width={3} />
      <Arrow from={[134, 112]} to={[206, 112]} color={INK} width={4} />
      <Tx x={170} y={96} anchor="middle" size={17}>おゆに</Tx>
      <Tx x={170} y={136} anchor="middle" size={17}>いれる</Tx>
      <T x={10} y={200} to={[54, 120]} hi>へこみ</T>
      <T x={96} y={224} to={[88, 118]}>くうき</T>
      <T x={200} y={224} to={[262, 124]} hi>ふくらむ くうき</T>
    </Pict>
  );
}

/** ビーカーの お湯(hot)か 水。cx は まんなか */
function Bath({ cx, hot, level = 190 }: { cx: number; hot: boolean; level?: number }) {
  return (
    <g>
      <rect x={cx - 62} y={level} width={124} height={292 - level} fill={hot ? "#ffc9bd" : WATER} />
      <path d={`M${cx - 62} 160V292H${cx + 62}V160`} fill="none" stroke={INK} strokeWidth={3} />
      {hot && (
        <g stroke={RED} strokeWidth={3} strokeLinecap="round" fill="none">
          <path d={`M${cx - 46} 280q5-7 0-14q-5-7 0-14M${cx + 46} 280q5-7 0-14q-5-7 0-14M${cx - 46} 236q5-7 0-14M${cx + 46} 236q5-7 0-14`} />
        </g>
      )}
    </g>
  );
}

/** 空気: しけんかんの 口の せっけんの まくが ふくらむ */
function TaisekiKuuki({ caption }: { caption?: string }) {
  const Tube = ({ cx }: { cx: number }) => <path d={`M${cx - 16} 100V254Q${cx - 16} 268 ${cx} 268Q${cx + 16} 268 ${cx + 16} 254V100`} fill="#f3f9ff" stroke={INK} strokeWidth={2.5} />;
  return (
    <Pict w={360} h={356} label="空気を あたためる。しけんかんの 口に せっけんの まくを はり、お湯に つけると、まくが 大きく ふくらむ。" caption={caption}>
      <Bath cx={85} hot={false} />
      {Tube({ cx: 85 })}
      <path d="M69 100H101" stroke="#5aa0d8" strokeWidth={3.5} />
      <Bath cx={255} hot />
      {Tube({ cx: 255 })}
      <path d="M239 100C221 36 289 36 271 100" fill="#e6f4ff" fillOpacity={0.85} stroke="#5aa0d8" strokeWidth={3.5} />
      <T x={4} y={70} to={[72, 108]}>しけんかん</T>
      <T x={255} y={24} to={[255, 56]} anchor="middle" hi>せっけんの まく</T>
      <T x={85} y={318} to={[58, 262]} anchor="middle">つめたい みず</T>
      <T x={255} y={318} to={[296, 262]} anchor="middle" hi>おゆ</T>
      <Tx x={85} y={348} anchor="middle" size={17}>まえ</Tx>
      <Tx x={255} y={348} anchor="middle" size={17}>おゆに つける</Tx>
    </Pict>
  );
}

/** 水: ほそい くだの ついた びん。水面が すこし 上がる */
function TaisekiMizu({ caption }: { caption?: string }) {
  const Flask = ({ cx, level }: { cx: number; level: number }) => (
    <g>
      <path d={`M${cx - 6} ${level}V222.6A30 30 0 1 0 ${cx + 6} 222.6V${level}Z`} fill="#6bb4f0" />
      <path d={`M${cx - 6} 96V222.6A30 30 0 1 0 ${cx + 6} 222.6V96`} fill="none" stroke={INK} strokeWidth={2.5} />
    </g>
  );
  return (
    <Pict w={360} h={290} label="水を あたためる。水を 入れた びんを お湯に つけると、ほそい くだの 水面が 少し 上がる。" caption={caption}>
      <g transform="translate(0,-66)">
      <Bath cx={85} hot={false} />
      {Flask({ cx: 85, level: 150 })}
      <Bath cx={255} hot />
      {Flask({ cx: 255, level: 134 })}
      <path d="M233 150H277" stroke={RED} strokeWidth={2} strokeDasharray="5 4" />
      <T x={107} y={140} to={[91, 150]}>すいめん</T>
      <T x={277} y={112} to={[261, 134]} hi>あがった</T>
      <Tx x={281} y={170} size={17} fill={RED}>もとの</Tx>
      <Tx x={281} y={190} size={17} fill={RED}>たかさ</Tx>
      <T x={85} y={318} to={[85, 270]} anchor="middle">みずを いれた びん</T>
      <T x={255} y={318} to={[296, 262]} anchor="middle" hi>おゆ</T>
      <Tx x={85} y={348} anchor="middle" size={17}>まえ</Tx>
      <Tx x={255} y={348} anchor="middle" size={17}>おゆに つける</Tx>
      </g>
    </Pict>
  );
}

/** 金属: 玉は 前は 輪を 通る。あたためると 通らない */
function TaisekiKinzoku({ caption }: { caption?: string }) {
  const Ring = ({ cx }: { cx: number }) => (
    <g fill={STEEL} stroke={INK} strokeWidth={2.5}>
      <rect x={cx - 64} y={190} width={44} height={26} rx={4} />
      <rect x={cx + 20} y={190} width={44} height={26} rx={4} />
    </g>
  );
  return (
    <Pict w={360} h={226} label="金属の 玉を あたためる。前は 玉が 輪を 通ったのに、あたためた あとは 玉が ほんの 少し 大きく なって、輪に ひっかかって 通らない。" caption={caption}>
      <g transform="translate(0,-100)">
      {Ring({ cx: 85 })}
      <circle cx={85} cy={203} r={18} fill={STEEL} stroke={INK} strokeWidth={2.5} />
      {Ring({ cx: 255 })}
      <circle cx={255} cy={182} r={21.5} fill="#e8a0a0" stroke={INK} strokeWidth={2.5} />
      <T x={85} y={126} to={[85, 186]} anchor="middle">たま</T>
      <T x={120} y={156} to={[104, 203]}>すきま</T>
      <T x={4} y={252} to={[28, 218]}>わ</T>
      <T x={255} y={126} to={[255, 160]} anchor="middle" hi>ねっした たま</T>
      <Tx x={85} y={266} anchor="middle" size={17}>すきまが ある</Tx>
      <Tx x={85} y={288} anchor="middle" size={17}>(とおる)</Tx>
      <Tx x={255} y={266} anchor="middle" size={17}>ひっかかって</Tx>
      <Tx x={255} y={288} anchor="middle" size={17}>とおらない</Tx>
      <Tx x={85} y={318} anchor="middle" size={17}>まえ</Tx>
      <Tx x={255} y={318} anchor="middle" size={17}>ねっした あと</Tx>
      </g>
    </Pict>
  );
}

/** 3つの ふえ方の くらべ(ぼうの 長さは だいたい) */
function TaisekiKurabe({ caption }: { caption?: string }) {
  const R = [
    { n: "くうき", len: 230, t: "うんと ふえる", c: RED },
    { n: "みず", len: 30, t: "すこし ふえる", c: BLUE },
    { n: "きんぞく", len: 7, t: "ほんの すこし", c: SOFT },
  ];
  return (
    <Pict w={350} h={270} label="空気・水・金属を 同じように あたためた とき 増えた かさの くらべ。空気が いちばん 大きく、水は 少し、金属は ほんの 少し。" caption={caption}>
      <Tx x={175} y={26} anchor="middle" size={17}>あたためた とき ふえた かさ</Tx>
      {R.map((r, i) => {
        const y = 52 + i * 62;
        return (
          <g key={r.n}>
            <Tx x={8} y={y + 22} size={17}>{r.n}</Tx>
            <rect x={100} y={y} width={r.len} height={30} fill={r.c} stroke={INK} strokeWidth={2} />
            <Tx x={100} y={y + 52} size={17} fill={r.c === SOFT ? INK : r.c}>{r.t}</Tx>
          </g>
        );
      })}
      <Tx x={175} y={258} anchor="middle" size={15}>(ぼうの ながさは だいたいの くらべ)</Tx>
    </Pict>
  );
}

/** ひやすと へる(せっけんの まくが へこむ) */
function TaisekiHiyasu({ caption }: { caption?: string }) {
  const tube = (cx: number, y0: number) => <path d={`M${cx - 16} ${y0}V${y0 + 80}Q${cx - 16} ${y0 + 92} ${cx} ${y0 + 92}Q${cx + 16} ${y0 + 92} ${cx + 16} ${y0 + 80}V${y0}`} fill="none" stroke={INK} strokeWidth={2.5} />;
  return (
    <Pict w={340} h={250} label="試験管の 口の せっけんの まくは、冷やすと 内がわに へこむ。空気の かさが へったから。" caption={caption}>
      <Tx x={80} y={26} anchor="middle" size={17}>まえ</Tx>
      <Tx x={250} y={26} anchor="middle" size={17}>ひやした あと</Tx>
      {tube(80, 60)}
      <path d="M64 60H96" stroke="#5aa0d8" strokeWidth={3} />
      {tube(250, 60)}
      <path d="M234 60Q250 82 266 60" fill="#e6f4ff" stroke="#5aa0d8" strokeWidth={3} />
      <rect x={206} y={104} width={88} height={56} rx={6} fill="#bfe3ff" opacity={0.8} />
      <g fill="#e6f6ff" stroke="#8fc7f5" strokeWidth={1.5}><rect x={214} y={112} width={16} height={16} rx={3} /><rect x={270} y={118} width={16} height={16} rx={3} /></g>
      <T x={160} y={206} to={[250, 160]} anchor="middle">こおりみず</T>
      <T x={176} y={100} to={[240, 76]} anchor="end" hi>へこむ</T>
    </Pict>
  );
}

/** レールの すきま(ふゆ・なつ) */
function TaisekiRail({ caption }: { caption?: string }) {
  const Row = ({ y, gap, title }: { y: number; gap: number; title: string }) => (
    <g transform={`translate(0,${y})`}>
      <Tx x={12} y={20} size={17}>{title}</Tx>
      <g fill={STEEL} stroke={INK} strokeWidth={2}>
        <rect x={20} y={34} width={170 - gap / 2 - 20} height={16} /><rect x={170 + gap / 2} y={34} width={330 - 170 - gap / 2} height={16} />
        <rect x={20} y={50} width={170 - gap / 2 - 20} height={8} fill="#9aa1b8" /><rect x={170 + gap / 2} y={50} width={330 - 170 - gap / 2} height={8} fill="#9aa1b8" />
      </g>
      <g fill={BROWN}><rect x={50} y={58} width={22} height={14} /><rect x={110} y={58} width={22} height={14} /><rect x={210} y={58} width={22} height={14} /><rect x={270} y={58} width={22} height={14} /></g>
    </g>
  );
  return (
    <Pict w={350} h={230} label="レールの つなぎ目の すきま。冬は すきまが 広く、夏は レールが のびて すきまが せまく なる。" caption={caption}>
      {Row({ y: 10, gap: 26, title: "ふゆ(さむい)" })}
      {Row({ y: 118, gap: 4, title: "なつ(あつい)" })}
      <T x={175} y={106} to={[175, 50]} anchor="middle" hi>すきま 広い</T>
      <T x={175} y={214} to={[175, 158]} anchor="middle" hi>すきま せまい</T>
    </Pict>
  );
}

/* ================= 月と 星 ================= */

/** 月の うごき(みなみを 向いて 見る) */
function TsukiYumi({ caption }: { caption?: string }) {
  const P = (t: number): [number, number] => [180 - 150 * Math.cos(t), 196 - 140 * Math.sin(t)];
  const a1 = P(0.34 * Math.PI), a2 = P(0.4 * Math.PI), b1 = P(0.6 * Math.PI), b2 = P(0.66 * Math.PI);
  const M = [0.14, 0.5, 0.86].map((t) => P(t * Math.PI));
  return (
    <Pict w={360} h={250} label="月の うごき。月は ひがしの 低い ところから のぼり、みなみの 高い ところを 通って、にしの 低い ところへ しずむ。" caption={caption}>
      <rect width={360} height={250} fill="#dff1ff" />
      <rect y={196} width={360} height={54} fill="#8bc47a" />
      <path d="M30 196A150 140 0 0 1 330 196" fill="none" stroke={SOFT} strokeWidth={3} strokeDasharray="7 6" />
      {M.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={17} fill="#fff3b0" stroke={INK} strokeWidth={2} />)}
      <Arrow from={a1} to={a2} color={BLUE} width={4} />
      <Arrow from={b1} to={b2} color={BLUE} width={4} />
      <T x={12} y={80} to={[M[0][0], M[0][1] - 17]} hi>のぼる</T>
      <T x={180} y={22} to={[M[1][0], M[1][1] - 17]} anchor="middle" hi>みなみの たかい ところ</T>
      <T x={348} y={80} to={[M[2][0], M[2][1] - 17]} anchor="end" hi>しずむ</T>
      <Tx x={30} y={232} anchor="middle" size={17}>ひがし</Tx>
      <Tx x={180} y={232} anchor="middle" size={17}>みなみ</Tx>
      <Tx x={330} y={232} anchor="middle" size={17}>にし</Tx>
    </Pict>
  );
}

/** 月の 形: しんげつ → まんげつ(みぎから ふえる)、まんげつ → しんげつ(ひだりから かける) */
function PhaseRow({ caption, waxing }: { caption?: string; waxing: boolean }) {
  const ph = waxing ? [0, 0.25, 0.5, 0.78, 1] : [1, 0.78, 0.5, 0.25, 0];
  const lit = waxing ? "right" : "left";
  const days = waxing ? ["0にち", "3にち", "7にち", "10にち", "15にち"] : ["15にち", "18にち", "22にち", "26にち", "29にち"];
  const names = waxing ? ["しんげつ", "みかづき", "はんげつ", "", "まんげつ"] : ["まんげつ", "", "はんげつ", "", "しんげつ"];
  return (
    <Pict w={360} h={264} label={waxing ? "月の 形。新月から 満月まで、日が たつと 右がわから 光る ところが ふえて いく。" : "月の 形。満月から 新月まで、日が たつと 左がわから かけて いく。"} caption={caption}>
      <Tx x={180} y={26} anchor="middle" size={17}>{waxing ? "しんげつ → まんげつ" : "まんげつ → しんげつ"}</Tx>
      {ph.map((f, k) => {
        const x = 36 + 72 * k;
        return (
          <g key={k}>
            {f === 0 ? <circle cx={x} cy={84} r={24} fill="none" stroke={INK} strokeWidth={2} strokeDasharray="4 3" /> : <Moon cx={x} cy={84} r={24} lit={lit} f={f} />}
            {names[k] && <Tx x={x} y={138} anchor="middle" size={16}>{names[k]}</Tx>}
            <Tx x={x} y={162} anchor="middle" size={17} fill={SOFT}>{days[k]}</Tx>
          </g>
        );
      })}
      <Tx x={180} y={196} anchor="middle" size={17}>ひにちが たつ</Tx>
      <Arrow from={[24, 212]} to={[336, 212]} color={BLUE} width={4} />
      <Tx x={180} y={248} anchor="middle" size={17}>{waxing ? "みぎから ひかる ところが ふえる" : "ひだりから かけて いく"}</Tx>
    </Pict>
  );
}

function TsukiKatachi({ caption }: { caption?: string }) {
  return <PhaseRow caption={caption} waxing />;
}

function TsukiKatachi2({ caption }: { caption?: string }) {
  return <PhaseRow caption={caption} waxing={false} />;
}

/** なぜ 形が かわる: 太陽の 光は いつも 右から。月の いちが かわると 見える ぶぶんが かわる */
function TsukiWake({ caption }: { caption?: string }) {
  const E = [150, 130];
  const R = 86;
  const M: [number, number][] = [[E[0] + R, E[1]], [E[0], E[1] - R], [E[0] - R, E[1]], [E[0], E[1] + R]];
  const B: [number, number][] = [[236, 98], [118, 44], [32, 130], [118, 216]];
  const view: { f: number; lit: "right" | "left"; n: string }[] = [
    { f: 0, lit: "right", n: "しんげつ" }, { f: 0.5, lit: "right", n: "はんげつ" }, { f: 1, lit: "right", n: "まんげつ" }, { f: 0.5, lit: "left", n: "はんげつ" },
  ];
  return (
    <Pict w={360} h={376} label="月が 地球の まわりを 回ると、太陽の 光が 当たる がわは いつも 太陽の ほう。地球から 見える 光る ぶぶんが かわり、月の 形が かわって 見える。" caption={caption}>
      <Tx x={8} y={20} size={17}>たいようの ひかりは いつも みぎから</Tx>
      <circle cx={E[0]} cy={E[1]} r={R} fill="none" stroke={SOFT} strokeWidth={2} strokeDasharray="6 6" />
      <circle cx={330} cy={130} r={26} fill={YELLOW} stroke={INK} strokeWidth={2.5} />
      {[50, 90, 130, 170, 210].map((y) => <Arrow key={y} from={[298, y]} to={[262, y]} color={YELLOW} width={4} />)}
      <circle cx={E[0]} cy={E[1]} r={20} fill="#6bb4f0" stroke={INK} strokeWidth={2.5} />
      <path d="M142 124Q150 116 158 124Q156 134 148 138Q142 132 142 124Z" fill="#7fc47a" />
      {M.map(([x, y], i) => <Moon key={i} cx={x} cy={y} r={16} lit="right" f={0.5} />)}
      {B.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={13} fill="#fff" stroke={INK} strokeWidth={2} />
          <text x={x} y={y + 6} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>{i + 1}</text>
        </g>
      ))}
      <T x={E[0]} y={174} to={[E[0], 150]} anchor="middle">ちきゅう</T>
      <T x={346} y={196} to={[330, 156]} anchor="end">たいよう</T>
      <Tx x={180} y={268} anchor="middle" size={17}>ちきゅうから みえる つき</Tx>
      {view.map((v, i) => {
        const x = 45 + 90 * i;
        return (
          <g key={i}>
            <circle cx={x} cy={292} r={13} fill="#fff" stroke={INK} strokeWidth={2} />
            <text x={x} y={298} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>{i + 1}</text>
            {v.f === 0 ? <circle cx={x} cy={334} r={22} fill="none" stroke={INK} strokeWidth={2} strokeDasharray="4 3" /> : <Moon cx={x} cy={334} r={22} lit={v.lit} f={v.f} />}
            <Tx x={x} y={372} anchor="middle" size={17}>{v.n}</Tx>
          </g>
        );
      })}
    </Pict>
  );
}

/** 月が 光って 見える わけ */
function TsukiHikari({ caption }: { caption?: string }) {
  return (
    <Pict w={350} h={250} label="月は 自分では 光らない。太陽の 光が 当たって いる がわが 光って 見える。" caption={caption}>
      <circle cx={310} cy={100} r={28} fill={YELLOW} stroke={INK} strokeWidth={2.5} />
      <g stroke={YELLOW} strokeWidth={4} strokeLinecap="round"><path d="M310 56V66M310 134V144M266 100H276M344 100H354M278 68L284 74M342 68L336 74M278 132L284 126M342 132L336 126" /></g>
      <circle cx={170} cy={100} r={42} fill="#3b4067" stroke={INK} strokeWidth={2.5} />
      <path d="M170 58A42 42 0 0 1 170 142Z" fill="#fff3b0" />
      <circle cx={170} cy={100} r={42} fill="none" stroke={INK} strokeWidth={2.5} />
      <Arrow from={[270, 84]} to={[222, 84]} color={YELLOW} width={4} />
      <Arrow from={[270, 100]} to={[222, 100]} color={YELLOW} width={4} />
      <Arrow from={[270, 116]} to={[222, 116]} color={YELLOW} width={4} />
      <path d="M170 150V186" stroke={INK} strokeWidth={2} strokeDasharray="4 4" />
      <ellipse cx={170} cy={204} rx={24} ry={13} fill="#fff" stroke={INK} strokeWidth={2.5} /><circle cx={170} cy={204} r={7} fill={INK} />
      <T x={250} y={34} to={[200, 80]} anchor="middle" hi>あかるい ほう</T>
      <T x={60} y={34} to={[148, 90]} anchor="middle">くらい ほう</T>
      <T x={310} y={178} to={[310, 134]} anchor="middle">たいよう</T>
      <T x={100} y={152} to={[134, 120]} anchor="middle">つき</T>
      <T x={250} y={232} to={[196, 208]} anchor="middle">わたしの め</T>
    </Pict>
  );
}

/** 夏の大三角 */
function Star({ cx, cy, r, fill }: { cx: number; cy: number; r: number; fill: string }) {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rr = i % 2 === 0 ? r : r * 0.45;
    return `${cx + rr * Math.cos(a)},${cy + rr * Math.sin(a)}`;
  }).join(" ");
  return <polygon points={pts} fill={fill} />;
}

function TsukiDaisankaku({ caption }: { caption?: string }) {
  const S = [{ n: "ベガ", x: 64, y: 78, r: 13, f: "#ffffff" }, { n: "デネブ", x: 138, y: 102, r: 9, f: "#cfe3ff" }, { n: "アルタイル", x: 84, y: 162, r: 11, f: "#ffe9a0" }];
  const dx = 110;
  const dy = 34;
  const tri = (ox: number, oy: number) => `M${S[0].x + ox} ${S[0].y + oy}L${S[1].x + ox} ${S[1].y + oy}L${S[2].x + ox} ${S[2].y + oy}Z`;
  return (
    <Pict w={350} h={300} label="夏の大三角を 南を 向いて 見た 夜空。夜8時の ベガ・デネブ・アルタイルの 三角が、夜10時には 形は そのままで 西の ほうへ 動く。" caption={caption}>
      <rect width={350} height={300} rx={10} fill="#1c2354" />
      <rect y={236} width={350} height={64} fill="#3d6b46" />
      <path d="M0 236H350" stroke="#fff" strokeWidth={2} />
      <text x={10} y={26} fontSize={15} fontWeight={900} fill="#9fb4ff">うすい ほし = よる 8じ</text>
      <text x={10} y={46} fontSize={15} fontWeight={900} fill="#fff">あかるい ほし = よる 10じ</text>
      <path d={tri(0, 0)} fill="none" stroke="#8fb0ff" strokeWidth={1.6} strokeDasharray="4 3" opacity={0.7} />
      {S.map((s) => <g key={s.n} opacity={0.5}><Star cx={s.x} cy={s.y} r={s.r} fill={s.f} /></g>)}
      <path d={tri(dx, dy)} fill="none" stroke="#fff" strokeWidth={1.8} strokeDasharray="4 3" />
      {S.map((s) => <Star key={s.n} cx={s.x + dx} cy={s.y + dy} r={s.r} fill={s.f} />)}
      {S.map((s) => <Arrow key={s.n} from={[s.x + 18, s.y + 4]} to={[s.x + dx - 18, s.y + dy - 4]} color="#8fb0ff" width={2} />)}
      <text x={46} y={84} fontSize={15} fontWeight={900} fill="#fff" textAnchor="end">ベガ</text>
      <text x={138} y={132} fontSize={15} fontWeight={900} fill="#fff" textAnchor="middle">デネブ</text>
      <text x={84} y={194} fontSize={15} fontWeight={900} fill="#fff" textAnchor="middle">アルタイル</text>
      <Tx x={50} y={270} anchor="middle" size={17}>ひがし</Tx>
      <Tx x={175} y={270} anchor="middle" size={17}>みなみ</Tx>
      <Tx x={300} y={270} anchor="middle" size={17}>にし</Tx>
      <Tx x={175} y={222} anchor="middle" size={17} fill={BLUE}>ぜんたいが にしへ うごく</Tx>
    </Pict>
  );
}

export const E4 = {
  "kisetsu-seibutsu-yonkisetsu": KisetsuYonkisetsu,
  "kisetsu-seibutsu-fuyugoshi": KisetsuFuyugoshi,
  "kisetsu-seibutsu-fuyume": KisetsuFuyume,
  "tenki-kion-taiyou": TenkiTaiyou,
  "tenki-kion-hyakuyobako": TenkiHyakuyobako,
  "tenki-kion-kurabe": TenkiKurabe,
  "karada-hone-ude": KaradaUde,
  "karada-hone-magenobi": KaradaMagenobi,
  "karada-hone-zenshin": KaradaZenshin,
  "denryuu-tsunagikata": DenryuuTsunagikata,
  "denryuu-kenryuukei": DenryuuKenryuukei,
  "denryuu-kaichu": DenryuuKaichu,
  "denryuu-hantai": DenryuuHantai,
  "denryuu-graph": DenryuuGraph,
  "amamizu-nagare": AmamizuNagare,
  "amamizu-tsubu": AmamizuTsubu,
  "amamizu-machi": AmamizuMachi,
  "atatamarikata-kinzoku": AtatamarikataKinzoku,
  "atatamarikata-mizu": AtatamarikataMizu,
  "atatamarikata-heya": AtatamarikataHeya,
  "atatamarikata-furo": AtatamarikataFuro,
  "kuuki-mizu-deppou": KuukiDeppou,
  "kuuki-mizu-sankoma": KuukiSankoma,
  "kuuki-mizu-chuusha": KuukiChuusha,
  "kuuki-mizu-chuusha-mizu": KuukiChuushaMizu,
  "kuuki-mizu-tsubu": KuukiTsubu,
  "mizu-sugata-jouhatsu": MizuJouhatsu,
  "mizu-sugata-jouhatsu2": MizuJouhatsu2,
  "mizu-sugata-meguri": MizuMeguri,
  "mizu-sugata-sugata": MizuSugata,
  "mizu-sugata-yuge": MizuYuge,
  "mizu-sugata-koori": MizuKoori,
  "mizu-sugata-ketsuro": MizuKetsuro,
  "taiseki-ondo-pingpong": TaisekiPingpong,
  "taiseki-ondo-kuuki": TaisekiKuuki,
  "taiseki-ondo-mizu": TaisekiMizu,
  "taiseki-ondo-kinzoku": TaisekiKinzoku,
  "taiseki-ondo-kurabe": TaisekiKurabe,
  "taiseki-ondo-hiyasu": TaisekiHiyasu,
  "taiseki-ondo-rail": TaisekiRail,
  "tsuki-hoshi-yumi": TsukiYumi,
  "tsuki-hoshi-katachi": TsukiKatachi,
  "tsuki-hoshi-katachi2": TsukiKatachi2,
  "tsuki-hoshi-wake": TsukiWake,
  "tsuki-hoshi-hikari": TsukiHikari,
  "tsuki-hoshi-daisankaku": TsukiDaisankaku,
};
