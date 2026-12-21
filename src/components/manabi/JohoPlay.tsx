"use client";

import { oto } from "@/lib/manabi/oto";
import { useState } from "react";
import TalkIcon from "./TalkIcon";
import type { KPage } from "@/lib/manabi/types";
import type { Face } from "@/lib/hinopon/art";
import { Illust, type IllustName } from "./Illust";
import { bun } from "./bun";

/*
 * 3つの力 じょうほう の さわって ためす 図(Play の なかま)。
 * れんしゅうの けんさく画面: ことばを タッチして まどに 入れ、「けんさく」を おすと、
 * 入れた ことばが ぜんぶ 書いて ある ページだけが 出る(広告は いちばん 上)。
 * キーボードは 出さない(画面を かくさない・3年生は まだ 打つのが たいへん)。本物の インターネットには つながない。
 */

function Line({ children, who = "harasensei" }: { children: string; who?: "harasensei" | "pokosensei" }) {
  return (
    <p className="pl-say" aria-live="polite">
      <TalkIcon key={children.length} id={who} face="normal" size={40} />
      <span>{bun(children)}</span>
    </p>
  );
}

/** 入れた ことば(words の じゅん)に あう ページ。広告を 上に */
export function kensaku(pages: KPage[], q: string[]): KPage[] {
  if (!q.length) return [];
  const hit = pages.filter((p) => q.every((w) => p.tags.includes(w)));
  return [...hit.filter((p) => p.ad), ...hit.filter((p) => !p.ad)];
}

