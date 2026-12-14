import Link from "next/link";
import { gk, gkPlain } from "@/lib/manabi/gakunen-ji";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { manabiMeta } from "@/lib/manabi/seo";
import { bun, plain } from "@/components/manabi/bun";
import Chizu, { type Michi } from "@/components/manabi/Chizu";
import Machi from "@/components/manabi/Machi";
import { gradeAreas } from "@/lib/manabi/machi-areas";
import { bamenOf } from "@/lib/manabi/bamen";
import { GRADES, gradeCourses, isGrade, kanjiHref, type Grade } from "@/lib/manabi/grades";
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
  return manabiMeta({ title: gkPlain(`${g}ねんせいの ちず`, g), description: `小学${g}年生の単元・ものがたり・ドリルを1枚で見渡す地図。どこまで進んだか、次はどこかが分かります。`, path: `/manabi/chizu/${g}`, noindex: true });
}

/*
 * まなびの ちず(試作)。
 * その 学年の ぜんぶ(教科の 単元・ものがたり・ドリル・かんじ)を 1まいで 見わたす。
 * いま どこ・どこまで できた・つぎは どこ を、端末の 中の きろくから しるす(Chizu)。
 */
export default async function ChizuPage({ params }: { params: Params }) {
  const n = Number((await params).g);
  if (!isGrade(n)) notFound();
  const g: Grade = n;
  const michi: Michi[] = gradeCourses(g)
    // 単元を ぜんぶ 閉じた 教科(1・2年の たいいく)は ちずに 道を ださない
    .filter((c) => c.units.length > 0)
    .map((c) => ({
    key: c.key,
    name: gk(c.subjectKana, g),
    href: `/manabi/${c.slug}`,
    spots: c.units.map((u) => ({ id: `${c.slug}/${u.slug}`, href: `/manabi/${c.slug}/${u.slug}`, no: String(u.no), title: plain(u.title) })),
  }));
  const scenes = bamenOf(g);
  if (scenes.length > 0) {
    michi.push({
      key: "bamen",
      name: "ものがたり",
      href: `/manabi/nen/${g}`,
      spots: scenes.map((b, i) => ({ id: `bamen/${b.slug}`, href: `/manabi/bamen/${b.slug}`, no: String(i + 1), title: plain(b.title) })),
    });
  }
  return (
    <main className="mx-s-sansu" data-g={g}>
      <div className="mx-wrap cz-wrap">
        <nav className="mx-crumb cz-crumb"><Link href="/manabi">まなび</Link><span>›</span><Link href={`/manabi/nen/${g}`}>{bun(gk(`${g}ねんせい`, g))}</Link><span>›</span><span>{bun(gk("ちず", g))}</span></nav>
        <h1 className="cz-h1">{bun(gk(`${g}ねんせいの ちず`, g))}</h1>
        <nav className="cz-grades" aria-label="がくねんを えらぶ">
          {GRADES.map((x) => (
            <Link key={x} href={`/manabi/chizu/${x}`} aria-current={x === g ? "page" : undefined}>{bun(gk(`${x}ねん`, g))}</Link>
          ))}
        </nav>
        <Machi grade={g} areas={gradeAreas(g)} />
        <Chizu
          michi={michi}
          under={[...gradeCourses(g).map((c) => `/manabi/${c.slug}`), "/manabi/bamen"]}
          more={[
            { href: `/manabi/drill/${g}`, title: "ドリル", text: "けいさんと かんじを くりかえす" },
            { href: kanjiHref(g), title: gk("かんじ", g), text: gk(`${g}ねんせいの かんじを しらべる`, g) },
          ]}
        />
      </div>
    </main>
  );
}
