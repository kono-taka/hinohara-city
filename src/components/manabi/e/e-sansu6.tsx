import type { ReactNode } from "react";
import { Pict, Arrow, INK, RED, BLUE, GREEN } from "./kit";

/* 6年 算数の 名前を指した絵。id は「単元-何の絵か」。字は ひらがな(数と単位は そのまま)、16 以上 */

const PALE_BLUE = "#bcd7ff";
const PALE_YELLOW = "#ffe9a8";
const PALE_GREEN = "#9fe0ae";

/** 字(白ぶちつき) */
function T({ x, y, anchor = "middle", color = INK, size = 20, children }: { x: number; y: number; anchor?: "start" | "middle" | "end"; color?: string; size?: number; children: ReactNode }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={900} fill={color} stroke="#fff" strokeWidth={4} paintOrder="stroke">
      {children}
    </text>
  );
}

/** たての分数。(x, y) は 分数の線の まん中 */
function Fr({ x, y, n, d, size = 20, color = INK }: { x: number; y: number; n: string; d: string; size?: number; color?: string }) {
  const w = Math.max(n.length, d.length) * size * 0.62 + 8;
  return (
    <g>
      <text x={x} y={y - 4} textAnchor="middle" fontSize={size} fontWeight={900} fill={color}>{n}</text>
      <line x1={x - w / 2} y1={y} x2={x + w / 2} y2={y} stroke={color} strokeWidth={2} />
      <text x={x} y={y + size + 1} textAnchor="middle" fontSize={size} fontWeight={900} fill={color}>{d}</text>
    </g>
  );
}

/** たての分数のあとに 単位 */
function FrU({ x, y, n, d, unit, size = 20, color = INK }: { x: number; y: number; n: string; d: string; unit: string; size?: number; color?: string }) {
  const w = Math.max(n.length, d.length) * size * 0.62 + 8;
  return (
    <g>
      <Fr x={x} y={y} n={n} d={d} size={size} color={color} />
      <T x={x + w / 2 + 4} y={y + size * 0.4} anchor="start" size={size} color={color}>{unit}</T>
    </g>
  );
}

/* ---------- 1 対称な図形 ---------- */

function TaishouSen({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={266} label="二等辺三角形を まん中の 軸で おると、赤い 2つの 点が かさなる。2つの 点を むすぶ 線は、軸と 直角に まじわる。" caption={caption}>
      <T x={170} y={22} color={GREEN}>たいしょうの じく</T>
      <g transform="translate(0 24)">
        <polygon points="170,34 90,170 250,170" fill={PALE_BLUE} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
        <line x1={170} y1={12} x2={170} y2={184} stroke={GREEN} strokeWidth={2.5} strokeDasharray="7 5" />
        <line x1={130} y1={102} x2={210} y2={102} stroke={RED} strokeWidth={2.5} />
        <line x1={110} y1={136} x2={230} y2={136} stroke={BLUE} strokeWidth={2.5} />
        <path d="M170 102h-9v-9h9" fill="none" stroke={RED} strokeWidth={2} />
        <path d="M170 136h-9v-9h9" fill="none" stroke={BLUE} strokeWidth={2} />
        <line x1={150} y1={96} x2={150} y2={108} stroke={RED} strokeWidth={2.5} />
        <line x1={190} y1={96} x2={190} y2={108} stroke={RED} strokeWidth={2.5} />
        <line x1={140} y1={130} x2={140} y2={142} stroke={BLUE} strokeWidth={2.5} />
        <line x1={200} y1={130} x2={200} y2={142} stroke={BLUE} strokeWidth={2.5} />
        <circle cx={130} cy={102} r={5.5} fill={RED} />
        <circle cx={210} cy={102} r={5.5} fill={RED} />
        <circle cx={110} cy={136} r={5.5} fill={BLUE} />
        <circle cx={230} cy={136} r={5.5} fill={BLUE} />
      </g>
      <T x={170} y={234}>かさなる てんを むすぶと</T>
      <T x={170} y={260}>じくと ちょっかくに なる</T>
    </Pict>
  );
}

function TaishouTen({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={252} label="平行四辺形を 中心の まわりに 180度 まわすと かさなる。かさなる 点どうしを むすぶ 線は、どれも 中心を 通る。" caption={caption}>
      <polygon points="100,30 260,30 240,130 80,130" fill={PALE_YELLOW} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
      <line x1={100} y1={30} x2={240} y2={130} stroke={RED} strokeWidth={2.5} />
      <line x1={260} y1={30} x2={80} y2={130} stroke={BLUE} strokeWidth={2.5} />
      <circle cx={100} cy={30} r={5.5} fill={RED} />
      <circle cx={240} cy={130} r={5.5} fill={RED} />
      <circle cx={260} cy={30} r={5.5} fill={BLUE} />
      <circle cx={80} cy={130} r={5.5} fill={BLUE} />
      <circle cx={170} cy={80} r={7} fill={GREEN} stroke="#fff" strokeWidth={2} />
      <line x1={170} y1={152} x2={170} y2={88} stroke={GREEN} strokeWidth={1.8} />
      <T x={170} y={176} color={GREEN}>たいしょうの ちゅうしん</T>
      <T x={170} y={212}>むすんだ せんは どれも</T>
      <T x={170} y={238}>ちゅうしんを とおる</T>
    </Pict>
  );
}

function TaishouSankaku({ caption }: { caption?: string }) {
  const tri = (cx: number): [number, number][] => [[cx, 44], [cx - 60, 148], [cx + 60, 148]];
  const L = tri(80);
  const R = tri(256);
  const cyR = (44 + 148 + 148) / 3;
  const rot = R.map(([x, y]) => [256 + (256 - x), cyR + (cyR - y)] as [number, number]);
  const pts = (a: [number, number][]) => a.map((q) => q.join(",")).join(" ");
  const axes = L.map((v, i) => {
    const a = L[(i + 1) % 3];
    const b = L[(i + 2) % 3];
    const m: [number, number] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const dx = m[0] - v[0];
    const dy = m[1] - v[1];
    const l = Math.hypot(dx, dy);
    return [[v[0] - (dx / l) * 14, v[1] - (dy / l) * 14], [m[0] + (dx / l) * 14, m[1] + (dy / l) * 14]];
  });
  return (
    <Pict w={340} h={286} label="正三角形には 対称の 軸が 3本ある。180°まわすと さかさまの 三角形になり、もとの 三角形から はみだす ところが できるので 重ならない。" caption={caption}>
      <T x={80} y={26}>じくは 3ほん</T>
      <polygon points={pts(L)} fill={PALE_BLUE} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
      {axes.map(([p, q], i) => (
        <line key={i} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={GREEN} strokeWidth={2.5} strokeDasharray="7 5" />
      ))}
      <T x={256} y={26}>180°まわす</T>
      <polygon points={pts(rot)} fill="#ffc9c5" stroke={RED} strokeWidth={2.5} strokeDasharray="7 5" strokeLinejoin="round" />
      <polygon points={pts(R)} fill={PALE_BLUE} fillOpacity={0.85} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
      <circle cx={256} cy={cyR} r={5} fill={GREEN} stroke="#fff" strokeWidth={1.5} />
      <T x={80} y={196}>おって かさなる</T>
      <T x={80} y={222}>せんが 3ほん</T>
      <T x={256} y={196} color={RED}>あかい ところが</T>
      <T x={256} y={222} color={RED}>はみだす</T>
      <T x={170} y={266}>さかさまに なって かさならない</T>
    </Pict>
  );
}

/* ---------- 3 分数のかけ算 ---------- */

function KakeSeisuu({ caption }: { caption?: string }) {
  const X0 = 64;
  const CW = 40;
  return (
    <Pict w={340} h={264} label="1dLで 4/5m² ぬれる。1dLぶんの 5マスのうち 4マスを ぬった ものが 3本。ぬった マスは 12こ。" caption={caption}>
      {[0, 1, 2].map((r) => (
        <g key={r}>
          <T x={X0 - 8} y={43 + r * 46} anchor="end">1dL</T>
          {[0, 1, 2, 3, 4].map((c) => (
            <rect key={c} x={X0 + c * CW} y={18 + r * 46} width={CW} height={34} fill={c < 4 ? PALE_BLUE : "#fff"} stroke={INK} strokeWidth={1.8} />
          ))}
        </g>
      ))}
      <path d={`M${X0 + 5 * CW + 8} 18v136`} stroke={INK} strokeWidth={2.5} />
      <T x={X0 + 5 * CW + 14} y={94} anchor="start">3dL</T>
      <Fr x={26} y={190} n="1" d="5" />
      <T x={50} y={196} anchor="start">が 4×3=12こ ぶん</T>
      <T x={16} y={238} anchor="start">ぜんぶで</T>
      <Fr x={128} y={232} n="12" d="5" />
      <T x={156} y={238} anchor="start">m²</T>
    </Pict>
  );
}