export function KensakuPlay({ words, pages, notes, start }: { words: string[]; pages: KPage[]; notes?: Record<string, string>; start?: string[] }) {
  const [q, setQ] = useState<string[]>(start ?? []);
  const [done, setDone] = useState<string[] | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const toggle = (w: string) => {
    const next = q.includes(w) ? q.filter((x) => x !== w) : words.filter((x) => x === w || q.includes(x));
    setQ(next);
    setDone(null);
    setOpen(null);
  };
  const res = done ? kensaku(pages, done) : [];
  const key = done?.join(" ") ?? "";
  const say = !q.length
    ? "下{した}の言葉{ことば}をタッチして、けんさくのまどに入{い}れよう。"
    : !done
      ? "「けんさく」をおしてみよう。"
      : notes?.[key] ?? (res.length ? `${res.length}このページが見{み}つかったよ。` : "1つも見{み}つからなかった。言葉{ことば}をかえてみよう。");
  return (
    <div className="pl jh">
      <div className="jh-bar">
        <div className="jh-box" aria-label="けんさくの まど">
          {q.length ? q.map((w) => <span key={w} className="jh-w">{bun(w)}</span>) : <span className="jh-ph">ここに 入る</span>}
        </div>
        <button type="button" className="pl-btn wide jh-go" disabled={!q.length} onClick={() => { setDone(q); setOpen(null); }}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="10" cy="10" r="6.5" fill="none" stroke="currentColor" strokeWidth="2.6" /><path d="M15 15l6 6" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /></svg>
          けんさく
        </button>
      </div>
      <div className="pl-pick" role="group" aria-label="入れる ことば">
        <span className="row">
          {words.map((w) => (
            <button key={w} type="button" className="pl-btn wide" aria-pressed={q.includes(w)} onClick={() => toggle(w)}>{bun(w)}</button>
          ))}
        </span>
      </div>
      <Line>{say}</Line>
      {done && res.length > 0 && (
        <ol className="jh-res" aria-label="けんさくの けっか">
          {res.map((p, i) => (
            <li key={p.title} className={`jh-r${p.ad ? " ad" : ""} pl-pop`} style={{ ["--i" as string]: i }}>
              <p className="jh-site">{p.ad && <b className="jh-ad">広告{"⁠"}</b>}{bun(p.site)}</p>
              {p.body ? (
                <button type="button" className="jh-t" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>{bun(p.title)}</button>
              ) : (
                <p className="jh-t">{bun(p.title)}</p>
              )}
              <p className="jh-x">{bun(p.text)}</p>
              {(p.who || p.date) && <p className="jh-who">{bun([p.who, p.date].filter(Boolean).join(" ・ "))}</p>}
              {open === i && p.body && <p className="jh-body">{bun(p.body)}</p>}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

/* ---------- あやしい ところ さがし: メッセージの 文を タッチすると、あやしい わけが 出る ---------- */
export function AyashiiPlay({ from, lines, noun = "あやしいところ", done }: { from: string; lines: { text: string; mark?: string }[]; noun?: string; done?: string }) {
  const [hit, setHit] = useState<number[]>([]);
  const [miss, setMiss] = useState<number | null>(null);
  const marks = lines.filter((l) => l.mark).length;
  const tap = (i: number) => {
    if (lines[i].mark) {
      if (!hit.includes(i)) oto("ok");
      setHit((h) => (h.includes(i) ? h : [...h, i]));
      setMiss(null);
    } else {
      oto("ng");
      setMiss(i);
    }
  };
  const last = hit.length ? lines[hit[hit.length - 1]].mark! : "";
  const say = hit.length === marks
    ? done ?? `${noun}を${marks}つ全部{ぜんぶ}見{み}つけた! ${last}`
    : miss !== null
      ? "そこは、ふつうの文{ぶん}だね。ほかをさがそう。"
      : hit.length
        ? `${last}(${hit.length}/${marks})`
        : `${noun}が${marks}つある。文{ぶん}をタッチしてさがそう。`;
  return (
    <div className="pl jh">
      <div className="jh-msg" aria-label={from}>
        <p className="jh-from">{bun(from)}</p>
        {lines.map((l, i) => (
          <button key={i} type="button" className={`jh-line${hit.includes(i) ? " hit" : ""}${miss === i ? " miss" : ""}`} aria-pressed={hit.includes(i)} onClick={() => tap(i)}>{bun(l.text)}</button>
        ))}
      </div>
      <Line>{say}</Line>
    </div>
  );
}

/* ---------- 文字だけの ことば: 送る 人の 顔を かえても、受け取る 人に 見えるのは 文字だけ ---------- */
const KAO: Record<string, Face> = { にこにこ: "happy", むっ: "angry", しょんぼり: "sad" };
export function KimochiPlay({ text, more }: { text: string; more?: string }) {
  const [face, setFace] = useState<keyof typeof KAO>("にこにこ");
  const [plus, setPlus] = useState(false);
  const msg = plus && more ? `${text}${more}` : text;
  return (
    <div className="pl jh">
      <div className="pl-pick" role="group" aria-label="送る人の 気もち">
        <span>{bun("送{おく}る人{ひと}の気{き}もちをえらぼう")}</span>
        <span className="row">{Object.keys(KAO).map((k) => <button key={k} type="button" className="pl-btn wide" aria-pressed={face === k} onClick={() => setFace(k)}>{k}</button>)}</span>
      </div>
      <div className="jh-two">
        <div className="jh-side">
          <small>{bun("送{おく}る人{ひと}")}</small>
          <TalkIcon key={face} id="noppy" face={KAO[face]} size={56} />
          <p className="jh-bub me">{bun(msg)}</p>
        </div>
        <div className="jh-side">
          <small>{bun("受{う}け取{と}る人{ひと}の画面{がめん}")}</small>
          <span className="jh-noface" aria-label="顔は 見えない">?</span>
          <p className="jh-bub">{bun(msg)}</p>
        </div>
      </div>
      {more && <button type="button" className="pl-btn wide" aria-pressed={plus} onClick={() => setPlus(!plus)}>{plus ? "もとに もどす" : "言葉を 足す"}</button>}
      <Line>{plus ? "言葉{ことば}を足{た}すと、どんな気{き}もちか伝{つた}わりやすくなったね。" : `気{き}もちをかえても、受{う}け取{と}る人{ひと}に見{み}えるのは「${text}」の文字{もじ}だけ。`}</Line>
    </div>
  );
}

/* ---------- 消しても のこる: 送る → 友だちの 画面 → 画面の しゃしん(スクショ)で 広がる → 自分の 画面から 消す ---------- */
export function KopiiPlay({ text }: { text: string }) {
  const [n, setN] = useState(0);
  const steps = ["送{おく}る", "友{とも}だちが画面{がめん}の写真{しゃしん}をとる", "写真{しゃしん}がほかの人{ひと}に送{おく}られる", "自分{じぶん}の画面{がめん}から消{け}す"];
  const who = ["自分{じぶん}", "友{とも}だち", "友{とも}だちの友{とも}だち", "知{し}らない人{ひと}"];
  const has = (i: number) => (i === 0 ? n >= 1 && n < 4 : i === 1 ? n >= 1 : n >= 3);
  const say = [
    "下{した}のボタンを、4回{かい}おしてみよう。",
    "送{おく}ると、友{とも}だちのスマホにも同{おな}じ言葉{ことば}がもう1つできる。きみが消{け}せるのは、きみのスマホの分{ぶん}だけ。",
    "画面{がめん}の写真{しゃしん}(スクリーンショット)をとると、言葉{ことば}はその人{ひと}のものとしても残{のこ}る。",
    "写真{しゃしん}が送{おく}られて、知{し}らない人{ひと}にまで広{ひろ}がった。",
    "自分{じぶん}の画面{がめん}からは消{き}えた。でも、ほかの人{ひと}のところには残{のこ}ったままだね。",
  ][n];
  return (
    <div className="pl jh">
      <div className="jh-people">
        {who.map((w, i) => (
          <div key={w} className={`jh-p${has(i) ? " on" : ""}`}>
            <small>{bun(w)}</small>
            <p className="jh-bub">{has(i) ? bun(text) : "　"}</p>
          </div>
        ))}
      </div>
      <button type="button" className="pl-btn wide" disabled={n >= 4} onClick={() => setN(n + 1)}>{bun(n < 4 ? `${steps[n]}(${n + 1}/4)` : "おしまい")}</button>
      {n >= 4 && <button type="button" className="pl-btn ghost" onClick={() => setN(0)}>もう一度</button>}
      <Line>{say}</Line>
    </div>
  );
}

/* ---------- おすすめの しくみ: 見た 動画の なかまが、おすすめに ふえていく ---------- */
const OS: { name: string; icon: IllustName }[] = [
  { name: "ゲーム", icon: "play" }, { name: "どうぶつ", icon: "dog" }, { name: "りょうり", icon: "onigiri" }, { name: "サッカー", icon: "ball" }, { name: "工作", icon: "scissors" },
];
export function OsusumePlay() {
  const [seen, setSeen] = useState<number[]>([]);
  const count = (k: number) => seen.filter((x) => x === k).length;
  const list = Array.from({ length: 6 }, (_, i) => i).map((slot) => {
    // 見た かずが 多い なかまから じゅんに、6まいの わくを うめる(まだ 何も 見て いなければ 全部 ばらばら)
    const order = OS.map((_, k) => k).sort((a, b) => count(b) - count(a) || a - b);
    const total = seen.length;
    if (!total) return slot % OS.length;
    const top = order[0];
    return slot < Math.min(5, 1 + total) ? top : order[(slot % (OS.length - 1)) + 1];
  });
  const top = seen.length ? OS[[...OS.keys()].sort((a, b) => count(b) - count(a))[0]].name : "";
  return (
    <div className="pl jh">
      <div className="pl-pick" role="group" aria-label="見る 動画">
        <span>{bun("見{み}たい動画{どうが}をおそう(何回{なんかい}でも)")}</span>
        <span className="row">{OS.map((o, k) => <button key={o.name} type="button" className="pl-btn wide" onClick={() => setSeen([...seen, k])}>{bun(o.name)}</button>)}</span>
      </div>
      <div className="jh-osu" aria-label="おすすめの 動画">
        {list.map((k, i) => (
          <span key={i} className="jh-card pl-pop" style={{ ["--i" as string]: i }}><Illust name={OS[k].icon} size={32} /><small>{bun(OS[k].name)}</small></span>
        ))}
      </div>
      {seen.length > 0 && <button type="button" className="pl-btn ghost" onClick={() => setSeen([])}>はじめから</button>}
      <Line>{!seen.length ? "上{うえ}のボタンで動画{どうが}を見{み}てみよう。下{した}の「おすすめ」がどうかわるかな。" : seen.length < 3 ? `「${top}」を見{み}たら、おすすめに「${top}」がふえたね。` : `おすすめが「${top}」ばかりになってきた。ほかのものが見{み}えにくくなったね。`}</Line>
    </div>
  );
}

/* ---------- 課金: 1回は 少しでも、おすたびに 合計が ふえていく(12/18 たか「ボタンを何回もおして、合計いくらになるかがわかる体験」) ---------- */
export function KakinPlay({ price, max }: { price: number; max: number }) {
  const [n, setN] = useState(0);
  const total = n * price;
  const say =
    n === 0 ? `下{した}のボタンを、何回{なんかい}かおしてみよう。1回{かい}${price}円{えん}だよ。`
    : n === 1 ? `${price}円{えん}。1回{かい}だけなら、少{すこ}しに見{み}えるね。`
    : total < 1000 ? `${n}回{かい}で${total}円{えん}。もう1回{かい}、おしたくなる?`
    : n < max ? `${n}回{かい}で${total}円{えん}。1000円{えん}を こえた! お金{かね}は手{て}から出{で}て いかないのに、ふえて いくね。`
    : `${n}回{かい}で${total}円{えん}。ボタンは同{おな}じでも、合計{ごうけい}は こんなに 大{おお}きくなった。`;
  return (
    <div className="pl jh">
      <div className="jh-kakin" aria-live="polite">
        <small>{bun("つかった お金{かね}の 合計{ごうけい}")}</small>
        <b>{total.toLocaleString("ja-JP")}<span>{bun("円{えん}")}</span></b>
        <small>{bun(`${n}回{かい} おした`)}</small>
      </div>
      <div className="jh-coins" aria-hidden="true">
        {Array.from({ length: n }, (_, i) => <i key={i} className="pl-pop" />)}
      </div>
      <button type="button" className="pl-btn wide" disabled={n >= max} onClick={() => setN(n + 1)}>{bun(n < max ? `ガチャを ひく(${price}円{えん})` : "おしまい")}</button>
      {n > 0 && <button type="button" className="pl-btn ghost" onClick={() => setN(0)}>はじめから</button>}
      <Line who="pokosensei">{say}</Line>
    </div>
  );
}

/* ---------- 切りとられた 写真: 一部{いちぶ}だけ 見せると、意味{いみ}が かわる。「まわりも 見る」で ぜんぶ ---------- */
export function KiritoriPlay({ items, from, to, cut, full }: { items: IllustName[]; from: number; to: number; cut: string; full: string }) {
  const [all, setAll] = useState(false);
  return (
    <div className="pl jh">
      <div className={`jh-kiri${all ? " all" : ""}`} aria-label={all ? "写真の ぜんぶ" : "切りとられた 写真"}>
        {items.map((it, i) => {
          const inside = i >= from && i < to;
          if (!all && !inside) return null;
          return <span key={i} className={`jh-kiri-c${inside ? " in" : ""}`}><Illust name={it} size={40} /></span>;
        })}
      </div>
      <button type="button" className="pl-btn wide" aria-pressed={all} onClick={() => { oto("ok"); setAll(!all); }}>{bun(all ? "切{き}りとった所{ところ}だけにもどす" : "まわりも見{み}る")}</button>
      <Line who="pokosensei">{all ? full : cut}</Line>
    </div>
  );
}
