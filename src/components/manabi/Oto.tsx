"use client";

import { useEffect, useRef } from "react";
import { oto, type Oto } from "@/lib/manabi/oto";

/**
 * まなび ぜんたいの 押した 音。押せる ものを 押した ときに 小さく 鳴らす。
 * 「つぎへ」は のぼる 音、こたえの 正誤・ゴールは それぞれの 部品が 鳴らす。
 * 押した 音は click で 鳴らす。pointerdown だと、スクロールしようと 指を おいた だけで
 * 鳴って しまう(12/17 たか「スクロールしてる だけなのに ポイ、ポイ ってなる」)。
 * click は スクロールに なった ときには 出ない。capture で 受けて、正誤の 音より 先に 鳴らす。
 */
export default function OtoRoot() {
  useEffect(() => {
    const down = (e: MouseEvent) => {
      // 絵の 中の 押せる こま(svg)も 押せる ものと して 鳴らす
      const el = (e.target as HTMLElement | null)?.closest?.(".mx a, .mx button, .mx [role=button], .mx .pl-piece, .mx .pl-lid");
      if (!el || (el as HTMLButtonElement).disabled) return;
      if (el.classList.contains("mn-pager-next")) {
        if (el.getAttribute("aria-disabled") !== "true") oto("next");
        return;
      }
      oto("tap");
    };
    document.addEventListener("click", down, { capture: true, passive: true });
    // こたえの 正誤・ゴールは 出てきた しるしで 鳴らす(部品を さわらずに すむ)
    const pick = (el: Element) =>
      el.matches(".mn-cheer, .mn-end-top") || el.querySelector(".mn-cheer, .mn-end-top") ? "goal"
      : el.matches(".mn-res.ok") || el.querySelector(".mn-res.ok") ? "ok"
      : el.matches(".mn-res.ng") || el.querySelector(".mn-res.ng") ? "ng"
      : null;
    const mo = new MutationObserver((list) => {
      for (const m of list)
        for (const n of m.addedNodes) {
          if (!(n instanceof Element) || !n.closest(".mx")) continue;
          const k = pick(n);
          if (k) return oto(k);
        }
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      document.removeEventListener("click", down, { capture: true });
      mo.disconnect();
    };
  }, []);
  return null;
}

/**
 * 部品の 中で「できた」に なった ときに 鳴らす(正誤の しるしを 出さない あそび用)。
 * false → true に かわった ときだけ 鳴る。はじめから true の ときは 鳴らさない。
 */
export function useOtoWhen(on: boolean, kind: Oto = "ok") {
  const prev = useRef(on);
  useEffect(() => {
    if (on && !prev.current) oto(kind);
    prev.current = on;
  }, [on, kind]);
}
