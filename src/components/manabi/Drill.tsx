"use client";

import { oto } from "@/lib/manabi/oto";
import Cheer from "./Cheer";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { CharacterAnim, CharacterIcon } from "@/components/hinopon/Character";
import type { Kanji } from "@/lib/manabi/kanji1";
import { record as recordKanji } from "@/lib/manabi/kanji-memory";
import {
  CALC,
  ROUND,
  calcRound,
  kanjiRound,
  makeRng,
  opText,
  parse,
  recOf,
  saveRound,
  serverSnapshot,
  snapshot,
  subscribe,
  timeText,
  type CalcDrill,
  type CalcQ,
  type DrillQ,
  type KanjiQ,
} from "@/lib/manabi/drill";
import Burst from "./Burst";
import { bun } from "./bun";
import { gkPage } from "@/lib/manabi/gakunen-ji";
import "./drill.css";
import { CheerAnim } from "./Cheer";

/*
 * れんしゅうドリル。学年の ドリルを えらぶ → 10もんの ラウンド → けっかと スタンプ。
 * しくみの 考え方は src/lib/manabi/drill.ts の はじめの コメント。
 * 1・2年は 分かち書き、3年からは .mx-kanji で ふつうに 折る。
 */

type Kind = { id: string; title: string; ex: string; subj: "sansu" | "kokugo"; make: (miss: string[], seen: string[]) => DrillQ[] };

/** はなまる(スタンプ)。かさなった 花びらと まんなかの うずまき */
function Hanamaru({ on, size = 30 }: { on: boolean; size?: number }) {
  const petals = Array.from({ length: 8 }, (_, i) => {
    const a = (i / 8) * Math.PI * 2;
    return <circle key={i} cx={20 + Math.cos(a) * 11} cy={20 + Math.sin(a) * 11} r={7} />;
  });
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} className={`dr-hana ${on ? "on" : ""}`} aria-hidden="true">
      <g className="p">{petals}</g>
      <circle cx="20" cy="20" r="10" className="c" />
      <path d="M20 14.5a5.5 5.5 0 1 1-5.4 6.6a3.6 3.6 0 1 1 6.9-1.4" className="s" />
    </svg>
  );
}

function StampCard({ stamps, fresh = false, size = 22 }: { stamps: number; fresh?: boolean; size?: number }) {
  const full = Math.floor(stamps / 10);
  const cur = stamps % 10 === 0 && stamps > 0 && fresh ? 10 : stamps % 10;
  return (
    <div className="dr-stamps" aria-label={`スタンプ ${stamps}こ`}>
      {Array.from({ length: 10 }, (_, i) => (
        <span key={i} className={fresh && i === cur - 1 ? "new" : ""}>
          <Hanamaru on={i < cur} size={size} />
        </span>
      ))}
      {full > 0 && <b className="dr-full">×{full}まい</b>}
    </div>
  );
}

const t = (g: number, low: string, high: string) => (g <= 2 ? low : high);

/** ちがう 数を 入れた あと、返すまでに まつ 時間(つづきの 数字を 入れる 間。Practice と おなじ) */
const WAIT = 1100;

/* ---------- 1もんの こたえる ところ ---------- */

function CalcAsk({ q, slots, active, setActive, state }: { q: CalcQ; slots: string[]; active: number; setActive: (i: number) => void; state: string }) {
  const box = (i: number) => (
    <button
      type="button"
      className={`dr-box ${active === i ? "on" : ""} ${state}`}
      onClick={() => setActive(i)}
      style={{ ["--w" as string]: `${String(q.ans[i]).length * 0.62 + 0.6}em` }}
      aria-label={i === 0 ? "こたえ" : "あまり"}
    >
      {slots[i] || ""}
    </button>
  );
  return (
    <div className="dr-calc" aria-live="polite">
      <span className="dr-num">{q.a}</span>
      <span className="dr-op">{opText(q.op)}</span>
      <span className="dr-num">{q.b}</span>
      <span className="dr-op">=</span>
      {box(0)}
      {q.op === "÷r" && (
        <>
          <span className="dr-amari">あまり</span>
          {box(1)}
        </>
      )}
    </div>
  );
}

