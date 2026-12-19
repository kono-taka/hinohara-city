"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { makeRng } from "@/lib/manabi/drill";
import { oto } from "@/lib/manabi/oto";
import {
  EMPTY,
  GAMES,
  KEY,
  KOE,
  gameQs,
  hakuOf,
  koeId,
  osusume,
  otoId,
  readKiroku,
  today,
  type GameId,
  type Haku,
  type KoeId,
  type Kiroku,
  type Q,
  type Word,
} from "@/lib/manabi/yomu";
import Burst from "./Burst";
import { say } from "./Speak";
import { useRunTop } from "./useRunTop";
import "./yomu.css";

/*
 * ことばで あそぼう(/manabi/moji)。ひらがなの ことばが 読めるように なる ミニゲーム。
 * しくみと 根拠は src/lib/manabi/yomu.ts。2026-12-19 たか「1年の国語は ことば・もじで遊ぼう、ミニゲームみたいなの」。
 * 画面に 問題文の 字は 出さない(声で 言う)。あたりは 音と 色で すぐ つぎへ、まちがいは 正しい ものが 光って 声で かえす。
 */

/* ---------- 声(録った 音声ファイル。1つの audio を つかいまわす=はじめの タッチで iPhone でも 鳴るように なる) ---------- */
let el: HTMLAudioElement | null = null;
function koe(id: string, text: string) {
  try {
    el ??= new Audio();
    el.pause();
    el.src = `/manabi/oto/${id}.mp3`;
    el.onerror = () => say(text, 0.85);
    void el.play().catch(() => say(text, 0.85));
  } catch {
    say(text, 0.85);
  }
}
const kotoba = (w: string) => koe(otoId(w), w);
const hitokoto = (k: KoeId) => koe(koeId(k), KOE[k]);

/* ---------- きろく ---------- */
const listeners = new Set<() => void>();
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};
const snap = () => {
  try {
    return localStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
};
function save(f: (k: Kiroku) => Kiroku) {
  try {
    localStorage.setItem(KEY, JSON.stringify(f(readKiroku(snap()))));
  } catch {
    /* のこせなくても あそべる */
  }
  listeners.forEach((l) => l());
}
function useKiroku(): Kiroku {
  const raw = useSyncExternalStore(subscribe, snap, () => "");
  return raw ? readKiroku(raw) : EMPTY;
}

/* ---------- 部品 ---------- */
function Pic({
  w,
  size,
  className,
}: {
  w: Word;
  size: number;
  className?: string;
}) {
  return (
    <Image
      src={w.img}
      alt=""
      width={size}
      height={size}
      className={`ym-pic ${className ?? ""}`}
      quality={85}
    />
  );
}

function Spk({ size = 34 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" />
      <path
        d="M16 8.5c1.5 2 1.5 5 0 7M18.8 6c3 3.5 3 8.5 0 12"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.2}
        strokeLinecap="round"
      />
    </svg>
  );
}

/** 音の ●(っ は 手を 打たない ○、のばす 音は ー) */
function Dots({ h }: { h: Haku[] }) {
  return (
    <span className="ym-dots" aria-hidden="true">
      {h.map((x, i) => (
        <i key={i} className={x.k} />
      ))}
    </span>
  );
}

type Mark = "ok" | "ng" | "ans" | "off" | undefined;