/** 1m² の 正方形を よこ 5つ・たて 3つに 切る。mode 1 = 4/5 だけ ぬる、2 = 2/3 を かさねる */
function KakeMenseki({ mode, caption }: { mode: 1 | 2; caption?: string }) {
  const X0 = 84;
  const Y0 = 64;
  const CW = 36;
  const CH = 44;
  const bottom = Y0 + 3 * CH;
  return (
    <Pict w={340} h={mode === 1 ? 268 : 314} label={mode === 1 ? "1m²の 正方形を たての 線で よこに 5つに 切り、4つ ぶんを ぬる。これが 1dLで ぬれる 4/5m²。" : "1m²の 正方形を よこ 5つ・たて 3つの 15こに 切る。4/5と 2/3が かさなった ところは 8こ。"} caption={caption}>
      {mode === 1
        ? [0, 1, 2, 3, 4].map((c) => <rect key={c} x={X0 + c * CW} y={Y0} width={CW} height={3 * CH} fill={c < 4 ? PALE_BLUE : "#fff"} stroke={INK} strokeWidth={1.4} />)
        : [0, 1, 2].map((r) =>
            [0, 1, 2, 3, 4].map((c) => {
              const blue = c < 4;
              const yellow = r < 2;
              const fill = blue && yellow ? PALE_GREEN : blue ? PALE_BLUE : yellow ? PALE_YELLOW : "#fff";
              return <rect key={`${r}-${c}`} x={X0 + c * CW} y={Y0 + r * CH} width={CW} height={CH} fill={fill} stroke={INK} strokeWidth={1.4} />;
            }),
          )}
      <rect x={X0} y={Y0} width={5 * CW} height={3 * CH} fill="none" stroke={INK} strokeWidth={3} />
      <T x={X0 + 26} y={38}>1dLで</T>
      <Fr x={X0 + 82} y={32} n="4" d="5" />
      <T x={X0 + 100} y={38} anchor="start">m²</T>
      <path d={`M${X0} ${Y0 - 10}h${4 * CW}`} stroke={BLUE} strokeWidth={3.5} />
      <T x={X0 + 5 * CW + 8} y={Y0 + 72} anchor="start">1m²</T>
      {mode === 1 ? (
        <>
          <T x={170} y={bottom + 34}>よこを 5つに きって</T>
          <T x={170} y={bottom + 60}>4つぶん ぬった</T>
        </>
      ) : (
        <>
          <path d={`M${X0 - 10} ${Y0}v${2 * CH}`} stroke="#c58a00" strokeWidth={3.5} />
          <Fr x={X0 - 34} y={Y0 + CH - 6} n="2" d="3" />
          <T x={X0 - 34} y={Y0 + CH + 36}>dL</T>
          <T x={170} y={bottom + 30}>5×3=15こに きる</T>
          <T x={170} y={bottom + 56} color="#1f8a3f">かさなりは 4×2=8こ</T>
          <T x={108} y={bottom + 98} color="#1f8a3f">だから</T>
          <Fr x={186} y={bottom + 92} n="8" d="15" color="#1f8a3f" />
          <T x={212} y={bottom + 98} anchor="start" color="#1f8a3f">m²</T>
        </>
      )}
    </Pict>
  );
}

function KakeMenseki1({ caption }: { caption?: string }) {
  return <KakeMenseki mode={1} caption={caption} />;
}

function KakeMenseki2({ caption }: { caption?: string }) {
  return <KakeMenseki mode={2} caption={caption} />;
}

function KakeYakubun({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={290} label="3/8 × 4/9。ななめの 数どうし 3と9、4と8を それぞれ 約分すると 1/2 × 1/3 で 1/6。" caption={caption}>
      <T x={170} y={26}>ななめの かずを やくぶん</T>
      <Fr x={90} y={100} n="3" d="8" size={24} />
      <Fr x={210} y={100} n="4" d="9" size={24} />
      <line x1={92} y1={80} x2={206} y2={122} stroke={RED} strokeWidth={2.5} />
      <line x1={208} y1={80} x2={94} y2={122} stroke={BLUE} strokeWidth={2.5} />
      <T x={150} y={108} size={24}>×</T>
      <T x={56} y={76} color={RED}>1</T>
      <T x={246} y={132} color={RED}>3</T>
      <T x={246} y={76} color={BLUE}>1</T>
      <T x={56} y={132} color={BLUE}>2</T>
      <T x={170} y={172} color={RED}>3と9を 3で わる</T>
      <T x={170} y={198} color={BLUE}>4と8を 4で わる</T>
      <Fr x={74} y={252} n="1" d="2" size={24} />
      <T x={118} y={260} size={24}>×</T>
      <Fr x={162} y={252} n="1" d="3" size={24} />
      <T x={206} y={260} size={24}>=</T>
      <Fr x={250} y={252} n="1" d="6" size={24} />
    </Pict>
  );
}

/* ---------- 4 分数のわり算 ---------- */

function WariSeisuu({ caption }: { caption?: string }) {
  const X0 = 20;
  const CW = 60;
  return (
    <Pict w={340} h={290} label="3/5を 2つに わける。1/5の マスを それぞれ 半分に 切ると 1/10の マスが 3こ。だから 3/5÷2=3/10。" caption={caption}>
      <T x={X0} y={26} anchor="start">5ぶんの3を ぬる</T>
      {[0, 1, 2, 3, 4].map((c) => (
        <rect key={c} x={X0 + c * CW} y={38} width={CW} height={36} fill={c < 3 ? PALE_BLUE : "#fff"} stroke={INK} strokeWidth={2} />
      ))}
      <T x={X0} y={112} anchor="start">1マスを 2つに きる</T>
      {[0, 1, 2, 3, 4].map((c) => (
        <g key={c}>
          <rect x={X0 + c * CW} y={124} width={CW} height={36} fill={c < 3 ? PALE_BLUE : "#fff"} stroke={INK} strokeWidth={2} />
          {c < 3 && <rect x={X0 + c * CW} y={124} width={CW / 2} height={36} fill={PALE_GREEN} stroke={INK} strokeWidth={1.6} />}
          <line x1={X0 + c * CW + CW / 2} y1={124} x2={X0 + c * CW + CW / 2} y2={160} stroke={INK} strokeWidth={1.6} />
        </g>
      ))}
      <T x={X0} y={196} anchor="start" color="#1f8a3f">みどりの 3こが はんぶん</T>
      <T x={X0} y={222} anchor="start">1マスは 10ぶんの1</T>
      <Fr x={50} y={266} n="3" d="5" />
      <T x={86} y={274} anchor="start">÷ 2 =</T>
      <Fr x={176} y={266} n="3" d="10" />
    </Pict>
  );
}

function WariTape({ caption }: { caption?: string }) {
  const X0 = 20;
  const Q = 75;
  return (
    <Pict w={340} h={346} label="3/4dLで 2/5m²。1/4dLぶんは 2/5÷3=2/15m²。1dLは その 4つぶんで 2/15×4=8/15m²。" caption={caption}>
      <T x={X0} y={24} anchor="start">3/4dLで 2/5m²</T>
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={X0 + i * Q} y={36} width={Q} height={34} fill={i < 3 ? PALE_BLUE : "#fff"} stroke={INK} strokeWidth={2} />
      ))}
      <path d={`M${X0} 78v6h${3 * Q}v-6`} fill="none" stroke={BLUE} strokeWidth={2.5} />
      <T x={X0 + 1.5 * Q} y={108} color={BLUE}>3つぶんで 2/5m²</T>
      <T x={X0} y={152} anchor="start">1/4dLぶんは</T>
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={X0 + i * Q} y={164} width={Q} height={34} fill={i === 0 ? PALE_GREEN : "#fff"} stroke={INK} strokeWidth={2} />
      ))}
      <T x={X0} y={226} anchor="start">2/5÷3 = 2/15m²</T>
      <T x={X0} y={266} anchor="start">1dLは 4つぶん</T>
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={X0 + i * Q} y={276} width={Q} height={34} fill={PALE_GREEN} stroke={INK} strokeWidth={2} />
      ))}
      <T x={X0} y={334} anchor="start">2/15×4 = 8/15m²</T>
    </Pict>
  );
}

function WariGyaku({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={392} label="2/5を 3/4で わる。3で わって 4を かけると 8/15。これを 1つに まとめると 4/3を かけること。4/3は 3/4の 逆数。" caption={caption}>
      <T x={170} y={24}>3でわって、4をかける</T>
      <Fr x={36} y={84} n="2" d="5" size={24} />
      <Arrow from={[68, 80]} to={[132, 80]} />
      <T x={100} y={62} color={BLUE}>÷3</T>
      <Fr x={168} y={84} n="2" d="15" size={24} />
      <Arrow from={[204, 80]} to={[268, 80]} color={RED} />
      <T x={236} y={62} color={RED}>×4</T>
      <Fr x={304} y={84} n="8" d="15" size={24} />
      <T x={170} y={152}>1つに まとめると</T>
      <T x={150} y={216} color="#1f8a3f" size={24}>×</T>
      <Fr x={180} y={212} n="4" d="3" size={24} color="#1f8a3f" />
      <Fr x={36} y={262} n="2" d="5" size={24} />
      <Arrow from={[68, 258]} to={[268, 258]} color="#1f8a3f" width={4} />
      <Fr x={304} y={262} n="8" d="15" size={24} />
      <Fr x={36} y={334} n="4" d="3" size={22} />
      <T x={64} y={342} anchor="start">は</T>
      <Fr x={112} y={334} n="3" d="4" size={22} />
      <T x={140} y={342} anchor="start">の ぎゃくすう</T>
      <T x={170} y={380}>わる かずの ぎゃくすうを かける</T>
    </Pict>
  );
}

