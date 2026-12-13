"use client";

import { Fragment, useState } from "react";
import { canGenerate, generate } from "@/lib/manabi/gen";
import { helpFigure, hintFor } from "@/lib/manabi/scaffold";
import type { Exercise, Figure as Fig } from "@/lib/manabi/types";
import Burst from "./Burst";
import Figure, { pickValues } from "./Figure";
import { Illust } from "./Illust";

/*
 * れんしゅう問題。こたえは端末の中だけで確かめ、どこにも送らない。
 * 図(SVG)はサーバー側で描いたものを figs として受け取る。
 * 問題をつくれる単元では「べつの もんだい」で、毎回ちがう問題に とりくめる。
 */

type State = { value: string; result: "ok" | "ng" | "open" | null; miss: number; shown: boolean };
const blank = (): State => ({ value: "", result: null, miss: 0, shown: false });

function normalize(s: string) {
  // 全角数字・空白を半角にそろえる
  return s
    .replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
    .replace(/\s+/g, "")
    .trim();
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
}: {
  ex: Exercise;
  fig: React.ReactNode;
  s: State;
  onChange: (patch: Partial<State>) => void;
  label: string;
  className?: string;
}) {
  const check = (value: string) => {
    if (ex.open) return onChange({ value, result: "open" });
    const ok = normalize(value) === normalize(ex.a);
    onChange({ value, result: ok ? "ok" : "ng", miss: ok ? s.miss : s.miss + 1 });
  };
  const tap = tapFig(ex);
  const help = s.miss > 0 && s.result !== "ok" ? helpFigure(ex) : undefined;
  const showHelpFig = help && !(ex.fig && JSON.stringify(ex.fig) === JSON.stringify(help));
  return (
    <li className={`mn-ex mx-reveal ${s.result ?? ""} ${className}`}>
      <div className="mn-ex-q">{ex.q}</div>
      {tap ? (
        <div className="mn-fig mn-tap">
          <Figure fig={tap} pick={{ value: s.value || null, on: check, result: s.result === "ok" || s.result === "ng" ? s.result : null }} />
          <p className="mn-tap-cap" aria-hidden="true">
            <TapIcon />
            えの なかを タッチ
          </p>
        </div>
      ) : (
        fig && <div className="mn-fig">{fig}</div>
      )}
      {tap ? null : ex.choices ? (
        <div className="mn-choices">
          {ex.choices.map((c) => (
            <button key={c} type="button" className={`mn-choice ${s.value === c ? "picked" : ""}`} onClick={() => check(c)}>
              {c}
            </button>
          ))}
        </div>
      ) : (
        <form
          className="mn-answer"
          onSubmit={(e) => {
            e.preventDefault();
            check(s.value);
          }}
        >
          <input
            key={s.miss}
            inputMode={/^[0-9]+$/.test(ex.a) ? "numeric" : "text"}
            aria-label={`${label}の こたえ`}
            value={s.value}
            onChange={(e) => onChange({ value: e.target.value, result: null })}
          />
          <button type="submit">こたえあわせ</button>
        </form>
      )}
      {s.result === "ok" && <div className="mn-res ok"><Burst />せいかい!</div>}
      {s.result === "ng" && <div className="mn-res ng">おしい! もういちど やって みよう</div>}
      {s.result === "open" && (
        <div className="mn-res open">「{s.value}」と かんがえたんだね。どうして そう おもったのか、だれかに はなして みよう。</div>
      )}
      {s.miss > 0 && s.result !== "ok" && (
        <div className="mn-help" aria-live="polite">
          <p className="mn-help-h"><Illust name="harasensei" size={40} /><span>ヒント: {hintFor(ex, help ?? ex.fig)}</span></p>
          {showHelpFig && <div className="mn-fig"><Figure fig={help} /></div>}
          {s.miss >= 2 &&
            (s.shown ? (
              <p className="mn-why">
                こたえは <b>{ex.a}</b>。{ex.why ?? "ずで たしかめて、つぎの もんだいで もういちど やって みよう。"}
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

function PracticeList({ items, figs }: { items: Exercise[]; figs: React.ReactNode[] }) {
  const [state, setState] = useState<State[]>(() => items.map(blank));
  const okCount = state.filter((s) => s.result === "ok" || s.result === "open").length;
  const allOpen = items.every((x) => x.open);
  const set = (i: number, patch: Partial<State>) => setState((prev) => prev.map((s, k) => (k === i ? { ...s, ...patch } : s)));

  return (
    <div>
      <ol className="mn-practice">
        {items.map((ex, i) => {
          const lv = ex.lv;
          const head = lv && lv !== items[i - 1]?.lv ? LV[lv] : null;
          return (
            <Fragment key={i}>
              {head && (
                <li className="mn-lv">
                  <span className={`mn-lv-n lv${lv}`}>{"だんかい " + lv}</span>
                  <b>{head[0]}</b>
                  <span>{head[1]}</span>
                </li>
              )}
              <ExItem ex={ex} fig={figs[i]} s={state[i]} onChange={(p) => set(i, p)} label={`${i + 1}もんめ`} />
            </Fragment>
          );
        })}
      </ol>
      {allOpen ? (
        <p className="mn-cap" style={{ marginTop: 16 }}>どれを えらんでも まちがいでは ないよ。えらんだ わけを ことばに することが たいせつ。</p>
      ) : (
        <p className={`mn-score ${okCount === items.length ? "all" : ""}`} aria-live="polite">
          {items.length}もん ちゅう {okCount}もん せいかい
        </p>
      )}
      {!allOpen && okCount === items.length && (
        <div className="mn-say mn-cheer">
          <span className="who"><Illust name="hinopon" size={64} /><small>ひのぽん</small></span>
          <p>ぜんぶ できたぽん! やったー!</p>
        </div>
      )}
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
          if (next.result === "ok" && s.result !== "ok") onDone?.();
          setS(next);
        }}
      />
    </ol>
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
}: {
  items: Exercise[];
  figs: React.ReactNode[];
  course?: string;
  unit?: string;
}) {
  const [round, setRound] = useState<{ n: number; items: Exercise[] } | null>(null);
  const can = !!course && !!unit && canGenerate(course, unit);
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
      <PracticeList key={round?.n ?? 0} items={list} figs={listFigs} />
      {can && (
        <div className="mn-more">
          <button type="button" className="mn-more-btn" onClick={next}>
            べつの もんだいに ちょうせん
          </button>
          <span className="mn-cap">かずや ばめんが かわるよ。なんかいでも できる。</span>
        </div>
      )}
    </div>
  );
}
