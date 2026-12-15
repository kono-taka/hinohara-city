import { Pict, Tag, INK, SOFT, RED, BLUE, GREEN, YELLOW, SKY } from "./kit";

/*
 * 5年 算数の 絵。書き方は e3.tsx と kit.tsx を見る。
 * 絵の中の字は ふりがなが 出ないので ひらがな(数と 単位は そのまま)。字の大きさは 16 いじょう。
 * 部品は 関数の 外に 置く(eslint)。
 */

const ORANGE = "#f59e0b";
const VIOLET = "#8b5cf6";
const PINK = "#ec4899";
const PALE_Y = "#fff3c4";
const PALE_B = "#d9ecff";
const PALE_G = "#dff5e3";
const WALL = "#d8c9a8";
const WATER = "#9fd3f5";

const pts = (a: number[][]) => a.map((p) => `${p[0]},${p[1]}`).join(" ");

/** 字(白ぶちつき)。Tag と ちがって 線は つかない */
function T({ x, y, anchor = "start", color = INK, size = 16, children }: { x: number; y: number; anchor?: "start" | "middle" | "end"; color?: string; size?: number; children: string }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={900} fill={color} stroke="#fff" strokeWidth={4} paintOrder="stroke">
      {children}
    </text>
  );
}

/** 頂点 v で、a へ向かう線と b へ向かう線の あいだの 角(おうぎ形) */
function Sector({ v, a, b, r, fill }: { v: number[]; a: number[]; b: number[]; r: number; fill: string }) {
  const da = Math.hypot(a[0] - v[0], a[1] - v[1]);
  const db = Math.hypot(b[0] - v[0], b[1] - v[1]);
  const ua = [(a[0] - v[0]) / da, (a[1] - v[1]) / da];
  const ub = [(b[0] - v[0]) / db, (b[1] - v[1]) / db];
  const cross = ua[0] * ub[1] - ua[1] * ub[0];
  const sweep = cross > 0 ? 1 : 0;
  return <path d={`M${v[0]} ${v[1]}L${v[0] + r * ua[0]} ${v[1] + r * ua[1]}A${r} ${r} 0 0 ${sweep} ${v[0] + r * ub[0]} ${v[1] + r * ub[1]}Z`} fill={fill} stroke={INK} strokeWidth={1.2} />;
}

/** v を かなめに、角度 a0(下が 0、左まわり)から sw 度ひらいた おうぎ形 */
function Wedge({ v, a0, sw, r, fill }: { v: number[]; a0: number; sw: number; r: number; fill: string }) {
  const rad = (d: number) => (d * Math.PI) / 180;
  const p = (d: number) => [v[0] + r * Math.cos(rad(d)), v[1] - r * Math.sin(rad(d))];
  const s = p(a0);
  const e = p(a0 + sw);
  return <path d={`M${v[0]} ${v[1]}L${s[0]} ${s[1]}A${r} ${r} 0 0 0 ${e[0]} ${e[1]}Z`} fill={fill} stroke={INK} strokeWidth={1.2} />;
}

/** 辺の 中ほどに 同じ長さの しるし(ななめの 小さな 線)を n本 */
function Ticks({ a, b, n }: { a: number[]; b: number[]; n: number }) {
  const mx = (a[0] + b[0]) / 2;
  const my = (a[1] + b[1]) / 2;
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const ux = (b[0] - a[0]) / d;
  const uy = (b[1] - a[1]) / d;
  const nx = -uy;
  const ny = ux;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const o = (i - (n - 1) / 2) * 7;
        const cx = mx + ux * o;
        const cy = my + uy * o;
        return <line key={i} x1={cx - nx * 7} y1={cy - ny * 7} x2={cx + nx * 7} y2={cy + ny * 7} stroke={RED} strokeWidth={2.5} />;
      })}
    </g>
  );
}

/* ---------- 体積: 積み木(立方体)を 斜めから 見た 図 ---------- */

type CubeSpec = { w: number; d: number; h: number; s: number; ox: number; oy: number; colors: string[] };

/** 立方体の まとまり。k だん目の 色は colors[k]。うしろから 手前の じゅんに かく */
function Cubes({ w, d, h, s, ox, oy, colors }: CubeSpec) {
  const a = s * 0.866;
  const b = s * 0.5;
  const P = (x: number, y: number, z: number) => [ox + (x - y) * a, oy + (x + y) * b - z * s];
  const list: { i: number; j: number; k: number }[] = [];
  for (let k = 0; k < h; k++) for (let i = 0; i < w; i++) for (let j = 0; j < d; j++) list.push({ i, j, k });
  list.sort((p, q) => p.i + p.j + p.k - (q.i + q.j + q.k) || p.k - q.k);
  return (
    <g strokeLinejoin="round">
      {list.map(({ i, j, k }) => {
        const c = colors[k % colors.length];
        return (
          <g key={`${i}-${j}-${k}`} stroke={INK} strokeWidth={1}>
            <polygon points={pts([P(i, j, k + 1), P(i + 1, j, k + 1), P(i + 1, j + 1, k + 1), P(i, j + 1, k + 1)])} fill={c} />
            <polygon points={pts([P(i, j + 1, k), P(i + 1, j + 1, k), P(i + 1, j + 1, k + 1), P(i, j + 1, k + 1)])} fill={c} />
            <polygon points={pts([P(i, j + 1, k), P(i + 1, j + 1, k), P(i + 1, j + 1, k + 1), P(i, j + 1, k + 1)])} fill="#000" opacity={0.12} />
            <polygon points={pts([P(i + 1, j, k), P(i + 1, j + 1, k), P(i + 1, j + 1, k + 1), P(i + 1, j, k + 1)])} fill={c} />
            <polygon points={pts([P(i + 1, j, k), P(i + 1, j + 1, k), P(i + 1, j + 1, k + 1), P(i + 1, j, k + 1)])} fill="#000" opacity={0.28} />
          </g>
        );
      })}
    </g>
  );
}

function TaisekiTsumiki({ caption }: { caption?: string }) {
  const s = 34;
  const a = s * 0.866;
  const b = s * 0.5;
  const ox = 120;
  const oy = 92;
  const P = (x: number, y: number, z: number) => [ox + (x - y) * a, oy + (x + y) * b - z * s];
  const top = P(1.5, 1, 2);
  const low = P(3, 1, 0.5);
  return (
    <Pict w={340} h={205} label="積み木の箱。3こ・2このならびが、上と下の2だん。上のだんは6こ、下のだんも6こ。" caption={caption}>
      <Cubes w={3} d={2} h={2} s={s} ox={ox} oy={oy} colors={[SKY, YELLOW]} />
      <Tag size={16} x={218} y={50} to={[top[0] + 6, top[1]]} hi>うえの だん 6こ</Tag>
      <Tag size={17} x={218} y={150} to={[low[0] + 4, low[1] + 4]}>したの だん 6こ</Tag>
    </Pict>
  );
}

function Taiseki1cm3({ caption }: { caption?: string }) {
  const s = 72;
  const a = s * 0.866;
  const ox = 130;
  const oy = 90;
  const P = (x: number, y: number, z: number) => [ox + (x - y) * a, oy + (x + y) * s * 0.5 - z * s];
  const r = P(1, 0.5, 0);
  const l = P(0.5, 1, 0);
  const v = P(0, 1, 0.5);
  return (
    <Pict w={340} h={200} label="1辺が1cmの立方体。1cm³の大きさ。" caption={caption}>
      <Cubes w={1} d={1} h={1} s={s} ox={ox} oy={oy} colors={[YELLOW]} />
      <Tag size={19} x={r[0] + 22} y={r[1] + 22} to={[r[0], r[1]]}>1cm</Tag>
      <Tag size={19} x={l[0] - 8} y={l[1] + 30} to={[l[0], l[1]]} anchor="end">1cm</Tag>
      <Tag size={19} x={v[0] - 12} y={v[1] + 4} to={[v[0], v[1]]} anchor="end">1cm</Tag>
      <T x={262} y={60} color={RED} size={20}>1cm³</T>
    </Pict>
  );
}

function TaisekiDan({ caption }: { caption?: string }) {
  const s = 24;
  const a = s * 0.866;
  const b = s * 0.5;
  const ox = 110;
  const oy = 138;
  const P = (x: number, y: number, z: number) => [ox + (x - y) * a, oy + (x + y) * b - z * s];
  const baseC = P(2, 2.2, 0.5);
  const hh = P(4, 3, 5);
  return (
    <Pict w={340} h={250} label="たて3こ・よこ4この1だん(12こ)が、5だん重なった積み木の箱。いちばん下の1だんに色をつけた。" caption={caption}>
      <Cubes w={4} d={3} h={5} s={s} ox={ox} oy={oy} colors={[YELLOW, PALE_B, PALE_B, PALE_B, PALE_B]} />
      <Tag x={210} y={196} to={[baseC[0] + 10, baseC[1] + 22]} hi>1だんに 3×4=12こ</Tag>
      <Tag x={228} y={90} to={[hh[0] + 4, hh[1] + 30]}>5だん</Tag>
      {[1, 2, 3, 4, 5].map((k) => (
        <T key={k} x={P(0, 3, k - 0.5)[0] - 8} y={P(0, 3, k - 0.5)[1] + 6} anchor="end" size={16}>{String(k)}</T>
      ))}
    </Pict>
  );
}

