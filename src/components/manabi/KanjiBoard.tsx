"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import type { Kanji } from "@/lib/manabi/kanji1";
import type { Part } from "@/lib/manabi/kanji-parts";
import type { Radical } from "@/lib/manabi/kanji-radicals";
import { parse, serverSnapshot, snapshot, subscribe } from "@/lib/manabi/kanji-memory";
import Diagram from "./Diagram";
import KanjiStrokes, { KanjiTrace } from "./KanjiStrokes";
import KanjiQuiz from "./KanjiQuiz";
import StepNav from "./StepNav";
import { bun } from "./bun";
import "./gojuon.css";
import { gk } from "@/lib/manabi/gakunen-ji";

/*
 * がくねんの かんじ。丸あんきに しないように、1字を 3つの 見かたで 学ぶ(1つの タブに 1つの こと)。
 *   みる  … かきじゅんの アニメと、よみ・つかう ことば
 *   わける … 字を パーツに わけて 色を つける。部首(いみの しるし)と、音を あらわす パーツ。同じ 部首の なかまの 字
 *   かく  … おてほんを なぞる。なれたら おてほんを かくして かく
 * ページの 上の「おもいだす れんしゅう」で、ことばの 中の 字を 思い出す(テストの こうか)。
 */

export type Group = { name: string; lead: string; mark?: string; list: Kanji[] };
export type Board = {
  groups: Group[];
  parts: Record<string, [Part[], string]>;
  nakama: Record<string, [string, number][]>;
  radicals: Record<string, Radical>;
};

const PICT = ["山", "川", "木", "日", "月", "人", "口", "火", "水", "田"] as const;
type Pict = (typeof PICT)[number];
const COLORS = ["#e4572e", "#2f6fdb", "#12907a", "#b7791f"];
type Tab = "miru" | "wakeru" | "kaku";
const TABS: [Tab, string][] = [
  ["miru", "みる"],
  ["wakeru", "わける"],
  ["kaku", "かく"],
];

