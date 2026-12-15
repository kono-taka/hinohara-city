import type { ReactNode } from "react";
import { Pict, Tag, Arrow, INK, SOFT, RED, BLUE, GREEN, YELLOW } from "./kit";

/*
 * 2年 算数の 絵。書き方は e3.tsx と kit.tsx を見る。
 * 絵の中の字は ひらがな(数と単位は そのまま)。名前は Tag で 指す所まで 線を ひく。
 */

const PALE_BLUE = "#dfe5ff";
const PALE_RED = "#ffe0dc";
const PALE_YELLOW = "#fff3c4";
const PALE_GREEN = "#d9f2e1";
const WATER = "#9cc9e6";
const PAPER = "#fffdf5";

type Pt = [number, number];

/** 文字(白ぶちつき) */
function Txt({ x, y, anchor = "middle", color = INK, size = 19, children }: { x: number; y: number; anchor?: "start" | "middle" | "end"; color?: string; size?: number; children: ReactNode }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={900} fill={color} stroke="#fff" strokeWidth={4} paintOrder="stroke">
      {children}
    </text>
  );
}

/* ================= 九九 ================= */

/** n のだん: 1つぶんが n この ●を 1れつずつ ふやして ならべる */
function KukuDan({ n, caption }: { n: number; caption?: string }) {
  const rows = Array.from({ length: 9 }, (_, i) => i + 1);
  return (
    <Pict w={340} h={300} label={`${n}の だんを ●で つくった 絵。1つぶんが ${n}こ。1つぶん ふえるごとに ${n} ずつ ふえる。`} caption={caption}>
      <Txt x={14} y={24} anchor="start" size={22}>{`${n}の だん`}</Txt>
      {rows.map((k) => {
        const y = 46 + (k - 1) * 28;
        return (
          <g key={k}>
            <rect x={8} y={y - 11} width={n * 16 + 10} height={22} rx={11} fill={PALE_BLUE} />
            {Array.from({ length: n }, (_, j) => (
              <circle key={j} cx={21 + j * 16} cy={y} r={6.2} fill={BLUE} stroke={INK} strokeWidth={1.4} />
            ))}
            <Txt x={172} y={y + 7} anchor="start" size={20}>{`${n} × ${k} = ${n * k}`}</Txt>
            {k > 1 && <Txt x={330} y={y + 7} anchor="end" size={19} color={RED}>{`+${n}`}</Txt>}
          </g>
        );
      })}
    </Pict>
  );
}

/** 九九の ひょう。hi と おなじ こたえの ところに いろを つける */
function KukuHyou({ hi, caption }: { hi?: number; caption?: string }) {
  const cw = 31;
  const ch = 29;
  const x0 = 10;
  const y0 = 8;
  const nums = Array.from({ length: 9 }, (_, i) => i + 1);
  return (
    <Pict w={332} h={310} label="九九の ひょう。たてと よこの 数を かけた こたえが ならぶ。" caption={caption}>
      <rect x={x0} y={y0} width={cw} height={ch} fill={PALE_BLUE} stroke={INK} strokeWidth={1.5} />
      <text x={x0 + cw / 2} y={y0 + 21} textAnchor="middle" fontSize={19} fontWeight={900} fill={INK}>×</text>
      {nums.map((k) => (
        <g key={k}>
          <rect x={x0 + k * cw} y={y0} width={cw} height={ch} fill={PALE_BLUE} stroke={INK} strokeWidth={1.5} />
          <text x={x0 + k * cw + cw / 2} y={y0 + 21} textAnchor="middle" fontSize={19} fontWeight={900} fill={INK}>{k}</text>
          <rect x={x0} y={y0 + k * ch} width={cw} height={ch} fill={PALE_BLUE} stroke={INK} strokeWidth={1.5} />
          <text x={x0 + cw / 2} y={y0 + k * ch + 21} textAnchor="middle" fontSize={19} fontWeight={900} fill={INK}>{k}</text>
          {nums.map((m) => (
            <g key={m}>
              <rect x={x0 + m * cw} y={y0 + k * ch} width={cw} height={ch} fill={hi === k * m ? YELLOW : "#fff"} stroke={SOFT} strokeWidth={1} />
              <text x={x0 + m * cw + cw / 2} y={y0 + k * ch + 21} textAnchor="middle" fontSize={18} fontWeight={hi === k * m ? 900 : 700} fill={hi === k * m ? RED : INK}>{k * m}</text>
            </g>
          ))}
        </g>
      ))}
    </Pict>
  );
}

type Cap = { caption?: string };
function Kuku1({ caption }: Cap) { return <KukuDan n={1} caption={caption} />; }
function Kuku2({ caption }: Cap) { return <KukuDan n={2} caption={caption} />; }
function Kuku3({ caption }: Cap) { return <KukuDan n={3} caption={caption} />; }
function Kuku4({ caption }: Cap) { return <KukuDan n={4} caption={caption} />; }
function Kuku5({ caption }: Cap) { return <KukuDan n={5} caption={caption} />; }
function Kuku6({ caption }: Cap) { return <KukuDan n={6} caption={caption} />; }
function Kuku7({ caption }: Cap) { return <KukuDan n={7} caption={caption} />; }
function Kuku8({ caption }: Cap) { return <KukuDan n={8} caption={caption} />; }
function Kuku9({ caption }: Cap) { return <KukuDan n={9} caption={caption} />; }
function KukuHyouPlain({ caption }: { caption?: string }) { return <KukuHyou caption={caption} />; }
function KukuHyou12({ caption }: { caption?: string }) { return <KukuHyou hi={12} caption={caption} />; }

/* ================= かさ ================= */

/** 1L ます: 1dL が 10こ つみかさなる */
function KasaMasu1L({ caption }: { caption?: string }) {
  const x = 40;
  const y = 14;
  const w = 100;
  const c = 19;
  return (
    <Pict w={340} h={236} label="1Lの ますの 絵。1dLの 10ぱいぶんで、いっぱいで 1L。" caption={caption}>
      {Array.from({ length: 10 }, (_, i) => (
        <g key={i}>
          <rect x={x} y={y + (9 - i) * c} width={w} height={c} fill={i % 2 ? "#b9dcf2" : WATER} stroke={INK} strokeWidth={1.2} />
          <text x={x + w / 2} y={y + (9 - i) * c + 15} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>{i + 1}</text>
        </g>
      ))}
      <path d={`M${x} ${y - 6}V${y + 10 * c}H${x + w}V${y - 6}`} fill="none" stroke={INK} strokeWidth={3.5} />
      <Tag size={19} x={170} y={y + 9 * c + 10} to={[x + w - 4, y + 9 * c + c / 2]} anchor="start">1dL(1ぱい め)</Tag>
      <Tag size={19} x={170} y={y + 14} to={[x + w - 4, y + 4]} anchor="start">10ぱい め</Tag>
      <Txt x={170} y={118} anchor="start" size={20} color={RED}>10ぱいで 1L</Txt>
      <Txt x={170} y={142} anchor="start" size={20}>1L = 10dL</Txt>
    </Pict>
  );
}

/** 1dL = 100mL: 100この こまかい ますに わける */
function KasaDlMl({ caption }: { caption?: string }) {
  const s = 14;
  const x0 = 24;
  const y0 = 18;
  return (
    <Pict w={340} h={190} label="1dLを 100こに わけた 1つぶんが 1mL。たて10こ よこ10こ。" caption={caption}>
      {Array.from({ length: 100 }, (_, i) => {
        const col = i % 10;
        const row = Math.floor(i / 10);
        return <rect key={i} x={x0 + col * s} y={y0 + row * s} width={s} height={s} fill={i === 0 ? RED : WATER} stroke="#fff" strokeWidth={1} />;
      })}
      <rect x={x0} y={y0} width={s * 10} height={s * 10} fill="none" stroke={INK} strokeWidth={3} />
      <Tag size={19} x={188} y={40} to={[x0 + s / 2, y0 + s / 2]} anchor="start" hi>1mL</Tag>
      <Txt x={188} y={92} anchor="start" size={20}>ぜんぶで 1dL</Txt>
      <Txt x={188} y={118} anchor="start" size={20} color={RED}>100こで 1dL</Txt>
      <Txt x={188} y={144} anchor="start" size={20}>1dL = 100mL</Txt>
    </Pict>
  );
}

