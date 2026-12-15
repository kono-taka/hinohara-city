"use client";

import { useEffect, useRef, useState } from "react";
import TalkIcon from "./TalkIcon";
import type { CharacterId, Face } from "@/lib/hinopon/art";
import { bun } from "./bun";

/*
 * 人の 体の つくりと はたらき(6年 理科)を、体の 図で 見る。1つの 図で 新しい ことは 1つ(編纂方針 0)。
 * kokyu  = 息を すう・はく(はいで 酸素を とり入れ、二酸化炭素を 出す)
 * shouka = 食べ物の 通り道を 1つずつ たどる(消化と 吸収)
 * junkan = 心臓を 動かすと、血液が はい と 全身を めぐる
 * zouki  = 臓器を えらんで、場所と はたらきを 見る(まとめ)
 * うごきは ボタンを おした ときだけ。動きを へらす 設定では 動かさない。
 */

const INK = "#1e2246";
const SKIN = "#fde9dc";
const RED = "#e0414f";
const BLUE = "#3a6bff";

function Line({ who, face = "normal", children }: { who: CharacterId; face?: Face; children: string }) {
  return (
    <p className="pl-say" aria-live="polite">
      <TalkIcon key={`${who}${face}${children.length}`} id={who} face={face} size={40} />
      <span>{bun(children)}</span>
    </p>
  );
}

type Organ = "hai" | "shinzou" | "i" | "shouchou" | "daichou" | "kanzou" | "jinzou" | "shokudou" | "kuchi";

/** 臓器の 形(viewBox 0 0 220 320) */
const SHAPE: Record<Organ, { el: React.ReactNode; label: [number, number]; name: string }> = {
  kuchi: { el: <path d="M100 52Q110 60 120 52" fill="none" stroke="#c0392b" strokeWidth={3} strokeLinecap="round" />, label: [134, 50], name: "口" },
  shokudou: { el: <path d="M110 62L111 150Q112 166 122 176" fill="none" stroke="#e39a86" strokeWidth={6} strokeLinecap="round" />, label: [62, 100], name: "食道" },
  hai: {
    el: (
      <g fill="#f5a9b8" stroke={INK} strokeWidth={1.8}>
        <path d="M104 96Q80 92 66 112Q58 140 62 166Q80 170 102 158Z" />
        <path d="M116 96Q140 92 154 112Q162 140 158 166Q140 170 118 158Z" />
        <path d="M110 70V96M110 96L102 106M110 96L118 106" fill="none" stroke="#c97b8b" strokeWidth={4} strokeLinecap="round" />
      </g>
    ),
    label: [164, 118],
    name: "はい",
  },
  shinzou: { el: <path d="M120 140C114 130 100 132 102 144C104 154 116 160 122 168C128 160 140 154 140 144C140 132 126 130 120 140Z" fill={RED} stroke={INK} strokeWidth={1.8} />, label: [144, 160], name: "心臓" },
  kanzou: { el: <path d="M62 174Q96 164 122 174Q114 198 72 196Q60 190 62 174Z" fill="#9c4a3a" stroke={INK} strokeWidth={1.8} />, label: [16, 184], name: "かん臓" },
  i: { el: <path d="M120 176Q150 166 156 186Q156 206 130 204Q122 202 120 194Q134 192 132 184Q126 180 120 176Z" fill="#f0a070" stroke={INK} strokeWidth={1.8} />, label: [160, 196], name: "胃" },
  jinzou: {
    el: (
      <g fill="#b5523f" stroke={INK} strokeWidth={1.5}>
        <ellipse cx={62} cy={214} rx={7} ry={11} />
        <ellipse cx={158} cy={214} rx={7} ry={11} />
      </g>
    ),
    label: [168, 226],
    name: "じん臓",
  },
  daichou: { el: <path d="M78 278V220H142V278H120V300" fill="none" stroke="#c98a5a" strokeWidth={10} strokeLinejoin="round" />, label: [154, 262], name: "大腸" },
  shouchou: { el: <path d="M128 206C96 214 134 228 92 236S136 248 94 258S132 270 84 276" fill="none" stroke="#f6c08a" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />, label: [16, 250], name: "小腸" },
};
/** 名前の 線が 指す 場所(名前が 体の 外に 出る 臓器) */
const LEAD: Partial<Record<Organ, [number, number]>> = { hai: [150, 128] };
/** かさねる 順(うしろ → まえ) */
const ORDER: Organ[] = ["jinzou", "shokudou", "hai", "shinzou", "kanzou", "i", "daichou", "shouchou", "kuchi"];