function Taiseki1m3({ caption }: { caption?: string }) {
  const s = 100;
  const a = s * 0.866;
  const ox = 150;
  const oy = 110;
  const P = (x: number, y: number, z: number) => [ox + (x - y) * a, oy + (x + y) * s * 0.5 - z * s];
  const r = P(1, 0.5, 0);
  const l = P(0.5, 1, 0);
  const v = P(0, 1, 0.5);
  return (
    <Pict w={340} h={250} label="1辺が1m(100cm)の立方体。これが1m³。1だんに100×100こ、100だん。" caption={caption}>
      <Cubes w={1} d={1} h={1} s={s} ox={ox} oy={oy} colors={[PALE_B]} />
      {Array.from({ length: 9 }, (_, i) => {
        const t = (i + 1) / 10;
        const p1 = P(t, 0, 1);
        const p2 = P(t, 1, 1);
        const q1 = P(0, t, 1);
        const q2 = P(1, t, 1);
        return (
          <g key={i} stroke={INK} strokeWidth={0.8} opacity={0.5}>
            <line x1={p1[0]} y1={p1[1]} x2={p2[0]} y2={p2[1]} />
            <line x1={q1[0]} y1={q1[1]} x2={q2[0]} y2={q2[1]} />
          </g>
        );
      })}
      <Tag size={19} x={r[0] + 20} y={r[1] + 28} to={[r[0], r[1]]}>1m</Tag>
      <Tag size={19} x={l[0] - 10} y={l[1] + 40} to={[l[0], l[1]]} anchor="end">1m</Tag>
      <Tag size={19} x={v[0] - 12} y={v[1]} to={[v[0], v[1]]} anchor="end">1m</Tag>
      <T x={170} y={244} anchor="middle" size={16}>1m=100cm。上の面は 100×100こ</T>
    </Pict>
  );
}

function Taiseki1L({ caption }: { caption?: string }) {
  const s = 80;
  const a = s * 0.866;
  const ox = 135;
  const oy = 96;
  const P = (x: number, y: number, z: number) => [ox + (x - y) * a, oy + (x + y) * s * 0.5 - z * s];
  const r = P(1, 0.5, 0);
  const l = P(0.5, 1, 0);
  const v = P(0, 1, 0.5);
  return (
    <Pict w={340} h={230} label="1辺が10cmの立方体の入れもの。10×10×10=1000cm³。水がいっぱいで、ちょうど1L。" caption={caption}>
      <Cubes w={1} d={1} h={1} s={s} ox={ox} oy={oy} colors={[WATER]} />
      <Tag size={19} x={r[0] + 24} y={r[1] + 24} to={[r[0], r[1]]}>10cm</Tag>
      <Tag size={19} x={l[0] - 10} y={l[1] + 34} to={[l[0], l[1]]} anchor="end">10cm</Tag>
      <Tag size={19} x={v[0] - 12} y={v[1]} to={[v[0], v[1]]} anchor="end">10cm</Tag>
      <T x={246} y={80} color={RED} size={22}>1L</T>
      <T x={246} y={106} size={16}>みずが</T>
      <T x={246} y={128} size={16}>いっぱい</T>
      <T x={170} y={212} anchor="middle" size={17}>10×10×10=1000cm³</T>
    </Pict>
  );
}

function TaisekiHako({ caption }: { caption?: string }) {
  const s = 22;
  const a = s * 0.866;
  return (
    <Pict w={340} h={245} label="形のちがう2つの箱。箱あは たて3cm・よこ4cm・高さ2cmでひらべったい。箱いは たて2cm・よこ2cm・高さ5cmで細長い。" caption={caption}>
      <T x={170} y={22} anchor="middle" size={16}>どちらが おおきい?</T>
      <Cubes w={4} d={3} h={2} s={s} ox={20 + 3 * a} oy={125} colors={[SKY]} />
      <Cubes w={2} d={2} h={5} s={s} ox={200 + 2 * a} oy={150} colors={[YELLOW]} />
      <T x={92} y={232} anchor="middle" size={22}>あ</T>
      <T x={238} y={232} anchor="middle" size={22}>い</T>
    </Pict>
  );
}

function TaisekiMasuTsumiki({ caption }: { caption?: string }) {
  const s = 24;
  const a = s * 0.866;
  return (
    <Pict w={340} h={190} label="面積は、1cm²のますが4こ分。体積は、1cm³の積み木が4こ分。" caption={caption}>
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={26 + (i % 2) * 40} y={50 + Math.floor(i / 2) * 40} width={40} height={40} fill={PALE_Y} stroke={INK} strokeWidth={2} />
      ))}
      <T x={66} y={28} anchor="middle" size={16}>めんせき</T>
      <T x={66} y={150} anchor="middle" size={16}>ますの 4こぶん</T>
      <Cubes w={2} d={2} h={1} s={s} ox={250} oy={70} colors={[YELLOW]} />
      <T x={250} y={28} anchor="middle" size={16}>たいせき</T>
      <T x={250} y={150} anchor="middle" size={16}>つみきの 4こぶん</T>
    </Pict>
  );
}

function TaisekiUchinori({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={200} label="水そうを正面から見た図。そとの長さ22cm、かべのあつみが1cmずつで、内のりは20cm。" caption={caption}>
      <rect x={60} y={40} width={220} height={120} fill={WALL} stroke={INK} strokeWidth={2} />
      <rect x={70} y={40} width={200} height={110} fill={SKY} stroke={INK} strokeWidth={2} />
      <line x1={60} y1={26} x2={280} y2={26} stroke={INK} strokeWidth={2} />
      <line x1={60} y1={20} x2={60} y2={32} stroke={INK} strokeWidth={2} />
      <line x1={280} y1={20} x2={280} y2={32} stroke={INK} strokeWidth={2} />
      <T x={170} y={18} anchor="middle">そとの ながさ 22cm</T>
      <line x1={70} y1={95} x2={270} y2={95} stroke={RED} strokeWidth={3} />
      <line x1={70} y1={87} x2={70} y2={103} stroke={RED} strokeWidth={3} />
      <line x1={270} y1={87} x2={270} y2={103} stroke={RED} strokeWidth={3} />
      <T x={170} y={82} anchor="middle" color={RED}>うちのり 20cm</T>
      <T x={170} y={190} anchor="middle">みずが はいるのは、かべの うちがわ</T>
    </Pict>
  );
}

/* ---------- 小数の かけ算・わり算の 筆算 ---------- */

/** 右ぞろえの 筆算の 1行。end は 右はしの x。文字は 等はば(1字 18) */
function Row({ s, end, y, color = INK, size = 30 }: { s: string; end: number; y: number; color?: string; size?: number }) {
  return (
    <text x={end} y={y} textAnchor="end" fontSize={size} fontWeight={900} fontFamily="monospace" fill={color}>
      {s}
    </text>
  );
}

function KakezanHissan({ caption }: { caption?: string }) {
  const end = 190;
  return (
    <Pict w={340} h={275} label="2.4×1.3の筆算。小数点をないものとして24×13=312。小数点の右の数字は1こと1こで2こ。答えの右から2けた(12)の左に小数点をうつと3.12。" caption={caption}>
      <rect x={end - 18} y={14} width={18} height={36} fill={BLUE} opacity={0.25} />
      <rect x={end - 18} y={52} width={18} height={36} fill={BLUE} opacity={0.25} />
      <rect x={end - 36} y={190} width={36} height={36} fill={RED} opacity={0.25} />
      <Row s="2.4" end={end} y={42} />
      <Row s="×1.3" end={end} y={80} />
      <line x1={90} y1={92} x2={end + 6} y2={92} stroke={INK} strokeWidth={2} />
      <Row s="72" end={end} y={128} />
      <Row s="24" end={end - 18} y={166} />
      <line x1={90} y1={178} x2={end + 6} y2={178} stroke={INK} strokeWidth={2} />
      <Row s="3.12" end={end} y={218} />
      <T x={208} y={40} color={BLUE}>点の右は 1こ</T>
      <T x={208} y={78} color={BLUE}>点の右は 1こ</T>
      <T x={208} y={206} color={RED}>あわせて 2こ</T>
      <T x={208} y={228} color={RED}>その 左に 点</T>
      <T x={170} y={262} anchor="middle" size={16}>312の 右から 2けた(12)の 左に 点</T>
    </Pict>
  );
}