/** 1dL ます(はかる いれもの) */
function Kasa1dL({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={190} label="1dLの ます。水を はかる ための いれもの。1dLの せんまで 水が 入って いる。" caption={caption}>
      <path d="M120 30V150H210V30" fill="none" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <rect x={122} y={52} width={86} height={96} fill={WATER} />
      <path d="M210 40h26a10 10 0 0 1 0 22h-26" fill="none" stroke={INK} strokeWidth={4} />
      <line x1={110} y1={52} x2={140} y2={52} stroke={RED} strokeWidth={4} />
      <Tag size={19} x={20} y={40} to={[112, 52]} anchor="start" hi>1dL の せん</Tag>
      <Tag size={19} x={20} y={150} anchor="start">ます</Tag>
      <Txt x={20} y={174} anchor="start" size={18}>(みずを はかる いれもの)</Txt>
    </Pict>
  );
}

/** くらべられない: ちがう 大きさの コップ */
function KasaKoppu({ caption }: { caption?: string }) {
  const small = (x: number, y: number) => (
    <path key={`s${x}`} d={`M${x} ${y}h26l-4 30h-18z`} fill={WATER} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
  );
  const big = (x: number, y: number) => (
    <path key={`b${x}`} d={`M${x} ${y}h46l-6 50h-34z`} fill={WATER} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
  );
  return (
    <Pict w={340} h={216} label="やかんの 水は 小さい コップで 5はい。すいとうの 水は 大きい コップで 3ばい。コップの おおきさが ちがう。" caption={caption}>
      <Txt x={14} y={22} anchor="start" size={20}>やかん</Txt>
      {[0, 1, 2, 3, 4].map((i) => small(20 + i * 40, 34))}
      <Txt x={14} y={92} anchor="start" size={19}>ちいさい コップで 5はい</Txt>
      <Txt x={14} y={128} anchor="start" size={20}>すいとう</Txt>
      {[0, 1, 2].map((i) => big(20 + i * 62, 140))}
      <Txt x={14} y={206} anchor="start" size={19}>おおきい コップで 3ばい</Txt>
    </Pict>
  );
}

/** 1L + 3dL = 1L3dL: 1Lの ます 1こと 1dLの ます 3こ */
function KasaTasu({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={204} label="1Lの ます 1こと、1dLの ます 3こを あわせると 1L3dL。" caption={caption}>
      <rect x={16} y={24} width={80} height={112} fill={WATER} stroke={INK} strokeWidth={3.5} />
      <Txt x={56} y={90} size={26}>1L</Txt>
      <Txt x={56} y={162} size={18}>1Lの ます</Txt>
      <text x={120} y={92} textAnchor="middle" fontSize={34} fontWeight={900} fill={INK}>+</text>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <path d={`M${138 + i * 66} 50h52l-5 62h-42z`} fill={WATER} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <Txt x={164 + i * 66} y={88} size={18}>1dL</Txt>
        </g>
      ))}
      <Txt x={236} y={138} size={18}>1dLの ます 3こ(3dL)</Txt>
      <Txt x={170} y={192} size={21} color={RED}>1Lと 3dLで 1L3dL</Txt>
    </Pict>
  );
}

/** 1L - 3dL: 1Lを 10dLに わけて 3dLを とる */
function KasaHiku({ caption }: { caption?: string }) {
  const x0 = 16;
  const c = 30;
  return (
    <Pict w={340} h={150} label="1Lの ますを 1dLずつ 10こに わけると 10dL。そこから 3dLを とると、のこりは 7dL。" caption={caption}>
      <Txt x={170} y={24} size={20}>1L = 10dL(1dLの ます 10こぶん)</Txt>
      {Array.from({ length: 10 }, (_, i) => (
        <g key={i}>
          <rect x={x0 + i * c} y={38} width={c} height={44} fill={i < 3 ? "#ececec" : WATER} stroke={INK} strokeWidth={2.5} />
          {i < 3 && <path d={`M${x0 + i * c + 6} 46l${c - 12} 28M${x0 + i * c + c - 6} 46l${12 - c} 28`} stroke={RED} strokeWidth={3} strokeLinecap="round" />}
        </g>
      ))}
      <Txt x={x0 + c * 1.5} y={108} size={19}>3dL とる</Txt>
      <Txt x={x0 + c * 6.5} y={108} size={20} color={RED}>のこり 7dL</Txt>
      <Txt x={170} y={138} size={19}>10dL - 3dL = 7dL</Txt>
    </Pict>
  );
}

/** 身の回りの かさ: 牛にゅうパック・コップ・ペットボトル */
function KasaMono({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={226} label="牛にゅうパックは 1L、コップ 1ぱいは 2dLぐらい、ペットボトルは 500mL。" caption={caption}>
      <path d="M32 44l14-14h40l14 14v108h-68z" fill="#fff" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <rect x={32} y={84} width={68} height={34} fill={BLUE} opacity={0.18} />
      <Txt x={66} y={176} size={21} color={RED}>1L</Txt>
      <Txt x={66} y={202} size={18}>ぎゅうにゅう</Txt>
      <path d="M140 92h56l-8 56h-40z" fill={WATER} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <Txt x={168} y={176} size={21} color={RED}>2dL ぐらい</Txt>
      <Txt x={168} y={202} size={18}>コップ</Txt>
      <rect x={252} y={48} width={44} height={104} rx={10} fill={WATER} stroke={INK} strokeWidth={3} />
      <rect x={264} y={30} width={20} height={18} rx={3} fill="#fff" stroke={INK} strokeWidth={3} />
      <Txt x={274} y={176} size={21} color={RED}>500mL</Txt>
      <Txt x={274} y={202} size={18}>ペットボトル</Txt>
    </Pict>
  );
}

/* ================= はこの 形 ================= */

const FX = 18;
const FY = 70;
const FW = 112;
const FH = 84;
const DX = 62;
const DY = 46;
const P1: Pt = [FX, FY];
const P2: Pt = [FX + FW, FY];
const P3: Pt = [FX + FW, FY + FH];
const P4: Pt = [FX, FY + FH];
const Q1: Pt = [FX + DX, FY - DY];
const Q2: Pt = [FX + FW + DX, FY - DY];
const Q3: Pt = [FX + FW + DX, FY + FH - DY];
const Q4: Pt = [FX + DX, FY + FH - DY];
const poly = (...p: Pt[]) => p.map((q) => q.join(",")).join(" ");

function HakoLine({ a, b, color = INK, w = 3, dash }: { a: Pt; b: Pt; color?: string; w?: number; dash?: boolean }) {
  return <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={color} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash ? "6 6" : undefined} />;
}

/** はこ: 見える 3つの 面に いろを ぬる */
function HakoMen({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={196} label="はこの 見取図。見える 面は 3つ。前の 面は 青、上の 面は きいろ、よこの 面は みどり。うしろに 見えない 面も ある。" caption={caption}>
      <polygon points={poly(P1, P2, P3, P4)} fill={PALE_BLUE} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <polygon points={poly(P1, P2, Q2, Q1)} fill={PALE_YELLOW} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <polygon points={poly(P2, P3, Q3, Q2)} fill={PALE_GREEN} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <HakoLine a={P4} b={Q4} dash color={SOFT} w={2.5} />
      <HakoLine a={Q4} b={Q3} dash color={SOFT} w={2.5} />
      <HakoLine a={Q4} b={Q1} dash color={SOFT} w={2.5} />
      <Tag size={19} x={214} y={30} to={[110, 40]} anchor="start" hi>めん</Tag>
      <Txt x={214} y={124} anchor="start" size={18}>てんてんは</Txt>
      <Txt x={214} y={148} anchor="start" size={18}>うしろの せん</Txt>
      <Txt x={214} y={172} anchor="start" size={18}>(みえない)</Txt>
    </Pict>
  );
}

/** はこを ひらいた 形。colored で むかいあう 面を おなじ いろに する */
function HakoNet({ colored, caption }: { colored?: boolean; caption?: string }) {
  const f = 78; // まえ・うしろの よこ
  const h = 54; // たかさ
  const d = 44; // ふかさ(よこの 面の はば)
  const x0 = 24;
  const y0 = 24;
  const cA = colored ? PALE_BLUE : PAPER;
  const cB = colored ? PALE_GREEN : PAPER;
  const cC = colored ? PALE_YELLOW : PAPER;
  const faces: { x: number; y: number; w: number; h: number; c: string; n: number }[] = [
    { x: x0, y: y0 + d, w: d, h, c: cB, n: 2 },
    { x: x0 + d, y: y0 + d, w: f, h, c: cA, n: 1 },
    { x: x0 + d + f, y: y0 + d, w: d, h, c: cB, n: 3 },
    { x: x0 + d + f + d, y: y0 + d, w: f, h, c: cA, n: 4 },
    { x: x0 + d, y: y0, w: f, h: d, c: cC, n: 5 },
    { x: x0 + d, y: y0 + d + h, w: f, h: d, c: cC, n: 6 },
  ];
  return (
    <Pict w={340} h={206} label="はこを ひらいた 形。長方形が 6まい つながって いる。むかいあう 面は おなじ 形。" caption={caption}>
      {faces.map((q) => (
        <g key={q.n}>
          <rect x={q.x} y={q.y} width={q.w} height={q.h} fill={q.c} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <text x={q.x + q.w / 2} y={q.y + q.h / 2 + 7} textAnchor="middle" fontSize={23} fontWeight={900} fill={INK}>{q.n}</text>
        </g>
      ))}
      {colored && (
        <>
          <Txt x={170} y={y0 + d + h + d + 26} size={18}>おなじ いろは むかいあう めん</Txt>
        </>
      )}
    </Pict>
  );
}

