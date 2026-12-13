"use client";

import { useState } from "react";
import Character from "@/components/hinopon/Character";
import type { CharacterId, Face } from "@/lib/hinopon/art";
import type { Motion } from "@/components/hinopon/Character";

/** 押すと もう一度うごく見本(ぴょん は1回きりの動きなので) */
export default function MotionDemo({ id, face, motion, label }: { id: CharacterId; face: Face; motion: Motion; label: string }) {
  const [n, setN] = useState(0);
  return (
    <button type="button" className="hpx-motion" onClick={() => setN((v) => v + 1)} aria-label={`${label}をもう一度見る`}>
      <Character key={n} id={id} face={face} motion={motion} size={104} label="" />
    </button>
  );
}