export default function KanjiBoard({ groups, grade, parts, nakama, radicals }: Board & { grade: number }) {
  const all = useMemo(() => groups.flatMap((g) => g.list), [groups]);
  const [cur, setCur] = useState(all[0].c);
  const [open, setOpen] = useState(false); // スマホで 下から 出す まど
  const [tab, setTab] = useState<Tab>("miru");
  const [quiz, setQuiz] = useState(false);
  const mem = parse(useSyncExternalStore(subscribe, snapshot, serverSnapshot));
  const order = useMemo(() => all.map((x) => x.c), [all]);
  const k = all.find((x) => x.c === cur) ?? all[0];
  const done = all.filter((x) => mem[x.c]?.[2] === 1).length;

  const pick = (c: string) => {
    setCur(c);
    setOpen(true);
    requestAnimationFrame(() => document.getElementById("kj-detail")?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
  };

  return (
    <>
      <section className="kj-recall" aria-label="おもいだす れんしゅう">
        <div>
          <h2>おもいだす れんしゅう</h2>
          <p>{bun("言葉{ことば}の 中{なか}の 漢字{かんじ}を 思{おも}い出{だ}して 選{えら}ぶよ。まちがえた 字{じ}から 先{さき}に 出{で}るよ。")}</p>
          <div className="kj-meter" aria-label={`おぼえた かんじ ${done}じ / ${all.length}じ`}>
            <span style={{ width: `${(done / all.length) * 100}%` }} />
          </div>
          <small>おぼえた かんじ {done} / {all.length}</small>
        </div>
        <button
          type="button"
          className="kj-go"
          onClick={() => {
            setQuiz(true);
            requestAnimationFrame(() => document.querySelector(".kj-quiz")?.scrollIntoView({ behavior: "smooth", block: "center" }));
          }}
        >
          はじめる
        </button>
      </section>
      {quiz && <KanjiQuiz all={all} grade={grade} parts={parts} mem={mem} onClose={() => setQuiz(false)} />}

      <div className="kj-wrap">
        <div>
          {groups.map((g) => (
            <section key={g.name} className="kj-group">
              <h2>
                {g.mark && <span className="kj-mark">{g.mark}</span>}
                {g.name}
                <small>
                  {g.lead}・{g.list.length}じ
                </small>
              </h2>
              <div className="kj-grid">
                {g.list.map((x) => (
                  <button
                    key={x.c}
                    type="button"
                    className={`kj-c ${cur === x.c ? "on" : ""} ${mem[x.c]?.[2] === 1 ? "got" : ""}`}
                    aria-label={`${x.c}(${[x.kun, x.on].filter(Boolean).join("、")})${mem[x.c]?.[2] === 1 ? " おぼえた" : ""}`}
                    aria-pressed={cur === x.c}
                    onClick={() => pick(x.c)}
                  >
                    {x.c}
                  </button>
                ))}
              </div>
            </section>
          ))}
        </div>
        <div className={`kj-scrim ${open ? "open" : ""}`} onClick={() => setOpen(false)} aria-hidden="true" />
        <aside id="kj-detail" className={`kj-detail ${open ? "open" : ""}`} aria-live="polite" aria-label={`「${k.c}」の せつめい`}>
          <div className="kj-head">
            <div className="big" key={k.c}>
              {k.c}
            </div>
            <dl>
              {k.kun && (
                <>
                  <dt>くんよみ</dt>
                  <dd>{k.kun}</dd>
                </>
              )}
              {k.on && (
                <>
                  <dt>おんよみ</dt>
                  <dd>{k.on}</dd>
                </>
              )}
              <dt>かくすう</dt>
              <dd>{k.n}かく</dd>
            </dl>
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
          <div className="kj-pane" role="tabpanel" key={`${k.c}-${tab}`}>
            {tab === "miru" && <Miru k={k} grade={grade} />}
            {tab === "wakeru" && <Wakeru k={k} grade={grade} parts={parts[k.c]} nakama={nakama} radicals={radicals} onPick={pick} here={all} />}
            {tab === "kaku" && (
              <>
                <KanjiTrace c={k.c} grade={grade} />
                <p className="kj-tip">{bun("番号{ばんごう}の じゅんに なぞろう。なれたら「おてほんを かくす」で、見{み}ないで 書{か}いて みよう。")}</p>
              </>
            )}
          </div>
          <StepNav list={order} cur={k.c} onGo={setCur} />
        </aside>
      </div>
    </>
  );
}

function Miru({ k, grade }: { k: Kanji; grade: number }) {
  return (
    <>
      <KanjiStrokes c={k.c} grade={grade} />
      <h3 className="kj-h">つかう ことば</h3>
      {k.words ? (
        <ul className="kj-words">
          {k.words.map(([w, r]) => (
            <li key={w}>
              <ruby>
                {[...w].map((ch, i) => (ch === k.c ? <b key={i}>{ch}</b> : ch))}
                <rt>{r}</rt>
              </ruby>
            </li>
          ))}
        </ul>
      ) : (
        <p className="kj-ex">{k.ex}</p>
      )}
      {(PICT as readonly string[]).includes(k.c) && <Diagram key={`d${k.c}`} d={{ k: "kanji", chars: [k.c as Pict] }} caption="ものの かたちから できた かんじ" />}
    </>
  );
}

function Wakeru({
  k,
  grade,
  parts,
  nakama,
  radicals,
  onPick,
  here,
}: {
  k: Kanji;
  grade: number;
  parts?: [Part[], string];
  nakama: Board["nakama"];
  radicals: Board["radicals"];
  onPick: (c: string) => void;
  here: Kanji[];
}) {
  const [ps, map] = parts ?? [[], ""];
  if (ps.length < 2) {
    return (
      <>
        <KanjiStrokes c={k.c} grade={grade} colors={[...map].map(() => COLORS[0])} />
        <p className="kj-tip">{bun(`「${k.c}」は、これより 小{ちい}さく わけない 1つの 形{かたち}の 字{じ}だよ。`)}</p>
        {(PICT as readonly string[]).includes(k.c) && <p className="kj-tip">{bun("「みる」で、もとの 形{かたち}から 字{じ}に なる ところを 見{み}られるよ。")}</p>}
      </>
    );
  }
  const colors = [...map].map((ch) => (ch === "x" ? null : COLORS[Number(ch) % COLORS.length]));
  const rad = ps.find((p) => p[1] === "r" && radicals[p[0]]);
  const phon = ps.find((p) => p[1] === "p");
  const mates = rad ? (nakama[rad[0]] ?? []).filter(([c]) => c !== k.c) : [];
  const inHere = new Set(here.map((x) => x.c));
  return (
    <>
      <KanjiStrokes c={k.c} grade={grade} colors={colors} />
      <p className="kj-sum">
        {ps.map((p, i) => (
          <span key={i}>
            {i > 0 && <i>と</i>}
            <span className="kj-part" style={{ borderColor: COLORS[i % COLORS.length], color: COLORS[i % COLORS.length] }}>
              {p[0]}
            </span>
          </span>
        ))}
        <i>で</i>
        <span className="kj-part whole">{k.c}</span>
      </p>
      {rad && (
        <div className="kj-note">
          <span className="kj-part" style={{ borderColor: COLORS[ps.indexOf(rad) % COLORS.length], color: COLORS[ps.indexOf(rad) % COLORS.length] }}>
            {rad[0]}
          </span>
          <p>
            {bun(`「${radicals[rad[0]].mean}」に かんけいする しるし。`)}
            {grade >= 3 && <small>{bun(`名前{なまえ}は「${radicals[rad[0]].name}」。`)}</small>}
          </p>
        </div>
      )}
      {phon && (
        <div className="kj-note">
          <span className="kj-part" style={{ borderColor: COLORS[ps.indexOf(phon) % COLORS.length], color: COLORS[ps.indexOf(phon) % COLORS.length] }}>
            {phon[0]}
          </span>
          <p>{bun(`音{おと}の ヒント。「${phon[0]}」も「${k.c}」も「${phon[3]}」と 読{よ}むよ。`)}</p>
        </div>
      )}
      {mates.length > 0 && rad && (
        <>
          <h3 className="kj-h">「{rad[0]}」の なかま</h3>
          <ul className="kj-mates">
            {mates.slice(0, 18).map(([c, g]) =>
              inHere.has(c) ? (
                <li key={c}>
                  <button type="button" onClick={() => onPick(c)}>
                    {c}
                  </button>
                </li>
              ) : (
                <li key={c}>
                  <span title={`${g}ねんで ならった 字`}>
                    {c}
                    <small>{bun(gk(`${g}ねん`, g))}</small>
                  </span>
                </li>
              ),
            )}
          </ul>
        </>
      )}
    </>
  );
}