/** はこと ひらいた 形の ばんごうを そろえる: 1=まえ 2=ひだり 3=みぎ 4=うしろ 5=うえ 6=した */
function HakoBango({ caption }: { caption?: string }) {
  const c = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const front: Pt = [104, 134];
  const top = c(P1, Q2);
  const side = c(P2, Q3);
  const num = (p: Pt, n: number) => <text x={p[0]} y={p[1] + 8} textAnchor="middle" fontSize={24} fontWeight={900} fill={INK}>{n}</text>;
  return (
    <Pict w={340} h={206} label="はこの 見取図に ばんごうを つけた 絵。まえの 面が 1、うえの 面が 5、みぎの 面が 3。うしろ・ひだり・したの 面は 見えない。" caption={caption}>
      <polygon points={poly(P1, P2, P3, P4)} fill={PALE_BLUE} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <polygon points={poly(P1, P2, Q2, Q1)} fill={PALE_YELLOW} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <polygon points={poly(P2, P3, Q3, Q2)} fill={PALE_GREEN} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <HakoLine a={P4} b={Q4} dash color={SOFT} w={2.5} />
      <HakoLine a={Q4} b={Q3} dash color={SOFT} w={2.5} />
      <HakoLine a={Q4} b={Q1} dash color={SOFT} w={2.5} />
      {num(front, 1)}
      {num(top, 5)}
      {num(side, 3)}
      <Txt x={214} y={100} anchor="start" size={19}>まえが 1</Txt>
      <Txt x={214} y={124} anchor="start" size={19}>うえが 5</Txt>
      <Txt x={214} y={148} anchor="start" size={19}>みぎが 3</Txt>
      <Txt x={214} y={176} anchor="start" size={17}>みえない 面は</Txt>
      <Txt x={214} y={198} anchor="start" size={17}>2・4・6</Txt>
    </Pict>
  );
}

/** へん: 12本を 3くみ(たて・よこ・おくゆき)の いろで 見せる */
function HakoHen({ caption }: { caption?: string }) {
  const T = RED; // たて
  const Y = BLUE; // よこ
  const O = GREEN; // おくゆき
  return (
    <Pict w={340} h={200} label="はこの へん。たて 4本・よこ 4本・おくゆき 4本で、ぜんぶで 12本。" caption={caption}>
      {/* うしろの へん(てんてん) */}
      <HakoLine a={P4} b={Q4} dash color={O} w={3} />
      <HakoLine a={Q4} b={Q3} dash color={Y} w={3} />
      <HakoLine a={Q4} b={Q1} dash color={T} w={3} />
      {/* たて */}
      <HakoLine a={P1} b={P4} color={T} w={5} />
      <HakoLine a={P2} b={P3} color={T} w={5} />
      <HakoLine a={Q2} b={Q3} color={T} w={5} />
      {/* よこ */}
      <HakoLine a={P1} b={P2} color={Y} w={5} />
      <HakoLine a={P4} b={P3} color={Y} w={5} />
      <HakoLine a={Q1} b={Q2} color={Y} w={5} />
      {/* おくゆき */}
      <HakoLine a={P1} b={Q1} color={O} w={5} />
      <HakoLine a={P2} b={Q2} color={O} w={5} />
      <HakoLine a={P3} b={Q3} color={O} w={5} />
      <Tag size={19} x={214} y={30} to={[(P2[0] + Q2[0]) / 2, (P2[1] + Q2[1]) / 2]} anchor="start" hi>へん</Tag>
      <Txt x={214} y={100} anchor="start" size={19} color={T}>たて</Txt>
      <Txt x={214} y={126} anchor="start" size={19} color={Y}>よこ</Txt>
      <Txt x={214} y={152} anchor="start" size={19} color={O}>おくゆき</Txt>
      <Txt x={214} y={174} anchor="start" size={17} color={O}>おくへ のびる</Txt>
    </Pict>
  );
}

/** ちょうてん: まえの 4つと うしろの 4つ */
function HakoTen({ caption }: { caption?: string }) {
  const front = [P1, P2, P3, P4];
  const back = [Q1, Q2, Q3];
  return (
    <Pict w={340} h={200} label="はこの ちょうてん。まえの 4つと うしろの 4つで ぜんぶで 8つ。うしろの 1つは 見えない。" caption={caption}>
      <polygon points={poly(P1, P2, P3, P4)} fill="none" stroke={SOFT} strokeWidth={2} />
      <polygon points={poly(P1, P2, Q2, Q1)} fill="none" stroke={SOFT} strokeWidth={2} />
      <polygon points={poly(P2, P3, Q3, Q2)} fill="none" stroke={SOFT} strokeWidth={2} />
      <HakoLine a={P4} b={Q4} dash color={SOFT} w={2} />
      <HakoLine a={Q4} b={Q3} dash color={SOFT} w={2} />
      <HakoLine a={Q4} b={Q1} dash color={SOFT} w={2} />
      {front.map((p, i) => <circle key={`f${i}`} cx={p[0]} cy={p[1]} r={8} fill={RED} stroke={INK} strokeWidth={2} />)}
      {back.map((p, i) => <circle key={`b${i}`} cx={p[0]} cy={p[1]} r={8} fill={BLUE} stroke={INK} strokeWidth={2} />)}
      <circle cx={Q4[0]} cy={Q4[1]} r={8} fill="#fff" stroke={BLUE} strokeWidth={2.5} strokeDasharray="4 3" />
      <Tag size={19} x={214} y={30} to={[Q2[0] + 4, Q2[1]]} anchor="start" hi>ちょうてん</Tag>
      <Txt x={214} y={104} anchor="start" size={18} color={RED}>まえの 4つ</Txt>
      <Txt x={214} y={130} anchor="start" size={18} color={BLUE}>うしろの 4つ</Txt>
      <Txt x={214} y={162} anchor="start" size={17}>てんてんは</Txt>
      <Txt x={214} y={184} anchor="start" size={17}>みえない 1つ</Txt>
    </Pict>
  );
}

/** ひごと ねんどの たまで つくった はこ */
function HakoHigo({ caption }: { caption?: string }) {
  const BR = "#a9743a";
  const e: [Pt, Pt][] = [[P1, P2], [P2, P3], [P3, P4], [P4, P1], [Q1, Q2], [Q2, Q3], [P1, Q1], [P2, Q2], [P3, Q3]];
  const hid: [Pt, Pt][] = [[P4, Q4], [Q4, Q3], [Q4, Q1]];
  const pts = [P1, P2, P3, P4, Q1, Q2, Q3, Q4];
  return (
    <Pict w={340} h={196} label="ひごと ねんどの たまで つくった はこ。ひごが へん、ねんどの たまが ちょうてん。" caption={caption}>
      {hid.map((l, i) => <HakoLine key={`h${i}`} a={l[0]} b={l[1]} color={BR} w={4} dash />)}
      {e.map((l, i) => <HakoLine key={i} a={l[0]} b={l[1]} color={BR} w={5} />)}
      {pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={9} fill="#d9a066" stroke={INK} strokeWidth={2} />)}
      <Tag size={19} x={214} y={34} to={[Q2[0] + 5, Q2[1] - 3]} anchor="start" hi>ねんどの たま</Tag>
      <Txt x={214} y={58} anchor="start" size={18}>(ちょうてん)</Txt>
      <Tag size={19} x={214} y={130} to={[(P2[0] + P3[0]) / 2 + 2, (P2[1] + P3[1]) / 2]} anchor="start" hi>ひご</Tag>
      <Txt x={214} y={154} anchor="start" size={18}>(へん)</Txt>
    </Pict>
  );
}

function HakoHiraku({ caption }: Cap) { return <HakoNet caption={caption} />; }
function HakoMukai({ caption }: Cap) { return <HakoNet colored caption={caption} />; }

/* ================= 三角形と 四角形 ================= */

