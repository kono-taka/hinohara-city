"use client";

import Link from "next/link";
import { useProgress } from "@/lib/manabi/progress";
import { bun } from "./bun";

/*
 * もくじ・トップに 出す、すすみぐあいの しるし(端末の 中の きろくから)。
 * きろくが ない ときは なにも 出さない(はじめての 子には いままでどおりに 見える)。
 */

/**
 * もくじの 1たんげんの ばんごう。すすみぐあいは ばんごうの 丸で 見せる(ちずの 丸と 同じ しるし)。
 * できた = みどりの 丸に チェック / いま = きいろ(とちゅうの 単元) / つぎ = 教科の 色の ふち。
 * 中みの ラベル(れんしゅう・ゲーム)と まざらないように、しるしは ラベルの 列に 出さない。
 */
export function UnitNo({ course, slug, no, order }: { course: string; slug: string; no: number | string; order: string[] }) {
  const { units, last } = useProgress();
  const done = (s: string) => !!units[`${course}/${s}`]?.done;
  const started = order.some((s) => units[`${course}/${s}`]);
  const now = !done(slug) && !!units[`${course}/${slug}`] && last?.path === `/manabi/${course}/${slug}`;
  const st = done(slug) ? "done" : now ? "now" : started && order.find((s) => !done(s)) === slug ? "next" : "";
  const word = st === "done" ? "できた" : st === "now" ? "いま" : st === "next" ? "つぎ" : "";
  return (
    <span className={`mx-unit-no${st ? ` st-${st}` : ""}`}>
      {st === "done" ? (
        <svg viewBox="0 0 24 24" width={26} height={26} aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" /></svg>
      ) : (
        no
      )}
      {st === "done" && <span className="mx-sr">{no}</span>}
      {word && <em>{word}</em>}
    </span>
  );
}

/** トップ・もくじの「つづきから」 */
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

/** もくじの 上の「しるしの 見かた」。きろくが ある ときだけ 出す(はじめての 子には 出さない) */
export function UnitKey({ course, order }: { course: string; order: string[] }) {
  const { units } = useProgress();
  if (!order.some((s) => units[`${course}/${s}`])) return null;
  return (
    <ul className="mn-unit-key" aria-label="しるしの 見かた">
      <li><i className="st-done" aria-hidden="true"><svg viewBox="0 0 24 24" width={14} height={14}><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" /></svg></i>さいごまで できた</li>
      <li><i className="st-now" aria-hidden="true" />いま やって いる</li>
      <li><i className="st-next" aria-hidden="true" />つぎに やる</li>
    </ul>
  );
}

/**
 * 学年の ページの「きょうの 1つ」。つづきが ない ときに、まだ できて いない たんげんを 1つ すすめる
 * (12/16 子ども役レビュー「きょう なにを やるの?」)。さんすう・こくごを かわりばんこに ならべた 中から えらぶ。
 */
export function Kyou({ items, under }: { items: { id: string; href: string; label: string; subj: string }[]; under: string[] }) {
  const { last, units } = useProgress();
  if (last && under.some((u) => last.path.startsWith(u + "/"))) return null;
  const it = items.find((x) => !units[x.id]?.done);
  if (!it) return null;
  return (
    <Link href={it.href} className="mx-card mn-resume mn-kyou">
      <small>{bun(`きょうの 1つ(${it.subj})`)}</small>
      <span className="t">{bun(it.label)}</span>
    </Link>
  );
}
