"use client";

import Link from "next/link";
import { useProgress } from "@/lib/manabi/progress";
import { useCardSeen } from "@/lib/manabi/card-seen";
import { bun } from "./bun";
import { gkPage } from "@/lib/manabi/gakunen-ji";

/*
 * 学年ページの「カード」の 入口。まだ 見て いない カードが あれば ここに 数を 出す。
 * 12/17 たか「学年ごとの お知らせが ハンバーガーに 出るのは 画面の 上下の 概念が ずれて いる」
 * → 学年の お知らせは その 学年の ページの 中に。メニューの ボタンには 出さない。
 */
function useCards(grade: number, ids: string[]) {
  const { units } = useProgress();
  const seen = useCardSeen(grade);
  const got = ids.filter((id) => units[id]?.done).length;
  return { got, fresh: seen !== null && got > seen ? got - seen : 0 };
}

/** 学年ページの 上: あたらしい カードが ある ときだけ 出る お知らせ */
export function CardNews({ grade, ids }: { grade: number; ids: string[] }) {
  const { fresh } = useCards(grade, ids);
  if (!fresh) return null;
  return (
    <Link href={`/manabi/card/${grade}`} className="gr-news mx-in">
      <i className="gr-new">あたらしい</i>
      <span>{`カードが ${fresh}まい ふえたよ`}</span>
      <svg viewBox="0 0 24 24" width={18} height={18} aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" /></svg>
    </Link>
  );
}

export default function CardEntry({ grade, ids }: { grade: number; ids: string[] }) {
  const { got, fresh } = useCards(grade, ids);
  const sub =
    got === 0 ? "たんげんを 1つ ゴールすると 1まい もらえるよ。" : got === ids.length ? "カードを ぜんぶ もらったよ!" : `カードを ${got}まい もらったよ。`;
  return (
    <Link href={`/manabi/card/${grade}`} className="mx-card gr-word gr-cardentry mx-reveal">
      <span className="big" aria-hidden="true">
        <svg viewBox="0 0 24 24" width={30} height={30}><rect x="5" y="3" width="14" height="18" rx="2.5" fill="none" stroke="currentColor" strokeWidth={2.2} /><circle cx="12" cy="10" r="3" fill="currentColor" /><path d="M8.5 16h7" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" /></svg>
      </span>
      <span>
        <h3>
          カード
          {fresh > 0 && <i className="gr-new">{`あたらしい カード ${fresh}まい`}</i>}
        </h3>
        <p>{bun(gkPage(sub, grade))}</p>
      </span>
    </Link>
  );
}
