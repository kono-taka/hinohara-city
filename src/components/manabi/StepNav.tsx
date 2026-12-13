"use client";

import { useEffect } from "react";

/** せつめいの まどの「まえ・つぎ」。←→キーでも うごける。 */
export default function StepNav({ list, cur, onGo, show = (c) => c }: { list: string[]; cur: string; onGo: (c: string) => void; show?: (c: string) => string }) {
  const i = list.indexOf(cur);
  const prev = i > 0 ? list[i - 1] : null;
  const next = i >= 0 && i < list.length - 1 ? list[i + 1] : null;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (e.altKey || e.ctrlKey || e.metaKey || (t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      if (e.key === "ArrowLeft" && prev) onGo(prev);
      if (e.key === "ArrowRight" && next) onGo(next);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next, onGo]);

  return (
    <nav className="kj-nav" aria-label="まえ・つぎの もじ">
      <button type="button" disabled={!prev} onClick={() => prev && onGo(prev)} aria-label={prev ? `まえの もじ「${show(prev)}」` : "まえの もじは ないよ"}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M15 5l-7 7 7 7" />
        </svg>
        <span>まえ</span>
        {prev && <b>{show(prev)}</b>}
      </button>
      <span className="kj-nav-pos" aria-hidden="true">
        {i + 1} / {list.length}
      </span>
      <button type="button" disabled={!next} onClick={() => next && onGo(next)} aria-label={next ? `つぎの もじ「${show(next)}」` : "つぎの もじは ないよ"}>
        {next && <b>{show(next)}</b>}
        <span>つぎ</span>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </nav>
  );
}