function Pad({ onKey, ready }: { onKey: (k: string) => void; ready: boolean }) {
  const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "del", "0", "ok"];
  return (
    <div className="dr-pad">
      {keys.map((k) => (
        <button
          key={k}
          type="button"
          className={k === "ok" ? "ok" : k === "del" ? "del" : ""}
          onClick={() => onKey(k)}
          disabled={k === "ok" && !ready}
          aria-label={k === "del" ? "1もじ けす" : k === "ok" ? "こたえる" : k}
        >
          {k === "del" ? (
            <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
              <path d="M9 5h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-6-7z" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
              <path d="M12 9.5l5 5M17 9.5l-5 5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          ) : k === "ok" ? (
            "こたえる"
          ) : (
            k
          )}
        </button>
      ))}
    </div>
  );
}

function KanjiAsk({ q, got }: { q: KanjiQ; got: string | null }) {
  if (q.kind === "yomi")
    return (
      <div className="dr-kword">
        <span className="dr-kana">{got ? q.reading : " "}</span>
        <div lang="ja">{q.word}</div>
      </div>
    );
  return (
    <div className="dr-kword">
      <span className="dr-kana">{q.reading}</span>
      <div lang="ja">
        {[...q.word].map((ch, j) =>
          ch === q.target ? (
            <span key={j} className={`dr-blank ${got ? "fill" : ""}`}>
              {got ? q.target : ""}
            </span>
          ) : (
            <span key={j}>{ch}</span>
          ),
        )}
      </div>
    </div>
  );
}

/* ---------- 1ラウンド ---------- */

type Phase = "ask" | "ok" | "retry" | "show";
type Dot = "todo" | "ok1" | "ok2" | "ng";

