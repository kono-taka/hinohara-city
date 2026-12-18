"use client";

import { oto } from "@/lib/manabi/oto";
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
    if (items[i].price > left) { oto("ng"); setMiss(i); return; }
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

/* ---------- とりかえっこの たび: りんごで パンを 手に 入れる(お金が ない とき → ある とき) ---------- */
const KOUKAN_MISE: { name: string; icon: IllustName; has: IllustName; want: IllustName }[] = [
  { name: "パンやさん", icon: "bread", has: "bread", want: "fish" },
  { name: "魚{さかな}やさん", icon: "fish", has: "fish", want: "apple" },
  { name: "やおやさん", icon: "orange", has: "orange", want: "ball" },
];
const KOUKAN_NA: Partial<Record<IllustName, string>> = { apple: "りんご", bread: "パン", fish: "魚{さかな}", orange: "みかん", ball: "ボール", coin10: "お金{かね}" };
export function KoukanPlay() {
  const [hold, setHold] = useState<IllustName>("apple");
  const [money, setMoney] = useState(false);
  const [n, setN] = useState(0);
  const [say, setSay] = useState<{ who: CharacterId; face?: Face; text: string } | null>(null);
  const got = hold === "bread";
  const tap = (i: number) => {
    if (got) return;
    const m = KOUKAN_MISE[i];
    if (hold === "coin10") {
      if (m.has !== "bread") { setSay({ who: "harasensei", text: `お金{かね}なら、${m.name}でも かえるね。でも、ほしいのは パンだよ。` }); return; }
      setHold("bread"); setN(n + 1);
      setSay({ who: "hinopon", face: "proud", text: "お金{かね}なら 1かいで パンが かえたぽん! とりかえっこより らくだね。" });
      return;
    }
    if (m.want !== hold) { setSay({ who: "noppy", face: "worried", text: `${m.name}は「${KOUKAN_NA[hold]}は いらない」って…。` }); return; }
    setHold(m.has); setN(n + 1);
    setSay(m.has === "bread"
      ? { who: "noppy", face: "happy", text: `やっと パンに なった! ${n + 1}かいも とりかえたよ。` }
      : { who: "harasensei", text: `${m.name}は ${KOUKAN_NA[hold]}が ほしかった。${KOUKAN_NA[m.has]}と とりかえて くれたよ。` });
  };
  const again = (withMoney: boolean) => { setHold(withMoney ? "coin10" : "apple"); setMoney(withMoney); setN(0); setSay(null); };
  return (
    <div className="pl">
      <div className="pl-wallet" aria-live="polite">
        <span>もって いる もの</span>
        <b className="pl-hold"><Illust name={hold} size={36} />{bun(KOUKAN_NA[hold] ?? "")}</b>
      </div>
      <div className="pl-shelf">
        {KOUKAN_MISE.map((m, i) => (
          <button key={m.name} type="button" className="pl-goods" onClick={() => tap(i)} disabled={got}>
            <Illust name={m.icon} size={44} />
            <span>{bun(m.name)}</span>
            {money ? null : <small className="pl-want">ほしい: {bun(KOUKAN_NA[m.want] ?? "")}</small>}
          </button>
        ))}
      </div>
      {say ? <Line who={say.who} face={say.face}>{say.text}</Line> : (
        <Line who="harasensei">{money ? "こんどは お金{かね}を もって いるよ。パンやさんを おして みよう。" : "りんごしか もって いないよ。お店{みせ}を おして、とりかえっこで パンを 手{て}に 入{い}れよう。"}</Line>
      )}
      <div className="pl-ctrl">
        {got && !money ? <button type="button" className="pl-btn wide" onClick={() => again(true)}>お金{"⁠"}で やって みる</button> : null}
        <button type="button" className="pl-btn wide ghost" onClick={() => again(false)} disabled={n === 0 && !money}>はじめから</button>
      </div>
    </div>
  );
}

