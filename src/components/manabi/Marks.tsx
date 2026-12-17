"use client";

import Link from "next/link";
import { useProgress } from "@/lib/manabi/progress";
import { bun } from "./bun";
import { gk } from "@/lib/manabi/gakunen-ji";

/*
 * もくじ・トップに 出す、すすみぐあいの しるし(端末の 中の きろくから)。
 * きろくが ない ときは なにも 出さない(はじめての 子には いままでどおりに 見える)。
 */

/** トップ・学年ページの「つづきから」(教科の もくじでは みちの カードが かわりに なる) */
export function Resume({ under }: { under?: string | string[] }) {
  const { last } = useProgress();
  if (!last || (under && ![under].flat().some((u) => last.path.startsWith(u + "/")))) return null;
  return (
    <Link href={last.path} className="mx-card mn-resume">
      <small>つづきから</small>
      <span className="t">{last.label}</span>
    </Link>
  );
}

/**
 * 学年の ページの「きょうの 1つ」。つづきが ない ときに、まだ できて いない たんげんを 1つ すすめる
 * (12/16 子ども役レビュー「きょう なにを やるの?」)。さんすう・こくごを かわりばんこに ならべた 中から えらぶ。
 */
export function Kyou({ items, under }: { items: { id: string; href: string; label: string; subj: string }[]; under: string[] }) {
  const { last, lastDone, units } = useProgress();
  if (last && under.some((u) => last.path.startsWith(u + "/"))) return null;
  // さっき おえた 単元が あれば、同じ 教科の つぎを すすめる(こくごと さんすうを かわりばんこに する のは はじめての とき)
  const same = lastDone && lastDone.path.split("/")[2];
  const it = (same && items.find((x) => !units[x.id]?.done && x.id.startsWith(same + "/"))) || items.find((x) => !units[x.id]?.done);
  if (!it) return null;
  return (
    <Link href={it.href} className="mx-card mn-resume mn-kyou">
      <small>{bun(`きょうの 1つ(${it.subj})`)}</small>
      <span className="t">{bun(it.label)}</span>
    </Link>
  );
}

/**
 * 「どれだけ できたか」の 言い方。習った ことは UI でも つかう(2026-12-17 たか「分数を習ってからは 3分の1 のように。大きくなった感」)。
 * 1・2年(と 学年で 分けない 教科)は「2こ できた(ぜんぶで 20こ)」、分数を 習う 3年から は 分数で「2/20 できた」。
 */
export function Dekita({ got, all, grade = 0, word = "できた", unit = "こ" }: { got: number; all: number; grade?: number; /** 分数の あとの ことば(なしは "") */ word?: string; /** 1・2年の かずの 単位 */ unit?: string }) {
  if (grade < 3) return <>{got}{unit}{word ? ` ${word}` : ""}(ぜんぶで {all}{unit})</>;
  return (
    <span className="mx-dekita" aria-label={`${all}ぶんの ${got} ${word}`}>
      <span className="mx-frac" aria-hidden="true"><span className="ue">{got}</span><span className="sita">{all}</span></span>
      {word && <span aria-hidden="true"> {bun(gk(word, grade))}</span>}
    </span>
  );
}

/**
 * 学年ページの 教科カードに つける、どこまで できたかの 棒(Speak の コースの カードを 参考に)。
 * きろくが ない 教科は 棒を 出さない(はじめての 子には いままでどおり)。
 */
export function SubjBar({ ids, grade }: { ids: string[]; grade?: number }) {
  const { units } = useProgress();
  if (!ids.some((id) => units[id])) return null;
  const got = ids.filter((id) => units[id]?.done).length;
  return (
    <span className="mn-subj-bar">
      <span className="bar" aria-hidden="true"><i style={{ width: `${(got / ids.length) * 100}%` }} /></span>
      <span className="n"><Dekita got={got} all={ids.length} grade={grade} /></span>
    </span>
  );
}

/** ものがたりの ばめんカードの「できた」しるし */
export function DoneMark({ id }: { id: string }) {
  const { units } = useProgress();
  if (!units[id]?.done) return null;
  return <span className="mn-done-mark">できた</span>;
}
