import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { manabiMeta } from "@/lib/manabi/seo";
import { bun } from "@/components/manabi/bun";
import CardBook from "@/components/manabi/CardBook";
import { gk, gkPlain } from "@/lib/manabi/gakunen-ji";
import { GRADES, isGrade, type Grade } from "@/lib/manabi/grades";
import { gradeCards } from "@/lib/manabi/unit-card";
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
  return manabiMeta({ title: gkPlain(`${g}ねんせいの カード`, g), description: `小学${g}年生の単元をゴールまで終えるともらえる、単元の写真と なかまの ひとことのカード。`, path: `/manabi/card/${g}`, noindex: true });
}

/*
 * 単元カード(学年ごと)。単元を ゴールまで おえると 1まい(unit-card.ts)。
 */
export default async function CardPage({ params }: { params: Params }) {
  const n = Number((await params).g);
  if (!isGrade(n)) notFound();
  const g: Grade = n;
  return (
    <main className="mx-s-sansu" data-g={g}>
      <div className="mx-wrap cz-wrap">
        <nav className="mx-crumb cz-crumb"><Link href="/manabi">まなび</Link><span>›</span><Link href={`/manabi/nen/${g}`}>{bun(gk(`${g}ねんせい`, g))}</Link><span>›</span><span>カード</span></nav>
        <h1 className="cz-h1">{bun(gk(`${g}ねんせいの カード`, g))}</h1>
        <nav className="cz-grades" aria-label="がくねんを えらぶ">
          {GRADES.map((x) => (
            <Link key={x} href={`/manabi/card/${x}`} aria-current={x === g ? "page" : undefined}>{bun(gk(`${x}ねん`, g))}</Link>
          ))}
        </nav>
        <CardBook grade={g} shelves={gradeCards(g).map((s) => ({ ...s, name: gk(s.name, g) }))} />
        <p className="cz-note">カードの きろくは、この たんまつの 中だけに のこるよ。</p>
      </div>
    </main>
  );
}
