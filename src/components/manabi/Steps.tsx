"use client";

import { bun } from "./bun";
import { useState } from "react";
import type { Exercise } from "@/lib/manabi/types";
import { StepCheck } from "./Practice";

/*
 * すこしずつ やってみよう(ステップ)
 * 1ステップ = 1つの ことだけ。おわりの 1もんが できたら まるが つく。
 * さきの ステップも 見られる(とじない)。どこまで できたかが 上の バーで わかる。
 */
export default function Steps({ steps }: { steps: { title: string; body: React.ReactNode; check?: Exercise }[] }) {
  const [done, setDone] = useState<boolean[]>(() => steps.map(() => false));
  const n = done.filter(Boolean).length;
  const total = steps.filter((s) => s.check).length;
  return (
    <div className="mn-steps">
      <div className="mn-steps-bar" aria-live="polite">
        <ol>
          {steps.map((s, i) => (
            <li key={i} className={done[i] ? "done" : ""}>
              <a href={`#step-${i + 1}`} aria-label={`ステップ ${i + 1}: ${s.title}${done[i] ? "(できた)" : ""}`}>
                {i + 1}
              </a>
            </li>
          ))}
        </ol>
        <span>
          {total}こ ちゅう {n}こ できた
        </span>
      </div>
      {steps.map((s, i) => (
        <section key={i} id={`step-${i + 1}`} className={`mn-step mx-reveal ${done[i] ? "done" : ""}`}>
          <header>
            <span className="mn-step-n">ステップ {i + 1}</span>
            <h3>{bun(s.title)}</h3>
          </header>
          <div className="mn-step-body">{s.body}</div>
          {s.check && (
            <div className="mn-step-try">
              <p className="mn-step-try-h">たしかめよう</p>
              <StepCheck ex={s.check} n={i + 1} onDone={() => setDone((d) => d.map((v, k) => (k === i ? true : v)))} />
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
