"use client";

import { useEffect } from "react";

/**
 * 習った 漢字の ことばは ふりがなを かくし、タップすると 漢字の 上に 読みが 出る。
 * どの ことばを かくすかは CSS(ページの data-g と ruby の data-k)で きめる。
 * あわせて、たたんだ 大人向けの 欄への リンクで 来たときに ひらく。
 */
export default function RubyTap() {
  useEffect(() => {
    const hidden = (r: Element) => {
      const rt = r.querySelector("rt");
      return !!rt && (r.classList.contains("mx-yomi") || getComputedStyle(rt).visibility === "hidden");
    };
    const onClick = (e: MouseEvent) => {
      // 「日野原市」の ※ → ページの 下の 注(架空の まち)へ すっと うごく
      const kome = (e.target as Element | null)?.closest?.(".mx-kome");
      if (kome) {
        e.preventDefault();
        e.stopPropagation();
        const note = document.getElementById("mx-kakuu");
        note?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
        note?.classList.remove("mx-kakuu-hi");
        void note?.offsetWidth;
        note?.classList.add("mx-kakuu-hi");
        return;
      }
      const r = (e.target as Element | null)?.closest?.(".mx ruby[data-k]");
      if (!r || r.closest("button, a, label")) return;
      if (!hidden(r)) return;
      r.classList.toggle("mx-yomi");
    };
    document.addEventListener("click", onClick, true);
    // たたんだ「おうちのかた・先生へ」の 中への リンク(#teach など)は ひらいて から とぶ
    const openHash = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      const el = id ? document.getElementById(id) : null;
      const d = el?.closest("details") ?? (el?.matches(".mn-taiou-c") ? el.querySelector("details") : null);
      if (d && !d.open) {
        d.open = true;
        requestAnimationFrame(() => el?.scrollIntoView({ block: "start" }));
      }
    };
    openHash();
    window.addEventListener("hashchange", openHash);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("hashchange", openHash);
    };
  }, []);
  return null;
}
