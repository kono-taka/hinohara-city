"use client";

import { bun, plain } from "./bun";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Exercise } from "@/lib/manabi/types";
import { markStep, useProgress, useShowAll } from "@/lib/manabi/progress";
import { StepChecks } from "./Practice";
import { useFlow } from "./UnitFlow";

/*
 * すこしずつ やってみよう(ステップ)
 * 1ステップ = 1がめん。いまの ステップだけを 見せて、下の「つぎへ」で すすむ(1画面で 伝える ことは 1つ)。
 * おわりの 1もんが できたら まるが つき、「つぎへ」が 光る。まるは 端末に のこり、つぎに ひらいた ときも ついて いる。
 * 上の ばんごうで、すきな ステップに もどれる。?all=1 では ぜんぶ ならべる。
 */
export default function Steps({ steps, id, after = "まとめへ", label = "ステップ" }: { steps: { title: string; body: React.ReactNode; check?: Exercise; more?: Exercise[] }[]; id?: string; after?: string; /** ばんごうの 前の ことば(ばめんでは「その」) */ label?: string }) {
  const [now, setNow] = useState<boolean[]>(() => steps.map(() => false));
  const [cur, setCur] = useState(0);
  const all = useShowAll();
  const flow = useFlow();
  const saved = useProgress().units[id ?? ""]?.steps;
  const done = steps.map((_, i) => now[i] || !!saved?.includes(i));
  const n = done.filter(Boolean).length;
  const total = steps.filter((s) => s.check).length;
  const root = useRef<HTMLDivElement>(null);

  const go = useCallback((i: number, scroll = true) => {
    setCur(i);
    if (!scroll) return;
    requestAnimationFrame(() => root.current?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }));
  }, []);

  // #step-3 の リンクで 来たときは その ステップを ひらく
  useEffect(() => {
    const onHash = () => {
      const m = /^#step-(\d+)$/.exec(window.location.hash);
      const i = m ? Number(m[1]) - 1 : -1;
      if (i >= 0 && i < steps.length) go(i, false);
    };
    window.addEventListener("hashchange", onHash);
    const t = window.setTimeout(onHash, 0);
    return () => {
      window.removeEventListener("hashchange", onHash);
      window.clearTimeout(t);
    };
  }, [go, steps.length]);

  const last = cur === steps.length - 1;
  const ready = done[cur] || !steps[cur].check;
  const toAfter = () => document.getElementById("learn")?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });

  return (
    <div className={`mn-steps ${all ? "all" : "paged"}`} ref={root}>
      <div className="mn-steps-bar">
        <ol>
          {steps.map((s, i) => (
            <li key={i} className={`${done[i] ? "done" : ""} ${!all && i === cur ? "cur" : ""}`}>
              <button type="button" onClick={() => (all ? document.getElementById(`step-${i + 1}`)?.scrollIntoView({ block: "start" }) : go(i))} aria-current={!all && i === cur ? "step" : undefined} aria-label={`${label} ${i + 1}: ${plain(s.title)}${done[i] ? "(できた)" : ""}`}>
                <span>{i + 1}</span>
              </button>
            </li>
          ))}
        </ol>
        {total > 0 && (
          <span className="mn-steps-count" aria-live="polite">
            {total}こ ちゅう {n}こ できた
          </span>
        )}
      </div>
      {steps.map((s, i) => (
        <section key={i} id={`step-${i + 1}`} className={`mn-step ${done[i] ? "done" : ""}`} hidden={!all && i !== cur}>
          <header>
            <span className="mn-step-n">{label} {i + 1}</span>
            <h3>{bun(s.title)}</h3>
          </header>
          <div className="mn-step-body">{s.body}</div>
          {s.check && (
            <div className="mn-step-try">
              <p className="mn-step-try-h">たしかめよう</p>
              <StepChecks
                exs={[s.check, ...(s.more ?? [])]}
                n={i + 1}
                onDone={() => {
                  setNow((d) => d.map((v, k) => (k === i ? true : v)));
                  if (id) markStep(id, i);
                }}
              />
            </div>
          )}
        </section>
      ))}
      {!all && (
        <div className="mn-pager">
          {cur > 0 || (flow.inFlow && !flow.first) ? (
            <button type="button" className="mx-btn ghost mn-pager-back" onClick={() => (cur > 0 ? go(cur - 1) : flow.back())}>
              もどる
            </button>
          ) : (
            <span />
          )}
          <button type="button" className={`mx-btn mn-pager-next ${ready ? "ready" : "wait"}`} onClick={() => (last ? (flow.inFlow ? flow.next() : toAfter()) : go(cur + 1))}>
            {last && !flow.inFlow ? after : "つぎへ"}
            <svg viewBox="0 0 24 24" width={22} height={22} aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
      )}
    </div>
  );
}
