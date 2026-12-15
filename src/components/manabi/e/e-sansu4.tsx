/* 4年 算数の 絵。書き方は e3.tsx と kit.tsx を見る */
import type { ReactNode } from "react";
import type { ComponentProps } from "react";
import { Pict, Tag as KitTag, Arrow, INK, SOFT, RED, BLUE, GREEN, YELLOW } from "./kit";

/*
 * 4年 算数の 名前を指した絵。id は「s4-何の絵か」。
 * - 筆算(Hs)・位の表(Kurai)・そろばん(Soroban)・はこ(Hako)・四角形(Quad)は、部品を 関数の外に 置き、絵ごとの データを わたす。
 * - 絵の中の字は ひらがな(数・単位・位の名前は可)。字の大きさ 14 以上。
 */

/** 名前の札(字は 17) */
function Tag(p: ComponentProps<typeof KitTag>) {
  return <KitTag size={17} {...p} />;
}

const PALE = "#fff0b3";
const PINK = "#ffd6d6";
const BLUEP = "#d6e6ff";
const GREENP = "#d3f0da";
const ORANGE = "#f08a3c";

/* ================= 筆算(たて書きの計算) ================= */

type HK = "n" | "new" | "hi" | "ghost" | "bad";
type HCell = { c: number; r: number; t: string; k?: HK };
type HSpec = {
  cols: number;
  rows: number;
  cells: HCell[];
  /** [r, c0, c1]: 行 r の上の 線(ひく の 線)。c0〜c1 の列 */
  lines?: [number, number, number][];
  /** [c0, c1, r]: わり算の かこみ。c0 の 左はし〜c1 の右はし、行 r の 上に 線 */
  bracket?: [number, number, number];
  /** [行, 文字, 赤か] 右がわの ことば */
  notes?: [number, string, boolean?][];
  /** [c, r] 小数点(列 c の 左はし)。3つめが true なら 赤 */
  dots?: [number, number, boolean?][];
  /** [c, r0, r1] 列 c の 左はしの 点線(小数点を そろえる) */
  guides?: [number, number, number][];
  /** [c0, r0, c1, r1] セルの 中心から 中心へ */
  arrows?: [number, number, number, number][];
};

const CW = 36;
const CH = 40;
const HX = 10;
const HY = 8;

function Hs({ s }: { s: HSpec }) {
  const gx = (c: number) => HX + c * CW;
  const gy = (r: number) => HY + r * CH;
  return (
    <>
      {s.cells.map((e, i) => {
        const k = e.k ?? "n";
        return (
          <g key={i}>
            {k === "hi" && <rect x={gx(e.c) + 1} y={gy(e.r) + 2} width={CW - 2} height={CH - 4} rx={6} fill={PALE} stroke={YELLOW} strokeWidth={1.5} />}
            {e.t !== "" && (
              <text x={gx(e.c) + CW / 2} y={gy(e.r) + CH * 0.72} textAnchor="middle" fontSize={26} fontWeight={k === "new" || k === "hi" ? 900 : 700} fill={k === "new" ? RED : k === "ghost" || k === "bad" ? "#aab0c8" : INK}>
                {e.t}
              </text>
            )}
            {k === "bad" && e.t !== "" && <line x1={gx(e.c) + 3} y1={gy(e.r) + CH * 0.2} x2={gx(e.c) + CW - 3} y2={gy(e.r) + CH * 0.8} stroke={RED} strokeWidth={2.5} />}
          </g>
        );
      })}
      {s.lines?.map(([r, c0, c1], i) => (
        <line key={i} x1={gx(c0) + 2} y1={gy(r) + 1} x2={gx(c1 + 1) - 2} y2={gy(r) + 1} stroke={INK} strokeWidth={2.5} strokeLinecap="round" />
      ))}
      {s.bracket && (
        <path d={`M${gx(s.bracket[0])} ${gy(s.bracket[2] + 1) - 2}L${gx(s.bracket[0])} ${gy(s.bracket[2]) + 1}L${gx(s.bracket[1] + 1)} ${gy(s.bracket[2]) + 1}`} fill="none" stroke={INK} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
      )}
      {s.guides?.map(([c, r0, r1], i) => (
        <line key={i} x1={gx(c)} y1={gy(r0) + 4} x2={gx(c)} y2={gy(r1 + 1) - 4} stroke={RED} strokeWidth={2} strokeDasharray="4 4" />
      ))}
      {s.dots?.map(([c, r, red], i) => (
        <circle key={i} cx={gx(c)} cy={gy(r) + CH * 0.8} r={3.4} fill={red ? RED : INK} />
      ))}
      {s.arrows?.map(([c0, r0, c1, r1], i) => (
        <Arrow key={i} from={[gx(c0) + CW / 2, gy(r0) + CH * 0.85]} to={[gx(c1) + CW / 2, gy(r1) + CH * 0.1]} color={BLUE} width={2.5} />
      ))}
      {s.notes?.map(([r, t, hi], i) => (
        <text key={i} x={gx(s.cols) + 6} y={gy(r) + CH * 0.7} fontSize={17} fontWeight={900} fill={hi ? RED : INK} stroke="#fff" strokeWidth={4} paintOrder="stroke">
          {t}
        </text>
      ))}
    </>
  );
}

function HsPict({ s, label, caption }: { s: HSpec; label: string; caption?: string }) {
  return (
    <Pict w={340} h={HY * 2 + s.rows * CH} label={label} caption={caption}>
      <Hs s={s} />
    </Pict>
  );
}

/** わり算の 筆算の 1まい。c は 数字ごとに 1列。0列めが わる数、1列めから わられる数 */
const D = (cells: HCell[], rows: number, cols: number, rest: Partial<HSpec> = {}): HSpec => ({ cols, rows, cells, ...rest });
const cell = (c: number, r: number, t: string, k?: HK): HCell => ({ c, r, t, k });

/* ---- わり算の筆算(1): 72÷3 を 1つずつ ---- */
const W72_1 = D(
  [cell(0, 1, "3"), cell(1, 1, "7"), cell(2, 1, "2"), cell(1, 0, "2", "new")],
  3,
  5,
  { bracket: [1, 2, 1], notes: [[0, "たてる", true]] },
);
const W72_2 = D(
  [cell(0, 1, "3"), cell(1, 1, "7"), cell(2, 1, "2"), cell(1, 0, "2"), cell(1, 2, "6", "new")],
  3,
  5,
  { bracket: [1, 2, 1], notes: [[2, "かける", true]] },
);
const W72_3 = D(
  [cell(0, 1, "3"), cell(1, 1, "7"), cell(2, 1, "2"), cell(1, 0, "2"), cell(1, 2, "6"), cell(1, 3, "1", "new")],
  4,
  5,
  { bracket: [1, 2, 1], lines: [[3, 1, 1]], notes: [[3, "ひく", true]] },
);
const W72_4 = D(
  [cell(0, 1, "3"), cell(1, 1, "7"), cell(2, 1, "2", "hi"), cell(1, 0, "2"), cell(1, 2, "6"), cell(1, 3, "1"), cell(2, 3, "2", "new")],
  4,
  5,
  { bracket: [1, 2, 1], lines: [[3, 1, 1]], arrows: [[2, 1, 2, 3]], notes: [[3, "おろす", true]] },
);
const W72_5 = D(
  [cell(0, 1, "3"), cell(1, 1, "7"), cell(2, 1, "2"), cell(1, 0, "2"), cell(2, 0, "4", "new"), cell(1, 2, "6"), cell(1, 3, "1"), cell(2, 3, "2"), cell(1, 4, "1", "new"), cell(2, 4, "2", "new"), cell(2, 5, "0", "new")],
  6,
  5,
  { bracket: [1, 2, 1], lines: [[3, 1, 1], [5, 1, 2]], notes: [[0, "もう1回", true]] },
);
/* 76÷3 = 25 あまり 1 */
const W76 = D(
  [cell(0, 1, "3"), cell(1, 1, "7"), cell(2, 1, "6"), cell(1, 0, "2"), cell(2, 0, "5"), cell(1, 2, "6"), cell(1, 3, "1"), cell(2, 3, "6"), cell(1, 4, "1"), cell(2, 4, "5"), cell(2, 5, "1", "hi")],
  6,
  5,
  { bracket: [1, 2, 1], lines: [[3, 1, 1], [5, 1, 2]], notes: [[5, "あまり", true]] },
);
/* 256÷4: 百の位は あけておく */
const W256 = D(
  [cell(0, 1, "4"), cell(1, 1, "2"), cell(2, 1, "5"), cell(3, 1, "6"), cell(1, 0, "", "hi"), cell(2, 0, "6"), cell(3, 0, "4"), cell(1, 2, "2"), cell(2, 2, "4"), cell(2, 3, "1"), cell(3, 3, "6"), cell(2, 4, "1"), cell(3, 4, "6"), cell(3, 5, "0")],
  6,
  5,
  { bracket: [1, 3, 1], lines: [[3, 1, 2], [5, 2, 3]], notes: [[0, "あけておく", true]] },
);
/* 618÷3: 十の位に 0 */
const W618 = D(
  [cell(0, 1, "3"), cell(1, 1, "6"), cell(2, 1, "1"), cell(3, 1, "8"), cell(1, 0, "2"), cell(2, 0, "0", "new"), cell(3, 0, "6"), cell(1, 2, "6"), cell(1, 3, "0", "ghost"), cell(2, 3, "1"), cell(3, 3, "8", "hi"), cell(2, 4, "1"), cell(3, 4, "8"), cell(3, 5, "0")],
  6,
  5,
  { bracket: [1, 3, 1], lines: [[3, 1, 1], [5, 2, 3]], arrows: [[3, 1, 3, 3]], notes: [[0, "0を かく", true]] },
);
/* わり算の筆算(2) */
const W84 = D(
  [cell(0, 1, "21"), cell(1, 1, "8"), cell(2, 1, "4"), cell(2, 0, "4", "new"), cell(1, 2, "8"), cell(2, 2, "4"), cell(2, 3, "0")],
  4,
  5,
  { bracket: [1, 2, 1], lines: [[3, 1, 2]], notes: [[0, "たてる", true], [2, "21×4", false]] },
);
const W91A = D(
  [cell(0, 1, "26"), cell(1, 1, "9"), cell(2, 1, "1"), cell(2, 0, "4", "bad"), cell(0, 2, "1", "hi"), cell(1, 2, "0"), cell(2, 2, "4")],
  3,
  5,
  { bracket: [1, 2, 1], notes: [[0, "4は?", true], [2, "91より大きい", true]] },
);
const W91B = D(
  [cell(0, 1, "26"), cell(1, 1, "9"), cell(2, 1, "1"), cell(2, 0, "3", "new"), cell(1, 2, "7"), cell(2, 2, "8"), cell(1, 3, "1"), cell(2, 3, "3", "hi")],
  4,
  5,
  { bracket: [1, 2, 1], lines: [[3, 1, 2]], notes: [[0, "3に なおす", true], [3, "あまり", true]] },
);
const W672A = D(
  [cell(0, 1, "24"), cell(1, 1, "6"), cell(2, 1, "7"), cell(3, 1, "2"), cell(2, 0, "2", "new"), cell(1, 2, "4"), cell(2, 2, "8"), cell(1, 3, "1"), cell(2, 3, "9")],
  4,
  5,
  { bracket: [1, 3, 1], lines: [[3, 1, 2]], notes: [[0, "十の位", true]] },
);
const W672B = D(
  [cell(0, 1, "24"), cell(1, 1, "6"), cell(2, 1, "7"), cell(3, 1, "2", "hi"), cell(2, 0, "2"), cell(3, 0, "8", "new"), cell(1, 2, "4"), cell(2, 2, "8"), cell(1, 3, "1"), cell(2, 3, "9"), cell(3, 3, "2", "new"), cell(1, 4, "1"), cell(2, 4, "9"), cell(3, 4, "2"), cell(3, 5, "0")],
  6,
  5,
  { bracket: [1, 3, 1], lines: [[3, 1, 2], [5, 1, 3]], arrows: [[3, 1, 3, 3]], notes: [[0, "一の位", true]] },
);

/* ---- 小数の 筆算 ---- */
const M23A = D(
  [cell(1, 1, "×"), cell(3, 1, "4"), cell(2, 0, "2"), cell(3, 0, "3"), cell(2, 2, "9", "new"), cell(3, 2, "2", "new")],
  3,
  5,
  { lines: [[2, 1, 3]], dots: [[3, 0]], notes: [[0, "点は あとで", false], [2, "=92", true]] },
);
const M23B = D(
  [cell(1, 1, "×"), cell(3, 1, "4"), cell(2, 0, "2"), cell(3, 0, "3"), cell(2, 2, "9"), cell(3, 2, "2")],
  3,
  5,
  { lines: [[2, 1, 3]], dots: [[3, 0], [3, 2, true]], guides: [[3, 0, 2]], notes: [[2, "そろえる", true]] },
);
const D84 = D(
  [cell(0, 1, "4"), cell(1, 1, "8"), cell(2, 1, "4"), cell(1, 0, "2", "new"), cell(2, 0, "1", "new"), cell(1, 2, "8"), cell(1, 3, "0", "ghost"), cell(2, 3, "4"), cell(2, 4, "4"), cell(2, 5, "0")],
  6,
  5,
  { bracket: [1, 2, 1], lines: [[3, 1, 1], [5, 2, 2]], dots: [[2, 1], [2, 0, true]], guides: [[2, 0, 1]], notes: [[0, "真上に", true]] },
);
const D3A = D(
  [cell(0, 1, "4"), cell(1, 1, "3"), cell(2, 1, "0", "new"), cell(1, 0, "0", "new")],
  2,
  5,
  { bracket: [1, 3, 1], dots: [[2, 1, true], [2, 0, true]], notes: [[1, "3を3.0と みる", true]] },
);
const D3B = D(
  [cell(0, 1, "4"), cell(1, 1, "3"), cell(2, 1, "0"), cell(1, 0, "0"), cell(2, 0, "7", "new"), cell(1, 2, "2", "new"), cell(2, 2, "8", "new"), cell(1, 3, "0", "ghost"), cell(2, 3, "2", "hi")],
  4,
  5,
  { bracket: [1, 3, 1], lines: [[3, 1, 2]], dots: [[2, 1], [2, 0]], notes: [[0, "30÷4で7", true]] },
);
const D3C = D(
  [cell(0, 1, "4"), cell(1, 1, "3"), cell(2, 1, "0"), cell(3, 1, "0", "new"), cell(1, 0, "0"), cell(2, 0, "7"), cell(3, 0, "5", "new"), cell(1, 2, "2"), cell(2, 2, "8"), cell(2, 3, "2"), cell(3, 3, "0", "new"), cell(2, 4, "2"), cell(3, 4, "0"), cell(3, 5, "0")],
  6,
  5,
  { bracket: [1, 3, 1], lines: [[3, 1, 2], [5, 2, 3]], dots: [[2, 1], [2, 0]], arrows: [], notes: [[0, "20÷4で5", true]] },
);
const ADD245 = D(
  [cell(0, 1, "+"), cell(1, 0, "2"), cell(2, 0, "4"), cell(3, 0, "5"), cell(1, 1, "1"), cell(2, 1, "3"), cell(3, 1, "0", "ghost"), cell(1, 2, "3", "new"), cell(2, 2, "7", "new"), cell(3, 2, "5", "new")],
  3,
  5,
  { lines: [[2, 0, 3]], dots: [[2, 0], [2, 1], [2, 2, true]], guides: [[2, 0, 2]], notes: [[1, "1.30と みる", true]] },
);
const SUB4 = D(
  [cell(0, 1, "−"), cell(1, 0, "4"), cell(2, 0, "0", "ghost"), cell(3, 0, "0", "ghost"), cell(1, 1, "1"), cell(2, 1, "2"), cell(3, 1, "5"), cell(1, 2, "2", "new"), cell(2, 2, "7", "new"), cell(3, 2, "5", "new")],
  3,
  5,
  { lines: [[2, 0, 3]], dots: [[2, 0], [2, 1], [2, 2, true]], guides: [[2, 0, 2]], notes: [[0, "4.00と みる", true]] },
);

const SUB4B = D(
  [cell(0, 1, "−"), cell(1, 0, "3", "hi"), cell(2, 0, "9", "hi"), cell(3, 0, "10", "hi"), cell(1, 1, "1"), cell(2, 1, "2"), cell(3, 1, "5"), cell(1, 2, "2", "new"), cell(2, 2, "7", "new"), cell(3, 2, "5", "new")],
  3,
  5,
  { lines: [[2, 0, 3]], dots: [[2, 0], [2, 1], [2, 2, true]], guides: [[2, 0, 2]], notes: [[0, "3・9・10と みる", true]] },
);

/* ================= 位の表(4けたずつ・10倍) ================= */

type KRow = { cells: string[]; label?: string };
type KSpec = {
  heads: string[];
  /** この列の あとに すきまを あける */
  gapAfter?: number[];
  /** 上の 帯(4けたの かたまりの 名前) */
  bands?: { from: number; to: number; name: string }[];
  rows: KRow[];
  /** 色つきの 列 [列, "y"=黄(ここまで) か "r"=赤(ここを 見る)] */
  hiCols?: [number, "y" | "r"][];
  /** [行0, 列0, 行1, 列1] */
  arrows?: [number, number, number, number][];
  /** 下に 出す ことば */
  notes?: { t: string; hi?: boolean }[];
  /** 赤くする 数字 [行, 列] */
  red?: [number, number][];
  /** 1列の はば(なければ 自動) */
  cw?: number;
  /** この列の あとに 小数点を 打つ */
  dotAfter?: number;
  /** 行と 行の あいだに 出す ことば(右はし) */
  mids?: string[];
};

