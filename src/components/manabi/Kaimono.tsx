"use client";

import { useOtoWhen } from "./Oto";
import { oto } from "@/lib/manabi/oto";
import Image from "next/image";
import { useMemo, useState, type ReactNode } from "react";
import type { CharacterId, Face } from "@/lib/hinopon/art";
import { gkBtn } from "@/lib/manabi/gakunen-ji";
import {
  FUYASU_NEN, GOALS, MIKATA, OKOZUKAI, OTOSHIDAMA, SANTOI, SHINA, TAMERU_MAX, YUUWAKU,
  fuyasuKiroku, kaishaNen, nanko, photoOf, shinaOf, type Shina,
} from "@/lib/manabi/kaimono";
import UnitFlow, { useFlow, type Stage } from "./UnitFlow";
import Who from "./Who";
import { bun, plain } from "./bun";

/*
 * おかいもの シミュレーション(/manabi/kaimono、2026-12-17 たか「1000円で 何が 買える?」「ためて 高い 物を 買う」
 * 「投資して ふやす」「むだづかいとは」「かしこい 使い方とは」を 考えさせる もの)。
 * 1本道(UnitFlow)。ばめんの あいだで、買った 物を おぼえて おき、さいごに ふりかえる。
 * 1ばめんで 新しい 考え方は 1つ: 1000円=えらぶ/くらべる=ものの ねうち/500円=へると やめる 物が 出る/
 * ためる=がまんすると 目標に とどく/ふやす=ふえる かもしれない 物は へる かもしれない/むだ=見方が 人で ちがう/
 * かしこく=買う 前の 3つの 問い。答えは 1つに 決めない。
 */

const G = 4;
const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

function Say({ who, face = "normal", children }: { who: CharacterId; face?: Face; children: string }) {
  return (
    <div className="mn-say">
      <span className="who"><Who name={who} face={face} /></span>
      <p>{bun(children)}</p>
    </div>
  );
}

function Pic({ id, size = 96 }: { id: string; size?: number }) {
  return (
    <span className="km-pic" style={{ width: size, height: size }}>
      <Image src={photoOf(id)} alt="" width={size} height={size} sizes={`${size * 2}px`} quality={80} />
    </span>
  );
}

const Arrow = () => (
  <svg viewBox="0 0 24 24" width={22} height={22} aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" /></svg>
);

/** 中に 進みを 持つ ばめんの「もどる・つぎへ」(UnitFlow の 下の ボタンと 同じ 形) */
function Pager({ onNext, ready = true, label = "つぎへ" }: { onNext: () => void; ready?: boolean; label?: string }) {
  const flow = useFlow();
  return (
    <div className="mn-pager mn-flow-pager">
      <button type="button" className="mx-btn ghost mn-pager-back" onClick={flow.back}>もどる</button>
      <button type="button" className={`mx-btn mn-pager-next ${ready ? "ready" : "wait"}`} onClick={onNext}>
        {bun(gkBtn(label, G))}
        <Arrow />
      </button>
    </div>
  );
}

