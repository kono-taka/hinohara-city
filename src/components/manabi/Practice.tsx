"use client";

import { useLeave, useSlide } from "@/lib/manabi/kirikae";
import { bun, plain } from "./bun";
import { Fragment, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { canGenerate, generate } from "@/lib/manabi/gen";
import { helpFigure, hintFor } from "@/lib/manabi/scaffold";
import type { Exercise, Figure as Fig } from "@/lib/manabi/types";
import { CharacterAnim } from "@/components/hinopon/Character";
import TalkIcon from "./TalkIcon";
import Burst from "./Burst";
import Cheer from "./Cheer";
import Figure, { pickValues } from "./Figure";
import { Speak } from "./Speak";
import { markDone, markTobi, useShowAll } from "@/lib/manabi/progress";
import { useFromRoad } from "./useRoadToc";
import Link from "next/link";
import { useFlow } from "./UnitFlow";
import { gkBtn } from "@/lib/manabi/gakunen-ji";
import { CheerDone } from "./Cheer";
import Flash from "./Flash";
import { kazuNazo } from "@/lib/manabi/kazu-nazo";

/*
 * れんしゅう問題。こたえは端末の中だけで確かめ、どこにも送らない。
 * 図(SVG)はサーバー側で描いたものを figs として受け取る。
 * 問題をつくれる単元では「べつの もんだい」で、毎回ちがう問題に とりくめる。
 */

type State = { value: string; result: "ok" | "ng" | "open" | null; miss: number; shown: boolean };
/** こたえが 出た(正解、または 正解を 決めない 問題に こたえた) */
const solved = (s: State) => s.result === "ok" || s.result === "open";
const blank = (): State => ({ value: "", result: null, miss: 0, shown: false });

/**
 * えらぶ ボタンの ならび。データは こたえを 1ばんめに 書いて いる ことが 多く(995問中 854問)、
 * 中身を 読まずに「1」を 押しても あたって しまう(2026-12-15 子ども役レビュー「3問とも 1ばんが 答えだ」)。
 * 数だけの ときは 小さい じゅん、ほかは 問題文で きまる ぶんだけ ずらす(サーバーと 画面で 同じ ならびに なる)。
 */
function orderChoices(ex: Exercise): string[] {
  const cs = ex.choices ?? [];
  if (cs.length < 2 || ex.open) return cs;
  if (cs.every((c) => /^[0-9]+(\.[0-9]+)?$/.test(c))) return [...cs].sort((a, b) => Number(a) - Number(b));
  let h = 0;
  for (const ch of ex.q + cs.join("")) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const k = h % cs.length;
  return [...cs.slice(k), ...cs.slice(0, k)];
}

function normalize(s: string) {
  // 全角数字・空白を半角にそろえる
  return s
    .replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
    .replace(/\s+/g, "")
    .trim();
}

/*
 * パソコンでの そうさ(キーボードだけで すすめる)
 * - なにも えらんで いない ときに すうじを おすと、いちばん 見えて いる まだの 問題に こたえる
 *   (入力の 問題は 入力らんに カーソルが うつって そのまま 入る。えらぶ 問題は その すうじ/なんばんめ を えらぶ)
 * - せいかいすると、つぎの 問題へ カーソルが うつる
 * - 問題の カードの どこを クリックしても 入力らんに カーソルが うつる
 * 画面に 1つだけ リスナーを おき、DOM から いまの 問題を さがす(問題リストが いくつ あっても 動く)。
 */
function pickables(li: Element): HTMLElement[] {
  return Array.from(li.querySelectorAll<HTMLElement>(".mn-choices .mn-choice, .mn-tap [role=button]"));
}
function labelOf(el: HTMLElement) {
  return (el.dataset.v ?? el.getAttribute("aria-label") ?? el.textContent ?? "").trim();
}
function visibleOpen(): HTMLElement | null {
  const mid = window.innerHeight / 2;
  let best: HTMLElement | null = null;
  let bestD = Infinity;
  document.querySelectorAll<HTMLElement>(".mx li.mn-ex:not(.ok):not(.open)").forEach((li) => {
    const r = li.getBoundingClientRect();
    if (r.height === 0) return; // たたんで ある 問題
    if (r.bottom < 0 || r.top > window.innerHeight) return;
    const d = Math.abs((r.top + r.bottom) / 2 - mid);
    if (d < bestD) {
      bestD = d;
      best = li;
    }
  });
  return best;
}
/** さいごの そうさが キーボードか(マウス・タッチなら false) */
let byKeyboard = false;
function onPointer() {
  byKeyboard = false;
}
function onKey(e: KeyboardEvent) {
  byKeyboard = true;
  if (e.metaKey || e.ctrlKey || e.altKey || e.isComposing) return;
  const t = e.target as HTMLElement | null;
  if (t && (t.closest("input, textarea, select, [contenteditable=true]") || (t.closest("button, [role=button], a") && e.key === "Enter"))) return;
  const k = e.key.replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0));
  if (!/^[0-9]$/.test(k)) return;
  const li = visibleOpen();
  if (!li) return;
  const input = li.querySelector<HTMLInputElement>(".mn-answer input");
  if (input) {
    // ここで カーソルを うつすと、おした すうじは そのまま 入力らんに 入る
    input.focus({ preventScroll: true });
    return;
  }
  const opts = pickables(li);
  const hit = opts.find((o) => labelOf(o) === k) ?? (Number(k) >= 1 ? opts[Number(k) - 1] : undefined);
  if (hit) {
    e.preventDefault();
    hit.focus({ preventScroll: true });
    // 図の中の えらぶ ところは SVG なので click() が ない。クリックの イベントを おくる
    hit.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  }
}
let listeners = 0;
function useKeyboard() {
  useEffect(() => {
    if (listeners++ === 0) {
      document.addEventListener("keydown", onKey);
      document.addEventListener("pointerdown", onPointer);
    }
    return () => {
      if (--listeners === 0) {
        document.removeEventListener("keydown", onKey);
        document.removeEventListener("pointerdown", onPointer);
      }
    };
  }, []);
}
/** せいかいの あと、つぎの まだの 問題へ カーソルを うつす */
function focusNext(from: HTMLElement | null) {
  if (!from) return;
  const all = Array.from(document.querySelectorAll<HTMLElement>(".mx li.mn-ex"));
  // 1もんずつ 見せて いる ときは、「つぎの もんだい」ボタンへ カーソルを うつす(Enter で すすめる)
  const pager = from.closest(".mn-practice-wrap")?.querySelector<HTMLElement>(".mn-pager-next");
  if (pager) return pager.focus({ preventScroll: true });
  const next = all.slice(all.indexOf(from) + 1).find((li) => !li.classList.contains("ok") && !li.classList.contains("open") && li.getBoundingClientRect().height > 0);
  if (!next) return;
  const target = next.querySelector<HTMLElement>(".mn-answer input") ?? pickables(next)[0];
  if (!target) return;
  target.focus({ preventScroll: true });
  next.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
}