function Run({ g, kind, round, onEnd }: { g: number; kind: Kind; round: number; onEnd: (again: boolean) => void }) {
  const [initial] = useState<DrillQ[]>(() => {
    const r = recOf(parse(snapshot()), kind.id);
    return kind.make(r.miss, r.seen);
  });
  const [qs, setQs] = useState<DrillQ[]>(initial);
  const keys = initial.map((q) => q.key);
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState<Phase>("ask");
  const [tries, setTries] = useState(0);
  const [slots, setSlots] = useState<string[]>(["", ""]);
  const [active, setActive] = useState(0);
  const [got, setGot] = useState<string | null>(null);
  const [streak, setStreak] = useState(0);
  const [dots, setDots] = useState<Record<string, Dot>>({});
  const first = useRef(new Set<string>());
  const missed = useRef(new Set<string>());
  const requeued = useRef<Record<string, number>>({});
  const start = useRef(0);
  const [result, setResult] = useState<{ ms: number; first: number; missed: string[]; best: boolean; stamps: number } | null>(null);
  const q = qs[i];

  useEffect(() => {
    start.current = Date.now();
  }, []);

  const finish = () => {
    const ms = Date.now() - start.current;
    const f = [...first.current];
    const m = [...missed.current];
    const { best } = saveRound(kind.id, f, m, ms);
    setResult({ ms, first: f.length, missed: m, best, stamps: recOf(parse(snapshot()), kind.id).stamps });
  };

  const next = () => {
    setPhase("ask");
    setTries(0);
    setSlots(["", ""]);
    setActive(0);
    setGot(null);
    if (i + 1 >= qs.length) finish();
    else setI(i + 1);
  };
  const nextRef = useRef(next);
  useEffect(() => {
    nextRef.current = next;
  });

  // せいかいの あとは すこし まって つぎへ
  useEffect(() => {
    if (phase !== "ok") return;
    const id = window.setTimeout(() => nextRef.current(), 750);
    return () => window.clearTimeout(id);
  }, [phase, i]);

  const judge = (ok: boolean, pick?: string) => {
    if (!q || phase === "ok" || phase === "show") return;
    if (pick) setGot(pick);
    const firstTry = tries === 0 && !missed.current.has(q.key);
    if (q.kind === "kaki" && tries === 0 && !requeued.current[q.key]) recordKanji(q.key, ok);
    oto(ok ? "ok" : "ng");
    if (ok) {
      if (firstTry) first.current.add(q.key);
      setStreak((s) => s + 1);
      setDots((d) => ({ ...d, [q.key]: firstTry ? "ok1" : "ok2" }));
      setPhase("ok");
      return;
    }
    setStreak(0);
    // 計算は 1回だけ その場で やりなおせる。2回目も ちがえば 答えを 見せる
    if (q.kind === "calc" && tries === 0) {
      setTries(1);
      setPhase("retry");
      setSlots(["", ""]);
      setActive(0);
      return;
    }
    missed.current.add(q.key);
    first.current.delete(q.key);
    setDots((d) => ({ ...d, [q.key]: "ng" }));
    setPhase("show");
    // ラウンドの さいごに もう一度(1つの 問題は 2回まで)
    const n = requeued.current[q.key] ?? 0;
    if (n < 2) {
      requeued.current[q.key] = n + 1;
      setQs((list) => [...list, q]);
    }
  };

  const calcReady = q?.kind === "calc" && slots[0] !== "" && (q.op !== "÷r" || slots[1] !== "");
  const timer = useRef<number | undefined>(undefined);
  const judgeRef = useRef(judge);
  useEffect(() => {
    judgeRef.current = judge;
  });
  useEffect(() => () => window.clearTimeout(timer.current), [i]);
  const pickBox = (n: number) => {
    window.clearTimeout(timer.current);
    setActive(n);
  };
  const onPad = (k: string) => {
    if (!q || q.kind !== "calc" || phase === "ok" || phase === "show") return;
    window.clearTimeout(timer.current);
    if (phase === "retry") setPhase("ask");
    if (k === "del") {
      setSlots((s) => s.map((v, j) => (j === active ? v.slice(0, -1) : v)));
      return;
    }
    if (k === "ok") {
      if (q.op === "÷r" && active === 0 && slots[1] === "") {
        setActive(1);
        return;
      }
      if (!calcReady) return;
      judge(q.ans.every((a, j) => String(a) === slots[j]));
      return;
    }
    const max = String(q.ans[active]).length + 1;
    const cur = slots[active];
    const nv = cur.length < max ? (cur === "0" ? k : cur + k) : cur;
    const ns = slots.map((v, j) => (j === active ? nv : v));
    setSlots(ns);
    autoCheck(ns);
  };

  /*
   * 押した ときに すぐ たしかめる(「こたえる」を 押さなくて いい。docs/manabi-hensan.md 4.6)
   * - あって いたら、その場で「せいかい」
   * - ちがう ときは すぐ ×に しない。つづきの 数字を 入れるかも しれないので、ひと呼吸(WAIT)まってから 返す
   * - こたえより けたが 少ない ときは、とちゅうかも しれないので 自動では 返さない(「こたえる」で 返す)
   * - あまりの ある わりざんは、しょうが あえば あまりの わくへ うつる
   */
  const autoCheck = (ns: string[]) => {
    if (!q || q.kind !== "calc") return;
    const want = q.ans.map(String);
    if (q.op === "÷r" && active === 0) {
      if (ns[0] === want[0] && ns[1] === "") setActive(1);
      if (ns[1] === "") return;
    }
    if (want.every((w, j) => ns[j] === w)) return judge(true);
    if (want.every((w, j) => ns[j].length >= w.length)) {
      timer.current = window.setTimeout(() => judgeRef.current(false), WAIT);
    }
  };

  // パソコンの キーボード: すうじ・Backspace・Enter。えらぶ 問題は 1〜3
  const keyRef = useRef<(e: KeyboardEvent) => void>(() => {});
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.isComposing || result) return;
    if (!q) return;
    if (phase === "show" && e.key === "Enter") {
      e.preventDefault();
      next();
      return;
    }
    if (q.kind === "calc") {
      if (/^[0-9]$/.test(e.key)) onPad(e.key);
      else if (e.key === "Backspace") onPad("del");
      else if (e.key === "Enter") onPad("ok");
      else return;
      e.preventDefault();
    } else if (/^[1-3]$/.test(e.key) && phase === "ask") {
      const c = q.choices[Number(e.key) - 1];
      if (c) judge(c === q.ans, c);
    }
  };
  useEffect(() => {
    keyRef.current = onKeyDown;
  });
  useEffect(() => {
    const h = (e: KeyboardEvent) => keyRef.current(e);
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, []);

  const subj = kind.subj;
  if (result) {
    const tired = round >= 3;
    return (
      <div className={`dr-run dr-end mx-run mx-s-${subj}`}>
        <CheerAnim size={120} label="なかまが よろこぶ" />
        <h2>{bun("ゴール! よく がんばったね。")}</h2>
        <ul className="dr-stats">
          <li>
            <span>{bun(t(g, "1回{かい}で できた もんだい", "1回{かい}でできた問題{もんだい}"))}</span>
            <b>
              {result.first}
              <small> / {ROUND}</small>
            </b>
          </li>
          <li>
            <span>{bun(t(g, "かかった 時間{じかん}", "かかった時間{じかん}"))}</span>
            <b>{timeText(result.ms)}</b>
          </li>
        </ul>
        {result.best && <p className="dr-best">{bun(t(g, "じぶんの ベスト きろく!", "自分{じぶん}のベスト記録{きろく}!"))}</p>}
        {result.missed.length > 0 && (
          <div className="dr-again">
            <p>{bun(t(g, "つぎの ときに また 出{で}るよ", "次{つぎ}のときにまた出{で}るよ"))}</p>
            <div>
              {result.missed.map((k) => {
                const mq = qs.find((x) => x.key === k)!;
                return (
                  <span key={k} lang="ja" className="chip">
                    {mq.kind === "calc" ? `${mq.a} ${opText(mq.op)} ${mq.b}` : mq.word}
                  </span>
                );
              })}
            </div>
          </div>
        )}
        <div className="dr-card-stamp">
          <span>{bun("スタンプ")}</span>
          <StampCard stamps={result.stamps} fresh size={30} />
        </div>
        {tired && (
          <div className="dr-say">
            <CharacterIcon id="hinopon" face="happy" size={56} label="ひのぽん" />
            <p>{bun(t(g, "たくさん がんばったぽん。目{め}を やすめて、また あした やろう。", "たくさんがんばったぽん。目{め}を休{やす}めて、また明日{あした}やろう。"))}</p>
          </div>
        )}
        <div className="dr-end-btns">
          <button type="button" className="mx-btn" onClick={() => onEnd(true)}>
            {bun(t(g, "もう 1回{かい}", "もう1回{かい}"))}
          </button>
          <button type="button" className="mx-btn ghost" onClick={() => onEnd(false)}>
            {bun(t(g, "ドリルを えらぶ", "ドリルを選{えら}ぶ"))}
          </button>
        </div>
      </div>
    );
  }

  if (!q) return null;
  const lead =
    q.kind === "calc"
      ? q.op === "÷r"
        ? t(g, "答{こた}えと あまりを 入{い}れよう", "答{こた}えとあまりを入{い}れよう")
        : t(g, "答{こた}えを 入{い}れよう", "答{こた}えを入{い}れよう")
      : q.kind === "yomi"
        ? "よみかたを えらぼう"
        : "□に はいる かんじを えらぼう";
  const extra = qs.length - ROUND;
  const ansText = q.kind === "calc" ? (q.op === "÷r" ? `${q.ans[0]} あまり ${q.ans[1]}` : String(q.ans[0])) : `「${q.ans}」`;

  return (
    <div className={`dr-run mx-run mx-s-${subj}`}>
      <div className="dr-top">
        <div className="dr-dots" aria-label={`${Math.min(i + 1, qs.length)}もんめ`}>
          {keys.map((k) => (
            <i key={k} className={dots[k] ?? (k === q.key ? "now" : "todo")} />
          ))}
          {extra > 0 && i >= ROUND - 1 && <span className="mx-chip">{bun(t(g, "もう 一度{いちど}", "もう一度{いちど}"))}</span>}
        </div>
        {streak >= 3 && (
          <span className="dr-streak" key={streak}>
            れんぞく <b>{streak}</b>
          </span>
        )}
        <button type="button" className="dr-close" onClick={() => onEnd(false)}>
          おわる
        </button>
      </div>

      <p className="dr-lead">{bun(lead)}</p>
      <div className={`dr-q ${phase}`} key={`${i}-${q.key}`}>
        {q.kind === "calc" ? (
          <CalcAsk q={q} slots={slots} active={active} setActive={pickBox} state={phase === "ok" ? "ok" : phase === "retry" || phase === "show" ? "ng" : ""} />
        ) : (
          <KanjiAsk q={q} got={got} />
        )}
        {phase === "ok" && (
          <span className="dr-burst">
            <Burst />
          </span>
        )}
      </div>

      <div className="dr-msg" aria-live="polite">
        {phase === "ok" && (
          <p className="ok">
            <Cheer size={44} line={streak >= 5 && streak % 5 === 0 ? `${streak}もん れんぞく!` : undefined} />
          </p>
        )}
        {phase === "retry" && (
          <p className="ng">
            <CharacterAnim id="noppy" anim="fall" size={44} label="" />
            {bun(t(g, "おしい! もう 一度{いちど}", "おしい!もう一度{いちど}"))}
          </p>
        )}
        {phase === "show" && (
          <div className="show">
            <p>
              {q.kind === "calc"
                ? bun(t(g, `答{こた}えは ${ansText}。あとで もう 一度{いちど} 出{で}るよ。`, `答{こた}えは${ansText}。あとでもう一度{いちど}出{で}るよ。`))
                : bun(`こたえは ${ansText}。あとで もう いちど でるよ。`)}
            </p>
            <button type="button" className="mx-btn" onClick={next} autoFocus>
              つぎへ
            </button>
          </div>
        )}
      </div>

      {q.kind === "calc" ? (
        <Pad onKey={onPad} ready={phase !== "ok" && phase !== "show" && (calcReady || (q.op === "÷r" && active === 0 && slots[0] !== ""))} />
      ) : (
        <div className="dr-choices">
          {q.choices.map((c, j) => (
            <button
              key={c}
              type="button"
              lang="ja"
              className={`${q.kind} ${got ? (c === q.ans ? "right" : c === got ? "wrong" : "dim") : ""}`}
              onClick={() => judge(c === q.ans, c)}
              disabled={!!got}
              aria-keyshortcuts={String(j + 1)}
            >
              {c}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------- ドリルを えらぶ ところ ---------- */

export default function DrillBoard({ g, kanji, known }: { g: number; kanji: Kanji[]; known: string }) {
  const mem = parse(useSyncExternalStore(subscribe, snapshot, serverSnapshot));
  const [cur, setCur] = useState<Kind | null>(null);
  const [round, setRound] = useState(0);
  const [runKey, setRunKey] = useState(0);
  const top = useRef<HTMLDivElement>(null);
  const knownSet = useMemo(() => new Set([...known]), [known]);

  const calc: Kind[] = CALC.filter((d) => d.g === g).map((d: CalcDrill) => ({
    id: d.id,
    title: d.title,
    ex: d.ex,
    subj: "sansu",
    make: (miss) => calcRound(d, makeRng(Date.now()), miss),
  }));
  const kj: Kind[] = (["yomi", "kaki"] as const).map((k) => ({
    id: `k${g}-${k}`,
    title: k === "yomi" ? "かんじの よみ" : "かんじを えらぶ",
    ex: k === "yomi" ? "かんじを 見て、よみかたを えらぶ" : "ことばの □に はいる かんじを えらぶ",
    subj: "kokugo",
    make: (miss, seen) => kanjiRound(k, kanji, g, knownSet, makeRng(Date.now()), miss, seen),
  }));

  const open = (k: Kind) => {
    setRound((n) => n + 1);
    setCur(k);
    setRunKey((n) => n + 1);
  };
  // ラウンドを ひらいたら、上の バーが ヘッダーの 下に くるように もどす
  useEffect(() => {
    const el = top.current;
    if (!runKey || !el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 84;
    if (Math.abs(window.scrollY - y) > 4) window.scrollTo({ top: y });
  }, [runKey]);

  const card = (k: Kind) => {
    const r = recOf(mem, k.id);
    const isKanji = k.subj === "kokugo";
    return (
      <button key={k.id} type="button" className={`mx-card dr-pick mx-s-${k.subj}`} onClick={() => open(k)}>
        <span className="dr-pick-h">
          <b>{bun(gkPage(k.title, g))}</b>
          <small lang="ja">{bun(gkPage(k.ex, g))}</small>
        </span>
        <StampCard stamps={r.stamps} />
        <span className="dr-pick-foot">
          {isKanji ? (
            <span className="mx-chip subj">
              {bun("できた 字{じ}")} {r.ok.length} / {kanji.length}
            </span>
          ) : (
            r.best !== undefined && <span className="mx-chip subj">ベスト {timeText(r.best)}</span>
          )}
          {r.miss.length > 0 && <span className="mx-chip">にがて {r.miss.length}</span>}
        </span>
      </button>
    );
  };

  return (
    <div ref={top} className={`dr-board ${g >= 3 ? "mx-kanji" : ""}`}>
      {cur ? (
        <Run
          key={runKey}
          g={g}
          kind={cur}
          round={round}
          onEnd={(again) => (again ? open(cur) : setCur(null))}
        />
      ) : (
        <>
          <h2 className="mx-sec-title">{bun(gkPage("けいさん", g))}</h2>
          {calc.length > 0 ? (
            <div className="dr-grid">{calc.map(card)}</div>
          ) : (
            <p className="dr-soon">
              <span className="mx-chip">じゅんびちゅう</span> {bun(t(g, "けいさんの ドリルは、いまは 3年生{ねんせい}までだよ。", "計算{けいさん}のドリルは、いまは3年生{ねんせい}までだよ。"))}
            </p>
          )}
          <h2 className="mx-sec-title">{bun(gkPage("かんじ", g))}</h2>
          <div className="dr-grid">{kj.map(card)}</div>
        </>
      )}
    </div>
  );
}
