"use client";

import { oto } from "@/lib/manabi/oto";
import { useEffect, useState } from "react";
import { useStepPartDone } from "./stepPart";
import Image from "next/image";
import TalkIcon from "./TalkIcon";
import Cheer from "./Cheer";
import { bun } from "./bun";
import type { CountGroup } from "@/lib/manabi/types";

/*
 * 写真の 中の ものを かぞえる(おうよう)。
 * はら先生が「〜は いくつ?」と きき(子どもへの 問いかけは はら先生の 役)、子どもは 写真の 中の ものを タッチする。タッチした ものに 1、2、3 … と 数が つく。
 * ぜんぶ 見つけたら つぎの なかまへ。さいごに「どちらが 多い?」。数え方は しばらない(タッチは しるしを つける ための もの)。
 */
/** 数と 助数詞(ひきは 音が かわる: 1ぴき・3びき・6ぴき …) */
const HIKI: Record<number, string> = { 1: "ぴき", 3: "びき", 6: "ぴき", 8: "ぴき", 10: "ぴき" };
const cnt = (n: number, unit: string) => `${n}${unit === "ひき" ? HIKI[n] ?? "ひき" : unit}`;
const nan = (unit: string) => (unit === "ひき" ? "なんびき" : `なん${unit}`);

export default function PhotoCount({ src, w, h, alt, groups, compare }: { src: string; w: number; h: number; alt: string; groups: CountGroup[]; compare?: boolean }) {
  const [g, setG] = useState(0);
  const [marks, setMarks] = useState<number[][]>(() => groups.map(() => []));
  const [pick, setPick] = useState<number | null>(null);
  const counting = g < groups.length;
  const cur = counting ? groups[g] : null;
  const mine = counting ? marks[g] : [];
  const found = cur ? mine.length === cur.spots.length : false;
  const tap = (i: number) => {
    if (!counting || mine.includes(i)) return;
    setMarks((m) => m.map((v, k) => (k === g ? [...v, i] : v)));
  };
  const big = groups.reduce((a, x, i) => (x.spots.length > groups[a].spots.length ? i : a), 0);
  const tie = groups.every((x) => x.spots.length === groups[0].spots.length);
  // 1つの いろを かぞえおえたら、すこし 見せてから つぎの いろへ(中に「つぎへ」を おかない。下の「つぎへ」と ぶつかる。12/16 たか「つぎへが 競合してる?」)
  useEffect(() => {
    if (!found) return;
    const t = window.setTimeout(() => setG((x) => x + 1), 1100);
    return () => window.clearTimeout(t);
  }, [found]);
  // ぜんぶ かぞえて、くらべる ときは 正しく えらべたら おわり → 下の「つぎへ」が 光る
  useStepPartDone(!counting && (!compare || (tie ? pick !== null : pick === big)));
  return (
    <figure className="pc mx-reveal">
      <div className="pc-pic" style={{ aspectRatio: `${w} / ${h}` }}>
        <Image src={src} alt={alt} width={w} height={h} sizes="(max-width: 760px) 100vw, 720px" quality={90} />
        {groups.map((gr, k) =>
          gr.spots.map((sp, i) => {
            const n = marks[k].indexOf(i);
            const active = counting && k === g;
            if (!active && n < 0) return null;
            return (
              <button
                key={`${k}-${i}`}
                type="button"
                className={`pc-spot${n >= 0 ? " on" : ""}${active ? "" : " past"}`}
                style={{ left: `${sp.x}%`, top: `${sp.y}%` }}
                onClick={() => tap(i)}
                disabled={!active || n >= 0}
                aria-label={n >= 0 ? `${gr.name} ${n + 1}` : `${gr.name}を タッチ`}
              >
                {n >= 0 && <span>{n + 1}</span>}
              </button>
            );
          }),
        )}
      </div>
      <div className="pc-box" aria-live="polite">
        {cur ? (
          <>
            <p className="pc-q">
              <TalkIcon key={g} id="harasensei" face="think" size={44} />
              <span>{bun(`${cur.name}は ${nan(cur.unit)} ${cur.verb === "いる" ? "いる" : "ある"}かな。写真{しゃしん}の ${cur.name}を タッチして かぞえて みよう。`)}</span>
            </p>
            {found ? (
              <>
                <p className="pc-a">{bun(`${cur.name}は ${cnt(cur.spots.length, cur.unit)}!`)}</p>
              </>
            ) : (
              <p className="pc-n">{bun(`いま ${cnt(mine.length, cur.unit)}`)}</p>
            )}
          </>
        ) : compare ? (
          <>
            <p className="pc-q">
              <TalkIcon id="harasensei" face="think" size={44} />
              <span>{bun(groups.length > 2 ? `${groups.map((x) => x.name).join("、")}。どれが いちばん 多{おお}いかな?` : `${groups.map((x) => x.name).join("と ")}、どちらが 多{おお}いかな?`)}</span>
            </p>
            <div className={`mn-choices pc-choices${groups.some((x) => x.name.length > 6) ? " list" : ""}`}>
              {groups.map((x, k) => (
                <button key={k} type="button" className={`mn-choice${pick === k ? " picked" : ""}`} onClick={() => { setPick(k); if (!tie && k !== big) oto("ng"); }}>{x.name}</button>
              ))}
            </div>
            {pick !== null && (pick === big && !tie ? (
              <p className="pc-a ok"><Cheer size={44} /></p>
            ) : (
              <p className="pc-a">{bun(`もう いちど 見{み}て みよう。${groups.map((x) => `${x.name}は ${cnt(x.spots.length, x.unit)}`).join("、")}。`)}</p>
            ))}
            {pick === big && !tie && <p className="pc-n">{bun(groups.length > 2 ? `${groups[big].name}が いちばん 多{おお}いね。` : `${groups[big].name}の 方{ほう}が 多{おお}いね。`)}</p>}
          </>
        ) : (
          <p className="pc-a">{bun("ぜんぶ かぞえられたね。")}</p>
        )}
      </div>
    </figure>
  );
}