function kuraiNode(s: KSpec, w = 340) {
  const gaps = s.gapAfter?.length ?? 0;
  const n = s.heads.length;
  const GAP = 12;
  const cw = s.cw ?? Math.min(40, Math.floor((w - 16 - gaps * GAP) / n));
  const stride = s.arrows ? 74 : 44;
  const x0 = (w - (n * cw + gaps * GAP)) / 2;
  const xl = (c: number) => x0 + c * cw + (s.gapAfter ?? []).filter((g) => g < c).length * GAP;
  const bandH = s.bands ? 30 : 0;
  const headY = 8 + bandH;
  const rowY = (r: number) => headY + 28 + r * stride;
  const noteY0 = rowY(s.rows.length - 1) + 44;
  const h = noteY0 + (s.notes?.length ?? 0) * 26 + 6;
  return {
    h,
    node: (
      <>
        {s.bands?.map((b, i) => (
          <g key={i}>
            <rect x={xl(b.from)} y={6} width={xl(b.to) + cw - xl(b.from)} height={26} rx={7} fill={i % 2 ? GREENP : BLUEP} stroke={i % 2 ? GREEN : BLUE} strokeWidth={1.5} />
            <text x={(xl(b.from) + xl(b.to) + cw) / 2} y={25} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>
              {b.name}
            </text>
          </g>
        ))}
        {s.hiCols?.map(([c, k], i) => (
          <rect key={i} x={xl(c) - 1} y={headY} width={cw + 2} height={28 + (s.rows.length - 1) * stride + 42} rx={6} fill={k === "y" ? PALE : PINK} />
        ))}
        {s.heads.map((t, c) => t !== "" && (
          <text key={c} x={xl(c) + cw / 2} y={headY + 20} textAnchor="middle" fontSize={t.length > 1 ? 16.5 : 17} fontWeight={800} fill={SOFT}>
            {t}
          </text>
        ))}
        {s.rows.map((row, r) =>
          row.cells.map((t, c) => (
            <g key={`${r}-${c}`}>
              <rect x={xl(c) + 1} y={rowY(r)} width={cw - 2} height={38} rx={5} fill="#fff" stroke="#c9cde4" strokeWidth={1.5} />
              {t !== "" && (
                <text x={xl(c) + cw / 2} y={rowY(r) + 27} textAnchor="middle" fontSize={cw >= 26 ? 24 : 20} fontWeight={900} fill={s.red?.some(([rr, cc]) => rr === r && cc === c) ? RED : INK}>
                  {t}
                </text>
              )}
            </g>
          )),
        )}
        {s.arrows?.map(([r0, c0, r1, c1], i) => (
          <Arrow key={i} from={[xl(c0) + cw / 2, rowY(r0) + 38]} to={[xl(c1) + cw / 2 + (c1 === c0 ? 0 : 8), rowY(r1)]} color={RED} width={3} />
        ))}
        {s.dotAfter !== undefined && s.rows.map((_, r) => <circle key={`d${r}`} cx={xl(s.dotAfter ?? 0) + cw} cy={rowY(r) + 34} r={3.6} fill={RED} />)}
        {s.mids?.map((t, i) => (
          <text key={`m${i}`} x={w - 10} y={rowY(i) + 38 + (stride - 38) / 2 + 6} textAnchor="end" fontSize={17} fontWeight={900} fill={RED} stroke="#fff" strokeWidth={4} paintOrder="stroke">
            {t}
          </text>
        ))}
        {s.notes?.map((t, i) => (
          <text key={i} x={w / 2} y={noteY0 + 20 + i * 26} textAnchor="middle" fontSize={17} fontWeight={900} fill={t.hi ? RED : INK}>
            {t.t}
          </text>
        ))}
      </>
    ),
  };
}

function KuraiPict({ s, label, caption }: { s: KSpec; label: string; caption?: string }) {
  const k = kuraiNode(s);
  return (
    <Pict w={340} h={k.h} label={label} caption={caption}>
      {k.node}
    </Pict>
  );
}

const H4 = ["千", "百", "十", "一"];
const H12 = [...H4, ...H4, ...H4];
const H16 = [...H4, ...H4, ...H4, ...H4];
const G12: Pick<KSpec, "gapAfter" | "bands"> = { gapAfter: [3, 7], bands: [{ from: 0, to: 3, name: "億" }, { from: 4, to: 7, name: "万" }, { from: 8, to: 11, name: "一" }] };
const G16: Pick<KSpec, "gapAfter" | "bands"> = { gapAfter: [3, 7, 11], bands: [{ from: 0, to: 3, name: "兆" }, { from: 4, to: 7, name: "億" }, { from: 8, to: 11, name: "万" }, { from: 12, to: 15, name: "一" }] };
const d = (s: string, n: number) => s.padStart(n, " ").split("").map((x) => (x === " " ? "" : x));

const K_OKU_HAMIDASU: KSpec = {
  heads: ["?", "千万", "百万", "十万", "一万", "千", "百", "十", "一"],
  rows: [{ cells: ["1", "2", "4", "0", "0", "0", "0", "0", "0"] }],
  red: [[0, 0]],
  hiCols: [[0, "r"]],
  notes: [{ t: "千万の 左に、もう1つ 数が ある!", hi: true }],
};
const K_KUGIRI: KSpec = {
  heads: ["", "", "", "", "", "", "", "", ""],
  gapAfter: [0, 4],
  bands: [{ from: 1, to: 4, name: "4けた" }, { from: 5, to: 8, name: "4けた" }],
  rows: [{ cells: ["1", "2", "4", "0", "0", "0", "0", "0", "0"] }],
  red: [[0, 0]],
  notes: [{ t: "右から 4けたずつ 区切る" }],
};
const K_OKU: KSpec = { heads: H12, ...G12, rows: [{ cells: d("100000000", 12) }], red: [[0, 3]], hiCols: [[3, "y"]], notes: [{ t: "一億 = 千万が 10こ" }] };
const K_OKU_YOMU: KSpec = { heads: H12, ...G12, rows: [{ cells: d("124000000", 12) }], red: [[0, 3]], notes: [{ t: "億・万・一の 3つに 分けて 読む" }] };
const K_CHOU: KSpec = {
  heads: H16,
  ...G16,
  rows: [{ cells: d("100000000000", 16) }, { cells: d("1000000000000", 16) }],
  arrows: [[0, 4, 1, 3]],
  mids: ["10倍"],
  red: [[0, 4], [1, 3]],
  notes: [{ t: "千億が 10こで 一兆" }],
};
const K_10BAI: KSpec = { heads: H12, ...G12, rows: [{ cells: d("300000000", 12) }, { cells: d("3000000000", 12) }], arrows: [[0, 3, 1, 2]], mids: ["10倍"], red: [[0, 3], [1, 2]], notes: [{ t: "3が 1つ 左の くらいへ。3億 → 30億" }] };
const K_10WARU: KSpec = { heads: H12, ...G12, rows: [{ cells: d("3000000000", 12) }, { cells: d("300000000", 12) }], arrows: [[0, 2, 1, 3]], mids: ["10でわる"], red: [[0, 2], [1, 3]], notes: [{ t: "3が 1つ 右の くらいへ。30億 → 3億" }] };
/* 小数 */
const K_S10: KSpec = { heads: ["一の位", "1/10の位", "1/100の位"], cw: 100, dotAfter: 0, rows: [{ cells: ["0", "3", "5"] }, { cells: ["3", "5", ""] }], arrows: [[0, 1, 1, 0], [0, 2, 1, 1]], mids: ["10倍"], red: [[0, 1], [1, 0]], notes: [{ t: "数字が 1つ 左の くらいへ" }] };
const K_S10B: KSpec = { heads: ["一の位", "1/10の位", "1/100の位"], cw: 100, dotAfter: 0, rows: [{ cells: ["3", "5", ""] }, { cells: ["0", "3", "5"] }], arrows: [[0, 0, 1, 1], [0, 1, 1, 2]], mids: ["1/10"], red: [[0, 0], [1, 1]], notes: [{ t: "数字が 1つ 右の くらいへ" }] };
const K_S100: KSpec = {
  heads: ["十の位", "一の位", "1/10の位", "1/100の位"],
  cw: 80,
  dotAfter: 1,
  rows: [{ cells: ["", "0", "2", "5"] }, { cells: ["", "2", "5", ""] }, { cells: ["2", "5", "", ""] }],
  arrows: [[0, 2, 1, 1], [0, 3, 1, 2], [1, 1, 2, 0], [1, 2, 2, 1]],
  mids: ["10倍", "10倍"],
  notes: [{ t: "10倍を 2回で 100倍", hi: true }],
};
/* がい数 */
const K_SHISHA: KSpec = {
  heads: ["万", "千", "百", "十", "一"],
  cw: 52,
  rows: [{ cells: ["3", "5", "2", "1", "8"] }],
  hiCols: [[1, "y"], [2, "r"]],
  notes: [{ t: "千の位までに する" }, { t: "すぐ下の 百の位を 見る", hi: true }],
};

/* ================= 数の線 ================= */

type NlMark = { v: number; k: "fill" | "open" | "tick"; t?: string; up?: boolean };
type NlRange = { a: number; b: number; color?: string };
function Nl({ from, to, y, x0 = 24, x1 = 316, ticks, labelEvery, marks = [], ranges = [], unit }: { from: number; to: number; y: number; x0?: number; x1?: number; ticks: number; labelEvery?: number; marks?: NlMark[]; ranges?: NlRange[]; unit?: string }) {
  const X = (v: number) => x0 + ((v - from) / (to - from)) * (x1 - x0);
  const step = (to - from) / ticks;
  return (
    <g>
      {ranges.map((r, i) => (
        <rect key={i} x={X(r.a)} y={y - 7} width={X(r.b) - X(r.a)} height={14} rx={4} fill={r.color ?? "#ffe1a8"} />
      ))}
      <line x1={x0 - 8} y1={y} x2={x1 + 8} y2={y} stroke={INK} strokeWidth={2.5} />
      {Array.from({ length: ticks + 1 }, (_, i) => {
        const v = from + i * step;
        const lab = labelEvery && i % labelEvery === 0;
        return (
          <g key={i}>
            <line x1={X(v)} y1={y - (lab ? 9 : 5)} x2={X(v)} y2={y + (lab ? 9 : 5)} stroke={INK} strokeWidth={lab ? 2 : 1.2} />
            {lab && (
              <text x={X(v)} y={y + 30} textAnchor="middle" fontSize={17} fontWeight={800} fill={INK}>
                {v}
                {unit ?? ""}
              </text>
            )}
          </g>
        );
      })}
      {marks.map((m, i) =>
        m.k === "tick" ? (
          <g key={i}>
            <path d={`M${X(m.v)} ${y - 6}l-7 -13h14z`} fill={RED} />
            {m.t && (
              <text x={X(m.v)} y={y - 26} textAnchor="middle" fontSize={17} fontWeight={900} fill={RED} stroke="#fff" strokeWidth={4} paintOrder="stroke">
                {m.t}
              </text>
            )}
          </g>
        ) : (
          <g key={i}>
            <circle cx={X(m.v)} cy={y} r={7} fill={m.k === "fill" ? RED : "#fff"} stroke={RED} strokeWidth={2.5} />
            {m.t && (
              <text x={X(m.v)} y={y + (m.up ? -16 : 52)} textAnchor="middle" fontSize={17} fontWeight={900} fill={RED} stroke="#fff" strokeWidth={4} paintOrder="stroke">
                {m.t}
              </text>
            )}
          </g>
        ),
      )}
    </g>
  );
}

function ShosuHikaku({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={130} label="0.3から0.5までの数の線。0.35と0.4に、しるしがある。0.4のほうが右にあって、大きい。" caption={caption}>
      <Nl from={0.3} to={0.5} y={64} ticks={4} labelEvery={2} marks={[{ v: 0.35, k: "tick", t: "0.35" }, { v: 0.4, k: "tick", t: "0.4" }]} />
    </Pict>
  );
}

function IjouMiman({ caption, ika = true }: { caption?: string; ika?: boolean }) {
  const rows: { y: number; t: string; sub: string; mark: NlMark; range: NlRange }[] = [
    { y: 46, t: "50いじょう", sub: "50を ふくむ", mark: { v: 50, k: "fill" }, range: { a: 50, b: 70 } },
    { y: 116, t: "50みまん", sub: "50は ふくまない", mark: { v: 50, k: "open" }, range: { a: 30, b: 50 } },
    { y: 186, t: "50いか", sub: "50を ふくむ", mark: { v: 50, k: "fill" }, range: { a: 30, b: 50 } },
  ];
  const shown = ika ? rows : rows.slice(0, 2);
  return (
    <Pict w={340} h={ika ? 230 : 160} label={ika ? "数の線に、50以上・50未満・50以下を、ぬった丸(入る)と白い丸(入らない)で見せる。" : "数の線に、50以上・50未満を、ぬった丸(入る)と白い丸(入らない)で見せる。"} caption={caption}>
      {shown.map((r) => (
        <g key={r.y}>
          <text x={14} y={r.y - 16} fontSize={17} fontWeight={900} fill={INK}>
            {r.t}
          </text>
          <text x={326} y={r.y - 16} textAnchor="end" fontSize={17} fontWeight={800} fill={r.mark.k === "fill" ? RED : SOFT}>
            {r.sub}
          </text>
          <Nl from={30} to={70} y={r.y} x0={24} x1={316} ticks={8} labelEvery={4} marks={[r.mark]} ranges={[r.range]} />
        </g>
      ))}
    </Pict>
  );
}

function HanI({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={190} label="百の位までのがい数にして300になる整数の はんい。250は入り、350は入らない。" caption={caption}>
      <Nl from={200} to={400} y={70} x0={30} x1={310} ticks={4} labelEvery={1} marks={[{ v: 250, k: "fill", t: "250", up: true }, { v: 350, k: "open", t: "350", up: true }]} ranges={[{ a: 250, b: 350, color: "#ffd9a0" }]} />
      <text x={170} y={130} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>
        ぬった ところが 300に なる 数
      </text>
      <text x={170} y={154} textAnchor="middle" fontSize={17} fontWeight={800} fill={SOFT}>
        249は 200、250は 300
      </text>
      <text x={170} y={176} textAnchor="middle" fontSize={17} fontWeight={800} fill={SOFT}>
        349は 300、350は 400
      </text>
    </Pict>
  );
}

/* ================= おかね ================= */

function Coin({ x, y, r, t, big }: { x: number; y: number; r: number; t: string; big?: boolean }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={big ? "#e3a35a" : "#f1f1f1"} stroke={big ? "#a8692b" : "#999"} strokeWidth={2} />
      <text x={x} y={y + 5} textAnchor="middle" fontSize={17} fontWeight={900} fill={big ? "#fff" : "#555"}>
        {t}
      </text>
    </g>
  );
}

function Hito({ x, y, t }: { x: number; y: number; t: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={12} fill="#ffe2c0" stroke={INK} strokeWidth={1.6} />
      <path d={`M${x - 16} ${y + 34}q0 -20 16 -20q16 0 16 20z`} fill="#8fb4ff" stroke={INK} strokeWidth={1.6} />
      <text x={x} y={y + 54} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>
        {t}
      </text>
    </g>
  );
}

function Coin1({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={196} label="10円玉7まいを3人に配る。1人に2まいずつで、1まいあまる。" caption={caption}>
      {[0, 1, 2].map((p) => (
        <g key={p}>
          <Hito x={50 + p * 84} y={26} t={`${["A", "B", "C"][p]}さん`} />
          <Coin x={33 + p * 84} y={124} r={16} t="10" big />
          <Coin x={67 + p * 84} y={124} r={16} t="10" big />
        </g>
      ))}
      <rect x={270} y={96} width={60} height={56} rx={10} fill="none" stroke={RED} strokeWidth={2.5} strokeDasharray="5 4" />
      <Coin x={300} y={124} r={16} t="10" big />
      <Tag x={334} y={176} anchor="end" hi>
        あまり1まい
      </Tag>
    </Pict>
  );
}

function Coin2({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={206} label="あまった10円玉1まいを、1円玉10まいにかえる。2まいとあわせて12まいを3人に分ける。" caption={caption}>
      <Coin x={34} y={44} r={16} t="10" big />
      <Arrow from={[56, 44]} to={[88, 44]} color={RED} />
      {Array.from({ length: 10 }, (_, i) => (
        <Coin key={i} x={112 + (i % 5) * 32} y={30 + Math.floor(i / 5) * 32} r={13} t="1" />
      ))}
      {[0, 1].map((i) => (
        <g key={i}>
          <circle cx={282 + i * 32} cy={46} r={13} fill="#ffd6d6" stroke={RED} strokeWidth={2} />
          <text x={282 + i * 32} y={51} textAnchor="middle" fontSize={17} fontWeight={900} fill={RED}>
            1
          </text>
        </g>
      ))}
      <text x={298} y={82} textAnchor="middle" fontSize={17} fontWeight={900} fill={RED}>
        ばら 2まい
      </text>
      <text x={14} y={118} fontSize={17} fontWeight={800} fill={INK}>
        ばらの 1円玉2まいと あわせて 12まい
      </text>
      {[0, 1, 2].map((p) => (
        <g key={p}>
          <rect x={14 + p * 108} y={132} width={98} height={66} rx={10} fill="#fff8e6" stroke={SOFT} strokeWidth={1.5} />
          {[0, 1, 2, 3].map((i) => (
            <Coin key={i} x={32 + p * 108 + (i % 2) * 28} y={150 + Math.floor(i / 2) * 30} r={13} t="1" />
          ))}
          <text x={82 + p * 108} y={170} fontSize={17} fontWeight={900} fill={RED}>
            4こ
          </text>
        </g>
      ))}
    </Pict>
  );
}