function WariOokiku({ caption }: { caption?: string }) {
  const X0 = 20;
  const W = 150;
  return (
    <Pict w={340} h={300} label="1/2dLで 3/4m²ぬれる ペンキ。1dLは 1/2dLの 2つぶん。ぬれる 広さも 2つぶんで 3/4×2=3/2m²。" caption={caption}>
      <FrU x={42} y={30} n="1" d="2" unit="dLで" size={20} />
      <rect x={X0} y={64} width={W} height={60} fill={PALE_BLUE} stroke={INK} strokeWidth={2.2} />
      <rect x={X0 + W} y={64} width={W} height={60} fill="#fff" stroke={INK} strokeWidth={2.2} />
      <FrU x={X0 + 56} y={88} n="3" d="4" unit="m²" size={20} />
      <T x={20} y={176} anchor="start">1dLは</T>
      <Fr x={96} y={170} n="1" d="2" size={20} />
      <T x={116} y={176} anchor="start">dLの 2つぶん</T>
      <rect x={X0} y={194} width={W} height={60} fill={PALE_BLUE} stroke={INK} strokeWidth={2.2} />
      <rect x={X0 + W} y={194} width={W} height={60} fill={PALE_BLUE} stroke={INK} strokeWidth={2.2} />
      <FrU x={X0 + 56} y={218} n="3" d="4" unit="m²" size={20} />
      <FrU x={X0 + W + 56} y={218} n="3" d="4" unit="m²" size={20} />
      <Fr x={40} y={276} n="3" d="4" size={20} />
      <T x={70} y={284} anchor="start">× 2 =</T>
      <Fr x={146} y={276} n="3" d="2" size={20} />
      <T x={172} y={284} anchor="start">m²</T>
    </Pict>
  );
}

/* ---------- 5 比 ---------- */

function Spoons({ x, y, n, fill, mark }: { x: number; y: number; n: number; fill: string; mark?: number }) {
  return (
    <g>
      {Array.from({ length: n }, (_, i) => (
        <g key={i}>
          <circle cx={x + i * 30} cy={y} r={12} fill={fill} stroke={INK} strokeWidth={2} />
          {mark && (i + 1) % mark === 0 && i + 1 < n && <line x1={x + i * 30 + 15} y1={y - 18} x2={x + i * 30 + 15} y2={y + 18} stroke={RED} strokeWidth={2.5} strokeDasharray="4 3" />}
        </g>
      ))}
    </g>
  );
}

function HiSupuun({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={214} label="す2はいと あぶら3ばいの 比は 2:3。す2つを 2、あぶら3つを 3と 書く。" caption={caption}>
      <T x={72} y={28}>す</T>
      <Spoons x={50} y={62} n={2} fill="#f6e27a" />
      <path d="M32 86v8h58v-8" fill="none" stroke={BLUE} strokeWidth={2.5} />
      <T x={61} y={124} size={28} color={BLUE}>2</T>
      <T x={238} y={28}>あぶら</T>
      <Spoons x={190} y={62} n={3} fill="#ffc2a0" />
      <path d="M172 86v8h88v-8" fill="none" stroke={RED} strokeWidth={2.5} />
      <T x={216} y={124} size={28} color={RED}>3</T>
      <T x={170} y={186} size={28}>2 : 3</T>
      <T x={260} y={186} anchor="start">2たい3</T>
    </Pict>
  );
}

function HiBai({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={282} label="す2・あぶら3と、その 2倍の す4・あぶら6は 同じ 味。す4は 2こずつ 2つぶん、あぶら6は 3こずつ 2つぶん。どちらも 比は 2:3と 等しい。" caption={caption}>
      <T x={20} y={26} anchor="start">す2・あぶら3</T>
      <Spoons x={40} y={58} n={2} fill="#f6e27a" />
      <Spoons x={130} y={58} n={3} fill="#ffc2a0" />
      <T x={20} y={116} anchor="start">す4・あぶら6</T>
      <Spoons x={30} y={148} n={4} fill="#f6e27a" mark={2} />
      <Spoons x={170} y={148} n={6} fill="#ffc2a0" mark={3} />
      <T x={72} y={186}>2こずつ</T>
      <T x={72} y={210}>2つぶん</T>
      <T x={242} y={186}>3こずつ</T>
      <T x={242} y={210}>2つぶん</T>
      <T x={170} y={250} size={26}>2 : 3 = 4 : 6</T>
      <T x={170} y={276}>どちらも おなじ あじ</T>
    </Pict>
  );
}

function HiBaiX({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={210} label="2:3=6:□。2から6は 3倍。だから 3も 3倍して □は 9。" caption={caption}>
      <T x={110} y={64} size={30}>2</T>
      <T x={150} y={64} size={30}>:</T>
      <T x={190} y={64} size={30}>3</T>
      <T x={110} y={162} size={30}>6</T>
      <T x={150} y={162} size={30}>:</T>
      <T x={190} y={162} size={30} color={RED}>□</T>
      <path d="M82 52Q58 108 82 154" fill="none" stroke={BLUE} strokeWidth={3} />
      <path d="M218 52Q242 108 218 154" fill="none" stroke={BLUE} strokeWidth={3} />
      <path d="M76 146l8 8l2-12" fill="none" stroke={BLUE} strokeWidth={3} />
      <path d="M224 146l-8 8l-2-12" fill="none" stroke={BLUE} strokeWidth={3} />
      <T x={52} y={116} color={BLUE} anchor="end">×3</T>
      <T x={250} y={116} color={BLUE} anchor="start">×3</T>
      <T x={170} y={202}>3×3=9 だから □は 9</T>
    </Pict>
  );
}

function HiKantan({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={232} label="6:9の 6も 9も 3で わると 2:3。りょうほうを おなじ 数で わる。" caption={caption}>
      <T x={110} y={64} size={30}>6</T>
      <T x={150} y={64} size={30}>:</T>
      <T x={190} y={64} size={30}>9</T>
      <T x={110} y={162} size={30}>2</T>
      <T x={150} y={162} size={30}>:</T>
      <T x={190} y={162} size={30}>3</T>
      <path d="M82 52Q58 108 82 154" fill="none" stroke={BLUE} strokeWidth={3} />
      <path d="M218 52Q242 108 218 154" fill="none" stroke={BLUE} strokeWidth={3} />
      <path d="M76 146l8 8l2-12" fill="none" stroke={BLUE} strokeWidth={3} />
      <path d="M224 146l-8 8l-2-12" fill="none" stroke={BLUE} strokeWidth={3} />
      <T x={52} y={116} color={BLUE} anchor="end">÷3</T>
      <T x={250} y={116} color={BLUE} anchor="start">÷3</T>
      <T x={170} y={206}>6も 9も 3で わる</T>
    </Pict>
  );
}

function HiWakeru({ caption }: { caption?: string }) {
  const W = 60;
  return (
    <Pict w={340} h={212} label="30まいを 2:3に 分ける。全体を 2+3=5つに 分けると 1つぶんは 6まい。2つぶんで 12まい、3つぶんで 18まい。" caption={caption}>
      <T x={170} y={24}>30まいを 5つに わける</T>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x={20 + i * W} y={40} width={W} height={42} fill={i < 2 ? PALE_BLUE : PALE_YELLOW} stroke={INK} strokeWidth={2} />
          <T x={20 + i * W + W / 2} y={68} size={19}>6まい</T>
        </g>
      ))}
      <path d={`M20 92v8h${2 * W}v-8`} fill="none" stroke={BLUE} strokeWidth={2.5} />
      <path d={`M${20 + 2 * W + 4} 92v8h${3 * W - 4}v-8`} fill="none" stroke="#c58a00" strokeWidth={2.5} />
      <T x={20 + W} y={128} color={BLUE}>2つぶん</T>
      <T x={20 + W} y={154} color={BLUE}>12まい</T>
      <T x={20 + 3.5 * W} y={128} color="#c58a00">3つぶん</T>
      <T x={20 + 3.5 * W} y={154} color="#c58a00">18まい</T>
      <T x={170} y={198}>30÷5=6まいが 1つぶん</T>
    </Pict>
  );
}

/* ---------- 6 拡大図と縮図 ---------- */

function Sankaku({ x, k, w, h, label1, label2 }: { x: number; k: number; w: number; h: number; label1: string; label2: string }) {
  const y0 = 176;
  const W = w * k;
  const H = h * k;
  const L = Math.hypot(W, H);
  const r = Math.min(12, W * 0.35);
  const bx = x + W;
  const sx = bx - r;
  const ex = bx - (r * W) / L;
  const ey = y0 - (r * H) / L;
  const ty = y0 - H;
  const dx = (r * W) / L;
  const dy = (r * H) / L;
  return (
    <g>
      <polygon points={`${x},${y0} ${bx},${y0} ${x},${ty}`} fill={PALE_YELLOW} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <path d={`M${x} ${y0 - r}h${r}v${r}`} fill="none" stroke={GREEN} strokeWidth={2.2} />
      <path d={`M${sx} ${y0}A${r} ${r} 0 0 1 ${ex} ${ey}`} fill="none" stroke={RED} strokeWidth={2.4} />
      <path d={`M${x} ${ty + r}A${r} ${r} 0 0 0 ${x + dx} ${ty + dy}`} fill="none" stroke={BLUE} strokeWidth={2.4} />
      <T x={x + W / 2} y={y0 + 24}>{label1}</T>
      <T x={x - 4} y={y0 - H / 2 + 6} anchor="end">{label2}</T>
    </g>
  );
}

