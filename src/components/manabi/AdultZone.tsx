import type { ReactNode } from "react";
import { Illust } from "./Illust";

/*
 * おうちのかた・先生へ(大人向け)の くぎり。子ども向けの ところと 見た目で はっきり わける(2026-12 たか)。
 * - 上に「ここからは おうちのかた・先生へ」の 帯
 * - 色は 子ども向けの あたたかい 色と ちがう、しずかな 青灰色。文字は ふつうの ゴシック・ふつうの 太さ
 * 1ページに 1つだけ、ページの いちばん 下(子どもの「つぎへ・もくじ」より 後ろ)に おく。
 * はじめは たたんで おき、大人が ひらいて 読む(学習者に 毎回 スクロールさせない。12/13 たか)。
 * 中身は 要点だけ: 「この単元のポイント」(2〜3文)と「教え方」の流れ。つまずき・指導要領・出典は AdultMore で さらに たたむ(12/13 たか「こんなに出さなくてよくない?」)。
 * 中は 見出し(h2)ごとに ブロックを ならべる。#teach などの リンクで 来たときは 自動で ひらく(RubyTap)。
 */
export function AdultZone({ children, id = "adult" }: { children: ReactNode; id?: string }) {
  return (
    <details className="mx-adult-zone" id={id}>
      <summary className="mx-adult-tag" id={`${id}-tag`}>
        <span className="ic">
          <Illust name="parent" size={28} />
        </span>
        <span>
          <b>おうちのかた・先生へ</b>
          <small>教え方・ねらいなど(大人の方向け)</small>
        </span>
        <span className="mx-adult-open" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </span>
      </summary>
      <div className="mx-adult-body">{children}</div>
    </details>
  );
}

/** AdultZone の 中の 1かたまり。title は 大人向けの 見出し */
export function AdultBlock({ title, id, className = "", children }: { title?: ReactNode; id?: string; className?: string; children: ReactNode }) {
  return (
    <div className={`mx-adult ${className}`} id={id}>
      {title && <h2 className="mx-adult-h">{title}</h2>}
      {children}
    </div>
  );
}

/** 大人向けの 欄の 中で、さらに たたんで おく くわしい 説明(指導要領・出典・つまずき など) */
export function AdultMore({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <details className="mx-adult mx-adult-more">
      <summary>{title}</summary>
      <div>{children}</div>
    </details>
  );
}
