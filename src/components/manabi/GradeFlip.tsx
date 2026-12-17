"use client";

import { useEffect } from "react";

/*
 * トップで 学年を 押したら、6つの 学年ボタンが そのまま 学年ページの 上の 列へ ビュンと 動く(たか 12/17
 * 「押したら パッと 切りかわると 何が おきたか わからない。アニメーションで」)。
 * しくみ(FLIP): 押した ときに ボタンの いちを おぼえ、つぎの ページで 前の いちから 今の いちへ 動かす。
 * 学年ページの 列は いつも そこに ある もの なので、ひらく たびに 全部を はずませない。
 * 列の 中で 押した ときは、押した ボタン だけ ぽんと 反応する(たか 12/17「タップした やつだけ なら わかる」)。
 * 動きを へらす 設定の ときは 動かさない。
 */
const KEY = "manabi:grflip";

export default function GradeFlip({ compact }: { compact: boolean }) {
  useEffect(() => {
    if (!compact) {
      // トップ: 押した ときの いちを おぼえる
      const onClick = (e: MouseEvent) => {
        const a = (e.target as HTMLElement).closest<HTMLAnchorElement>(".gr-pick:not(.compact) .gr-tile");
        if (!a) return;
        const rects: Record<string, number[]> = {};
        document.querySelectorAll<HTMLElement>(".gr-pick:not(.compact) .gr-tile").forEach((el) => {
          const r = el.getBoundingClientRect();
          rects[el.getAttribute("href") ?? ""] = [r.left, r.top, r.width, r.height];
        });
        sessionStorage.setItem(KEY, JSON.stringify({ at: Date.now(), rects }));
      };
      document.addEventListener("click", onClick, true);
      return () => document.removeEventListener("click", onClick, true);
    }
    // 学年ページ: 列の 中で 押したら、押した ボタンだけ ぽんと する(つぎの ページで)
    const onTap = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>(".gr-pick.compact .gr-tile");
      if (a) sessionStorage.setItem(KEY, JSON.stringify({ at: Date.now(), tap: a.getAttribute("href") }));
    };
    document.addEventListener("click", onTap, true);
    const off = () => document.removeEventListener("click", onTap, true);
    // 前の いちから 動かす
    const raw = sessionStorage.getItem(KEY);
    sessionStorage.removeItem(KEY);
    if (!raw || matchMedia("(prefers-reduced-motion: reduce)").matches) return off;
    const { at, rects, tap } = JSON.parse(raw) as { at: number; rects?: Record<string, number[]>; tap?: string };
    if (Date.now() - at > 4000) return off;
    if (tap) {
      document.querySelector<HTMLElement>(`.gr-pick.compact .gr-tile[href="${tap}"]`)?.animate(
        [{ transform: "scale(1)" }, { transform: "scale(0.92, 1.06)" }, { transform: "scale(1.08)" }, { transform: "scale(1)" }],
        { duration: 380, easing: "ease-out" },
      );
      return off;
    }
    if (!rects) return off;
    window.scrollTo(0, 0);
    document.querySelectorAll<HTMLElement>(".gr-pick.compact .gr-tile").forEach((el, i) => {
      const o = rects[el.getAttribute("href") ?? ""];
      if (!o) return;
      const r = el.getBoundingClientRect();
      const dx = o[0] - r.left, dy = o[1] - r.top, sx = o[2] / r.width, sy = o[3] / r.height;
      el.style.animation = "none";
      el.style.opacity = "1";
      el.style.position = "relative";
      el.style.zIndex = "5";
      el.animate(
        [
          { transformOrigin: "0 0", transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})` },
          { transformOrigin: "0 0", transform: "none" },
        ],
        { duration: 520, delay: i * 25, easing: "cubic-bezier(0.34, 1.35, 0.5, 1)", fill: "backwards" },
      );
      if (el.classList.contains("on")) {
        el.animate([{ transform: "scale(1)" }, { transform: "scale(1.14)" }, { transform: "scale(1)" }], { duration: 360, delay: 560, easing: "ease-out" });
      }
    });
    return off;
  }, [compact]);
  return null;
}