function KakezanHissan0({ caption }: { caption?: string }) {
  const end = 190;
  return (
    <Pict w={340} h={230} label="0.7×0.2の筆算。7×2=14。小数点の右は1こと1こで2こ。答えの右から2けたの左に点をうつと数字が足りないので、点の前に0を書いて0.14。" caption={caption}>
      <rect x={end - 18} y={14} width={18} height={36} fill={BLUE} opacity={0.25} />
      <rect x={end - 18} y={52} width={18} height={36} fill={BLUE} opacity={0.25} />
      <Row s="0.7" end={end} y={42} />
      <Row s="×0.2" end={end} y={80} />
      <line x1={90} y1={92} x2={end + 6} y2={92} stroke={INK} strokeWidth={2} />
      <Row s="14" end={end} y={126} />
      <line x1={90} y1={140} x2={end + 6} y2={140} stroke={INK} strokeWidth={2} />
      <rect x={end - 54} y={150} width={18} height={36} fill={RED} opacity={0.3} />
      <Row s="0.14" end={end} y={178} />
      <T x={208} y={40} color={BLUE}>点の右は 1こ</T>
      <T x={208} y={78} color={BLUE}>点の右は 1こ</T>
      <T x={208} y={166} color={RED}>前に 0を</T>
      <T x={208} y={188} color={RED}>書く</T>
      <T x={170} y={218} anchor="middle" size={16}>右から 2けたの 左に 点。足りない所は 0</T>
    </Pict>
  );
}

type DivSpec = {
  divisor: string;
  dividend: string;
  hi?: number[];
  quo: { col: number; s: string };
  rows: { s: string; end: number; line?: boolean }[];
  top: string[];
  notes: string[];
};

/** わり算の 筆算(等はば)。dividend の 1字ずつが 1列 */
function Div({ divisor, dividend, hi = [], quo, rows, top, notes }: DivSpec) {
  const x0 = 110;
  const cw = 18;
  const col = (c: number) => x0 + c * cw;
  const n = dividend.length;
  return (
    <g>
      {top.map((t, i) => (
        <T key={i} x={20} y={24 + i * 22}>{t}</T>
      ))}
      {hi.map((c) => (
        <rect key={c} x={col(c)} y={96} width={cw} height={32} fill={RED} opacity={0.25} />
      ))}
      <Row s={quo.s} end={col(quo.col) + quo.s.length * cw} y={104} color={RED} />
      <path d={`M${x0 - 6} 146L${x0 - 6} 108Q${x0 - 6} 104 ${x0 - 2} 104H${col(n) + 6}`} fill="none" stroke={INK} strokeWidth={2} />
      <Row s={divisor} end={x0 - 14} y={146} />
      <Row s={dividend} end={col(n)} y={140} />
      {rows.map((r, i) => {
        const yy = 154 + i * 36;
        return (
          <g key={i}>
            <Row s={r.s} end={col(r.end + 1)} y={yy + 24} />
            {r.line && <line x1={col(Math.max(0, r.end + 1 - r.s.length))} y1={yy + 32} x2={col(r.end + 1)} y2={yy + 32} stroke={INK} strokeWidth={2} />}
          </g>
        );
      })}
      {notes.map((t, i) => (
        <T key={i} x={col(n) + 22} y={134 + i * 24} color={BLUE}>{t}</T>
      ))}
    </g>
  );
}

function WarizanHissan({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={320} label="2.88÷0.8の筆算。わる数の小数点を右へ1つうつして8にし、わられる数も右へ1つうつして28.8。28.8÷8=3.6。商の小数点は、うつしたあとのわられる数の小数点の真上。" caption={caption}>
      <Div
        top={["2.88÷0.8 の点を 右へ1つ", "うつして、28.8÷8 にする。"]}
        divisor="8"
        dividend="28.8"
        quo={{ col: 1, s: "3.6" }}
        hi={[2]}
        rows={[{ s: "24", end: 1, line: true }, { s: "48", end: 3 }, { s: "48", end: 3, line: true }, { s: "0", end: 3 }]}
        notes={["商の点は、", "わられる数の", "点の真上"]}
      />
    </Pict>
  );
}

function WarizanAmari({ caption }: { caption?: string }) {
  const x0 = 110;
  const cw = 18;
  const col = (c: number) => x0 + c * cw;
  return (
    <Pict w={340} h={330} label="7.4÷1.8の筆算。点をうつして74÷18。商は4で、のこりは2。あまりの小数点は、もとの7.4の点の真下にそろえるので、あまりは0.2。" caption={caption}>
      <Div
        top={["7.4÷1.8 の点を うつして", "74÷18。商は4。"]}
        divisor="18"
        dividend="74"
        quo={{ col: 1, s: "4" }}
        rows={[{ s: "72", end: 1, line: true }, { s: "2", end: 1 }]}
        notes={[]}
      />
      <circle cx={col(1)} cy={134} r={4} fill={RED} />
      <T x={col(2) + 24} y={134} color={RED} size={16}>7.4の もとの点</T>
      <line x1={col(1)} y1={140} x2={col(1)} y2={208} stroke={RED} strokeWidth={2} strokeDasharray="4 3" />
      <circle cx={col(1)} cy={208} r={4} fill={RED} />
      <Row s="0" end={col(1) - 8} y={214} color={RED} />
      <T x={col(2) + 24} y={218} color={RED} size={16}>あまりは 0.2</T>
      <T x={170} y={290} anchor="middle" size={16}>あまりの点は、もとの点の まっすぐ下</T>
    </Pict>
  );
}

function WarizanTen({ caption }: { caption?: string }) {
  const x0 = 120;
  const cw = 18;
  return (
    <Pict w={340} h={170} label="2.88÷0.8の筆算。わる数の0.8の点を右へ1つうつして8、わられる数の2.88の点も右へ1つうつして28.8。" caption={caption}>
      <T x={14} y={22} size={16}>うつす まえ</T>
      <path d={`M${x0 - 6} 80L${x0 - 6} 44Q${x0 - 6} 40 ${x0 - 2} 40H${x0 + 4 * cw + 6}`} fill="none" stroke={INK} strokeWidth={2} />
      <Row s="0.8" end={x0 - 14} y={80} />
      <Row s="2.88" end={x0 + 4 * cw} y={74} />
      <T x={x0 - 41} y={50} anchor="middle" color={RED} size={22}>×</T>
      <T x={x0 + 27} y={32} anchor="middle" color={RED} size={22}>×</T>
      <T x={14} y={120} size={16}>うつした あと</T>
      <Row s="8" end={x0 - 14} y={156} />
      <Row s="28.8" end={x0 + 4 * cw} y={150} />
      <T x={x0 + 4 * cw + 14} y={150} color={RED} size={16}>点は 右へ 1つ</T>
    </Pict>
  );
}

function WarizanSusumu({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={320} label="6.3÷1.8の筆算。点をうつして63÷18。3あまり9で、あまりの右に0をつけて90。90÷18=5。商は3.5。" caption={caption}>
      <Div
        top={["6.3÷1.8 の点を 右へ1つ", "うつして、63÷18 にする。"]}
        divisor="18"
        dividend="63.0"
        quo={{ col: 1, s: "3.5" }}
        hi={[3]}
        rows={[{ s: "54", end: 1, line: true }, { s: "90", end: 3 }, { s: "90", end: 3, line: true }, { s: "0", end: 3 }]}
        notes={["あまり9に", "0をつけて", "わりすすむ"]}
      />
    </Pict>
  );
}

/* ---------- 合同 ---------- */

function GoudouTaiou({ caption }: { caption?: string }) {
  const A = [20, 150];
  const B = [150, 150];
  const C = [60, 40];
  const A2 = [320, 150];
  const B2 = [190, 150];
  const C2 = [280, 40];
  return (
    <Pict w={340} h={210} label="合同な2つの三角形。うら返すと重なる。同じ色の辺は同じ長さ、同じ色の角は同じ大きさ。" caption={caption}>
      <polygon points={pts([A, B, C])} fill={PALE_B} stroke={INK} strokeWidth={1.5} />
      <polygon points={pts([A2, B2, C2])} fill={PALE_B} stroke={INK} strokeWidth={1.5} />
      <Sector v={A} a={B} b={C} r={26} fill={ORANGE} />
      <Sector v={B} a={A} b={C} r={26} fill={VIOLET} />
      <Sector v={C} a={A} b={B} r={22} fill={PINK} />
      <Sector v={A2} a={B2} b={C2} r={26} fill={ORANGE} />
      <Sector v={B2} a={A2} b={C2} r={26} fill={VIOLET} />
      <Sector v={C2} a={A2} b={B2} r={22} fill={PINK} />
      <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={RED} strokeWidth={5} />
      <line x1={A[0]} y1={A[1]} x2={C[0]} y2={C[1]} stroke={BLUE} strokeWidth={5} />
      <line x1={B[0]} y1={B[1]} x2={C[0]} y2={C[1]} stroke={GREEN} strokeWidth={5} />
      <line x1={A2[0]} y1={A2[1]} x2={B2[0]} y2={B2[1]} stroke={RED} strokeWidth={5} />
      <line x1={A2[0]} y1={A2[1]} x2={C2[0]} y2={C2[1]} stroke={BLUE} strokeWidth={5} />
      <line x1={B2[0]} y1={B2[1]} x2={C2[0]} y2={C2[1]} stroke={GREEN} strokeWidth={5} />
      <T x={170} y={186} anchor="middle" size={16}>おなじ いろの へん・かくが たいおう</T>
    </Pict>
  );
}