/* ---------- 1もん ---------- */
function Item({ q, done }: { q: Q; done: (ok: boolean) => void }) {
  const [mark, setMark] = useState<Record<string, Mark>>({});
  const [busy, setBusy] = useState(false);
  const [taps, setTaps] = useState<number[]>([]);
  const [cuts, setCuts] = useState<number[]>([]);
  const [shake, setShake] = useState<string | null>(null);
  const [clap, setClap] = useState(0);

  // 出た ときの 声(ことばを 聞く 問題だけ)
  useEffect(() => {
    if (q.kind === "oto") kotoba(q.word.w);
    if (q.kind === "mimi") kotoba(q.ans === "a" ? q.pair.a : q.pair.b);
    if (q.kind === "shiri") kotoba(q.now.w);
  }, [q]);

  const finish = (ok: boolean, word: string | null, wait: number) => {
    setBusy(true);
    oto(ok ? "ok" : "ng");
    if (word) window.setTimeout(() => kotoba(word), ok ? 250 : 400);
    window.setTimeout(() => done(ok), wait);
  };
  const nudge = (k: string) => {
    setShake(k);
    oto("ng");
    window.setTimeout(() => setShake(null), 450);
  };

  if (q.kind === "yomu") {
    const pick = (c: string) => {
      if (busy) return;
      const ok = c === q.word.w;
      setMark(
        Object.fromEntries(
          q.choices.map((x) => [
            x,
            x === q.word.w ? (ok ? "ok" : "ans") : x === c ? "ng" : "off",
          ]),
        ),
      );
      finish(ok, q.word.w, ok ? 1000 : 1900);
    };
    return (
      <div className="ym-q">
        <Pic w={q.word} size={200} className="big" />
        <div className="ym-col">
          {q.choices.map((c) => (
            <button
              key={c}
              type="button"
              className={`ym-b word ${mark[c] ?? ""}`}
              onClick={() => pick(c)}
              lang="ja"
            >
              {c}
              {mark[c] === "ok" && <Burst />}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (q.kind === "oto") {
    const pick = (n: number) => {
      if (busy) return;
      const ok = n === q.n;
      setMark(
        Object.fromEntries(
          q.choices.map((x) => [
            String(x),
            x === q.n ? (ok ? "ok" : "ans") : x === n ? "ng" : "off",
          ]),
        ),
      );
      // こたえた あと: ことばを 1おとずつ、てを たたく 音と いっしょに ●を ともす(文で せつめいしない)
      const hs = hakuOf(q.word.w);
      setBusy(true);
      oto(ok ? "ok" : "ng");
      hs.forEach((_, j) =>
        window.setTimeout(() => {
          setClap(j + 1);
          oto("tap");
        }, 700 + j * 480),
      );
      window.setTimeout(() => kotoba(q.word.w), 900 + hs.length * 480);
      window.setTimeout(() => done(ok), 1900 + hs.length * 480);
    };
    const hs = hakuOf(q.word.w);
    return (
      <div className="ym-q">
        {clap > 0 && (
          <div className="ym-clap" aria-hidden="true">
            {hs.map((h, j) => (
              <span key={j} className={j < clap ? "on" : ""}>
                <i />
                <b lang="ja">{h.t}</b>
              </span>
            ))}
          </div>
        )}
        <div className="ym-picwrap">
          <Pic w={q.word} size={200} className="big" />
          <button
            type="button"
            className="ym-spk sm"
            onClick={() => kotoba(q.word.w)}
            aria-label="もう いちど きく"
          >
            <Spk size={26} />
          </button>
        </div>
        <div className="ym-col">
          {q.choices.map((n) => (
            <button
              key={n}
              type="button"
              className={`ym-b dots ${mark[String(n)] ?? ""}`}
              onClick={() => pick(n)}
              aria-label={`${n}`}
            >
              <Dots
                h={Array.from({ length: n }, () => ({
                  t: "",
                  k: "n" as const,
                }))}
              />
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (q.kind === "mimi") {
    const opts: ["a" | "b", string, Haku[]][] = [
      ["a", q.pair.a, hakuOf(q.pair.a, q.pair.la)],
      ["b", q.pair.b, hakuOf(q.pair.b, q.pair.lb)],
    ];
    const ansW = q.ans === "a" ? q.pair.a : q.pair.b;
    const pick = (s: "a" | "b") => {
      if (busy) return;
      const ok = s === q.ans;
      setMark({
        a: q.ans === "a" ? (ok ? "ok" : "ans") : s === "a" ? "ng" : "off",
        b: q.ans === "b" ? (ok ? "ok" : "ans") : s === "b" ? "ng" : "off",
      });
      finish(ok, ansW, ok ? 1100 : 2100);
    };
    return (
      <div className="ym-q">
        <button
          type="button"
          className="ym-spk lg"
          onClick={() => kotoba(ansW)}
          aria-label="もう いちど きく"
        >
          <Spk size={56} />
        </button>
        <div className="ym-col">
          {opts.map(([s, w, h]) => (
            <button
              key={s}
              type="button"
              className={`ym-b mimi ${mark[s] ?? ""}`}
              onClick={() => pick(s)}
              lang="ja"
            >
              <span>{w}</span>
              <Dots h={h} />
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (q.kind === "shiri") {
    const pick = (w: Word) => {
      if (busy) return;
      const ok = w.w === q.ans.w;
      setMark(
        Object.fromEntries(
          q.choices.map((x) => [
            x.w,
            x.w === q.ans.w ? (ok ? "ok" : "ans") : x.w === w.w ? "ng" : "off",
          ]),
        ),
      );
      finish(ok, q.ans.w, ok ? 1200 : 2100);
    };
    const cs = [...q.now.w];
    return (
      <div className="ym-q">
        <button
          type="button"
          className="ym-now"
          onClick={() => kotoba(q.now.w)}
          aria-label="もう いちど きく"
        >
          <Pic w={q.now} size={128} />
          <span className="ym-now-w" lang="ja">
            {cs.slice(0, -1).join("")}
            <b>{cs[cs.length - 1]}</b>
          </span>
        </button>
        <svg
          className="ym-arrow"
          viewBox="0 0 40 28"
          width={40}
          height={28}
          aria-hidden="true"
        >
          <path
            d="M20 2v20M10 14l10 10 10-10"
            fill="none"
            stroke="currentColor"
            strokeWidth={4}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <div className="ym-row">
          {q.choices.map((w) => (
            <button
              key={w.w}
              type="button"
              className={`ym-b pic ${mark[w.w] ?? ""}`}
              onClick={() => pick(w)}
              aria-label={w.w}
            >
              <Pic w={w} size={96} />
              <span className="ym-pw" lang="ja">
                {w.w}
              </span>
              {mark[w.w] === "ok" && <Burst />}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (q.kind === "kakure") {
    const len = [...q.word.w].length;
    const tap = (i: number) => {
      if (busy || taps.includes(i)) return;
      const want = q.at + taps.length;
      if (i !== want) {
        nudge(`k${i}`);
        setTaps([]);
        return;
      }
      const next = [...taps, i];
      setTaps(next);
      if (next.length === len) finish(true, q.word.w, 1200);
      else oto("tap");
    };
    return (
      <div className="ym-q">
        <Pic w={q.word} size={200} className="big" />
        <div className="ym-slots" aria-hidden="true">
          {Array.from({ length: len }, (_, j) => (
            <span key={j} className={taps[j] !== undefined ? "on" : ""}>
              {taps[j] !== undefined ? q.row[taps[j]] : ""}
            </span>
          ))}
        </div>
        <div className="ym-row chars">
          {q.row.map((c, i) => (
            <button
              key={i}
              type="button"
              className={`ym-b ch ${taps.includes(i) ? "ok" : ""} ${shake === `k${i}` ? "shake" : ""}`}
              onClick={() => tap(i)}
              lang="ja"
            >
              {c}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // くぎる
  const chars = q.words.flatMap((w) => [...w.w]);
  const want: number[] = [];
  q.words.slice(0, -1).reduce((n, w) => {
    want.push(n + [...w.w].length);
    return n + [...w.w].length;
  }, 0);
  const cut = (g: number) => {
    if (busy || cuts.includes(g)) return;
    if (!want.includes(g)) {
      nudge(`g${g}`);
      return;
    }
    const next = [...cuts, g];
    setCuts(next);
    if (next.length === want.length) finish(true, null, 1100);
    else oto("tap");
  };
  return (
    <div className="ym-q">
      <div className="ym-row">
        {q.words.map((w) => (
          <Pic key={w.w} w={w} size={88} />
        ))}
      </div>
      <div
        className="ym-line"
        lang="ja"
        style={{
          fontSize: Math.min(
            32,
            Math.floor((330 - (chars.length - 1) * 20) / chars.length),
          ),
        }}
      >
        {chars.map((c, i) => (
          <span key={i} className="ym-seg">
            {i > 0 && (
              <button
                type="button"
                className={`ym-gap ${cuts.includes(i) ? "on" : ""} ${shake === `g${i}` ? "shake" : ""}`}
                onClick={() => cut(i)}
                aria-label={`${i}もじめの まえで くぎる`}
              >
                <i />
              </button>
            )}
            <span className="ym-c">{c}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- 1かい(ゲーム) ---------- */
type Res = { first: number; total: number; pun?: number; prev?: number };

function Play({
  game,
  onEnd,
  onQuit,
}: {
  game: GameId;
  onEnd: (r: Res) => void;
  /** ない とき(単元の 中)は × を 出さない。すすむのは 道の「つぎへ」 */
  onQuit?: () => void;
}) {
  const k = useKiroku();
  const [qs, setQs] = useState<Q[]>(() =>
    gameQs(game, makeRng(Date.now()), k.miss, k.played[game] ?? 0),
  );
  const [i, setI] = useState(0);
  const [first, setFirst] = useState<Record<string, boolean>>({});
  const [left, setLeft] = useState(60);
  const top = useRunTop<HTMLDivElement>(i);
  const pun = game === "pun";
  const count = useRef(0);
  const ended = useRef(false);

  useEffect(() => {
    hitokoto(game);
  }, [game]);

  const end = (res: Res) => {
    if (ended.current) return;
    ended.current = true;
    hitokoto("owari");
    oto("goal");
    onEnd(res);
  };

  // 1ぷん の とけい
  useEffect(() => {
    if (!pun) return;
    const t0 = Date.now() + 2600; // 「よーい、スタート!」の あいだは まつ
    const id = window.setInterval(() => {
      const s = Math.max(
        0,
        60 - Math.max(0, Math.floor((Date.now() - t0) / 1000)),
      );
      setLeft(s);
      if (s === 0) {
        window.clearInterval(id);
        const prev = k.pun.length
          ? Math.max(...k.pun.map((x) => x.n))
          : undefined;
        save((m) => ({
          ...m,
          pun: [...m.pun, { d: today(), n: count.current }].slice(-30),
          played: { ...m.played, pun: (m.played.pun ?? 0) + 1 },
        }));
        end({
          first: count.current,
          total: count.current,
          pun: count.current,
          prev,
        });
      }
    }, 250);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pun]);

  const q = qs[i];
  const done = (ok: boolean) => {
    if (pun) {
      if (ok) count.current += 1;
      setI((n) => n + 1);
      return;
    }
    const isFirst = !(q.key in first);
    const f = isFirst ? { ...first, [q.key]: ok } : first;
    setFirst(f);
    let nq = qs;
    if (!ok && isFirst) {
      nq = [...qs, q]; // まちがえた ものは さいごに もう1回
      setQs(nq);
    }
    if (i + 1 < nq.length) {
      setI(i + 1);
      return;
    }
    const keys = Object.keys(f);
    const okKeys = keys.filter((x) => f[x]);
    const ngKeys = keys.filter((x) => !f[x]);
    save((m) => ({
      ...m,
      miss: [
        ...new Set([...m.miss.filter((x) => !okKeys.includes(x)), ...ngKeys]),
      ].slice(-40),
      played: { ...m.played, [game]: (m.played[game] ?? 0) + 1 },
    }));
    end({ first: okKeys.length, total: keys.length });
  };

  const total = pun ? 60 : qs.length;
  const pos = pun ? 60 - left : i;
  return (
    <div className={`ym-play ${onQuit ? "mx-run" : ""}`} ref={top}>
      <div className="ym-top">
        {onQuit && (
        <button
          type="button"
          className="ym-x"
          onClick={onQuit}
          aria-label="おわる"
        >
          <svg viewBox="0 0 18 18" width={18} height={18} aria-hidden="true">
            <path
              d="M3 3l12 12M15 3L3 15"
              stroke="currentColor"
              strokeWidth={2.6}
              strokeLinecap="round"
            />
          </svg>
        </button>
        )}
        <div className="ym-bar">
          <i
            style={{
              width: `${Math.round((pos / Math.max(1, total)) * 100)}%`,
            }}
          />
        </div>
      </div>
      {q && <Item key={`${i}-${q.key}`} q={q} done={done} />}
    </div>
  );
}

/* ---------- ゴール ---------- */
function End({
  game,
  res,
  again,
  back,
}: {
  game: GameId;
  res: Res;
  again: () => void;
  /** ない とき(単元の 中)は「ほかの あそび」を 出さず、道の「つぎへ」を 指す */
  back?: () => void;
}) {
  const k = useKiroku();
  const recent = k.pun.slice(-5);
  const max = Math.max(1, ...recent.map((x) => x.n));
  return (
    <div className="ym-end">
      <p className="ym-goal">ゴール!</p>
      {game === "pun" ? (
        <div className="ym-graph" aria-label={`よめた ことば ${res.pun ?? 0}`}>
          {recent.map((x, i) => (
            <div
              key={i}
              className={`ym-col-bar ${i === recent.length - 1 ? "now" : ""}`}
            >
              <b>{x.n}こ</b>
              <i style={{ height: `${Math.max(8, (x.n / max) * 140)}px` }} />
            </div>
          ))}
        </div>
      ) : (
        <div
          className="ym-stars"
          aria-label={`${res.total}もん ちゅう ${res.first}もん 1かいで できた`}
        >
          {Array.from({ length: res.total }, (_, i) => (
            <i key={i} className={i < res.first ? "on" : ""} />
          ))}
        </div>
      )}
      {game === "pun" &&
        res.prev !== undefined &&
        (res.pun ?? 0) > res.prev && <p className="ym-best">じこベスト!</p>}
      {back ? (
        <div className="ym-end-btns">
          <button type="button" className="ym-main" onClick={again}>
            もういちど
          </button>
          <button type="button" className="ym-sub" onClick={back}>
            ほかの あそび
          </button>
        </div>
      ) : (
        <div className="ym-end-btns">
          <p className="ym-next">「つぎへ」で すすもう</p>
          <button type="button" className="ym-sub" onClick={again}>
            もういちど
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------- 単元の 中の 1つの あそび(1年こくごの はじめの 単元) ---------- */

export function YomuGame({ id }: { id: GameId }) {
  const [phase, setPhase] = useState<"start" | "play" | "end">("start");
  const [res, setRes] = useState<Res | null>(null);
  const [run, setRun] = useState(0);
  const g = GAMES.find((x) => x.id === id)!;
  const start = () => {
    // はじめの タッチで 声を 鳴らせる ように する(iPhone)
    koe(koeId(`n-${id}` as KoeId), KOE[`n-${id}` as KoeId]);
    setRes(null);
    setRun((n) => n + 1);
    setPhase("play");
  };
  if (phase === "end" && res) return <End game={id} res={res} again={start} />;
  if (phase === "play")
    return (
      <Play
        key={run}
        game={id}
        onEnd={(r) => (setRes(r), setPhase("end"))}
      />
    );
  return (
    <div className="ym-board">
      <button type="button" className="ym-card rec ym-start" onClick={start}>
        <Image src={g.img} alt="" width={160} height={160} className="ym-card-img" />
        <span className="ym-card-name">{g.name}</span>
        <span className="ym-go">あそぶ</span>
      </button>
    </div>
  );
}

/* ---------- あそびを えらぶ ---------- */
export default function YomuBoard() {
  const k = useKiroku();
  const [game, setGame] = useState<GameId | null>(null);
  const [res, setRes] = useState<Res | null>(null);
  const [run, setRun] = useState(0);
  const rec = osusume(k);

  const start = (g: GameId) => {
    // はじめの タッチで 声の 部品を 鳴らせる ように する(iPhone)
    koe(koeId(`n-${g}` as KoeId), KOE[`n-${g}` as KoeId]);
    setRes(null);
    setGame(g);
    setRun((n) => n + 1);
  };

  if (game && res)
    return (
      <End
        game={game}
        res={res}
        again={() => start(game)}
        back={() => (setGame(null), setRes(null))}
      />
    );
  if (game)
    return (
      <Play key={run} game={game} onEnd={setRes} onQuit={() => setGame(null)} />
    );

  const rest = GAMES.filter((g) => g.id !== rec);
  const R = GAMES.find((g) => g.id === rec)!;
  return (
    <div className="ym-board">
      <button type="button" className="ym-card rec" onClick={() => start(R.id)}>
        <Image
          src={R.img}
          alt=""
          width={160}
          height={160}
          className="ym-card-img"
        />
        <span className="ym-card-name">{R.name}</span>
        <span className="ym-go">あそぶ</span>
      </button>
      <div className="ym-grid">
        {rest.map((g) => (
          <button
            key={g.id}
            type="button"
            className="ym-card"
            onClick={() => start(g.id)}
          >
            <Image
              src={g.img}
              alt=""
              width={96}
              height={96}
              className="ym-card-img"
            />
            <span className="ym-card-name">{g.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
