import { Resume, SubjBar } from "@/components/manabi/Marks";
import { gk } from "@/lib/manabi/gakunen-ji";
import Link from "next/link";
import { roadFrom, roadOfCourse } from "@/lib/manabi/michi-road";
import SubjFace from "@/components/manabi/SubjFace";
import { bun, plain } from "@/components/manabi/bun";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { manabiMeta } from "@/lib/manabi/seo";
import { courses } from "@/lib/manabi/courses";
import { EIGO } from "@/lib/manabi/eigo";
import { HASHIRA, startHere } from "@/lib/manabi/michi";
import GradePicker from "@/components/manabi/GradePicker";
import CardEntry, { CardNews } from "@/components/manabi/CardEntry";
import { gradeAreas } from "@/lib/manabi/machi-areas";
import { GRADES, SUBJECTS, gradeCourses, isGrade, kanjiCount, kanjiHref, type Grade } from "@/lib/manabi/grades";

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
  // 3つの力は 学年で 区切らない。どの 学年からも 入れて、この 学年から 始めやすい 単元だけ 案内する
  const extra = HASHIRA.map((h) => ({ h, c: courses.find((x) => x.slug === h.course), here: startHere(h, g) })).filter((x) => x.c);
  const wordsBlock = (
    <>
        <h2 className="mx-sec-title mx-reveal">もじと ことば</h2>
        <div className="gr-words">
          <Link href={kanjiHref(g)} className="mx-card gr-word mx-reveal">
            <span className="big" aria-hidden="true">字</span>
            <span>
              <h3>{bun(gk(`${g}ねんせいの かんじ`, g))}</h3>
              <p>{kanjiCount(g)}じ。よみかた・かきじゅん・つかいかた</p>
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
                <h3>50おんひょう</h3>
                <p>あ から ん まで、はじまる ことば</p>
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
        <h2 className="mx-sec-title mx-reveal">{bun(gk("きょうか", g))}</h2>
        <div className="mx-grid subjects">
          {SUBJECTS[g].map((s, i) => {
            const c = open.find((x) => x.key === s.key);
            if (!c)
              return (
                <div key={s.key} className="mx-card mx-subject std soon mx-in" style={{ ["--i" as string]: i }}>
                  <span className="icon"><span className="gr-mark" aria-hidden="true">{s.mark}</span></span>
                  <span>
                    <h3>{bun(gk(s.kana, g))}</h3>
                    <span className="mx-chip" style={{ marginTop: 8 }}>じゅんびちゅう</span>
                  </span>
                </div>
              );
            return (
              // 教科は 学年またぎの みちへ(その 学年の ところから。12/19 たか「全部の みちを 学年またぎに」)
              <Link key={c.slug} href={roadOfCourse(c.slug) ? roadFrom(roadOfCourse(c.slug)!, c.slug) : `/manabi/${c.slug}`} className={`mx-card mx-subject std mx-s-${c.key} mx-in`} style={{ ["--i" as string]: i }}>
                <SubjFace k={c.key} />
                <span>
                  <h3>{bun(gk(c.subjectKana, g))}</h3>
                  <span className="mx-chip subj" style={{ marginTop: 8 }}>{roadOfCourse(c.slug) ? bun(gk(`${g}ねんの ところから`, g)) : c.units.length ? bun(gk(`${c.units.length}たんげん`, g)) : "どうが"}</span>
                  {c.units.length > 0 && <SubjBar ids={c.units.map((u) => `${c.slug}/${u.slug}`)} grade={g} />}
                </span>
                <span className="arrow" aria-hidden="true">→</span>
              </Link>
            );
          })}
        </div>

        <>
            <h2 className="mx-sec-title mx-reveal">{bun("いまを 生{い}きる 力{ちから}")}</h2>
            <p className="mx-reveal" style={{ margin: "-4px 0 14px", color: "var(--mx-ink-2)" }}>{bun("学年{がくねん}で 分{わ}けて いないので、どこからでも 始{はじ}められるよ。")}</p>
            <div className="mx-grid subjects">
              {extra.map(({ h, c, here }, i) => (
                <Link key={h.key} href={`/manabi/${c!.slug}`} className={`mx-card mx-subject std mx-s-${c!.key} mx-in`} style={{ ["--i" as string]: i }}>
                  <SubjFace k={c!.key} />
                  <span>
                    <h3>{bun(c!.subjectKana)}</h3>
                    <span className="mx-chip subj" style={{ marginTop: 8 }}>{here.length > 0 ? `${g}ねんから: ${here.map((x) => plain(x.title)).join("・")}` : "どこからでも はじめられる"}</span>
                  </span>
                  <span className="arrow" aria-hidden="true">→</span>
                </Link>
              ))}
              <Link href="/manabi/eigo" className="mx-card mx-subject std mx-s-gaikoku mx-in" style={{ ["--i" as string]: extra.length }}>
                <SubjFace k="gaikoku" />
                <span>
                  <h3>{bun("英語{えいご}で 話{はな}そう")}</h3>
                  <span className="mx-chip subj" style={{ marginTop: 8 }}>{`${g}ねんから: ${EIGO.filter((x) => x.meyasu <= g).length}この ばめん`}</span>
                </span>
                <span className="arrow" aria-hidden="true">→</span>
              </Link>
            </div>
        </>

        <h2 className="mx-sec-title mx-reveal">れんしゅう ドリルと カード</h2>
        <div className="gr-words">
          <CardEntry grade={g} ids={cardIds} />
          <Link href={`/manabi/drill/${g}`} className="mx-card gr-word mx-reveal">
            <span className="big" aria-hidden="true">{g <= 3 ? "+" : "字"}</span>
            <span>
              <h3>{g <= 3 ? "けいさんと かんじの ドリル" : "かんじの ドリル"}</h3>
              <p>{bun(g <= 2 ? "1回{かい} 10もん。まちがえた もんだいは、あとで もう 一度{いちど} 出{で}るよ。" : "1回{かい}10問{もん}。まちがえた問題{もんだい}は、あとでもう一度{いちど}出{で}るよ。")}</p>
            </span>
          </Link>
        </div>

        {open.length >= 3 && wordsBlock}
      </div>
    </main>
  );
}