const SOLID_KIND = { "はこの かたち": "hako", "つつの かたち": "tsutsu", "ボールの かたち": "ball" } as const;

/**
 * 図の中を タッチして こたえられるか。えらぶ ことばが ぜんぶ 図の中に あれば、
 * ボタンを ならべるより 図を さわる ほうが 1年生には わかりやすい。
 * かたちの もんだいで 図が ない ときは、かたちの 図を つける。
 */
export function tapFig(ex: Exercise): Fig | null {
  if (!ex.choices) return null;
  let fig = ex.fig;
  if (!fig && ex.choices.every((c) => c in SOLID_KIND)) {
    fig = { k: "solids", items: ex.choices.map((c) => SOLID_KIND[c as keyof typeof SOLID_KIND]) };
  }
  if (!fig) return null;
  const vals = pickValues(fig);
  return vals.length > 0 && ex.choices.every((c) => vals.includes(c)) ? fig : null;
}

const LV: Record<1 | 2 | 3, [string, string]> = {
  1: ["ずを みて", "ずの ●を かぞえれば わかるよ。"],
  2: ["ずを へらして", "わからない ときは ゆびや おはじきを つかおう。"],
  3: ["かずだけで", "まちがえても だいじょうぶ。ずが でて きて たすけて くれるよ。"],
};