/** 直線: 2つの 点を ものさしで むすぶ */
function SkChokusen({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={234} label="2つの 点を むすぶ せん。ものさしで ひいた まっすぐな せんが 直線。手で かいた まがった せんは 直線では ない。" caption={caption}>
      <Txt x={14} y={24} anchor="start" size={19}>ものさしで ひく</Txt>
      <rect x={30} y={52} width={280} height={22} rx={3} fill={PALE_YELLOW} stroke={INK} strokeWidth={2} />
      {Array.from({ length: 15 }, (_, i) => <line key={i} x1={40 + i * 18} x2={40 + i * 18} y1={52} y2={i % 2 ? 60 : 66} stroke={INK} strokeWidth={1.2} />)}
      <line x1={46} y1={78} x2={294} y2={78} stroke={BLUE} strokeWidth={4} strokeLinecap="round" />
      <circle cx={46} cy={78} r={6} fill={RED} stroke={INK} strokeWidth={2} />
      <circle cx={294} cy={78} r={6} fill={RED} stroke={INK} strokeWidth={2} />
      <Tag size={19} x={170} y={104} anchor="middle" hi>ちょくせん</Tag>
      <Txt x={14} y={132} anchor="start" size={19}>てで かく</Txt>
      <path d="M46 176Q100 138 150 176T294 176" fill="none" stroke={BLUE} strokeWidth={4} strokeLinecap="round" />
      <circle cx={46} cy={176} r={6} fill={RED} stroke={INK} strokeWidth={2} />
      <circle cx={294} cy={176} r={6} fill={RED} stroke={INK} strokeWidth={2} />
      <Txt x={170} y={226} size={18}>まがって いるので ちょくせん では ない</Txt>
    </Pict>
  );
}

/** かこまれた 形: 3本・4本・すきま */
function SkKakomu({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={200} label="3本の 直線で かこむと 三角形。4本の 直線で かこむと 四角形。すきまが あいて いると かこまれて いないので 三角形では ない。" caption={caption}>
      <polygon points="54,40 100,130 8,130" fill={PALE_BLUE} stroke={INK} strokeWidth={4} strokeLinejoin="round" transform="translate(6 0)" />
      <polygon points="132,50 208,50 208,130 132,130" fill={PALE_GREEN} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M236 130H304L270 48L252 92" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      <Txt x={60} y={160} size={19}>せん 3つ</Txt>
      <Txt x={60} y={184} size={19}>かこむ</Txt>
      <Txt x={170} y={160} size={19}>せん 4つ</Txt>
      <Txt x={170} y={184} size={19}>かこむ</Txt>
      <Txt x={272} y={160} size={19} color={RED}>すきま あり</Txt>
      <Txt x={272} y={184} size={19} color={RED}>かこめない</Txt>
    </Pict>
  );
}

/** へんと ちょうてん */
function SkHenTen({ caption }: { caption?: string }) {
  const pts: Pt[] = [[28, 70], [140, 48], [158, 150], [20, 150]];
  return (
    <Pict w={340} h={196} label="四角形の へんと ちょうてん。まわりの 直線が へん。かどの てんが ちょうてん。" caption={caption}>
      <polygon points={poly(...pts)} fill={PALE_BLUE} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <line x1={pts[1][0]} y1={pts[1][1]} x2={pts[2][0]} y2={pts[2][1]} stroke={RED} strokeWidth={7} strokeLinecap="round" />
      {pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={7} fill={YELLOW} stroke={INK} strokeWidth={2} />)}
      <Tag size={19} x={196} y={100} to={[150, 100]} anchor="start" hi>へん</Tag>
      <Tag size={19} x={196} y={44} to={[pts[1][0] + 7, pts[1][1] - 2]} anchor="start">ちょうてん</Tag>
      <Txt x={196} y={152} anchor="start" size={18}>へんは 4つ</Txt>
      <Txt x={196} y={176} anchor="start" size={18}>ちょうてんも 4つ</Txt>
    </Pict>
  );
}

/** 正方形: 4つの へんが おなじ ながさ、4つの かどが ちょっかく */
function SkSeihou({ caption }: { caption?: string }) {
  const x = 110;
  const y = 28;
  const z = 120;
  const m = 14;
  return (
    <Pict w={340} h={200} label="正方形。4つの へんの 長さが ぜんぶ おなじ(おなじ しるしが 4つ)。4つの かどが ぜんぶ 直角(赤い しるしが 4つ)。" caption={caption}>
      <rect x={x} y={y} width={z} height={z} fill={PALE_BLUE} stroke={INK} strokeWidth={3} />
      <line x1={x + z / 2 - 6} y1={y - 8} x2={x + z / 2 + 6} y2={y + 8} stroke={GREEN} strokeWidth={4} />
      <line x1={x + z / 2 - 6} y1={y + z - 8} x2={x + z / 2 + 6} y2={y + z + 8} stroke={GREEN} strokeWidth={4} />
      <line x1={x - 8} y1={y + z / 2 - 6} x2={x + 8} y2={y + z / 2 + 6} stroke={GREEN} strokeWidth={4} />
      <line x1={x + z - 8} y1={y + z / 2 - 6} x2={x + z + 8} y2={y + z / 2 + 6} stroke={GREEN} strokeWidth={4} />
      <path d={`M${x + m} ${y}v${m}h${-m}`} fill="none" stroke={RED} strokeWidth={3} />
      <path d={`M${x + z - m} ${y}v${m}h${m}`} fill="none" stroke={RED} strokeWidth={3} />
      <path d={`M${x} ${y + z - m}h${m}v${m}`} fill="none" stroke={RED} strokeWidth={3} />
      <path d={`M${x + z} ${y + z - m}h${-m}v${m}`} fill="none" stroke={RED} strokeWidth={3} />
      <Txt x={64} y={90} size={18} color={GREEN} anchor="middle">おなじ</Txt>
      <Txt x={278} y={90} size={18} color={GREEN} anchor="middle">おなじ</Txt>
      <Txt x={170} y={182} size={19}>4つの かどが ちょっかく</Txt>
    </Pict>
  );
}

/** 紙を 2回 おって 直角を つくる */
function SkOrikata({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={190} label="紙を 2回 おって 直角を つくる。1回目は はんぶんに おる。2回目は おった せんを ぴったり かさねて おる。かどが 直角に なる。" caption={caption}>
      <rect x={12} y={26} width={84} height={84} fill={PAPER} stroke={INK} strokeWidth={3} />
      <line x1={12} y1={68} x2={96} y2={68} stroke={RED} strokeWidth={2.5} strokeDasharray="6 5" />
      <Txt x={54} y={138} size={19}>1かいめ</Txt>
      <Txt x={54} y={162} size={18}>はんぶんに</Txt>
      <Arrow from={[102, 68]} to={[124, 68]} />
      <rect x={128} y={47} width={84} height={42} fill={PAPER} stroke={INK} strokeWidth={3} />
      <line x1={170} y1={47} x2={170} y2={89} stroke={RED} strokeWidth={2.5} strokeDasharray="6 5" />
      <Txt x={170} y={138} size={19}>2かいめ</Txt>
      <Txt x={170} y={162} size={18}>もう 1かい</Txt>
      <Arrow from={[218, 68]} to={[240, 68]} />
      <rect x={248} y={47} width={42} height={42} fill={PAPER} stroke={INK} strokeWidth={3} />
      <path d="M248 71h14v-14" fill="none" stroke={RED} strokeWidth={3} />
      <Tag size={19} x={269} y={28} to={[255, 82]} anchor="middle" hi>ちょっかく</Tag>
      <Txt x={269} y={138} size={19}>できた かど</Txt>
    </Pict>
  );
}

/** 直角の しるし(長方形・直角三角形) */
function SkChokaku({ kind, caption }: { kind: "chouhoukei" | "chokaku-sankaku"; caption?: string }) {
  if (kind === "chouhoukei") {
    return (
      <Pict w={340} h={176} label="長方形。4つの かどが ぜんぶ 直角。赤い しるしが 4つ ある。" caption={caption}>
        <rect x={60} y={30} width={200} height={100} fill={PALE_BLUE} stroke={INK} strokeWidth={3} />
        <path d="M76 30v16h-16" fill="none" stroke={RED} strokeWidth={3} />
        <path d="M244 30v16h16" fill="none" stroke={RED} strokeWidth={3} />
        <path d="M60 114h16v16" fill="none" stroke={RED} strokeWidth={3} />
        <path d="M244 130v-16h16" fill="none" stroke={RED} strokeWidth={3} />
        <Tag size={19} x={330} y={22} to={[254, 38]} anchor="end" hi>ちょっかく</Tag>
        <Txt x={160} y={158} size={19}>かどが 4つとも ちょっかく</Txt>
      </Pict>
    );
  }
  return (
    <Pict w={340} h={176} label="直角三角形。三角形の 3つの かどの うち、1つが 直角。" caption={caption}>
      <polygon points="70,130 250,130 70,24" fill={PALE_GREEN} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <path d="M70 108h22v22" fill="none" stroke={RED} strokeWidth={3} />
      <Tag size={19} x={330} y={64} to={[84, 122]} anchor="end" hi>ちょっかく</Tag>
      <Txt x={160} y={160} size={19}>1つだけ ちょっかく</Txt>
    </Pict>
  );
}