/* ---------- お店: さいふの 中で かごに 入れる ---------- */
function Mise({ budget, cart, setCart, mae }: { budget: number; cart: string[]; setCart: (c: string[]) => void; /** 前の 買いもの(500円の とき、やめた 物を 見せる) */ mae?: string[] }) {
  const [miss, setMiss] = useState<string | null>(null);
  const used = cart.reduce((s, id) => s + (shinaOf(id)?.price ?? 0), 0);
  const left = budget - used;
  useOtoWhen(cart.length > 0 && left === 0);
  const tap = (s: Shina) => {
    if (cart.includes(s.id)) { setCart(cart.filter((x) => x !== s.id)); setMiss(null); return; }
    if (s.price > left) { oto("ng"); setMiss(s.id); return; }
    setCart([...cart, s.id]);
    setMiss(null);
  };
  const yameta = mae?.filter((id) => !cart.includes(id)) ?? [];
  const m = miss ? shinaOf(miss) : undefined;
  return (
    <div className="km-mise">
      <div className="km-saifu" aria-live="polite">
        <span>{bun(`さいふ ${yen(budget)}`)}</span>
        <b>{bun(`のこり ${yen(left)}`)}</b>
        <i aria-hidden="true"><span style={{ width: `${(left / budget) * 100}%` }} /></i>
      </div>
      {m ? (
        <Say who="noppy" face="worried">{`${m.name}は${yen(m.price)}。のこりは${yen(left)}。お金{かね}がたりない!ほかの物{もの}をもどすと買{か}えるかも。`}</Say>
      ) : cart.length === 0 ? (
        <Say who="harasensei">{"ほしい物{もの}を押{お}して、かごに入{い}れよう。もういちど押{お}すと、たなにもどせるよ。"}</Say>
      ) : left === 0 ? (
        <Say who="harasensei" face="happy">{"ぴったり使{つか}いきったね。"}</Say>
      ) : (
        <Say who="harasensei">{`かごに${cart.length}こ。のこりは${yen(left)}。のこしておいてもいいよ。`}</Say>
      )}
      <ul className="km-tana">
        {SHINA.map((s) => {
          const inn = cart.includes(s.id);
          return (
            <li key={s.id}>
              <button type="button" className={`km-shina${inn ? " in" : ""}${!inn && s.price > left ? " takai" : ""}${miss === s.id ? " miss" : ""}`} aria-pressed={inn} onClick={() => tap(s)}>
                <Pic id={s.id} size={88} />
                <span className="n">{bun(s.name)}</span>
                <b>{yen(s.price)}</b>
              </button>
            </li>
          );
        })}
      </ul>
      {mae && cart.length > 0 && yameta.length > 0 && (
        <div className="km-yameta" aria-live="polite">
          <small>{bun("1000円{えん}のときは買{か}ったけど、こんどはえらばなかった物{もの}")}</small>
          <ul>{yameta.map((id) => <li key={id}><Pic id={id} size={40} />{bun(shinaOf(id)?.name ?? "")}</li>)}</ul>
        </div>
      )}
    </div>
  );
}

/* ---------- 1000円の ものさし ---------- */
function Monosashi({ cart }: { cart: string[] }) {
  const rei = ["onigiri", "gacha", "hon"].map((id) => shinaOf(id)!);
  const names = cart.map((id) => shinaOf(id)?.name ?? "").filter(Boolean);
  return (
    <div className="km-sec">
      <h2 className="km-h">{bun("1000円{えん}って、どのくらい?")}</h2>
      <ul className="km-sashi">
        {rei.map((s) => {
          const { n, amari } = nanko(1000, s.price);
          return (
            <li key={s.id}>
              <Pic id={s.id} size={64} />
              <span>{bun(`${s.name}なら`)}</span>
              <b>{bun(`${n}${s.tani}`)}</b>
              <small>{amari ? bun(`${yen(amari)}のこる`) : bun("ぴったり")}</small>
            </li>
          );
        })}
        <li className="hataraku">
          <span className="km-pic tokei" style={{ width: 64, height: 64 }} aria-hidden="true">
            <svg viewBox="0 0 64 64" width={64} height={64}><circle cx="32" cy="32" r="26" fill="#fff" stroke="currentColor" strokeWidth="4" /><path d="M32 16v16l11 7" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" /></svg>
          </span>
          <span>{bun("おとなが1000円{えん}もらうには")}</span>
          <b>{bun("1時間{じかん}くらい")}</b>
          <small>{bun("働{はたら}く")}</small>
        </li>
      </ul>
      <Say who="harasensei">{"同{おな}じ1000円{えん}でも、おにぎりなら6こ、本{ほん}なら1さつ。そして1000円{えん}は、だれかが1時間{じかん}くらい働{はたら}いてもらうお金{かね}なんだ。"}</Say>
      {names.length > 0 ? (
        <Say who="noppy" face="happy">{`きみは「${names.join("・")}」をえらんだね。ぼくなら、きっとちがう物{もの}をえらぶよ。`}</Say>
      ) : (
        <Say who="noppy" face="think">{"きみは何{なに}も買{か}わなかったね。のこしておくのも、1つのえらび方{かた}だよ。"}</Say>
      )}
      <p className="km-toi">{bun("同{おな}じお金{かね}で何{なに}を買{か}うと、いちばんうれしいかは、人{ひと}によってちがう。")}</p>
    </div>
  );
}

