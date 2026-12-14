import { characterInner } from "@/lib/hinopon/art";
import { byId } from "@/lib/hinopon/characters";
import { DISTRICTS } from "@/lib/manabi/machi";
import type { NakamaCard as Card } from "@/lib/manabi/nakama-card";
import { landmarkArt } from "./Machi";
import { bun, plain } from "./bun";
import "./nakama-card.css";

/*
 * なかまカード 1まい。上は まちの かくの 絵と なかま、下は なかまの ひとこと。
 * まだ もらって いない カードは かげだけ 見せ、「○○で ◯こ おえると もらえる」と 目あてを 出す。
 */
export default function NakamaCard({ card, got, isNew = false }: { card: Card; got: boolean; isNew?: boolean }) {
  const d = DISTRICTS[card.key];
  if (!d) return null;
  const name = byId(card.who).name;
  return (
    <div className={`nk ${got ? "got" : "lock"} ${isNew ? "new" : ""}`} style={{ ["--nk" as string]: d.color, ["--nk-deep" as string]: d.deep, ["--nk-soft" as string]: d.soft }}>
      <svg viewBox="0 0 120 96" aria-hidden="true">
        <rect width={120} height={96} fill={got ? "#dff1ff" : "#eceef4"} />
        <path d="M0 70c30-8 80-8 120 0v26H0z" fill={got ? d.soft : "#e2e4ec"} />
        {got && <circle cx={104} cy={16} r={7} fill="#ffe27a" />}
        <g transform="translate(34 84) scale(0.9)" opacity={got ? 1 : 0.25} style={got ? undefined : { filter: "grayscale(1)" }}>
          {landmarkArt(d.landmark, d)}
        </g>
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
