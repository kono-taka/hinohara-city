"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/*
 * ヘッダーの「ひとつ 上へ もどる」。どの ページでも、同じ 場所から 1つ 上の ページへ もどれる。
 *   単元 → もくじ、ばめん → その 学年、もくじ → その 学年、漢字・50音・ドリル → その 学年、学年 → ホーム
 * ホームへは 左の ロゴ。
 */
export type CourseInfo = Record<string, { grade: number; extra: boolean }>;

function up(path: string, courses: CourseInfo, bamen: Record<string, number>): { href: string; label: string } | null {
  const seg = path.replace(/\/+$/, "").split("/").slice(2); // ["sansu1", "kazu-10"]
  if (seg.length === 0) return null;
  const home = { href: "/manabi", label: "ホーム" };
  const nen = (g: number | string) => ({ href: `/manabi/nen/${g}`, label: `${g}ねんせい` });
  const [a, b] = seg;
  if (a === "nen") return home;
  if (a === "kanji" || a === "drill") return nen(b && /^[1-6]$/.test(b) ? b : 1);
  if (a === "kotoba") return nen(1);
  if (a === "bamen") return nen(b ? bamen[b] ?? 1 : 1);
  const c = courses[a];
  if (!c) return home;
  if (b) return { href: `/manabi/${a}`, label: "もくじ" };
  return c.extra ? home : nen(c.grade);
}

export default function HeaderNav({ courses, bamen = {} }: { courses: CourseInfo; /** ばめんの slug → 学年 */ bamen?: Record<string, number> }) {
  const to = up(usePathname() ?? "/manabi", courses, bamen);
  return (
    <nav aria-label="まなびのメニュー">
      {to && (
        <Link href={to.href} className="mx-up">
          <svg viewBox="0 0 24 24" width={18} height={18} aria-hidden="true"><path d="M19 12H6M11 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" /></svg>
          {to.label}
        </Link>
      )}
      <Link href="/manabi/about" className="hide-sm">おうちのかた・先生へ</Link>
    </nav>
  );
}
