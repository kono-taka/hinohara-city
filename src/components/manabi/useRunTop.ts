"use client";

import { useEffect, useRef } from "react";

/**
 * ひと回りの 練習(.mx-run)を 始めたら、練習の 頭を ヘッダーの すぐ 下に そろえる。
 * 始めると まわりの 入口が かくれて ページが みじかく なるので、かくれた あと(描いた あと)に 動かす。
 * key が かわる たびに そろえる(もう1回 など)。
 */
export function useRunTop<T extends HTMLElement>(key: unknown = true) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || key === null || key === false) return;
    const h = parseFloat(getComputedStyle(el).getPropertyValue("--mx-header-h")) || 64;
    // 出てくる ときの うごき(transform)に まどわされない ように、offsetTop で はかる
    let y = 0;
    for (let e: HTMLElement | null = el; e; e = e.offsetParent as HTMLElement | null) y += e.offsetTop;
    window.scrollTo({ top: Math.max(0, y - h - 8) });
  }, [key]);
  return ref;
}