/* ---------- ためる: 毎月 500円の おこづかいで 目標を めざす ---------- */
type Tame = { goal: string | null; m: number; chokin: number; kau: boolean | null; katta: string[]; owari: boolean };
const TAME0: Tame = { goal: null, m: 0, chokin: 0, kau: null, katta: [], owari: false };

function Tameru({ t, setT }: { t: Tame; setT: (t: Tame) => void }) {
  const flow = useFlow();
  const goal = shinaOf(t.goal ?? "ball")!;
  const yu = YUUWAKU[(t.m - 1 + YUUWAKU.length) % YUUWAKU.length];
  const ys = shinaOf(yu.id)!;
  const tsugi = (): void => {
    if (t.owari) return flow.next();
    if (t.m === 0) {
      const g = t.goal ?? "ball";
      return setT({ ...t, goal: g, m: 1, chokin: OKOZUKAI, kau: null });
    }
    const chokin = t.chokin - (t.kau ? ys.price : 0);
    const katta = t.kau ? [...t.katta, ys.id] : t.katta;
    const nextC = chokin + OKOZUKAI;
    if (nextC >= goal.price) return setT({ ...t, chokin: nextC, katta, m: t.m + 1, kau: null, owari: true });
    if (t.m + 1 > TAMERU_MAX) return setT({ ...t, chokin, katta, kau: null, owari: true });
    setT({ ...t, chokin: nextC, katta, m: t.m + 1, kau: null });
  };
  const saitan = Math.ceil(goal.price / OKOZUKAI);
  const katta = t.katta.map((id) => shinaOf(id)?.name ?? "");

  if (t.m === 0) {
    return (
      <div className="km-sec">
        <Say who="noppy" face="think">{"ほしい物{もの}が、500円{えん}や1000円{えん}より高{たか}いときは、どうしよう。"}</Say>
        <Say who="harasensei">{`毎月{まいつき}のおこづかいを${yen(OKOZUKAI)}として、ためて買{か}ってみよう。目標{もくひょう}をえらんでね。`}</Say>
        <div className="km-goals" role="group" aria-label="ためて買う目標">
          {GOALS.map((g) => (
            <button key={g.id} type="button" className={`km-shina goal${(t.goal ?? "") === g.id ? " in" : ""}`} aria-pressed={t.goal === g.id} onClick={() => setT({ ...t, goal: g.id })}>
              <Pic id={g.id} size={120} />
              <span className="n">{bun(g.name)}</span>
              <b>{yen(g.price)}</b>
            </button>
          ))}
        </div>
        <Pager onNext={tsugi} ready={!!t.goal} />
      </div>
    );
  }

  const pct = Math.min(100, (t.chokin / goal.price) * 100);
  const ato = Math.ceil(Math.max(0, goal.price - t.chokin) / OKOZUKAI);
  const todoku = t.owari && t.chokin >= goal.price;
  return (
    <div className="km-sec">
      <div className="km-tame">
        <Pic id={goal.id} size={72} />
        <div>
          <small>{bun(`${t.owari ? "" : `${t.m}か月{げつ}め・`}目標{もくひょう} ${goal.name} ${yen(goal.price)}`)}</small>
          <b aria-live="polite">{bun(`ちょ金{きん} ${yen(t.chokin)}`)}</b>
          <i aria-hidden="true"><span style={{ width: `${pct}%` }} /></i>
          {!t.owari && <small>{bun(`このままためると、あと${ato}か月{げつ}`)}</small>}
        </div>
      </div>
      {t.owari ? (
        <>
          {todoku ? (
            <div className="km-katta">
              <Pic id={goal.id} size={160} />
              <p>{bun(`${t.m}か月{げつ}で、ちょ金{きん}が${yen(t.chokin)}になった!${goal.name}を買{か}えたよ。`)}</p>
            </div>
          ) : (
            <Say who="noppy" face="worried">{`${TAMERU_MAX}か月{げつ}たっても、${goal.name}にはとどかなかった。`}</Say>
          )}
          <ul className="km-kekka">
            <li><span>{bun("ぜんぶがまんしたら")}</span><b>{bun(`${saitan}か月{げつ}`)}</b></li>
            <li><span>{bun("とちゅうで買{か}った物{もの}")}</span><b>{katta.length ? bun(katta.join("・")) : bun("なし")}</b></li>
          </ul>
          <Say who="harasensei">{katta.length ? "買{か}った物{もの}のぶん、目標{もくひょう}は遠{とお}くなる。でも、その月{つき}の楽{たの}しみもあった。どちらがよかったかは、きみが決{き}めていいんだよ。" : "ぜんぶがまんして、いちばん早{はや}くとどいたね。毎月{まいつき}がまんするのは、楽{らく}だったかな。"}</Say>
        </>
      ) : (
        <>
          <p className="km-plus">{bun(`おこづかい +${yen(OKOZUKAI)}`)}</p>
          <div className="km-yuu">
            <Pic id={ys.id} size={88} />
            <div>
              <p>{bun(yu.text)}</p>
              <b>{bun(`${ys.name} ${yen(ys.price)}`)}</b>
            </div>
          </div>
          <div className="km-2" role="group" aria-label={`${plain(ys.name)}を買う?`}>
            <button type="button" className="km-btn" aria-pressed={t.kau === true} disabled={ys.price > t.chokin} onClick={() => setT({ ...t, kau: true })}>{bun(`買{か}う(${yen(ys.price)}へる)`)}</button>
            <button type="button" className="km-btn" aria-pressed={t.kau === false} onClick={() => setT({ ...t, kau: false })}>{bun("がまんする")}</button>
          </div>
          {t.kau === true ? (
            <Say who="harasensei">{`買{か}うと、ちょ金{きん}は${yen(t.chokin - ys.price)}。目標{もくひょう}は少{すこ}し遠{とお}くなるよ。`}</Say>
          ) : t.kau === false ? (
            <Say who="harasensei">{`がまんすると、ちょ金{きん}は${yen(t.chokin)}のまま。目標{もくひょう}にまた近{ちか}づくね。`}</Say>
          ) : (
            <Say who="harasensei">{"買{か}う? がまんする? どちらをえらんでもいいよ。"}</Say>
          )}
        </>
      )}
      <Pager onNext={tsugi} ready={t.owari || t.kau !== null} label={t.owari ? "つぎへ" : "つぎの月へ"} />
    </div>
  );
}