/** 10のたば(8本)を 2たばずつ かこむ */
function Tava80({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={150} label="10のたば8つを、2たば(20)ずつかこむ。20のかたまりが4つできる。" caption={caption}>
      {[0, 1, 2, 3].map((g) => (
        <g key={g}>
          <rect x={14 + g * 80} y={16} width={72} height={86} rx={12} fill="#fff8e6" stroke={RED} strokeWidth={2.5} strokeDasharray="5 4" />
          {[0, 1].map((i) => (
            <g key={i}>
              <rect x={28 + g * 80 + i * 28} y={28} width={22} height={62} rx={4} fill="#9ec3ff" stroke={BLUE} strokeWidth={1.6} />
              <text x={39 + g * 80 + i * 28} y={66} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>
                10
              </text>
            </g>
          ))}
          <text x={50 + g * 80} y={124} textAnchor="middle" fontSize={17} fontWeight={900} fill={RED}>
            20
          </text>
        </g>
      ))}
      <text x={170} y={146} textAnchor="middle" fontSize={17} fontWeight={800} fill={INK}>
        20の かたまりが 4つ
      </text>
    </Pict>
  );
}

/** 600円(100円玉6まい)を 200円(2まい)ずつ */
function Hyaku600({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={150} label="100円玉6まいを、2まい(200円)ずつ分ける。3組できる。" caption={caption}>
      {[0, 1, 2].map((g) => (
        <g key={g}>
          <rect x={20 + g * 104} y={14} width={92} height={62} rx={12} fill="#fff8e6" stroke={RED} strokeWidth={2.5} strokeDasharray="5 4" />
          {[0, 1].map((i) => (
            <Coin key={i} x={46 + g * 104 + i * 40} y={45} r={17} t="100" big />
          ))}
          <text x={66 + g * 104} y={98} textAnchor="middle" fontSize={17} fontWeight={900} fill={RED}>
            200円
          </text>
        </g>
      ))}
      <text x={170} y={134} textAnchor="middle" fontSize={17} fontWeight={800} fill={INK}>
        100が 6こ ÷ 100が 2こ = 6÷2 = 3
      </text>
    </Pict>
  );
}

function Shosu001({ caption }: { caption?: string }) {
  const x0 = 20;
  const w = 300;
  const u = w / 10;
  return (
    <Pict w={340} h={216} label="0.1を10に分けた1つ分が0.01。その0.01をさらに10に分けた1つ分が0.001。" caption={caption}>
      <text x={x0} y={22} fontSize={17} fontWeight={900} fill={INK}>
        0.1
      </text>
      {Array.from({ length: 10 }, (_, i) => (
        <rect key={i} x={x0 + i * u} y={28} width={u} height={30} fill={i === 3 ? "#ffb3b3" : "#fff"} stroke={INK} strokeWidth={1.8} />
      ))}
      <Tag x={190} y={24} to={[x0 + 3.5 * u, 36]} anchor="start" hi>
        1つぶんが 0.01
      </Tag>
      <line x1={x0 + 3 * u} y1={58} x2={x0} y2={110} stroke={SOFT} strokeWidth={1.5} strokeDasharray="4 3" />
      <line x1={x0 + 4 * u} y1={58} x2={x0 + w} y2={110} stroke={SOFT} strokeWidth={1.5} strokeDasharray="4 3" />
      <text x={170} y={96} textAnchor="middle" fontSize={17} fontWeight={900} fill={RED}>
        0.01を ひろげた
      </text>
      {Array.from({ length: 10 }, (_, i) => (
        <rect key={i} x={x0 + i * u} y={118} width={u} height={30} fill={i === 6 ? "#ffd9a0" : "#fff"} stroke={RED} strokeWidth={1.8} />
      ))}
      <Tag x={x0 + 6.5 * u} y={172} to={[x0 + 6.5 * u, 150]} anchor="middle" hi>
        1つぶんが 0.001
      </Tag>
      <text x={170} y={206} textAnchor="middle" fontSize={17} fontWeight={800} fill={SOFT}>
        0.01を 10に わけた 1つぶんが 0.001
      </text>
    </Pict>
  );
}

/* ================= おれ線グラフ ================= */

const MONTHS = ["4月", "5月", "6月", "7月", "8月"];
const TEMPS = [14, 19, 22, 26, 27];

function OresenTen({ caption }: { caption?: string }) {
  const base = 134;
  const X = (i: number) => 66 + i * 58;
  const Y = (v: number) => base - v * 3.4;
  return (
    <Pict w={340} h={344} label="ぼうグラフのぼうの先に点をうつ。ぼうを消すと点だけがのこる。" caption={caption}>
      {[0, 1].map((p) => {
        const oy = p * 170;
        return (
          <g key={p} transform={`translate(0 ${oy})`}>
            <text x={10} y={16} fontSize={17} fontWeight={900} fill={INK}>
              {p === 0 ? "① ぼうの さきに てんを うつ" : "② ぼうを けすと てんだけ"}
            </text>
            <line x1={36} y1={base} x2={326} y2={base} stroke={INK} strokeWidth={2} />
            <line x1={36} y1={base - 108} x2={36} y2={base} stroke={INK} strokeWidth={2} />
            {TEMPS.map((v, i) => (
              <g key={i}>
                {p === 0 && <rect x={X(i) - 14} y={Y(v)} width={28} height={base - Y(v)} fill={BLUEP} stroke={BLUE} strokeWidth={1.5} />}
                <circle cx={X(i)} cy={Y(v)} r={6} fill={RED} />
                <text x={X(i)} y={base + 18} textAnchor="middle" fontSize={17} fontWeight={800} fill={INK}>
                  {MONTHS[i]}
                </text>
              </g>
            ))}
          </g>
        );
      })}
    </Pict>
  );
}

function Katamuki({ caption }: { caption?: string }) {
  const panels: { t1: string; t2: string; pts: [number, number][] }[] = [
    { t1: "みぎあがり", t2: "ふえる", pts: [[14, 66], [136, 14]] },
    { t1: "みぎさがり", t2: "へる", pts: [[14, 14], [136, 66]] },
    { t1: "きゅう", t2: "おおきく かわる", pts: [[14, 72], [136, 8]] },
    { t1: "ゆるやか", t2: "ちいさく かわる", pts: [[14, 50], [136, 30]] },
  ];
  return (
    <Pict w={340} h={290} label="線のかたむき。右上がりはふえる、右下がりはへる。急なほどかわり方が大きく、ゆるやかなほど小さい。" caption={caption}>
      {panels.map((p, i) => {
        const ox = 12 + (i % 2) * 166;
        const oy = 6 + Math.floor(i / 2) * 142;
        return (
          <g key={i} transform={`translate(${ox} ${oy})`}>
            <rect x={0} y={0} width={150} height={80} rx={10} fill="#fff" stroke="#c9cde4" strokeWidth={1.5} />
            <line x1={p.pts[0][0]} y1={p.pts[0][1]} x2={p.pts[1][0]} y2={p.pts[1][1]} stroke={RED} strokeWidth={4} strokeLinecap="round" />
            <circle cx={p.pts[0][0]} cy={p.pts[0][1]} r={5} fill={RED} />
            <circle cx={p.pts[1][0]} cy={p.pts[1][1]} r={5} fill={RED} />
            <text x={75} y={104} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>
              {p.t1}
            </text>
            <text x={75} y={126} textAnchor="middle" fontSize={17} fontWeight={800} fill={INK}>
              {p.t2}
            </text>
          </g>
        );
      })}
    </Pict>
  );
}

/* ================= 角 ================= */

const pol = (cx: number, cy: number, r: number, deg: number): [number, number] => [cx + r * Math.cos((deg * Math.PI) / 180), cy - r * Math.sin((deg * Math.PI) / 180)];
/** 中心 (cx,cy)、半径 r の おうぎ形(角度 a0〜a1。左まわり) */
const wedge = (cx: number, cy: number, r: number, a0: number, a1: number) => {
  const [x0, y0] = pol(cx, cy, r, a0);
  const [x1, y1] = pol(cx, cy, r, a1);
  return `M${cx} ${cy}L${x0} ${y0}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 0 ${x1} ${y1}Z`;
};

function Do1({ caption }: { caption?: string }) {
  const cx = 16;
  const cy = 176;
  const R = 312;
  return (
    <Pict w={340} h={196} label="直角を90に分けた1つ分が1度。直角のはしの30°ぶんを大きく見る。10°ごとに太い線、1°ごとに細い線がある。" caption={caption}>
      <path d={wedge(cx, cy, R, 0, 30)} fill="#f7f9ff" stroke={INK} strokeWidth={2} />
      <path d={wedge(cx, cy, R, 0, 10)} fill={PALE} stroke="none" />
      <path d={wedge(cx, cy, R, 0, 1)} fill={RED} />
      {Array.from({ length: 31 }, (_, a) => {
        const [x, y] = pol(cx, cy, R, a);
        return <line key={a} x1={cx} y1={cy} x2={x} y2={y} stroke={a % 10 === 0 ? INK : "#aab0c8"} strokeWidth={a % 10 === 0 ? 2 : 0.9} />;
      })}
      {[0, 10, 20, 30].map((a) => {
        const [x, y] = pol(cx, cy, R - 34, a);
        return (
          <text key={a} x={x} y={y + (a === 0 ? -6 : 5)} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK} stroke="#fff" strokeWidth={4} paintOrder="stroke">
            {a}°
          </text>
        );
      })}
      <Tag x={130} y={152} to={pol(cx, cy, 200, 0.5)} anchor="middle" hi>
        1°(1ど)
      </Tag>
      <text x={14} y={24} fontSize={17} fontWeight={900} fill={INK}>
        30°ぶんを おおきく みる
      </text>
      <text x={14} y={48} fontSize={17} fontWeight={800} fill={SOFT}>
        ほそい せん=1°ごと
      </text>
      <text x={14} y={72} fontSize={17} fontWeight={800} fill={SOFT}>
        ふとい せん=10°ごと
      </text>
    </Pict>
  );
}

function BundokiYomu({ caption }: { caption?: string }) {
  const cx = 170;
  const cy = 166;
  const R = 130;
  const deg = 70;
  const INNER = "#c25a00";
  return (
    <Pict w={340} h={296} label="分度器で角を読む。外がわの青いめもりは右の0から、内がわのだいだいのめもりは左の0から。0の線が右にあるので、青いめもりで読む。" caption={caption}>
      <path d={`M${cx - R} ${cy}A${R} ${R} 0 0 1 ${cx + R} ${cy}Z`} fill="#eef5ff" stroke={INK} strokeWidth={2} />
      {Array.from({ length: 181 }, (_, a) => {
        if (a % 5 !== 0) return null;
        const big = a % 10 === 0;
        const [x1, y1] = pol(cx, cy, R, a);
        const [x2, y2] = pol(cx, cy, R - (big ? 12 : 7), a);
        return <line key={a} x1={x1} y1={y1} x2={x2} y2={y2} stroke={a === deg ? RED : INK} strokeWidth={big ? 1.8 : 1} />;
      })}
      {[0, 30, 60, 90, 120, 150, 180].map((a) => {
        const [x, y] = pol(cx, cy, R - 26, a);
        return (
          <text key={a} x={x} y={y + 5} textAnchor="middle" fontSize={17} fontWeight={900} fill={BLUE}>
            {a}
          </text>
        );
      })}
      {[0, 30, 60, 90, 120, 150, 180].map((a) => {
        const [x, y] = pol(cx, cy, R - 56, a);
        return (
          <text key={"i" + a} x={x} y={y + 5} textAnchor="middle" fontSize={17} fontWeight={900} fill={INNER}>
            {180 - a}
          </text>
        );
      })}
      <line x1={cx} y1={cy} x2={cx + R + 12} y2={cy} stroke={BLUE} strokeWidth={4} strokeLinecap="round" />
      <line x1={cx} y1={cy} x2={pol(cx, cy, R + 12, deg)[0]} y2={pol(cx, cy, R + 12, deg)[1]} stroke={BLUE} strokeWidth={4} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={5} fill={RED} />
      <Tag x={10} y={206} to={[cx - 4, cy + 4]} anchor="start" hi>
        ちゅうしんを ちょうてんに
      </Tag>
      <Tag x={334} y={232} to={[cx + 110, cy + 3]} anchor="end">
        0の せんを へんに
      </Tag>
      <Tag x={cx + 70} y={26} to={pol(cx, cy, R - 6, deg)} anchor="start" hi>
        ここを よむ
      </Tag>
      <text x={14} y={262} fontSize={17} fontWeight={900} fill={BLUE}>
        そとがわの 青い めもり: 右が 0
      </text>
      <text x={14} y={286} fontSize={17} fontWeight={900} fill={INNER}>
        うちがわの めもり: 左が 0
      </text>
    </Pict>
  );
}

function Kaiten({ caption }: { caption?: string }) {
  const cx = 120;
  const cy = 100;
  const R = 66;
  const cols = [BLUEP, GREENP, PALE, PINK];
  const tag = [
    { a: 90, t: "90°", dx: 0, dy: -8, anchor: "middle" as const },
    { a: 180, t: "180°", dx: -8, dy: 6, anchor: "end" as const },
    { a: 270, t: "270°", dx: 0, dy: 22, anchor: "middle" as const },
    { a: 360, t: "360°", dx: 8, dy: 6, anchor: "start" as const },
  ];
  return (
    <Pict w={340} h={216} label="1本の辺が右から左まわりにまわる。1つの区切りは90°。区切りの線のところの数は、0からまわった大きさ。90°、180°、270°、360°。" caption={caption}>
      {cols.map((c, i) => (
        <path key={i} d={wedge(cx, cy, R, i * 90, (i + 1) * 90)} fill={c} stroke={INK} strokeWidth={1.8} />
      ))}
      {[0, 1, 2, 3].map((i) => {
        const [x, y] = pol(cx, cy, R * 0.55, i * 90 + 45);
        return (
          <text key={i} x={x} y={y + 6} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>
            90°
          </text>
        );
      })}
      {tag.map((g) => {
        const [x, y] = pol(cx, cy, R, g.a);
        return (
          <text key={g.a} x={x + g.dx} y={y + g.dy} textAnchor={g.anchor} fontSize={17} fontWeight={900} fill={RED}>
            {g.t}
          </text>
        );
      })}
      <text x={232} y={40} fontSize={17} fontWeight={900} fill={INK}>
        はんかいてん
      </text>
      <text x={232} y={64} fontSize={17} fontWeight={800} fill={INK}>
        90°×2
      </text>
      <text x={232} y={88} fontSize={17} fontWeight={900} fill={RED}>
        = 180°
      </text>
      <text x={232} y={134} fontSize={17} fontWeight={900} fill={INK}>
        1かいてん
      </text>
      <text x={232} y={158} fontSize={17} fontWeight={800} fill={INK}>
        90°×4
      </text>
      <text x={232} y={182} fontSize={17} fontWeight={900} fill={RED}>
        = 360°
      </text>
      <text x={14} y={210} fontSize={17} fontWeight={800} fill={SOFT}>
        赤い 数は、0から まわった 大きさ
      </text>
    </Pict>
  );
}

function Kaku210({ caption }: { caption?: string }) {
  const cx = 170;
  const cy = 124;
  const R = 80;
  const arcR = 100;
  const [ax0, ay0] = pol(cx, cy, arcR, 0);
  const [ax1, ay1] = pol(cx, cy, arcR, 210);
  return (
    <Pict w={340} h={236} label="210°の角。180°(まっすぐ)と30°を合わせた角。360°からのこりの150°をひいてもよい。" caption={caption}>
      <path d={wedge(cx, cy, R, 0, 180)} fill={BLUEP} stroke="none" />
      <path d={wedge(cx, cy, R, 180, 210)} fill={PINK} stroke="none" />
      <path d={wedge(cx, cy, R, 210, 360)} fill="#eef0f6" stroke="none" />
      <line x1={cx - 130} y1={cy} x2={cx + 130} y2={cy} stroke={INK} strokeWidth={3} />
      <line x1={cx} y1={cy} x2={pol(cx, cy, 130, 210)[0]} y2={pol(cx, cy, 130, 210)[1]} stroke={INK} strokeWidth={3} />
      <path d={`M${ax0} ${ay0}A${arcR} ${arcR} 0 1 0 ${ax1} ${ay1}`} fill="none" stroke={ORANGE} strokeWidth={4} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={4} fill={INK} />
      <text x={cx} y={cy - 36} textAnchor="middle" fontSize={17} fontWeight={900} fill={BLUE}>
        180°
      </text>
      <text x={cx} y={cy - 108} textAnchor="middle" fontSize={17} fontWeight={900} fill={ORANGE}>
        もとめる 角 210°
      </text>
      <Tag x={cx - 112} y={cy + 50} to={pol(cx, cy, 60, 195)} anchor="middle" hi>
        30°
      </Tag>
      <Tag x={cx + 36} y={cy + 66} to={pol(cx, cy, 50, 300)} anchor="start">
        のこりは 150°
      </Tag>
      <text x={170} y={226} textAnchor="middle" fontSize={17} fontWeight={800} fill={INK}>
        180°と 30°を あわせる
      </text>
    </Pict>
  );
}

function Sankaku({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={222} label="三角じょうぎ2まい。1まいは90°・45°・45°、もう1まいは90°・60°・30°。" caption={caption}>
      <polygon points="26,170 146,170 26,50" fill={GREENP} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
      <path d="M26 148h22v22" fill="none" stroke={INK} strokeWidth={1.8} />
      <text x={50} y={142} fontSize={17} fontWeight={900} fill={INK}>
        90°
      </text>
      <text x={96} y={162} fontSize={17} fontWeight={900} fill={RED}>
        45°
      </text>
      <text x={34} y={92} fontSize={17} fontWeight={900} fill={RED}>
        45°
      </text>
      <polygon points="176,170 316,170 176,89" fill={BLUEP} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
      <path d="M176 152h18v18" fill="none" stroke={INK} strokeWidth={1.8} />
      <text x={196} y={150} fontSize={17} fontWeight={900} fill={INK}>
        90°
      </text>
      <text x={262} y={162} fontSize={17} fontWeight={900} fill={RED}>
        30°
      </text>
      <text x={182} y={118} fontSize={17} fontWeight={900} fill={RED}>
        60°
      </text>
      <text x={170} y={210} textAnchor="middle" fontSize={17} fontWeight={800} fill={SOFT}>
        かくに かいた 数が その かくの おおきさ
      </text>
    </Pict>
  );
}

