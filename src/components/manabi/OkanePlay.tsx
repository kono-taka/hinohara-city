"use client";

import { useState } from "react";
import TalkIcon from "./TalkIcon";
import { Illust, type IllustName } from "./Illust";
import type { CharacterId, Face } from "@/lib/hinopon/art";
import { bun } from "./bun";

/*
 * 3つの力 おかね・しゃかい の さわって ためす 図(Play の なかま)。
 * どれも 新しい 考え方は 1つだけ: かいもの=のこりが へる・たりないと 買えない、ちょきん=ためると とどく、
 * ぎんこう=あずけると ふえる、ひよう=もうけから はらう、ねだん=とれた 量と 買いたい 人で 動く。
 * 数は たとえばの 数(本当の 金利や 相場では ない)。
 */

function Line({ who, face = "normal", children }: { who: CharacterId; face?: Face; children: string }) {
  return (
    <p className="pl-say" aria-live="polite">
      <TalkIcon key={`${face}-${children.length}`} id={who} face={face} size={40} />
      <span>{bun(children)}</span>
    </p>
  );
}

/* ---------- かいもの: さいふの お金で かごに 入れる ---------- */
export function KaimonoPlay({ money, items }: { money: number; items: { name: string; icon: IllustName; price: number }[] }) {
  const [cart, setCart] = useState<number[]>([]);
  const [miss, setMiss] = useState<number | null>(null);
  const used = cart.reduce((s, i) => s + items[i].price, 0);
  const left = money - used;
  const tap = (i: number) => {
    if (cart.includes(i)) { setCart(cart.filter((x) => x !== i)); setMiss(null); return; }
    if (items[i].price > left) { setMiss(i); return; }
    setCart([...cart, i]);
    setMiss(null);
  };
  return (
    <div className="pl">
      <div className="pl-wallet" aria-live="polite">
        <span>さいふ {money}円</span>
        <b>のこり {left}円</b>
      </div>
      <div className="pl-shelf">
        {items.map((it, i) => (
          <button key={it.name} type="button" className={`pl-goods${cart.includes(i) ? " in" : ""}${miss === i ? " miss" : ""}`} aria-pressed={cart.includes(i)} onClick={() => tap(i)}>
            <Illust name={it.icon} size={44} />
            <span>{it.name}</span>
            <b>{it.price}円</b>
          </button>
        ))}
      </div>
      <div className="pl-cart" aria-label={`かごの 中: ${cart.map((i) => items[i].name).join("、") || "なし"}`}>
        <small>かご</small>
        {cart.length ? cart.map((i) => <Illust key={i} name={items[i].icon} size={32} />) : <span>まだ からっぽ</span>}
      </div>
      {miss !== null ? (
        <Line who="noppy" face="worried">{`${items[miss].name}は ${items[miss].price}円。のこりは ${left}円。お金{かね}が たりない!`}</Line>
      ) : cart.length ? (
        <Line who="harasensei">{"かごに 入{い}れた 分{ぶん}だけ、のこりの お金{かね}が へるよ。もう いちど おすと もどせる。"}</Line>
      ) : (
        <Line who="harasensei">{"かいたい 物{もの}を おして、かごに 入{い}れて みよう。"}</Line>
      )}
    </div>
  );
}

/* ---------- ちょきん: ためると とどく ---------- */
export function ChokinPlay({ per, goal }: { per: number; goal: { name: string; icon: IllustName; price: number } }) {
  const [n, setN] = useState(0);
  const total = n * per;
  const reach = total >= goal.price;
  const coins = Math.min(Math.round(total / 10), 30);
  return (
    <div className="pl">
      <div className="pl-goal">
        <Illust name={goal.icon} size={48} />
        <span>{goal.name} {goal.price}円</span>
      </div>
      <div className="pl-coins" role="img" aria-label={`ためた お金 ${total}円`}>
        {Array.from({ length: coins }, (_, i) => <span key={i} className="pl-pop"><Illust name="coin10" size={28} /></span>)}
      </div>
      <div className="pl-meter" aria-hidden="true"><span style={{ width: `${Math.min(100, (total / goal.price) * 100)}%` }} /></div>
      <p className="pl-eq"><b>ためた お金 {total}円</b></p>
      <div className="pl-ctrl">
        <button type="button" className="pl-btn wide" onClick={() => setN(n + 1)} disabled={reach}>{`1しゅうかん たつ(+${per}円)`}</button>
        <button type="button" className="pl-btn wide ghost" onClick={() => setN(0)} disabled={n === 0}>はじめから</button>
      </div>
      {reach ? (
        <Line who="hinopon" face="proud">{`${n}しゅうかんで ${goal.name}に とどいたぽん!`}</Line>
      ) : n === 0 ? (
        <Line who="harasensei">{`まいしゅう ${per}円ずつ、つかわずに とっておくよ。ボタンを おして みよう。`}</Line>
      ) : (
        <Line who="harasensei">{"まいしゅう 入{い}れると、少{すこ}しずつ たまって いくね。"}</Line>
      )}
    </div>
  );
}

