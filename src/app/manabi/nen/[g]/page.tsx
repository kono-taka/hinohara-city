import { Resume } from "@/components/manabi/Marks";
import { gk, gkPage } from "@/lib/manabi/gakunen-ji";
import Link from "next/link";
import { ROADS } from "@/lib/manabi/michi-road";
import { MichiList } from "@/components/manabi/MichiCards";
import { bun } from "@/components/manabi/bun";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { manabiMeta } from "@/lib/manabi/seo";
import GradePicker from "@/components/manabi/GradePicker";
import CardEntry, { CardNews } from "@/components/manabi/CardEntry";
import { gradeAreas } from "@/lib/manabi/machi-areas";
import { GRADES, gradeCourses, isGrade, kanjiCount, kanjiHref, type Grade } from "@/lib/manabi/grades";

export const dynamicParams = false;

export function generateStaticParams() {
  return GRADES.map((g) => ({ g: String(g) }));
}

type Params = Promise<{ g: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const g = Number((await params).g);
  if (!isGrade(g)) return {};
  const subj = gradeCourses(g).filter((c) => c.units.length).map((c) => c.subject).join("・");
  return manabiMeta({
    title: `小学${g}年の教科・単元一覧`,
    description: `小学${g}年生で習う${subj}の単元と、漢字${kanjiCount(g)}字の一覧。日野原市が無料で公開するWeb教科書「まなびのはらっぱ」の${g}年生の入口です。`,
    path: `/manabi/nen/${g}`,
  });
}

/* 教科カードの 大きさと、のせる イラスト(1年の ように 教科が そろった 学年で つかう) */

export default async function GradePage({ params }: { params: Params }) {
  const n = Number((await params).g);
  if (!isGrade(n)) notFound();
  const g: Grade = n;
  const open = gradeCourses(g);
  const cardIds = gradeAreas(g).flatMap((a) => a.ids);
  const wordsBlock = (
    <>
        <h2 className="mx-sec-title mx-reveal">{bun(gkPage("もじと ことば", g))}</h2>
        <div className="gr-words">
          <Link href={kanjiHref(g)} className="mx-card gr-word mx-reveal">
            <span className="big" aria-hidden="true">字</span>
            <span>
              <h3>{bun(gk(`${g}ねんせいの かんじ`, g))}</h3>
              <p>{bun(`${kanjiCount(g)}字{じ}`)}</p>
            </span>
          </Link>
          {g === 1 && (
            <Link href="/manabi/moji" className="mx-card gr-word mx-reveal">
              <span className="big" aria-hidden="true">い</span>
              <span>
                <h3>ことばで あそぼう</h3>
                <p>ひらがなの ことばを よむ ゲーム</p>
              </span>
            </Link>
          )}
          {g === 1 && (
            <Link href="/manabi/kotoba" className="mx-card gr-word mx-reveal">
              <span className="big" aria-hidden="true">あ</span>
              <span>
                <h3>ひらがな</h3>
                <p>{bun("50音{おん}と ことば")}</p>
              </span>
            </Link>
          )}
        </div>
    </>
  );

  return (
    <main className={`gr-${g}`} data-g={g}>
      <section className="mx-hero gr-hero">
        <div className="mx-hero-shape a" />
        <div className="mx-hero-shape b" />
        <div className="mx-wrap">
          <nav className="mx-crumb"><Link href="/manabi">まなび</Link><span>›</span><span>{bun(gk(`${g}ねんせい`, g))}</span></nav>
          {/* 学年の えらびが 上、えらんだ 学年の 題は その 下(たか 12/17「情報の順番」) */}
          <GradePicker current={g} compact />
          <h1 className="mx-in"><span className="n">{g}</span>{bun(gk(`${g}ねんせい`, g).replace(/^\d+/, ""))}</h1>
          {open.length === 0 && (
            <p className="mx-in" style={{ ["--i" as string]: 1, marginTop: 8 }}>{bun(gk("きょうかは じゅんびちゅう。かんじは もう まなべるよ。", g))}</p>
          )}
        </div>
      </section>

      <div className="mx-wrap">
        <CardNews grade={g} ids={cardIds} />
        <Resume under={[...open.map((c) => `/manabi/${c.slug}`), "/manabi/bamen"]} />
        {/* 「きょうの 1つ」は やめた(たか 12/17「あまり使われない」)。学んだ きろくが ある ときだけ「つづきから」 */}
        {open.length < 3 && wordsBlock}
        {/* 学年は しぼりこみ。みちカードは トップと 同じ 部品で、その 学年の ところから はじまる(12/19 サイトマップ) */}
        <h2 className="mx-sec-title mx-reveal">{bun("学{まな}びの みち")}</h2>
        <MichiList grade={g} kara={Object.fromEntries(ROADS.flatMap((r) => { const c = r.courses.find((x) => x.endsWith(String(g))); return c ? [[r.key, c]] : []; }))} />

        <h2 className="mx-sec-title mx-reveal">ドリルと カード</h2>
        <div className="gr-words">
          <CardEntry grade={g} ids={cardIds} />
          <Link href={`/manabi/drill/${g}`} className="mx-card gr-word mx-reveal">
            <span className="big" aria-hidden="true">{g <= 3 ? "+" : "字"}</span>
            <span>
              <h3>{bun(gkPage(g <= 3 ? "けいさんと かんじの ドリル" : "かんじの ドリル", g))}</h3>
              <p>{bun(g <= 2 ? "1回{かい} 10もん。まちがえた もんだいは、あとで もう 一度{いちど} 出{で}るよ。" : "1回{かい}10問{もん}。まちがえた問題{もんだい}は、あとでもう一度{いちど}出{で}るよ。")}</p>
            </span>
          </Link>
        </div>

        {open.length >= 3 && wordsBlock}
      </div>
    </main>
  );
}