function Kakuawase({ caption }: { caption?: string }) {
  const cx = 40;
  const cy = 166;
  const R = 150;
  return (
    <Pict w={340} h={186} label="2つの角を、頂点と辺を合わせてとなりにならべる。30°と45°を合わせた角。" caption={caption}>
      <path d={wedge(cx, cy, R, 0, 30)} fill={PALE} stroke={INK} strokeWidth={1.5} />
      <path d={wedge(cx, cy, R, 30, 75)} fill={BLUEP} stroke={INK} strokeWidth={1.5} />
      <text x={cx + 92} y={cy - 12} fontSize={17} fontWeight={900} fill={INK}>
        30°
      </text>
      <text x={cx + 62} y={cy - 70} fontSize={17} fontWeight={900} fill={INK}>
        45°
      </text>
      <Arrow from={pol(cx, cy, 50, 5)} to={pol(cx, cy, 50, 72)} color={RED} />
      <Tag x={170} y={60} anchor="start" hi>
        あわせた かくは?
      </Tag>
    </Pict>
  );
}

/* ================= 面積 ================= */

/** ますの かたまり。fill で ぬりわけ、(c, r) が true の ますを ぬる */
function Masu({ x, y, cols, rows, s, paint, line = "#9aa3c9" }: { x: number; y: number; cols: number; rows: number; s: number; paint?: (c: number, r: number) => string | null; line?: string }) {
  const out: ReactNode[] = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const f = paint?.(c, r);
      out.push(<rect key={`${c}-${r}`} x={x + c * s} y={y + r * s} width={s} height={s} fill={f ?? "#fff"} stroke={line} strokeWidth={1.2} />);
    }
  return <g>{out}</g>;
}

function MasuTateYoko({ caption }: { caption?: string }) {
  const s = 40;
  return (
    <Pict w={340} h={190} label="たて3cm・よこ4cmの長方形に、1cmのますが、1れつに4こ、それが3れつ。" caption={caption}>
      <Masu x={104} y={30} cols={4} rows={3} s={s} paint={(c, r) => (r === 0 ? "#ffd9a0" : "#dff1ff")} />
      <rect x={104} y={30} width={4 * s} height={3 * s} fill="none" stroke={INK} strokeWidth={3} />
      <Tag x={104 + 2 * s} y={20} anchor="middle" hi>
        1れつ 4こ
      </Tag>
      <Arrow from={[82, 52]} to={[82, 140]} color={BLUE} />
      <text x={72} y={104} textAnchor="end" fontSize={17} fontWeight={900} fill={INK}>
        3れつ
      </text>
      <text x={104 + 2 * s} y={176} textAnchor="middle" fontSize={20} fontWeight={900} fill={INK}>
        4 × 3 = 12
      </text>
    </Pict>
  );
}

/** L字の形: outer(W×H) の 右上に notch(nw×nh) を 切りとった形。mode=add: 2つに 分けて たす / sub: 大きい長方形から ひく */
function LJi({ mode, caption }: { mode: "add" | "sub"; caption?: string }) {
  const s = 30;
  const W = 7;
  const H = 5;
  const nw = 3;
  const nh = 2;
  const x0 = 60;
  const y0 = 34;
  const L = (n: number) => n * s;
  const out = `M${x0} ${y0 + L(nh)}H${x0 + L(W - nw)}V${y0}H${x0 + L(W)}V${y0 + L(H)}H${x0}Z`;
  return (
    <Pict w={340} h={246} label={mode === "add" ? "L字の形を、線で2つの長方形に分けて、面積をたす。左の長方形はよこ4cm・たて5cm、右の長方形はよこ3cm・たて3cm。" : "L字の形を、大きい長方形(よこ7cm・たて5cm)から、欠けた部分(よこ3cm・たて2cm)をひいて求める。"} caption={caption}>
      {mode === "add" ? (
        <g>
          <rect x={x0} y={y0} width={L(4)} height={L(5)} fill="#dff1ff" />
          <rect x={x0 + L(4)} y={y0 + L(2)} width={L(3)} height={L(3)} fill="#ffe1a8" />
          <path d={`M${x0} ${y0}H${x0 + L(4)}V${y0 + L(2)}H${x0 + L(7)}V${y0 + L(5)}H${x0}Z`} fill="none" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <line x1={x0 + L(4)} y1={y0 + L(2)} x2={x0 + L(4)} y2={y0 + L(5)} stroke={RED} strokeWidth={3} strokeDasharray="6 4" />
          <text x={x0 + L(2)} y={y0 + L(2.5) + 6} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>
            4×5
          </text>
          <text x={x0 + L(5.5)} y={y0 + L(3.5) + 6} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>
            3×3
          </text>
          <text x={x0 + L(2)} y={y0 - 8} textAnchor="middle" fontSize={17} fontWeight={800} fill={SOFT}>
            よこ 4cm
          </text>
          <text x={x0 + L(5.5)} y={y0 + L(5) + 22} textAnchor="middle" fontSize={17} fontWeight={800} fill={SOFT}>
            よこ 3cm
          </text>
          <text x={x0 + L(W) + 8} y={y0 + L(3.5) - 4} fontSize={17} fontWeight={800} fill={SOFT}>
            たて
          </text>
          <text x={x0 + L(W) + 8} y={y0 + L(3.5) + 17} fontSize={17} fontWeight={800} fill={SOFT}>
            3cm
          </text>
          <text x={170} y={232} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>
            20 + 9 = 29
          </text>
        </g>
      ) : (
        <g>
          <rect x={x0} y={y0} width={L(W)} height={L(H)} fill="#dff1ff" />
          <rect x={x0 + L(W - nw)} y={y0} width={L(nw)} height={L(nh)} fill="#fff" stroke={RED} strokeWidth={3} strokeDasharray="6 4" />
          <rect x={x0 - 4} y={y0 - 4} width={L(W) + 8} height={L(H) + 8} fill="none" stroke={BLUE} strokeWidth={2} strokeDasharray="3 4" />
          <path d={out} fill="none" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <text x={x0 + L(W - nw / 2)} y={y0 + L(nh / 2) - 4} textAnchor="middle" fontSize={17} fontWeight={900} fill={RED}>
            よこ 3cm
          </text>
          <text x={x0 + L(W - nw / 2)} y={y0 + L(nh / 2) + 16} textAnchor="middle" fontSize={17} fontWeight={900} fill={RED}>
            たて 2cm
          </text>
          <text x={x0 + L(W) / 2} y={y0 + L(H) + 26} textAnchor="middle" fontSize={17} fontWeight={800} fill={BLUE}>
            点線の わく=おおきい ちょうほうけい
          </text>
          <text x={170} y={232} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>
            7×5 − 3×2 = 35 − 6 = 29
          </text>
        </g>
      )}
      <text x={x0 + L(W) / 2 + (mode === "add" ? 0 : 0)} y={mode === "add" ? y0 - 8 : y0 - 10} textAnchor={mode === "add" ? "start" : "middle"} fontSize={17} fontWeight={800} fill={SOFT} opacity={mode === "add" ? 0 : 1}>
        よこ 7cm
      </text>
      <text x={x0 - 8} y={y0 + L(H) / 2 - 4} textAnchor="end" fontSize={17} fontWeight={800} fill={SOFT}>
        たて
      </text>
      <text x={x0 - 8} y={y0 + L(H) / 2 + 17} textAnchor="end" fontSize={17} fontWeight={800} fill={SOFT}>
        5cm
      </text>
    </Pict>
  );
}

function Ichi1a({ caption }: { caption?: string }) {
  const s = 120;
  const x0 = 30;
  const y0 = 24;
  return (
    <Pict w={340} h={200} label="1辺10mの正方形の面積が1アール。10×10=100で100m²。" caption={caption}>
      <rect x={x0} y={y0} width={s} height={s} fill="#ffb3b3" stroke={INK} strokeWidth={3} />
      <text x={x0 + s / 2} y={y0 + s / 2 + 6} textAnchor="middle" fontSize={20} fontWeight={900} fill={INK}>
        1a
      </text>
      <text x={x0 + s / 2} y={y0 - 8} textAnchor="middle" fontSize={17} fontWeight={800} fill={INK}>
        1へん 10m
      </text>
      <text x={x0 + s + 14} y={y0 + 60} fontSize={17} fontWeight={800} fill={INK}>
        10×10
      </text>
      <text x={x0 + s + 14} y={y0 + 84} fontSize={17} fontWeight={900} fill={RED}>
        =100m²
      </text>
    </Pict>
  );
}

function Ichi1m2({ caption }: { caption?: string }) {
  const s = 200;
  const x0 = 70;
  const y0 = 26;
  return (
    <Pict w={340} h={286} label="1辺が1m(100cm)の正方形に、1cmのますが、よこに100こ、たてに100れつならぶ。" caption={caption}>
      <rect x={x0} y={y0} width={s} height={s} fill="#dff1ff" stroke={INK} strokeWidth={3} />
      <rect x={x0} y={y0} width={s} height={s / 100 * 6} fill={RED} />
      <rect x={x0} y={y0} width={s / 100 * 6} height={s} fill="#ffb3b3" opacity={0.7} />
      <Tag x={x0 + s / 2} y={y0 - 8} anchor="middle" hi>
        1m = 100cm
      </Tag>
      <text x={x0 - 8} y={y0 + s / 2} textAnchor="end" fontSize={17} fontWeight={800} fill={INK}>
        1m
      </text>
      <text x={x0 + s / 2} y={y0 + s / 2 - 6} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>
        1m²
      </text>
      <text x={170} y={y0 + s + 28} textAnchor="middle" fontSize={17} fontWeight={800} fill={INK}>
        あかい 1れつに 1cmの ますが 100こ
      </text>
      <text x={170} y={y0 + s + 54} textAnchor="middle" fontSize={18} fontWeight={900} fill={RED}>
        それが 100れつ。100×100=10000
      </text>
    </Pict>
  );
}

function AHa({ caption }: { caption?: string }) {
  const s = 190;
  const x0 = 24;
  const y0 = 28;
  return (
    <Pict w={340} h={250} label="1辺10mの正方形が1アール、1辺100mの正方形が1ヘクタール。1ヘクタールは1アールが100こ分。" caption={caption}>
      <Masu x={x0} y={y0} cols={10} rows={10} s={s / 10} paint={(c, r) => (c === 0 && r === 0 ? "#ffb3b3" : "#e9f5ff")} line="#bcc4e0" />
      <rect x={x0} y={y0} width={s} height={s} fill="none" stroke={INK} strokeWidth={3} />
      <Tag x={x0 + s + 12} y={y0 + 40} anchor="start" hi>
        1a
      </Tag>
      <text x={x0 + s + 12} y={y0 + 62} fontSize={17} fontWeight={800} fill={INK}>
        1へん 10m
      </text>
      <text x={x0 + s + 12} y={y0 + 82} fontSize={17} fontWeight={800} fill={INK}>
        =100m²
      </text>
      <text x={x0 + s + 12} y={y0 + 126} fontSize={17} fontWeight={900} fill={INK}>
        1ha
      </text>
      <text x={x0 + s + 12} y={y0 + 148} fontSize={17} fontWeight={800} fill={INK}>
        1へん 100m
      </text>
      <text x={x0 + s + 12} y={y0 + 168} fontSize={17} fontWeight={800} fill={INK}>
        =10000m²
      </text>
      <text x={170} y={y0 + s + 28} textAnchor="middle" fontSize={17} fontWeight={800} fill={INK}>
        1haは 1aが 100こ分
      </text>
    </Pict>
  );
}

function Hatake({ caption }: { caption?: string }) {
  const s = 30;
  return (
    <Pict w={340} h={184} label="たて20m・よこ40mの畑に、10mごとの線を入れると、10mの正方形が8こ。1つが1アール。" caption={caption}>
      <Masu x={30} y={28} cols={4} rows={2} s={s * 2} paint={() => "#e6f7d9"} line={GREEN} />
      <rect x={30} y={28} width={s * 8} height={s * 4} fill="none" stroke={INK} strokeWidth={3} />
      <text x={30 + s * 4} y={20} textAnchor="middle" fontSize={17} fontWeight={800} fill={INK}>
        よこ 40m
      </text>
      <text x={30 + s * 8 + 8} y={28 + s * 2 + 5} fontSize={17} fontWeight={800} fill={INK}>
        たて
      </text>
      <text x={30 + s * 8 + 8} y={28 + s * 2 + 24} fontSize={17} fontWeight={800} fill={INK}>
        20m
      </text>
      <text x={170} y={174} textAnchor="middle" fontSize={17} fontWeight={800} fill={INK}>
        ひとつの ますは 10m × 10m
      </text>
    </Pict>
  );
}

/* ================= かわり方 ================= */

function Nagahoukei({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={168} label="まわりが16cmの長方形。たて+よこ+たて+よこ=16だから、たて+よこは8。" caption={caption}>
      <rect x={64} y={36} width={110} height={56} fill="#eef5ff" />
      <path d="M64 36V92M174 92V36" stroke={RED} strokeWidth={5} />
      <path d="M64 92H174M174 36H64" stroke={BLUE} strokeWidth={5} />
      <text x={119} y={26} textAnchor="middle" fontSize={17} fontWeight={900} fill={BLUE}>
        よこ
      </text>
      <text x={54} y={70} textAnchor="end" fontSize={17} fontWeight={900} fill={RED}>
        たて
      </text>
      <text x={190} y={58} fontSize={17} fontWeight={800} fill={INK}>
        まわり=16
      </text>
      <text x={190} y={82} fontSize={17} fontWeight={800} fill={SOFT}>
        (4つの 辺)
      </text>
      <text x={14} y={128} fontSize={17} fontWeight={800} fill={INK}>
        たて+よこ+たて+よこ = 16
      </text>
      <text x={14} y={154} fontSize={17} fontWeight={900} fill={RED}>
        はんぶんで たて+よこ = 8
      </text>
    </Pict>
  );
}

function SeihouNarabe({ caption }: { caption?: string }) {
  const s = 44;
  const y0 = 36;
  const draws = [
    { x: 14, n: 1 },
    { x: 84, n: 2 },
    { x: 192, n: 3 },
  ];
  return (
    <Pict w={340} h={170} label="1辺1cmの正方形をよこにならべる。まわりの線だけをなぞる。くっついた辺はまわりに入らない。" caption={caption}>
      {draws.map((d) => (
        <g key={d.n}>
          <rect x={d.x} y={y0} width={d.n * s} height={s} fill="#eef5ff" />
          <rect x={d.x} y={y0} width={d.n * s} height={s} fill="none" stroke={RED} strokeWidth={4} />
          {Array.from({ length: d.n - 1 }, (_, i) => (
            <line key={i} x1={d.x + (i + 1) * s} y1={y0 + 3} x2={d.x + (i + 1) * s} y2={y0 + s - 3} stroke={SOFT} strokeWidth={2} strokeDasharray="4 3" />
          ))}
          <text x={d.x + (d.n * s) / 2} y={y0 + s + 26} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>
            {d.n}こ
          </text>
        </g>
      ))}
      <text x={14} y={20} fontSize={17} fontWeight={800} fill={RED}>
        赤い 線が まわり
      </text>
      <text x={170} y={142} textAnchor="middle" fontSize={17} fontWeight={800} fill={SOFT}>
        てんせんの ところは まわりに 入らない
      </text>
    </Pict>
  );
}

function SeihouShiki({ caption }: { caption?: string }) {
  const s = 62;
  const x0 = 24;
  const y0 = 40;
  const n = 3;
  return (
    <Pict w={340} h={196} label="正方形3このまわり。1こごとの上と下の辺(1cmと1cmで2cm)が3こ分。左はしと右はしの辺(1cmと1cmで2cm)をたすと、まわりは8cm。" caption={caption}>
      <rect x={x0} y={y0} width={n * s} height={s} fill="#fff" stroke={SOFT} strokeWidth={1.5} />
      {[1, 2].map((i) => (
        <line key={i} x1={x0 + i * s} y1={y0} x2={x0 + i * s} y2={y0 + s} stroke={SOFT} strokeWidth={1.5} strokeDasharray="4 3" />
      ))}
      {Array.from({ length: n }, (_, i) => (
        <g key={i}>
          <line x1={x0 + i * s + 2} y1={y0} x2={x0 + (i + 1) * s - 2} y2={y0} stroke={BLUE} strokeWidth={6} strokeLinecap="round" />
          <line x1={x0 + i * s + 2} y1={y0 + s} x2={x0 + (i + 1) * s - 2} y2={y0 + s} stroke={BLUE} strokeWidth={6} strokeLinecap="round" />
        </g>
      ))}
      <line x1={x0} y1={y0 + 2} x2={x0} y2={y0 + s - 2} stroke={GREEN} strokeWidth={6} strokeLinecap="round" />
      <line x1={x0 + n * s} y1={y0 + 2} x2={x0 + n * s} y2={y0 + s - 2} stroke={GREEN} strokeWidth={6} strokeLinecap="round" />
      <text x={x0 + (n * s) / 2} y={y0 - 12} textAnchor="middle" fontSize={17} fontWeight={900} fill={BLUE}>
        上と下: 1こで 2cm
      </text>
      <text x={x0 + (n * s) / 2} y={y0 + s + 28} textAnchor="middle" fontSize={17} fontWeight={900} fill={BLUE}>
        2cmが 3こ分(□こ分)
      </text>
      <text x={x0 + (n * s) / 2} y={y0 + s + 56} textAnchor="middle" fontSize={17} fontWeight={900} fill={GREEN}>
        左右の はしの 2cmを たす
      </text>
      <text x={x0 + (n * s) / 2} y={y0 + s + 84} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>
        2×3+2 = 8
      </text>
    </Pict>
  );
}

