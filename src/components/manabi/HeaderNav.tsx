"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useProgress } from "@/lib/manabi/progress";
import { gk, gkPlain } from "@/lib/manabi/gakunen-ji";
import { bun } from "./bun";

/*
 * ヘッダーの「ひとつ 上へ もどる」。どの ページでも、同じ 場所から 1つ 上の ページへ もどれる。
 *   単元 → もくじ、ばめん → その 学年、もくじ → その 学年、漢字・50音・ドリル → その 学年、学年 → ホーム
 * ホームへは 左の ロゴ。
 * その となりの「ちず」は、どの ページからも 同じ 場所で ひらける 全体の 地図(いま いる 学年の ちず)。
 */
export type CourseInfo = Record<string, { grade: number; extra: boolean }>;

function up(path: string, courses: CourseInfo, bamen: Record<string, number>): { href: string; label: string } | null {
  const seg = path.replace(/\/+$/, "").split("/").slice(2); // ["sansu1", "kazu-10"]
  if (seg.length === 0) return null;
  const home = { href: "/manabi", label: "ホーム" };
  const nen = (g: number | string) => ({ href: `/manabi/nen/${g}`, label: gk(`${g}ねんせい`, Number(g)) });
  const [a, b] = seg;
  if (a === "nen") return home;
  if (a === "chizu") return nen(b && /^[1-6]$/.test(b) ? b : 1);
  if (a === "kanji" || a === "drill") return nen(b && /^[1-6]$/.test(b) ? b : 1);
  if (a === "kotoba") return nen(1);
  if (a === "bamen") return nen(b ? bamen[b] ?? 1 : 1);
  const c = courses[a];
  if (!c) return home;
  if (b) return { href: `/manabi/${a}`, label: "もくじ" };
  return c.extra ? home : nen(c.grade);
}

/** その ページの 学年(わからない ページは undefined) */
function gradeOf(path: string, courses: CourseInfo, bamen: Record<string, number>): number | undefined {
  const [a, b] = path.replace(/\/+$/, "").split("/").slice(2);
  if (!a) return undefined;
  if (a === "nen" || a === "kanji" || a === "drill" || a === "chizu") return b && /^[1-6]$/.test(b) ? Number(b) : a === "kanji" ? 1 : undefined;
  if (a === "kotoba") return 1;
  if (a === "bamen") return b ? bamen[b] : undefined;
  const c = courses[a];
  return c && !c.extra ? c.grade : undefined;
}

export default function HeaderNav({ courses, bamen = {} }: { courses: CourseInfo; /** ばめんの slug → 学年 */ bamen?: Record<string, number> }) {
  const path = usePathname() ?? "/manabi";
  const to = up(path, courses, bamen);
  const { last } = useProgress();
  // 学年が わからない ページ(ホームなど)では、さいごに ひらいた 単元の 学年。それも なければ 1ねん
  const g = gradeOf(path, courses, bamen) ?? (last ? gradeOf(last.path, courses, bamen) : undefined) ?? 1;
  // 見出しの 漢字は、いま 見て いる ページの 学年で きめる(学年が ない ページは かなのまま)
  const pg = gradeOf(path, courses, bamen) ?? 0;
  const onMap = path.startsWith("/manabi/chizu");
  return (
    <nav aria-label="まなびのメニュー">
      {to && (
        <Link href={to.href} className="mx-up">
          <svg viewBox="0 0 24 24" width={18} height={18} aria-hidden="true"><path d="M19 12H6M11 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" /></svg>
          {bun(to.label)}
        </Link>
      )}
      {!onMap && (
        <Link href={`/manabi/chizu/${g}`} className="mx-up mx-map" aria-label={gkPlain(`${g}ねんせいの ちず`, g)}>
          <svg viewBox="0 0 24 24" width={18} height={18} aria-hidden="true"><path d="M9 4 3 6.5v13L9 17l6 2.5 6-2.5v-13L15 6.5 9 4Zm0 0v13m6-10.5v13" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" /></svg>
          {bun(gk("ちず", pg))}
        </Link>
      )}
      <Link href="/manabi/about" className="hide-sm">おうちのかた・先生へ</Link>
    </nav>
  );
}