/* ---------- ふやす: お年玉を ぎんこうと 会社に 分けて、10年 すすめる ---------- */
type Fuya = { kaisha: number | null; y: number; seed: number };
const WAKE = [0, OTOSHIDAMA / 2, OTOSHIDAMA];
const WAKE_NA = ["ぜんぶ銀行{ぎんこう}", "はんぶんずつ", "ぜんぶ会社{かいしゃ}"];
/** さいしょの 10年(はじめの 年に へる、まんなかくらいの ふえ方。たまたま 大きく ふえた 回を 見せない) */
const FUYASU_SEED0 = 5;

function Graph({ g, k, y }: { g: number[]; k: number[]; y: number }) {
  const W = 320, H = 190, L = 50, R = 14, T = 12, B = 24;
  const top = Math.max(OTOSHIDAMA * 2, ...g, ...k);
  const max = Math.ceil(top / 10000) * 10000;
  const x = (i: number) => L + (i / FUYASU_NEN) * (W - L - R);
  const yy = (v: number) => T + (1 - v / max) * (H - T - B);
  const line = (a: number[]) => a.slice(0, y + 1).map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${yy(v).toFixed(1)}`).join(" ");
  const ticks = Array.from({ length: max / 10000 + 1 }, (_, i) => i * 10000).filter((v, i, a) => a.length <= 5 || i % 2 === 0);
  return (
    <svg className="km-graph" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${y}年め: 銀行 ${g[y]}円、会社 ${k[y]}円`}>
      {ticks.map((v) => (
        <g key={v}>
          <line x1={L} x2={W - R} y1={yy(v)} y2={yy(v)} className={v === 0 ? "ax" : "me"} />
          <text x={L - 6} y={yy(v) + 4} className="v">{v === 0 ? "0円" : `${v / 10000}万円`}</text>
        </g>
      ))}
      {Array.from({ length: FUYASU_NEN + 1 }, (_, i) => <text key={i} x={x(i)} y={H - 6} className="t">{i % 5 === 0 ? `${i}年` : ""}</text>)}
      {g[0] > 0 && <path d={line(g)} className="gin" />}
      {k[0] > 0 && <path d={line(k)} className="kai" />}
      {g[0] > 0 && <circle cx={x(y)} cy={yy(g[y])} r={5} className="gin-d" />}
      {k[0] > 0 && <circle cx={x(y)} cy={yy(k[y])} r={5} className="kai-d" />}
    </svg>
  );
}

