"use client";

import { useEffect } from "react";
import { useProgress } from "@/lib/manabi/progress";
import { setCardSeen } from "@/lib/manabi/card-seen";
import { cardsOf } from "@/lib/manabi/nakama-card";
import type { MachiArea } from "./Machi";
import NakamaCard from "./NakamaCard";

/** 学年の なかまカード ぜんぶ。もらった ものは 絵と ひとこと、まだの ものは かげと 目あて */
export default function CardBook({ grade, areas }: { grade: number; areas: MachiArea[] }) {
  const { units } = useProgress();
  const all = areas.flatMap((a) => {
    const k = a.ids.filter((id) => units[id]?.done).length;
    return cardsOf(grade, a.key, a.total).map((c) => ({ c, got: k >= c.need }));
  });
  const got = all.filter((x) => x.got).length;
  // ここで 見たので、メニューの「あたらしい カード」の しるしを けす
  useEffect(() => {
    setCardSeen(grade, got);
  }, [grade, got]);
  return (
    <>
      <p className="nk-sum" aria-live="polite">
        <b>{all.length}</b>まい ちゅう <b>{got}</b>まい もらったよ
      </p>
      <div className="nk-grid">
        {all.map(({ c, got }) => (
          <NakamaCard key={c.id} card={c} got={got} />
        ))}
      </div>
    </>
  );
}
