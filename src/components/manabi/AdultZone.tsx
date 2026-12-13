import type { ReactNode } from "react";
import { Illust } from "./Illust";

/*
 * おうちのかた・先生へ(大人向け)の くぎり。子ども向けの ところと 見た目で はっきり わける(2026-12 たか)。
 * - 上に「ここからは おうちのかた・先生へ」の 帯
 * - 色は 子ども向けの あたたかい 色と ちがう、しずかな 青灰色。文字は ふつうの ゴシック・ふつうの 太さ
 * 1ページに 1つだけ、ページの いちばん 下に おく。中は 見出し(h2)ごとに ブロックを ならべる。
 */
export function AdultZone({ children, id = "adult" }: { children: ReactNode; id?: string }) {
  return (
    <section className="mx-adult-zone" id={id} aria-labelledby={`${id}-tag`}>
      <div className="mx-adult-tag" id={`${id}-tag`}>
        <span className="ic">
          <Illust name="parent" size={28} />
        </span>
        <span>
          <b>おうちのかた・先生へ</b>
          <small>ここから下は、大人の方に向けた説明です。</small>
        </span>
      </div>
      {children}
    </section>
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