/** ほかの 人の 10年: 同じ 1万円を ぜんぶ 会社に 出した 40回の うち、いちばん へった 回・ふつうの 回・いちばん ふえた 回 など 5つ */
function hokaNo10nen(seed: number): number[] {
  const all = Array.from({ length: 40 }, (_, i) => fuyasuKiroku(0, OTOSHIDAMA, kaishaNen(seed * 31 + i + 1)).kaisha[FUYASU_NEN]).sort((a, b) => a - b);
  return [0, 10, 20, 30, 39].map((i) => all[i]);
}

function Fuyasu({ f, setF }: { f: Fuya; setF: (f: Fuya) => void }) {
  const flow = useFlow();
  const kaisha = f.kaisha ?? OTOSHIDAMA / 2;
  const nen = useMemo(() => kaishaNen(f.seed), [f.seed]);
  const rec = useMemo(() => fuyasuKiroku(OTOSHIDAMA - kaisha, kaisha, nen), [kaisha, nen]);
  const hoka = useMemo(() => hokaNo10nen(f.seed), [f.seed]);
  const tsugi = () => {
    if (f.y >= FUYASU_NEN) return flow.next();
    setF({ ...f, kaisha, y: f.y + 1 });
  };

  if (f.y === 0) {
    return (
      <div className="km-sec">
        <Say who="noppy" face="think">{`お年玉{としだま}を${yen(OTOSHIDAMA)}もらった。すぐには使{つか}わない。ふやすことってできるのかな。`}</Say>
        <ul className="km-basho">
          <li>
            <b>{bun("銀行{ぎんこう}にあずける")}</b>
            <p>{bun("あずけたお礼{れい}に、少{すこ}しふえる(利息{りそく})。1年{ねん}で1万円{まんえん}が30円{えん}ふえるくらい。へらない。")}</p>
          </li>
          <li>
            <b>{bun("会社{かいしゃ}にお金{かね}を出{だ}す")}</b>
            <p>{bun("会社{かいしゃ}は、そのお金{かね}で店{みせ}や物{もの}を作{つく}る。もうかったら、分{わ}けてくれてふえる。うまくいかないと、へる。")}</p>
          </li>
        </ul>
        <p className="mn-cap">{bun("どう分{わ}ける?")}</p>
        <div className="km-3" role="group" aria-label="お年玉の分け方">
          {WAKE.map((v, i) => (
            <button key={v} type="button" className="km-btn" aria-pressed={f.kaisha === v} onClick={() => setF({ ...f, kaisha: v })}>{bun(WAKE_NA[i])}</button>
          ))}
        </div>
        <Say who="harasensei">{"えらんだら、「1年{ねん}すすめる」を10回{かい}押{お}して、10年{ねん}すすめよう。"}</Say>
        <Pager onNext={tsugi} ready={f.kaisha !== null} label="1年すすめる" />
      </div>
    );
  }

  const diff = rec.kaisha[f.y] - rec.kaisha[f.y - 1];
  const owari = f.y >= FUYASU_NEN;
  const goukei = rec.ginkou[f.y] + rec.kaisha[f.y];
  return (
    <div className="km-sec">
      <div className="km-nen" aria-live="polite">
        <span>{bun(`${f.y}年{ねん}め`)}</span>
        <b>{bun(`あわせて ${yen(goukei)}`)}</b>
      </div>
      <Graph g={rec.ginkou} k={rec.kaisha} y={f.y} />
      <ul className="km-hanrei">
        {rec.ginkou[0] > 0 && <li className="gin">{bun(`銀行{ぎんこう} ${yen(rec.ginkou[f.y])}`)}</li>}
        {rec.kaisha[0] > 0 && <li className="kai">{bun(`会社{かいしゃ} ${yen(rec.kaisha[f.y])}`)}</li>}
      </ul>
      {owari ? (
        <>
          <h3 className="km-h3">{bun("ほかの人{ひと}の10年{ねん}(1万円{まんえん}をぜんぶ会社{かいしゃ}に出{だ}した5人{にん})")}</h3>
          <p className="mn-cap">{bun("会社{かいしゃ}の仕事{しごと}がうまくいく年{とし}と、いかない年{とし}の来{く}かたで、10年{ねん}あとはこんなにちがう。")}</p>
          <ul className="km-hoka">
            {hoka.map((v, i) => (
              <li key={i} className={v < OTOSHIDAMA ? "heri" : undefined}>
                <i aria-hidden="true"><span style={{ width: `${Math.min(100, (v / Math.max(...hoka)) * 100)}%` }} /></i>
                <b>{yen(v)}</b>
                <small>{v < OTOSHIDAMA ? bun("へった") : bun("ふえた")}</small>
              </li>
            ))}
          </ul>
          <Say who="harasensei">{"同{おな}じように会社{かいしゃ}に出{だ}しても、10年{ねん}でへった人{ひと}も、大{おお}きくふえた人{ひと}もいる。ふえるかもしれない物{もの}は、へるかもしれないんだ。"}</Say>
          <Say who="harasensei">{"銀行{ぎんこう}はへらないけれど、ほとんどふえない。だから、すぐ使{つか}うお金{かね}や、へるとこまるお金{かね}は、会社{かいしゃ}には出{だ}さないんだよ。"}</Say>
          <button type="button" className="km-btn wide" onClick={() => setF({ kaisha: f.kaisha, y: 0, seed: (f.seed * 7 + 13) % 100003 })}>{bun("べつの10年{ねん}でもういちど")}</button>
        </>
      ) : rec.kaisha[0] > 0 ? (
        <Say who="noppy" face={diff >= 0 ? "happy" : "worried"}>{diff >= 0 ? `ことしは会社{かいしゃ}の仕事{しごと}がうまくいった。会社{かいしゃ}に出{だ}したお金{かね}が${yen(diff)}ふえた!` : `ことしは会社{かいしゃ}の仕事{しごと}がうまくいかなかった。会社{かいしゃ}に出{だ}したお金{かね}が${yen(-diff)}へった。`}</Say>
      ) : (
        <Say who="noppy" face="think">{`銀行{ぎんこう}のお金{かね}は、ことし${yen(rec.ginkou[f.y] - rec.ginkou[f.y - 1])}ふえた。`}</Say>
      )}
      <Pager onNext={tsugi} label={owari ? "つぎへ" : "1年すすめる"} />
    </div>
  );
}

