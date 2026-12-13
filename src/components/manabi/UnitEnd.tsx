"use client";

import Link from "next/link";
import { useEffect, type ReactNode } from "react";
import { CharacterAnim, CharacterIcon } from "@/components/hinopon/Character";
import { setLast, useProgress } from "@/lib/manabi/progress";
import Burst from "./Burst";

/*
 * 単元の おしまい。子どもの 道は ここで おわる(大人向けの 説明は この 下)。
 * - れんしゅうが ぜんぶ できて いたら、ひのぽんが 大きく よろこぶ(ごほうびの 山は ここに 1つ)
 * - まだなら、せめずに「つづきは また こんどでも いいよ」と 言い、れんしゅうへ もどれる
 * - 大きな「つぎの たんげんへ」。まえ・もくじは 小さく
 * ひらいた 単元は「つづきから」の ために 端末に おぼえて おく。
 */
type To = { href: string; title: ReactNode };

export default function UnitEnd({ word = "たんげん", tocLabel = "もくじ", id, path, label, hasPractice, toc, prev, next, up, drill, map }: { /** 「つぎの ○○へ」の ことば(ばめんでは「ばめん」) */ word?: string; tocLabel?: string; id: string; path: string; label: string; hasPractice: boolean; toc: string; prev?: To; next?: To; /** さいごの 単元の つぎ(学年の ページなど) */ up?: To; /** ドリルが ある 教科 */ drill?: string; /** 学年の ちず */ map?: string }) {
  const done = !!useProgress().units[id]?.done;
  useEffect(() => {
    setLast(path, label);
  }, [path, label]);
  const cheer = done || !hasPractice;
  return (
    <section className={`mn-end ${cheer ? "done" : ""}`} aria-label={`この ${word}の おしまい`}>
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
        {map && (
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