/* ================= 小数のかけ算・わり算 ================= */

function ShosuTape({ caption }: { caption?: string }) {
  const u = 24;
  return (
    <Pict w={340} h={226} label="0.4Lは0.1Lが4こ。それが3本分で、0.1Lが12こ。12こを1つにならべると、10こで1、あと2こで1.2。" caption={caption}>
      {[0, 1, 2].map((g) => (
        <g key={g}>
          <rect x={14 + g * 108} y={30} width={4 * u} height={34} rx={6} fill="#fff8e6" stroke={RED} strokeWidth={2.5} />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={14 + g * 108 + i * u + 2} y={34} width={u - 4} height={26} rx={3} fill="#ffd9a0" stroke={ORANGE} strokeWidth={1.2} />
          ))}
          <text x={14 + g * 108 + 2 * u} y={22} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>
            0.4
          </text>
          <text x={14 + g * 108 + 2 * u} y={86} textAnchor="middle" fontSize={17} fontWeight={800} fill={INK}>
            0.1が 4こ
          </text>
        </g>
      ))}
      <text x={14} y={118} fontSize={17} fontWeight={900} fill={RED}>
        0.1が 4こ × 3 = 12こ。1つに ならべると
      </text>
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={i} x={26 + i * 24} y={128} width={22} height={26} rx={3} fill={i < 10 ? "#ffd9a0" : "#ffb3b3"} stroke={i < 10 ? ORANGE : RED} strokeWidth={1.5} />
      ))}
      <path d="M26 160v8h240v-8" fill="none" stroke={INK} strokeWidth={2} />
      <text x={146} y={190} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>
        0.1が 10こで 1
      </text>
      <text x={26} y={214} textAnchor="middle" fontSize={17} fontWeight={800} fill={INK}>
        0
      </text>
      <text x={266} y={214} textAnchor="middle" fontSize={17} fontWeight={800} fill={INK}>
        1
      </text>
      <text x={314} y={214} textAnchor="middle" fontSize={17} fontWeight={900} fill={RED}>
        1.2
      </text>
    </Pict>
  );
}

function BaiTape({ caption }: { caption?: string }) {
  const m = 26;
  return (
    <Pict w={340} h={170} label="しろいテープ4mを1とみると、あかいテープ6mは、1と0.5で1.5倍。" caption={caption}>
      <text x={12} y={42} fontSize={17} fontWeight={900} fill={INK}>
        しろ
      </text>
      <rect x={64} y={20} width={4 * m} height={30} rx={4} fill="#fff" stroke={INK} strokeWidth={2.5} />
      <text x={64 + 2 * m} y={41} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>
        4m = 1
      </text>
      <text x={12} y={106} fontSize={17} fontWeight={900} fill={RED}>
        あか
      </text>
      <rect x={64} y={84} width={4 * m} height={30} rx={4} fill="#ffb3b3" stroke={RED} strokeWidth={2.5} />
      <rect x={64 + 4 * m} y={84} width={2 * m} height={30} rx={4} fill="#ffe6e6" stroke={RED} strokeWidth={2.5} strokeDasharray="5 3" />
      <text x={64 + 2 * m} y={105} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>
        1
      </text>
      <text x={64 + 5 * m} y={105} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>
        0.5
      </text>
      <text x={64 + 6 * m + 8} y={105} fontSize={17} fontWeight={900} fill={RED}>
        6m
      </text>
      <line x1={64 + 4 * m} y1={56} x2={64 + 4 * m} y2={80} stroke={SOFT} strokeWidth={1.5} strokeDasharray="4 3" />
      <text x={170} y={152} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>
        6 ÷ 4 = 1.5 (ばい)
      </text>
    </Pict>
  );
}

/* ================= 分数 ================= */

/** たての 分数(n/d)。(x, y) は 横線の まん中 */
function Fr({ x, y, n, d, size = 17, color = INK }: { x: number; y: number; n: string; d: string; size?: number; color?: string }) {
  const w = Math.max(n.length, d.length) * size * 0.6 + 6;
  return (
    <g>
      <text x={x} y={y - 4} textAnchor="middle" fontSize={size} fontWeight={900} fill={color}>
        {n}
      </text>
      <line x1={x - w / 2} y1={y} x2={x + w / 2} y2={y} stroke={color} strokeWidth={2} />
      <text x={x} y={y + size + 1} textAnchor="middle" fontSize={size} fontWeight={900} fill={color}>
        {d}
      </text>
    </g>
  );
}

/** 1の テープ(d 等分)。n こ ぬる。x,y は 左上。 */
function Bar({ x, y, w, h = 30, d, n, fill = "#ffb3b3", stroke = RED }: { x: number; y: number; w: number; h?: number; d: number; n: number; fill?: string; stroke?: string }) {
  const u = w / d;
  return (
    <g>
      {Array.from({ length: d }, (_, i) => (
        <rect key={i} x={x + i * u} y={y} width={u} height={h} fill={i < n ? fill : "#fff"} stroke={stroke} strokeWidth={2} />
      ))}
    </g>
  );
}

function BunsuTape5({ caption }: { caption?: string }) {
  const u = 56;
  const x0 = 24;
  return (
    <Pict w={340} h={170} label="1/4mのテープ5本を1mの線の上にならべる。5本めは1mからはみ出す。" caption={caption}>
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={x0 + i * u} y={30} width={u} height={32} fill={i < 4 ? "#ffd9a0" : "#ffb3b3"} stroke={i < 4 ? ORANGE : RED} strokeWidth={2.5} />
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <Fr key={i} x={x0 + i * u + u / 2} y={50} n="1" d="4" size={17} />
      ))}
      <line x1={x0} y1={92} x2={x0 + 4 * u} y2={92} stroke={INK} strokeWidth={3} />
      <line x1={x0} y1={84} x2={x0} y2={100} stroke={INK} strokeWidth={3} />
      <line x1={x0 + 4 * u} y1={84} x2={x0 + 4 * u} y2={100} stroke={INK} strokeWidth={3} />
      <text x={x0} y={122} textAnchor="middle" fontSize={17} fontWeight={800} fill={INK}>
        0
      </text>
      <text x={x0 + 4 * u} y={122} textAnchor="middle" fontSize={17} fontWeight={800} fill={INK}>
        1m
      </text>
      <Tag x={x0 + 4 * u + 24} y={104} to={[x0 + 4.5 * u, 66]} anchor="middle" hi>
        1mを こえた
      </Tag>
      <text x={170} y={158} textAnchor="middle" fontSize={17} fontWeight={800} fill={INK}>
        1/4mの 5こ分 の 長さ
      </text>
    </Pict>
  );
}

function Bunsu3Shu({ mode, caption }: { mode: "shin-ka" | "tai"; caption?: string }) {
  const w = 120;
  if (mode === "shin-ka")
    return (
      <Pict w={340} h={206} label="3/4は1より小さい(真分数)。4/4や5/4は1と同じか1より大きい(仮分数)。" caption={caption}>
        <Bar x={14} y={14} w={w} d={4} n={3} />
        <Fr x={166} y={36} n="3" d="4" />
        <text x={190} y={42} fontSize={17} fontWeight={900} fill={INK}>
          1より ちいさい
        </text>
        <Bar x={14} y={84} w={w} d={4} n={4} />
        <Fr x={166} y={106} n="4" d="4" />
        <text x={190} y={112} fontSize={17} fontWeight={900} fill={INK}>
          1と おなじ
        </text>
        <Bar x={14} y={150} w={w} d={4} n={4} />
        <Bar x={14 + w} y={150} w={w / 4} d={1} n={1} />
        <Fr x={166} y={172} n="5" d="4" />
        <text x={190} y={178} fontSize={17} fontWeight={900} fill={INK}>
          1より おおきい
        </text>
      </Pict>
    );
  return (
    <Pict w={340} h={170} label="1と1/4。1のテープと1/4のテープをあわせた長さ。5/4と同じ。" caption={caption}>
      <Bar x={20} y={44} w={w} d={4} n={4} />
      <Bar x={20 + w} y={44} w={w / 4} d={1} n={1} fill="#ffe1a8" stroke={ORANGE} />
      <text x={20 + w / 2} y={36} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>
        1
      </text>
      <Fr x={20 + w + w / 8} y={26} n="1" d="4" size={17} />
      <text x={20} y={118} fontSize={17} fontWeight={900} fill={INK}>
        1と
      </text>
      <Fr x={72} y={112} n="1" d="4" />
      <text x={96} y={118} fontSize={17} fontWeight={900} fill={INK}>
        = 5/4と おなじ
      </text>
      <text x={20} y={156} fontSize={17} fontWeight={800} fill={SOFT}>
        せいすうと ぶんすうが くっついた 数
      </text>
    </Pict>
  );
}

/** n こを d こずつ たばねる: 7/3 → 3+3+1 */
function BunsuKaeru({ n, d, caption, rev }: { n: number; d: number; caption?: string; rev?: boolean }) {
  const u = Math.min(40, 300 / n);
  const whole = Math.floor(n / d);
  const rest = n % d;
  const x0 = 20;
  return (
    <Pict w={340} h={rev ? 200 : 190} label={`${n}/${d}は、${d}/${d}=1が${whole}こと、1/${d}が${rest}こ。`} caption={caption}>
      {Array.from({ length: n }, (_, i) => {
        const g = Math.floor(i / d);
        const gx = x0 + i * u + g * 10;
        return <rect key={i} x={gx} y={36} width={u} height={32} fill={g < whole ? "#ffd9a0" : "#ffb3b3"} stroke={g < whole ? ORANGE : RED} strokeWidth={2} />;
      })}
      {Array.from({ length: whole }, (_, g) => (
        <g key={g}>
          <path d={`M${x0 + g * (d * u + 10)} 80v8h${d * u}v-8`} fill="none" stroke={INK} strokeWidth={2} />
          <text x={x0 + g * (d * u + 10) + (d * u) / 2} y={110} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>
            1
          </text>
        </g>
      ))}
      {rest > 0 && (
        <g>
          <path d={`M${x0 + whole * (d * u + 10)} 80v8h${rest * u}v-8`} fill="none" stroke={RED} strokeWidth={2} />
          <text x={x0 + whole * (d * u + 10) + (rest * u) / 2} y={110} textAnchor="middle" fontSize={17} fontWeight={900} fill={RED}>
            {rest}こ
          </text>
        </g>
      )}
      <text x={170} y={24} textAnchor="middle" fontSize={17} fontWeight={800} fill={INK}>
        1/{d}の テープが {n}こ
      </text>
      {rev ? (
        <>
          <text x={170} y={150} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>
            1は 1/{d}が {d}こ
          </text>
          <text x={170} y={176} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>
            {d}こ + {rest}こ = {n}こ
          </text>
        </>
      ) : (
        <text x={170} y={158} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>
          {d}こで 1。{n}÷{d} = {whole} あまり {rest}
        </text>
      )}
    </Pict>
  );
}

function BunsuOnaji({ caption }: { caption?: string }) {
  const w = 240;
  const rows: { d: number; n: number }[] = [
    { d: 2, n: 1 },
    { d: 4, n: 2 },
    { d: 6, n: 3 },
  ];
  return (
    <Pict w={340} h={170} label="1/2と2/4と3/6は、テープにすると同じ長さ。" caption={caption}>
      {rows.map((r, i) => (
        <g key={i}>
          <Bar x={64} y={14 + i * 50} w={w} d={r.d} n={r.n} />
          <Fr x={30} y={36 + i * 50} n={String(r.n)} d={String(r.d)} />
        </g>
      ))}
      <line x1={64 + w / 2} y1={8} x2={64 + w / 2} y2={160} stroke={RED} strokeWidth={2.5} strokeDasharray="5 4" />
    </Pict>
  );
}

/* ================= わりあい ================= */

function Gomu({ caption }: { caption?: string }) {
  const k = 5;
  return (
    <Pict w={340} h={210} label="ゴム(あ)は10cmが30cmに、ゴム(い)は20cmが40cmにのびた。どちらも20cmのびた。" caption={caption}>
      <text x={10} y={22} fontSize={17} fontWeight={900} fill={INK}>
        ゴム(あ)
      </text>
      <rect x={20} y={32} width={10 * k} height={24} rx={4} fill="#ffd9a0" stroke={ORANGE} strokeWidth={2} />
      <text x={20 + 10 * k + 10} y={50} fontSize={17} fontWeight={800} fill={INK}>
        もとは 10cm
      </text>
      <rect x={20} y={62} width={30 * k} height={24} rx={4} fill="#ffb3b3" stroke={RED} strokeWidth={2} />
      <text x={20 + 30 * k + 10} y={80} fontSize={17} fontWeight={800} fill={INK}>
        30cm
      </text>
      <text x={10} y={122} fontSize={17} fontWeight={900} fill={INK}>
        ゴム(い)
      </text>
      <rect x={20} y={132} width={20 * k} height={24} rx={4} fill="#ffd9a0" stroke={ORANGE} strokeWidth={2} />
      <text x={20 + 20 * k + 10} y={150} fontSize={17} fontWeight={800} fill={INK}>
        もとは 20cm
      </text>
      <rect x={20} y={162} width={40 * k} height={24} rx={4} fill="#ffb3b3" stroke={RED} strokeWidth={2} />
      <text x={20 + 40 * k + 10} y={180} fontSize={17} fontWeight={800} fill={INK}>
        40cm
      </text>
      <text x={170} y={204} textAnchor="middle" fontSize={17} fontWeight={800} fill={SOFT}>
        どちらも 20cm のびた
      </text>
    </Pict>
  );
}

function GomuBai({ caption }: { caption?: string }) {
  const k = 5;
  return (
    <Pict w={340} h={186} label="ゴム(あ)は10cmのテープ3本分で3倍。ゴム(い)は20cmのテープ2本分で2倍。" caption={caption}>
      <text x={10} y={22} fontSize={17} fontWeight={900} fill={INK}>
        ゴム(あ)
      </text>
      {[0, 1, 2].map((i) => (
        <rect key={i} x={20 + i * 10 * k} y={32} width={10 * k} height={26} fill={i === 0 ? "#ffd9a0" : "#ffb3b3"} stroke={i === 0 ? ORANGE : RED} strokeWidth={2} />
      ))}
      <text x={20 + 5 * k} y={51} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>
        1
      </text>
      <text x={20 + 30 * k + 10} y={52} fontSize={17} fontWeight={900} fill={INK}>
        10cmが 3つ
      </text>
      <text x={10} y={102} fontSize={17} fontWeight={900} fill={INK}>
        ゴム(い)
      </text>
      {[0, 1].map((i) => (
        <rect key={i} x={20 + i * 20 * k} y={112} width={20 * k} height={26} fill={i === 0 ? "#ffd9a0" : "#ffb3b3"} stroke={i === 0 ? ORANGE : RED} strokeWidth={2} />
      ))}
      <text x={20 + 10 * k} y={131} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>
        1
      </text>
      <text x={20 + 40 * k + 10} y={132} fontSize={17} fontWeight={900} fill={INK}>
        20cmが 2つ
      </text>
      <text x={170} y={174} textAnchor="middle" fontSize={17} fontWeight={800} fill={SOFT}>
        オレンジが もとの 長さ(1と みる)
      </text>
    </Pict>
  );
}

function NeageChigai({ caption }: { caption?: string }) {
  const k = 0.34;
  const x0 = 20;
  const rows = [
    { y: 36, t: "おべんとう", base: 500, name: "500円" },
    { y: 126, t: "パン", base: 100, name: "100円" },
  ];
  return (
    <Pict w={340} h={226} label="おべんとうもパンも、100円上がった(ちがいは同じ)。もとを1とみると、おべんとうは1.2倍、パンは2倍。" caption={caption}>
      {rows.map((r) => (
        <g key={r.t}>
          <text x={10} y={r.y - 10} fontSize={17} fontWeight={900} fill={INK}>
            {r.t}(もとは {r.name})
          </text>
          <rect x={x0} y={r.y} width={r.base * k} height={26} fill="#ffd9a0" stroke={ORANGE} strokeWidth={2} />
          <rect x={x0 + r.base * k} y={r.y} width={100 * k} height={26} fill="#ffb3b3" stroke={RED} strokeWidth={3} />
          <text x={x0 + r.base * k + 100 * k + 8} y={r.y + 19} fontSize={17} fontWeight={900} fill={RED}>
            100円 ふえた
          </text>
          <text x={x0} y={r.y + 50} fontSize={17} fontWeight={900} fill={INK}>
            もとを 1 とすると
          </text>
          <text x={x0 + 170} y={r.y + 50} fontSize={17} fontWeight={900} fill={RED}>
            {r.t === "パン" ? "2 倍" : "1.2 倍"}
          </text>
        </g>
      ))}
    </Pict>
  );
}