function Body({ show, hi, children, label, grow, names }: { show: Organ[]; hi?: Organ | null; children?: React.ReactNode; label: string; /** はいの 大きさ(息) */ grow?: number; /** いつも 名前を 出す 臓器(絵の どこが 何かを わかる ように) */ names?: Organ[] }) {
  return (
    <svg viewBox="0 0 220 320" width="100%" style={{ maxWidth: 300 }} role="img" aria-label={label}>
      <circle cx={110} cy={36} r={26} fill={SKIN} stroke={INK} strokeWidth={2} />
      <path d="M98 60V72Q62 76 50 98L46 314H174L170 98Q158 76 122 72V60" fill={SKIN} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      {ORDER.filter((o) => show.includes(o)).map((o) => (
        <g key={o} className="pl-kd-organ" style={{ opacity: hi && hi !== o ? 0.3 : 1, transformOrigin: "110px 132px", transform: o === "hai" && grow ? `scale(${grow})` : undefined }}>{SHAPE[o].el}</g>
      ))}
      {Object.entries(LEAD).filter(([o]) => (names ?? []).includes(o as Organ) || hi === o).map(([o, to]) => (
        <line key={`l-${o}`} x1={SHAPE[o as Organ].label[0] - 2} y1={SHAPE[o as Organ].label[1] - 5} x2={to[0]} y2={to[1]} stroke={INK} strokeWidth={1.5} />
      ))}
      {(names ?? []).filter((o) => o !== hi).map((o) => (
        <text key={`n-${o}`} x={SHAPE[o].label[0]} y={SHAPE[o].label[1]} fontSize={14} fontWeight={900} fill={INK} stroke="#fff" strokeWidth={4} paintOrder="stroke">{SHAPE[o].name}</text>
      ))}
      {hi && (
        <text key={hi} className="pl-pop" x={SHAPE[hi].label[0]} y={SHAPE[hi].label[1]} fontSize={15} fontWeight={900} fill={INK} stroke="#fff" strokeWidth={4} paintOrder="stroke">{SHAPE[hi].name}</text>
      )}
      {children}
    </svg>
  );
}

/* ---------- 呼吸 ---------- */
const IKI = {
  suu: { o2: 21, co2: "0.04" },
  haku: { o2: 17, co2: "4" },
};