function GoudouKaki1({ caption }: { caption?: string }) {
  const L = [100, 170];
  const R = [220, 170];
  const T0 = [100, 80];
  return (
    <Pict w={340} h={220} label="3つの辺3cm・4cm・5cmから三角形をかく。4cmの辺をひき、両はしからコンパスで3cmと5cmの円の一部をかいて、まじわる点をむすぶ。" caption={caption}>
      <polygon points={pts([L, R, T0])} fill={PALE_B} stroke={INK} strokeWidth={1.5} />
      <path d="M130.8 85.4A90 90 0 0 0 69.2 85.4" fill="none" stroke={BLUE} strokeWidth={2} strokeDasharray="4 3" />
      <path d="M113.9 63.9A150 150 0 0 0 90.1 95" fill="none" stroke={GREEN} strokeWidth={2} strokeDasharray="4 3" />
      <line x1={L[0]} y1={L[1]} x2={R[0]} y2={R[1]} stroke={RED} strokeWidth={5} />
      <T x={160} y={196} anchor="middle" color={RED}>4cm</T>
      <T x={92} y={130} anchor="end" color={BLUE}>3cm</T>
      <T x={180} y={116} color={GREEN}>5cm</T>
      <T x={248} y={80} size={16}>コンパスで</T>
      <T x={248} y={102} size={16}>ながさを</T>
      <T x={248} y={124} size={16}>うつす</T>
    </Pict>
  );
}

function GoudouKaki2({ caption }: { caption?: string }) {
  /* 4コマ: 1 3cmの へん / 2 60°の せん / 3 4cmの てん / 4 むすぶ。1cm = 22 */
  const U = 22;
  const x0s = [12, 102, 192, 282];
  const ex = U * 4 * Math.cos(Math.PI / 3);
  const ey = U * 4 * Math.sin(Math.PI / 3);
  return (
    <Pict w={360} h={232} label="辺3cmと辺4cm、その間の角60°の三角形のかき方。1: 3cmの辺をひく。2: 分度器で60°の線をひく。3: その線に4cmをはかって点をうつ。4: 点どうしをむすぶ。" caption={caption}>
      {x0s.map((x0, k) => {
        const step = k + 1;
        return (
          <g key={step}>
            {step === 4 && <polygon points={pts([[x0, 150], [x0 + U * 3, 150], [x0 + ex, 150 - ey]])} fill={PALE_B} opacity={0.7} />}
            <line x1={x0} y1={150} x2={x0 + U * 3} y2={150} stroke={RED} strokeWidth={4} />
            {step >= 2 && <line x1={x0} y1={150} x2={step === 2 ? x0 + ex * 1.2 : x0 + ex} y2={step === 2 ? 150 - ey * 1.2 : 150 - ey} stroke={BLUE} strokeWidth={step === 2 ? 3 : 4} strokeDasharray={step === 2 ? "5 3" : undefined} />}
            {step >= 2 && <path d={`M${x0 + 24} 150A24 24 0 0 0 ${x0 + 12} ${150 - 20.8}`} fill="none" stroke={ORANGE} strokeWidth={3} />}
            {step >= 3 && <circle cx={x0 + ex} cy={150 - ey} r={4.5} fill={RED} />}
            {step === 4 && <line x1={x0 + U * 3} y1={150} x2={x0 + ex} y2={150 - ey} stroke={GREEN} strokeWidth={4} />}
            <T x={x0 + 33} y={196} anchor="middle" size={20}>{String(step)}</T>
          </g>
        );
      })}
      <T x={45} y={174} anchor="middle" color={RED} size={18}>3cm</T>
      <T x={142} y={140} anchor="start" color={INK} size={18}>60°</T>
      <T x={240} y={112} anchor="start" color={BLUE} size={18}>4cm</T>
      <T x={45} y={218} anchor="middle" size={16}>3cmの へん</T>
      <T x={135} y={218} anchor="middle" size={16}>60°の せん</T>
      <T x={225} y={218} anchor="middle" size={16}>4cmの てん</T>
      <T x={315} y={218} anchor="middle" size={16}>むすぶ</T>
    </Pict>
  );
}

function GoudouKaki3({ caption }: { caption?: string }) {
  const A = [80, 160];
  const B = [176, 160];
  const C = [146.9, 80.3];
  return (
    <Pict w={340} h={210} label="辺4cmと、その両はしの角50°と70°の三角形。辺の両はしから、50°と70°の線をひいて、まじわる点をとる。" caption={caption}>
      <polygon points={pts([A, B, C])} fill={PALE_B} stroke={INK} strokeWidth={1.5} />
      <Sector v={A} a={B} b={C} r={30} fill={ORANGE} />
      <Sector v={B} a={A} b={C} r={30} fill={VIOLET} />
      <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={RED} strokeWidth={5} />
      <T x={128} y={190} anchor="middle" color={RED}>4cm</T>
      <T x={118} y={150} anchor="end" color={INK} size={16}>50°</T>
      <T x={150} y={150} anchor="start" color={INK} size={16}>70°</T>
      <T x={210} y={100} size={16}>りょうはしの</T>
      <T x={210} y={122} size={16}>かくを きめる</T>
    </Pict>
  );
}

function GoudouErabu({ caption }: { caption?: string }) {
  const A = [20, 150];
  const B = [150, 150];
  const C = [60, 50];
  const D = [190, 150];
  const E = [320, 150];
  const F = [230, 50];
  return (
    <Pict w={340} h={215} label="あは、2つの辺とその間の角がわかっている。いは、2つの辺と、その間ではない角がわかっている。わかっているところに色をつけた。" caption={caption}>
      <polygon points={pts([A, B, C])} fill="#fff" stroke={INK} strokeWidth={1.5} strokeDasharray="5 4" />
      <polygon points={pts([D, E, F])} fill="#fff" stroke={INK} strokeWidth={1.5} strokeDasharray="5 4" />
      <Sector v={A} a={B} b={C} r={26} fill={ORANGE} />
      <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={RED} strokeWidth={5} />
      <line x1={A[0]} y1={A[1]} x2={C[0]} y2={C[1]} stroke={BLUE} strokeWidth={5} />
      <Sector v={E} a={D} b={F} r={26} fill={ORANGE} />
      <line x1={D[0]} y1={D[1]} x2={E[0]} y2={E[1]} stroke={RED} strokeWidth={5} />
      <line x1={D[0]} y1={D[1]} x2={F[0]} y2={F[1]} stroke={BLUE} strokeWidth={5} />
      <T x={85} y={188} anchor="middle" size={22}>あ</T>
      <T x={255} y={188} anchor="middle" size={22}>い</T>
      <T x={85} y={30} anchor="middle" size={16}>あいだの かく</T>
      <T x={255} y={30} anchor="middle" size={16}>あいだに ない かく</T>
    </Pict>
  );
}

function GoudouTaikaku({ caption }: { caption?: string }) {
  const A = [40, 160];
  const B = [220, 160];
  const C = [300, 70];
  const D = [120, 70];
  return (
    <Pict w={340} h={215} label="平行四辺形に対角線を1本引いた図。向かい合う辺は同じ長さ。対角線は2つの三角形で共通。同じしるしの辺は同じ長さ。" caption={caption}>
      <polygon points={pts([A, B, C])} fill={PALE_B} stroke={INK} strokeWidth={2} />
      <polygon points={pts([A, C, D])} fill={PALE_Y} stroke={INK} strokeWidth={2} />
      <Ticks a={A} b={B} n={1} />
      <Ticks a={D} b={C} n={1} />
      <Ticks a={B} b={C} n={2} />
      <Ticks a={A} b={D} n={2} />
      <Ticks a={A} b={C} n={3} />
      <T x={170} y={198} anchor="middle" size={16}>おなじ しるしは おなじ ながさ</T>
    </Pict>
  );
}

/* ---------- 図形の角 ---------- */

/** 角 a・b(度)の 三角形。底辺 w、左下が A。y は 下向き */
function triPts(a: number, b: number, w: number, x: number, yBase: number) {
  const rad = (d: number) => (d * Math.PI) / 180;
  const c = 180 - a - b;
  const len = (w * Math.sin(rad(b))) / Math.sin(rad(c));
  return { A: [x, yBase], B: [x + w, yBase], C: [x + len * Math.cos(rad(a)), yBase - len * Math.sin(rad(a))] };
}

