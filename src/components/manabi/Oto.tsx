"use client";

import { useEffect } from "react";
import { oto } from "@/lib/manabi/oto";

/**
 * まなび ぜんたいの 押した 音。押せる ものを 押した ときに 小さく 鳴らす。
 * 「つぎへ」は のぼる 音、こたえの 正誤・ゴールは それぞれの 部品が 鳴らす。
 */
export default function OtoRoot() {
  useEffect(() => {
    const down = (e: PointerEvent) => {
      const el = (e.target as HTMLElement | null)?.closest?.(".mx a, .mx button, .mx [role=button]");
      if (!el || (el as HTMLButtonElement).disabled) return;
      if (el.classList.contains("mn-pager-next")) {
        if (el.getAttribute("aria-disabled") !== "true") oto("next");
        return;
      }
      oto("tap");
    };
    document.addEventListener("pointerdown", down, { passive: true });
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
      document.removeEventListener("pointerdown", down);
      mo.disconnect();
    };
  }, []);
  return null;
}
