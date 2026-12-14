"use client";

import { useState } from "react";
import { CHARACTERS } from "@/lib/hinopon/characters";
import type { CharacterId } from "@/lib/hinopon/art";
import type { AnimId } from "@/lib/hinopon/anim";
import { CharacterAnim } from "@/components/hinopon/Character";
import { bun } from "./bun";

/*
 * せいかいの ひとこと。だれが 出るかは 毎回 ランダム(「つぎは だれかな」の たのしみ)。
 * 候補は src/lib/hinopon/characters.ts で cheer を もち、まなびに 出る なかま。なかまを 足せば 自動で 入る。
 * 同じ なかまが 2回 つづけて 出ない ように、前に 出た なかまは 1回 休む。
 */
const POOL = CHARACTERS.filter((c) => c.cheer && c.appears.some((a) => a.place === "manabi"));
let last: CharacterId | null = null;
const any = <T,>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)];

export function pickCheer(): { id: CharacterId; name: string; anim: AnimId; line: string; done: string } {
  const pool = POOL.length > 1 ? POOL.filter((c) => c.id !== last) : POOL;
  const c = any(pool);
  last = c.id;
  return { id: c.id, name: c.name, anim: any(c.cheer!.anims), line: any(c.cheer!.lines), done: c.cheer!.done };
}

export default function Cheer({ size = 52, line }: { size?: number; /** ことばを 決めて いる ときだけ(れんぞく など) */ line?: string }) {
  // せいかいした あと(クライアント)で 1回だけ えらぶ
  const [c] = useState(pickCheer);
  return (
    <>
      <CharacterAnim id={c.id} anim={c.anim} size={size} label="" />
      {bun(line ?? c.line)}
    </>
  );
}

/** よろこぶ なかまの 動きだけ(ことばは 呼ぶ がわが 書く)。おしまい・ぜんぶ できた なども ここを 通す */
export function CheerAnim({ size = 56, label = "" }: { size?: number; label?: string }) {
  const [c] = useState(pickCheer);
  return <CharacterAnim id={c.id} anim={c.anim} size={size} label={label} />;
}

/** ぜんぶ できた ときの ふきだし(だれが 出るかは ランダム) */
export function CheerDone({ size = 72 }: { size?: number }) {
  const [c] = useState(pickCheer);
  return (
    <div className="mn-say mn-cheer">
      <span className="who"><CharacterAnim id={c.id} anim={c.anim} size={size} label="" /><small>{bun(c.name)}</small></span>
      <p>{bun(c.done)}</p>
    </div>
  );
}
