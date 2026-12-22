import type { Metadata } from "next";
import { manabiMeta } from "@/lib/manabi/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdultBlock, AdultZone } from "@/components/manabi/AdultZone";
import DrillBoard from "@/components/manabi/Drill";
import { bun } from "@/components/manabi/bun";
import { KANJI_GROUPS, type Kanji } from "@/lib/manabi/kanji1";
import { GRADE_GROUPS } from "@/lib/manabi/kanji-grades";
import { GRADES, isGrade, type Grade } from "@/lib/manabi/grades";
import { gk } from "@/lib/manabi/gakunen-ji";

/* れんしゅうドリル(/manabi/drill/1〜6)。計算・漢字とも1〜6年 */

export const dynamicParams = false;

export function generateStaticParams() {
  return GRADES.map((g) => ({ g: String(g) }));
}

type Params = Promise<{ g: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const g = Number((await params).g);
  if (!isGrade(g)) return {};
  return manabiMeta({
    title: `小学${g}年の計算ドリル・漢字ドリル`,
    description: `小学${g}年生の計算ドリルと漢字ドリル。1回10問、まちがえた問題はあとでもう一度出ます。無料・登録不要で、記録はこの端末の中だけに残ります。`,
    path: `/manabi/drill/${g}`,
  });
}

const listOf = (g: Grade): Kanji[] => (g === 1 ? KANJI_GROUPS : GRADE_GROUPS[g]).flatMap((x) => x.list);

export default async function DrillPage({ params }: { params: Params }) {
  const n = Number((await params).g);
  if (!isGrade(n)) notFound();
  const g: Grade = n;
  const kanji = listOf(g);
  const known = GRADES.filter((x) => x <= g)
    .flatMap((x) => listOf(x).map((k) => k.c))
    .join("");

  return (
    <main className={`mx-s-sansu${g >= 3 ? " mx-kanji" : ""}`} data-g={g}>
      <section className="mx-hero">
        <div className="mx-hero-shape a" />
        <div className="mx-hero-shape b" />
        <div className="mx-wrap">
          <nav className="mx-crumb">
            <Link href="/manabi">まなび</Link>
            <span>›</span>
            <Link href={`/manabi/nen/${g}`}>{bun(gk(`${g}ねんせい`, g))}</Link>
            <span>›</span>
            <span>ドリル</span>
          </nav>
          <h1 className="mx-in">{bun(gk(`${g}ねんせいの ドリル`, g))}</h1>
          <p className="mx-in" style={{ ["--i" as string]: 1 }}>
            {bun(g <= 2 ? "1回{かい} 10もん。まちがえた もんだいは、あとで もう 一度{いちど} 出{で}るよ。" : "1回{かい}10問{もん}。まちがえた問題{もんだい}は、あとでもう一度{いちど}出{で}るよ。")}
          </p>
          <nav className="dr-tabs mx-run-hide" aria-label="がくねん">
            {GRADES.map((x) => (
              <Link key={x} href={`/manabi/drill/${x}`} className={x === g ? "on" : ""} aria-current={x === g ? "page" : undefined}>
                {bun(gk(`${x}ねん`, g))}
              </Link>
            ))}
          </nav>
        </div>
      </section>
      <div className="mx-wrap mx-kids" style={{ paddingBottom: 64 }}>
        <DrillBoard g={g} kanji={kanji} known={known} />
        <AdultZone>
          <AdultBlock>
            <p>
              授業で学んだ計算と漢字を、1回10問でくり返し練習するページです。まちがえた問題は、その回の最後と次の回にもう一度出ます。記録はこの端末の中だけに残ります。
            </p>
            <details className="dr-more">
              <summary>くわしく</summary>
              <p>
                計算は小学校学習指導要領(平成29年告示)算数の各学年の内容から出しています(4年: 2けたの数でわるわり算・小数のたし算とひき算・小数と整数のかけ算とわり算、5年: 小数どうしのかけ算とわり算・分母のちがう分数のたし算とひき算、6年: 分数のかけ算とわり算)。分数の答えは、約分した仮分数・真分数で入れます。漢字は学年別漢字配当表のその学年の字で、言葉はその学年までに習う字だけでできたものを使います。
              </p>
              <p>
                続けやすさは子ども向け学習アプリの仕組みを参考にし、スタンプと自分のベストタイムは取り入れ、連続日数・ライフ・ランキングは取り入れていません。
              </p>
              <ul className="mn-refs">
                <li>
                  文部科学省「<a href="https://www.mext.go.jp/content/20211102-mxt_kyoiku02-100002607_04.pdf" target="_blank" rel="noopener noreferrer">小学校学習指導要領(平成29年告示)解説 算数編</a>」
                </li>
                <li>
                  <a href="https://apps.apple.com/jp/app/id1581994395" target="_blank" rel="noopener noreferrer">小学生手書き計算ドリル</a>・
                  <a href="https://apps.apple.com/jp/app/id492090392" target="_blank" rel="noopener noreferrer">小学生手書き漢字ドリル1026</a>
                </li>
                <li>
                  Yu-kai Chou「<a href="https://yukaichou.com/gamification-examples/top-ten-learning-games-kids/" target="_blank" rel="noopener noreferrer">Top 10 Learning Games for Kids</a>」
                </li>
                <li>
                  Screenwise「<a href="https://screenwiseapp.com/guides/when-learning-apps-become-about-winning" target="_blank" rel="noopener noreferrer">When learning apps become about winning</a>」
                </li>
                <li>
                  Roediger &amp; Karpicke (2006). <a href="https://pubmed.ncbi.nlm.nih.gov/16507066/" target="_blank" rel="noopener noreferrer">Test-enhanced learning</a>. Psychological Science, 17(3).
                </li>
              </ul>
            </details>
          </AdultBlock>
        </AdultZone>
      </div>
    </main>
  );
}
