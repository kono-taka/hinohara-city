"use client";

import { YomuGame } from "./Yomu";
import { useState } from "react";
import Figure from "./Figure";
import { Illust, type IllustName } from "./Illust";
import Burst from "./Burst";
import type { Game } from "@/lib/manabi/types";
import { Order, Sort, Rhythm, Keys, Mix, Pattern, Moves } from "./Games2";
import BeatGame from "./BeatGame";
import Coach from "./Coach";
import { Sugoroku, Tsumiki } from "./KazuGames";
import { Bus, Juu, Patto } from "./KazuGames2";
import { KazuMix } from "./KazuMix";
import { Hirosa, Mizu, Narabu, Narande, Tower, Wake } from "./KazuGames4";
import { Nagasa, Katachi, Tokei } from "./KazuGames3";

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
      <p>あおい まるが {base}こ あるよ。あいている ますを おして、10に しよう。</p>
      <svg viewBox={`0 0 ${cell * 5 + 8} ${cell * 2 + 8}`} width="100%" style={{ maxWidth: cell * 5 + 8 }} role="group" aria-label="10のわく">
        {Array.from({ length: 10 }, (_, i) => {
          const x = 4 + (i % 5) * cell;
          const y = 4 + Math.floor(i / 5) * cell;
          const isBase = i < base;
          const isAdded = added.includes(i);
          return (
            <g key={i} onClick={() => toggle(i)} style={{ cursor: isBase ? "var(--mx-cur, default)" : "var(--mx-cur-pointer, pointer)" }} role={isBase ? undefined : "button"} aria-label={isBase ? undefined : `ます${i + 1}`}>
              <rect x={x} y={y} width={cell} height={cell} fill="#fff" stroke="#1e2246" strokeWidth={2.5} />
              {isBase || isAdded ? (
                <circle className={isAdded ? "mx-drop" : undefined} cx={x + cell / 2} cy={y + cell / 2} r={17} fill={isBase ? "#3a5bff" : "#ff5a4e"} stroke="#1e2246" strokeWidth={2.5} />
              ) : (
                !ok && <circle className="mx-empty" cx={x + cell / 2} cy={y + cell / 2} r={15} fill="none" stroke="#c4c6d8" strokeWidth={2} strokeDasharray="4 5" />
              )}
            </g>
          );
        })}
      </svg>
      <p className="mn-game-eq">
        <b>{base}</b> と <b key={added.length}>{added.length}</b> で <b key={`t${total}`}>{total}</b>
      </p>
      {ok ? (
        <div>
          <div className="mn-res ok"><Burst />10が できた! 10は {base}と {10 - base}</div>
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
        とけいを <strong className="mn-target">{timeLabel(th, tm)}</strong> に あわせよう。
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
          <div className="mn-res ok"><Burst />ぴったり!</div>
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
const SHOP: { name: string; icon: IllustName; price: number }[] = [
  { name: "あめ", icon: "candy", price: 3 },
  { name: "えんぴつ", icon: "pencil", price: 8 },
  { name: "おにぎり", icon: "onigiri", price: 12 },
  { name: "ノート", icon: "notebook", price: 17 },
  { name: "りんご", icon: "apple", price: 25 },
  { name: "パン", icon: "bread", price: 46 },
  { name: "ジュース", icon: "juice", price: 68 },
  { name: "おべんとう", icon: "bento", price: 95 },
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
      <div className="mn-shop-item" key={round}>
        <div className="mn-shop-pic"><Illust name={item.icon} size={72} label={item.name} /></div>
        <div>
          <div className="mn-shop-name">{item.name}</div>
          <div className="mn-shop-price">{item.price}<small>えん</small></div>
        </div>
      </div>
      <p>おかねを おして、ちょうど はらおう。</p>
      <div className="mn-choices">
        {useTen && (
          <button type="button" className="mn-coin ten" onClick={() => setTens((v) => Math.min(v + 1, 9))} aria-label="10えんを だす">
            10<small>えん</small>
          </button>
        )}
        <button type="button" className="mn-coin" onClick={() => setOnes((v) => Math.min(v + 1, 19))} aria-label="1えんを だす">
          1<small>えん</small>
        </button>
        <button type="button" className="mn-choice" onClick={() => { setTens(0); setOnes(0); }}>
          やりなおす
        </button>
      </div>
      <p className="mn-game-eq">
        {useTen ? <>10えんが <b key={`t${tens}`}>{tens}</b>まい、</> : null}1えんが <b key={`o${ones}`}>{ones}</b>まい → <b key={`p${paid}`}>{paid}</b>えん
      </p>
      {ok ? (
        <div>
          <div className="mn-res ok"><Burst />ちょうど! 「ありがとうございました」</div>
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
    case "sugoroku": return <Sugoroku max={game.max} />;
    case "tsumiki": return <Tsumiki />;
    case "bus": return <Bus mode={game.mode} />;
    case "juu": return <Juu />;
    case "patto": return <Patto max={game.max} />;
    case "nagasa": return <Nagasa />;
    case "katachi": return <Katachi />;
    case "narabu": return <Narabu />;
    case "wake": return <Wake />;
    case "mizu": return <Mizu />;
    case "hirosa": return <Hirosa />;
    case "tower": return <Tower />;
    case "narande": return <Narande />;
    case "kazumix": return <KazuMix />;
    case "yomu": return <YomuGame id={game.id} />;
    case "tokei": return <Tokei minutes={game.minutes} />;
    case "clock": return <ClockGame minutes={game.minutes} />;
    case "shop": return <Shop max={game.max} />;
    case "order": return <Order rounds={game.rounds} />;
    case "sort": return <Sort prompt={game.prompt} groups={game.groups} items={game.items} />;
    case "rhythm": return <Rhythm patterns={game.patterns} />;
    case "keys": return <Keys tunes={game.tunes} />;
    case "mix": return <Mix />;
    case "pattern": return <Pattern />;
    case "moves": return <Moves cards={game.cards} />;
    case "beatgame": return <BeatGame songs={game.songs} />;
    case "coach": return <Coach motion={game.motion} title={game.title} tips={game.tips} sec={game.sec} safety={game.safety} />;
  }
}