function SkChokakuChou({ caption }: Cap) { return <SkChokaku kind="chouhoukei" caption={caption} />; }
function SkChokakuSan({ caption }: Cap) { return <SkChokaku kind="chokaku-sankaku" caption={caption} />; }

/* ================= 時こくと 時間 ================= */

function Clk({ cx, cy, r, h, m, sweep, all = false }: { cx: number; cy: number; r: number; h: number; m: number; sweep?: [number, number]; all?: boolean }) {
  const pt = (deg: number, len: number): Pt => [cx + len * Math.sin((deg * Math.PI) / 180), cy - len * Math.cos((deg * Math.PI) / 180)];
  const mDeg = m * 6;
  const hDeg = (h % 12) * 30 + m * 0.5;
  const hand = (deg: number, len: number, w: number, color: string) => {
    const [x, y] = pt(deg, len);
    return <line x1={cx} y1={cy} x2={x} y2={y} stroke={color} strokeWidth={w} strokeLinecap="round" />;
  };
  let sec: ReactNode = null;
  if (sweep) {
    const [a, b] = sweep;
    const aDeg = a * 6;
    const bDeg = b * 6;
    const span = (((bDeg - aDeg) % 360) + 360) % 360 || 360;
    const [x1, y1] = pt(aDeg, r - 3);
    const [x2, y2] = pt(aDeg + span, r - 3);
    sec = span >= 360 ? <circle cx={cx} cy={cy} r={r - 3} fill={PALE_RED} /> : <path d={`M${cx} ${cy}L${x1} ${y1}A${r - 3} ${r - 3} 0 ${span > 180 ? 1 : 0} 1 ${x2} ${y2}Z`} fill={PALE_RED} />;
  }
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#fff" stroke={INK} strokeWidth={3} />
      {sec}
      {Array.from({ length: 12 }, (_, i) => {
        const [x1, y1] = pt(i * 30, r - 6);
        const [x2, y2] = pt(i * 30, r - 1);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK} strokeWidth={2} />;
      })}
      {Array.from({ length: 12 }, (_, i) => {
        const n = i === 0 ? 12 : i;
        if (!all && n % 3 !== 0) return null;
        const [x, y] = pt(n * 30, r - (all ? 17 : 15));
        return <text key={i} x={x} y={y + 5} textAnchor="middle" fontSize={all ? 17 : 18} fontWeight={900} fill={INK}>{n}</text>;
      })}
      {hand(hDeg, r * 0.48, 5, INK)}
      {hand(mDeg, r * 0.76, 3.5, BLUE)}
      <circle cx={cx} cy={cy} r={4} fill={INK} />
    </g>
  );
}

/** 時こくと 時間: 2つの とけいと そのあいだ */
function JikokuNiTokei({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={236} label="8時の とけいと 8時20分の とけい。とけいが さす ところが 時こく。8時から 8時20分までの あいだが 時間で 20分。" caption={caption}>
      <Clk cx={64} cy={78} r={50} h={8} m={0} />
      <Clk cx={276} cy={78} r={50} h={8} m={20} sweep={[0, 20]} />
      <Arrow from={[124, 78]} to={[212, 78]} color={RED} width={4} />
      <Txt x={168} y={64} size={20} color={RED}>じかん</Txt>
      <Txt x={168} y={104} size={20} color={RED}>20ぷん</Txt>
      <Txt x={64} y={160} size={22}>8じ</Txt>
      <Txt x={276} y={160} size={22}>8じ20ぷん</Txt>
      <Txt x={64} y={184} size={19} color={BLUE}>じこく</Txt>
      <Txt x={276} y={184} size={19} color={BLUE}>じこく</Txt>
      <Txt x={170} y={218} size={18}>ピンクは ながい はりが うごいた ところ</Txt>
    </Pict>
  );
}

/** ながい はりが 1まわり = 60ぷん = 1じかん */
function Jikoku1Mawari({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={246} label="とけいの ながい はりが 12から ぐるっと 1まわりすると 60分。これが 1時間。" caption={caption}>
      <Clk cx={170} cy={128} r={78} h={3} m={0} sweep={[0, 60]} all />
      <circle cx={170} cy={128} r={90} fill="none" stroke={RED} strokeWidth={4} strokeDasharray="10 7" />
      <Arrow from={[150, 34]} to={[196, 34]} color={RED} width={3} />
      <Txt x={170} y={22} size={19} color={RED}>0ぷん 60ぷん</Txt>
      <Txt x={274} y={134} size={19} color={RED} anchor="start">15ふん</Txt>
      <Txt x={170} y={242} size={19} color={RED}>30ぷん</Txt>
      <Txt x={66} y={134} size={19} color={RED} anchor="end">45ふん</Txt>
    </Pict>
  );
}

/** 1にちの 帯: ごぜん12じかん + ごご12じかん */
function JikokuObi({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={246} label="1日の 帯。夜中の 0時から ひるの 12時までが 午前で 12時間。ひるの 12時から 夜中の 12時(0時ともいう)までが 午後で 12時間。ぜんぶで 24時間。" caption={caption}>
      <rect x={20} y={64} width={150} height={64} fill="#cdd9ff" stroke={INK} strokeWidth={3} />
      <rect x={170} y={64} width={150} height={64} fill="#ffe3b0" stroke={INK} strokeWidth={3} />
      <Txt x={95} y={93} size={21}>ごぜん</Txt>
      <Txt x={95} y={118} size={19}>12じかん</Txt>
      <Txt x={245} y={93} size={21}>ごご</Txt>
      <Txt x={245} y={118} size={19}>12じかん</Txt>
      <circle cx={30} cy={34} r={14} fill={YELLOW} stroke={INK} strokeWidth={2} />
      <circle cx={36} cy={30} r={11} fill="#fff" />
      <circle cx={170} cy={34} r={14} fill={YELLOW} stroke={INK} strokeWidth={2.5} />
      <circle cx={310} cy={34} r={14} fill={YELLOW} stroke={INK} strokeWidth={2} />
      <circle cx={316} cy={30} r={11} fill="#fff" />
      <Txt x={20} y={152} anchor="start" size={19}>0じ</Txt>
      <Txt x={170} y={152} size={19}>12じ</Txt>
      <Txt x={320} y={152} anchor="end" size={19}>12じ</Txt>
      <Txt x={20} y={176} anchor="start" size={18}>よなか</Txt>
      <Txt x={170} y={176} size={18}>ひる</Txt>
      <Txt x={320} y={176} anchor="end" size={18}>よなか</Txt>
      <Txt x={320} y={198} anchor="end" size={17}>(0じとも いう)</Txt>
      <Txt x={170} y={236} size={21} color={RED}>12 + 12 = 24 じかん</Txt>
    </Pict>
  );
}

/** みじかい はりは 1にちで 2まわり: よなか → ひる → よなか */
function JikokuHari({ caption }: { caption?: string }) {
  const cs = [52, 180, 308];
  const names = ["よなか", "ひる", "よなか"];
  return (
    <Pict w={360} h={214} label="よなかの 12時から ひるの 12時まで、みじかい はりは 1まわり。ひるの 12時から よなかの 12時まで、もう 1まわり。1日で 2まわり。" caption={caption}>
      {cs.map((x, i) => (
        <g key={i}>
          <Clk cx={x} cy={58} r={40} h={12} m={0} />
          <Txt x={x} y={122} size={19}>{names[i]}</Txt>
        </g>
      ))}
      <path d="M52 134v8H180v-8" fill="none" stroke={RED} strokeWidth={3} />
      <path d="M180 134v8H308v-8" fill="none" stroke={RED} strokeWidth={3} />
      <Txt x={116} y={166} size={19} color={RED}>1まわり</Txt>
      <Txt x={244} y={166} size={19} color={RED}>もう 1まわり</Txt>
      <Txt x={180} y={200} size={19}>1にちで 2まわり</Txt>
    </Pict>
  );
}