/** すう空気と はいた息の ちがいを ぼうで くらべる */
function KokyuBars({ tried }: { tried: Set<string> }) {
  const rows = [
    { name: "さんそ", scale: 25, vals: { suu: 21, haku: 17 }, unit: "%" },
    { name: "にさんかたんそ", scale: 5, vals: { suu: 0.04, haku: 4 }, unit: "%" },
  ];
  return (
    <svg viewBox="0 0 320 150" width="100%" style={{ maxWidth: 340 }} role="img" aria-label="すう空気と はいた息の ぼうグラフ。酸素は 21%から 17%へ へり、二酸化炭素は 0.04%から 4%へ ふえる。">
      {rows.map((r, ri) => {
        const y0 = ri * 76 + 4;
        return (
          <g key={r.name}>
            <text x={4} y={y0 + 16} fontSize={15} fontWeight={900} fill={INK}>{r.name}</text>
            {(["suu", "haku"] as const).map((k, ki) => {
              if (!tried.has(k)) return null;
              const v = r.vals[k];
              const w = Math.max(3, (v / r.scale) * 150);
              return (
                <g key={k}>
                  <text x={4} y={y0 + 38 + ki * 20} fontSize={14} fontWeight={800} fill={INK}>{k === "suu" ? "すう" : "はく"}</text>
                  <rect x={50} y={y0 + 25 + ki * 20} width={w} height={14} rx={3} fill={r.name === "さんそ" ? BLUE : "#8e6bd8"} />
                  <text x={56 + w} y={y0 + 37 + ki * 20} fontSize={14} fontWeight={900} fill={INK}>{`${v}${r.unit}`}</text>
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}

function KokyuPlay() {
  const [iki, setIki] = useState<"suu" | "haku" | null>(null);
  const [n, setN] = useState(0);
  const [both, setBoth] = useState<Set<string>>(new Set());
  const go = (k: "suu" | "haku") => { setIki(k); setN((v) => v + 1); setBoth((s) => new Set(s).add(k)); };
  return (
    <div className="pl">
      <Body show={["hai"]} names={["hai"]} hi={iki ? "hai" : null} label={iki === "suu" ? "息を すって、はいが ふくらむ" : iki === "haku" ? "息を はいて、はいが ちぢむ" : "体の 中の はい"} grow={iki === "suu" ? 1.1 : iki === "haku" ? 0.94 : 1}>
        <text x={118} y={84} fontSize={14} fontWeight={900} fill={INK} stroke="#fff" strokeWidth={4} paintOrder="stroke">きかん</text>
        {iki && (
          <g key={`a${n}`} className="pl-pop">
            {iki === "suu" ? (
              <>
                <path className="pl-ns-air" d="M200 6H130Q112 6 112 30" fill="none" stroke={BLUE} strokeWidth={4} strokeLinecap="round" />
                <text x={136} y={22} fontSize={12} fontWeight={800} fill={BLUE}>酸素が多い</text>
              </>
            ) : (
              <>
                <path className="pl-ns-air" d="M112 30Q112 6 130 6H200" fill="none" stroke="#8e6bd8" strokeWidth={4} strokeLinecap="round" />
                <text x={136} y={22} fontSize={12} fontWeight={800} fill="#8e6bd8">二酸化炭素がふえた</text>
              </>
            )}
          </g>
        )}
      </Body>
      <div className="pl-ctrl" role="group" aria-label="息">
        <button type="button" className={`pl-btn wide pl-ts-pick${iki === "suu" ? " on" : ""}`} onClick={() => go("suu")}>{bun("息{いき}をすう")}</button>
        <button type="button" className={`pl-btn wide pl-ts-pick${iki === "haku" ? " on" : ""}`} onClick={() => go("haku")}>{bun("息{いき}をはく")}</button>
      </div>
      {iki && <KokyuBars tried={both} />}
      {iki && <p className="pl-sub">{`${iki === "suu" ? "すう空気" : "はいた息"}: 酸素 約${IKI[iki].o2}% / 二酸化炭素 約${IKI[iki].co2}%`}</p>}
      {!iki ? (
        <Line who="harasensei">{`すう空気{くうき}とはいた息{いき}では、何{なに}がちがうかな。両方{りょうほう}ためしてみよう。`}</Line>
      ) : both.size < 2 ? (
        <Line who="noppy" face="think">{iki === "suu" ? `はいがふくらんだ。空気{くうき}が入{はい}ってきたよ。` : `はいた息{いき}は、酸素{さんそ}がへって、二酸化炭素{にさんかたんそ}がふえている。`}</Line>
      ) : (
        <Line who="harasensei">{`はいで、空気{くうき}の中{なか}の酸素{さんそ}を血液{けつえき}に取{と}り入{い}れ、二酸化炭素{にさんかたんそ}を出{だ}している。これが呼吸{こきゅう}。`}</Line>
      )}
    </div>
  );
}

/* ---------- 消化と 吸収 ---------- */
const MICHI: { o: Organ; at: [number, number]; text: string }[] = [
  { o: "kuchi", at: [110, 52], text: "ごはんを 口{くち}に入{い}れて、かむ。" },
  { o: "shokudou", at: [111, 112], text: "食道{しょくどう}を通{とお}って、胃{い}へ送{おく}られる。" },
  { o: "i", at: [138, 188], text: "胃{い}に とどく。" },
  { o: "shouchou", at: [112, 242], text: "小腸{しょうちょう}を通{とお}る。くねくね曲{ま}がった、長{なが}い管{くだ}だよ。" },
  { o: "daichou", at: [142, 246], text: "大腸{だいちょう}を通{とお}る。" },
  { o: "daichou", at: [120, 300], text: "のこったものは、こう門{もん}から外{そと}に出{で}る。" },
];

function ShoukaPlay() {
  const [i, setI] = useState(-1);
  const cur = i >= 0 ? MICHI[i] : null;
  const end = i === MICHI.length - 1;
  return (
    <div className="pl">
      <Body show={["shokudou", "i", "daichou", "shouchou", "kuchi"]} names={["kuchi", "shokudou", "i", "shouchou", "daichou"]} hi={cur?.o ?? null} label={cur ? `食べ物が ${SHAPE[cur.o].name}に ある` : "食べ物の 通り道"}>
        <line x1={118} y1={304} x2={140} y2={314} stroke={INK} strokeWidth={1.5} />
        <text x={142} y={318} fontSize={14} fontWeight={900} fill={INK} stroke="#fff" strokeWidth={4} paintOrder="stroke">こう門</text>
        {cur && (
          <g className="pl-kd-food" style={{ transform: `translate(${cur.at[0]}px, ${cur.at[1]}px)` }}>
            <circle r={7} fill="#fff7c2" stroke={INK} strokeWidth={2} />
          </g>
        )}
      </Body>
      <div className="pl-ctrl">
        {!end ? (
          <button type="button" className="pl-btn wide" onClick={() => setI((v) => v + 1)}>{i < 0 ? "ごはんを食べる" : "先へ進める"}</button>
        ) : (
          <button type="button" className="pl-btn wide ghost" onClick={() => setI(-1)}>はじめから</button>
        )}
      </div>
      {!cur ? (
        <Line who="harasensei">{`口{くち}から入{はい}ったごはんは、どこを通{とお}るのかな。たどってみよう。`}</Line>
      ) : end ? (
        <Line who="harasensei">{`口{くち}から こう門{もん}まで、1本{ぽん}の管{くだ}でつながっているね。`}</Line>
      ) : (
        <Line who="noppy" face="think">{cur.text}</Line>
      )}
    </div>
  );
}

/* ---------- 血液の じゅんかん ---------- */
const PATHS = [
  { d: "M96 138C64 120 64 84 92 68", c: BLUE },
  { d: "M128 68C156 84 156 120 124 138", c: RED },
  { d: "M124 172C156 192 156 230 128 250", c: RED },
  { d: "M92 250C64 230 64 192 96 172", c: BLUE },
];

function JunkanPlay() {
  const [on, setOn] = useState(false);
  const [long, setLong] = useState(false);
  const [still, setStill] = useState(false);
  const t = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(t.current), []);
  const start = () => {
    setOn(true);
    setStill(!!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
    window.clearTimeout(t.current);
    t.current = window.setTimeout(() => setLong(true), 4500);
  };
  return (
    <div className="pl">
      <svg viewBox="0 0 220 300" width="100%" style={{ maxWidth: 300 }} role="img" aria-label="心臓から はい と 全身へ 血液が めぐる 図">
        <defs>
          <marker id="kd-ar-r" viewBox="0 0 10 10" refX={6} refY={5} markerWidth={5} markerHeight={5} orient="auto"><path d="M0 0L10 5L0 10Z" fill={RED} /></marker>
          <marker id="kd-ar-b" viewBox="0 0 10 10" refX={6} refY={5} markerWidth={5} markerHeight={5} orient="auto"><path d="M0 0L10 5L0 10Z" fill={BLUE} /></marker>
        </defs>
        {/* はい */}
        <rect x={72} y={20} width={76} height={48} rx={16} fill="#f5a9b8" stroke={INK} strokeWidth={2} />
        <text x={110} y={50} textAnchor="middle" fontSize={16} fontWeight={900} fill={INK}>はい</text>
        {/* 全身 */}
        <rect x={56} y={250} width={108} height={44} rx={14} fill={SKIN} stroke={INK} strokeWidth={2} />
        <text x={110} y={277} textAnchor="middle" fontSize={15} fontWeight={900} fill={INK}>全身</text>
        {PATHS.map((p, i) => (
          <path key={i} d={p.d} fill="none" stroke={p.c} strokeWidth={5} strokeLinecap="round" markerEnd={`url(#kd-ar-${p.c === RED ? "r" : "b"})`} opacity={0.85} />
        ))}
        {on && !still &&
          PATHS.flatMap((p, i) =>
            [0, 1, 2].map((k) => (
              <circle key={`${i}${k}`} r={5} fill={p.c} stroke="#fff" strokeWidth={1.5} className="pl-kd-flow">
                <animateMotion dur="2.4s" repeatCount="indefinite" begin={`-${(k * 0.8 + i * 0.6) % 2.4}s`} path={p.d} />
              </circle>
            )),
          )}
        {/* 心臓 */}
        <g className={on ? "pl-kd-beat" : undefined} style={{ transformOrigin: "110px 156px" }}>
          <path d="M110 146C102 132 80 134 82 152C84 166 102 176 110 186C118 176 136 166 138 152C140 134 118 132 110 146Z" fill={RED} stroke={INK} strokeWidth={2} />
          <text x={110} y={166} textAnchor="middle" fontSize={13} fontWeight={900} fill="#fff">心臓</text>
        </g>
      </svg>
      <p className="pl-sub">本当の血は、どちらも赤。わかりやすく色を分けたよ(赤=酸素が多い、青=二酸化炭素が多い)</p>
      <div className="pl-ctrl">
        {!on ? (
          <button type="button" className="pl-btn wide" onClick={start}>{bun("心臓{しんぞう}を動{うご}かす")}</button>
        ) : (
          <button type="button" className="pl-btn wide ghost" onClick={() => { setOn(false); setLong(false); window.clearTimeout(t.current); }}>止める</button>
        )}
      </div>
      {!on ? (
        <Line who="harasensei">{`心臓{しんぞう}を動{うご}かすと、血液{けつえき}はどんな道{みち}をめぐるかな。`}</Line>
      ) : !long ? (
        <Line who="noppy" face="surprise">{`はいで酸素{さんそ}を受{う}け取{と}った血液{けつえき}が、心臓{しんぞう}から全身{ぜんしん}へ送{おく}られていく!`}</Line>
      ) : (
        <Line who="harasensei">{`全身{ぜんしん}で酸素{さんそ}と養分{ようぶん}をわたし、二酸化炭素{にさんかたんそ}などを受{う}け取{と}って、心臓{しんぞう}にもどる。`}</Line>
      )}
    </div>
  );
}

/* ---------- 臓器の 場所と はたらき ---------- */
const ZOUKI: { o: Organ; name: string; text: string }[] = [
  { o: "hai", name: "はい", text: "空気{くうき}の中{なか}の酸素{さんそ}を取{と}り入{い}れ、二酸化炭素{にさんかたんそ}を出{だ}す。" },
  { o: "shinzou", name: "心臓{しんぞう}", text: "ポンプのように、血液{けつえき}を全身{ぜんしん}に送{おく}り出{だ}す。" },
  { o: "i", name: "胃{い}", text: "胃液{いえき}で、食{た}べ物{もの}を消化{しょうか}する。" },
  { o: "shouchou", name: "小腸{しょうちょう}", text: "消化{しょうか}された養分{ようぶん}を吸収{きゅうしゅう}する。" },
  { o: "daichou", name: "大腸{だいちょう}", text: "水分{すいぶん}を吸収{きゅうしゅう}する。" },
];

function ZoukiPlay() {
  const [o, setO] = useState<Organ | null>(null);
  const cur = ZOUKI.find((z) => z.o === o);
  return (
    <div className="pl">
      <Body show={["shokudou", "hai", "shinzou", "i", "daichou", "shouchou"]} names={["hai", "shinzou", "i", "shouchou", "daichou"]} hi={o} label={cur ? `${SHAPE[cur.o].name}の 場所` : "体の 中の 臓器"} />
      <div className="pl-ctrl" role="group" aria-label="臓器を えらぶ">
        {ZOUKI.map((z) => (
          <button key={z.o} type="button" className={`pl-btn pl-ts-pick${o === z.o ? " on" : ""}`} aria-pressed={o === z.o} onClick={() => setO(z.o)}>{bun(z.name)}</button>
        ))}
      </div>
      {!cur ? (
        <Line who="harasensei">{`体{からだ}の中{なか}の臓器{ぞうき}を、1つずつ見{み}てみよう。`}</Line>
      ) : (
        <Line who="noppy" face="think">{`${cur.name}は、${cur.text}`}</Line>
      )}
    </div>
  );
}

export default function Karada({ mode }: { mode: "kokyu" | "shouka" | "junkan" | "zouki" }) {
  if (mode === "kokyu") return <KokyuPlay />;
  if (mode === "shouka") return <ShoukaPlay />;
  if (mode === "junkan") return <JunkanPlay />;
  return <ZoukiPlay />;
}
