"use client";

import { useState } from "react";
import { canGenerate, generate } from "@/lib/manabi/gen";
import type { Exercise } from "@/lib/manabi/types";
import Burst from "./Burst";
import Figure from "./Figure";
import { Illust } from "./Illust";

/*
 * れんしゅう問題。こたえは端末の中だけで確かめ、どこにも送らない。
 * 図(SVG)はサーバー側で描いたものを figs として受け取る。
 * 問題をつくれる単元では「べつの もんだい」で、毎回ちがう問題に とりくめる。
 */

type State = { value: string; result: "ok" | "ng" | "open" | null };

function normalize(s: string) {
  // 全角数字・空白を半角にそろえる
  return s
    .replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
    .replace(/\s+/g, "")
    .trim();
}

function PracticeList({ items, figs }: { items: Exercise[]; figs: React.ReactNode[] }) {
  const [state, setState] = useState<State[]>(() => items.map(() => ({ value: "", result: null })));
  const okCount = state.filter((s) => s.result === "ok" || s.result === "open").length;
  const allOpen = items.every((x) => x.open);

  const set = (i: number, patch: Partial<State>) =>
    setState((prev) => prev.map((s, k) => (k === i ? { ...s, ...patch } : s)));

  const [tries, setTries] = useState(0);
  const check = (i: number, value: string) => {
    if (items[i].open) {
      set(i, { value, result: "open" });
      return;
    }
    const ok = normalize(value) === normalize(items[i].a);
    set(i, { value, result: ok ? "ok" : "ng" });
    setTries((t) => t + 1);
  };

  return (
    <div>
      <ol className="mn-practice">
        {items.map((ex, i) => {
          const s = state[i];
          return (
            <li key={s.result === "ng" ? `${i}-${tries}` : i} className={`mn-ex mx-reveal ${s.result ?? ""}`}>
              <div className="mn-ex-q">{ex.q}</div>
              {figs[i] && <div className="mn-fig">{figs[i]}</div>}
              {ex.choices ? (
                <div className="mn-choices">
                  {ex.choices.map((c) => (
                    <button
                      key={c}
                      type="button"
                      className={`mn-choice ${s.value === c ? "picked" : ""}`}
                      onClick={() => check(i, c)}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              ) : (
                <form
                  className="mn-answer"
                  onSubmit={(e) => {
                    e.preventDefault();
                    check(i, s.value);
                  }}
                >
                  <input
                    inputMode={/^[0-9]+$/.test(ex.a) ? "numeric" : "text"}
                    aria-label={`${i + 1}もんめの こたえ`}
                    value={s.value}
                    onChange={(e) => set(i, { value: e.target.value, result: null })}
                  />
                  <button type="submit">こたえあわせ</button>
                </form>
              )}
              {s.result === "ok" && <div className="mn-res ok"><Burst />せいかい!</div>}
              {s.result === "ng" && <div className="mn-res ng">もういちど かんがえてみよう</div>}
              {s.result === "open" && (
                <div className="mn-res open">「{s.value}」と かんがえたんだね。どうして そう おもったのか、だれかに はなして みよう。</div>
              )}
            </li>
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