/** 〜ぷん あと: 2つの とけい */
function JikokuAto({ h1, m1, h2, m2, add, caption }: { h1: number; m1: number; h2: number; m2: number; add: number; caption?: string }) {
  return (
    <Pict w={340} h={206} label={`${h1}時${m1}分の ${add}分あとは ${h2}時${m2}分。長い はりが ${add}分 すすむ。`} caption={caption}>
      <Clk cx={64} cy={68} r={50} h={h1} m={m1} />
      <Clk cx={276} cy={68} r={50} h={h2} m={m2} sweep={[m1, m2]} />
      <Arrow from={[124, 68]} to={[212, 68]} color={RED} width={4} />
      <Txt x={168} y={58} size={20} color={RED}>{`+${add}ぷん`}</Txt>
      <Txt x={64} y={150} size={21}>{`${h1}じ${m1}ぷん`}</Txt>
      <Txt x={276} y={150} size={21}>{`${h2}じ${m2}ぷん`}</Txt>
      <Txt x={170} y={190} size={18}>ピンクは ながい はりが すすんだ ところ</Txt>
    </Pict>
  );
}
function JikokuAto1({ caption }: { caption?: string }) { return <JikokuAto h1={9} m1={20} h2={9} m2={50} add={30} caption={caption} />; }
function JikokuAto2({ caption }: { caption?: string }) { return <JikokuAto h1={3} m1={50} h2={4} m2={10} add={20} caption={caption} />; }

/* ================= 数 ================= */

function Pouch({ x, y, w = 38, h = 32, label = "10", size = 18 }: { x: number; y: number; w?: number; h?: number; label?: string; size?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} fill={PALE_GREEN} stroke={INK} strokeWidth={2} />
      <text x={x + w / 2} y={y + h / 2 + 5} textAnchor="middle" fontSize={size} fontWeight={900} fill={INK}>{label}</text>
    </g>
  );
}

/** どんぐり: 100こ入りの はこ2つ・10こ入りの ふくろ4つ・ばら3こ */
function KazuDonguri({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={206} label="どんぐりの 絵。100こ入りの はこが 2つ、10こ入りの ふくろが 4つ、ばらの どんぐりが 3こ。" caption={caption}>
      {[0, 1].map((i) => (
        <g key={i}>
          <rect x={16 + i * 92} y={14} width={80} height={50} rx={6} fill="#e9c98f" stroke={INK} strokeWidth={2.5} />
          <text x={56 + i * 92} y={45} textAnchor="middle" fontSize={20} fontWeight={900} fill={INK}>100こ</text>
        </g>
      ))}
      <Txt x={206} y={44} anchor="start" size={20}>はこ</Txt>
      {[0, 1, 2, 3].map((i) => <Pouch key={i} x={16 + i * 52} y={80} w={44} h={44} label="10こ" size={17} />)}
      <Txt x={232} y={108} anchor="start" size={20}>ふくろ</Txt>
      {[0, 1, 2].map((i) => <circle key={i} cx={34 + i * 40} cy={166} r={14} fill="#c98a4b" stroke={INK} strokeWidth={2.5} />)}
      <Txt x={166} y={172} anchor="start" size={20}>ばら(1こずつ)</Txt>
    </Pict>
  );
}

/** 10の ふくろ 10こ = 100の はこ */
function KazuHyaku({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={152} label="10こ入りの ふくろを 10こ あつめて、100こ入りの はこに まとめる。" caption={caption}>
      {Array.from({ length: 10 }, (_, i) => <Pouch key={i} x={10 + (i % 5) * 46} y={22 + Math.floor(i / 5) * 46} w={40} h={36} />)}
      <Arrow from={[246, 62]} to={[270, 62]} />
      <rect x={278} y={26} width={54} height={72} rx={6} fill="#e9c98f" stroke={INK} strokeWidth={2.5} />
      <text x={305} y={68} textAnchor="middle" fontSize={23} fontWeight={900} fill={INK}>100</text>
      <Txt x={120} y={134} size={19}>10の ふくろが 10こ</Txt>
      <Txt x={305} y={122} size={19}>1はこ</Txt>
    </Pict>
  );
}

/** 100の はこを あけると 10の ふくろが 10こずつ。450 = はこ 4つぶん + ふくろ 5こ */
function KazuHyakuAke({ caption }: { caption?: string }) {
  const box = (bx: number, by: number, total: number) => (
    <g key={total}>
      <rect x={bx} y={by} width={156} height={70} rx={6} fill="#e9c98f" stroke={INK} strokeWidth={2.5} />
      {Array.from({ length: 10 }, (_, i) => <Pouch key={i} x={bx + 6 + (i % 5) * 29} y={by + 6 + Math.floor(i / 5) * 31} w={25} h={27} label="10" size={17} />)}
      <Txt x={bx + 78} y={by + 94} size={21} color={RED}>{`10の ふくろ ${total}こ`}</Txt>
    </g>
  );
  return (
    <Pict w={340} h={340} label="100の はこを 1つずつ あけると、10の ふくろが 10こずつ 出て くる。4はこで 10の ふくろが 40こ。ばらの ふくろ 5こを たすと 45こ。" caption={caption}>
      {box(6, 8, 10)}
      {box(178, 8, 20)}
      {box(6, 124, 30)}
      {box(178, 124, 40)}
      {Array.from({ length: 5 }, (_, i) => <Pouch key={i} x={92 + i * 33} y={238} w={29} h={30} label="10" size={16} />)}
      <Txt x={170} y={296} size={21} color={RED}>ふくろ 5こ</Txt>
      <Txt x={170} y={326} size={21} color={RED}>ぜんぶで 10の ふくろ 45こ</Txt>
    </Pict>
  );
}

/** 100えんだま 10こ = 1000えんさつ */
function KazuSen({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={150} label="100えんだまを 10こ あつめると、1000えんさつ 1まいと おなじ。" caption={caption}>
      {Array.from({ length: 10 }, (_, i) => (
        <g key={i}>
          <circle cx={26 + (i % 5) * 38} cy={34 + Math.floor(i / 5) * 40} r={17} fill="#e8d9a8" stroke={INK} strokeWidth={2} />
          <text x={26 + (i % 5) * 38} y={39 + Math.floor(i / 5) * 40} textAnchor="middle" fontSize={16} fontWeight={900} fill={INK}>100</text>
        </g>
      ))}
      <Arrow from={[210, 54]} to={[234, 54]} />
      <rect x={240} y={28} width={90} height={52} rx={4} fill="#d6ecd6" stroke={INK} strokeWidth={2.5} />
      <text x={285} y={60} textAnchor="middle" fontSize={23} fontWeight={900} fill={INK}>1000</text>
      <Txt x={96} y={116} size={19}>100えんだまが 10こ</Txt>
      <Txt x={334} y={104} anchor="end" size={19}>1000えんさつ</Txt>
      <Txt x={170} y={140} size={18} color={RED}>100が 10こで 1000</Txt>
    </Pict>
  );
}

/** お金: 1000えんさつ2まい・100えんだま3こ・10えんだま5こ・1えんだま4こ */
function KazuOkane({ caption }: { caption?: string }) {
  const coin = (cx: number, cy: number, t: string, c: string, key: string) => (
    <g key={key}>
      <circle cx={cx} cy={cy} r={15} fill={c} stroke={INK} strokeWidth={2} />
      <text x={cx} y={cy + 5} textAnchor="middle" fontSize={16} fontWeight={900} fill={INK}>{t}</text>
    </g>
  );
  return (
    <Pict w={340} h={226} label="お金の 絵。1000えんさつが 2まい、100えんだまが 3こ、10えんだまが 5こ、1えんだまが 4こ。" caption={caption}>
      {[0, 1].map((i) => (
        <g key={i}>
          <rect x={14 + i * 96} y={10} width={88} height={46} rx={4} fill="#d6ecd6" stroke={INK} strokeWidth={2.5} />
          <text x={58 + i * 96} y={40} textAnchor="middle" fontSize={21} fontWeight={900} fill={INK}>1000</text>
        </g>
      ))}
      <Txt x={214} y={40} anchor="start" size={19}>1000えんさつ</Txt>
      {[0, 1, 2].map((i) => coin(32 + i * 40, 90, "100", "#e8d9a8", `a${i}`))}
      <Txt x={214} y={96} anchor="start" size={19}>100えんだま</Txt>
      {[0, 1, 2, 3, 4].map((i) => coin(32 + i * 40, 134, "10", "#e3b48a", `b${i}`))}
      <Txt x={240} y={140} anchor="start" size={19}>10えんだま</Txt>
      {[0, 1, 2, 3].map((i) => coin(32 + i * 40, 178, "1", "#e6e6e6", `c${i}`))}
      <Txt x={214} y={184} anchor="start" size={19}>1えんだま</Txt>
    </Pict>
  );
}

/* ================= 長さ ================= */