/* ---------- お金は まわる: 1まいの 100円玉を 手わたして いく ---------- */
const MAWARU: { who: string; icon: IllustName; buy?: string }[] = [
  { who: "のっぴーの 家{いえ}", icon: "home" },
  { who: "パンやさん", icon: "bread", buy: "パン" },
  { who: "パンやさんで はたらく 人{ひと}", icon: "girl" },
  { who: "魚{さかな}やさん", icon: "fish", buy: "魚{さかな}" },
  { who: "魚{さかな}やさんで はたらく 人{ひと}", icon: "boy" },
  { who: "やおやさん", icon: "apple", buy: "やさい" },
];
export function MawaruPlay() {
  const [at, setAt] = useState(0);
  const end = at === MAWARU.length - 1;
  const bought = MAWARU.slice(1, at + 1).filter((x) => x.buy).map((x) => x.buy as string);
  const prev = at > 0 ? MAWARU[at - 1] : null;
  const say = at === 0 ? "100円玉{えんだま}が 1まい あるよ。「わたす」を おして、お金{かね}の 行{い}き先{さき}を おいかけよう。"
    : MAWARU[at].buy ? `${prev?.who}が ${MAWARU[at].buy}を かって、100円{えん}は ${MAWARU[at].who}へ。`
    : `${prev?.who}は、はたらいた 人{ひと}に 給料{きゅうりょう}を はらう。100円{えん}は ${MAWARU[at].who}へ。`;
  return (
    <div className="pl">
      <ol className="pl-mawaru">
        {MAWARU.map((x, i) => (
          <li key={x.who} className={i === at ? "on" : i < at ? "done" : undefined}>
            <Illust name={x.icon} size={32} />
            <span>{bun(x.who)}</span>
            {i === at ? <b className="pl-pop pl-tag">{bun("100円{えん}")}</b> : null}
          </li>
        ))}
      </ol>
      {end ? <Line who="noppy" face="surprise">{"おなじ 100円{えん}で、パンも 魚{さかな}も やさいも かえた! お金{かね}は なくならずに まわって いるんだ。"}</Line> : <Line who="harasensei">{say}</Line>}
      {at > 0 ? <p className="pl-eq"><b>この 100円{"⁠"}で かった もの: {bun(bought.join("・"))}</b></p> : null}
      <div className="pl-ctrl">
        <button type="button" className="pl-btn wide" onClick={() => setAt(at + 1)} disabled={end}>わたす</button>
        <button type="button" className="pl-btn wide ghost" onClick={() => setAt(0)} disabled={at === 0}>はじめから</button>
      </div>
    </div>
  );
}