/**
 * まちがえた ときの ひとこと。なにを こたえたかに あわせて かえる(いつも おなじ 文に しない)。
 * せめない。つぎに する ことを 言う。
 */
export function retryLine(ex: Exercise, value: string, miss: number): string {
  const a = Number(normalize(ex.a));
  const v = Number(normalize(value));
  const num = /^[0-9]+$/.test(normalize(ex.a)) && /^[0-9]+$/.test(normalize(value));
  if (miss >= 2) return "だいじょうぶ。下の ヒントを 見て、いっしょに たしかめよう。";
  if (num && Math.abs(a - v) === 1) return "おしい! 1つだけ ちがうよ。もういちど かぞえて みよう。";
  if (num && ex.fig) return ["zu", "rect", "angle"].includes(ex.fig.k) ? "ずを みて、もう いちど たしかめよう。" : "ずを みて、もう いちど かぞえて みよう。";
  return "おしい! もういちど やって みよう。";
}

/** ちがう 数を 入れた あと、返すまでに まつ 時間(つづきの 数字を 入れる 間) */
const WAIT = 1100;

/** かずの こたえは、がめんの すうじボタンで 入れる(キーボードが 図を かくさない) */
function NumPad({ onDigit, onBack, disabled }: { onDigit: (d: string) => void; onBack: () => void; disabled?: boolean }) {
  return (
    <div className="mn-pad" role="group" aria-label="すうじの ボタン">
      {["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"].map((d) => (
        <button key={d} type="button" className="mn-pad-k" disabled={disabled} onClick={() => onDigit(d)}>
          {d}
        </button>
      ))}
      <button type="button" className="mn-pad-k back" disabled={disabled} onClick={onBack} aria-label="1もじ けす">
        けす
      </button>
    </div>
  );
}

/**
 * 1もんぶん。まちがえると ヒントと たすけの図が出て、2かい まちがえると
 * 「こたえと かんがえかた」を見られる(教える人が そばに いなくても 先に すすめる)。
 */
