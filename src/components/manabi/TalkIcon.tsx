"use client";
import { useEffect, useRef, useState } from "react";
import { CharacterIcon, CharacterIconAnim } from "@/components/hinopon/Character";
import type { CharacterId, Face } from "@/lib/hinopon/art";
import { ANIMS, type AnimId } from "@/lib/hinopon/anim";

/** 同時に動くのは1人まで: 見えた順に、前の動きが終わってから動く */
let busyUntil = 0;
export function reserve(sec: number): number {
  const now = Date.now();
  const start = Math.max(now, busyUntil);
  busyUntil = start + sec * 1000;
  return start - now;
}

/**
 * ふきだしの 顔アイコン。表情に合う うごきを、見えたときに1回だけ する(DS: /manabi/design#anim)。
 * 動いたあとは その表情で止まる。顔をタップすると もう1回。動きを減らす設定では動かない。
 */
export const FACE_ANIM: Partial<Record<Face, AnimId>> = {
  think: "think",
  surprise: "surprise",
  happy: "laugh",
  laugh: "laugh",
  proud: "joy",
  sad: "cry",
};

export default function TalkIcon({ id, face = "normal", size = 56 }: { id: CharacterId; face?: Face; size?: number }) {
  const anim = FACE_ANIM[face];
  const ref = useRef<HTMLSpanElement>(null);
  const [st, setSt] = useState<"still" | "wait" | "play">("still");
  const [n, setN] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!anim || !el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          io.disconnect();
          timer = window.setTimeout(() => setSt("play"), reserve(ANIMS[anim].duration));
        }
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(timer);
    };
  }, [anim]);

  if (!anim) return <CharacterIcon id={id} face={face} size={size} label="" />;
  return (
    <span
      ref={ref}
      className="mx-talk-icon"
      onClick={() => {
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        setN((x) => x + 1);
        setSt("play");
      }}
      onAnimationEnd={(e) => {
        if ((e.target as Element).classList?.contains("hp-anim-body")) setSt("still");
      }}
    >
      {st === "play" ? <CharacterIconAnim key={n} id={id} anim={anim} size={size} label="" once /> : <CharacterIcon id={id} face={face} size={size} label="" />}
    </span>
  );
}