function KakudaiSankaku({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={284} label="三角形を 2倍に 大きくした 拡大図と、半分に 小さくした 縮図。同じ 色の 角は 同じ 大きさ。辺の 長さは 同じ 割合で 変わる。" caption={caption}>
      <Sankaku x={50} k={14} w={3} h={4} label1="3cm" label2="4cm" />
      <Sankaku x={130} k={28} w={3} h={4} label1="6cm" label2="8cm" />
      <Sankaku x={270} k={7} w={3} h={4} label1="1.5cm" label2="2cm" />
      <T x={72} y={236}>もとの</T>
      <T x={72} y={260}>ず</T>
      <T x={172} y={236}>2ばいの</T>
      <T x={172} y={260}>かくだいず</T>
      <T x={282} y={236}>はんぶんの</T>
      <T x={282} y={260}>しゅくず</T>
    </Pict>
  );
}

function KakudaiDame({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={254} label="3cm×2cmの 長方形。よこも たても 2倍の 6cm×4cmは 拡大図。たてだけ 2倍の 3cm×4cmは 形が かわるので 拡大図では ない。" caption={caption}>
      <rect x={36} y={80} width={48} height={32} fill={PALE_YELLOW} stroke={INK} strokeWidth={2.2} />
      <T x={60} y={146}>よこ 3cm</T>
      <T x={60} y={172}>たて 2cm</T>
      <T x={60} y={214}>もとの ず</T>
      <rect x={120} y={48} width={96} height={64} fill={PALE_GREEN} stroke={INK} strokeWidth={2.2} />
      <T x={168} y={146}>よこ 6cm</T>
      <T x={168} y={172}>たて 4cm</T>
      <T x={168} y={28} color="#1f8a3f" size={26}>○</T>
      <T x={168} y={214}>かくだいず</T>
      <rect x={252} y={48} width={48} height={64} fill="#ffd4d0" stroke={INK} strokeWidth={2.2} />
      <T x={276} y={146}>よこ 3cm</T>
      <T x={276} y={172}>たて 4cm</T>
      <T x={276} y={28} color={RED} size={26}>×</T>
      <T x={276} y={214}>ちがう</T>
      <T x={276} y={238}>かたち</T>
    </Pict>
  );
}

function Shukushaku({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={290} label="地図の すみに 書いてある 1:25000は 縮尺。地図の 1cmは、ほんとうは 25000cm。100cmで 1mだから 250m。" caption={caption}>
      <rect x={12} y={8} width={316} height={100} rx={6} fill="#eaf4e2" stroke={INK} strokeWidth={2} />
      <path d="M12 60Q80 30 150 70T328 50" fill="none" stroke="#9cc8f0" strokeWidth={10} />
      <path d="M40 8V108M120 8V108M210 8V108M280 8V108M12 40H328M12 80H328" stroke="#cfe3c3" strokeWidth={1.4} />
      <rect x={196} y={66} width={124} height={34} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <T x={258} y={91} size={22}>1 : 25000</T>
      <T x={170} y={140}>しゅくしゃく</T>
      <line x1={20} y1={192} x2={80} y2={192} stroke={BLUE} strokeWidth={4} />
      <line x1={20} y1={182} x2={20} y2={202} stroke={BLUE} strokeWidth={3} />
      <line x1={80} y1={182} x2={80} y2={202} stroke={BLUE} strokeWidth={3} />
      <T x={72} y={228} color={BLUE}>ちずの 1cm</T>
      <line x1={92} y1={192} x2={126} y2={192} stroke={INK} strokeWidth={2.5} />
      <path d="M134 192l-10-7v14z" fill={INK} />
      <line x1={142} y1={192} x2={322} y2={192} stroke={RED} strokeWidth={4} />
      <T x={232} y={170} color={RED}>ほんとうは 25000cm</T>
      <T x={170} y={266}>25000÷100=250 → 250m</T>
    </Pict>
  );
}

function KageTree({ caption }: { caption?: string }) {
  const G = 190;
  const TH = 120;
  return (
    <Pict w={340} h={266} label="同じ 時こくの かげ。身長1.5mの 人の かげは 2m。木の かげは 8m。ひかりの 線は 平行で、2つの 三角形は 同じ 形。かげが 4倍だから 木の 高さも 4倍の 6m。" caption={caption}>
      <T x={170} y={22} color="#c58a00">おひさまの ひかりは へいこう</T>
      <rect x={0} y={G} width={340} height={8} fill="#e9d8b8" />
      <polygon points={`70,${G} 70,${G - TH} 230,${G}`} fill={PALE_YELLOW} fillOpacity={0.7} />
      <polygon points={`250,${G} 250,${G - 30} 290,${G}`} fill={PALE_YELLOW} fillOpacity={0.7} />
      <line x1={70} y1={G} x2={70} y2={G - TH + 24} stroke="#7a5a34" strokeWidth={8} />
      <circle cx={70} cy={G - TH + 26} r={26} fill="#6fbf73" stroke="#3f9a52" strokeWidth={2} />
      <line x1={30} y1={G - TH - 30} x2={230} y2={G} stroke="#f2a900" strokeWidth={2.5} strokeDasharray="6 4" />
      <line x1={70} y1={G} x2={230} y2={G} stroke={INK} strokeWidth={5} opacity={0.35} />
      <T x={150} y={G + 36}>かげ 8m</T>
      <path d={`M20 ${G}v${-TH}`} stroke={RED} strokeWidth={3} />
      <path d={`M14 ${G - TH + 8}l6 -8l6 8M14 ${G - 8}l6 8l6 -8`} fill="none" stroke={RED} strokeWidth={3} />
      <T x={28} y={G - TH / 2 + 56} anchor="start" color={RED}>?m</T>
      <line x1={250} y1={G} x2={250} y2={G - 14} stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <circle cx={250} cy={G - 22} r={8} fill="#ffd9b3" stroke={INK} strokeWidth={2} />
      <line x1={210} y1={G - 30 - 30} x2={290} y2={G} stroke="#f2a900" strokeWidth={2.5} strokeDasharray="6 4" />
      <line x1={250} y1={G} x2={290} y2={G} stroke={INK} strokeWidth={5} opacity={0.35} />
      <T x={286} y={G + 36}>かげ 2m</T>
      <T x={236} y={G - 8} anchor="end">1.5m</T>
    </Pict>
  );
}

/* ---------- 7 円の面積 ---------- */

function EnNarabe({ n, caption }: { n: number; caption?: string }) {
  const r = 40;
  const th = (2 * Math.PI) / n;
  const s = r * Math.sin(th / 2);
  const h = r * Math.cos(th / 2);
  const c = 2 * s;
  const half = n / 2;
  const width = (half + 0.5) * c;
  const X0 = (340 - width) / 2 + 20;
  const T0 = 168;
  const cx = 170;
  const cy = 62;
  const sw = n > 16 ? 0.7 : 1.4;
  return (
    <Pict w={340} h={264} label={`円を ${n}こに 切って、たがいちがいに ならべると 長方形に 近づく。たては 半径、よこは 円周の はんぶん。`} caption={caption}>
      {Array.from({ length: n }, (_, i) => {
        const a1 = (i * 2 * Math.PI) / n;
        const a2 = ((i + 1) * 2 * Math.PI) / n;
        return <path key={i} d={`M${cx} ${cy}L${cx + r * Math.cos(a1)} ${cy + r * Math.sin(a1)}A${r} ${r} 0 0 1 ${cx + r * Math.cos(a2)} ${cy + r * Math.sin(a2)}Z`} fill={i % 2 ? PALE_YELLOW : PALE_BLUE} stroke={INK} strokeWidth={sw} />;
      })}
      {Array.from({ length: half }, (_, j) => {
        const ux = X0 + c / 2 + j * c;
        const dx = ux + c / 2;
        return (
          <g key={j}>
            <path d={`M${ux} ${T0}L${ux - s} ${T0 + h}A${r} ${r} 0 0 0 ${ux + s} ${T0 + h}Z`} fill={PALE_BLUE} stroke={INK} strokeWidth={sw} />
            <path d={`M${dx} ${T0 + h}L${dx - s} ${T0}A${r} ${r} 0 0 1 ${dx + s} ${T0}Z`} fill={PALE_YELLOW} stroke={INK} strokeWidth={sw} />
          </g>
        );
      })}
      <T x={170} y={140}>ならべかえる</T>
      <path d={`M${X0 - 8} ${T0}v${h}`} stroke={RED} strokeWidth={3} />
      <T x={X0 - 14} y={T0 + h / 2 + 6} anchor="end" color={RED}>はんけい</T>
      <path d={`M${X0} ${T0 + h + 10}h${half * c}`} stroke={BLUE} strokeWidth={3} />
      <T x={X0 + (half * c) / 2} y={T0 + h + 38} color={BLUE}>えんしゅうの はんぶん</T>
    </Pict>
  );
}

function EnNarabe8({ caption }: { caption?: string }) {
  return <EnNarabe n={8} caption={caption} />;
}

function EnNarabe32({ caption }: { caption?: string }) {
  return <EnNarabe n={32} caption={caption} />;
}

function EnShiki({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={252} label="円を ならべかえた 長方形。たては 半径。よこは 円周の 半分で、半径×3.14。面積は たて×よこで 半径×半径×3.14。" caption={caption}>
      <rect x={104} y={44} width={200} height={90} fill={PALE_BLUE} stroke={INK} strokeWidth={2.5} />
      <T x={96} y={96} anchor="end" color={RED}>たて</T>
      <T x={96} y={120} anchor="end" color={RED}>はんけい</T>
      <path d="M104 144h200" stroke={BLUE} strokeWidth={3} />
      <T x={204} y={174} color={BLUE}>よこ</T>
      <T x={204} y={200} color={BLUE}>はんけい × 3.14</T>
      <T x={170} y={28}>えんしゅうの はんぶん</T>
      <T x={170} y={240}>はんけい × はんけい × 3.14</T>
    </Pict>
  );
}