/** ものさし: 0〜10cm、はじめの 1cm に いろ */
function NagasaMonosashi({ caption }: { caption?: string }) {
  const x0 = 10;
  const u = 32;
  return (
    <Pict w={340} h={150} label="ものさしの 絵。0から 1までが 1cm。10cmまで めもりが ある。" caption={caption}>
      <rect x={x0} y={46} width={u * 10} height={58} rx={4} fill={PALE_YELLOW} stroke={INK} strokeWidth={3} />
      <rect x={x0} y={46} width={u} height={58} fill="#ffd0c8" stroke={INK} strokeWidth={0} />
      {Array.from({ length: 101 }, (_, i) => {
        const big = i % 10 === 0;
        const mid = i % 5 === 0;
        return <line key={i} x1={x0 + i * (u / 10)} x2={x0 + i * (u / 10)} y1={46} y2={big ? 74 : mid ? 66 : 60} stroke={INK} strokeWidth={big ? 2 : 1} />;
      })}
      {Array.from({ length: 11 }, (_, i) => <text key={i} x={x0 + i * u} y={96} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>{i}</text>)}
      <path d={`M${x0} 38V30H${x0 + u}V38`} fill="none" stroke={RED} strokeWidth={3} />
      <Tag size={19} x={x0 + u / 2 + 30} y={24} anchor="start" hi>1cm</Tag>
      <Txt x={170} y={124} size={18}>0から 1までが 1cm</Txt>
      <Txt x={170} y={144} size={18}>(1えんだまの はばが 2cmぐらい)</Txt>
    </Pict>
  );
}

/** 1cm を 10こに わけた 1つぶんが 1mm */
function NagasaMm({ caption }: { caption?: string }) {
  const x0 = 20;
  const u = 30;
  return (
    <Pict w={340} h={150} label="1cmを 大きく した 絵。1cmを 10こに わけた 1つぶんが 1mm。" caption={caption}>
      <rect x={x0} y={46} width={u * 10} height={44} fill={PALE_YELLOW} stroke={INK} strokeWidth={3} />
      <rect x={x0} y={46} width={u} height={44} fill="#ffd0c8" stroke={INK} strokeWidth={0} />
      {Array.from({ length: 11 }, (_, i) => <line key={i} x1={x0 + i * u} x2={x0 + i * u} y1={46} y2={i % 10 === 0 ? 90 : i === 5 ? 80 : 70} stroke={INK} strokeWidth={i % 10 === 0 ? 3 : 1.6} />)}
      <Tag size={19} x={x0 + u / 2 + 6} y={30} to={[x0 + u / 2, 52]} anchor="start" hi>1mm</Tag>
      <Txt x={x0} y={112} anchor="start" size={18}>0</Txt>
      <Txt x={x0 + u * 10} y={112} anchor="end" size={18}>1cm</Txt>
      <Txt x={170} y={138} size={19} color={RED}>10こで 1cm</Txt>
    </Pict>
  );
}

/** 1m = 30cm 3つ + 10cm */
function Nagasa1m({ caption }: { caption?: string }) {
  const x0 = 20;
  const k = 3; // 1cm = 3px
  const seg = (a: number, b: number, c: string, t: string, key: string) => (
    <g key={key}>
      <rect x={x0 + a * k} y={90} width={(b - a) * k} height={30} fill={c} stroke={INK} strokeWidth={2.5} />
      <text x={x0 + ((a + b) / 2) * k} y={111} textAnchor="middle" fontSize={18} fontWeight={900} fill={INK}>{t}</text>
    </g>
  );
  return (
    <Pict w={340} h={186} label="1mの ものさしは 30cmの ものさし 3つぶんと 10cm。1m は 100cm。" caption={caption}>
      <rect x={x0} y={28} width={300} height={34} fill="#ffd0c8" stroke={INK} strokeWidth={3} />
      <text x={170} y={52} textAnchor="middle" fontSize={22} fontWeight={900} fill={INK}>1m = 100cm</text>
      {seg(0, 30, PALE_BLUE, "30cm", "a")}
      {seg(30, 60, PALE_GREEN, "30cm", "b")}
      {seg(60, 90, PALE_BLUE, "30cm", "c")}
      {seg(90, 100, PALE_YELLOW, "10", "d")}
      <Txt x={170} y={152} size={19}>30cmの ものさしを 3つと 10cm</Txt>
      <Txt x={170} y={176} size={19} color={RED}>30 + 30 + 30 + 10 = 100</Txt>
    </Pict>
  );
}

/** 1m40cm = 140cm */
function NagasaMCm({ caption }: { caption?: string }) {
  const x0 = 20;
  const k = 1.5;
  const X = (c: number) => x0 + c * k;
  return (
    <Pict w={340} h={188} label="0から 200cmまでの 線。100cmが 1m。1mと 40cmで 1m40cm。ぜんぶ cmで いうと 140cm。" caption={caption}>
      <rect x={X(0)} y={40} width={X(100) - X(0)} height={26} fill={PALE_BLUE} stroke={INK} strokeWidth={2.5} />
      <rect x={X(100)} y={40} width={X(140) - X(100)} height={26} fill="#ffd0c8" stroke={INK} strokeWidth={2.5} />
      <rect x={X(140)} y={40} width={X(200) - X(140)} height={26} fill="#fff" stroke={INK} strokeWidth={2.5} />
      {[0, 100, 140, 200].map((c) => <line key={c} x1={X(c)} x2={X(c)} y1={34} y2={74} stroke={INK} strokeWidth={3} />)}
      <Txt x={X(0)} y={92} size={18}>0</Txt>
      <Txt x={X(100)} y={92} size={18}>100</Txt>
      <Txt x={338} y={92} anchor="end" size={18}>200cm</Txt>
      <path d={`M${X(0)} 108V116H${X(100)}V108`} fill="none" stroke={BLUE} strokeWidth={3} />
      <Txt x={(X(0) + X(100)) / 2} y={140} size={21} color={BLUE}>1m</Txt>
      <path d={`M${X(100)} 108V116H${X(140)}V108`} fill="none" stroke={RED} strokeWidth={3} />
      <Txt x={(X(100) + X(140)) / 2} y={140} size={21} color={RED}>40cm</Txt>
      <Txt x={170} y={176} size={20}>1m40cm = 140cm</Txt>
    </Pict>
  );
}

/** 1m50cm + 20cm: 1m50cm の 長さに 20cm を つなぐ */
function NagasaTasu({ caption }: { caption?: string }) {
  const x0 = 20;
  const k = 1.5;
  const X = (c: number) => x0 + c * k;
  return (
    <Pict w={340} h={196} label="1m50cmの 長さに 20cmの 長さを つなぐ。ぜんぶの 長さが ?。" caption={caption}>
      <path d={`M${X(0)} 40V32H${X(170)}V40`} fill="none" stroke={INK} strokeWidth={3} />
      <Txt x={(X(0) + X(170)) / 2} y={22} size={20}>ぜんぶで ?</Txt>
      <rect x={X(0)} y={46} width={X(150) - X(0)} height={28} fill={PALE_BLUE} stroke={INK} strokeWidth={2.5} />
      <rect x={X(150)} y={46} width={X(170) - X(150)} height={28} fill={PALE_YELLOW} stroke={INK} strokeWidth={2.5} />
      <path d={`M${X(0)} 90V98H${X(150)}V90`} fill="none" stroke={BLUE} strokeWidth={3} />
      <Txt x={(X(0) + X(150)) / 2} y={124} size={21} color={BLUE}>1m50cm</Txt>
      <path d={`M${X(150)} 90V98H${X(170)}V90`} fill="none" stroke={RED} strokeWidth={3} />
      <Txt x={X(160) + 14} y={124} size={21} color={RED}>20cm</Txt>
      <Txt x={170} y={170} size={19}>50cm + 20cm = 70cm だから 1m70cm</Txt>
    </Pict>
  );
}

/** 3m - 80cm: 3mを 300cmと みて 80cmを とる */
function NagasaHiku({ caption }: { caption?: string }) {
  const x0 = 20;
  const X = (c: number) => x0 + c;
  return (
    <Pict w={340} h={196} label="3mは 300cm。そこから 80cmを とる。のこりの 長さが ?。" caption={caption}>
      <path d={`M${X(0)} 40V32H${X(300)}V40`} fill="none" stroke={INK} strokeWidth={3} />
      <Txt x={170} y={22} size={20}>3m = 300cm</Txt>
      <rect x={X(0)} y={46} width={X(220) - X(0)} height={28} fill={PALE_BLUE} stroke={INK} strokeWidth={2.5} />
      <rect x={X(220)} y={46} width={X(300) - X(220)} height={28} fill="#ffd0c8" stroke={INK} strokeWidth={2.5} />
      <path d={`M${X(0)} 90V98H${X(220)}V90`} fill="none" stroke={BLUE} strokeWidth={3} />
      <Txt x={(X(0) + X(220)) / 2} y={124} size={21} color={BLUE}>のこり ?</Txt>
      <path d={`M${X(220)} 90V98H${X(300)}V90`} fill="none" stroke={RED} strokeWidth={3} />
      <Txt x={(X(220) + X(300)) / 2} y={124} size={21} color={RED}>とる 80cm</Txt>
      <Txt x={170} y={170} size={19}>300cm から 80cm を ひく</Txt>
    </Pict>
  );
}