/* ---------- ぎんこうに あずける: 1年ごとに 少し ふえる ---------- */
export function GinkoPlay({ start, rate, years = 5 }: { start: number; rate: number; years?: number }) {
  const [y, setY] = useState(0);
  const amounts = [start];
  for (let i = 1; i <= years; i++) amounts.push(amounts[i - 1] + Math.floor((amounts[i - 1] * rate) / 100));
  const gain = amounts[y] - start;
  return (
    <div className="pl">
      <table className="pl-table">
        <thead><tr><th>あずけて</th><th>お金</th><th>ふえた 分</th></tr></thead>
        <tbody>
          {amounts.slice(0, y + 1).map((a, i) => (
            <tr key={i} className={i === y ? "on" : undefined}>
              <td>{i === 0 ? "はじめ" : `${i}年`}</td>
              <td>{a.toLocaleString()}円</td>
              <td>{i === 0 ? "" : `+${(a - amounts[i - 1]).toLocaleString()}円`}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="pl-ctrl">
        <button type="button" className="pl-btn wide" onClick={() => setY(y + 1)} disabled={y >= years}>1年 たつ</button>
        <button type="button" className="pl-btn wide ghost" onClick={() => setY(0)} disabled={y === 0}>はじめから</button>
      </div>
      {y === 0 ? (
        <Line who="harasensei">{`${start.toLocaleString()}円を銀行{ぎんこう}にあずけたよ。1年{ねん}たつと、どうなるかな。`}</Line>
      ) : (
        <Line who="harasensei">{`あずけたお金{かね}が、${gain.toLocaleString()}円{えん}ふえたね。ふえた分{ぶん}を「利息{りそく}」というよ。`}</Line>
      )}
    </div>
  );
}

/* ---------- かかる お金: もうけから はらう ---------- */
export function HiyouPlay({ gain, costs }: { gain: number; costs: { name: string; yen: number }[] }) {
  const [paid, setPaid] = useState<boolean[]>(costs.map(() => false));
  const out = costs.reduce((s, c, i) => s + (paid[i] ? c.yen : 0), 0);
  const left = gain - out;
  const pct = (n: number) => `${(n / gain) * 100}%`;
  return (
    <div className="pl">
      <div className="pl-tape" role="img" aria-label={`もうけ ${gain}円のうち、はらった お金 ${out}円、のこり ${left}円`}>
        <div className="pl-tape-row">
          <small>1日のもうけ {gain}円</small>
          <div className="pl-tape-bar">
            {costs.map((c, i) => paid[i] && <span key={c.name} className="buy" style={{ width: pct(c.yen) }}>{c.yen / gain >= 0.18 && `${c.name}`}</span>)}
            <span className="gain" style={{ width: pct(left) }}>{left / gain >= 0.15 && `のこり ${left}円`}</span>
          </div>
        </div>
      </div>
      {paid.every(Boolean) ? (
        <Line who="noppy" face="surprise">{`もうけが ${gain}円でも、はらったら のこりは ${left}円だけ!`}</Line>
      ) : (
        <Line who="harasensei">{"下{した}のボタンをおして、もうけから1つずつ払{はら}ってみよう。"}</Line>
      )}
      <div className="pl-ctrl">
        {costs.map((c, i) => (
          <button key={c.name} type="button" className="pl-btn wide" aria-pressed={paid[i]} onClick={() => setPaid(paid.map((p, j) => (j === i ? !p : p)))}>
            {paid[i] ? `${c.name} ${c.yen}円 はらった` : `${c.name} ${c.yen}円を はらう`}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------- ねだんの きまり方: とれた 量 × 買いたい 人 ---------- */
const LEVEL = ["少ない", "ふつう", "多い"] as const;
function Pick({ label, v, set }: { label: string; v: number; set: (n: number) => void }) {
  return (
    <div className="pl-pick" role="group" aria-label={label}>
      <span>{label}</span>
      <span className="row">
        {LEVEL.map((t, i) => <button key={t} type="button" className="pl-btn wide" aria-pressed={v === i} onClick={() => set(i)}>{t}</button>)}
      </span>
    </div>
  );
}
export function NedanPlay({ item, icon, base }: { item: string; icon: IllustName; base: number }) {
  const [s, setS] = useState(1); // とれた 量
  const [d, setD] = useState(1); // 買いたい 人
  const price = Math.round((base * [1.6, 1, 0.6][s] * [0.7, 1, 1.4][d]) / 10) * 10;
  const say =
    s === d ? `とれた量{りょう}と買{か}いたい人{ひと}がつりあっているので、値段{ねだん}は${price}円{えん}。`
    : s > d ? `${item}が買{か}いたい人{ひと}より多{おお}い。売{う}れ残{のこ}らないように、値段{ねだん}を下{さ}げる。`
    : `${item}が買{か}いたい人{ひと}より少{すく}ない。高{たか}くても買{か}う人{ひと}がいるので、値段{ねだん}が上{あ}がる。`;
  return (
    <div className="pl">
      <div className="pl-nedan" role="img" aria-label={`とれた ${item}: ${LEVEL[s]}、買いたい人: ${LEVEL[d]}、ねだん ${price}円`}>
        <div className="row">{Array.from({ length: [3, 6, 10][s] }, (_, i) => <Illust key={i} name={icon} size={30} />)}</div>
        <div className="row">{Array.from({ length: [3, 6, 10][d] }, (_, i) => <Illust key={i} name={i % 2 ? "boy" : "girl"} size={30} />)}</div>
        <b className="pl-tag">{item} 1こ {price}円</b>
      </div>
      <Pick label={`とれた ${item}`} v={s} set={setS} />
      <Pick label="買いたい 人" v={d} set={setD} />
      <Line who="harasensei">{say}</Line>
    </div>
  );
}
