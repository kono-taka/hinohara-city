"use client";

import { useState } from "react";
import Figure from "./Figure";
import type { Game } from "@/lib/manabi/types";

/*
 * あそんで まなぶ(ミニゲーム)。
 * 乱数は使わず、決めておいた順番で出題する(サーバーと画面の表示をそろえるため)。
 * 記録はどこにも送らない。
 */

/* ---------- 10を つくろう ---------- */
const MAKE10 = [7, 4, 9, 2, 6, 3, 8, 1, 5];

function Make10() {
  const [round, setRound] = useState(0);
  const [added, setAdded] = useState<number[]>([]);
  const [done, setDone] = useState(0);
  const base = MAKE10[round % MAKE10.length];
  const total = base + added.length;
  const cell = 52;

  const toggle = (i: number) => {
    if (i < base) return;
    setAdded((a) => (a.includes(i) ? a.filter((x) => x !== i) : [...a, i]));
  };
  const ok = total === 10;

  return (
    <div className="mn-game">
      <p>●が {base}こ あるよ。あいている ますを おして、10に しよう。</p>
      <svg viewBox={`0 0 ${cell * 5 + 8} ${cell * 2 + 8}`} width="100%" style={{ maxWidth: cell * 5 + 8 }} role="group" aria-label="10のわく">
        {Array.from({ length: 10 }, (_, i) => {
          const x = 4 + (i % 5) * cell;
          const y = 4 + Math.floor(i / 5) * cell;
          const isBase = i < base;
          const isAdded = added.includes(i);
          return (
            <g key={i} onClick={() => toggle(i)} style={{ cursor: isBase ? "default" : "pointer" }} role={isBase ? undefined : "button"} aria-label={isBase ? undefined : `ます${i + 1}`}>
              <rect x={x} y={y} width={cell} height={cell} fill="#fff" stroke="#333" strokeWidth={2} />
              {(isBase || isAdded) && <circle cx={x + cell / 2} cy={y + cell / 2} r={18} fill={isBase ? "#1a6e5a" : "#e08a3c"} />}
            </g>
          );
        })}
      </svg>
      <p className="mn-game-eq">
        {base} と {added.length} で {total}
      </p>
      {ok ? (
        <div>
          <div className="mn-res ok">◎ 10が できた! 10は {base}と {10 - base}</div>
          <button
            type="button"
            className="mn-btn"
            onClick={() => {
              setDone((d) => d + 1);
              setRound((r) => r + 1);
              setAdded([]);
            }}
          >
            つぎの もんだい
          </button>
        </div>
      ) : total > 10 ? (
        <div className="mn-res ng">10より おおいよ。おした ますを もういちど おすと けせるよ。</div>
      ) : null}
      <p className="mn-game-score">できた かず: {done}</p>
    </div>
  );
}

/* ---------- とけいを あわせよう ---------- */
const CLOCK_HALF: [number, number][] = [[3, 0], [7, 30], [12, 0], [5, 30], [9, 0], [1, 30]];
const CLOCK_MIN: [number, number][] = [[8, 20], [4, 45], [10, 5], [2, 35], [6, 50], [11, 15]];

function timeLabel(h: number, m: number) {
  if (m === 0) return `${h}じ`;
  if (m === 30) return `${h}じはん`;
  const last = m % 10;
  return `${h}じ ${m}${[1, 3, 4, 6, 8, 0].includes(last) ? "ぷん" : "ふん"}`;
}

