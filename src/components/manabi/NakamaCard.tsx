import { characterInner } from "@/lib/hinopon/art";
import { byId } from "@/lib/hinopon/characters";
import { DISTRICTS, pieceOf } from "@/lib/manabi/machi";
import type { NakamaCard as Card } from "@/lib/manabi/nakama-card";
import { landmarkArt, pieceArt } from "./Machi";
import { bun, plain } from "./bun";
import "./nakama-card.css";

/*
 * なかまカード 1まい。上は まちの かくの 絵と なかま、下は なかまの ひとこと。
 * まだ もらって いない カードは かげだけ 見せ、「○○で ◯こ おえると もらえる」と 目あてを 出す。
 * 2026-12-16 たか「カードに視覚的なバラエティがない。まちと一体感を」→ カードは その だんかいの まちの かくの 1まい絵:
 *   はじめ = あさ。たてものと もの 1つ / はんぶん = ひる。ものが 3つ / ぜんぶ = ゆうがたの おまつり。ものが 5つと はたかざり、金の ふち。
 *   ものは もくじの みちばたに たつ ものと 同じ(pieceOf の じゅん)。
 */
const SCENE = {
  1: { sky: ["#e7f5ff", "#fff6dc"], sun: { cx: 18, cy: 58, r: 8, fill: "#ffd27a" }, pieces: 1 },
  2: { sky: ["#9fd8ff", "#e4f5ff"], sun: { cx: 104, cy: 16, r: 7, fill: "#ffe27a" }, pieces: 3 },
  3: { sky: ["#ff9e7a", "#ffd9a8"], sun: { cx: 100, cy: 40, r: 10, fill: "#ffef9e" }, pieces: 5 },
} as const;
const SPOTS: [number, number][] = [[14, 93], [108, 93], [92, 90], [50, 94], [76, 94]];
export default function NakamaCard({ card, got, isNew = false }: { card: Card; got: boolean; isNew?: boolean }) {
  const d = DISTRICTS[card.key];
  if (!d) return null;
  const name = byId(card.who).name;
  const sc = SCENE[card.dankai];
  const sky = `nk-sky-${card.id.replace(/\W/g, "-")}`;
  return (
    <div className={`nk d${card.dankai} ${got ? "got" : "lock"} ${isNew ? "new" : ""}`} style={{ ["--nk" as string]: d.color, ["--nk-deep" as string]: d.deep, ["--nk-soft" as string]: d.soft }}>
      <svg viewBox="0 0 120 96" aria-hidden="true">
        <defs>
          <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={got ? sc.sky[0] : "#eceef4"} />
            <stop offset="1" stopColor={got ? sc.sky[1] : "#eceef4"} />
          </linearGradient>
        </defs>
        <rect width={120} height={96} fill={`url(#${sky})`} />
        {got && <circle {...sc.sun} />}
        {got && card.dankai === 2 && <path d="M20 22c2-4 8-4 10 0 3-1 6 1 5 3H18c-1-2 0-3 2-3zM70 12c2-3 7-3 9 0 3-1 5 1 4 3H68c-1-2 0-3 2-3z" fill="#fff" />}
        <path d="M0 70c30-8 80-8 120 0v26H0z" fill={got ? d.soft : "#e2e4ec"} />
        {got && card.dankai === 3 && (
          <g>
            <path d="M0 26Q60 44 120 26" fill="none" stroke={d.deep} strokeWidth={1} />
            {Array.from({ length: 9 }, (_, i) => {
              const x = 6 + i * 13.5;
              const y = 26 + Math.sin((x / 120) * Math.PI) * 9;
              return <path key={i} d={`M${x - 4} ${y}l4 7 4-7z`} fill={["#ff5a4e", "#ffd23f", "#3a5bff", "#14b8a6"][i % 4]} />;
            })}
          </g>
        )}
        <g transform="translate(34 84) scale(0.9)" opacity={got ? 1 : 0.25} style={got ? undefined : { filter: "grayscale(1)" }}>
          {landmarkArt(d.landmark, d)}
        </g>
        {got && SPOTS.slice(0, sc.pieces).map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(0.95)`}>{pieceArt(pieceOf(card.key, i), d.color, d.deep, i)}</g>
        ))}
        <g transform="translate(62 30) scale(1.2)" style={got ? undefined : { filter: "brightness(0)", opacity: 0.18 }} dangerouslySetInnerHTML={{ __html: characterInner(card.who, got ? card.face : "normal") }} />
        {/* だんかい(はじめ・はんぶん・ぜんぶ)は ほしの 数 */}
        {[0, 1, 2].map((i) => (
          <path key={i} transform={`translate(${12 + i * 14} 12)`} d="M0-6l1.8 3.8 4.1.5-3 2.8.8 4.1L0 3.2l-3.7 2 .8-4.1-3-2.8 4.1-.5z" fill={i < card.dankai ? (got ? "#ffc61a" : "#c9ccd8") : "#fff"} stroke={got ? d.deep : "#b4b8c8"} strokeWidth={1} strokeLinejoin="round" />
        ))}
        {!got && <text x={86} y={64} fontSize={22} fontWeight={900} fill="#9aa0b8" textAnchor="middle">?</text>}
      </svg>
      <div className="nk-body">
        <span className="nk-place">{d.place}<span className="mx-sr">({card.dankai === 3 ? "ぜんぶ" : card.dankai === 2 ? "はんぶん" : "はじめ"})</span></span>
        {got ? (
          <p>
            <span className="mx-sr">{plain(name)}: </span>
            {bun(card.line)}
          </p>
        ) : (
          <p className="nk-hint">{card.need}こ おえると もらえるよ</p>
        )}
      </div>
    </div>
  );
}
