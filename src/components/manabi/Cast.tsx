"use client";
import { useEffect, useRef, useState } from "react";
import Character, { CharacterAnim } from "@/components/hinopon/Character";
import type { CharacterId } from "@/lib/hinopon/art";
import { ANIMS, type AnimId } from "@/lib/hinopon/anim";
import { reserve } from "./TalkIcon";

/**
 * 全身の なかま(トップの ステージ・しょうかい カード)。DS: /manabi/design#anim
 * ふだんは ゆっくり ゆれる。見えたら 1回 うごき、タップで もう1回(つぎの うごき)。
 * every を わたすと、その秒ごとに 1回 うごく(同時に うごくのは 1人まで)。動きを減らす設定では 止まった 絵。
 */
export default function Cast({ id, anims, size = 160, every, label = "" }: { id: CharacterId; anims: AnimId[]; size?: number; every?: number; label?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [play, setPlay] = useState<AnimId | null>(null);
  const [n, setN] = useState(0);
  const idx = useRef(0);
  const calm = () => typeof window === "undefined" || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const next = () => {
    const a = anims[idx.current % anims.length];
    idx.current++;
    setN((x) => x + 1);
    setPlay(a);
  };

  useEffect(() => {
    const el = ref.current;
    if (!el || calm()) return;
    let timer = 0;
    let loop = 0;
    const io = new IntersectionObserver((es) => {
      if (!es.some((e) => e.isIntersecting)) return;
      io.disconnect();
      timer = window.setTimeout(next, reserve(ANIMS[anims[0]].duration));
      if (every)
        loop = window.setInterval(() => {
          if (document.hidden) return;
          const a = anims[idx.current % anims.length];
          window.setTimeout(next, reserve(ANIMS[a].duration));
        }, every * 1000);
    }, { rootMargin: "0px 0px -15% 0px" });
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(timer);
      clearInterval(loop);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <span
      ref={ref}
      className="mx-cast"
      onClick={() => !calm() && next()}
      onAnimationEnd={(e) => {
        if ((e.target as Element).classList?.contains("hp-anim-body")) setPlay(null);
      }}
    >
      {/* 止まった絵で場所をとり、動く絵は その上に 下をそろえて重ねる(上に余白つき。頭が切れないように) */}
      <Character id={id} size={size} motion={play ? "none" : "idle"} label={label} className={play ? "mx-cast-hold" : ""} />
      {play && <CharacterAnim key={n} id={id} anim={play} size={size} label="" className="hp-once mx-cast-anim" headroom={18} />}
    </span>
  );
}
