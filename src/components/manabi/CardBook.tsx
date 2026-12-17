"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useProgress } from "@/lib/manabi/progress";
import { setCardSeen } from "@/lib/manabi/card-seen";
import type { CardShelf } from "@/lib/manabi/unit-card";
import UnitCard from "./UnitCard";
import { bun } from "./bun";
import { Dekita } from "./Marks";

/** 学年の 単元カード ぜんぶ(教科ごと)。もらった ものは 写真と ひとこと、まだの ものは ぼかした 写真 */
export default function CardBook({ grade, shelves }: { grade: number; shelves: CardShelf[] }) {
  const { units } = useProgress();
  const all = shelves.flatMap((s) => s.cards);
  const got = all.filter((c) => units[c.id]?.done).length;
  // ここで 見たので、メニューの「あたらしい カード」の しるしを けす
  useEffect(() => {
    setCardSeen(grade, got);
  }, [grade, got]);
  return (
    <>
      <p className="uc-sum" aria-live="polite">
        {/* 3年から 分数(習った ことは UI にも。たか 12/17「6年生ならひらがなじゃない方が」) */}
        {grade >= 3 ? <Dekita got={got} all={all.length} grade={grade} word="もらった" /> : <><b>{got}</b>まい もらったよ(ぜんぶで {all.length}まい)</>}
      </p>
      {shelves.map((s) => {
        const n = s.cards.filter((c) => units[c.id]?.done).length;
        return (
          <section key={s.key} className="uc-shelf">
            <h2>{bun(s.name)}<small><Dekita got={n} all={s.cards.length} grade={grade} word="" unit="まい" /></small></h2>
            <div className="uc-grid">
              {s.cards.map((c) => {
                const ok = !!units[c.id]?.done;
                return (
                  <Link key={c.id} href={c.href} aria-label={`${c.no}. ${c.title.replace(/\{[^}]*\}/g, "")}${ok ? "(もらった)" : "(まだ)"}`}>
                    <UnitCard card={c} got={ok} subjName={s.name} />
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })}
    </>
  );
}
