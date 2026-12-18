"use client";

import { useRunTop } from "./useRunTop";
import { oto } from "@/lib/manabi/oto";
import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { CharacterAnim } from "@/components/hinopon/Character";
import { makeRng, parse, recOf, saveRound, serverSnapshot, snapshot, subscribe } from "@/lib/manabi/drill";
import { MOJI, mojiRound, type MojiLesson, type MojiQ, type MojiWord } from "@/lib/manabi/moji";
import Burst from "./Burst";
import Cheer, { CheerAnim } from "./Cheer";
import { Illust } from "./Illust";
import KanjiStrokes, { KanjiTrace } from "./KanjiStrokes";
import { Speak, say, useCanSpeak } from "./Speak";
import { bun } from "./bun";
import "./drill.css";
import "./gojuon.css";
import "./moji.css";

/*
 * ひらがな ドリル(/manabi/moji)。読めなくても すすめる ひらがなの ドリル。
 * 問題の しくみは src/lib/manabi/moji.ts。きろくは れんしゅうドリル(drill.ts)と おなじ ところに のこす。
 * 問題文は みじかく、出た ときに 声でも 読む。字の 説明は 書かない(絵と 声と タッチで つたえる)。
 */

type Phase = "ask" | "ok" | "show";
type Dot = "todo" | "ok1" | "ok2" | "ng";

/** ことばの 絵 */
function Pic({ word, size }: { word: MojiWord; size: number }) {
  if (word.img) return <Image src={word.img} alt="" width={size} height={size} className="mj-img" quality={90} />;
  if (word.icon) return <Illust name={word.icon} size={size} />;
  return null;
}

/** 声の ボタン(大きい)。おすと もう一度 きける */
function Ear({ text }: { text: string }) {
  const can = useCanSpeak();
  if (!can) return null;
  return (
    <button type="button" className="mj-ear" onClick={() => say(text, 0.8)} aria-label="もう いちど きく">
      <svg viewBox="0 0 24 24" width={44} height={44} aria-hidden="true">
        <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" />
        <path d="M16 8.5c1.5 2 1.5 5 0 7M18.8 6c3 3.5 3 8.5 0 12" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" />
      </svg>
    </button>
  );
}

/** 問題の ひとこと(みじかく。出た ときに 声でも 読む) */
const LEAD: Record<MojiQ["kind"], string> = {
  kiku: "きこえた もじは どれ?",
  e: "この ことばの えは どれ?",
  narabe: "なまえを ならべよう",
  nazoru: "なぞって みよう",
};
/** 問題が 出た ときに 読む 声(字が 読めない 子にも、何を するかが つたわる ように) */
/** 1字を 声に するときは カタカナで 読ませる(は・へ・を が くっつきの 読み「わ・え・お」に ならない ように) */
const kana = (ch: string) => String.fromCharCode(ch.charCodeAt(0) + 0x60);

const voiceOf = (q: MojiQ) =>
  q.kind === "kiku" ? `${kana(q.ans)}。${kana(q.ans)} は どれかな?` : q.kind === "e" ? "この ことばの えは どれかな?" : q.kind === "narabe" ? `${q.word.w}。なまえを ならべよう` : `${kana(q.ch)} を なぞって みよう`;

type End = "again" | "next" | "back";