function Neage({ caption }: { caption?: string }) {
  const k = 0.34;
  const base = 36;
  return (
    <Pict w={340} h={212} label="500円が600円は、500円を1とみて、1と0.2で1.2倍。100円が200円は2倍。" caption={caption}>
      <text x={10} y={24} fontSize={17} fontWeight={900} fill={INK}>
        おべんとう
      </text>
      <rect x={base + 20} y={34} width={500 * k} height={26} fill="#ffd9a0" stroke={ORANGE} strokeWidth={2} />
      <text x={base + 20 + 250 * k} y={53} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>
        500円=1
      </text>
      <rect x={base + 20} y={66} width={500 * k} height={26} fill="#ffb3b3" stroke={RED} strokeWidth={2} />
      <rect x={base + 20 + 500 * k} y={66} width={100 * k} height={26} fill="#ffe6e6" stroke={RED} strokeWidth={2} strokeDasharray="5 3" />
      <text x={base + 20 + 250 * k} y={85} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>
        1
      </text>
      <text x={base + 20 + 550 * k} y={85} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>
        0.2
      </text>
      <text x={10} y={128} fontSize={17} fontWeight={900} fill={INK}>
        パン
      </text>
      <rect x={base + 20} y={138} width={100 * k} height={26} fill="#ffd9a0" stroke={ORANGE} strokeWidth={2} />
      <text x={base + 20 + 120 * k + 8} y={157} fontSize={17} fontWeight={900} fill={INK}>
        100円=1
      </text>
      <rect x={base + 20} y={170} width={200 * k} height={26} fill="#ffb3b3" stroke={RED} strokeWidth={2} />
      <text x={base + 20 + 200 * k + 8} y={189} fontSize={17} fontWeight={900} fill={INK}>
        200円 = 1が2つ
      </text>
    </Pict>
  );
}

/* ================= そろばん ================= */

function Soroban({ digits, names, teii, hi, nums, note, caption, label }: { digits: number[]; names: string[]; teii: number[]; hi?: number[]; nums?: boolean; note?: string; caption?: string; label: string }) {
  const W = 340;
  const n = digits.length;
  const sp = (W - 24) / n;
  const X = (i: number) => 12 + sp * (i + 0.5);
  const rx = Math.min(15, sp * 0.4);
  const top = 28;
  const bottom = 192;
  const beam = 76;
  const two = names.some((t) => t.includes("\n"));
  const h = 232 + (note ? 24 : 0) + (two ? 22 : 0);
  return (
    <Pict w={W} h={h} label={label} caption={caption}>
      {hi?.map((i) => (
        <rect key={i} x={X(i) - sp / 2 + 1} y={top} width={sp - 2} height={bottom - top} fill={PALE} />
      ))}
      <rect x={8} y={top} width={W - 16} height={bottom - top} rx={8} fill="none" stroke="#8a5a2b" strokeWidth={5} />
      {digits.map((_, i) => (
        <line key={i} x1={X(i)} y1={top} x2={X(i)} y2={bottom} stroke="#6b6f8e" strokeWidth={2} />
      ))}
      <rect x={8} y={beam} width={W - 16} height={8} fill="#8a5a2b" />
      {teii.map((i) => (
        <circle key={i} cx={X(i)} cy={beam + 4} r={4.5} fill="#fff" stroke={INK} strokeWidth={1.5} />
      ))}
      {digits.map((dg, i) => {
        const red = hi?.includes(i);
        const col = red ? "#e87a82" : "#c98a4b";
        const edge = red ? RED : "#7a4a1d";
        const up5 = dg >= 5;
        const k = dg % 5;
        return (
          <g key={i}>
            <ellipse cx={X(i)} cy={up5 ? beam - 11 : top + 14} rx={rx} ry={9} fill={col} stroke={edge} strokeWidth={1.8} />
            {[0, 1, 2, 3].map((j) => {
              const y = j < k ? beam + 18 + j * 19 : bottom - 14 - (3 - j) * 19;
              return <ellipse key={j} cx={X(i)} cy={y} rx={rx} ry={9} fill={col} stroke={edge} strokeWidth={1.8} />;
            })}
          </g>
        );
      })}
      {nums &&
        digits.map((_, i) => (
          <text key={i} x={X(i)} y={20} textAnchor="middle" fontSize={17} fontWeight={900} fill={RED}>
            {n - i}
          </text>
        ))}
      {names.map((t, i) => (
        <text key={i} x={X(i)} y={bottom + 24} textAnchor="middle" fontSize={17} fontWeight={800} fill={INK}>
          {t.split("\n").map((ln, j) => (
            <tspan key={j} x={X(i)} dy={j === 0 ? 0 : 20}>
              {ln}
            </tspan>
          ))}
        </text>
      ))}
      {note && (
        <text x={170} y={bottom + 52 + (two ? 22 : 0)} textAnchor="middle" fontSize={17} fontWeight={800} fill={SOFT}>
          {note}
        </text>
      )}
    </Pict>
  );
}

const SB9 = ["億", "千\n万", "百\n万", "十\n万", "一\n万", "千", "百", "十", "一"];
const SB4 = ["十の\nくらい", "一の\nくらい", "1/10の\nくらい", "1/100の\nくらい"];

/* ================= 立体 ================= */

type Face = "front" | "back" | "top" | "bottom" | "left" | "right";
type Geo = { fx: number; fy: number; fw: number; fh: number; dx: number; dy: number };
const GEO: Geo = { fx: 40, fy: 70, fw: 130, fh: 86, dx: 70, dy: 48 };
const FC = { blue: "#7aa8ff", red: "#ff8a8a", yellow: "#ffe27a", green: "#8fdc9f", orange: "#ffb870", purple: "#c9a6ff" };

function hakoPts(g: Geo) {
  const { fx, fy, fw, fh, dx, dy } = g;
  const A: [number, number] = [fx, fy + fh];
  const B: [number, number] = [fx + fw, fy + fh];
  const C: [number, number] = [fx + fw, fy];
  const Dd: [number, number] = [fx, fy];
  const A2: [number, number] = [fx + dx, fy + fh - dy];
  const B2: [number, number] = [fx + fw + dx, fy + fh - dy];
  const C2: [number, number] = [fx + fw + dx, fy - dy];
  const D2: [number, number] = [fx + dx, fy - dy];
  return { A, B, C, D: Dd, A2, B2, C2, D2 };
}

function Hako({ g = GEO, fills = {}, edgeColors, vertices, flip, children }: { g?: Geo; fills?: Partial<Record<Face, string>>; edgeColors?: boolean; vertices?: boolean; flip?: boolean; children?: ReactNode }) {
  const p = hakoPts(g);
  const poly = (...ps: [number, number][]) => ps.map((q) => q.join(",")).join(" ");
  const faces: Record<Face, [number, number][]> = {
    front: [p.A, p.B, p.C, p.D],
    back: [p.A2, p.B2, p.C2, p.D2],
    top: [p.D, p.C, p.C2, p.D2],
    bottom: [p.A, p.B, p.B2, p.A2],
    left: [p.A, p.D, p.D2, p.A2],
    right: [p.B, p.C, p.C2, p.B2],
  };
  /* flip=true は したがわ・ひだりがわから 見た むき(見える 面は 前・下・左) */
  const order: Face[] = flip ? ["back", "top", "right", "front", "bottom", "left"] : ["back", "bottom", "left", "front", "top", "right"];
  const seen: Face[] = flip ? ["front", "bottom", "left"] : ["front", "top", "right"];
  const edge = (a: [number, number], b: [number, number], color: string, dashed?: boolean) => (
    <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={color} strokeWidth={edgeColors ? 4 : 2.6} strokeLinecap="round" strokeDasharray={dashed ? "6 5" : undefined} />
  );
  const cx = edgeColors ? RED : INK;
  const cy = edgeColors ? BLUE : INK;
  const cz = edgeColors ? GREEN : INK;
  return (
    <g>
      {order.map((f) => (
        <polygon key={f} points={poly(...faces[f])} fill={fills[f] ?? (seen.includes(f) ? "#fff" : "none")} fillOpacity={fills[f] ? (seen.includes(f) ? 0.75 : 0.45) : 1} stroke="none" />
      ))}
      {/* 見えない 辺(点線) */}
      {flip ? (
        <>
          {edge(p.C2, p.D2, cx, true)}
          {edge(p.C2, p.B2, cy, true)}
          {edge(p.C, p.C2, cz, true)}
          {edge(p.A, p.B, cx)}
          {edge(p.D, p.C, cx)}
          {edge(p.A2, p.B2, cx)}
          {edge(p.A, p.D, cy)}
          {edge(p.B, p.C, cy)}
          {edge(p.A2, p.D2, cy)}
          {edge(p.A, p.A2, cz)}
          {edge(p.B, p.B2, cz)}
          {edge(p.D, p.D2, cz)}
        </>
      ) : (
        <>
          {edge(p.A2, p.B2, cx, true)}
          {edge(p.A2, p.D2, cy, true)}
          {edge(p.A, p.A2, cz, true)}
          {/* 見える 辺 */}
          {edge(p.A, p.B, cx)}
          {edge(p.D, p.C, cx)}
          {edge(p.D2, p.C2, cx)}
          {edge(p.A, p.D, cy)}
          {edge(p.B, p.C, cy)}
          {edge(p.B2, p.C2, cy)}
          {edge(p.B, p.B2, cz)}
          {edge(p.C, p.C2, cz)}
          {edge(p.D, p.D2, cz)}
        </>
      )}
      {vertices &&
        [p.A, p.B, p.C, p.D, p.B2, p.C2, p.D2, p.A2].map((q, i) => <circle key={i} cx={q[0]} cy={q[1]} r={5} fill={RED} stroke="#fff" strokeWidth={1.5} />)}
      {children}
    </g>
  );
}

function HakoMeishou({ caption }: { caption?: string }) {
  const p = hakoPts(GEO);
  return (
    <Pict w={340} h={206} label="直方体の、面(平らな部分)、辺(面と面のさかい目の線)、頂点(辺と辺があつまる点)。見えない辺は点線。" caption={caption}>
      <Hako fills={{ front: FC.blue }} vertices />
      <Tag x={20} y={30} to={[(p.A[0] + p.C[0]) / 2, (p.A[1] + p.C[1]) / 2 - 10]} anchor="start" hi>
        めん
      </Tag>
      <Tag x={20} y={194} to={[(p.A[0] + p.B[0]) / 2 - 20, p.A[1]]} anchor="start">
        へん
      </Tag>
      <Tag x={236} y={48} to={p.C2} anchor="start" hi>
        ちょうてん
      </Tag>
      <Tag x={120} y={196} to={p.A2} anchor="start">
        てんせんは うら
      </Tag>
    </Pict>
  );
}

function HakoKazoe({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={200} label="直方体の辺12本を、よこ・たて・おくゆきの3つのむきに分けると、4本ずつ。" caption={caption}>
      <Hako edgeColors vertices={false} />
      <text x={254} y={110} fontSize={17} fontWeight={900} fill={RED}>
        よこ 4本
      </text>
      <text x={254} y={134} fontSize={17} fontWeight={900} fill={BLUE}>
        たて 4本
      </text>
      <text x={254} y={158} fontSize={17} fontWeight={900} fill={GREEN}>
        おく 4本
      </text>
    </Pict>
  );
}

function HakoMen({ mode, caption }: { mode: "heikou" | "suichoku"; caption?: string }) {
  if (mode === "heikou") {
    const p = hakoPts(GEO);
    return (
      <Pict w={340} h={196} label="青い面と、向かいあう赤い面(赤い点線のわくで、うらがわにある)。この2つの面は平行。" caption={caption}>
        <Hako fills={{ front: FC.blue }} />
        <polygon points={[p.A2, p.B2, p.C2, p.D2].map((q) => q.join(",")).join(" ")} fill={FC.red} fillOpacity={0.3} stroke={RED} strokeWidth={4} strokeDasharray="8 5" />
        <text x={20} y={34} fontSize={17} fontWeight={900} fill={BLUE}>
          青い 面
        </text>
        <text x={20} y={186} fontSize={17} fontWeight={900} fill={RED}>
          赤い 面は、うらがわ
        </text>
      </Pict>
    );
  }
  const a: Geo = { fx: 18, fy: 92, fw: 90, fh: 60, dx: 38, dy: 28 };
  const b: Geo = { fx: 206, fy: 92, fw: 90, fh: 60, dx: -38, dy: -28 };
  return (
    <Pict w={340} h={216} label="青い面と垂直な面は、上・右・下・左の4つ。左の絵は上と右から、右の絵は下と左から見たところ。どれも青い面と直角にまじわる黄色い面。" caption={caption}>
      <text x={20} y={30} fontSize={17} fontWeight={900} fill={BLUE}>
        青い 面
      </text>
      <text x={20} y={54} fontSize={17} fontWeight={900} fill="#b88a00">
        黄色い 面は 4つ
      </text>
      <Hako g={a} fills={{ front: FC.blue, top: FC.yellow, right: FC.yellow }} />
      <Hako g={b} fills={{ front: FC.blue, bottom: FC.yellow, left: FC.yellow }} flip />
      <text x={63} y={204} textAnchor="middle" fontSize={17} fontWeight={800} fill={INK}>
        上と 右
      </text>
      <text x={251} y={204} textAnchor="middle" fontSize={17} fontWeight={800} fill={INK}>
        下と 左
      </text>
    </Pict>
  );
}

function HakoHikaku({ caption }: { caption?: string }) {
  const a: Geo = { fx: 20, fy: 70, fw: 100, fh: 56, dx: 44, dy: 34 };
  const b: Geo = { fx: 200, fy: 66, fw: 64, fh: 64, dx: 36, dy: 30 };
  return (
    <Pict w={340} h={170} label="ティッシュの箱の形(長方形の面がある)と、さいころの形(正方形の面だけ)。" caption={caption}>
      <Hako g={a} fills={{ front: FC.blue }} />
      <Hako g={b} fills={{ front: FC.yellow, top: FC.yellow, right: FC.yellow }} />
      <text x={64} y={156} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>
        ながしかくの 面
      </text>
      <text x={250} y={156} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>
        ぜんぶ ましかくの 面
      </text>
    </Pict>
  );
}

/* 展開図 */
type NCell = { c: number; r: number; color: string };
function NetDraw({ cells, s, x, y }: { cells: NCell[]; s: number; x: number; y: number }) {
  return (
    <g>
      {cells.map((e, i) => (
        <rect key={i} x={x + e.c * s} y={y + e.r * s} width={s} height={s} fill={e.color} stroke={INK} strokeWidth={2} />
      ))}
    </g>
  );
}
const CROSS: NCell[] = [
  { c: 1, r: 0, color: FC.yellow },
  { c: 0, r: 1, color: FC.orange },
  { c: 1, r: 1, color: FC.blue },
  { c: 2, r: 1, color: FC.green },
  { c: 3, r: 1, color: FC.red },
  { c: 1, r: 2, color: FC.purple },
];
const plain = (cells: [number, number][]): NCell[] => cells.map(([c, r]) => ({ c, r, color: "#ffe9b8" }));

function TenkaiHiraku({ caption }: { caption?: string }) {
  const g: Geo = { fx: 16, fy: 60, fw: 74, fh: 74, dx: 36, dy: 30 };
  return (
    <Pict w={340} h={184} label="さいころの形を辺にそって切り開くと、6つの正方形がつながった形(展開図)になる。同じ色が同じ面。" caption={caption}>
      <Hako g={g} fills={{ front: FC.blue, top: FC.yellow, right: FC.green, left: FC.orange, back: FC.red, bottom: FC.purple }} />
      <Arrow from={[142, 94]} to={[178, 94]} color={RED} width={4} />
      <text x={160} y={172} textAnchor="middle" fontSize={17} fontWeight={900} fill={RED}>
        赤い 矢じるしで きりひらく
      </text>
      <NetDraw cells={CROSS} s={36} x={186} y={36} />
    </Pict>
  );
}

