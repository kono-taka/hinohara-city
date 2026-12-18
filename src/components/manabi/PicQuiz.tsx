"use client";
import { useState } from "react";
import type { Spot } from "@/lib/manabi/types";
import { bun } from "./bun";
import TalkIcon from "./TalkIcon";

/**
 * 絵を しらべる(DS: /manabi/design#pace)。
 * 絵の ばしょを タッチ → はら先生が「〜は なにを する ところ?」と きく →「こたえを みる」で 答え。
 * 自動では すすまない(家で 1人で、自分の ペースで)。見た ばしょには しるしが つく。
 */
export default function PicQuiz({ img, w, h, alt, spots, noun = "へや" }: { img: string; w: number; h: number; alt: string; spots: Spot[]; /** さがす もの(へや・ところ など) */ noun?: string }) {
  const [cur, setCur] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState<Set<number>>(new Set());
  const pick = (i: number) => {
    setCur(i);
    setOpen(false);
  };
  const show = () => {
    setOpen(true);
    if (cur !== null) setSeen((s) => new Set(s).add(cur));
  };
  const s = cur === null ? null : spots[cur];
  const base = img.replace(/-\d+\.webp$/, "");
  return (
    <figure className="pq mx-reveal">
      {/* スマホでは 絵を 大きい まま 横に うごかして 見る(へやが 小さく なりすぎない ように) */}
      <div className="pq-scroll">
      <div className="pq-pic" style={{ aspectRatio: `${w} / ${h}` }}>
        <img
          src={`${base}-1400.webp`}
          srcSet={`${base}-800.webp 800w, ${base}-1400.webp 1400w, ${base}-${w}.webp ${w}w`}
          sizes="(max-width: 960px) 100vw, 920px"
          width={w}
          height={h}
          alt={alt}
          loading="lazy"
          decoding="async"
        />
        {spots.map((sp, i) => (
          <button
            key={sp.name}
            type="button"
            className={`pq-spot${cur === i ? " on" : ""}${seen.has(i) ? " seen" : ""}`}
            style={{ left: `${sp.x}%`, top: `${sp.y}%`, width: `${sp.w ?? sp.name.length * 1.2 + 3}%`, height: `${sp.h ?? 5}%` }}
            onClick={() => pick(i)}
            aria-pressed={cur === i}
          >
            {/* 絵に かいて ある 名前の 上に 重ねる。文字は 読み上げ用 */}
            <span className="pq-sr">{bun(sp.name)}</span>
          </button>
        ))}
      </div>
      </div>
      <p className="pq-tip">{bun(noun === "へや" ? "えの なかの へやの なまえを タッチしよう。えは よこに うごかせるよ。" : `しゃしんの なかで 気{き}に なる ${noun}を タッチしよう。よこに うごかせるよ。`)}</p>
      <div className="pq-box" aria-live="polite">
        {s ? (
          <>
            <p className="pq-q">
              <TalkIcon key={cur} id="harasensei" face="think" size={44} />
              <span>{bun(s.q ?? `${s.name}は、なにを する ところ かな?`)}</span>
            </p>
            {open ? (
              <p className="pq-a">{bun(s.a)}</p>
            ) : (
              <button type="button" className="mx-btn sun pq-show" onClick={show}>こたえを みる</button>
            )}
          </>
        ) : (
          <p className="pq-hint">{bun(`きに なる ${noun}を えらんでね。`)}</p>
        )}
        <p className="pq-count">{bun(`しらべた ${noun} ${seen.size} / ${spots.length}`)}</p>
      </div>
    </figure>
  );
}
