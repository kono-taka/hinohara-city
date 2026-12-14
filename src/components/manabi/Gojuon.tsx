"use client";

import { useState, useSyncExternalStore } from "react";
import { NOTE, ROWS, ROWS_DAKU, WORDS, toKata, type Word } from "@/lib/manabi/gojuon";
import { WordArt } from "./WordArt";
import StepNav from "./StepNav";
import KanjiStrokes, { KanjiTrace } from "./KanjiStrokes";
import { useRunTop } from "./useRunTop";
import "./gojuon.css";

/*
 * 50おんひょう。丸あんきに しないで、しくみ・こえ・かたち・ことばで おぼえる。
 * - ひょうの しくみ: 「あいうえお」の だん と「あかさたな」の ぎょう。ぎょうの なまえを おすと、その ぎょうを じゅんに よみあげる
 * - 1もじ: みる(かきじゅん と にている もじ)/ことば(その おとで はじまる ことば)/かく(なぞる)の 3つ。1つの タブに 1つの こと
 * - れんしゅう: 絵を 見て、はじめの もじを 3つから えらぶ(思い出す れんしゅう)
 * よみあげは 端末の 声(Web Speech API)を つかい、どこにも 送らない。かきじゅんの 線は KanjiVG(CC BY-SA 3.0)。
 */

const noop = () => () => {};
function useCanSpeak() {
  return useSyncExternalStore(noop, () => typeof window !== "undefined" && "speechSynthesis" in window, () => false);
}
function say(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  const s = window.speechSynthesis;
  s.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "ja-JP";
  u.rate = 0.85;
  const v = s.getVoices().find((x) => x.lang.startsWith("ja"));
  if (v) u.voice = v;
  s.speak(u);
}

/** かたちが にていて まちがえやすい もじ */
const LOOKALIKE = ["めぬ", "ねれわ", "るろ", "はほま", "さちき", "あお", "いり", "こに", "シツ", "ソンノ", "クケタ", "ウワフ", "コユ", "ナメ", "スヌ"];
const lookalike = (c: string) => LOOKALIKE.find((g) => g.includes(c))?.replace(c, "").split("") ?? [];

const VOWELS = ["あ", "い", "う", "え", "お"];
const rowName = (r: string[]) => r.find(Boolean) ?? "";

function Speaker() {
  return (
    <svg viewBox="0 0 24 24" width={18} height={18} aria-hidden>
      <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" />
      <path d="M16 8.5c1.5 2 1.5 5 0 7" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" />
    </svg>
  );
}

type Tab = "miru" | "kotoba" | "kaku";
const TABS: [Tab, string][] = [
  ["miru", "みる"],
  ["kotoba", "ことば"],
  ["kaku", "かく"],
];