function KakuKiru({ caption }: { caption?: string }) {
  const { A, B, C } = triPts(76, 55, 92, 12, 150);
  return (
    <Pict w={340} h={215} label="三角形の3つの角に色をぬる。3つの角を切り取る。切り取った3つの角を1つの点に集めてならべると、一直線になる。" caption={caption}>
      <polygon points={pts([A, B, C])} fill="#fff" stroke={INK} strokeWidth={2} />
      <Sector v={A} a={B} b={C} r={26} fill={ORANGE} />
      <Sector v={B} a={A} b={C} r={26} fill={VIOLET} />
      <Sector v={C} a={A} b={B} r={24} fill={PINK} />
      <Wedge v={[132, 150]} a0={90 - 38} sw={76} r={34} fill={ORANGE} />
      <Wedge v={[172, 150]} a0={90 - 27.5} sw={55} r={34} fill={VIOLET} />
      <Wedge v={[208, 150]} a0={90 - 24.5} sw={49} r={34} fill={PINK} />
      <Wedge v={[272, 150]} a0={0} sw={76} r={40} fill={ORANGE} />
      <Wedge v={[272, 150]} a0={76} sw={55} r={40} fill={VIOLET} />
      <Wedge v={[272, 150]} a0={131} sw={49} r={40} fill={PINK} />
      <line x1={226} y1={150} x2={318} y2={150} stroke={INK} strokeWidth={2.5} />
      <T x={58} y={190} anchor="middle" size={16}>1 いろを ぬる</T>
      <T x={170} y={190} anchor="middle" size={16}>2 きりとる</T>
      <T x={272} y={190} anchor="middle" size={16}>3 あつめる</T>
    </Pict>
  );
}

function KakuIroiro({ caption }: { caption?: string }) {
  const cols: { a: number; b: number; cx: number }[] = [
    { a: 40, b: 40, cx: 57 },
    { a: 90, b: 45, cx: 170 },
    { a: 70, b: 60, cx: 283 },
  ];
  return (
    <Pict w={340} h={215} label="細長い三角形、直角のある三角形、ふつうの三角形。どれも、3つの角を1つの点に集めると一直線になる。" caption={caption}>
      {cols.map(({ a, b, cx }) => {
        const c = 180 - a - b;
        const t = triPts(a, b, 80, cx - 40, 98);
        return (
          <g key={cx}>
            <polygon points={pts([t.A, t.B, t.C])} fill="#fff" stroke={INK} strokeWidth={2} />
            <Sector v={t.A} a={t.B} b={t.C} r={14} fill={ORANGE} />
            <Sector v={t.B} a={t.A} b={t.C} r={14} fill={VIOLET} />
            <Sector v={t.C} a={t.A} b={t.B} r={14} fill={PINK} />
            <Wedge v={[cx, 160]} a0={0} sw={a} r={40} fill={ORANGE} />
            <Wedge v={[cx, 160]} a0={a} sw={b} r={40} fill={VIOLET} />
            <Wedge v={[cx, 160]} a0={a + b} sw={c} r={40} fill={PINK} />
            <line x1={cx - 46} y1={160} x2={cx + 46} y2={160} stroke={INK} strokeWidth={2.5} />
          </g>
        );
      })}
      <T x={170} y={196} anchor="middle" size={16}>どれも いっちょくせんに なる</T>
    </Pict>
  );
}

function KakuShikaku({ caption }: { caption?: string }) {
  const A = [50, 170];
  const B = [210, 170];
  const C = [290, 70];
  const D = [90, 50];
  return (
    <Pict w={340} h={225} label="四角形に対角線を1本ひくと、三角形が2つできる。三角形の角の和は180°ずつなので、四角形は180°+180°=360°。" caption={caption}>
      <polygon points={pts([A, B, C])} fill={PALE_B} stroke={INK} strokeWidth={2} />
      <polygon points={pts([A, C, D])} fill={PALE_Y} stroke={INK} strokeWidth={2} />
      <Sector v={A} a={B} b={C} r={22} fill={ORANGE} />
      <Sector v={B} a={A} b={C} r={22} fill={VIOLET} />
      <Sector v={C} a={A} b={B} r={18} fill={PINK} />
      <Sector v={A} a={C} b={D} r={22} fill={ORANGE} />
      <Sector v={C} a={A} b={D} r={18} fill={VIOLET} />
      <Sector v={D} a={A} b={C} r={22} fill={PINK} />
      <T x={150} y={150} anchor="middle" size={18}>3つで 180°</T>
      <T x={155} y={96} anchor="middle" size={18}>3つで 180°</T>
      <T x={170} y={212} anchor="middle" size={18}>180°+180°=360°</T>
    </Pict>
  );
}

function KakuTakakkei({ caption }: { caption?: string }) {
  const poly = (cx: number, cy: number, r: number, n: number) => Array.from({ length: n }, (_, i) => [cx + r * Math.cos(Math.PI / 2 + (i * 2 * Math.PI) / n), cy - r * Math.sin(Math.PI / 2 + (i * 2 * Math.PI) / n)]);
  const colors = [PALE_B, PALE_Y, PALE_G, "#ffe0e0"];
  const draw = (v: number[][], key: string) => (
    <g key={key}>
      {v.slice(1, v.length - 1).map((_, i) => (
        <polygon key={i} points={pts([v[0], v[i + 1], v[i + 2]])} fill={colors[i % colors.length]} stroke={INK} strokeWidth={2} />
      ))}
    </g>
  );
  return (
    <Pict w={340} h={225} label="五角形は、1つの頂点から対角線を引くと三角形が3つ。六角形は、三角形が4つ。" caption={caption}>
      {draw(poly(85, 90, 66, 5), "5")}
      {draw(poly(255, 90, 66, 6), "6")}
      <T x={85} y={190} anchor="middle" size={17}>さんかくけい 3つ</T>
      <T x={255} y={190} anchor="middle" size={17}>さんかくけい 4つ</T>
      <T x={85} y={212} anchor="middle" size={17}>ごかくけい</T>
      <T x={255} y={212} anchor="middle" size={17}>ろっかくけい</T>
    </Pict>
  );
}

/* ---------- 整数の性質 ---------- */

function SeisuYakusu12({ caption }: { caption?: string }) {
  const grid = (rows: number, cols: number, x: number, y: number, c: string, key: string) => (
    <g key={key}>
      {Array.from({ length: rows * cols }, (_, i) => (
        <circle key={i} cx={x + (i % cols) * 24 + 12} cy={y + Math.floor(i / cols) * 24 + 12} r={9} fill={c} stroke={INK} strokeWidth={1.2} />
      ))}
    </g>
  );
  return (
    <Pict w={340} h={282} label="12このならべ方。1×12、2×6、3×4。どのならべ方も、ならびの数が12の約数。" caption={caption}>
      <T x={14} y={22} color={INK} size={20}>1×12</T>
      {grid(1, 12, 14, 28, BLUE, "a")}
      <T x={14} y={84} color={INK} size={20}>2×6</T>
      {grid(2, 6, 14, 90, GREEN, "b")}
      <T x={14} y={164} color={INK} size={20}>3×4</T>
      {grid(3, 4, 14, 170, ORANGE, "c")}
      <T x={170} y={268} anchor="middle" size={16}>どれも 12こ</T>
    </Pict>
  );
}

function SeisuCard({ caption }: { caption?: string }) {
  const cw = 84;
  const ch = 56;
  const x0 = 20;
  const y0 = 18;
  return (
    <Pict w={340} h={250} label="たて4cm・よこ6cmのカードを、たて3まい・よこ2まいならべると、1辺が12cmの正方形になる。" caption={caption}>
      {Array.from({ length: 6 }, (_, i) => (
        <rect key={i} x={x0 + (i % 2) * cw} y={y0 + Math.floor(i / 2) * ch} width={cw} height={ch} fill={(i + Math.floor(i / 2)) % 2 ? PALE_Y : PALE_B} stroke={INK} strokeWidth={2} />
      ))}
      <T x={x0 + cw / 2} y={y0 + 33} anchor="middle" size={16}>カード1まい</T>
      <T x={x0 + cw * 2 + 8} y={y0 + 20} size={16} color={BLUE}>よこ 6cm</T>
      <T x={x0 + cw * 2 + 8} y={y0 + 42} size={16} color={GREEN}>たて 4cm</T>
      <T x={208} y={80}>たて 4cm×3まい</T>
      <T x={208} y={104} color={RED}>=12cm</T>
      <T x={20} y={214} size={16}>よこ 6cm×2まい=12cm</T>
      <T x={20} y={238} size={16} color={RED}>たても よこも 12cm</T>
    </Pict>
  );
}

