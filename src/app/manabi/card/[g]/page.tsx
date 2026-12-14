import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { manabiMeta } from "@/lib/manabi/seo";
import { bun } from "@/components/manabi/bun";
import CardBook from "@/components/manabi/CardBook";
import { gk, gkPlain } from "@/lib/manabi/gakunen-ji";
import { GRADES, isGrade, type Grade } from "@/lib/manabi/grades";
import { gradeAreas } from "@/lib/manabi/machi-areas";
import "@/components/manabi/chizu.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return GRADES.map((g) => ({ g: String(g) }));
}

type Params = Promise<{ g: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const g = Number((await params).g);
  if (!isGrade(g)) return {};
  // 集めた カードを 見る ページ。検索には 出さない
  return manabiMeta({ title: gkPlain(`${g}ねんせいの なかまカード`, g), description: `小学${g}年生のまちで、単元を終えるともらえる、ひのぽんと なかまたちのカード。`, path: `/manabi/card/${g}`, noindex: true });
}

/*
 * なかまカード(学年ごと)。まちの かくが はじめて ひらいた・はんぶん・ぜんぶ で 1まいずつ。
 */
export default async function CardPage({ params }: { params: Params }) {
  const n = Number((await params).g);
  if (!isGrade(n)) notFound();
  const g: Grade = n;
  return (
    <main className="mx-s-okane" data-g={g}>
      <div className="mx-wrap cz-wrap">
        <nav className="mx-crumb cz-crumb"><Link href="/manabi">まなび</Link><span>›</span><Link href={`/manabi/nen/${g}`}>{bun(gk(`${g}ねんせい`, g))}</Link><span>›</span><Link href={`/manabi/chizu/${g}`}>{bun(gk("ちず", g))}</Link><span>›</span><span>なかまカード</span></nav>
        <h1 className="cz-h1">{bun(gk(`${g}ねんせいの なかまカード`, g))}</h1>
        <nav className="cz-grades" aria-label="がくねんを えらぶ">
          {GRADES.map((x) => (
            <Link key={x} href={`/manabi/card/${x}`} aria-current={x === g ? "page" : undefined}>{bun(gk(`${x}ねん`, g))}</Link>
          ))}
        </nav>
        <CardBook grade={g} areas={gradeAreas(g)} />
        <p className="cz-note">
          <Link href={`/manabi/chizu/${g}#machi`}>まちへ もどる</Link>
        </p>
      </div>
    </main>
  );
}