export default function Gojuon() {
  const [kata, setKata] = useState(false);
  const [daku, setDaku] = useState(false);
  const [cur, setCur] = useState("あ");
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<Tab>("miru");
  const [sing, setSing] = useState<string | null>(null); // よみあげ中の もじ
  const [col, setCol] = useState<number | null>(null); // 目立たせる だん
  const can = useCanSpeak();
  const rows = daku ? ROWS_DAKU : ROWS;
  const show = (c: string) => (kata ? toKata(c) : c);
  const words = WORDS[cur] ?? [];

  const order = rows.flat().filter(Boolean);

  const pick = (c: string) => {
    setCur(c);
    setOpen(true);
    if (can) say(show(c));
  };
  const go = (c: string) => {
    setCur(c);
    if (can) say(show(c));
  };

  /** ぎょうを じゅんに よむ(か・き・く・け・こ) */
  const singRow = (r: string[]) => {
    const cs = r.filter(Boolean);
    setCol(null);
    if (can) say(cs.map(show).join("、"));
    cs.forEach((c, i) => setTimeout(() => setSing(c), i * 620));
    setTimeout(() => setSing(null), cs.length * 620 + 200);
  };

  return (
    <div className="gj">
      <div className="gj-tabs mx-run-hide" role="group" aria-label="ひょうの きりかえ">
        <button type="button" aria-pressed={!kata} onClick={() => setKata(false)}>
          ひらがな
        </button>
        <button type="button" aria-pressed={kata} onClick={() => setKata(true)}>
          カタカナ
        </button>
        <span className="sep" />
        <button type="button" aria-pressed={!daku} onClick={() => { setDaku(false); setCur("あ"); }}>
          50おん
        </button>
        <button type="button" aria-pressed={daku} onClick={() => { setDaku(true); setCur("が"); }}>
          がぎぐ・ぱぴぷ
        </button>
      </div>

      <div className="gj-wrap mx-run-hide">
        <div>
          <p className="gj-how">
            {daku ? "「゛」(てんてん)が つくと にごる おと、「゜」(まる)が つくと「ぱ ぴ ぷ」の おとに なるよ。" : "よこの ならびは「か き く け こ」のように、おわりの おとが「あ い う え お」の じゅんに かわるよ。"}
            ひだりの もじを おすと よこの ならびを、うえの もじを おすと たての ならびを よむよ。
          </p>
          <div className="gj-table" role="grid" aria-label={daku ? "にごる おと・まるの つく おとの ひょう" : "50おんひょう"}>
            <div className="gj-row gj-colhead" role="row">
              <span className="gj-corner" aria-hidden />
              {VOWELS.map((v, j) => (
                <button key={v} type="button" role="columnheader" className={col === j ? "on" : ""} onClick={() => { setCol(col === j ? null : j); if (can) say(rows.map((r) => r[j]).filter(Boolean).map(show).join("、")); }} aria-label={`「${show(v)}」の だんを よむ`}>
                  {show(v)}
                </button>
              ))}
            </div>
            {rows.map((r, i) => (
              <div key={i} className="gj-row" role="row">
                {rowName(r) && r.filter(Boolean).length > 1 ? (
                  <button type="button" role="rowheader" className="gj-rowhead" onClick={() => singRow(r)} aria-label={`「${show(rowName(r))}」の ぎょうを よむ`}>
                    <Speaker />
                    {show(rowName(r))}
                  </button>
                ) : (
                  <span className="gj-rowhead empty" aria-hidden />
                )}
                {r.map((c, j) =>
                  c ? (
                    <button
                      key={j}
                      type="button"
                      role="gridcell"
                      className={`gj-c ${cur === c ? "on" : ""} ${sing === c ? "sing" : ""} ${col === j ? "col" : ""}`}
                      onClick={() => pick(c)}
                      aria-label={`${show(c)}。${WORDS[c]?.length ?? 0}この ことば`}
                    >
                      <span>{show(c)}</span>
                    </button>
                  ) : (
                    <span key={j} className="gj-c empty" role="gridcell" aria-hidden />
                  ),
                )}
              </div>
            ))}
          </div>
        </div>

        <div className={`kj-scrim ${open ? "open" : ""}`} onClick={() => setOpen(false)} aria-hidden="true" />
        <section id="gj-panel" className={`gj-panel kj-detail ${open ? "open" : ""}`} aria-live="polite" aria-label={`「${show(cur)}」の せつめい`}>
          <div className="gj-head">
            <span className="big" key={cur + kata}>
              {show(cur)}
            </span>
            <div>
              <p className="lead">{kata ? `ひらがなでは「${cur}」` : `カタカナでは「${toKata(cur)}」`}</p>
              {can && (
                <button type="button" className="gj-say" onClick={() => say(show(cur))}>
                  <Speaker />
                  きく
                </button>
              )}
            </div>
            <button type="button" className="kj-close" onClick={() => setOpen(false)} aria-label="とじる">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          <div className="kj-steps" role="tablist" aria-label="まなびかた">
            {TABS.map(([t, label], i) => (
              <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => setTab(t)}>
                <b>{i + 1}</b>
                {label}
              </button>
            ))}
          </div>
          <div className="kj-pane" key={`${cur}-${kata}-${tab}`}>
            {tab === "miru" && (
              <>
                <KanjiStrokes c={show(cur)} grade="kana" />
                {lookalike(show(cur)).length > 0 && (
                  <div className="gj-alike">
                    <p>かたちが にている もじ。ちがう ところを さがそう。</p>
                    <div>
                      <span className="me">{show(cur)}</span>
                      {lookalike(show(cur)).map((x) => (
                        <span key={x}>{x}</span>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
            {tab === "kotoba" &&
              (words.length > 0 ? (
                <>
                  <ul className="gj-words">
                    {words.map((w, i) => (
                      <li key={w.w} style={{ ["--i" as string]: i }}>
                        <button type="button" onClick={() => can && say(w.w)} aria-label={w.w}>
                          {w.art ? <WordArt name={w.art} size={64} /> : <span className="noart">{show(w.w.slice(0, 1))}</span>}
                          <span className="w">
                            <b>{show(w.w.slice(0, 1))}</b>
                            {kata ? toKata(w.w.slice(1)) : w.w.slice(1)}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                  <p className="gj-hint">ほかにも「{show(cur)}」で はじまる ことばを さがして みよう。いくつ みつかるかな?</p>
                </>
              ) : (
                <p className="gj-note">{NOTE[cur] ?? ""}</p>
              ))}
            {tab === "kaku" && (
              <>
                <KanjiTrace c={show(cur)} grade="kana" />
                <p className="kj-tip">ばんごうの じゅんに なぞろう。なれたら「おてほんを かくす」で、みないで かいて みよう。</p>
              </>
            )}
          </div>
          <StepNav list={order} cur={cur} onGo={go} show={show} />
        </section>
      </div>
      <Practice kata={kata} can={can} />
    </div>
  );
}

/* ---------- れんしゅう: 絵を 見て、はじめの もじを えらぶ ---------- */

type Q = { w: Word; c: string; choices: string[] };
const shuffle = <T,>(a: T[]) => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};
const POOL: [string, Word][] = ROWS.flat()
  .filter(Boolean)
  .flatMap((c) => (WORDS[c] ?? []).filter((w) => w.art && w.w.length >= 2).map((w): [string, Word] => [c, w]));
const ALL = ROWS.flat().filter((c) => c && c !== "を" && c !== "ん");

function makeRound(): Q[] {
  return shuffle(POOL)
    .filter(([c], i, a) => a.findIndex(([d]) => d === c) === i)
    .slice(0, 5)
    .map(([c, w]) => {
      const near = shuffle(lookalike(c));
      const wrong = [...near, ...shuffle(ALL)].filter((x, i, a) => x !== c && a.indexOf(x) === i).slice(0, 2);
      return { w, c, choices: shuffle([c, ...wrong]) };
    });
}

function Practice({ kata, can }: { kata: boolean; can: boolean }) {
  const [qs, setQs] = useState<Q[] | null>(null);
  const [i, setI] = useState(0);
  const [got, setGot] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const show = (c: string) => (kata ? toKata(c) : c);
  const top = useRunTop<HTMLDivElement>(qs);

  if (!qs) {
    return (
      <section className="kj-recall gj-recall mx-run-hide">
        <div>
          <h2>はじめの もじ れんしゅう</h2>
          <p>えを みて、ことばの はじめの もじを えらぶよ。</p>
        </div>
        <button type="button" className="kj-go" onClick={() => { setQs(makeRound()); setI(0); setGot(null); setScore(0); }}>
          はじめる
        </button>
      </section>
    );
  }
  const q = qs[i];
  return (
    <div className="kj-quiz mx-run" ref={top}>
      <div className="kj-quiz-top">
        <span>
          {Math.min(i + 1, qs.length)} / {qs.length}
        </span>
        <button type="button" onClick={() => setQs(null)}>
          おわる
        </button>
      </div>
      {q ? (
        <>
          <p className="kj-q-lead">はじめの もじを えらぼう</p>
          <div className="gj-q-art">
            {q.w.art && <WordArt name={q.w.art} size={96} />}
            <div className="kj-q-word">
              <div>
                <span className={`kj-q-blank ${got ? "fill" : ""}`}>{got ? show(q.c) : ""}</span>
                <span>{kata ? toKata(q.w.w.slice(1)) : q.w.w.slice(1)}</span>
              </div>
            </div>
            {can && (
              <button type="button" className="gj-say" onClick={() => say(q.w.w)}>
                <Speaker />
                きく
              </button>
            )}
          </div>
          <div className="kj-q-choices">
            {q.choices.map((c) => (
              <button
                key={c}
                type="button"
                className={got ? (c === q.c ? "right" : c === got ? "wrong" : "dim") : ""}
                disabled={!!got && c !== got && c !== q.c}
                onClick={() => {
                  if (got) return;
                  setGot(c);
                  if (c === q.c) setScore((s) => s + 1);
                  if (can) say(q.w.w);
                }}
              >
                {show(c)}
              </button>
            ))}
          </div>
          {got && (
            <div className="kj-q-after">
              <p>{got === q.c ? "せいかい!" : `こたえは「${show(q.c)}」。`}</p>
              <button type="button" className="kj-go" onClick={() => { setGot(null); setI((n) => n + 1); }} autoFocus>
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
          <div className="kj-q-after">
            <button type="button" className="kj-go" onClick={() => { setQs(makeRound()); setI(0); setGot(null); setScore(0); requestAnimationFrame(() => document.querySelector(".mx-run")?.scrollIntoView({ block: "start" })); }}>
              もういちど
            </button>
            <button type="button" className="kj-sub" onClick={() => setQs(null)}>
              おわる
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
