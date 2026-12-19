"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Bus, Juu, Patto } from "./KazuGames2";
import { Nagasa, Tokei } from "./KazuGames3";
import { Mizu, Narabu, Narande } from "./KazuGames4";
import { Goal, MixCtx, Score } from "./KazuParts";

/*
 * 1ねんの まとめ: いままでの ゲームを 1かいずつ まぜて あそぶ。
 * まぜて 練習すると あとまで のこる(Rohrer ら、まぜた 練習 と 同じ 型の 続け 練習)。1かい できたら つぎの ゲームへ。
 */
const LIST = [
  { title: "ぱっと カード", el: <Patto max={100} /> },
  { title: "10 そろえ", el: <Juu /> },
  { title: "のっぴー バス", el: <Bus mode="mix" /> },
  { title: "ながさ くらべ", el: <Nagasa /> },
  { title: "ならぶ ともだち", el: <Narabu /> },
  { title: "とけい あわせ", el: <Tokei minutes /> },
  { title: "みず くらべ", el: <Mizu /> },
  { title: "ならんで なんにん", el: <Narande /> },
];

export function KazuMix() {
  const [i, setI] = useState(0);
  const [won, setWon] = useState(0);
  const [round, setRound] = useState(0);
  const [clear, setClear] = useState(false);
  const t = useRef<number | null>(null);
  useEffect(() => () => { if (t.current) clearTimeout(t.current); }, []);
  const end = won >= LIST.length && round === 0 && !clear;
  const onWin = useCallback(() => {
    setWon((w) => w + 1);
    // できた! を 見せてから「○つめ クリア! つぎは ○○」、それから つぎの ゲーム
    t.current = window.setTimeout(() => {
      setClear(true);
      t.current = window.setTimeout(() => { setClear(false); setI((x) => x + 1); }, 1800);
    }, 900);
  }, []);
  const g = LIST[i % LIST.length];
  return (
    <div className="kz-mix">
      {end ? (
        <div className="mn-game"><Goal onMore={() => setRound(1)} /></div>
      ) : clear ? (
        <div className="mn-game kz-mix-clear" role="status">
          <p className="kz-goal-big">{(i % LIST.length) + 1}つめ クリア!</p>
          {won < LIST.length && <p className="kz-say">つぎは {LIST[(i + 1) % LIST.length].title}</p>}
        </div>
      ) : (
        <>
          <p className="kz-mix-h">{(i % LIST.length) + 1}つめ {g.title}</p>
          <MixCtx.Provider value={onWin}>
            <div key={i}>{g.el}</div>
          </MixCtx.Provider>
        </>
      )}
      <Score n={Math.min(won, LIST.length)} of={LIST.length} />
    </div>
  );
}
