"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useProgress } from "@/lib/manabi/progress";
import { gk } from "@/lib/manabi/gakunen-ji";
import HeaderMenu, { type MenuArea } from "./HeaderMenu";
import { bun } from "./bun";

/*
 * ヘッダーの「ひとつ 上へ もどる」。どの ページでも、同じ 場所から 1つ 上の ページへ もどれる。
 *   単元 → もくじ、ばめん → その 学年、もくじ → その 学年、漢字・50音・ドリル・カード → その 学年、学年 → ホーム
 * ホームへは 左の ロゴ。
 * その となりの「メニュー」から、いまの 学年の カード・ドリル などへ いける(HeaderMenu)。
 * 2026-12 たか: なかまカードの 入り口が わかりづらい → まちと いっしょに メニューの 中へ。ヘッダーは「もどる」と「メニュー」の 2つだけ。
 * 12/16 たか「←もくじって 常に 出てる 必要ある?」: 学ぶ ページ(単元・ばめん・えいごの 場面)では、
 * 学習アプリの 型で 左上の「×」(とじて 1つ 上へ)だけに する。ロゴと メニューは 出さない(ima.css)。
 */
export type CourseInfo = Record<string, { grade: number; extra: boolean }>;

function up(path: string, courses: CourseInfo, bamen: Record<string, number>): { href: string; label: string } | null {
  const seg = path.replace(/\/+$/, "").split("/").slice(2); // ["sansu1", "kazu-10"]
  if (seg.length === 0) return null;
  const home = { href: "/manabi", label: "ホーム" };
  const nen = (g: number | string) => ({ href: `/manabi/nen/${g}`, label: gk(`${g}ねんせい`, Number(g)) });
  const [a, b] = seg;
  if (a === "nen") return home;
  if (a === "chizu" || a === "card") return nen(b && /^[1-6]$/.test(b) ? b : 1);
  if (a === "kanji" || a === "drill") return nen(b && /^[1-6]$/.test(b) ? b : 1);
  if (a === "kotoba") return nen(1);
  if (a === "bamen") return nen(b ? bamen[b] ?? 1 : 1);
  if (a === "eigo" && b) return { href: "/manabi/eigo", label: "えいご" };
  if (a === "kaimono") return { href: "/manabi/okane", label: "もくじ" };
  // 学年の ない みち(michi-road.ts)。たしかめの ページの × は みちへ
  if (a === "michi") return seg.length > 2 ? { href: `/manabi/michi/${b}`, label: "みち" } : home;
  const c = courses[a];
  if (!c) return home;
  if (b) return { href: `/manabi/${a}`, label: "もくじ" };
  return c.extra ? home : nen(c.grade);
}

/** 1本道で 学ぶ ページか(単元・ばめん・えいごの 場面) */
function isLesson(path: string, courses: CourseInfo): boolean {
  const [a, b] = path.replace(/\/+$/, "").split("/").slice(2);
  if (a === "kaimono") return true; // おかいもの シミュレーション(1本道)
  if (a === "michi") return path.split("/").length > 4; // みちの たしかめ(/manabi/michi/sansu/tashikame/...)
  if (!a || !b) return false;
  return a === "bamen" || a === "eigo" || !!courses[a];
}

/** その ページの 学年(わからない ページは undefined) */
function gradeOf(path: string, courses: CourseInfo, bamen: Record<string, number>): number | undefined {
  const [a, b] = path.replace(/\/+$/, "").split("/").slice(2);
  if (!a) return undefined;
  if (a === "nen" || a === "kanji" || a === "drill" || a === "chizu" || a === "card") return b && /^[1-6]$/.test(b) ? Number(b) : a === "kanji" ? 1 : undefined;
  if (a === "kotoba") return 1;
  if (a === "bamen") return b ? bamen[b] : undefined;
  const c = courses[a];
  return c && !c.extra ? c.grade : undefined;
}

export default function HeaderNav({ courses, bamen = {}, areas }: { courses: CourseInfo; /** ばめんの slug → 学年 */ bamen?: Record<string, number>; /** 学年ごとの まちの かく(カードを 数える) */ areas: Record<number, MenuArea[]> }) {
  const path = usePathname() ?? "/manabi";
  const to = up(path, courses, bamen);
  const { last } = useProgress();
  // 学年が わからない ページ(ホームなど)では、さいごに ひらいた 単元の 学年。それも なければ 1ねん
  const g = gradeOf(path, courses, bamen) ?? (last ? gradeOf(last.path, courses, bamen) : undefined) ?? 1;
  // 見出しの 漢字は、いま 見て いる ページの 学年で きめる(学年が ない ページは かなのまま)
  const pg = gradeOf(path, courses, bamen) ?? 0;
  if (to && isLesson(path, courses)) {
    return (
      <nav aria-label="まなびのメニュー" className="mx-hnav-lesson">
        <Link href={to.href} className="mx-close" aria-label={`とじて ${to.label.replace(/\{[^}]*\}/g, "")}へ もどる`}>
          <svg viewBox="0 0 24 24" width={24} height={24} aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" /></svg>
        </Link>
      </nav>
    );
  }
  return (
    <nav aria-label="まなびのメニュー">
      {to && (
        <Link href={to.href} className="mx-up">
          <svg viewBox="0 0 24 24" width={18} height={18} aria-hidden="true"><path d="M19 12H6M11 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" /></svg>
          {bun(to.label)}
        </Link>
      )}
      <HeaderMenu grade={g} kanjiOk={pg} areas={areas} />
    </nav>
  );
}
