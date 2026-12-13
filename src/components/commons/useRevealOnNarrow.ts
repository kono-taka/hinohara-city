"use client";
// 1列の画面（スマートフォン・タブレット）で、結果が画面の下に出たときに、そこまで送る
import { useEffect, useRef } from "react";

export function useRevealOnNarrow<T extends HTMLElement>(trigger: unknown) {
  const ref = useRef<T>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (!trigger) return;
    const el = ref.current;
    if (!el || window.matchMedia("(min-width: 1080px)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.5) return; // もう見えている
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }, [trigger]);
  return ref;
}