export function ExItem({
  ex,
  fig,
  s,
  onChange,
  label,
  className = "",
  hidden,
}: {
  ex: Exercise;
  fig: React.ReactNode;
  s: State;
  onChange: (patch: Partial<State>) => void;
  label: string;
  className?: string;
  hidden?: boolean;
}) {
  useKeyboard();
  const check = (value: string, el?: Element | null) => {
    if (ex.open) return onChange({ value, result: "open" });
    const ok = normalize(value) === normalize(ex.a);
    onChange({ value, result: ok ? "ok" : "ng", miss: ok ? s.miss : s.miss + 1 });
    // キーボードで こたえて いた ときだけ、つぎへ すすめる(タッチの ときは がめんを うごかさない)
    const li = (el ?? document.activeElement)?.closest?.("li.mn-ex") as HTMLElement | null;
    if (ok && li && byKeyboard) setTimeout(() => focusNext(li), 700);
  };
  const tap = tapFig(ex);
  const numeric = /^[0-9]+$/.test(ex.a);
  // こたえの なまえが 1けたの すうじなら、その すうじの キーで えらぶ。ちがう ときは 1・2・3…の じゅんばんで えらぶので、ボタンに ばんごうを 出す
  const digitNames = !!ex.choices?.length && ex.choices.every((c) => /^[0-9]$/.test(c));
  /*
   * 数の こたえは、押した ときに すぐ たしかめる(「こたえあわせ」を 押さなくて いい)。
   * - あって いたら、その場で「せいかい」
   * - ちがう ときは すぐ ×に しない。つづきの 数字を 入れるかも しれないので、ひと呼吸(WAIT)まってから やさしく 返す
   * - こたえより けたが 少ない ときは、まだ 入れて いる とちゅうかも しれないので 自動では 返さない(「こたえあわせ」を 出す)
   */
  const want = normalize(ex.a);
  const latest = useRef(check);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => {
    latest.current = check;
  });
  useEffect(() => () => window.clearTimeout(timer.current), [hidden]);
  const enter = (value: string, el?: Element | null) => {
    window.clearTimeout(timer.current);
    const v = normalize(value);
    if (numeric && v === want) return check(value, el);
    onChange({ value, result: null });
    if (numeric && v.length >= want.length) timer.current = window.setTimeout(() => latest.current(value, el), WAIT);
  };
  const short = numeric && !!s.value && s.result === null && normalize(s.value).length < want.length;
  const help = s.miss > 0 && s.result !== "ok" ? helpFigure(ex) : undefined;
  const showHelpFig = help && (ex.photo || !(ex.fig && JSON.stringify(ex.fig) === JSON.stringify(help)));
  const hint = s.miss > 0 ? hintFor(ex, help ?? ex.fig) : undefined;
  // 考え方が 書いて ない ときは、図が あれば 図で、なければ ヒント(その問いの かぎ)を もう一度 見せる
  const why = ex.why ?? (help || ex.fig ? "ずで たしかめて、つぎの もんだいで もういちど やって みよう。" : hint);
  return (
    <li
      className={`mn-ex ${s.result ?? ""} ${className}`}
      hidden={hidden}
      onClick={(e) => {
        // カードの あいて いる ところを クリックしても 入力らんに カーソルが うつる
        if ((e.target as HTMLElement).closest("button, input, a, [role=button]")) return;
        e.currentTarget.querySelector<HTMLInputElement>(".mn-answer input")?.focus();
      }}
    >
      <div className="mn-ex-q"><span>{bun(ex.q)}</span><Speak text={plain(ex.q)} mini /></div>
      <Flash on={!!ex.flash} hidden={hidden} done={s.result === "ok"}>
      {tap ? (
        <div className="mn-fig mn-tap">
          <Figure fig={tap} pick={{ value: s.value || null, on: check, result: s.result === "ok" || s.result === "ng" ? s.result : null }} />
          <p className="mn-tap-cap" aria-hidden="true">
            <TapIcon />
            えの なかを タッチ
            {digitNames && <span className="mn-kbd">(キーボードの すうじでも えらべるよ)</span>}
          </p>
        </div>
      ) : ex.photo ? (
        <div className="mn-fig mn-ex-photo"><Image src={ex.photo.src} alt={plain(ex.photo.alt)} width={ex.photo.w} height={ex.photo.h} sizes="(max-width: 760px) 100vw, 640px" quality={90} /></div>
      ) : (
        fig && <div className="mn-fig">{fig}</div>
      )}
      </Flash>
      {tap ? null : ex.choices ? (
        // 長い えらびが 1つでも あれば、ぜんぶ 横いっぱいの 1列に そろえる(12/16 たか「選択肢のサイズ/文字寄せがブレる」)
        <div className={`mn-choices${ex.choices.some((c) => c.length > 6) ? " list" : " even"}`} style={{ ["--cw" as string]: Math.max(...ex.choices.map((c) => c.replace(/\{[^}]*\}/g, "").length)) }}>
          {orderChoices(ex).map((c, i) => (
            <button key={c} type="button" data-v={c} className={`mn-choice ${s.value === c ? "picked" : ""}`} onClick={(e) => check(c, e.currentTarget)}>
              {!digitNames && i < 9 && <span className="mn-choice-n" aria-hidden="true">{i + 1}</span>}
              {c.includes("{") ? bun(c) : c}
            </button>
          ))}
          <span className="mn-kbd" aria-hidden="true">キーボードの すうじでも えらべるよ</span>
        </div>
      ) : (
        <form
          className={`mn-answer ${numeric ? "num" : ""}`}
          onSubmit={(e) => {
            e.preventDefault();
            check(s.value, e.currentTarget);
          }}
        >
          <input
            key={s.miss}
            inputMode={numeric ? "none" : "text"}
            maxLength={numeric ? 5 : undefined}
            aria-label={`${label}の こたえ`}
            value={s.value}
            onChange={(e) => enter(e.target.value, e.currentTarget)}
          />
          {numeric && (
            <NumPad
              disabled={s.result === "ok"}
              onDigit={(d) => enter((s.result === "ng" ? "" : s.value).slice(0, 4) + d)}
              onBack={() => enter(s.result === "ng" ? "" : s.value.slice(0, -1))}
            />
          )}
          {numeric ? (
            // 数の こたえは 自動で たしかめる。けたが 多い こたえで、とちゅうで やめた ときだけ 出す(場所は とって おき、がめんを 動かさない)
            want.length > 1 && <button type="submit" className={short ? "" : "mn-answer-idle"} disabled={!short} aria-hidden={!short}>こたえあわせ</button>
          ) : (
            <>
              <button type="submit">こたえあわせ</button>
              <span className="mn-kbd" aria-hidden="true">Enterで こたえあわせ</span>
            </>
          )}
        </form>
      )}
      {s.result === "ok" && <div className="mn-res ok"><Burst /><Cheer /></div>}
      {s.result === "ok" && (ex.after || ex.then) && (
        <div className="mn-after">
          {ex.after && <div className="mn-fig"><Figure fig={ex.after} /></div>}
          {ex.then && <p className="mn-after-t">{bun(ex.then)}</p>}
        </div>
      )}
      {s.result === "ng" && <div key={s.miss} className="mn-res ng"><CharacterAnim id="noppy" anim="fall" size={52} label="" /><span>{bun(retryLine(ex, s.value, s.miss))}</span></div>}
      {s.result === "open" && (
        <div className="mn-res open"><span>{bun(`「${s.value}」と かんがえたんだね。どうして そう おもったのか、だれかに はなして みよう。`)}</span></div>
      )}
      {s.result === "open" && ex.then && <div className="mn-after"><p className="mn-after-t">{bun(ex.then)}</p></div>}
      {s.miss > 0 && s.result !== "ok" && (
        <div className="mn-help" aria-live="polite">
          {hint && <p className="mn-help-h"><TalkIcon id="harasensei" face="think" size={40} /><span>ヒント: {bun(hint)}</span></p>}
          {showHelpFig && <div className="mn-fig"><Figure fig={help} /></div>}
          {s.miss >= 2 &&
            (s.shown ? (
              <p className="mn-why">
                こたえは <b>{ex.a.includes("{") ? bun(ex.a) : ex.a}</b>。{why && bun(why)}
              </p>
            ) : (
              <button type="button" className="mn-why-btn" onClick={() => onChange({ shown: true })}>
                こたえと かんがえかたを みる
              </button>
            ))}
        </div>
      )}
    </li>
  );
}

function TapIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 26V11a3 3 0 0 1 6 0v12l9 2a4 4 0 0 1 3 4.6L36.5 38a6 6 0 0 1-6 5H25a6 6 0 0 1-4.6-2.2L13 32a3 3 0 0 1 4.4-4z" />
      <path d="M14 12a9 9 0 0 1 18 0" opacity={0.5} />
    </svg>
  );
}

function PracticeList({ items, figs, onAllDone, onStuck, more }: { items: Exercise[]; figs: React.ReactNode[]; /** 1つの 問題で 2回 まちがえた(学年の ない みちの「もとの なぞ」) */ onStuck?: () => void; /** clean: どれも 1かいめで できた(まちがい・こたえを 見る なし) */ onAllDone?: (clean: boolean) => void; /** ぜんぶ できた あとに 出す もの(べつの もんだい) */ more?: React.ReactNode }) {
  const [state, setState] = useState<State[]>(() => items.map(blank));
  const [cur, setCur] = useState(0);
  const all = useShowAll();
  const flow = useFlow();
  // 上の バーに いまの もんだいを しらせる(1もんめ = 1/n)
  const { setSub } = flow;
  useEffect(() => {
    if (items.length > 1) setSub((cur + 1) / items.length);
  }, [cur, items.length, setSub]);
  const root = useRef<HTMLDivElement>(null);
  useSlide(root, cur);
  const okCount = state.filter(solved).length;
  const allOpen = items.every((x) => x.open);
  const finished = okCount === items.length;
  const set = (i: number, patch: Partial<State>) => {
    const next = state.map((s, k) => (k === i ? { ...s, ...patch } : s));
    if (!state.every(solved) && next.every(solved)) onAllDone?.(next.every((x) => x.miss === 0 && !x.shown));
    if ((patch.miss ?? 0) >= 2 && state[i].miss < 2) onStuck?.();
    setState(next);
  };
  // つぎ = この あとの まだの 問題。なければ はじめから さがす
  const order = [...items.keys()].slice(cur + 1).concat([...items.keys()].slice(0, cur));
  const nextOpen = order.find((i) => !solved(state[i]));
  const here = state[cur];
  // こたえを 見た あとも さきへ すすめる(1もんで 止まったままに しない)
  const ready = solved(here) || here.shown;
  const lvNow = items[cur]?.lv;

  return (
    <div className="mn-practice-wrap" ref={root}>
      {!all && items.length > 1 && (
        <div className="mn-q-bar">
          <ol>
            {items.map((_, i) => (
              <li key={i} className={`${solved(state[i]) ? "done" : ""} ${i === cur ? "cur" : ""}`}>
                <button type="button" onClick={() => setCur(i)} aria-current={i === cur ? "step" : undefined} aria-label={`${i + 1}もんめ${solved(state[i]) ? "(できた)" : ""}`}>
                  <span>{i + 1}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      )}
      {!all && lvNow && (
        <p className="mn-lv solo">
          <span className={`mn-lv-n lv${lvNow}`}>{"だんかい " + lvNow}</span>
          <b>{LV[lvNow][0]}</b>
        </p>
      )}
      <ol className={`mn-practice ${all ? "" : "paged"}`}>
        {items.map((ex, i) => {
          const lv = ex.lv;
          const head = all && lv && lv !== items[i - 1]?.lv ? LV[lv] : null;
          return (
            <Fragment key={i}>
              {head && (
                <li className="mn-lv">
                  <span className={`mn-lv-n lv${lv}`}>{"だんかい " + lv}</span>
                  <b>{head[0]}</b>
                  <span>{head[1]}</span>
                </li>
              )}
              <ExItem ex={ex} fig={figs[i]} s={state[i]} onChange={(p) => set(i, p)} label={`${i + 1}もんめ`} hidden={!all && i !== cur} />
            </Fragment>
          );
        })}
      </ol>
      {!all && flow.inFlow ? (
        // 単元の 1本道の 中: 「つぎへ」は 1つだけ。まえから じゅんに すすみ、さいごの 問題の つぎは つぎの ばめん
        <div className="mn-pager">
          {cur > 0 || flow.inFlow ? (
            <button type="button" className="mx-btn ghost mn-pager-back" onClick={() => (cur > 0 ? setCur(cur - 1) : flow.back())}>
              もどる
            </button>
          ) : (
            <button type="button" className="mx-btn ghost mn-pager-back" disabled aria-hidden="true" tabIndex={-1}>もどる</button>
          )}
          <button type="button" className={`mx-btn mn-pager-next ${ready ? "ready" : "wait"}`} onClick={() => (cur < items.length - 1 ? setCur(cur + 1) : flow.next())}>
            {/* さいごの 問題までは「つぎの もんだい」、さいごだけ「つぎへ」(12/16 たか「つぎの ページに すすむ ように 見える」) */}
            {bun(gkBtn(cur < items.length - 1 ? "つぎの もんだい" : "つぎへ", flow.g))}
            <svg viewBox="0 0 24 24" width={22} height={22} aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
      ) : (
        !all && items.length > 1 && !finished && nextOpen !== undefined && (
          <div className="mn-pager">
            <button type="button" className="mx-btn ghost mn-pager-back" disabled aria-hidden="true" tabIndex={-1}>もどる</button>
            <button type="button" className={`mx-btn mn-pager-next ${ready ? "ready" : "wait"}`} onClick={() => setCur(nextOpen)}>
              {bun(gkBtn(ready ? "つぎの もんだい" : "あとで やる", flow.g))}
              <svg viewBox="0 0 24 24" width={22} height={22} aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </div>
        )
      )}
      {allOpen ? (
        <p className="mn-cap" style={{ marginTop: 16 }}>どれを えらんでも まちがいでは ないよ。えらんだ わけを ことばに することが たいせつ。</p>
      ) : (
        <p className={`mn-score ${finished ? "all" : ""}`} aria-live="polite">
          {items.length}もん ちゅう {okCount}もん せいかい
        </p>
      )}
      {!allOpen && finished && (
        <CheerDone />
      )}
      {(finished || all || !flow.inFlow) && more}
    </div>
  );
}

/** ステップの おわりの 1もん(できたら ステップに まるが つく) */
export function StepCheck({ ex, n, onDone }: { ex: Exercise; n: number; onDone?: () => void }) {
  const [s, setS] = useState<State>(blank);
  return (
    <ol className="mn-practice mn-step-check">
      <ExItem
        ex={ex}
        fig={ex.fig ? <Figure fig={ex.fig} /> : null}
        s={s}
        label={`ステップ${n}の たしかめ`}
        className="mn-ex-step"
        onChange={(p) => {
          const next = { ...s, ...p };
          // 正解を 決めない 問題(open)も、こたえたら できた
          if (solved(next) && !solved(s)) onDone?.();
          setS(next);
        }}
      />
    </ol>
  );
}

/**
 * ステップの たしかめを 1もんずつ。上に もんだいの 番号の 丸(れんしゅうと 同じ 形)。
 * すすむ ボタンは 下の「つぎへ」1つだけ(たか 12/16「つぎの もんだいに 気づかないで つぎへ を おしちゃう」):
 * k を わたすと Steps が「つぎへ」で つぎの もんだいへ すすめる。k が ない(?all=1 など)ときだけ 中に「つぎの もんだい」を 出す。
 */
export function StepChecks({ exs, n, k: kOut, onOk, onDone }: { exs: Exercise[]; n: number; /** いまの もんだい(Steps が もつ) */ k?: number; /** いまの もんだいが できた */ onOk?: (k: number) => void; onDone?: () => void }) {
  const flowG = useFlow().g;
  const [kIn, setKIn] = useState(0);
  const [okAt, setOkAt] = useState(-1);
  const k = kOut ?? kIn;
  const root = useRef<HTMLDivElement>(null);
  useSlide(root, k);
  const ok = okAt === k;
  const many = exs.length > 1;
  return (
    <div className="mn-step-checks" ref={root}>
      {many && (
        <div className="mn-q-bar mn-step-checks-bar">
          <ol>
            {exs.map((_, i) => {
              const did = i < k || (i === k && ok);
              return (
                <li key={i} className={`${did ? "done" : ""} ${i === k ? "cur" : ""}`}>
                  <span className="mn-q-dot" aria-hidden="true"><span>{i + 1}</span></span>
                </li>
              );
            })}
          </ol>
          <span className="mx-sr" aria-live="polite">{`${exs.length}もんの うち ${k + 1}もんめ`}</span>
        </div>
      )}
      <StepCheck
        key={k}
        ex={exs[k]}
        n={n}
        onDone={() => {
          setOkAt(k);
          onOk?.(k);
          if (k === exs.length - 1) onDone?.();
        }}
      />
      {kOut === undefined && many && ok && k < exs.length - 1 && (
        <button type="button" className="mx-btn sun mn-step-checks-next" onClick={() => setKIn(k + 1)}>
          {bun(gkBtn("つぎの もんだい", flowG))}
        </button>
      )}
    </div>
  );
}

/**
 * はじめは教科書の問題(items)。「べつの もんだい」を押すと、その単元の問題を
 * その場で つくって入れかえる(乱数は押したときに決めるので、表示のずれは起きない)。
 */
export default function Practice({
  items,
  figs,
  course,
  unit,
  mae,
}: {
  items: Exercise[];
  figs: React.ReactNode[];
  course?: string;
  unit?: string;
  /** 学年の ない みちの「もと」(michi-mae.ts)。つまずいたら この なぞを 見せる */
  mae?: { href: string; toi: string };
}) {
  const fromRoad = useFromRoad(course);
  const [stuck, setStuck] = useState<"no" | "open" | "closed">("no");
  const [round, setRound] = useState<{ n: number; items: Exercise[] } | null>(null);
  const can = !!course && !!unit && canGenerate(course, unit);
  const [showMae, maeOut] = useLeave(stuck === "open" && mae);
  const next = () => {
    if (!can) return;
    const seed = Math.floor(Math.random() * 2 ** 31);
    setRound((r) => ({ n: (r?.n ?? 0) + 1, items: generate(course!, unit!, seed) }));
  };
  const list = round ? round.items : items;
  const listFigs = round ? round.items.map((ex, i) => (ex.fig ? <Figure key={i} fig={ex.fig} /> : null)) : figs;

  return (
    <div>
      {round && <p className="mn-cap">べつの もんだい {round.n}かいめ</p>}
      <PracticeList
        key={round?.n ?? 0}
        items={list}
        figs={listFigs}
        onAllDone={course && unit ? () => markDone(`${course}/${unit}`) : undefined}
        onStuck={mae && fromRoad ? () => setStuck((x) => (x === "no" ? "open" : x)) : undefined}
        more={
          can && (
            <div className="mn-more">
              <button type="button" className="mn-more-btn" onClick={next}>
                べつの もんだいに ちょうせん
              </button>
              <span className="mn-cap">かずや ばめんが かわるよ。なんかいでも できる。</span>
            </div>
          )
        }
      />
      {/* みちから 来た 子が つまずいたら、もとの なぞを 1つ 見せる(1回だけ)。学年・単元名は 言わない(設計案 4.5) */}
      {showMae && (
        <div className={`mn-modoru${maeOut ? " is-leaving" : ""}`} role="dialog" aria-labelledby="mn-modoru-h">
          <p id="mn-modoru-h" className="mn-modoru-h">{bun("これが わかると、今{いま}の 問題{もんだい}も とけるよ")}</p>
          <p className="mn-modoru-nazo"><span className="q" aria-hidden="true">?</span><span>{bun(showMae.toi)}</span></p>
          <Link className="mx-btn mn-modoru-go" href={showMae.href}>いって みる</Link>
          <button type="button" className="mx-btn ghost mn-modoru-stay" onClick={() => setStuck("closed")}>このまま つづける</button>
        </div>
      )}
    </div>
  );
}

/**
 * なぞの たしかめ(学年の ない みち)。「もう わかる」と 思った 子が、単元の さいごの ほうの 問題を すこし とく。
 * どれも 1かいめで できたら とびこえ(markTobi)。まちがえたら とびこえない(けっかは つぎの ばめんの TashikameEnd が 見せる)。
 */
export function Tashikame({ items, id }: { items: Exercise[]; id: string }) {
  return (
    <PracticeList
      items={items}
      figs={items.map((ex, i) => (ex.fig ? <Figure key={i} fig={ex.fig} /> : null))}
      onAllDone={(clean) => {
        kazuNazo(id, "t", clean ? 1 : 0);
        if (clean) markTobi(id);
      }}
    />
  );
}
