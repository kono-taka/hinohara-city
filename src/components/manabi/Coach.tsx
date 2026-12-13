"use client";

import { bun, plain } from "./bun";
import { useEffect, useRef, useState } from "react";
import type { Motion } from "@/lib/manabi/diagram";
import { CharacterAnim } from "@/components/hinopon/Character";
import Burst from "./Burst";
import Diagram from "./Diagram";
import Runner, { type RunFocus } from "./Runner";
import Mover, { MOVER_MOTIONS, type MoverHi, type MoverMotion } from "./Mover";

/*
 * うごきの コーチ(たいいく)
 * どうがを みる ように、じゅんばんに すすむ:
 *   みる(おてほんの アニメ) → コツ 1つずつ → やってみよう(タイマー) → ふりかえり
 * コツは 3つまで。1がめんに 1つだけ 大きく 見せて、こえでも よみあげる。
 */

export type CoachTip = { text: string; why?: string; focus?: RunFocus; hi?: MoverHi[] };

function say(text: string, on: boolean) {
  if (!on || typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "ja-JP";
  u.rate = 0.95;
  window.speechSynthesis.speak(u);
}

export default function Coach({ motion, title, tips, sec, safety }: { motion: Motion; title: string; tips: CoachTip[]; sec: number; safety?: string }) {
  // 0: みる、1..n: コツ、n+1: やってみよう、n+2: ふりかえり
  const n = tips.length;
  const [i, setI] = useState(0);
  const [voice, setVoice] = useState(true);
  const [left, setLeft] = useState(sec);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState<boolean[]>(() => tips.map(() => false));
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const tip = i >= 1 && i <= n ? tips[i - 1] : null;
  const labels = ["みる", ...tips.map((_, k) => `コツ ${k + 1}`), "やって みよう", "ふりかえり"];
  const go = (k: number) => {
    const next = Math.max(0, Math.min(labels.length - 1, k));
    setI(next);
    if (next === 0) say(`${title}。まずは おてほんを みよう。`, voice);
    else if (next <= n) say(plain(`コツ ${next}。${tips[next - 1].text}`), voice);
    else if (next === n + 1) say("やって みよう。じゅんびが できたら スタートを おしてね。", voice);
    else say("ふりかえろう。できた コツに しるしを つけてね。", voice);
  };

  useEffect(() => () => {
    if (timer.current) clearInterval(timer.current);
  }, []);

  const startTimer = () => {
    if (timer.current) clearInterval(timer.current);
    setLeft(sec);
    setRunning(true);
    say("よーい、どん!", voice);
    const end = Date.now() + sec * 1000;
    timer.current = setInterval(() => {
      const l = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setLeft(l);
      if (l <= 0) {
        if (timer.current) clearInterval(timer.current);
        setRunning(false);
        say("おしまい! よく がんばったね。", voice);
      }
    }, 200);
  };

  const allDone = done.every(Boolean);

  return (
    <div className="mn-game co">
      <ol className="co-steps" aria-label="すすみかた">
        {labels.map((l, k) => (
          <li key={l}>
            <button type="button" className={k === i ? "on" : k < i ? "past" : ""} onClick={() => go(k)} aria-current={k === i ? "step" : undefined}>
              {l}
            </button>
          </li>
        ))}
      </ol>

      <div className="co-stage">
        {i <= n && (
          <div className="co-anim" key={i}>
            {motion === "run" ? (
              <Runner focus={tip?.focus} label={plain(tip ? tip.text : title)} />
            ) : MOVER_MOTIONS.includes(motion) ? (
              <Mover motion={motion as MoverMotion} hi={tip?.hi} />
            ) : (
              <Diagram d={{ k: "move", motion }} />
            )}
          </div>
        )}
        {i === 0 && (
          <div className="co-text">
            <p className="co-big">{title}</p>
            <p>まずは おてほんを よく みよう。どこが うごいて いるかな?</p>
          </div>
        )}
        {tip && (
          <div className="co-text" key={`t${i}`}>
            <span className="co-n">コツ {i}</span>
            <p className="co-big">{bun(tip.text)}</p>
            {tip.why && <p className="co-why">{bun(tip.why)}</p>}
          </div>
        )}
        {i === n + 1 && (
          <div className="co-go">
            <div className={`co-ring ${running ? "run" : ""}`} style={{ ["--p" as string]: `${(left / sec) * 100}` }}>
              <span>{left}</span>
              <small>びょう</small>
            </div>
            <div className="co-text">
              <p className="co-big">やって みよう!</p>
              <ul>
                {tips.map((t) => <li key={t.text}>{bun(t.text)}</li>)}
              </ul>
              {safety && <p className="co-safe">{bun(safety)}</p>}
              <button type="button" className="mn-btn" onClick={startTimer} disabled={running}>
                {left === 0 ? "もういちど" : "スタート"}
              </button>
            </div>
          </div>
        )}
        {i === n + 2 && (
          <div className="co-text co-check">
            <p className="co-big">できた コツに しるしを つけよう</p>
            <div className="co-checks">
              {tips.map((t, k) => (
                <button key={t.text} type="button" className={done[k] ? "on" : ""} aria-pressed={done[k]} onClick={() => setDone((d) => d.map((v, q) => (q === k ? !v : v)))}>
                  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                  {bun(t.text)}
                </button>
              ))}
            </div>
            {allDone ? (
              <div className="mn-res ok"><Burst /><CharacterAnim id="noppy" anim="joy" size={56} label="" />ぜんぶ できたね! まえの じぶんより きっと じょうずに なって いるよ。</div>
            ) : (
              <p className="mn-cap">できなかった コツは、もういちど「コツ」を みて やって みよう。</p>
            )}
          </div>
        )}
      </div>

      <div className="co-ctrl">
        <button type="button" className="mn-btn ghost" onClick={() => go(i - 1)} disabled={i === 0}>もどる</button>
        <label className="co-voice">
          <input type="checkbox" checked={voice} onChange={(e) => setVoice(e.target.checked)} />
          こえで よみあげる
        </label>
        <button type="button" className="mn-btn" onClick={() => go(i + 1)} disabled={i === labels.length - 1}>つぎへ</button>
      </div>
    </div>
  );
}