function EnHanen({ caption }: { caption?: string }) {
  const cx = 170;
  const cy = 130;
  const r = 110;
  return (
    <Pict w={340} h={190} label="半径4cmの 半円。中心から まるい ふちまでが 半径4cm。" caption={caption}>
      <path d={`M${cx - r} ${cy}A${r} ${r} 0 0 1 ${cx + r} ${cy}Z`} fill={PALE_BLUE} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
      <line x1={cx} y1={cy} x2={cx + r} y2={cy} stroke={RED} strokeWidth={4} />
      <circle cx={cx} cy={cy} r={5.5} fill={INK} />
      <T x={cx + r / 2} y={cy - 12} color={RED}>はんけい 4cm</T>
      <T x={cx} y={cy + 32}>ちゅうしん</T>
    </Pict>
  );
}

/* ---------- 8 角柱と円柱の体積 ---------- */

function KakuchuTsumi({ caption }: { caption?: string }) {
  const L = 8;
  const dy = 7;
  const BASE = 150;
  return (
    <Pict w={340} h={296} label="直方体も 三角柱も 円柱も、底面と 同じ 形の うすい 板を 高さの 数だけ つみかさねた 形。" caption={caption}>
      <T x={170} y={24}>ていめんと おなじ かたちの</T>
      <T x={170} y={50}>うすい いたを つみかさねる</T>
      {Array.from({ length: L }, (_, i) => {
        const y = BASE - i * dy + 30;
        return (
          <g key={i}>
            <polygon points={`${22},${y} ${72},${y} ${86},${y - 16} ${36},${y - 16}`} fill={i === L - 1 ? PALE_BLUE : "#e6efff"} stroke={INK} strokeWidth={1.6} />
            <polygon points={`${130},${y} ${180},${y} ${150},${y - 16}`} fill={i === L - 1 ? PALE_YELLOW : "#fff6dc"} stroke={INK} strokeWidth={1.6} />
            <ellipse cx={268} cy={y - 8} rx={28} ry={10} fill={i === L - 1 ? PALE_GREEN : "#e2f6e6"} stroke={INK} strokeWidth={1.6} />
          </g>
        );
      })}
      <T x={54} y={BASE + 58}>ちょく</T>
      <T x={54} y={BASE + 82}>ほうたい</T>
      <T x={156} y={BASE + 58}>さんかく</T>
      <T x={156} y={BASE + 82}>ちゅう</T>
      <T x={268} y={BASE + 58}>えん</T>
      <T x={268} y={BASE + 82}>ちゅう</T>
      <line x1={104} y1={BASE + 30} x2={104} y2={BASE + 30 - (L - 1) * dy - 16} stroke={RED} strokeWidth={2.5} />
      <path d={`M104 ${BASE + 30 - (L - 1) * dy - 16}l-5 9h10z`} fill={RED} />
      <T x={104} y={BASE - 44} color={RED}>たかさ</T>
      <T x={170} y={284}>いちばん うえの いたが ていめん</T>
    </Pict>
  );
}

function KakuchuEnchu({ caption }: { caption?: string }) {
  const cx = 130;
  const top = 64;
  const H = 160;
  const rx = 48;
  const ry = 14;
  return (
    <Pict w={340} h={288} label="半径3cm・高さ10cmの 円柱。たて長の 形。" caption={caption}>
      <path d={`M${cx - rx} ${top}v${H}a${rx} ${ry} 0 0 0 ${2 * rx} 0v${-H}`} fill="#e2f6e6" stroke={INK} strokeWidth={2.4} />
      <ellipse cx={cx} cy={top} rx={rx} ry={ry} fill={PALE_GREEN} stroke={INK} strokeWidth={2.4} />
      <line x1={cx} y1={top} x2={cx + rx} y2={top} stroke={RED} strokeWidth={3.5} />
      <circle cx={cx} cy={top} r={4} fill={RED} />
      <T x={cx + rx + 12} y={top - 8} anchor="start" color={RED}>はんけい</T>
      <T x={cx + rx + 12} y={top + 16} anchor="start" color={RED}>3cm</T>
      <path d={`M${cx + rx + 90} ${top + 40}V${top + H}`} stroke={BLUE} strokeWidth={3} />
      <path d={`M${cx + rx + 84} ${top + 48}l6 -8l6 8M${cx + rx + 84} ${top + H - 8}l6 8l6 -8`} fill="none" stroke={BLUE} strokeWidth={3} />
      <T x={cx + rx + 80} y={top + 96} anchor="end" color={BLUE}>たかさ</T>
      <T x={cx + rx + 80} y={top + 120} anchor="end" color={BLUE}>10cm</T>
      <T x={cx} y={top + H + 56}>ていめんは えん</T>
    </Pict>
  );
}

/** 底面が 直角三角形(底辺6・三角形の高さ5)の 三角柱。柱の高さ8 */
function KakuchuSankaku({ caption }: { caption?: string }) {
  const A: [number, number] = [88, 220];
  const B: [number, number] = [208, 220];
  const C: [number, number] = [88, 120];
  const dx = 44;
  const dy = -30;
  const sh = (p: [number, number]): [number, number] => [p[0] + dx, p[1] + dy];
  const A2 = sh(A);
  const B2 = sh(B);
  const C2 = sh(C);
  return (
    <Pict w={340} h={330} label="底面が 直角三角形の 三角柱。底辺6cmと 三角形の 高さ5cmは 底面の 辺。柱の 高さ8cmは 底面と 底面の あいだの 長さ。" caption={caption}>
      <polygon points={`${C[0]},${C[1]} ${C2[0]},${C2[1]} ${B2[0]},${B2[1]} ${B[0]},${B[1]}`} fill="#e6efff" stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
      <polygon points={`${A[0]},${A[1]} ${B[0]},${B[1]} ${C[0]},${C[1]}`} fill={PALE_BLUE} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
      <path d={`M${A[0]} ${A[1]}L${A2[0]} ${A2[1]}L${B2[0]} ${B2[1]}M${A2[0]} ${A2[1]}L${C2[0]} ${C2[1]}`} fill="none" stroke={INK} strokeWidth={1.8} strokeDasharray="6 5" />
      <path d={`M${A[0]} ${A[1] - 12}h12v12`} fill="none" stroke={GREEN} strokeWidth={2} />
      <path d={`M${A[0]} ${A[1] + 16}H${B[0]}`} stroke={BLUE} strokeWidth={3} />
      <T x={148} y={A[1] + 44} color={BLUE}>ていへん 6cm</T>
      <path d={`M${A[0] - 14} ${C[1]}V${A[1]}`} stroke={GREEN} strokeWidth={3} />
      <T x={A[0] - 22} y={156} anchor="end" color={GREEN} size={16}>三角形の</T>
      <T x={A[0] - 22} y={178} anchor="end" color={GREEN} size={16}>たかさ</T>
      <T x={A[0] - 22} y={200} anchor="end" color={GREEN} size={16}>5cm</T>
      <path d={`M${B[0] + 14} ${B[1] + 4}L${B2[0] + 14} ${B2[1] + 4}`} stroke={RED} strokeWidth={3} />
      <T x={B2[0] + 20} y={B2[1] - 14} anchor="start" color={RED} size={16}>はしらの</T>
      <T x={B2[0] + 20} y={B2[1] + 8} anchor="start" color={RED} size={16}>たかさ</T>
      <T x={B2[0] + 20} y={B2[1] + 30} anchor="start" color={RED} size={16}>8cm</T>
      <T x={170} y={310}>みどりと あおが ていめん</T>
    </Pict>
  );
}

/** 15cm²の 板を 6まい 重ねる */
function KakuchuTakasa({ caption }: { caption?: string }) {
  const n = 6;
  const sh = 22;
  const BASE = 230;
  return (
    <Pict w={340} h={318} label="底面積15cm²の 板を 6まい 重ねると 体積90cm³。高さは 板の まい数と 同じ 6cm。" caption={caption}>
      <T x={20} y={26} anchor="start">1まいの ていめんせき</T>
      <T x={20} y={52} anchor="start">15cm²</T>
      {Array.from({ length: n }, (_, i) => {
        const y = BASE - (i + 1) * sh;
        const last = i === n - 1;
        return (
          <g key={i}>
            <rect x={40} y={y} width={110} height={sh} fill={i % 2 ? PALE_YELLOW : PALE_BLUE} stroke={INK} strokeWidth={1.8} />
            <polygon points={`150,${y} 180,${y - 14} 180,${y + sh - 14} 150,${y + sh}`} fill={i % 2 ? "#f0d27c" : "#9fc0f0"} stroke={INK} strokeWidth={1.8} />
            {last && <polygon points={`40,${y} 150,${y} 180,${y - 14} 70,${y - 14}`} fill="#e6efff" stroke={INK} strokeWidth={1.8} />}
          </g>
        );
      })}
      <path d={`M198 ${BASE - n * sh}v${n * sh}`} stroke={RED} strokeWidth={3} />
      <path d={`M192 ${BASE - n * sh + 8}l6 -8l6 8M192 ${BASE - 8}l6 8l6 -8`} fill="none" stroke={RED} strokeWidth={3} />
      <T x={212} y={BASE - 78} anchor="start" color={RED}>6まいで</T>
      <T x={212} y={BASE - 54} anchor="start" color={RED}>たかさ 6cm</T>
      <T x={170} y={BASE + 30}>15 × 6 = 90cm³</T>
      <T x={170} y={BASE + 58}>90 ÷ 15 = 6cm</T>
    </Pict>
  );
}