/* ================= ひょうと グラフ ================= */

const FRUITS = [
  { name: "りんご", n: 5, c: "#ffb4a8" },
  { name: "バナナ", n: 3, c: "#ffe58a" },
  { name: "みかん", n: 2, c: "#ffc98a" },
];

/** mode: card=カードに ○ を 1まいずつ のせる / hyou=○を かぞえて ひょうに する */
function HyouCol({ mode, caption }: { mode: "card" | "hyou"; caption?: string }) {
  const colW = 100;
  const x0 = 20;
  const h = 34;
  const base = 168;
  return (
    <Pict w={340} h={mode === "hyou" ? 282 : 216} label={mode === "card" ? "くだものの カードを くだものごとに ならべて、カード 1まいに ○を 1つずつ のせた 絵。りんご 5、バナナ 3、みかん 2。" : "○を かぞえて ひょうに した 絵。○の 数が そのまま 人数に なる。"} caption={caption}>
      {FRUITS.map((f, ci) => {
        const x = x0 + ci * colW + 6;
        return (
          <g key={f.name}>
            {Array.from({ length: f.n }, (_, i) => {
              const y = base - (i + 1) * h;
              return (
                <g key={i}>
                  {mode === "card" && <rect x={x} y={y + 2} width={78} height={h - 4} rx={6} fill={f.c} stroke={INK} strokeWidth={2} />}
                  <circle cx={x + 39} cy={y + h / 2} r={11} fill={mode === "card" ? "#fff" : f.c} stroke={INK} strokeWidth={2.5} />
                </g>
              );
            })}
            <Txt x={x + 39} y={base + 22} size={20}>{f.name}</Txt>
            {mode === "hyou" && (
              <g>
                <rect x={x} y={base + 34} width={78} height={40} fill="#fff" stroke={INK} strokeWidth={2.5} />
                <text x={x + 39} y={base + 62} textAnchor="middle" fontSize={24} fontWeight={900} fill={RED}>{f.n}</text>
              </g>
            )}
          </g>
        );
      })}
      <line x1={14} y1={base} x2={326} y2={base} stroke={INK} strokeWidth={2.5} />
      {mode === "hyou" && <Txt x={170} y={272} size={18}>○を かぞえて かずを かく</Txt>}
    </Pict>
  );
}
function HyouCard({ caption }: { caption?: string }) { return <HyouCol mode="card" caption={caption} />; }
function HyouHyou({ caption }: { caption?: string }) { return <HyouCol mode="hyou" caption={caption} />; }

/* ================= 分数 ================= */

/** 分数の 書き方: 下は いくつに わけたか、上は その いくつぶんか */
function BunsuTate({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={200} label="円を 2つに わけた 1つぶんを 分数で 書くと、線の 下に 2、上に 1。下の 数は いくつに わけたか、上の 数は その いくつぶんか。" caption={caption}>
      <circle cx={72} cy={100} r={58} fill="#fff" stroke={INK} strokeWidth={3} />
      <path d="M72 42A58 58 0 0 1 72 158Z" fill="#a9bcff" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <line x1={72} y1={42} x2={72} y2={158} stroke={INK} strokeWidth={3} />
      <text x={176} y={90} textAnchor="middle" fontSize={52} fontWeight={900} fill={INK}>1</text>
      <line x1={150} y1={104} x2={202} y2={104} stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <text x={176} y={156} textAnchor="middle" fontSize={52} fontWeight={900} fill={INK}>2</text>
      <Tag size={19} x={218} y={68} to={[196, 76]} anchor="start" hi>うえ:</Tag>
      <Txt x={218} y={92} anchor="start" size={18} color={RED}>いくつぶん</Txt>
      <Tag size={19} x={218} y={140} to={[196, 138]} anchor="start">した:</Tag>
      <Txt x={218} y={164} anchor="start" size={18}>いくつに</Txt>
      <Txt x={218} y={186} anchor="start" size={18}>わけたか</Txt>
    </Pict>
  );
}

/** たての 分数(上=いくつぶん、下=いくつに わけたか)。x は まん中、y は 線の 高さ */
function FracT({ x, y, top, bottom, size = 19, color = INK }: { x: number; y: number; top: string; bottom: string; size?: number; color?: string }) {
  return (
    <g>
      <text x={x} y={y - 4} textAnchor="middle" fontSize={size} fontWeight={900} fill={color}>{top}</text>
      <line x1={x - size * 0.6} y1={y} x2={x + size * 0.6} y2={y} stroke={color} strokeWidth={3} strokeLinecap="round" />
      <text x={x} y={y + size} textAnchor="middle" fontSize={size} fontWeight={900} fill={color}>{bottom}</text>
    </g>
  );
}

/** 大きさが ちがう わけかた(1/2では ない)と おなじ わけかた */
function BunsuChigau({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={236} label="円を 2つに わけても、大きさが ちがうと 2分の1では ない。おなじ 大きさに わけると 2分の1。" caption={caption}>
      <circle cx={84} cy={72} r={54} fill="#fff" stroke={INK} strokeWidth={3} />
      <path d="M46 34A54 54 0 1 1 46 110Z" fill="#a9bcff" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <line x1={46} y1={34} x2={46} y2={110} stroke={INK} strokeWidth={3} />
      <Txt x={84} y={156} size={19} color={RED}>おおきさが</Txt>
      <Txt x={84} y={178} size={19} color={RED}>ちがう</Txt>
      <FracT x={48} y={206} top="1" bottom="2" color={RED} />
      <Txt x={64} y={220} anchor="start" size={19} color={RED}>では ない</Txt>
      <circle cx={256} cy={72} r={54} fill="#fff" stroke={INK} strokeWidth={3} />
      <path d="M256 18A54 54 0 0 1 256 126Z" fill="#a9bcff" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <line x1={256} y1={18} x2={256} y2={126} stroke={INK} strokeWidth={3} />
      <Txt x={256} y={156} size={19} color={GREEN}>おなじ</Txt>
      <Txt x={256} y={178} size={19} color={GREEN}>おおきさ</Txt>
      <FracT x={226} y={206} top="1" bottom="2" color={GREEN} />
      <Txt x={242} y={220} anchor="start" size={19} color={GREEN}>に なる</Txt>
    </Pict>
  );
}

export const S2 = {
  "kuku-1": Kuku1,
  "kuku-2": Kuku2,
  "kuku-3": Kuku3,
  "kuku-4": Kuku4,
  "kuku-5": Kuku5,
  "kuku-6": Kuku6,
  "kuku-7": Kuku7,
  "kuku-8": Kuku8,
  "kuku-9": Kuku9,
  "kuku-hyou": KukuHyouPlain,
  "kuku-hyou-12": KukuHyou12,
  "kasa-masu-1l": KasaMasu1L,
  "kasa-dl-ml": KasaDlMl,
  "kasa-1dl": Kasa1dL,
  "kasa-koppu": KasaKoppu,
  "kasa-mono": KasaMono,
  "kasa-tasu": KasaTasu,
  "kasa-hiku": KasaHiku,
  "hako-men": HakoMen,
  "hako-hiraku": HakoHiraku,
  "hako-bango": HakoBango,
  "hako-mukai": HakoMukai,
  "hako-hen": HakoHen,
  "hako-ten": HakoTen,
  "hako-higo": HakoHigo,
  "sk-chokusen": SkChokusen,
  "sk-kakomu": SkKakomu,
  "sk-hen-ten": SkHenTen,
  "sk-orikata": SkOrikata,
  "sk-seihou": SkSeihou,
  "sk-chokaku-chou": SkChokakuChou,
  "sk-chokaku-san": SkChokakuSan,
  "jikoku-2tokei": JikokuNiTokei,
  "jikoku-1mawari": Jikoku1Mawari,
  "jikoku-obi": JikokuObi,
  "jikoku-hari": JikokuHari,
  "jikoku-ato-1": JikokuAto1,
  "jikoku-ato-2": JikokuAto2,
  "kazu-donguri": KazuDonguri,
  "kazu-hyaku": KazuHyaku,
  "kazu-hyaku-ake": KazuHyakuAke,
  "kazu-sen": KazuSen,
  "kazu-okane": KazuOkane,
  "nagasa-monosashi": NagasaMonosashi,
  "nagasa-mm": NagasaMm,
  "nagasa-1m": Nagasa1m,
  "nagasa-m-cm": NagasaMCm,
  "nagasa-tasu": NagasaTasu,
  "nagasa-hiku": NagasaHiku,
  "hyou-card": HyouCard,
  "hyou-hyou": HyouHyou,
  "bunsu-tate": BunsuTate,
  "bunsu-chigau": BunsuChigau,
};