/* ---------- ふりかえる: 買った 物は、1か月 あとも うれしい? ---------- */
function Furikaeru({ katta, ureshii, setU }: { katta: string[]; ureshii: string[]; setU: (u: string[]) => void }) {
  const rei = katta.length === 0;
  const list = rei ? ["gacha", "aisu", "note"] : katta;
  return (
    <div className="km-sec">
      <h2 className="km-h">{bun(rei ? "のっぴーが買{か}った物{もの}" : "きみが買{か}った物{もの}")}</h2>
      <Say who="harasensei">{`${rei ? "きみは何{なに}も買{か}わなかったから、のっぴーの買{か}い物{もの}で考{かんが}えよう。" : ""}いままでに買{か}った物{もの}だよ。買{か}ってから1か月{げつ}たっても、まだうれしいと思{おも}う物{もの}を押{お}してね。`}</Say>
      {ureshii.length > 0 && (
        <Say who="noppy" face="think">{"食{た}べたらなくなる物{もの}も、長{なが}く使{つか}える物{もの}もあるね。すぐおわるうれしさと、ずっとつづくうれしさがあるんだ。"}</Say>
      )}
      <ul className="km-furi">
        {list.map((id, i) => {
          const key = `${id}-${i}`;
          const on = ureshii.includes(key);
          return (
            <li key={key}>
              <button type="button" className={`km-shina${on ? " in" : ""}`} aria-pressed={on} onClick={() => setU(on ? ureshii.filter((x) => x !== key) : [...ureshii, key])}>
                <Pic id={id} size={64} />
                <span className="n">{bun(shinaOf(id)?.name ?? "")}</span>
                <small>{on ? bun("うれしい!") : bun("うれしい?")}</small>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ---------- むだづかいって なに?(3つの 見方) ---------- */
function Muda({ pick, setPick }: { pick: number | null; setPick: (n: number) => void }) {
  return (
    <div className="km-sec">
      <h2 className="km-h">{bun("むだづかいって、なに?")}</h2>
      <p className="mn-cap">{bun("3人{にん}の考{かんが}えのうち、きみの考{かんが}えにいちばん近{ちか}いのはどれ?")}</p>
      <div className="km-mikata" role="group" aria-label="むだづかいの見方">
        {MIKATA.map((m, i) => (
          <button key={m.who} type="button" className="km-iken" aria-pressed={pick === i} onClick={() => setPick(i)}>
            <Who name={m.who} size={48} />
            <span>{bun(m.text)}</span>
          </button>
        ))}
      </div>
      {pick !== null && (
        <>
          <Say who="harasensei" face="think">{MIKATA[pick].toi}</Say>
          <p className="km-toi">{bun("どれか1つだけが正{ただ}しいわけではないよ。ほかの考{かんが}えも押{お}して、くらべてみよう。")}</p>
        </>
      )}
    </div>
  );
}

/* ---------- かしこく: 買う 前の 3つの 問い ---------- */
function Kashikoku() {
  return (
    <div className="km-sec">
      <h2 className="km-h">{bun("かしこいお金{かね}の使{つか}い方{かた}って?")}</h2>
      <Say who="harasensei">{"かしこい使{つか}い方{かた}は、人{ひと}によってちがう。だから、答{こた}えのかわりに、買{か}う前{まえ}に自分{じぶん}にきく3つの問{と}いをわたすね。"}</Say>
      <ol className="km-santoi">
        {SANTOI.map((s, i) => (
          <li key={i}>
            <span className="no" aria-hidden="true">{i + 1}</span>
            <div>
              <b>{bun(s.toi)}</b>
              <p>{bun(s.sub)}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="km-ouchi">
        <small>{bun("おうちの人{ひと}と話{はな}そう")}</small>
        <p>{bun("おうちの人{ひと}が「買{か}ってよかった」と思{おも}う物{もの}は何{なに}?それは、なぜ?")}</p>
      </div>
    </div>
  );
}

export default function Kaimono({ end }: { end: ReactNode }) {
  const [c1000, setC1000] = useState<string[]>([]);
  const [c500, setC500] = useState<string[]>([]);
  const [t, setT] = useState<Tame>(TAME0);
  const [f, setF] = useState<Fuya>({ kaisha: null, y: 0, seed: FUYASU_SEED0 });
  const [ureshii, setU] = useState<string[]>([]);
  const [pick, setPick] = useState<number | null>(null);
  const goal = shinaOf(t.goal ?? "ball")!;
  const katta = [...c1000, ...c500, ...t.katta, ...(t.owari && t.chokin >= goal.price ? [goal.id] : [])];

  const stages: Stage[] = [
    {
      id: "sen",
      label: "1000円{えん}",
      node: (
        <div className="km-sec">
          <Say who="noppy" face="happy">{"1000円{えん}あったら、何{なに}を買{か}おうかな。"}</Say>
          <Mise budget={1000} cart={c1000} setCart={setC1000} />
        </div>
      ),
    },
    { id: "kuraberu", label: "くらべる", node: <Monosashi cart={c1000} /> },
    {
      id: "gohyaku",
      label: "500円{えん}",
      node: (
        <div className="km-sec">
          <Say who="harasensei">{"こんどは500円{えん}。さっきの半分{はんぶん}だよ。何{なに}を買{か}う?"}</Say>
          <Mise budget={500} cart={c500} setCart={setC500} mae={c1000} />
          {c500.length > 0 && <p className="km-toi">{bun("お金{かね}が少{すく}なくても買{か}った物{もの}は、きみにとって大事{だいじ}な物{もの}かもしれない。")}</p>}
        </div>
      ),
    },
    { id: "tameru", label: "ためる", own: true, node: <Tameru t={t} setT={setT} /> },
    { id: "fuyasu", label: "ふやす", own: true, node: <Fuyasu f={f} setF={setF} /> },
    { id: "furikaeru", label: "ふりかえる", node: <Furikaeru katta={katta} ureshii={ureshii} setU={setU} /> },
    { id: "muda", label: "むだって?", node: <Muda pick={pick} setPick={setPick} /> },
    { id: "kashikoku", label: "かしこく", node: <Kashikoku /> },
    { id: "owari", label: "ゴール", end: true, node: end },
  ];
  return <UnitFlow stages={stages} grade={G} />;
}

