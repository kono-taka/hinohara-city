"use client";

import { createContext, useContext, useEffect, useRef } from "react";

/*
 * かずで あそぼう(1年さんすうの ミニゲーム)の 共通の 部品。
 * ゴールが 見える こと(たか 12/19「終わりが わからない」)。
 * 回数の しかくに「あと Nかい」を そえ、そろったら ゴール。ゴールの あとも あそべるが、すすむのは 道の「つぎへ」。
 */

/** まとめ(Mix)の 中では、1かい できたら 知らせて、つぎの ゲームへ */
export const MixCtx = createContext<null | (() => void)>(null);

export function Score({ n, of = 5, label = "できた" }: { n: number; of?: number; label?: string }) {
  const onWin = useContext(MixCtx);
  const last = useRef(n);
  useEffect(() => {
    if (onWin && n > last.current) onWin();
    last.current = n;
  }, [n, onWin]);
  if (onWin) return null;
  const left = of - n;
  return (
    <div className="kz-score-box">
      <p className="kz-score" aria-label={`${label} ${n}かい`}>
        {Array.from({ length: Math.max(of, n) }, (_, i) => <i key={i} className={i < n ? "on" : ""} />)}
      </p>
      <p className="kz-left" aria-hidden="true">{left > 0 ? `あと ${left}かいで ゴール` : ""}</p>
    </div>
  );
}

export function Goal({ onMore }: { onMore: () => void }) {
  return (
    <div className="kz-goal-box" role="status">
      <p className="kz-goal-big">ゴール!</p>
      <p className="kz-say">あおい「つぎへ」で すすもう</p>
      <p className="kz-down" aria-hidden="true">↓</p>
      <button type="button" className="kz-more" onClick={onMore}>もっと あそぶ</button>
    </div>
  );
}

/** 人数の 言いかた(1にん・2にん でなく ひとり・ふたり。たか 12/19) */
export const nin = (n: number) => (n === 1 ? "ひとり" : n === 2 ? "ふたり" : `${n}にん`);
