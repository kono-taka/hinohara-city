import Link from "next/link";
import { gk, gkPlain } from "@/lib/manabi/gakunen-ji";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { manabiMeta } from "@/lib/manabi/seo";
import { bun } from "@/components/manabi/bun";
import Machi from "@/components/manabi/Machi";
import { gradeAreas } from "@/lib/manabi/machi-areas";
import { GRADES, isGrade, type Grade } from "@/lib/manabi/grades";
import "@/components/manabi/chizu.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return GRADES.map((g) => ({ g: String(g) }));
}

type Params = Promise<{ g: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const g = Number((await params).g);
  if (!isGrade(g)) return {};
  // 進みぐあいを 見る ページ(中身は 学年ページと おなじ)。検索には 出さない
  return manabiMeta({ title: gkPlain(`${g}ねんせいの まち`, g), description: `小学${g}年生の単元を1つ終えるごとに、家やお店が1つ増える「学年のまち」。進みぐあいは端末の中だけに残ります。`, path: `/manabi/chizu/${g}`, noindex: true });
}

/*
 * 学年の まち(URL は むかしの「ちず」の まま)。
 * 2026-12-16 たか「ちずと もくじが 機能的に かぶってる」→ 教科ごとの 単元の 丸の 列は、
 * 教科の もくじの みち(UnitPath)に まとめて ここからは 外した。ここは ごほうびの まちだけ。
 * どこまで できたかは 学年ページの 教科カードの 棒、つぎに やる 単元は もくじの みちで 見る。
 */
export default async function MachiPage({ params }: { params: Params }) {
  const n = Number((await params).g);
  if (!isGrade(n)) notFound();
  const g: Grade = n;
  return (
    <main className="mx-s-sansu" data-g={g}>
      <div className="mx-wrap cz-wrap">
        <nav className="mx-crumb cz-crumb"><Link href="/manabi">まなび</Link><span>›</span><Link href={`/manabi/nen/${g}`}>{bun(gk(`${g}ねんせい`, g))}</Link><span>›</span><span>まち</span></nav>
        <h1 className="cz-h1">{bun(gk(`${g}ねんせいの まち`, g))}</h1>
        <nav className="cz-grades" aria-label="がくねんを えらぶ">
          {GRADES.map((x) => (
            <Link key={x} href={`/manabi/chizu/${x}`} aria-current={x === g ? "page" : undefined}>{bun(gk(`${x}ねん`, g))}</Link>
          ))}
        </nav>
        <Machi grade={g} areas={gradeAreas(g)} />
        <p className="cz-note">まちの ようすは、この たんまつの 中だけに のこるよ。</p>
      </div>
    </main>
  );
}
