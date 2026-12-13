"use client";

import { useState, useSyncExternalStore } from "react";
import { NOTE, ROWS, ROWS_DAKU, WORDS, toKata } from "@/lib/manabi/gojuon";
import { WordArt } from "./WordArt";
import "./gojuon.css";

/*
 * 50おんひょう。もじを タッチすると、その おとで はじまる ことばが 絵で ひろがる。
 * 紙の 表では 1つの もじに 1つの ことばしか のらないが、ここでは いくつでも のせられる。
 * よみあげは 端末の 声(Web Speech API)を つかい、どこにも 送らない。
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

export default function Gojuon() {
  const [kata, setKata] = useState(false);
  const [daku, setDaku] = useState(false);
  const [cur, setCur] = useState<string | null>("あ");
  const can = useCanSpeak();
  const rows = daku ? ROWS_DAKU : ROWS;
  const show = (c: string) => (kata ? toKata(c) : c);
  const words = cur ? WORDS[cur] ?? [] : [];

  const pick = (c: string) => {
    setCur(c);
    if (can) say(c);
    requestAnimationFrame(() => document.getElementById("gj-panel")?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
  };

  return (
    <div className="gj">
      <div className="gj-tabs" role="group" aria-label="ひょうの きりかえ">
        <button type="button" aria-pressed={!kata} onClick={() => setKata(false)}>ひらがな</button>
        <button type="button" aria-pressed={kata} onClick={() => setKata(true)}>カタカナ</button>
        <span className="sep" />
        <button type="button" aria-pressed={!daku} onClick={() => { setDaku(false); setCur("あ"); }}>50おん</button>
        <button type="button" aria-pressed={daku} onClick={() => { setDaku(true); setCur("が"); }}>「゛」「゜」の つく もじ</button>
      </div>

      <div className="gj-wrap">
        <div className="gj-table" role="grid" aria-label={daku ? "にごる おと・はねる おとの ひょう" : "50おんひょう"}>
          {rows.map((r, i) => (
            <div key={i} className="gj-row" role="row">
              {r.map((c, j) =>
                c ? (
                  <button key={j} type="button" role="gridcell" className={`gj-c ${cur === c ? "on" : ""}`} onClick={() => pick(c)} aria-label={`${show(c)}。${WORDS[c]?.length ?? 0}この ことば`}>
                    <span>{show(c)}</span>
                    {(WORDS[c]?.length ?? 0) > 0 && <small>{WORDS[c].length}</small>}
                  </button>
                ) : (
                  <span key={j} className="gj-c empty" role="gridcell" aria-hidden />
                ),
              )}
            </div>
          ))}
        </div>

        <section id="gj-panel" className="gj-panel" aria-live="polite">
          {cur && (
            <>
              <div className="gj-head">
                <span className="big" key={cur}>{show(cur)}</span>
                <div>
                  <p className="lead">「{show(cur)}」で はじまる ことば</p>
                  {kata && <p className="sub">ひらがなでは「{cur}」</p>}
                  {can && (
                    <button type="button" className="gj-say" onClick={() => say(cur)}>
                      <svg viewBox="0 0 24 24" width={18} height={18} aria-hidden><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" /><path d="M16 8.5c1.5 2 1.5 5 0 7" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" /></svg>
                      きく
                    </button>
                  )}
                </div>
              </div>
              {words.length > 0 ? (
                <ul className="gj-words" key={cur}>
                  {words.map((w, i) => (
                    <li key={w.w} style={{ ["--i" as string]: i }}>
                      <button type="button" onClick={() => can && say(w.w)} aria-label={w.w}>
                        {w.art ? <WordArt name={w.art} size={64} /> : <span className="noart">{w.w.slice(0, 1)}</span>}
                        <span className="w"><b>{w.w.slice(0, 1)}</b>{w.w.slice(1)}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="gj-note">{NOTE[cur] ?? ""}</p>
              )}
              <p className="gj-hint">ほかにも「{cur}」で はじまる ことばを さがして みよう。いくつ みつかるかな?</p>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
