import { DoneMark, Kyou, Resume, SubjBar } from "@/components/manabi/Marks";
import { gk } from "@/lib/manabi/gakunen-ji";
import Link from "next/link";
import { bun } from "@/components/manabi/bun";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { manabiMeta } from "@/lib/manabi/seo";
import { Illust, type IllustName } from "@/components/manabi/Illust";
import { courses } from "@/lib/manabi/courses";
import { EIGO } from "@/lib/manabi/eigo";
import { HASHIRA, startHere } from "@/lib/manabi/michi";
import Blocks from "@/components/manabi/Blocks";
import { MONOGATARI, bamenOf } from "@/lib/manabi/bamen";
import "@/components/manabi/bamen.css";
import GradePicker from "@/components/manabi/GradePicker";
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
const look: Record<string, { size: "main" | "wide" | "std"; art: IllustName[] }> = {
  kokugo: { size: "main", art: ["book", "pencil", "notebook"] },
  sansu: { size: "main", art: ["apple", "orange", "candy"] },
  doutoku: { size: "wide", art: ["heart", "hands"] },
};

export default async function GradePage({ params }: { params: Params }) {
  const n = Number((await params).g);
  if (!isGrade(n)) notFound();
  const g: Grade = n;
  const open = gradeCourses(g);
  // 3つの力は 学年で 区切らない。どの 学年からも 入れて、この 学年から 始めやすい 単元だけ 案内する
  const extra = HASHIRA.map((h) => ({ h, c: courses.find((x) => x.slug === h.course), here: startHere(h, g) })).filter((x) => x.c);
  const full = open.length >= 5;
  const mono = MONOGATARI[g];
  const scenes = bamenOf(g);
  // きょうの 1つ: さんすう と こくご を かわりばんこに
  const pickOf = (key: string) => open.find((c) => c.key === key);
  const sa = pickOf("sansu"), ko = pickOf("kokugo");
  const kyou: { id: string; href: string; label: string; subj: string }[] = [];
  for (let i = 0; i < Math.max(sa?.units.length ?? 0, ko?.units.length ?? 0); i++) {
    for (const [c, subj] of [[sa, g <= 2 ? "さんすう" : "算数{さんすう}"], [ko, g <= 2 ? "こくご" : "国語{こくご}"]] as const) {
      const u = c?.units[i];
      if (c && u) kyou.push({ id: `${c.slug}/${u.slug}`, href: `/manabi/${c.slug}/${u.slug}`, label: u.title, subj });
    }
  }
  const soon = SUBJECTS[g].filter((s) => !open.some((c) => c.key === s.key)).length;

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
            <Link href="/manabi/kotoba" className="mx-card gr-word mx-reveal">
              <span className="big" aria-hidden="true">あ</span>
              <span>
                <h3>50おんひょう</h3>
                <p>もじを タッチすると ことばが でて くるよ</p>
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
          <h1 className="mx-in"><span className="n">{g}</span>{bun(gk(`${g}ねんせい`, g).replace(/^\d+/, ""))}</h1>
          <p className="mx-in" style={{ ["--i" as string]: 1, marginTop: 8 }}>
            {open.length === 0
              ? bun(gk("きょうかは じゅんびちゅう。かんじは もう まなべるよ。", g))
              : g <= 2
              ? bun(gk(`${open.length}つの きょうかを まなべるよ。${soon > 0 ? "ほかの きょうかは じゅんびちゅう。" : ""}`, g))
              : bun(`${open.length}つの教科{きょうか}を学{まな}べるよ。${soon > 0 ? "ほかの教科{きょうか}はじゅんびちゅう。" : ""}`)}
          </p>
          <GradePicker current={g} compact />
        </div>
      </section>

      <div className="mx-wrap">
        <Resume under={[...open.map((c) => `/manabi/${c.slug}`), "/manabi/bamen"]} />
        <Kyou items={kyou} under={[...open.map((c) => `/manabi/${c.slug}`), "/manabi/bamen"]} />
        <p style={{ margin: "12px 0 0" }}><Link href={`/manabi/chizu/${g}`} className="mx-btn ghost sm">{bun(gk(`${g}ねんせいの まちを みる`, g))}</Link></p>
        {mono && scenes.length > 0 && (
          <section className="gr-mono mx-kids mx-reveal" id="monogatari">
            <h2>{mono.title}</h2>
            <Blocks blocks={mono.intro} />
            <p className="gr-mono-lead">{bun(mono.lead)}</p>
            <div className="bm-list">
              {scenes.map((b) => (
                <Link key={b.slug} href={`/manabi/bamen/${b.slug}`} className="mx-card bm-card">
                  <span className="ic"><Illust name={b.icon} size={44} /></span>
                  {/* ひと目で 読める ように、カードは きせつと 題だけ(問いは ばめんの ページで) */}
                  <span>
                    <small>{b.kisetsu}</small>
                    <span className="t">{b.title}</span>
                    <DoneMark id={`bamen/${b.slug}`} />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
        {open.length < 3 && wordsBlock}
        <h2 className="mx-sec-title mx-reveal">{bun(gk("きょうか", g))}</h2>
        {full && <p className="mx-reveal" style={{ margin: "-4px 0 14px", color: "var(--mx-ink-2)" }}>{bun(g <= 2 ? "こくごと さんすうは じかんが いちばん おおい きょうか。まいにち すこしずつ すすめよう。" : "国語{こくご}と算数{さんすう}は、時間{じかん}がいちばん多{おお}い教科{きょうか}。毎日{まいにち}少{すこ}しずつ進{すす}めよう。")}</p>}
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
            const lk = full ? look[c.key] ?? { size: "std", art: [] } : { size: "std" as const, art: [] as IllustName[] };
            return (
              <Link key={c.slug} href={`/manabi/${c.slug}`} className={`mx-card mx-subject ${lk.size} mx-s-${c.key} mx-in`} style={{ ["--i" as string]: i }}>
                <span className="icon mx-wiggle"><Illust name={`s-${c.key}` as IllustName} size={36} /></span>
                <span>
                  <h3>{bun(gk(c.subjectKana, g))}</h3>
                  <span className="mx-chip subj" style={{ marginTop: 8 }}>{c.units.length ? bun(gk(`${c.units.length}たんげん`, g)) : "どうが"}</span>
                  {c.units.length > 0 && <SubjBar ids={c.units.map((u) => `${c.slug}/${u.slug}`)} />}
                </span>
                {lk.art.length > 0 && (
                  <span className="mx-subject-art" aria-hidden="true">
                    {lk.art.map((a, j) => (
                      <span key={a} className="mx-float" style={{ ["--i" as string]: j }}><Illust name={a} size={lk.size === "main" ? 64 : 52} /></span>
                    ))}
                  </span>
                )}
                <span className="arrow" aria-hidden="true">→</span>
              </Link>
            );
          })}
        </div>

        <>
            <h2 className="mx-sec-title mx-reveal">{bun(gk("きょうかの ほかに", g))}</h2>
            <p className="mx-reveal" style={{ margin: "-4px 0 14px", color: "var(--mx-ink-2)" }}>{bun(g <= 2 ? "日野原市{ひのはらし}が つくった まなび。学年{がくねん}で わけて いないので、どこからでも はじめられるよ。" : "日野原市{ひのはらし}が作{つく}ったまなび。学年{がくねん}で分{わ}けていないので、どこからでも始{はじ}められるよ。")}</p>
            <div className="mx-grid subjects">
              {extra.map(({ h, c, here }, i) => (
                <Link key={h.key} href={`/manabi/${c!.slug}`} className={`mx-card mx-subject std mx-s-${c!.key} mx-in`} style={{ ["--i" as string]: i }}>
                  <span className="icon mx-wiggle"><Illust name={`s-${c!.key}` as IllustName} size={36} /></span>
                  <span>
                    <h3>{bun(gk(c!.subjectKana, g))}</h3>
                    <span className="mx-chip subj" style={{ marginTop: 8 }}>{here.length > 0 ? `${g}ねんから: ${here.map((x) => x.title).join("・")}` : "どこからでも はじめられる"}</span>
                  </span>
                  <span className="arrow" aria-hidden="true">→</span>
                </Link>
              ))}
              <Link href="/manabi/eigo" className="mx-card mx-subject std mx-s-gaikoku mx-in" style={{ ["--i" as string]: extra.length }}>
                <span className="icon mx-wiggle"><Illust name="s-gaikoku" size={36} /></span>
                <span>
                  <h3>えいごで はなそう</h3>
                  <span className="mx-chip subj" style={{ marginTop: 8 }}>{`${g}ねんから: ${EIGO.filter((x) => x.meyasu <= g).length}この ばめん`}</span>
                </span>
                <span className="arrow" aria-hidden="true">→</span>
              </Link>
            </div>
        </>

        <h2 className="mx-sec-title mx-reveal">れんしゅう ドリル</h2>
        <div className="gr-words">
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