/* ---------- 税金の 使い道: かぎられた お金を わける ---------- */
const YOSAN: { key: string; name: string; icon: IllustName; nai: string }[] = [
  { key: "gakkou", name: "学校{がっこう}・教科書{きょうかしょ}", icon: "school", nai: "教室{きょうしつ}がこわれても直{なお}せない" },
  { key: "douro", name: "道路{どうろ}・橋{はし}", icon: "car", nai: "あながあいた道路{どうろ}がそのまま" },
  { key: "shoubou", name: "消防{しょうぼう}・救急{きゅうきゅう}", icon: "heart", nai: "火事{かじ}やけがのとき、来{き}てもらえない" },
  { key: "gomi", name: "ごみの収集{しゅうしゅう}", icon: "home", nai: "ごみが集{あつ}められず、まちにたまる" },
];
export function YosanPlay({ total = 10 }: { total?: number }) {
  const [v, setV] = useState<number[]>(YOSAN.map(() => 0));
  const used = v.reduce((s, x) => s + x, 0);
  const left = total - used;
  const add = (i: number, d: number) => setV(v.map((x, j) => (j === i ? Math.max(0, x + d) : x)));
  const zero = YOSAN.filter((_, i) => v[i] === 0);
  return (
    <div className="pl">
      <div className="pl-wallet" aria-live="polite">
        <span>市{"⁠"}の 税金 {total}まい</span>
        <b>のこり {left}まい</b>
      </div>
      <div className="pl-yosan">
        {YOSAN.map((y, i) => (
          <div key={y.key} className="row">
            <Illust name={y.icon} size={32} />
            <span className="nm">{bun(y.name)}</span>
            <button type="button" className="pl-btn" aria-label={`${y.name}を へらす`} onClick={() => add(i, -1)} disabled={v[i] === 0}>−</button>
            <b className="n">{v[i]}</b>
            <button type="button" className="pl-btn" aria-label={`${y.name}に ふやす`} onClick={() => add(i, 1)} disabled={left === 0}>+</button>
          </div>
        ))}
      </div>
      {left > 0 ? (
        <Line who="harasensei">{used === 0 ? "1まいは 市{し}の 税金{ぜいきん}の 10分{ぶん}の1。+で 使{つか}い道{みち}に 分{わ}けてみよう。" : `まだ ${left}まい のこっているよ。ぜんぶ 分{わ}けてみよう。`}</Line>
      ) : zero.length ? (
        <Line who="noppy" face="worried">{`${zero.map((z) => z.name).join("と")}が0まい…。${zero[0].nai}よ。`}</Line>
      ) : (
        <Line who="harasensei">{"どれにも分{わ}けられたね。でも、どれかをふやすと、ほかがへる。だから使{つか}い道{みち}は、選挙{せんきょ}で選{えら}ばれた議員{ぎいん}が議会{ぎかい}で話{はな}し合{あ}って決{き}めるんだ。"}</Line>
      )}
      <div className="pl-ctrl">
        <button type="button" className="pl-btn wide ghost" onClick={() => setV(YOSAN.map(() => 0))} disabled={used === 0}>はじめから</button>
      </div>
    </div>
  );
}

/* ---------- わりびきと ポイント: 今日 へる お金で くらべる ---------- */
export function OtokuPlay({ price = 1000 }: { price?: number }) {
  const [p, setP] = useState(20);
  const [again, setAgain] = useState<boolean | null>(null);
  const off = (price * p) / 100;
  return (
    <div className="pl">
      <div className="pl-pick" role="group" aria-label="何%">
        <span>{price}円{"⁠"}の 品物。何%に するか えらんでね</span>
        <span className="row">{[10, 20, 30].map((x) => <button key={x} type="button" className="pl-btn wide" aria-pressed={p === x} onClick={() => setP(x)}>{x}%</button>)}</span>
      </div>
      <table className="pl-table pl-otoku">
        <thead><tr><th></th><th>今日{"⁠"}払う お金</th><th>次に 使える おまけ</th></tr></thead>
        <tbody>
          <tr><td>A店<br />{p}%引き</td><td>{(price - off).toLocaleString()}円</td><td>なし</td></tr>
          <tr><td>B店<br />{p}%ポイント</td><td>{price.toLocaleString()}円</td><td>{off.toLocaleString()}円分</td></tr>
        </tbody>
      </table>
      <div className="pl-pick" role="group" aria-label="また来る?">
        <span>また 来る? 来ない? 押して くらべよう</span>
        <span className="row">
          <button type="button" className="pl-btn wide" aria-pressed={again === true} onClick={() => setAgain(true)}>来る</button>
          <button type="button" className="pl-btn wide" aria-pressed={again === false} onClick={() => setAgain(false)}>来ない</button>
        </span>
      </div>
      {again === null ? (
        <Line who="harasensei">{`どちらも「${p}%」。でも、今日{きょう}へるお金{かね}は同{おな}じかな。表{ひょう}をくらべてみよう。`}</Line>
      ) : again ? (
        <Line who="harasensei">{`また来{く}るなら、B店{てん}のポイント${off}円分{えんぶん}は次{つぎ}の買{か}い物{もの}で使{つか}える。でも今日{きょう}は${price}円{えん}全部{ぜんぶ}払{はら}うよ。`}</Line>
      ) : (
        <Line who="noppy" face="surprise">{`もう来{こ}ないなら、B店{てん}のポイントは使{つか}えない! 今日{きょう}${off}円{えん}安{やす}くなるA店{てん}がおとくだね。`}</Line>
      )}
    </div>
  );
}