/* ---------- 9 比例と反比例 ---------- */

function HireiGraph3({ caption }: { caption?: string }) {
  const cols = [24, 128, 232];
  const names = ["あ", "い", "う"];
  return (
    <Pict w={340} h={184} label="3つの グラフ。あは 0を 通る まっすぐな 線。いは 0を 通らない まっすぐな 線。うは 曲がった 線。" caption={caption}>
      {cols.map((x, i) => (
        <g key={x}>
          <path d={`M${x} 14V114H${x + 88}`} fill="none" stroke={INK} strokeWidth={2} />
          <T x={x - 8} y={132}>0</T>
          {i === 0 && <line x1={x} y1={114} x2={x + 84} y2={34} stroke={RED} strokeWidth={3.5} />}
          {i === 1 && <line x1={x} y1={84} x2={x + 84} y2={26} stroke={RED} strokeWidth={3.5} />}
          {i === 2 && <path d={`M${x} 114C${x + 6} 50 ${x + 40} 36 ${x + 84} 32`} fill="none" stroke={RED} strokeWidth={3.5} />}
          <T x={x + 46} y={170} size={24}>{names[i]}</T>
        </g>
      ))}
    </Pict>
  );
}

function HanpireiRect({ caption }: { caption?: string }) {
  const k = 14;
  const rects: { a: number; b: number }[] = [
    { a: 2, b: 12 },
    { a: 3, b: 8 },
    { a: 4, b: 6 },
    { a: 6, b: 4 },
  ];
  const tops = [16, 82, 160, 254];
  return (
    <Pict w={340} h={440} label="面積が 24cm²の 長方形。たてが 2、3、4、6cmと 長くなるほど、よこは 12、8、6、4cmと 短くなり、形が かわる。たても よこも 同じ ものさしで 描き、1cm²の マスが どれも 24こ。" caption={caption}>
      {rects.map((r, i) => (
        <g key={r.a}>
          <rect x={56} y={tops[i]} width={r.b * k} height={r.a * k} fill={i % 2 ? PALE_YELLOW : PALE_BLUE} stroke={INK} strokeWidth={2.2} />
          {Array.from({ length: r.b - 1 }, (_, j) => (
            <line key={`v${j}`} x1={56 + (j + 1) * k} y1={tops[i]} x2={56 + (j + 1) * k} y2={tops[i] + r.a * k} stroke={INK} strokeWidth={0.8} opacity={0.45} />
          ))}
          {Array.from({ length: r.a - 1 }, (_, j) => (
            <line key={`h${j}`} x1={56} y1={tops[i] + (j + 1) * k} x2={56 + r.b * k} y2={tops[i] + (j + 1) * k} stroke={INK} strokeWidth={0.8} opacity={0.45} />
          ))}
          <T x={50} y={tops[i] + (r.a * k) / 2 + 7} anchor="end">{`${r.a}cm`}</T>
          <T x={56 + (r.b * k) / 2} y={tops[i] + r.a * k + 22}>{`${r.b}cm`}</T>
          <T x={236} y={tops[i] + (r.a * k) / 2 + 8} anchor="start" size={20}>{`${r.a}×${r.b}=24`}</T>
        </g>
      ))}
      <T x={170} y={396}>ひだりの すうが たて</T>
      <T x={170} y={422}>したの すうが よこ</T>
    </Pict>
  );
}

function HanpireiGraph({ caption }: { caption?: string }) {
  const OX = 56;
  const OY = 196;
  const ux = 19;
  const uy = 7;
  const pts: string[] = [];
  for (let x = 1; x <= 12.001; x += 0.1) pts.push(`${OX + x * ux},${OY - (24 / x) * uy}`);
  const dots = [1, 2, 3, 4, 6];
  return (
    <Pict w={340} h={290} label="たて×よこ=24の 反比例の グラフ。点を つなぐと、まっすぐでは なく なめらかに 曲がった 線に なる。" caption={caption}>
      <path d={`M${OX} 40V${OY}H${OX + 12.8 * ux}`} fill="none" stroke={INK} strokeWidth={2} />
      <T x={OX - 8} y={OY + 8} anchor="end">0</T>
      <T x={OX + 6 * ux} y={OY + 26}>6</T>
      <T x={OX + 12 * ux} y={OY + 26}>12</T>
      <T x={OX - 8} y={OY - 12 * uy + 8} anchor="end">12</T>
      <T x={OX - 8} y={OY - 24 * uy + 8} anchor="end">24</T>
      <T x={OX + 6 * ux} y={OY + 52}>たて</T>
      <T x={OX + 40} y={22} anchor="start">よこ</T>
      <polyline points={pts.join(" ")} fill="none" stroke={RED} strokeWidth={3.5} strokeLinejoin="round" />
      {dots.map((x) => (
        <circle key={x} cx={OX + x * ux} cy={OY - (24 / x) * uy} r={5} fill={BLUE} stroke="#fff" strokeWidth={1.5} />
      ))}
      <T x={170} y={282}>まがった せんに なる</T>
    </Pict>
  );
}

/* ---------- 10 ならべ方と組み合わせ方 ---------- */

function Node({ x, y, text }: { x: number; y: number; text: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={17} fill="#fff" stroke={INK} strokeWidth={2.2} />
      <T x={x} y={y + 7}>{text}</T>
    </g>
  );
}

/** 3人の ならべ方の 樹形図 */
function JuukeiNin({ caption }: { caption?: string }) {
  const people = ["ひ", "は", "の"];
  const colX = [46, 126, 206];
  const perm: string[][] = [];
  for (const a of people) for (const b of people) if (b !== a) for (const c of people) if (c !== a && c !== b) perm.push([a, b, c]);
  const yOf = (i: number) => 70 + i * 38;
  return (
    <Pict w={340} h={372} label="ひのぽん・はら先生・のっぴーの 3人の 走る 順番の 樹形図。1ばんめが 3とおり、そこから 2ほんずつ 枝が 出て、ぜんぶで 6とおり。" caption={caption}>
      <T x={colX[0]} y={28}>1ばんめ</T>
      <T x={colX[1]} y={28}>2ばんめ</T>
      <T x={colX[2]} y={28}>3ばんめ</T>
      {[0, 1, 2].map((g) => {
        const y1 = (yOf(g * 2) + yOf(g * 2 + 1)) / 2;
        return [0, 1].map((k) => {
          const i = g * 2 + k;
          return (
            <g key={i}>
              <line x1={colX[0]} y1={y1} x2={colX[1]} y2={yOf(i)} stroke={INK} strokeWidth={2} />
              <line x1={colX[1]} y1={yOf(i)} x2={colX[2]} y2={yOf(i)} stroke={INK} strokeWidth={2} />
            </g>
          );
        });
      })}
      {[0, 1, 2].map((g) => (
        <Node key={`a${g}`} x={colX[0]} y={(yOf(g * 2) + yOf(g * 2 + 1)) / 2} text={perm[g * 2][0]} />
      ))}
      {perm.map((p, i) => (
        <g key={i}>
          <Node x={colX[1]} y={yOf(i)} text={p[1]} />
          <Node x={colX[2]} y={yOf(i)} text={p[2]} />
        </g>
      ))}
      <path d={`M${colX[2] + 30} ${yOf(0) - 16}v${yOf(5) - yOf(0) + 32}`} fill="none" stroke={RED} strokeWidth={3} />
      <T x={colX[2] + 42} y={(yOf(0) + yOf(5)) / 2 + 7} anchor="start" color={RED}>6とおり</T>
      <T x={170} y={326}>ひ=ひのぽん  は=はらせんせい</T>
      <T x={170} y={354}>の=のっぴー</T>
    </Pict>
  );
}

function JuukeiCoin({ caption }: { caption?: string }) {
  const ys = [66, 112, 168, 214];
  const names = ["おもて", "うら"];
  return (
    <Pict w={340} h={264} label="コインを 2回 投げる 樹形図。1回めは おもて・うらの 2とおり、2回めも それぞれ 2とおりで、ぜんぶで 4とおり。" caption={caption}>
      <T x={56} y={28}>1かいめ</T>
      <T x={176} y={28}>2かいめ</T>
      {[0, 1].map((g) => {
        const y1 = (ys[g * 2] + ys[g * 2 + 1]) / 2;
        return (
          <g key={g}>
            {[0, 1].map((k) => (
              <line key={k} x1={90} y1={y1} x2={142} y2={ys[g * 2 + k]} stroke={INK} strokeWidth={2} />
            ))}
            <rect x={20} y={y1 - 17} width={70} height={34} rx={8} fill="#fff" stroke={INK} strokeWidth={2.2} />
            <T x={55} y={y1 + 7}>{names[g]}</T>
          </g>
        );
      })}
      {ys.map((y, i) => (
        <g key={i}>
          <rect x={142} y={y - 17} width={70} height={34} rx={8} fill="#fff" stroke={INK} strokeWidth={2.2} />
          <T x={177} y={y + 7}>{names[i % 2]}</T>
        </g>
      ))}
      <path d={`M224 ${ys[0] - 14}v${ys[3] - ys[0] + 28}`} fill="none" stroke={RED} strokeWidth={3} />
      <T x={236} y={(ys[0] + ys[3]) / 2 + 7} anchor="start" color={RED}>4とおり</T>
    </Pict>
  );
}

