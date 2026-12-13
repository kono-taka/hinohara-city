"use client";
// 動きの仕組み: data-reveal の要素が画面に入ったら .is-in を付ける（スクロールで現れる）。
// スクリプトが動いたら外枠に .cm--js を付け、動かない環境では最初から全部見えるようにしている。
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function Motion() {
  const pathname = usePathname();
  useEffect(() => {
    const root = document.querySelector(".cm");
    root?.classList.add("cm--js");
    const els = Array.from(document.querySelectorAll<HTMLElement>(".cm [data-reveal]:not(.is-in)"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  return null;
}