/* ---------- 分数と小数 ---------- */

function BunsuWari({ caption }: { caption?: string }) {
  const bar = (y: number, label: string, key: string) => (
    <g key={key}>
      <T x={20} y={y - 6} size={16}>{label}</T>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={20 + i * 100} y={y} width={100} height={38} fill={i === 0 ? YELLOW : PALE_B} stroke={INK} strokeWidth={2} />
          <text x={70 + i * 100} y={y + 26} textAnchor="middle" fontSize={16} fontWeight={900} fill={INK}>1/3L</text>
        </g>
      ))}
    </g>
  );
  return (
    <Pict w={340} h={200} label="1Lのジュースを2本。それぞれ3つに分ける。色のついた1つずつが、1人分。1/3Lが2こ分で2/3L。" caption={caption}>
      {bar(34, "1本め(1L)", "a")}
      {bar(100, "2本め(1L)", "b")}
      <T x={170} y={176} anchor="middle" size={17} color={RED}>1人分は 1/3L+1/3L=2/3L</T>
    </Pict>
  );
}

/* ---------- 単位量あたり ---------- */

function TanHeya({ caption }: { caption?: string }) {
  const cell = 36;
  const room = (x: number, y: number, cols: number, rows: number, people: number, key: string) => {
    const per: number[] = Array.from({ length: cols * rows }, () => 1);
    for (let i = 0; i < people - cols * rows; i++) per[i * 2 + 1] += 1;
    const dots: { x: number; y: number }[] = [];
    per.forEach((n, i) => {
      const cx = x + (i % cols) * cell;
      const cy = y + Math.floor(i / cols) * cell;
      if (n === 1) dots.push({ x: cx + 18, y: cy + 18 });
      else {
        dots.push({ x: cx + 11, y: cy + 18 });
        dots.push({ x: cx + 26, y: cy + 18 });
      }
    });
    return (
      <g key={key}>
        {Array.from({ length: cols * rows }, (_, i) => (
          <rect key={i} x={x + (i % cols) * cell} y={y + Math.floor(i / cols) * cell} width={cell} height={cell} fill="#fff" stroke={SOFT} strokeWidth={1.5} />
        ))}
        <rect x={x} y={y} width={cols * cell} height={rows * cell} fill="none" stroke={INK} strokeWidth={3} />
        {dots.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r={6} fill={BLUE} stroke={INK} strokeWidth={1} />
        ))}
      </g>
    );
  };
  return (
    <Pict w={340} h={190} label="へやを上から見た図。1つのますが1m²。左は6m²(たて2m・よこ3m)に9人、右は8m²(たて2m・よこ4m)に10人。" caption={caption}>
      {room(20, 50, 3, 2, 9, "a")}
      {room(170, 50, 4, 2, 10, "b")}
      <T x={74} y={34} anchor="middle" size={18}>6m²</T>
      <T x={242} y={34} anchor="middle" size={18}>8m²</T>
      <T x={74} y={150} anchor="middle" size={18}>9にん</T>
      <T x={242} y={150} anchor="middle" size={18}>10にん</T>
      <T x={170} y={180} anchor="middle" size={16} color={SOFT}>1ます=1m²</T>
    </Pict>
  );
}

function TanNarasu({ caption }: { caption?: string }) {
  const cell = 48;
  const x0 = 16;
  const y0 = 56;
  const half = (cx: number, cy: number) => <path d={`M${cx} ${cy - 8}A8 8 0 0 0 ${cx} ${cy + 8}Z`} fill={BLUE} stroke={INK} strokeWidth={1} />;
  return (
    <Pict w={340} h={215} label="6m²のへやの9人を、1m²に同じ人数になるようにならした図。1ますに1.5人。2ますで3人。" caption={caption}>
      <T x={170} y={28} anchor="middle" size={18}>6m²に 9人を ならす</T>
      {Array.from({ length: 6 }, (_, i) => {
        const cx = x0 + (i % 3) * cell;
        const cy = y0 + Math.floor(i / 3) * cell;
        return (
          <g key={i}>
            <rect x={cx} y={cy} width={cell} height={cell} fill={i % 2 === 0 ? PALE_Y : "#fff"} stroke={SOFT} strokeWidth={1.5} />
            <circle cx={cx + 14} cy={cy + 24} r={8} fill={BLUE} stroke={INK} strokeWidth={1} />
            {half(cx + 32, cy + 24)}
          </g>
        );
      })}
      <rect x={x0} y={y0} width={cell * 3} height={cell * 2} fill="none" stroke={INK} strokeWidth={3} />
      <path d={`M${x0} ${y0 + cell * 2 + 8}v8h${cell * 2}v-8`} fill="none" stroke={RED} strokeWidth={2.5} />
      <T x={x0 + cell} y={y0 + cell * 2 + 38} anchor="middle" size={17} color={RED}>2ますで 3人</T>
      <T x={x0 + cell * 3 + 20} y={y0 + 30} size={17}>1ますに</T>
      <T x={x0 + cell * 3 + 20} y={y0 + 54} size={17} color={BLUE}>1.5人</T>
      <T x={x0 + cell * 3 + 20} y={y0 + 90} size={16} color={SOFT}>(半分の 人も</T>
      <T x={x0 + cell * 3 + 20} y={y0 + 112} size={16} color={SOFT}>いるつもり)</T>
    </Pict>
  );
}

/* ---------- 面積 ---------- */

function MensekiTakasa({ caption }: { caption?: string }) {
  const A = [40, 150];
  const B = [200, 150];
  const C = [260, 60];
  const D = [100, 60];
  return (
    <Pict w={320} h={200} label="平行四辺形。あの点線は、底辺に直角な線で、高さ。いは、ななめの辺で、高さではない。" caption={caption}>
      <polygon points={pts([A, B, C, D])} fill={PALE_B} stroke={INK} strokeWidth={2} />
      <line x1={100} y1={60} x2={100} y2={150} stroke={RED} strokeWidth={3} strokeDasharray="6 4" />
      <path d="M100 138H112V150" fill="none" stroke={RED} strokeWidth={2} />
      <T x={110} y={112} color={RED} size={22}>あ</T>
      <T x={56} y={96} anchor="end" size={22}>い</T>
      <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={BLUE} strokeWidth={5} />
      <T x={120} y={178} anchor="middle" color={BLUE}>ていへん</T>
    </Pict>
  );
}

function MensekiHeikou({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={200} label="平行四辺形のはしの三角形を切って、反対側にうつすと、長方形になる。長方形のよこは底辺、たては高さ。" caption={caption}>
      <polygon points={pts([[20, 140], [120, 140], [150, 60], [50, 60]])} fill={PALE_B} stroke={INK} strokeWidth={2} />
      <polygon points={pts([[20, 140], [50, 140], [50, 60]])} fill={YELLOW} stroke={INK} strokeWidth={2} />
      <line x1={50} y1={60} x2={50} y2={140} stroke={RED} strokeWidth={2.5} strokeDasharray="5 3" />
      <T x={56} y={108} size={18} color={RED}>たかさ</T>
      <rect x={230} y={60} width={100} height={80} fill={PALE_B} stroke={INK} strokeWidth={2} />
      <polygon points={pts([[300, 140], [330, 140], [330, 60]])} fill={YELLOW} stroke={INK} strokeWidth={2} />
      <T x={236} y={108} size={18} color={RED}>たかさ</T>
      <line x1={166} y1={100} x2={212} y2={100} stroke={BLUE} strokeWidth={4} />
      <path d="M212 100l-9 -6v12z" fill={BLUE} />
      <T x={189} y={86} anchor="middle" size={16}>うつす</T>
      <T x={70} y={168} anchor="middle" size={16}>ていへん</T>
      <T x={280} y={168} anchor="middle" size={16}>ていへん</T>
    </Pict>
  );
}

function MensekiSankaku({ caption }: { caption?: string }) {
  const A = [40, 140];
  const B = [140, 140];
  const C = [80, 60];
  const A2 = [180, 60];
  return (
    <Pict w={340} h={236} label="同じ三角形を2つ、1つはさかさまにしてならべると、平行四辺形になる。三角形は、その平行四辺形の半分。" caption={caption}>
      <polygon points={pts([A, B, A2, C])} fill="none" stroke={INK} strokeWidth={2} />
      <polygon points={pts([A, B, C])} fill={PALE_B} stroke={INK} strokeWidth={2} />
      <polygon points={pts([A2, C, B])} fill={YELLOW} opacity={0.75} stroke={INK} strokeWidth={2} />
      <line x1={80} y1={60} x2={80} y2={140} stroke={RED} strokeWidth={2.5} strokeDasharray="5 3" />
      <T x={86} y={112} size={16} color={RED}>たかさ</T>
      <T x={90} y={168} anchor="middle" size={16}>ていへん</T>
      <rect x={22} y={184} width={16} height={16} fill={PALE_B} stroke={INK} strokeWidth={1.5} />
      <T x={46} y={198} size={16}>もとの さんかくけい</T>
      <rect x={22} y={208} width={16} height={16} fill={YELLOW} stroke={INK} strokeWidth={1.5} />
      <T x={46} y={222} size={16}>さかさまに した さんかくけい</T>
    </Pict>
  );
}

