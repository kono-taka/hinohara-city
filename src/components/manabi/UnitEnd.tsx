"use client";

import { MICHI_NAME } from "@/lib/manabi/koma";
import Link from "next/link";
import useRoadToc from "./useRoadToc";
import { useEffect, useRef, type ReactNode } from "react";
import { CharacterIcon } from "@/components/hinopon/Character";
import type { CharacterId } from "@/lib/hinopon/art";
import type { UnitCardData } from "@/lib/manabi/unit-card";
import { markDone, setLast, useProgress, useShowAll } from "@/lib/manabi/progress";
import { useKiroku } from "@/lib/manabi/kiroku";
import Burst from "./Burst";
import { CheerAnim } from "./Cheer";
import UnitCard from "./UnitCard";
import { bun } from "./bun";

/*
 * 単元の おしまい。子どもの 道は ここで おわる(大人向けの 説明は この 下)。
 * - れんしゅうが ぜんぶ できて いたら、なかま(ランダム)が 大きく よろこぶ(ごほうびの 山は ここに 1つ)
 * - まだなら、せめずに「つづきは また こんどでも いいよ」と 言い、れんしゅうへ もどれる
 * - 大きな「つぎの たんげんへ」。まえ・もくじは 小さく
 * - できたら、その 単元の カード(写真と なかまの ひとこと、UnitCard)を 1まい わたす
 * ひらいた 単元は「つづきから」の ために 端末に おぼえて おく。
 * れんしゅうの ない 単元・ばめんは、おしまいまで 来たら「できた」に する。
 */
type To = { href: string; title: ReactNode };

export default function UnitEnd({ word = "たんげん", tocLabel = "もくじ", id, path, label, hasPractice, toc: tocIn, prev, next, up, drill, zukan, card, cards, michi = false, trouble }: { /** 「つぎの ○○へ」の ことば(ばめんでは「ばめん」) */ word?: string; tocLabel?: string; id: string; path: string; label: string; hasPractice: boolean; toc: string; prev?: To; next?: To; /** さいごの 単元の つぎ(学年の ページなど) */ up?: To; /** ドリルが ある 教科 */ drill?: string; /** みぢかな 草花・虫の ずかん(ZUKAN_UNITS) */ zukan?: { href: string; label: ReactNode }; /** ゴールで もらう 単元カード */ card?: UnitCardData; /** もくじが みち(UnitPath)の 教科。ゴールの あとは みちに もどって つぎを えらぶ */ michi?: boolean; /** カードを ぜんぶ 見る ページ */ cards?: string; /** はじめに なかまが こまって いた こと(おしまいで「かいけつ」に する) */ trouble?: { who: CharacterId; text: string } }) {
  // みちから 来た ときは「みちに もどる」を 学年の ない みちへ(michi-road.ts)
  const toc = useRoadToc(tocIn);
  const units = useProgress().units;
  const done = !!units[id]?.done;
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
  // はじめの 2つの ゴールで 1回だけ「おうちの 人に かぎを 見せよう」(きろくを なくさない ように。2026-12-17 たか)
  const kr = useKiroku();
  const goals = Object.values(units).filter((u) => u.done).length;
  const kagiTip = done && !all && !!kr.k && !kr.kireta && goals <= 2;
  const showCard = !!(card && done);
  return (
    <section ref={ref} className={`mn-end ${cheer ? "done" : ""}`} aria-label={`この ${word}の ゴール`}>
      <div className="mn-end-top">
        {done ? (
          <span className="mn-end-who"><Burst /><CheerAnim size={96} /></span>
        ) : (
          <span className="mn-end-who"><CharacterIcon id="hinopon" face="happy" size={72} label="" /></span>
        )}
        <div>
          <h2>{cheer ? "ゴール!" : "ここまで よんだね"}</h2>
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
      {trouble && done && (
        <div className="mn-end-kaiketsu">
          <span className="ic">
            <CharacterIcon id={trouble.who} face="laugh" size={56} label="" />
            <span className="stamp">かいけつ</span>
          </span>
          <p>
            <small>はじめの こまりごと</small>
            {bun(trouble.text)}
          </p>
        </div>
      )}
      {showCard && card && (
        // ごほうびは 見せる だけ(押せる ように 見えない ものは 押せなく する)。行き先は 下の ボタンで はっきり 出す
        <div className="mn-end-card">
          <small>カードを もらったよ</small>
          <UnitCard card={card} got isNew />
        </div>
      )}
      {showCard && card?.line && (
        <div className="mn-end-say">
          <CharacterIcon id={card.who} face="happy" size={48} label="" />
          <p>{bun(card.line)}</p>
        </div>
      )}
      {kagiTip && (
        <p className="mn-end-kagi">
          {bun("きろくを なくさない ように、おうちの 人に「きろくの かぎ」を 見せてね。")}
          <Link href="/manabi/kiroku">きろくの かぎ</Link>
        </p>
      )}
      {michi ? (
        // 2026-12-16 たか「1単元 おわったら 1回 みちに もどって つぎを えらばせる方が 迷わない。いま どこに いるか わかる」
        // みちでは、いま おえた 丸が はねて、つぎの 丸まで すすんで 見える(UnitPath)
        <Link className="mx-btn mn-end-next" href={toc}>
          {/* 小さな 文字は 出さない(12/17 たか「ながい。こみちに もどる だけで いい」) */}
          <span className="t">{MICHI_NAME}に もどる</span>
        </Link>
      ) : next ? (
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
        {!michi && prev && (
          <Link className="mx-btn ghost sm" href={prev.href}>
            ← まえの {word}
          </Link>
        )}
        {/* さいごの 単元で 大きな ボタンが もくじに もどる ときは、同じ リンクを 2回 出さない */}
        {!michi && (next || up) && (
          <Link className="mx-btn ghost sm" href={toc}>
            {tocLabel}
          </Link>
        )}
        {showCard && cards && (
          <Link className="mx-btn ghost sm" href={cards}>
            カードを ぜんぶ みる
          </Link>
        )}
        {drill && (
          <Link className="mx-btn ghost sm" href={drill}>
            ドリルで れんしゅう
          </Link>
        )}
        {zukan && (
          <Link className="mx-btn ghost sm" href={zukan.href}>
            {zukan.label}
          </Link>
        )}
      </nav>
    </section>
  );
}