/** A・B・C から 2人。じゅんばんを くべつすると 6とおり、同じ ペアを 1つに すると 3とおり */
function KumiAbc({ caption }: { caption?: string }) {
  const pairs = [["AB", "BA"], ["AC", "CA"], ["BC", "CB"]];
  return (
    <Pict w={340} h={316} label="A・B・Cの 3人から 2人を えらぶ。じゅんばんを くべつすると AB・BA・AC・CA・BC・CBの 6とおり。ABとBAのように 同じ ペアは 1つに 数えるので 3とおり。" caption={caption}>
      <T x={170} y={26}>じゅんばんを くべつすると 6とおり</T>
      {pairs.map(([a, b], i) => {
        const y = 80 + i * 52;
        return (
          <g key={a}>
            <rect x={20} y={y - 20} width={62} height={38} rx={9} fill={PALE_BLUE} stroke={INK} strokeWidth={2.2} />
            <T x={51} y={y + 7} size={22}>{a}</T>
            <T x={101} y={y + 7} size={22}>=</T>
            <rect x={120} y={y - 20} width={62} height={38} rx={9} fill={PALE_YELLOW} stroke={INK} strokeWidth={2.2} />
            <T x={151} y={y + 7} size={22}>{b}</T>
            <T x={200} y={y + 7} anchor="start" color={RED}>おなじ ペア</T>
          </g>
        );
      })}
      <T x={170} y={248}>おなじ ペアは 1つに かぞえる</T>
      <T x={170} y={282} color={RED} size={24}>くみあわせは 3とおり</T>
    </Pict>
  );
}

/* ---------- 11 データの調べ方 ---------- */

/** 小さい じゅんに ならべた カード。mid の カードを めだたせる */
function CardRow({ vals, mid, w, label, notes, caption, aria }: { vals: number[]; mid: number[]; w: number; label: string; notes: string[]; caption?: string; aria: string }) {
  const gap = 3;
  const total = vals.length * w + (vals.length - 1) * gap;
  const x0 = (340 - total) / 2;
  const half = (vals.length - mid.length) / 2;
  const unit = w + gap;
  return (
    <Pict w={340} h={150 + notes.length * 26} label={aria} caption={caption}>
      <T x={170} y={26}>{label}</T>
      {vals.map((v, i) => (
        <g key={i}>
          <rect x={x0 + i * unit} y={44} width={w} height={44} rx={5} fill={mid.includes(i) ? "#ffd0cc" : PALE_BLUE} stroke={mid.includes(i) ? RED : INK} strokeWidth={mid.includes(i) ? 3.2 : 1.8} />
          <T x={x0 + i * unit + w / 2} y={73} size={vals.length > 6 ? 18 : 22}>{String(v)}</T>
        </g>
      ))}
      <path d={`M${x0} 98v6h${half * unit - gap}v-6`} fill="none" stroke={BLUE} strokeWidth={2.5} />
      <path d={`M${x0 + (half + mid.length) * unit} 98v6h${half * unit - gap}v-6`} fill="none" stroke={BLUE} strokeWidth={2.5} />
      <T x={x0 + (half * unit) / 2} y={130} color={BLUE}>{`${half}こ`}</T>
      <T x={x0 + (half + mid.length) * unit + (half * unit) / 2} y={130} color={BLUE}>{`${half}こ`}</T>
      {notes.map((t, i) => (
        <T key={i} x={170} y={164 + i * 26} color={RED}>{t}</T>
      ))}
    </Pict>
  );
}

function DataNarabe({ caption }: { caption?: string }) {
  return <CardRow vals={[3, 5, 6, 6, 7, 7, 7, 8, 8, 9, 10]} mid={[5]} w={27} label="ちいさい じゅんに ならべる" notes={["まんなかは 6ばんめ"]} caption={caption} aria="11人の 点数を 小さい 順に ならべる。まん中は 6番めの 7点。" />;
}

function DataChuoEven({ caption }: { caption?: string }) {
  return <CardRow vals={[3, 5, 9, 11]} mid={[1, 2]} w={56} label="ちいさい じゅんに ならべる" notes={["まんなかは 2つ", "5と9の へいきん → 7"]} caption={caption} aria="3、5、9、11の 4つ。まん中の 5と9の 平均 7が 中央値。" />;
}

function DataHazure({ caption }: { caption?: string }) {
  const vals = [500, 500, 600, 700, 2700];
  const base = 160;
  const k = 120 / 2700;
  const bx = (i: number) => 30 + i * 56;
  return (
    <Pict w={340} h={264} label="5人の おこづかい 500、500、600、700、2700円。平均値は 1000円で、とびぬけた 2700円に ひっぱられる。中央値は 600円。" caption={caption}>
      <T x={20} y={30} anchor="start">ひとりだけ</T>
      <T x={20} y={56} anchor="start">とても おおきい</T>
      <line x1={176} y1={50} x2={bx(4) + 10} y2={base - 2700 * k - 4} stroke={INK} strokeWidth={1.8} />
      <line x1={14} y1={base} x2={310} y2={base} stroke={INK} strokeWidth={2} />
      {vals.map((v, i) => (
        <g key={i}>
          <rect x={bx(i)} y={base - v * k} width={44} height={v * k} fill={i === 4 ? "#ffd0cc" : PALE_BLUE} stroke={INK} strokeWidth={2} />
          <T x={bx(i) + 22} y={base + 26} size={19}>{String(v)}</T>
        </g>
      ))}
      <line x1={14} y1={base - 1000 * k} x2={310} y2={base - 1000 * k} stroke={RED} strokeWidth={2.5} strokeDasharray="7 5" />
      <line x1={14} y1={base - 600 * k} x2={310} y2={base - 600 * k} stroke={BLUE} strokeWidth={2.5} strokeDasharray="7 5" />
      <T x={20} y={216} anchor="start" color={RED}>あか へいきん 1000</T>
      <T x={20} y={244} anchor="start" color={BLUE}>あお ちゅうおうち 600</T>
    </Pict>
  );
}

const SC = [3, 5, 6, 6, 7, 7, 7, 8, 8, 9, 10];

/** 11人の 点数の ドットプロット。mode=saihin: 7点を 目立たせる、kaikyu: 2点ずつの 階級を かこむ */
function DataDot({ mode, caption }: { mode: "saihin" | "kaikyu"; caption?: string }) {
  const X0 = 30;
  const U = 28;
  const AY = 168;
  const x = (v: number) => X0 + v * U;
  const COL = ["#bcd7ff", "#ffe9a8", "#bde8c5"];
  const bands: [number, number][] = [[0, 1], [2, 3], [4, 5], [6, 7], [8, 9], [10, 10]];
  const colorOf = (v: number) => (mode === "kaikyu" ? COL[Math.floor(v / 2) % 3] : v === 7 ? "#ff9d96" : "#bcd7ff");
  const seen: Record<number, number> = {};
  return (
    <Pict w={340} h={mode === "kaikyu" ? 312 : 232} label={mode === "kaikyu" ? "11人の 点数の ドットプロット。0〜2、2〜4、4〜6、6〜8、8〜10の 2点ずつの はばに わける。6点と7点は 同じ はばに、8点と9点は つぎの はばに 入る。10点は 10の ところ。" : "11人の 点数の ドットプロット。いちばん 高く つまれた 7点の 3つの ●を 赤く して、さいひん値と 指す。"} caption={caption}>
      <line x1={X0 - 14} y1={AY} x2={x(10) + 14} y2={AY} stroke={INK} strokeWidth={2} />
      {Array.from({ length: 11 }, (_, v) => (
        <g key={v}>
          <line x1={x(v)} y1={AY} x2={x(v)} y2={AY + 6} stroke={INK} strokeWidth={2} />
          <T x={x(v)} y={AY + 28} size={16}>{String(v)}</T>
        </g>
      ))}
      {SC.map((v, i) => {
        seen[v] = (seen[v] ?? 0) + 1;
        return <circle key={i} cx={x(v)} cy={AY - 12 - (seen[v] - 1) * 23} r={10} fill={colorOf(v)} stroke={mode === "saihin" && v === 7 ? RED : INK} strokeWidth={mode === "saihin" && v === 7 ? 2.6 : 1.8} />;
      })}
      {mode === "saihin" && (
        <>
          <line x1={x(7)} y1={66} x2={x(7)} y2={AY - 12 - 46 - 14} stroke={RED} strokeWidth={2.5} />
          <T x={x(7)} y={32} color={RED}>いちばん たかい</T>
          <T x={x(7)} y={58} color={RED}>さいひんち 7てん</T>
        </>
      )}
      {mode === "kaikyu" &&
        bands.map(([a, b], i) => {
          const x1 = x(a) - 11;
          const x2 = x(b) + 11;
          const lab = i === 5 ? "10" : `${a}〜${a + 2}`;
          return (
            <g key={i}>
              <path d={`M${x1} ${AY + 44}v8h${x2 - x1}v-8`} fill="none" stroke={i % 2 ? "#c58a00" : BLUE} strokeWidth={2.5} />
              <T x={(x1 + x2) / 2} y={AY + 76} size={19} color={i % 2 ? "#a06f00" : BLUE}>{lab}</T>
            </g>
          );
        })}
      {mode === "kaikyu" && (
        <>
          <T x={170} y={AY + 104} size={16}>6と7は おなじ はば</T>
          <T x={170} y={AY + 126} size={16}>8は つぎの はば</T>
        </>
      )}
    </Pict>
  );
}

function DataSaihin({ caption }: { caption?: string }) {
  return <DataDot mode="saihin" caption={caption} />;
}