function Run({ lesson, round, onEnd }: { lesson: MojiLesson; round: number; onEnd: (to: End) => void }) {
  const nextLesson = MOJI[MOJI.findIndex((l) => l.id === lesson.id) + 1];
  const [initial] = useState<MojiQ[]>(() => mojiRound(lesson.id, makeRng(Date.now()), recOf(parse(snapshot()), lesson.id).miss));
  const [qs, setQs] = useState<MojiQ[]>(initial);
  const keys = initial.map((q) => q.key);
  const [i, setI] = useState(0);
  /** 問題が かわったら、問題の いちばん 上を 見せる(下に スクロールした まま だと 問題文が 画面の 外に なる) */
  const top = useRunTop<HTMLDivElement>(i);
  const [phase, setPhase] = useState<Phase>("ask");
  const [got, setGot] = useState<string | null>(null);
  const [placed, setPlaced] = useState<number[]>([]);
  const [miss1, setMiss1] = useState(false);
  const [shake, setShake] = useState<number | null>(null);
  const [dots, setDots] = useState<Record<string, Dot>>({});
  const first = useRef(new Set<string>());
  const missed = useRef(new Set<string>());
  const requeued = useRef<Record<string, number>>({});
  const start = useRef(0);
  const [result, setResult] = useState<{ first: number; missed: string[]; stamps: number } | null>(null);
  const q = qs[i];

  useEffect(() => {
    start.current = Date.now();
  }, []);

  const finish = () => {
    const f = [...first.current];
    const m = [...missed.current];
    saveRound(lesson.id, f, m, Date.now() - start.current);
    setResult({ first: f.length, missed: m, stamps: recOf(parse(snapshot()), lesson.id).stamps });
  };

  const next = () => {
    setPhase("ask");
    setGot(null);
    setPlaced([]);
    setMiss1(false);
    if (i + 1 >= qs.length) finish();
    else setI(i + 1);
  };
  const nextRef = useRef(next);
  useEffect(() => {
    nextRef.current = next;
  });
  useEffect(() => {
    if (phase !== "ok") return;
    const id = window.setTimeout(() => nextRef.current(), 900);
    return () => window.clearTimeout(id);
  }, [phase, i]);

  const ok = (clean: boolean) => {
    if (!q) return;
    const firstTry = clean && !missed.current.has(q.key);
    if (firstTry) first.current.add(q.key);
    oto("ok");
    setDots((d) => ({ ...d, [q.key]: firstTry ? "ok1" : "ok2" }));
    setPhase("ok");
  };
  const ng = () => {
    if (!q) return;
    missed.current.add(q.key);
    first.current.delete(q.key);
    oto("ng");
    setDots((d) => ({ ...d, [q.key]: "ng" }));
    setPhase("show");
    // こたえを 声で もう一度(まちがえた ときに 正しい 読みを きく)
    say(q.kind === "kiku" ? kana(q.ans) : q.kind === "nazoru" ? kana(q.ch) : q.word.w, 0.8);
    const n = requeued.current[q.key] ?? 0;
    if (n < 1) {
      requeued.current[q.key] = n + 1;
      setQs((list) => [...list, q]);
    }
  };

  // えらぶ 問題: 1回で あたれば せいかい、ちがえば こたえを 見せる
  const pick = (v: string, ans: string) => {
    if (phase !== "ask") return;
    setGot(v);
    if (v === ans) ok(true);
    else ng();
  };

  // ならべる 問題: つぎの 字を おせば はまる。ちがう 字は ぷるっと ゆれる(2回 ちがえたら こたえを 見せる)
  const tap = (j: number) => {
    if (!q || q.kind !== "narabe" || phase !== "ask" || placed.includes(j)) return;
    const want = q.word.w[placed.length];
    if (q.tiles[j] === want) {
      const np = [...placed, j];
      setPlaced(np);
      if (np.length === q.word.w.length) {
        say(q.word.w, 0.8);
        ok(!miss1);
      }
      return;
    }
    setShake(j);
    window.setTimeout(() => setShake(null), 400);
    if (miss1) ng();
    else {
      oto("ng");
      setMiss1(true);
    }
  };

  // 問題が 出たら、何を するかを 声で 読む
  useEffect(() => {
    if (q && !result) say(voiceOf(q), 0.85);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, result]);

  if (result) {
    return (
      <div className="dr-run dr-end mx-run mx-s-kokugo">
        <CheerAnim size={120} label="なかまが よろこぶ" />
        <h2>{bun("ゴール!")}</h2>
        <p className="mj-end-chars" lang="ja">{lesson.chars}</p>
        <div className="dr-dots mj-end-dots" aria-label={`${keys.length}もん ちゅう ${result.first}もん 1かいで できた`}>
          {keys.map((k) => (
            <i key={k} className={dots[k] === "ok1" ? "ok1" : "todo"} />
          ))}
        </div>
        {round >= 3 && <p className="mj-rest">{bun("たくさん がんばったね。めを やすめよう。")}</p>}
        <div className="dr-end-btns">
          {nextLesson ? (
            <button type="button" className="mx-btn" onClick={() => onEnd("next")}>
              {bun("つぎの もじへ")} <span className="mj-next-ch" lang="ja">{nextLesson.chars[0]}</span>
            </button>
          ) : (
            <button type="button" className="mx-btn" onClick={() => onEnd("back")}>
              {bun("もじを えらぶ")}
            </button>
          )}
          <button type="button" className="mx-btn ghost" onClick={() => onEnd("again")}>
            {bun("もういちど")}
          </button>
        </div>
      </div>
    );
  }
  if (!q) return null;
  const extra = qs.length - initial.length;

  return (
    <div className="dr-run mj-run mx-run mx-s-kokugo" ref={top}>
      <div className="dr-top">
        <div className="dr-dots" aria-label={`${i + 1}もんめ`}>
          {keys.map((k) => (
            <i key={k} className={dots[k] ?? (k === q.key ? "now" : "todo")} />
          ))}
          {extra > 0 && i >= initial.length && <span className="mx-chip">もういちど</span>}
        </div>
        <button type="button" className="dr-close" onClick={() => onEnd("back")}>
          おわる
        </button>
      </div>

      <div className="mj-lead">
        <p>{bun(LEAD[q.kind])}</p>
        {q.kind !== "kiku" && <Speak text={voiceOf(q)} mini />}
      </div>

      <div className={`mj-q ${phase}`} key={`${i}-${q.key}`}>
        {q.kind === "kiku" && <Ear text={kana(q.ans)} />}
        {q.kind === "e" && (
          <div className={`mj-word${q.word.w.length >= 4 ? " long" : ""}`} lang="ja">
            {q.word.w}
          </div>
        )}
        {q.kind === "narabe" && (
          <>
            <button type="button" className="mj-pic" onClick={() => say(q.word.w, 0.8)} aria-label="なまえを きく">
              <Pic word={q.word} size={150} />
            </button>
            <div className="mj-slots" lang="ja">
              {[...q.word.w].map((c, j) => (
                <span key={j} className={j < placed.length || phase === "show" ? "fill" : ""}>
                  {j < placed.length || phase === "show" ? c : ""}
                </span>
              ))}
            </div>
          </>
        )}
        {q.kind === "nazoru" && (
          <div className="mj-nazoru">
            <KanjiStrokes c={q.ch} grade="kana" />
            <KanjiTrace c={q.ch} grade="kana" />
          </div>
        )}
        {phase === "ok" && (
          <span className="dr-burst">
            <Burst />
          </span>
        )}
      </div>

      {q.kind === "kiku" && (
        <div className="dr-choices mj-chars">
          {q.choices.map((c) => (
            <button
              key={c}
              type="button"
              lang="ja"
              className={got ? (c === q.ans ? "right" : c === got ? "wrong" : "dim") : ""}
              onClick={() => pick(c, q.ans)}
              disabled={!!got}
            >
              {c}
            </button>
          ))}
        </div>
      )}
      {q.kind === "e" && (
        <div className="dr-choices mj-pics">
          {q.choices.map((w) => (
            <button
              key={w.w}
              type="button"
              className={got ? (w.w === q.word.w ? "right" : w.w === got ? "wrong" : "dim") : ""}
              onClick={() => pick(w.w, q.word.w)}
              disabled={!!got}
              aria-label={got ? w.w : undefined}
            >
              <Pic word={w} size={84} />
            </button>
          ))}
        </div>
      )}
      {q.kind === "narabe" && (
        <div className="dr-choices mj-chars">
          {q.tiles.map((c, j) => (
            <button
              key={j}
              type="button"
              lang="ja"
              className={`${placed.includes(j) ? "used" : ""} ${shake === j ? "shake" : ""}`}
              onClick={() => tap(j)}
              disabled={placed.includes(j) || phase !== "ask"}
            >
              {c}
            </button>
          ))}
        </div>
      )}
      {q.kind === "nazoru" && phase === "ask" && (
        <div className="mj-done">
          <button type="button" className="mx-btn" onClick={() => ok(true)}>
            {bun("かけた")}
          </button>
        </div>
      )}

      {/* こたえの あとの ことばと「つぎへ」は いちばん 下(えらぶ ものが ずれない ように) */}
      <div className="dr-msg" aria-live="polite">
        {phase === "ok" && (
          <p className="ok">
            <Cheer size={44} />
          </p>
        )}
        {phase === "ask" && miss1 && (
          <p className="ng">
            <CharacterAnim id="noppy" anim="fall" size={44} label="" />
            {bun("おしい!")}
          </p>
        )}
        {phase === "show" && (
          <div className="show">
            <p>{q.kind === "kiku" ? <>{bun("こたえは")} <b className="mj-ans" lang="ja">{q.ans}</b>{bun("。あとで もういちど でるよ。")}</> : bun("こたえは みどりの わく。あとで もういちど でるよ。")}</p>
            <button type="button" className="mx-btn" onClick={next} autoFocus>
              つぎへ
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- みち(レッスンを えらぶ) ---------- */

export default function MojiBoard() {
  const mem = parse(useSyncExternalStore(subscribe, snapshot, serverSnapshot));
  const [cur, setCur] = useState<MojiLesson | null>(null);
  const [round, setRound] = useState(0);
  const [runKey, setRunKey] = useState(0);
  const top = useRef<HTMLDivElement>(null);
  const open = (l: MojiLesson) => {
    setRound((n) => n + 1);
    setCur(l);
    setRunKey((n) => n + 1);
  };
  useEffect(() => {
    const el = top.current;
    if (!runKey || !el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 84;
    if (Math.abs(window.scrollY - y) > 4) window.scrollTo({ top: y });
  }, [runKey]);

  // つぎに やる レッスン = スタンプの ない いちばん はじめ
  const nextId = MOJI.find((l) => recOf(mem, l.id).stamps === 0)?.id;

  return (
    <div ref={top} className="mj-board">
      {cur ? (
        <Run
          key={runKey}
          lesson={cur}
          round={round}
          onEnd={(to) => {
            const nx = MOJI[MOJI.findIndex((l) => l.id === cur.id) + 1];
            if (to === "again") open(cur);
            else if (to === "next" && nx) open(nx);
            else setCur(null);
          }}
        />
      ) : (
        <ol className="mj-path">
          {MOJI.map((l, k) => {
            const st = recOf(mem, l.id).stamps;
            const state = st > 0 ? "done" : l.id === nextId ? "next" : "todo";
            return (
              <li key={l.id} className={state} style={{ ["--k" as string]: k }}>
                <button type="button" onClick={() => open(l)} aria-label={`${l.title}${st > 0 ? "(できた)" : ""}`}>
                  <span className="mj-dot" lang="ja">
                    {l.chars[0]}
                  </span>
                  <span className="mj-name" lang="ja">
                    {l.title}
                  </span>
                  {state === "next" && <span className="mj-go">{bun(k === 0 ? "はじめる" : "つぎ")}</span>}
                </button>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
