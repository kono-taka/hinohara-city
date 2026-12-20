import { toiOf } from "@/lib/manabi/toi";
import Link from "next/link";
import { parentOf } from "@/lib/manabi/sitemap";
import { siteCtx } from "@/lib/manabi/sitemap-data";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { manabiMeta } from "@/lib/manabi/seo";
import { bun, plain } from "@/components/manabi/bun";
import Blocks from "@/components/manabi/Blocks";
import Steps from "@/components/manabi/Steps";
import Erabu from "@/components/manabi/Erabu";
import { gradeCards } from "@/lib/manabi/unit-card";
import type { Grade } from "@/lib/manabi/grades";
import UnitEnd from "@/components/manabi/UnitEnd";
import UnitFlow, { type Stage } from "@/components/manabi/UnitFlow";
import { Illust } from "@/components/manabi/Illust";
import { AdultBlock, AdultMore, AdultZone } from "@/components/manabi/AdultZone";
import { BAMEN, CHIKARA, bamenOf, findBamen, related } from "@/lib/manabi/bamen";
import { findCourse, findCourseUnit } from "@/lib/manabi/courses";
import type { Koma } from "@/lib/manabi/types";
import "@/components/manabi/bamen.css";
import { gk } from "@/lib/manabi/gakunen-ji";

export const dynamicParams = false;

export function generateStaticParams() {
  return BAMEN.map((b) => ({ slug: b.slug }));
}

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const b = findBamen((await params).slug);
  if (!b) return {};
  return manabiMeta({ title: `${b.title}｜小学${b.grade}年 くらしの場面で学ぶ`, description: `${b.aim}学校や家の場面を物語で進めながら、習ったことを使って考える日野原市の無料Web教材。`, path: `/manabi/bamen/${b.slug}` });
}

const YAKU = { deau: "であう", tsukau: "つかう", erabu: "えらぶ" } as const;
const TERM = { 1: "1がっき", 2: "2がっき", 3: "3がっき" } as const;

const unitOf = (id: string) => {
  const [c, u] = id.split("/");
  return findCourseUnit(c, u);
};
/** コマで 使った 教科(タグの 教科名。重なりは まとめる) */
const subjectsOf = (k: Koma) => [...new Set(k.tags.map((t) => findCourse(t.split(":")[0])?.subjectKana).filter((x): x is string => !!x))];

function KomaBody({ k, slug, n }: { k: Koma; slug: string; n: number }) {
  return (
    <>
      <Blocks blocks={k.body} />
      {k.erabu && <Erabu q={bun(k.erabu.q)} options={k.erabu.options.map((o) => ({ label: o.label, after: <Blocks blocks={o.after} /> }))} />}
      {k.yaku === "deau" &&
        k.units.map((id) => {
          const f = unitOf(id);
          if (!f) return null;
          // わき道に それない: ばめんの 中で 考えられる ように し、単元は「わからない とき」の よりみち(もどり道つき)
          return (
            <p key={id} className="bm-yorimichi">
              {bun("わからない ときは、たんげん")}「<Link href={`/manabi/${id}?from=${slug}&step=${n}`}>{bun(toiOf(f.u))}</Link>」{bun("で ゆっくり たしかめられるよ。")}
            </p>
          );
        })}
      <p className="bm-tags">
        {subjectsOf(k).map((s) => <span key={s} className="mx-chip subj">{s}</span>)}
        {k.chikara?.map((c) => <span key={c} className="mx-chip sun">{CHIKARA[c]}</span>)}
      </p>
    </>
  );
}