function DataKaikyu({ caption }: { caption?: string }) {
  return <DataDot mode="kaikyu" caption={caption} />;
}

/** 柱状グラフ: はしらが くっついている */
function DataHashira({ caption }: { caption?: string }) {
  const labels = ["0〜2", "2〜4", "4〜6", "6〜8", "8〜10", "10"];
  const ns = [0, 1, 1, 5, 3, 1];
  const X0 = 36;
  const BW = 48;
  const AY = 190;
  const K = 24;
  return (
    <Pict w={340} h={290} label="柱状グラフ。0〜2は0人、2〜4は1人、4〜6は1人、6〜8は5人、8〜10は3人、10は1人。柱が すきまなく くっついている。" caption={caption}>
      <T x={X0} y={22} anchor="start">にんずう(人)</T>
      {[1, 2, 3, 4, 5].map((n) => (
        <g key={n}>
          <line x1={X0} y1={AY - n * K} x2={X0 + 6 * BW} y2={AY - n * K} stroke={INK} strokeWidth={1} opacity={0.25} />
          <T x={X0 - 6} y={AY - n * K + 6} anchor="end" size={18}>{String(n)}</T>
        </g>
      ))}
      {ns.map((n, i) => (
        <rect key={i} x={X0 + i * BW} y={AY - n * K} width={BW} height={n * K} fill={i === 3 ? "#9fc0f0" : PALE_BLUE} stroke={INK} strokeWidth={2} />
      ))}
      <line x1={X0} y1={AY} x2={X0 + 6 * BW} y2={AY} stroke={INK} strokeWidth={2.5} />
      <line x1={X0} y1={AY} x2={X0} y2={AY - 5 * K - 8} stroke={INK} strokeWidth={2.5} />
      {labels.map((t, i) => (
        <T key={t} x={X0 + i * BW + BW / 2} y={AY + 24} size={15}>{t}</T>
      ))}
      <T x={170} y={250} color={BLUE}>はばが つながっているから</T>
      <T x={170} y={276} color={BLUE}>はしらも くっつける</T>
    </Pict>
  );
}

/* ---------- 12 およその形と大きさ ---------- */

function OyosoShi({ caption }: { caption?: string }) {
  const D = "M100 62C112 44 122 34 150 32C180 30 196 44 226 40C246 38 258 52 256 84C254 112 262 132 244 150C226 166 196 156 168 150C140 146 118 160 100 150C84 142 90 120 90 100C90 84 92 70 100 62Z";
  return (
    <Pict w={340} h={316} label="でこぼこの 市の 形に、たて15km・よこ20kmの 長方形を かさねる。長方形から はみ出す ところは 赤、長方形の 中で 足りない ところは 青。赤と 青が だいたい 同じに なる。" caption={caption}>
      <defs>
        <mask id="oyoso-out">
          <rect x={0} y={0} width={340} height={286} fill="#fff" />
          <rect x={90} y={40} width={160} height={120} fill="#000" />
        </mask>
      </defs>
      <g transform="translate(-45 -10) scale(1.3)">
        <rect x={90} y={40} width={160} height={120} fill="#7fb4ff" />
        <path d={D} fill="#cfe9c4" stroke={INK} strokeWidth={2} />
        <path d={D} fill="#ff8d86" mask="url(#oyoso-out)" />
        <rect x={90} y={40} width={160} height={120} fill="none" stroke={INK} strokeWidth={2.4} strokeDasharray="7 4" />
      </g>
      <T x={170} y={232}>よこ 20km</T>
      <T x={288} y={110} anchor="start">たて</T>
      <T x={288} y={134} anchor="start">15km</T>
      <T x={14} y={268} anchor="start" color={RED}>あか</T>
      <T x={56} y={268} anchor="start">はみでる ぶん</T>
      <T x={14} y={298} anchor="start" color={BLUE}>あお</T>
      <T x={56} y={298} anchor="start">たりない ぶん</T>
    </Pict>
  );
}

function OyosoSankakuEn({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={236} label="三角形に 見える 池は 三角形と みる。丸い 広場は 円と みる。" caption={caption}>
      <path d="M26 148C60 140 100 150 132 148C112 108 92 74 72 46C54 80 40 116 26 148Z" fill="#cfe9f7" stroke={INK} strokeWidth={2.5} />
      <polygon points="26,148 132,148 72,46" fill="none" stroke={RED} strokeWidth={3} strokeDasharray="8 5" />
      <line x1={72} y1={148} x2={72} y2={46} stroke={BLUE} strokeWidth={2.2} />
      <T x={79} y={178}>ていへん</T>
      <T x={66} y={104} anchor="end" color={BLUE}>たかさ</T>
      <T x={79} y={218}>さんかくけい</T>
      <path d="M254 52C290 46 312 78 306 108C300 140 266 150 240 140C214 130 202 96 214 74C222 60 238 54 254 52Z" fill="#e5d9b8" stroke={INK} strokeWidth={2.5} />
      <circle cx={258} cy={98} r={50} fill="none" stroke={RED} strokeWidth={3} strokeDasharray="8 5" />
      <line x1={258} y1={98} x2={308} y2={98} stroke={BLUE} strokeWidth={2.4} />
      <circle cx={258} cy={98} r={3.5} fill={BLUE} />
      <T x={274} y={84} color={BLUE}>はんけい</T>
      <T x={258} y={218}>えん</T>
    </Pict>
  );
}

function OyosoHako({ caption }: { caption?: string }) {
  return (
    <Pict w={340} h={410} label="ティッシュの 箱を 直方体と みる(たて20cm・よこ10cm・高さ10cm)。ジュースの かんを 円柱と みる(半径3cm・高さ12cm。たて長)。" caption={caption}>
      <T x={170} y={26}>はこ → ちょくほうたい</T>
      <g transform="translate(64 0)">
        <polygon points="0,86 100,86 124,66 24,66" fill="#fff6dc" stroke={INK} strokeWidth={2.2} />
        <polygon points="0,86 100,86 100,136 0,136" fill="#ffe9a8" stroke={INK} strokeWidth={2.2} />
        <polygon points="100,86 124,66 124,116 100,136" fill="#f0d27c" stroke={INK} strokeWidth={2.2} />
        <T x={50} y={164}>20cm</T>
        <T x={-8} y={118} anchor="end">10cm</T>
        <T x={134} y={80} anchor="start">10cm</T>
      </g>
      <T x={170} y={216}>かん → えんちゅう</T>
      <path d="M100 252v130a40 12 0 0 0 80 0v-130" fill="#dff1ff" stroke={INK} strokeWidth={2.2} />
      <ellipse cx={140} cy={252} rx={40} ry={12} fill="#f5fbff" stroke={INK} strokeWidth={2.2} />
      <line x1={140} y1={252} x2={180} y2={252} stroke={RED} strokeWidth={3} />
      <circle cx={140} cy={252} r={3.5} fill={RED} />
      <T x={192} y={246} anchor="start" color={RED}>はんけい</T>
      <T x={192} y={270} anchor="start" color={RED}>3cm</T>
      <path d="M214 290V382" stroke={BLUE} strokeWidth={3} />
      <path d="M208 298l6 -8l6 8M208 374l6 8l6 -8" fill="none" stroke={BLUE} strokeWidth={3} />
      <T x={226} y={330} anchor="start" color={BLUE}>たかさ</T>
      <T x={226} y={354} anchor="start" color={BLUE}>12cm</T>
    </Pict>
  );
}

export const S6 = {
  "taishou-sen": TaishouSen,
  "taishou-ten": TaishouTen,
  "taishou-sankaku": TaishouSankaku,
  "kake-seisuu": KakeSeisuu,
  "kake-menseki-1": KakeMenseki1,
  "kake-menseki-2": KakeMenseki2,
  "kake-yakubun": KakeYakubun,
  "wari-seisuu": WariSeisuu,
  "wari-tape": WariTape,
  "wari-gyaku": WariGyaku,
  "wari-ookiku": WariOokiku,
  "hi-supuun": HiSupuun,
  "hi-bai": HiBai,
  "hi-bai-x": HiBaiX,
  "hi-kantan": HiKantan,
  "hi-wakeru": HiWakeru,
  "kakudai-sankaku": KakudaiSankaku,
  "kakudai-dame": KakudaiDame,
  "shukushaku-chizu": Shukushaku,
  "kage-ki": KageTree,
  "en-narabe-8": EnNarabe8,
  "en-narabe-32": EnNarabe32,
  "en-shiki": EnShiki,
  "en-hanen": EnHanen,
  "kakuchu-tsumi": KakuchuTsumi,
  "kakuchu-enchu": KakuchuEnchu,
  "kakuchu-sankaku": KakuchuSankaku,
  "kakuchu-takasa": KakuchuTakasa,
  "hirei-graph-3": HireiGraph3,
  "hanpirei-rect": HanpireiRect,
  "hanpirei-graph": HanpireiGraph,
  "juukei-nin": JuukeiNin,
  "juukei-coin": JuukeiCoin,
  "kumi-abc": KumiAbc,
  "data-narabe": DataNarabe,
  "data-chuo-even": DataChuoEven,
  "data-saihin": DataSaihin,
  "data-kaikyu": DataKaikyu,
  "data-hashira": DataHashira,
  "data-hazure": DataHazure,
  "oyoso-shi": OyosoShi,
  "oyoso-sankaku-en": OyosoSankakuEn,
  "oyoso-hako": OyosoHako,
};
