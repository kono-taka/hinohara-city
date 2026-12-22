"use client";

import { useProgress } from "@/lib/manabi/progress";

/*
 * みちカードの 進みぐあい(12/20 たか「進捗は 進捗で べつの インジケータを つけて」)。
 * 学年の 札とは 形を 分けて、細い バー+「とけた 数 / ぜんぶ」。1つも といて いない みちには 出さない(はじめての 子に 0 を 見せない)。
 * 数え方は トップの「つぎ」の カード(NextNazo)と 同じ: きろくに done が ある 単元(とびこえた も ふくむ)
 */
export default function MichiProg({ ids }: { ids: string[] }) {
  const store = useProgress();
  if (!ids.length) return null;
  const n = ids.filter((id) => store.units[id]?.done).length;
  if (!n) return null;
  return (
    <span className="ob-prog" role="img" aria-label={`${ids.length}この うち ${n}こ できた`}>
      <span className="bar" aria-hidden="true">
        <i style={{ width: `${Math.max(4, Math.round((n / ids.length) * 100))}%` }} />
      </span>
      <span aria-hidden="true">
        {n}/{ids.length}
      </span>
    </span>
  );
}
