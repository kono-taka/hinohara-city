"use client";

import Link from "next/link";
import { useEffect, useRef, type ReactNode } from "react";
import { CharacterAnim, CharacterIcon } from "@/components/hinopon/Character";
import { DISTRICTS, PIECE_NAME, pieceOf, type MachiGift } from "@/lib/manabi/machi";
import { markDone, setLast, useProgress, useShowAll } from "@/lib/manabi/progress";
import Burst from "./Burst";
import { MachiPiece } from "./Machi";
import { bun } from "./bun";

/*
 * 単元の おしまい。子どもの 道は ここで おわる(大人向けの 説明は この 下)。
 * - れんしゅうが ぜんぶ できて いたら、ひのぽんが 大きく よろこぶ(ごほうびの 山は ここに 1つ)
 * - まだなら、せめずに「つづきは また こんどでも いいよ」と 言い、れんしゅうへ もどれる
 * - 大きな「つぎの たんげんへ」。まえ・もくじは 小さく
 * - できたら、学年の まちに ふえた もの(gift)を 見せて、まちへ さそう(Machi.tsx)
 * ひらいた 単元は「つづきから」の ために 端末に おぼえて おく。
 * れんしゅうの ない 単元・ばめんは、おしまいまで 来たら「できた」に する。
 */
type To = { href: string; title: ReactNode };

export default function UnitEnd({ word = "たんげん", tocLabel = "もくじ", id, path, label, hasPractice, toc, prev, next, up, drill, map, gift }: { /** 「つぎの ○○へ」の ことば(ばめんでは「ばめん」) */ word?: string; tocLabel?: string; id: string; path: string; label: string; hasPractice: boolean; toc: string; prev?: To; next?: To; /** さいごの 単元の つぎ(学年の ページなど) */ up?: To; /** ドリルが ある 教科 */ drill?: string; /** 学年の ちず */ map?: string; /** まちに ふえる もの */ gift?: MachiGift }) {
  const done = !!useProgress().units[id]?.done;
  const all = useShowAll();
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    setLast(path, label);
  }, [path, label]);
  // れんしゅうの ない ものは、おしまいが 見えたら できた(1本道では 前の ばめんの あいだ hidden なので 見えない)
  useEffect(() => {
    const el = ref.current;
    if (hasPractice || all || !el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) {
        markDone(id);
        io.disconnect();
      }
    });
    io.observe(el);
    return () => io.disconnect();
  }, [hasPractice, all, id]);
  const cheer = done || !hasPractice;
  const d = gift && DISTRICTS[gift.key];
  const showGift = !!(gift && d && done && map);
  return (
    <section ref={ref} className={`mn-end ${cheer ? "done" : ""}`} aria-label={`この ${word}の おしまい`}>
      <div className="mn-end-top">
        {done ? (
          <span className="mn-end-who"><Burst /><CharacterAnim id="hinopon" anim="joy" size={96} label="" /></span>
        ) : (
          <span className="mn-end-who"><CharacterIcon id="hinopon" face="happy" size={72} label="" /></span>
        )}
        <div>
          <h2>{cheer ? "おしまい!" : "ここまで よんだね"}</h2>
          {done ? (
            <p>よく がんばったね。</p>
          ) : hasPractice ? (
            <p>
              <a href="#practice">れんしゅう</a>が のこって いるよ。つづきは また こんどでも いいよ。
            </p>
          ) : (
            <p>さいごまで よく がんばったね。</p>
          )}
        </div>
      </div>
      {showGift && gift && d && (
        <Link className="mn-end-gift" href={`${map}#machi`}>
          <MachiPiece k={gift.key} i={gift.i} />
          <span>
            <small>{d.place}に</small>
            <b>{bun(`${PIECE_NAME[pieceOf(gift.key, gift.i)]}が ふえたよ`)}</b>
          </span>
        </Link>
      )}
      {next ? (
        <Link className="mx-btn mn-end-next" href={next.href}>
          <small>つぎの {word}へ</small>
          <span className="t">{next.title}</span>
        </Link>
      ) : (
        <Link className="mx-btn mn-end-next" href={up?.href ?? toc}>
          <small>さいごの {word}まで きたよ</small>
          <span className="t">{up?.title ?? "もくじへ もどる"}</span>
        </Link>
      )}
      <nav className="mn-end-sub" aria-label={`${word}の いどう`}>
        {prev && (
          <Link className="mx-btn ghost sm" href={prev.href}>
            ← まえの {word}
          </Link>
        )}
        {/* さいごの 単元で 大きな ボタンが もくじに もどる ときは、同じ リンクを 2回 出さない */}
        {(next || up) && (
          <Link className="mx-btn ghost sm" href={toc}>
            {tocLabel}
          </Link>
        )}
        {map && !showGift && (
          <Link className="mx-btn ghost sm" href={map}>
            ちずを みる
          </Link>
        )}
        {drill && (
          <Link className="mx-btn ghost sm" href={drill}>
            ドリルで れんしゅう
          </Link>
        )}
      </nav>
    </section>
  );
}