function ClockGame({ minutes }: { minutes: boolean }) {
  const list = minutes ? CLOCK_MIN : CLOCK_HALF;
  const step = minutes ? 5 : 30;
  const [round, setRound] = useState(0);
  const [t, setT] = useState(0); // 0〜719 分(12じ0ふん から)
  const [done, setDone] = useState(0);
  const [th, tm] = list[round % list.length];
  const h = Math.floor(t / 60) === 0 ? 12 : Math.floor(t / 60);
  const m = t % 60;
  const ok = h === th && m === tm;
  const move = (d: number) => setT((v) => (v + d + 720) % 720);

  return (
    <div className="mn-game">
      <p>
        とけいを <strong style={{ fontSize: 24, color: "#1a6e5a" }}>{timeLabel(th, tm)}</strong> に あわせよう。
      </p>
      <div style={{ maxWidth: 200 }}>
        <Figure fig={{ k: "clock", h, m }} />
      </div>
      <div className="mn-choices">
        <button type="button" className="mn-choice" onClick={() => move(-60)}>みじかい はり ◀</button>
        <button type="button" className="mn-choice" onClick={() => move(60)}>▶ みじかい はり</button>
        <button type="button" className="mn-choice" onClick={() => move(-step)}>ながい はり ◀</button>
        <button type="button" className="mn-choice" onClick={() => move(step)}>▶ ながい はり</button>
      </div>
      {ok && (
        <div>
          <div className="mn-res ok">◎ ぴったり!</div>
          <button
            type="button"
            className="mn-btn"
            onClick={() => {
              setDone((d) => d + 1);
              setRound((r) => r + 1);
            }}
          >
            つぎの じかん
          </button>
        </div>
      )}
      <p className="mn-game-score">できた かず: {done}</p>
    </div>
  );
}

/* ---------- おみせやさん ---------- */
const SHOP: { name: string; icon: string; price: number }[] = [
  { name: "あめ", icon: "🍬", price: 3 },
  { name: "えんぴつ", icon: "✏️", price: 8 },
  { name: "おにぎり", icon: "🍙", price: 12 },
  { name: "ノート", icon: "📒", price: 17 },
  { name: "りんご", icon: "🍎", price: 25 },
  { name: "パン", icon: "🍞", price: 46 },
  { name: "ジュース", icon: "🧃", price: 68 },
  { name: "おべんとう", icon: "🍱", price: 95 },
];

function Shop({ max }: { max: number }) {
  const items = SHOP.filter((s) => s.price <= max);
  const [round, setRound] = useState(0);
  const [tens, setTens] = useState(0);
  const [ones, setOnes] = useState(0);
  const [done, setDone] = useState(0);
  const item = items[round % items.length];
  const paid = tens * 10 + ones;
  const ok = paid === item.price;
  const useTen = max > 10;

  return (
    <div className="mn-game">
      <p>
        {item.icon} {item.name}は <strong style={{ fontSize: 24, color: "#1a6e5a" }}>{item.price}えん</strong>。おかねを おして、ちょうど はらおう。
      </p>
      <div className="mn-choices">
        {useTen && (
          <button type="button" className="mn-coin ten" onClick={() => setTens((v) => Math.min(v + 1, 9))} aria-label="10えんを だす">
            10
          </button>
        )}
        <button type="button" className="mn-coin" onClick={() => setOnes((v) => Math.min(v + 1, 19))} aria-label="1えんを だす">
          1
        </button>
        <button type="button" className="mn-choice" onClick={() => { setTens(0); setOnes(0); }}>
          やりなおす
        </button>
      </div>
      <p className="mn-game-eq">
        {useTen ? `10えんが ${tens}まい、` : ""}1えんが {ones}まい → {paid}えん
      </p>
      {ok ? (
        <div>
          <div className="mn-res ok">◎ ちょうど! 「ありがとうございました」</div>
          <button
            type="button"
            className="mn-btn"
            onClick={() => {
              setDone((d) => d + 1);
              setRound((r) => r + 1);
              setTens(0);
              setOnes(0);
            }}
          >
            つぎの おかいもの
          </button>
        </div>
      ) : paid > item.price ? (
        <div className="mn-res ng">おおすぎるよ。「やりなおす」を おそう。</div>
      ) : null}
      {useTen && ones >= 10 && <p className="mn-hint">1えんが 10まいは、10えん 1まいと おなじだね。</p>}
      <p className="mn-game-score">かえた かず: {done}</p>
    </div>
  );
}

export default function GameBox({ game }: { game: Game }) {
  switch (game.kind) {
    case "make10": return <Make10 />;
    case "clock": return <ClockGame minutes={game.minutes} />;
    case "shop": return <Shop max={game.max} />;
  }
}
