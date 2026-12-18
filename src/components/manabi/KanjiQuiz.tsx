"use client";

import { oto } from "@/lib/manabi/oto";
import { useState } from "react";
import type { Kanji } from "@/lib/manabi/kanji1";
import type { Part } from "@/lib/manabi/kanji-parts";
import { record, type Mem } from "@/lib/manabi/kanji-memory";
import { bun } from "./bun";
import { useRunTop } from "./useRunTop";

/*
 * おもいだす れんしゅう。ことばの 中で 字を 思い出し、3つから えらぶ(5もんで 1まわり)。
 * まちがえた 字 → まだ 出て いない 字 → おぼえた 字 の じゅんに 出す。
 * にた 字(同じ 部首)を まぜて、形を よく 見る ように する。
 */

type Q = { c: string; show: string[]; reading: string; choices: string[] };

const shuffle = <T,>(a: T[]) => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};

/** 「ひと(つ)」→ ["ひと", "つ"] */
function kunOf(k: Kanji): [string, string] | null {
  const first = k.kun.split("・")[0];
  if (!first) return null;
  const m = first.match(/^([^()]+)(?:\(([^)]+)\))?$/);
  return m ? [m[1], m[2] ?? ""] : null;
}

function question(k: Kanji, all: Kanji[], parts: Record<string, [Part[], string]>): Q {
  let show: string[];
  let reading: string;
  const word = shuffle((k.words ?? []).filter(([w]) => w.length >= 2 && w.includes(k.c)))[0];
  const kun = kunOf(k);
  if (word) {
    show = [...word[0]];
    reading = word[1];
  } else if (kun) {
    show = [k.c, ...kun[1]];
    reading = kun[0] + kun[1];
  } else {
    show = [k.c];
    reading = k.on.split("・")[0];
  }
  const rad = parts[k.c]?.[0].find((p) => p[1] === "r")?.[0];
  const same = all.filter((x) => x.c !== k.c && !show.includes(x.c) && rad && parts[x.c]?.[0].some((p) => p[1] === "r" && p[0] === rad));
  const others = all.filter((x) => x.c !== k.c && !show.includes(x.c));
  const wrong = [...shuffle(same), ...shuffle(others)].map((x) => x.c).filter((c, i, a) => a.indexOf(c) === i).slice(0, 2);
  return { c: k.c, show, reading, choices: shuffle([k.c, ...wrong]) };
}

function round(all: Kanji[], parts: Record<string, [Part[], string]>, mem: Mem): Q[] {
  const rank = (c: string) => {
    const m = mem[c];
    if (!m) return 1;
    return m[2] === 1 ? 2 : 0;
  };
  const order = shuffle(all).sort((a, b) => rank(a.c) - rank(b.c));
  return order.slice(0, 5).map((k) => question(k, all, parts));
}

function Mark({ ok }: { ok: boolean }) {
  return (
    <svg viewBox="0 0 48 48" className={`kj-q-mark ${ok ? "ok" : "ng"}`} aria-hidden="true">
      {ok ? <circle cx="24" cy="24" r="15" /> : <path d="M14 14l20 20M34 14L14 34" />}
    </svg>
  );
}

export default function KanjiQuiz({
  all,
  parts,
  mem,
  onClose,
}: {
  all: Kanji[];
  grade: number;
  parts: Record<string, [Part[], string]>;
  mem: Mem;
  onClose: () => void;
}) {
  const [qs, setQs] = useState(() => round(all, parts, mem));
  const [i, setI] = useState(0);
  const [got, setGot] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const q = qs[i];
  const top = useRunTop<HTMLDivElement>(qs);

  const answer = (c: string) => {
    if (got) return;
    setGot(c);
    const ok = c === q.c;
    oto(ok ? "ok" : "ng");
    if (ok) setScore((s) => s + 1);
    record(q.c, ok);
  };
  const next = () => {
    setGot(null);
    setI((n) => n + 1);
  };
  const again = () => {
    setQs(round(all, parts, mem));
    setI(0);
    setGot(null);
    setScore(0);
  };

  return (
    <div className="kj-quiz mx-run" ref={top} role="dialog" aria-modal="false" aria-label="おもいだす れんしゅう">
      <div className="kj-quiz-top">
        <span>
          {Math.min(i + 1, qs.length)} / {qs.length}
        </span>
        <button type="button" onClick={onClose}>
          おわる
        </button>
      </div>
      {q ? (
        <>
          <p className="kj-q-lead">{bun("□に 入{はい}る 漢字{かんじ}を 選{えら}ぼう")}</p>
          <div className="kj-q-word">
            <small>{q.reading}</small>
            <div>
              {q.show.map((ch, j) =>
                ch === q.c ? (
                  <span key={j} className={`kj-q-blank ${got ? "fill" : ""}`}>
                    {got ? q.c : ""}
                  </span>
                ) : (
                  <span key={j}>{ch}</span>
                ),
              )}
            </div>
          </div>
          <div className="kj-q-choices">
            {q.choices.map((c) => (
              <button
                key={c}
                type="button"
                className={got ? (c === q.c ? "right" : c === got ? "wrong" : "dim") : ""}
                onClick={() => answer(c)}
                disabled={!!got && c !== got && c !== q.c}
              >
                {c}
                {got && (c === q.c || c === got) && <Mark ok={c === q.c} />}
              </button>
            ))}
          </div>
          {got && (
            <div className="kj-q-after">
              <p>{got === q.c ? "せいかい!" : bun(`答{こた}えは「${q.c}」。あとで もう一度{いちど} 出{で}るよ。`)}</p>
              <button type="button" className="kj-go" onClick={next} autoFocus>
                {i + 1 < qs.length ? "つぎへ" : "けっか"}
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="kj-q-end">
          <p>
            {qs.length}もん中 <b>{score}</b>もん せいかい
          </p>
          <p className="kj-tip">{bun("すこし 時間{じかん}を おいて、また 思{おも}い出{だ}すと わすれにくく なるよ。")}</p>
          <div className="kj-q-after">
            <button type="button" className="kj-go" onClick={again}>
              もういちど
            </button>
            <button type="button" className="kj-sub" onClick={onClose}>
              おわる
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
