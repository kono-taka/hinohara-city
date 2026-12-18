"use client";

import { oto } from "@/lib/manabi/oto";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import TalkIcon from "./TalkIcon";
import Cheer from "./Cheer";
import { bun } from "./bun";
import type { SagasuItem } from "@/lib/manabi/types";

/*
 * 写真で さがそう(ミッケ風)。はら先生が「〜は どこかな?」と きき、子どもは 写真の その ばしょを タッチする。
 * 見つけたら しるしが つき、なかまが よろこぶ → ひと呼吸 おいて 自動で つぎの ものへ(ボタンを 押させない。
 *   せつめい a が ある ときは 読める だけ 長めに まつ)。
 * ちがう ところを タッチしたら やさしく 返す。2かい ちがったら、ばしょの まわりが ひかって ヒントに なる。
 * 見つけた しるしは のこるので、さいごに ぜんぶ 見わたせる。
 */
const NEXT = 1600; // せいかいを 見せてから つぎへ うつるまで(ms)
const NEXT_LONG = 3400; // せつめい a を 読む ぶん

export default function Sagasu({ src, w, h, alt, items }: { src: string; w: number; h: number; alt: string; items: SagasuItem[] }) {
  const [n, setN] = useState(0);
  const [found, setFound] = useState(false);
  const [miss, setMiss] = useState(0);
  const [tap, setTap] = useState<{ x: number; y: number } | null>(null);
  const pic = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const done = n >= items.length;
  const cur = done ? null : items[n];

  // スマホでは 写真が よこに はみ出すので、ヒントが 出たら その ばしょが 見える ように よこへ うごかす
  const hint = cur && !found && miss >= 2;
  useEffect(() => {
    const el = scroller.current;
    if (!hint || !cur || !el || el.scrollWidth <= el.clientWidth) return;
    const left = (el.scrollWidth * cur.x) / 100 - el.clientWidth / 2;
    el.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [hint, cur]);

  // 見つけたら ボタンを 押させずに つぎへ(たか 12/14「次に 進んで いいなら 次に 行っちゃおう」)
  useEffect(() => {
    if (!found || !cur) return;
    const t = window.setTimeout(() => {
      setN((v) => v + 1);
      setFound(false);
      setMiss(0);
      setTap(null);
    }, cur.a ? NEXT_LONG : NEXT);
    return () => window.clearTimeout(t);
  }, [found, cur]);

  const hit = (it: SagasuItem, x: number, y: number) => {
    const hw = (it.w ?? 12) / 2 + 2;
    const hh = (it.h ?? 14) / 2 + 2;
    return Math.abs(x - it.x) <= hw && Math.abs(y - it.y) <= hh;
  };
  const onTap = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cur || found || !pic.current) return;
    const r = pic.current.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    setTap({ x, y });
    if (hit(cur, x, y)) {
      oto("ok");
      setFound(true);
    } else {
      oto("ng");
      setMiss((m) => m + 1);
    }
  };
  return (
    <figure className="sg mx-reveal">
      <div ref={scroller} className="sg-scroll">
        <div ref={pic} className="sg-pic" style={{ aspectRatio: `${w} / ${h}` }} onClick={onTap}>
          <Image src={src} alt={alt} width={w} height={h} sizes="(max-width: 760px) 720px, 920px" quality={90} draggable={false} />
          {items.slice(0, found ? n + 1 : n).map((it) => (
            <span key={it.name} className="sg-mark" style={{ left: `${it.x}%`, top: `${it.y}%`, width: `${it.w ?? 12}%`, height: `${it.h ?? 14}%` }} aria-hidden />
          ))}
          {hint && cur && (
            <span className="sg-hint" style={{ left: `${cur.x}%`, top: `${cur.y}%`, width: `${(cur.w ?? 12) * 2.2}%`, height: `${(cur.h ?? 14) * 2.2}%` }} aria-hidden />
          )}
          {tap && !found && <span key={`${tap.x}-${tap.y}`} className="sg-tap" style={{ left: `${tap.x}%`, top: `${tap.y}%` }} aria-hidden />}
          {/* 読み上げ・キーボード用(見える ボタンは 出さない。さがす 楽しさを のこす) */}
          {cur && !found && (
            <button type="button" className="sg-sr" onClick={() => setFound(true)}>
              {bun(`${cur.name}を えらぶ`)}
            </button>
          )}
        </div>
      </div>
      <div className="sg-box" aria-live="polite">
        {cur ? (
          <>
            <p className="sg-q">
              <TalkIcon key={n} id="harasensei" face="think" size={44} />
              <span>{bun(cur.q ?? `${cur.name}は どこかな。見{み}つけたら タッチしよう。`)}</span>
            </p>
            {found ? (
              <>
                <p className="sg-a ok"><Cheer size={44} /></p>
                {cur.a && <p className="sg-n">{bun(cur.a)}</p>}
              </>
            ) : miss > 0 ? (
              <p className="sg-n">{bun(miss >= 2 ? "ひかって いる あたりを よく 見{み}て みよう。" : "そこでは ない みたい。もう いちど さがして みよう。")}</p>
            ) : null}
            <p className="sg-count">{bun(`みつけた かず ${n + (found ? 1 : 0)} / ${items.length}`)}</p>
          </>
        ) : (
          <p className="sg-a">{bun("ぜんぶ 見{み}つけたね。")}</p>
        )}
      </div>
    </figure>
  );
}