function MensekiDaikei2({ caption }: { caption?: string }) {
  const A = [30, 140];
  const B = [130, 140];
  const C = [110, 70];
  const D = [50, 70];
  const A2 = [210, 70];
  const D2 = [190, 140];
  return (
    <Pict w={340} h={225} label="同じ台形を2つ、1つはさかさまにしてならべると、平行四辺形になる。その底辺は、下底+上底。" caption={caption}>
      <polygon points={pts([A, B, C, D])} fill={PALE_B} stroke={INK} strokeWidth={2} />
      <polygon points={pts([B, D2, A2, C])} fill={YELLOW} opacity={0.75} stroke={INK} strokeWidth={2} />
      <line x1={50} y1={70} x2={50} y2={140} stroke={RED} strokeWidth={2.5} strokeDasharray="5 3" />
      <T x={56} y={112} size={16} color={RED}>たかさ</T>
      <path d="M30 152V162H190V152" fill="none" stroke={INK} strokeWidth={2} />
      <T x={110} y={186} anchor="middle" size={16}>かてい+じょうてい</T>
      <T x={110} y={210} anchor="middle" size={16} color={RED}>ていへんが ながくなる</T>
    </Pict>
  );
}

function MensekiHishi({ caption }: { caption?: string }) {
  const x0 = 100;
  const y0 = 25;
  const w = 170;
  const h = 110;
  const t = [x0 + w / 2, y0];
  const r = [x0 + w, y0 + h / 2];
  const b = [x0 + w / 2, y0 + h];
  const l = [x0, y0 + h / 2];
  return (
    <Pict w={340} h={236} label="ひし形のまわりに、点線の長方形をかく。長方形のたてとよこは、ひし形の2つの対角線の長さと同じ。外の4つの三角形は、中の4つの三角形と同じ大きさ。対角線の長さは、はしからはしまでの寸法線で書いた。" caption={caption}>
      <rect x={x0} y={y0} width={w} height={h} fill={PALE_Y} stroke={INK} strokeWidth={2} strokeDasharray="6 4" />
      <polygon points={pts([t, r, b, l])} fill={PALE_B} stroke={INK} strokeWidth={2.5} />
      <line x1={l[0]} y1={l[1]} x2={r[0]} y2={r[1]} stroke={RED} strokeWidth={2} strokeDasharray="4 3" />
      <line x1={t[0]} y1={t[1]} x2={b[0]} y2={b[1]} stroke={GREEN} strokeWidth={2} strokeDasharray="4 3" />
      <path d={`M${x0} ${y0 + h + 10}v8h${w}v-8M${x0} ${y0 + h + 14}H${x0 + w}`} fill="none" stroke={RED} strokeWidth={2.5} />
      <T x={x0 + w / 2} y={y0 + h + 40} anchor="middle" color={RED} size={18}>よこの たいかくせん 6cm</T>
      <path d={`M${x0 - 10} ${y0}h-8v${h}h8M${x0 - 14} ${y0}V${y0 + h}`} fill="none" stroke={GREEN} strokeWidth={2.5} />
      <T x={x0 - 26} y={y0 + h / 2 - 8} anchor="end" color={GREEN} size={18}>たての</T>
      <T x={x0 - 26} y={y0 + h / 2 + 12} anchor="end" color={GREEN} size={18}>4cm</T>
      <T x={170} y={204} anchor="middle" size={16}>そとの さんかくけい4つは、</T>
      <T x={170} y={226} anchor="middle" size={16}>ひしがたの なかの 4つと おなじ</T>
    </Pict>
  );
}

/* ---------- 正多角形と円周 ---------- */

function SeiEnKaku({ caption }: { caption?: string }) {
  const panel = (cx: number, step: number) => {
    const cy = 66;
    const r = 42;
    const pt = (i: number) => [cx + r * Math.cos((i * Math.PI) / 3), cy - r * Math.sin((i * Math.PI) / 3)];
    return (
      <g key={step}>
        <circle cx={cx} cy={cy} r={r} fill="#fff" stroke={INK} strokeWidth={2} />
        {step === 1 &&
          Array.from({ length: 6 }, (_, i) => <line key={i} x1={cx} y1={cy} x2={pt(i)[0]} y2={pt(i)[1]} stroke={BLUE} strokeWidth={2} />)}
        {step === 1 && <Wedge v={[cx, cy]} a0={0} sw={60} r={18} fill={ORANGE} />}
        {step === 2 && Array.from({ length: 6 }, (_, i) => <circle key={i} cx={pt(i)[0]} cy={pt(i)[1]} r={4.5} fill={RED} />)}
        {step === 3 && <polygon points={pts(Array.from({ length: 6 }, (_, i) => pt(i)))} fill={PALE_Y} stroke={RED} strokeWidth={3} />}
        <circle cx={cx} cy={cy} r={3} fill={INK} />
      </g>
    );
  };
  return (
    <Pict w={340} h={150} label="円を使って正六角形をかく。1: 円の中心から60°ずつ線をひく。2: 円と線のまじわる点をうつ。3: 点を順にむすぶ。" caption={caption}>
      {panel(57, 1)}
      {panel(170, 2)}
      {panel(283, 3)}
      <T x={57} y={140} anchor="middle" size={16}>1 60°ずつ</T>
      <T x={170} y={140} anchor="middle" size={16}>2 点をうつ</T>
      <T x={283} y={140} anchor="middle" size={16}>3 むすぶ</T>
    </Pict>
  );
}

function SeiKado({ caption }: { caption?: string }) {
  const cx = 110;
  const cy = 108;
  const r = 82;
  const v = Array.from({ length: 5 }, (_, i) => [cx + r * Math.sin((2 * Math.PI * i) / 5), cy - r * Math.cos((2 * Math.PI * i) / 5)]);
  return (
    <Pict w={340} h={215} label="円に入った正五角形。かどの角は108°。中心のまわりの角は、360÷5=72°。ちがう角。" caption={caption}>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={SOFT} strokeWidth={1.5} />
      <polygon points={pts(v)} fill={PALE_Y} stroke={INK} strokeWidth={2.5} />
      {v.map((p, i) => (
        <line key={i} x1={cx} y1={cy} x2={p[0]} y2={p[1]} stroke={SOFT} strokeWidth={1.5} strokeDasharray="4 3" />
      ))}
      <Sector v={[cx, cy]} a={v[0]} b={v[1]} r={28} fill={ORANGE} />
      <Sector v={v[2]} a={v[1]} b={v[3]} r={26} fill={VIOLET} />
      <Tag x={214} y={44} to={[cx + 12, cy - 18]} hi size={15}>ちゅうしんの かく</Tag>
      <T x={214} y={66} size={20} color={RED}>72°</T>
      <Tag x={214} y={150} to={[v[2][0] - 2, v[2][1] - 12]} size={16}>かどの かく</Tag>
      <T x={214} y={172} size={20}>108°</T>
    </Pict>
  );
}

function SeiEnshuu({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={200} label="円。円のまわりの長さが円周、中心を通ってはしからはしまでの線が直径。" caption={caption}>
      <circle cx={110} cy={100} r={70} fill={PALE_B} stroke={RED} strokeWidth={6} />
      <line x1={40} y1={100} x2={180} y2={100} stroke={BLUE} strokeWidth={4} />
      <circle cx={110} cy={100} r={4} fill={INK} />
      <Tag x={215} y={50} to={[159, 51]} hi>えんしゅう</Tag>
      <line x1={211} y1={123} x2={152} y2={102} stroke={INK} strokeWidth={1.6} />
      <T x={215} y={134} size={15}>ちょっけい</T>
    </Pict>
  );
}

function SeiEnshuu3({ caption }: { caption?: string }) {
  const d = 70;
  return (
    <Pict w={340} h={215} label="円周をまっすぐにのばした長さは、直径の3つ分より、少し長い。" caption={caption}>
      <T x={20} y={34} color={RED}>えんしゅうを のばした ながさ</T>
      <rect x={20} y={44} width={d * 3.14} height={18} fill={RED} opacity={0.85} />
      <T x={20} y={102} color={BLUE}>ちょっけい</T>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={20 + i * d} y={112} width={d} height={18} fill={BLUE} opacity={0.75} stroke="#fff" strokeWidth={2} />
          <text x={20 + i * d + d / 2} y={126} textAnchor="middle" fontSize={16} fontWeight={900} fill="#fff">{i + 1}</text>
        </g>
      ))}
      <rect x={20 + 3 * d} y={112} width={d * 0.14} height={18} fill="none" stroke={INK} strokeWidth={1.5} strokeDasharray="3 2" />
      <Tag x={262} y={168} to={[20 + 3 * d + 5, 132]} hi>すこし</Tag>
      <T x={20} y={168}>ちょっけい 3つぶん</T>
    </Pict>
  );
}