export default async function BamenPage({ params }: { params: Params }) {
  const b = findBamen((await params).slug);
  if (!b) notFound();
  const list = bamenOf(b.grade);
  const idx = list.indexOf(b);
  const prev = list[idx - 1];
  const next = list[idx + 1];
  const others = related(b);
  const unitIds = [...new Set(b.koma.flatMap((k) => k.units))];
  const nen = `/manabi/nen/${b.grade}`;

  // 1本道(単元と 同じ UnitFlow): コマ → ふりかえろう → おしまい。ほかの ばめん・単元への リンクは おしまいだけに 置く(2026-12-14 たか)
  const stages: Stage[] = [
    { id: "koma", label: "ばめん", own: true, node: (
        <section className="mx-sec mx-kids">
          <Steps id={`bamen/${b.slug}`} label="その" steps={b.koma.map((k, i) => ({ title: k.title, body: <KomaBody k={k} slug={b.slug} n={i + 1} />, check: k.check }))} />
        </section>

    ) },
    { id: "furikaeri", label: "ふりかえろう", node: (
        <section className="mx-sec mx-kids">
          <div className="mx-sec-h mx-reveal" id="learn">
            <span className="ic"><Illust name="idea" size={34} /></span>
            <h2>ふりかえろう</h2>
          </div>
          <Blocks blocks={b.matome} />
        </section>

    ) },
    { id: "owari", label: "ゴール", end: true, node: (
      <>
        {others.length > 0 && (
          <section className="mx-sec mx-kids">
            <div className="mx-sec-h mx-reveal" id="hoka">
              <span className="ic"><Illust name="play" size={34} /></span>
              <h2>まなんだ ことが やくに たつ ばめん</h2>
            </div>
            <div className="bm-list">
              {others.map((x) => (
                <Link key={x.slug} href={`/manabi/bamen/${x.slug}`} className="mx-card bm-card">
                  <span className="ic"><Illust name={x.icon} size={44} /></span>
                  <span>
                    <small>{x.kisetsu}</small>
                    <span className="t">{x.title}</span>
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        <section className="mx-sec mx-kids">
          <div className="mx-sec-h mx-reveal" id="tangen">
            <span className="ic"><Illust name="book" size={34} /></span>
            <h2>たんげんで もっと まなぼう</h2>
          </div>
          <ul className="bm-units">
            {unitIds.map((id) => {
              const f = unitOf(id);
              if (!f) return null;
              return (
                <li key={id}>
                  <Link href={`/manabi/${id}`} className={`mx-s-${f.c.key}`}>
                    <span className="mx-chip subj">{bun(f.c.extra ? f.c.subjectKana : gk(f.c.subjectKana, b.grade))}</span>
                    <span>{bun(toiOf(f.u))}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <UnitEnd
          word="ばめん"
          tocLabel="みちに もどる"
          id={`bamen/${b.slug}`}
          path={`/manabi/bamen/${b.slug}`}
          label={`${b.grade}ねん ばめん ${plain(b.title)}`}
          hasPractice={false}
          toc={parentOf(`/manabi/bamen/${b.slug}`, siteCtx())?.href ?? nen}
          prev={prev ? { href: `/manabi/bamen/${prev.slug}`, title: prev.title } : undefined}
          next={next ? { href: `/manabi/bamen/${next.slug}`, title: next.title } : undefined}
          up={{ href: nen, title: bun(gk(`${b.grade}ねんせいの ページへ`, b.grade)) }}
          card={gradeCards(b.grade as Grade).find((s) => s.key === "bamen")?.cards.find((x) => x.id === `bamen/${b.slug}`)}
          cards={`/manabi/card/${b.grade}`}
        />
      </>
    ) },
  ];

  return (
    <main className="mx-s-seikatsu bm" data-g={b.grade}>
      <section className="mx-hero mx-unit-hero">
        <div className="mx-hero-shape a" />
        <div className="mx-hero-shape b" />
        <div className="mx-wrap">
          <nav className="mx-crumb">
            <Link href="/manabi">まなび</Link><span>›</span>
            <Link href={`${nen}#monogatari`}>{bun(gk(`${b.grade}ねんせい`, b.grade))}</Link><span>›</span>
            <span>ばめん</span>
          </nav>
          <span className="mx-chip glass mx-in">{b.kisetsu} ・ {TERM[b.term]}</span>
          <h1 className="mx-in" style={{ ["--i" as string]: 1 }}>{b.title}</h1>
          <p className="mx-in bm-toi" style={{ ["--i" as string]: 2 }}>{b.toi}</p>
        </div>
      </section>

      <div className="mx-wrap">
        <UnitFlow stages={stages} />

        <AdultZone>
          <AdultBlock title="この場面のポイント">
            <p>{b.home}</p>
            <p className="mx-adult-aim"><b>ねらい</b>{b.aim}</p>
          </AdultBlock>
          <AdultMore title={`教科とのつながり(学習指導要領との対応)${b.refs?.length ? "・よりどころ" : ""}`}>
            <p>場面は、習ったことをくらしの中で使うためのページです。新しい概念は場面の中では教えず、「であう」のコマから単元へ進みます。</p>
            <div className="bm-table">
              <table>
                <thead>
                  <tr><th>コマ</th><th>役</th><th>教科と内容</th></tr>
                </thead>
                <tbody>
                  {b.koma.map((k, i) => (
                    <tr key={i}>
                      <td>{i + 1}. {k.title}</td>
                      <td>{YAKU[k.yaku]}</td>
                      <td>
                        <ul>
                          {k.tags.map((t) => {
                            const [c, code] = t.split(":");
                            const course = findCourse(c);
                            return <li key={t}>{course?.subject}: {course?.cs[code]}</li>;
                          })}
                        </ul>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {b.refs && b.refs.length > 0 && (
              <>
                <h3>よりどころ(参考にした研究・資料)</h3>
                <ul>
                  {b.refs.map((r, i) => (
                    <li key={i}>
                      {r.by}「{r.url ? <a href={r.url} target="_blank" rel="noopener noreferrer">{r.title}</a> : r.title}」{r.use}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </AdultMore>
        </AdultZone>
      </div>
    </main>
  );
}