function TenkaiIroiro({ caption }: { caption?: string }) {
  const s = 22;
  return (
    <Pict w={340} h={184} label="さいころの展開図は、いろいろな形がある。どれも組み立てるとさいころになる。" caption={caption}>
      <NetDraw cells={plain([[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]])} s={s} x={14} y={14} />
      <NetDraw cells={plain([[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [3, 2]])} s={s} x={130} y={14} />
      <NetDraw cells={plain([[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]])} s={s} x={236} y={14} />
      <NetDraw cells={plain([[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [4, 1]])} s={s} x={14} y={92} />
      <text x={170} y={166} textAnchor="middle" fontSize={17} fontWeight={800} fill={INK}>
        どれも 6つの 面が つながっている
      </text>
    </Pict>
  );
}

function HeyaIchi({ caption }: { caption?: string }) {
  const O: [number, number] = [34, 176];
  const ux = 40;
  const dyx = 16;
  const dyy = -13;
  const uz = 36;
  const P = (x: number, y: number, z: number): [number, number] => [O[0] + x * ux + y * dyx, O[1] + y * dyy - z * uz];
  const room = { w: 6, d: 4, h: 3 };
  const f = [P(0, 0, 0), P(room.w, 0, 0), P(room.w, room.d, 0), P(0, room.d, 0)];
  const c = [P(0, 0, room.h), P(room.w, 0, room.h), P(room.w, room.d, room.h), P(0, room.d, room.h)];
  const pts = (a: [number, number][]) => a.map((q) => q.join(",")).join(" ");
  const O0 = P(0, 0, 0);
  const X3 = P(3, 0, 0);
  const XY = P(3, 2, 0);
  const XYZ = P(3, 2, 1);
  return (
    <Pict w={340} h={228} label="へやのかどを0として、よこ3m、おくゆき2m、高さ1mのところの点。3つの数で位置が決まる。" caption={caption}>
      <polygon points={pts(f)} fill="#f4ecd8" stroke={INK} strokeWidth={2} />
      <polyline points={pts([f[0], c[0], c[1], f[1]])} fill="none" stroke={INK} strokeWidth={2} />
      <polyline points={pts([c[1], c[2], c[3], c[0]])} fill="none" stroke={SOFT} strokeWidth={1.5} />
      <line x1={f[1][0]} y1={f[1][1]} x2={c[1][0]} y2={c[1][1]} stroke={INK} strokeWidth={2} />
      <line x1={f[2][0]} y1={f[2][1]} x2={c[2][0]} y2={c[2][1]} stroke={SOFT} strokeWidth={1.5} />
      <line x1={f[3][0]} y1={f[3][1]} x2={c[3][0]} y2={c[3][1]} stroke={SOFT} strokeWidth={1.5} />
      <Arrow from={O0} to={X3} color={RED} width={4} />
      <Arrow from={X3} to={XY} color={GREEN} width={4} />
      <Arrow from={XY} to={XYZ} color={BLUE} width={4} />
      <circle cx={O0[0]} cy={O0[1]} r={5} fill={INK} />
      <circle cx={XYZ[0]} cy={XYZ[1]} r={7} fill={ORANGE} stroke={INK} strokeWidth={2} />
      <Tag x={10} y={O0[1] + 40} to={[O0[0], O0[1] + 4]} anchor="start">
        かど(0)
      </Tag>
      <Tag x={96} y={O0[1] + 30} anchor="start" hi>
        よこ 3m
      </Tag>
      <Tag x={XY[0] + 12} y={XY[1] + 4} anchor="start">
        おくゆき 2m
      </Tag>
      <Tag x={XYZ[0] + 14} y={XYZ[1] - 4} anchor="start">
        たかさ 1m
      </Tag>
    </Pict>
  );
}

function HeimenIchi({ caption }: { caption?: string }) {
  const ox = 40;
  const oy = 160;
  const u = 36;
  const X = (x: number) => ox + x * u;
  const Y = (y: number) => oy - y * u;
  return (
    <Pict w={340} h={226} label="ます目の紙。左から3、下から2のところに点。左からの数と下からの数、2つの数で、紙の上の位置が決まる。" caption={caption}>
      <rect x={ox} y={Y(4)} width={5 * u} height={4 * u} fill="#fffdf2" stroke="#c9cde4" strokeWidth={1.5} />
      {[1, 2, 3, 4].map((i) => (
        <line key={"v" + i} x1={X(i)} y1={Y(4)} x2={X(i)} y2={oy} stroke="#d5d9ee" strokeWidth={1.5} />
      ))}
      {[1, 2, 3].map((i) => (
        <line key={"h" + i} x1={ox} y1={Y(i)} x2={ox + 5 * u} y2={Y(i)} stroke="#d5d9ee" strokeWidth={1.5} />
      ))}
      <Arrow from={[X(0), oy + 14]} to={[X(3), oy + 14]} color={RED} width={4} />
      <Arrow from={[ox - 14, Y(0)]} to={[ox - 14, Y(2)]} color={BLUE} width={4} />
      <line x1={X(3)} y1={Y(2)} x2={X(3)} y2={oy + 14} stroke={RED} strokeWidth={2} strokeDasharray="5 4" />
      <line x1={X(3)} y1={Y(2)} x2={ox - 14} y2={Y(2)} stroke={BLUE} strokeWidth={2} strokeDasharray="5 4" />
      <circle cx={X(3)} cy={Y(2)} r={8} fill={ORANGE} stroke={INK} strokeWidth={2} />
      <text x={X(1.5)} y={oy + 40} textAnchor="middle" fontSize={17} fontWeight={900} fill={RED}>
        左から 3
      </text>
      <text x={ox + 5 * u + 10} y={Y(2) + 6} fontSize={17} fontWeight={900} fill={BLUE}>
        下から 2
      </text>
    </Pict>
  );
}

function HakoChouten({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={206} label="直方体の頂点は8つ。上の面に4つ、下の面に4つ。見えない頂点も赤い点で数える。" caption={caption}>
      <Hako vertices />
      <text x={258} y={52} fontSize={17} fontWeight={900} fill={RED}>
        上に 4つ
      </text>
      <text x={258} y={160} fontSize={17} fontWeight={900} fill={RED}>
        下に 4つ
      </text>
    </Pict>
  );
}

/* ================= 2本の直線・四角形 ================= */

function Lines3({ caption }: { caption?: string }) {
  const panels = [
    { t1: "ななめに", t2: "まじわる", ls: [[10, 78, 92, 22], [10, 22, 92, 78]] },
    { t1: "ちょっかくに", t2: "まじわる", ls: [[10, 50, 92, 50], [51, 12, 51, 88]] },
    { t1: "どこまでも", t2: "まじわらない", ls: [[10, 32, 92, 32], [10, 68, 92, 68]] },
  ] as { t1: string; t2: string; ls: number[][] }[];
  return (
    <Pict w={340} h={150} label="2本の直線のならべ方を3つくらべる。ななめにまじわる、直角にまじわる、まじわらない。" caption={caption}>
      {panels.map((p, i) => (
        <g key={i} transform={`translate(${6 + i * 112} 6)`}>
          <rect x={0} y={0} width={102} height={100} rx={10} fill="#fff" stroke="#c9cde4" strokeWidth={1.5} />
          {p.ls.map((l, j) => (
            <line key={j} x1={l[0]} y1={l[1]} x2={l[2]} y2={l[3]} stroke={j ? RED : BLUE} strokeWidth={4} strokeLinecap="round" />
          ))}
          <text x={51} y={120} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>
            {p.t1}
          </text>
          <text x={51} y={140} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>
            {p.t2}
          </text>
        </g>
      ))}
    </Pict>
  );
}

function HeikouTate({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={200} label="1本の直線に垂直な2本の直線は平行。2本の間のはばは、どこも同じ。" caption={caption}>
      <line x1={20} y1={160} x2={320} y2={160} stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <line x1={110} y1={20} x2={110} y2={160} stroke={BLUE} strokeWidth={4} strokeLinecap="round" />
      <line x1={230} y1={20} x2={230} y2={160} stroke={RED} strokeWidth={4} strokeLinecap="round" />
      <path d="M110 140h20v20M230 140h-20v20" fill="none" stroke={INK} strokeWidth={2} />
      {[50, 100].map((y) => (
        <g key={y}>
          <line x1={110} y1={y} x2={230} y2={y} stroke={GREEN} strokeWidth={2.5} strokeDasharray="6 4" />
          <circle cx={110} cy={y} r={3.5} fill={GREEN} />
          <circle cx={230} cy={y} r={3.5} fill={GREEN} />
        </g>
      ))}
      <Tag x={238} y={78} anchor="start">
        はばは 同じ
      </Tag>
      <Tag x={22} y={186} anchor="start">
        1本の 直線
      </Tag>
      <text x={170} y={14} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>
        この 2本が へいこう
      </text>
    </Pict>
  );
}

function Rail({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={190} label="2本のレールが平行なら車輪がぴったり乗る。平行でなく開いていくと、車輪が落ちてしまう。" caption={caption}>
      <g>
        <line x1={50} y1={20} x2={50} y2={120} stroke={INK} strokeWidth={5} strokeLinecap="round" />
        <line x1={110} y1={20} x2={110} y2={120} stroke={INK} strokeWidth={5} strokeLinecap="round" />
        <rect x={42} y={58} width={76} height={14} rx={4} fill="#9ec3ff" stroke={BLUE} strokeWidth={2} />
        <circle cx={50} cy={65} r={9} fill="#555" />
        <circle cx={110} cy={65} r={9} fill="#555" />
        <text x={80} y={146} textAnchor="middle" fontSize={17} fontWeight={900} fill={GREEN}>
          へいこう
        </text>
        <text x={80} y={170} textAnchor="middle" fontSize={17} fontWeight={800} fill={INK}>
          ぴったり のる
        </text>
      </g>
      <g>
        <line x1={230} y1={20} x2={200} y2={120} stroke={INK} strokeWidth={5} strokeLinecap="round" />
        <line x1={290} y1={20} x2={320} y2={120} stroke={INK} strokeWidth={5} strokeLinecap="round" />
        <rect x={228} y={44} width={64} height={14} rx={4} fill="#9ec3ff" stroke={BLUE} strokeWidth={2} />
        <circle cx={230} cy={51} r={9} fill="#555" />
        <circle cx={290} cy={51} r={9} fill="#555" />
        <rect x={198} y={96} width={64} height={14} rx={4} fill="none" stroke={RED} strokeWidth={2} strokeDasharray="5 4" />
        <text x={260} y={146} textAnchor="middle" fontSize={17} fontWeight={900} fill={RED}>
          へいこうでない
        </text>
        <text x={260} y={170} textAnchor="middle" fontSize={17} fontWeight={800} fill={INK}>
          おちて しまう
        </text>
      </g>
    </Pict>
  );
}

type V = [number, number];
type QMark = { sides: number[]; n: 1 | 2 | 3 };
type QSpec = {
  pts: V[];
  par?: QMark[];
  ticks?: QMark[];
  angs?: { verts: number[]; n: 1 | 2 }[];
  diag?: boolean;
  right?: boolean;
  dtick?: boolean;
  fill?: string;
  h?: number;
};

const sub = (a: V, b: V): V => [a[0] - b[0], a[1] - b[1]];
const len = (a: V) => Math.hypot(a[0], a[1]);
const unit = (a: V): V => [a[0] / len(a), a[1] / len(a)];
const mid = (a: V, b: V): V => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];

function Quad({ q }: { q: QSpec }) {
  const P = q.pts;
  const side = (i: number): [V, V] => [P[i], P[(i + 1) % 4]];
  const lineInter = (a: V, b: V, c: V, d: V): V => {
    const A1 = b[1] - a[1], B1 = a[0] - b[0], C1 = A1 * a[0] + B1 * a[1];
    const A2 = d[1] - c[1], B2 = c[0] - d[0], C2 = A2 * c[0] + B2 * c[1];
    const det = A1 * B2 - A2 * B1;
    return [(B2 * C1 - B1 * C2) / det, (A1 * C2 - A2 * C1) / det];
  };
  return (
    <g>
      <polygon points={P.map((v) => v.join(",")).join(" ")} fill={q.fill ?? BLUEP} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      {q.par?.map((m, k) =>
        m.sides.map((si) => {
          const [a, b] = side(si);
          /* 平行な 辺は、同じ むきの しるし(>と>)に する */
          const [ra, rb] = side(m.sides[0]);
          const ref = unit(sub(rb, ra));
          let u = unit(sub(b, a));
          if (u[0] * ref[0] + u[1] * ref[1] < 0) u = [-u[0], -u[1]];
          const nrm: V = [-u[1], u[0]];
          const M = mid(a, b);
          return (
            <g key={`${k}-${si}`}>
              {Array.from({ length: m.n }, (_, t) => {
                const c: V = [M[0] - u[0] * 12 * t + u[0] * 5 * (m.n - 1), M[1] - u[1] * 12 * t + u[1] * 5 * (m.n - 1)];
                return <polyline key={t} points={`${c[0] - u[0] * 7 + nrm[0] * 7},${c[1] - u[1] * 7 + nrm[1] * 7} ${c[0] + u[0] * 2},${c[1] + u[1] * 2} ${c[0] - u[0] * 7 - nrm[0] * 7},${c[1] - u[1] * 7 - nrm[1] * 7}`} fill="none" stroke={RED} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />;
              })}
            </g>
          );
        }),
      )}
      {q.ticks?.map((m, k) =>
        m.sides.map((si) => {
          const [a, b] = side(si);
          const u = unit(sub(b, a));
          const nrm: V = [-u[1], u[0]];
          const M = mid(a, b);
          return (
            <g key={`t${k}-${si}`}>
              {Array.from({ length: m.n }, (_, t) => {
                const off = (t - (m.n - 1) / 2) * 7;
                const c: V = [M[0] + u[0] * off, M[1] + u[1] * off];
                return <line key={t} x1={c[0] - nrm[0] * 8} y1={c[1] - nrm[1] * 8} x2={c[0] + nrm[0] * 8} y2={c[1] + nrm[1] * 8} stroke={GREEN} strokeWidth={3.5} strokeLinecap="round" />;
              })}
            </g>
          );
        }),
      )}
      {q.angs?.map((m, k) =>
        m.verts.map((vi) => {
          const v = P[vi];
          const a = unit(sub(P[(vi + 3) % 4], v));
          const b = unit(sub(P[(vi + 1) % 4], v));
          const cross = a[0] * b[1] - a[1] * b[0];
          return (
            <g key={`a${k}-${vi}`}>
              {Array.from({ length: m.n }, (_, t) => {
                const r = 20 + t * 6;
                return <path key={t} d={`M${v[0] + a[0] * r} ${v[1] + a[1] * r}A${r} ${r} 0 0 ${cross > 0 ? 1 : 0} ${v[0] + b[0] * r} ${v[1] + b[1] * r}`} fill="none" stroke={BLUE} strokeWidth={2.5} />;
              })}
            </g>
          );
        }),
      )}
      {q.diag && (
        <g>
          <line x1={P[0][0]} y1={P[0][1]} x2={P[2][0]} y2={P[2][1]} stroke={RED} strokeWidth={3.5} />
          <line x1={P[1][0]} y1={P[1][1]} x2={P[3][0]} y2={P[3][1]} stroke={BLUE} strokeWidth={3.5} />
        </g>
      )}
      {q.right &&
        (() => {
          const I = lineInter(P[0], P[2], P[1], P[3]);
          const u = unit(sub(P[2], P[0]));
          const v = unit(sub(P[3], P[1]));
          const a: V = [I[0] + u[0] * 14, I[1] + u[1] * 14];
          const c: V = [I[0] + v[0] * 14, I[1] + v[1] * 14];
          const b: V = [a[0] + v[0] * 14, a[1] + v[1] * 14];
          return <polyline points={`${a[0]},${a[1]} ${b[0]},${b[1]} ${c[0]},${c[1]}`} fill="none" stroke={INK} strokeWidth={2.2} />;
        })()}
      {q.dtick &&
        [
          [P[0], P[2]],
          [P[1], P[3]],
        ].map(([a, b], i) => {
          const u = unit(sub(b, a));
          const nrm: V = [-u[1], u[0]];
          const M = mid(a, b);
          const c: V = [(a[0] + M[0]) / 2, (a[1] + M[1]) / 2];
          void i;
          return <line key={i} x1={c[0] - nrm[0] * 8} y1={c[1] - nrm[1] * 8} x2={c[0] + nrm[0] * 8} y2={c[1] + nrm[1] * 8} stroke={GREEN} strokeWidth={4} strokeLinecap="round" />;
        })}
    </g>
  );
}

function QuadPict({ q, label, caption, note }: { q: QSpec; label: string; caption?: string; note?: string[] }) {
  const h = q.h ?? 196;
  return (
    <Pict w={340} h={h} label={label} caption={caption}>
      <Quad q={q} />
      {note?.map((t, i) => (
        <text key={i} x={170} y={h - 14 - (note.length - 1 - i) * 22} textAnchor="middle" fontSize={17} fontWeight={800} fill={INK}>
          {t}
        </text>
      ))}
    </Pict>
  );
}

const Q_DAIKEI: QSpec = { pts: [[110, 24], [232, 24], [306, 128], [34, 128]], par: [{ sides: [0, 2], n: 1 }], h: 190 };
const Q_HEIKOU: QSpec = { pts: [[90, 24], [306, 24], [250, 128], [34, 128]], par: [{ sides: [0, 2], n: 1 }, { sides: [1, 3], n: 2 }], h: 190 };
const Q_HEIKOU2: QSpec = { pts: [[90, 24], [306, 24], [250, 128], [34, 128]], ticks: [{ sides: [0, 2], n: 1 }, { sides: [1, 3], n: 2 }], angs: [{ verts: [0, 2], n: 1 }, { verts: [1, 3], n: 2 }], h: 190 };
const Q_HISHI: QSpec = { pts: [[170, 14], [284, 78], [170, 142], [56, 78]], ticks: [{ sides: [0, 1, 2, 3], n: 1 }], h: 190 };
const Q_TAIKAKU: QSpec = { pts: [[40, 30], [250, 42], [300, 138], [64, 142]], diag: true, h: 190 };
const Q_TAI_HISHI: QSpec = { pts: [[170, 14], [284, 78], [170, 142], [56, 78]], diag: true, right: true, h: 190 };
const Q_TAI_SEI: QSpec = { pts: [[100, 12], [240, 12], [240, 148], [100, 148]], diag: true, right: true, h: 190 };
const Q_TAI_CHOU: QSpec = { pts: [[40, 28], [300, 28], [300, 136], [40, 136]], diag: true, dtick: true, h: 190 };

/* ================= 計算のきまり ================= */

function Bunpai({ mode, caption }: { mode: "tasu" | "hiku"; caption?: string }) {
  const tasu = mode === "tasu";
  const hh = 90;
  const wA = 200;
  const wB = 28;
  const x0 = 40;
  const y0 = 40;
  return (
    <Pict w={340} h={216} label={tasu ? "横が(100+2)、たてが4の長方形。100円が4こ分と、2円が4こ分に分けて、たす。" : "横が(100−2)、たてが5の長方形。100円が5こ分から、2円が5こ分をひく。"} caption={caption}>
      {tasu ? (
        <g>
          <rect x={x0} y={y0} width={wA} height={hh} fill="#dff1ff" stroke={INK} strokeWidth={2.5} />
          <rect x={x0 + wA} y={y0} width={wB} height={hh} fill="#ffd9a0" stroke={INK} strokeWidth={2.5} />
          <text x={x0 + wA / 2} y={y0 + hh / 2 + 6} textAnchor="middle" fontSize={18} fontWeight={900} fill={INK}>
            100×4
          </text>
          <text x={x0 + wA + wB / 2} y={y0 + hh / 2 - 4} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>
            2
          </text>
          <text x={x0 + wA + wB / 2} y={y0 + hh / 2 + 14} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>
            ×4
          </text>
          <text x={x0 + wA / 2} y={y0 - 12} textAnchor="middle" fontSize={17} fontWeight={800} fill={SOFT}>
            100
          </text>
          <text x={x0 + wA + wB / 2} y={y0 - 12} textAnchor="middle" fontSize={17} fontWeight={800} fill={SOFT}>
            2
          </text>
        </g>
      ) : (
        <g>
          <rect x={x0} y={y0} width={wA} height={hh} fill="#dff1ff" stroke={INK} strokeWidth={2.5} />
          <rect x={x0 + wA - wB} y={y0} width={wB} height={hh} fill="#fff" stroke={RED} strokeWidth={2.5} strokeDasharray="6 4" />
          <text x={x0 + (wA - wB) / 2} y={y0 + hh / 2 + 6} textAnchor="middle" fontSize={18} fontWeight={900} fill={INK}>
            (100−2)×5
          </text>
          <text x={x0 + wA - wB / 2} y={y0 + hh / 2 - 4} textAnchor="middle" fontSize={17} fontWeight={900} fill={RED}>
            2
          </text>
          <text x={x0 + wA - wB / 2} y={y0 + hh / 2 + 14} textAnchor="middle" fontSize={17} fontWeight={900} fill={RED}>
            ×5
          </text>
          <text x={x0 + wA / 2} y={y0 - 12} textAnchor="middle" fontSize={17} fontWeight={800} fill={SOFT}>
            100
          </text>
        </g>
      )}
      <text x={x0 - 8} y={y0 + hh / 2 + 5} textAnchor="end" fontSize={17} fontWeight={800} fill={SOFT}>
        {tasu ? "4" : "5"}
      </text>
      <text x={170} y={y0 + hh + 44} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>
        {tasu ? "代金 = 100円の ぶん + 2円の ぶん" : "代金 = 100円の ぶん − 2円の ぶん"}
      </text>
    </Pict>
  );
}

function Kumikae({ caption }: { caption?: string }) {
  const g = 15;
  const dots = (x: number, y: number, r: number, c: number) =>
    Array.from({ length: r * c }, (_, i) => <circle key={i} cx={x + 8 + (i % c) * g} cy={y + 8 + Math.floor(i / c) * g} r={5} fill={BLUE} />);
  return (
    <Pict w={340} h={200} label="●が30こ。2×3のまとまりが5つと見ても、3×5のまとまりが2つと見ても、30こ。" caption={caption}>
      <text x={10} y={22} fontSize={17} fontWeight={900} fill={INK}>
        2×3の まとまりが 5つ
      </text>
      {Array.from({ length: 5 }, (_, i) => (
        <g key={i}>
          <rect x={10 + i * 64} y={34} width={3 * g + 6} height={2 * g + 6} rx={6} fill="#eef5ff" stroke={ORANGE} strokeWidth={2.5} />
          {dots(10 + i * 64 + 1, 34 + 1, 2, 3)}
        </g>
      ))}
      <text x={10} y={116} fontSize={17} fontWeight={900} fill={INK}>
        3×5の まとまりが 2つ
      </text>
      {Array.from({ length: 2 }, (_, i) => (
        <g key={i}>
          <rect x={10 + i * 104} y={128} width={5 * g + 6} height={3 * g + 6} rx={6} fill="#eef5ff" stroke={RED} strokeWidth={2.5} />
          {dots(10 + i * 104 + 1, 128 + 1, 3, 5)}
        </g>
      ))}
      <text x={10} y={192} fontSize={17} fontWeight={900} fill={RED}>
        どちらも 30こ
      </text>
    </Pict>
  );
}

/* ================= 登録 ================= */

type C = { caption?: string };
export const S4 = {
  /* 大きい数 */
  "s4-oku-hamidasu": ({ caption }: C) => <KuraiPict s={K_OKU_HAMIDASU} label="千万の位の左に、もう1つ数がある。" caption={caption} />,
  "s4-kurai-kugiri": ({ caption }: C) => <KuraiPict s={K_KUGIRI} label="124000000を右から4けたずつ区切る。" caption={caption} />,
  "s4-kurai-oku": ({ caption }: C) => <KuraiPict s={K_OKU} label="億・万・一の4けたずつの位の表。一億は千万が10こ。" caption={caption} />,
  "s4-kurai-oku-yomu": ({ caption }: C) => <KuraiPict s={K_OKU_YOMU} label="124000000は、1億・2400万・0000に分けて読む。" caption={caption} />,
  "s4-kurai-chou": ({ caption }: C) => <KuraiPict s={K_CHOU} label="千億が10こで一兆。兆・億・万・一の4けたずつの位の表。" caption={caption} />,
  "s4-kurai-10waru": ({ caption }: C) => <KuraiPict s={K_10WARU} label="30億を10でわると、3が1つ右の位にうつって3億。" caption={caption} />,
  "s4-kurai-10bai": ({ caption }: C) => <KuraiPict s={K_10BAI} label="3億を10倍すると、3が1つ左の位にうつって30億。" caption={caption} />,
  /* 小数のしくみ */
  "s4-kurai-shosu-10bai": ({ caption }: C) => <KuraiPict s={K_S10} label="0.35を10倍すると、数字が1つ左の位にうつって3.5。" caption={caption} />,
  "s4-kurai-shosu-10bun": ({ caption }: C) => <KuraiPict s={K_S10B} label="3.5を1/10にすると、数字が1つ右の位にうつって0.35。" caption={caption} />,
  "s4-kurai-shosu-100bai": ({ caption }: C) => <KuraiPict s={K_S100} label="0.25を10倍して2.5、もう1回10倍して25。100倍は10倍を2回。" caption={caption} />,
  "s4-hakari-001": ({ caption }: C) => <Shosu001 caption={caption} />,
  "s4-hissan-add245": ({ caption }: C) => <HsPict s={ADD245} label="2.45+1.3の筆算。小数点をたてにそろえて、1.3は1.30と見る。" caption={caption} />,
  "s4-hissan-sub4b": ({ caption }: C) => <HsPict s={SUB4B} label="4.00−1.25で、くり下がりをして、4.00を一の位3、1/10の位9、1/100の位10と見る。答えは2.75。" caption={caption} />,
  "s4-hissan-sub4": ({ caption }: C) => <HsPict s={SUB4} label="4−1.25の筆算。小数点をそろえて、4は4.00と見る。" caption={caption} />,
  /* がい数 */
  "s4-shishagonyu": ({ caption }: C) => <KuraiPict s={K_SHISHA} label="35218を千の位までのがい数にする。千の位のすぐ下、百の位の数字を見る。" caption={caption} />,
  "s4-shosu-hikaku": ({ caption }: C) => <ShosuHikaku caption={caption} />,
  "s4-ijou-miman": ({ caption }: C) => <IjouMiman caption={caption} />,
  "s4-ijou-miman-2": ({ caption }: C) => <IjouMiman ika={false} caption={caption} />,
  "s4-han-i": ({ caption }: C) => <HanI caption={caption} />,
  /* わり算の筆算(1) */
  "s4-coin-1": ({ caption }: C) => <Coin1 caption={caption} />,
  "s4-coin-2": ({ caption }: C) => <Coin2 caption={caption} />,
  "s4-w72-1": ({ caption }: C) => <HsPict s={W72_1} label="72÷3の筆算。十の位に2をたてる。" caption={caption} />,
  "s4-w72-2": ({ caption }: C) => <HsPict s={W72_2} label="72÷3の筆算。3×2=6を7の下に書く。" caption={caption} />,
  "s4-w72-3": ({ caption }: C) => <HsPict s={W72_3} label="72÷3の筆算。7−6=1を書く。" caption={caption} />,
  "s4-w72-4": ({ caption }: C) => <HsPict s={W72_4} label="72÷3の筆算。2をおろして12にする。" caption={caption} />,
  "s4-w72-5": ({ caption }: C) => <HsPict s={W72_5} label="72÷3の筆算。もう1回、一の位に4をたてて、答えは24。" caption={caption} />,
  "s4-w76": ({ caption }: C) => <HsPict s={W76} label="76÷3の筆算。商は25で、あまりは1。" caption={caption} />,
  "s4-w256": ({ caption }: C) => <HsPict s={W256} label="256÷4の筆算。百の位の上はあけておき、十の位から商をたてる。" caption={caption} />,
  "s4-w618": ({ caption }: C) => <HsPict s={W618} label="618÷3の筆算。十の位は1÷3でたたないので0を書く。" caption={caption} />,
  /* わり算の筆算(2) */
  "s4-tava-80": ({ caption }: C) => <Tava80 caption={caption} />,
  "s4-w84": ({ caption }: C) => <HsPict s={W84} label="84÷21の筆算。21を20と見て4をたてる。" caption={caption} />,
  "s4-w91a": ({ caption }: C) => <HsPict s={W91A} label="91÷26の筆算。4をたてると26×4=104で91より大きい。" caption={caption} />,
  "s4-w91b": ({ caption }: C) => <HsPict s={W91B} label="91÷26の筆算。商を3になおして、あまりは13。" caption={caption} />,
  "s4-w672a": ({ caption }: C) => <HsPict s={W672A} label="672÷24の筆算。十の位に2をたてて、67−48=19。" caption={caption} />,
  "s4-w672b": ({ caption }: C) => <HsPict s={W672B} label="672÷24の筆算。2をおろして192、一の位に8をたてて、答えは28。" caption={caption} />,
  "s4-hyaku-600": ({ caption }: C) => <Hyaku600 caption={caption} />,
  /* おれ線グラフ */
  "s4-oresen-ten": ({ caption }: C) => <OresenTen caption={caption} />,
  "s4-katamuki": ({ caption }: C) => <Katamuki caption={caption} />,
  /* 角 */
  "s4-1do": ({ caption }: C) => <Do1 caption={caption} />,
  "s4-bundoki-yomu": ({ caption }: C) => <BundokiYomu caption={caption} />,
  "s4-kaiten": ({ caption }: C) => <Kaiten caption={caption} />,
  "s4-kaku210": ({ caption }: C) => <Kaku210 caption={caption} />,
  "s4-sankakujogi": ({ caption }: C) => <Sankaku caption={caption} />,
  "s4-kakuawase": ({ caption }: C) => <Kakuawase caption={caption} />,
  /* 面積 */
  "s4-masu-tate-yoko": ({ caption }: C) => <MasuTateYoko caption={caption} />,
  "s4-lji-add": ({ caption }: C) => <LJi mode="add" caption={caption} />,
  "s4-lji-sub": ({ caption }: C) => <LJi mode="sub" caption={caption} />,
  "s4-1m2": ({ caption }: C) => <Ichi1m2 caption={caption} />,
  "s4-a": ({ caption }: C) => <Ichi1a caption={caption} />,
  "s4-a-ha": ({ caption }: C) => <AHa caption={caption} />,
  "s4-hatake": ({ caption }: C) => <Hatake caption={caption} />,
  /* かわり方 */
  "s4-nagahoukei": ({ caption }: C) => <Nagahoukei caption={caption} />,
  "s4-seihou-shiki": ({ caption }: C) => <SeihouShiki caption={caption} />,
  "s4-seihou-narabe": ({ caption }: C) => <SeihouNarabe caption={caption} />,
  /* 小数のかけ算・わり算 */
  "s4-shosu-tape": ({ caption }: C) => <ShosuTape caption={caption} />,
  "s4-m23a": ({ caption }: C) => <HsPict s={M23A} label="2.3×4の筆算。小数点がないと考えて23×4=92。" caption={caption} />,
  "s4-m23b": ({ caption }: C) => <HsPict s={M23B} label="2.3×4の筆算。かけられる数の小数点にそろえて、答えにも小数点をうつ。9.2。" caption={caption} />,
  "s4-d84": ({ caption }: C) => <HsPict s={D84} label="8.4÷4の筆算。わられる数の小数点の真上に、商の小数点をうつ。2.1。" caption={caption} />,
  "s4-d3a": ({ caption }: C) => <HsPict s={D3A} label="3÷4の筆算。3を3.0と見て、商は0.から。" caption={caption} />,
  "s4-d3b": ({ caption }: C) => <HsPict s={D3B} label="3÷4の筆算。30÷4で商に7。のこりは2。" caption={caption} />,
  "s4-d3c": ({ caption }: C) => <HsPict s={D3C} label="3÷4の筆算。0をおろして20÷4で商に5。答えは0.75。" caption={caption} />,
  "s4-bai-tape": ({ caption }: C) => <BaiTape caption={caption} />,
  /* 分数 */
  "s4-bunsu-tape5": ({ caption }: C) => <BunsuTape5 caption={caption} />,
  "s4-bunsu-shin-ka": ({ caption }: C) => <Bunsu3Shu mode="shin-ka" caption={caption} />,
  "s4-bunsu-tai": ({ caption }: C) => <Bunsu3Shu mode="tai" caption={caption} />,
  "s4-bunsu-7-3": ({ caption }: C) => <BunsuKaeru n={7} d={3} caption={caption} />,
  "s4-bunsu-5-3": ({ caption }: C) => <BunsuKaeru n={5} d={3} rev caption={caption} />,
  "s4-bunsu-onaji": ({ caption }: C) => <BunsuOnaji caption={caption} />,
  /* 計算のきまり */
  "s4-kumikae": ({ caption }: C) => <Kumikae caption={caption} />,
  "s4-bunpai-tasu": ({ caption }: C) => <Bunpai mode="tasu" caption={caption} />,
  "s4-bunpai-hiku": ({ caption }: C) => <Bunpai mode="hiku" caption={caption} />,
  /* わりあい */
  "s4-gomu": ({ caption }: C) => <Gomu caption={caption} />,
  "s4-gomu-bai": ({ caption }: C) => <GomuBai caption={caption} />,
  "s4-neage-chigai": ({ caption }: C) => <NeageChigai caption={caption} />,
  "s4-neage": ({ caption }: C) => <Neage caption={caption} />,
  /* 垂直・平行 */
  "s4-lines3": ({ caption }: C) => <Lines3 caption={caption} />,
  "s4-heikou-tate": ({ caption }: C) => <HeikouTate caption={caption} />,
  "s4-rail": ({ caption }: C) => <Rail caption={caption} />,
  "s4-daikei": ({ caption }: C) => <QuadPict q={Q_DAIKEI} label="台形。上と下の辺が平行(同じ向きの矢じるし)。" caption={caption} />,
  "s4-heikoushihen": ({ caption }: C) => <QuadPict q={Q_HEIKOU} label="平行四辺形。向かいあう2組の辺が平行。" caption={caption} />,
  "s4-heikoushihen-seishitsu": ({ caption }: C) => <QuadPict q={Q_HEIKOU2} label="平行四辺形。向かいあう辺の長さが等しく、向かいあう角の大きさが等しい。" caption={caption} />,
  "s4-hishigata": ({ caption }: C) => <QuadPict q={Q_HISHI} label="ひし形。4つの辺の長さがみんな等しい。向かいあう辺は平行。" caption={caption} />,
  "s4-taikaku-1": ({ caption }: C) => <QuadPict q={Q_TAIKAKU} label="四角形の向かいあう頂点を結んだ2本の直線が、対角線。" caption={caption} />,
  "s4-taikaku-hishi": ({ caption }: C) => <QuadPict q={Q_TAI_HISHI} label="ひし形の2本の対角線は、垂直にまじわる。" caption={caption} />,
  "s4-taikaku-sei": ({ caption }: C) => <QuadPict q={Q_TAI_SEI} label="正方形の2本の対角線は、垂直にまじわる。" caption={caption} />,
  "s4-taikaku-chou": ({ caption }: C) => <QuadPict q={Q_TAI_CHOU} label="長方形の2本の対角線は、長さが等しい。" caption={caption} />,
  /* 直方体 */
  "s4-hako-hikaku": ({ caption }: C) => <HakoHikaku caption={caption} />,
  "s4-hako-meishou": ({ caption }: C) => <HakoMeishou caption={caption} />,
  "s4-hako-kazoe": ({ caption }: C) => <HakoKazoe caption={caption} />,
  "s4-hako-heikou": ({ caption }: C) => <HakoMen mode="heikou" caption={caption} />,
  "s4-hako-suichoku": ({ caption }: C) => <HakoMen mode="suichoku" caption={caption} />,
  "s4-tenkai-hiraku": ({ caption }: C) => <TenkaiHiraku caption={caption} />,
  "s4-tenkai-iroiro": ({ caption }: C) => <TenkaiIroiro caption={caption} />,
  "s4-heya-ichi": ({ caption }: C) => <HeyaIchi caption={caption} />,
  "s4-heimen-ichi": ({ caption }: C) => <HeimenIchi caption={caption} />,
  "s4-hako-chouten": ({ caption }: C) => <HakoChouten caption={caption} />,
  /* そろばん */
  "s4-soroban-kurai": ({ caption }: C) => <Soroban digits={[0, 0, 0, 0, 0, 0, 0, 0, 0]} names={SB9} teii={[2, 5, 8]} hi={[8]} nums note="しろい まるが ていいてん" label="そろばん。定位点のあるけたを一の位にきめると、左へ十・百・千・一万…億と位がならぶ。右から数えて9けた目が億の位。" caption={caption} />,
  "s4-soroban-oku": ({ caption }: C) => <Soroban digits={[2, 5, 0, 0, 0, 0, 0, 0, 0]} names={SB9} teii={[2, 5, 8]} note="うえの 玉1つが 5、したの 玉1つが 1" label="そろばんに、億の位に2、千万の位に5がおいてある。" caption={caption} />,
  "s4-soroban-2_5": ({ caption }: C) => <Soroban digits={[0, 2, 5, 0]} names={SB4} teii={[1]} label="そろばんに2.5をおく。一の位に2、1/10の位に5。" caption={caption} />,
  "s4-soroban-3_8": ({ caption }: C) => <Soroban digits={[0, 3, 8, 0]} names={SB4} teii={[1]} hi={[1, 2]} label="2.5に1.3をたして3.8。一の位は2が3に、1/10の位は5が8になる。" caption={caption} />,
  "s4-soroban-6_8": ({ caption }: C) => <Soroban digits={[0, 6, 8, 0]} names={SB4} teii={[1]} label="そろばんに6.8をおく。" caption={caption} />,
  "s4-soroban-4_3": ({ caption }: C) => <Soroban digits={[0, 4, 3, 0]} names={SB4} teii={[1]} hi={[1, 2]} label="6.8から2.5をひいて4.3。" caption={caption} />,
};