/* ---------- 角柱と円柱 ---------- */

function KakuTeimen({ caption }: { caption?: string }) {
  const cx = 110;
  const rx = 70;
  const ry = 22;
  const yt = 50;
  const yb = 130;
  const v = (i: number, y: number) => [cx + rx * Math.cos((i * Math.PI) / 3), y + ry * Math.sin((i * Math.PI) / 3)];
  const top = Array.from({ length: 6 }, (_, i) => v(i, yt));
  const bot = Array.from({ length: 6 }, (_, i) => v(i, yb));
  return (
    <Pict w={340} h={210} label="六角柱。上と下の六角形が底面、まわりの長方形の面が側面。" caption={caption}>
      <polygon points={pts(bot)} fill={YELLOW} opacity={0.6} stroke={INK} strokeWidth={1.5} />
      {[0, 1, 2].map((i) => (
        <polygon key={i} points={pts([top[i], top[i + 1], bot[i + 1], bot[i]])} fill={PALE_B} stroke={INK} strokeWidth={2} />
      ))}
      <polygon points={pts(top)} fill={YELLOW} stroke={INK} strokeWidth={2} />
      <polygon points={pts(bot)} fill={YELLOW} fillOpacity={0.4} stroke={INK} strokeWidth={1.8} strokeDasharray="5 4" />
      <Tag x={215} y={46} to={[cx + 10, yt]} hi>ていめん(うえ)</Tag>
      <Tag x={215} y={106} to={[cx + 50, 90]}>そくめん</Tag>
      <Tag x={215} y={170} to={[cx, yb + 2]} hi>ていめん(した)</Tag>
      <T x={215} y={192} size={16}>(かくれて いる)</T>
    </Pict>
  );
}

function KakuHen({ caption }: { caption?: string }) {
  const A = [50, 100];
  const B = [170, 100];
  const C = [120, 64];
  const sh = 90;
  const dn = (p: number[]) => [p[0], p[1] + sh];
  const A2 = dn(A);
  const B2 = dn(B);
  const C2 = dn(C);
  const ln = (p: number[], q2: number[], c: string, dash?: boolean) => <line x1={p[0]} y1={p[1]} x2={q2[0]} y2={q2[1]} stroke={c} strokeWidth={4} strokeDasharray={dash ? "6 4" : undefined} strokeLinecap="round" />;
  return (
    <Pict w={340} h={250} label="三角柱の辺を3色にぬり分けた図。上の底面の辺3本、下の底面の辺3本、たての辺3本。あわせて9本。頂点は上に3こ、下に3こで6こ。" caption={caption}>
      {ln(A2, C2, BLUE, true)}
      {ln(B2, C2, BLUE, true)}
      {ln(C, C2, GREEN, true)}
      {ln(A2, B2, BLUE)}
      {ln(A, A2, GREEN)}
      {ln(B, B2, GREEN)}
      {ln(A, B, RED)}
      {ln(B, C, RED)}
      {ln(A, C, RED)}
      {[A, B, C, A2, B2, C2].map((p, i) => (
        <circle key={i} cx={p[0]} cy={p[1]} r={6} fill={i < 3 ? YELLOW : "#fff"} stroke={INK} strokeWidth={2} />
      ))}
      <T x={200} y={72} color={RED} size={18}>うえの へん 3本</T>
      <T x={200} y={132} color={GREEN} size={18}>たての へん 3本</T>
      <T x={200} y={192} color={BLUE} size={18}>したの へん 3本</T>
      <T x={170} y={236} anchor="middle" size={18}>3+3+3=9本。ちょうてんは 上3+下3=6こ</T>
    </Pict>
  );
}

function EnTeimen({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={210} label="円柱。上と下の円が底面、まわりの曲がった面が側面。" caption={caption}>
      <path d="M50 50V130A60 18 0 0 0 170 130V50Z" fill={PALE_B} stroke={INK} strokeWidth={2} />
      <ellipse cx={110} cy={50} rx={60} ry={18} fill={YELLOW} stroke={INK} strokeWidth={2} />
      <ellipse cx={110} cy={130} rx={60} ry={18} fill={YELLOW} fillOpacity={0.4} stroke={INK} strokeWidth={1.8} strokeDasharray="5 4" />
      <Tag x={200} y={40} to={[130, 50]} hi>ていめん(うえ)</Tag>
      <Tag x={200} y={96} to={[150, 92]}>そくめん</Tag>
      <T x={200} y={118} size={16}>(まがった めん)</T>
      <Tag x={200} y={176} to={[120, 134]} hi>ていめん(した)</Tag>
      <T x={200} y={196} size={16}>(かくれて いる)</T>
    </Pict>
  );
}

function EnTenkai({ caption }: { caption?: string }) {
  return (
    <Pict w={360} h={215} label="円柱の側面をたてに切り開くと長方形になる。長方形のよこの長さは底面の円周と同じ。" caption={caption}>
      <path d="M30 80V130A30 10 0 0 0 90 130V80Z" fill={PALE_B} stroke={INK} strokeWidth={2} />
      <ellipse cx={60} cy={80} rx={30} ry={10} fill={YELLOW} stroke={INK} strokeWidth={2} />
      <line x1={90} y1={80} x2={90} y2={130} stroke={INK} strokeWidth={3} strokeDasharray="5 3" />
      <line x1={30} y1={80} x2={30} y2={130} stroke={BLUE} strokeWidth={5} />
      <line x1={150} y1={84} x2={150} y2={146} stroke={BLUE} strokeWidth={5} />
      <line x1={104} y1={105} x2={136} y2={105} stroke={SOFT} strokeWidth={4} />
      <path d="M136 105l-9 -6v12z" fill={SOFT} />
      <T x={96} y={152} size={16}>きる せん</T>
      <rect x={150} y={84} width={170} height={62} fill={PALE_B} stroke={INK} strokeWidth={2} />
      <circle cx={190} cy={57} r={27} fill={YELLOW} stroke={RED} strokeWidth={4} />
      <circle cx={190} cy={173} r={27} fill={YELLOW} stroke={RED} strokeWidth={4} />
      <line x1={150} y1={84} x2={320} y2={84} stroke={RED} strokeWidth={5} />
      <T x={235} y={120} size={16}>よこ=えんしゅう</T>
      <T x={144} y={120} anchor="end" size={16}>たかさ</T>
      <Tag x={228} y={64} to={[214, 62]} hi>えんしゅう</Tag>
    </Pict>
  );
}

export const S5 = {
  "taiseki-tsumiki": TaisekiTsumiki,
  "taiseki-1cm3": Taiseki1cm3,
  "taiseki-dan": TaisekiDan,
  "taiseki-1m3": Taiseki1m3,
  "taiseki-1l": Taiseki1L,
  "taiseki-uchinori": TaisekiUchinori,
  "taiseki-hako": TaisekiHako,
  "tan-narasu": TanNarasu,
  "kaku-hen": KakuHen,
  "sei-kado": SeiKado,
  "taiseki-masu-tsumiki": TaisekiMasuTsumiki,
  "kakezan-hissan": KakezanHissan,
  "kakezan-hissan-0": KakezanHissan0,
  "warizan-hissan": WarizanHissan,
  "warizan-susumu": WarizanSusumu,
  "warizan-amari": WarizanAmari,
  "warizan-ten": WarizanTen,
  "goudou-taiou": GoudouTaiou,
  "goudou-kaki1": GoudouKaki1,
  "goudou-kaki2": GoudouKaki2,
  "goudou-kaki3": GoudouKaki3,
  "goudou-erabu": GoudouErabu,
  "goudou-taikaku": GoudouTaikaku,
  "kaku-kiru": KakuKiru,
  "kaku-iroiro": KakuIroiro,
  "kaku-shikaku": KakuShikaku,
  "kaku-takakkei": KakuTakakkei,
  "seisu-yakusu-12": SeisuYakusu12,
  "seisu-card": SeisuCard,
  "bunsu-wari": BunsuWari,
  "tan-heya": TanHeya,
  "menseki-takasa": MensekiTakasa,
  "menseki-heikou": MensekiHeikou,
  "menseki-sankaku": MensekiSankaku,
  "menseki-daikei2": MensekiDaikei2,
  "menseki-hishi": MensekiHishi,
  "sei-en-kaku": SeiEnKaku,
  "sei-enshuu": SeiEnshuu,
  "sei-enshuu-3": SeiEnshuu3,
  "kaku-teimen": KakuTeimen,
  "en-teimen": EnTeimen,
  "en-tenkai": EnTenkai,
};
