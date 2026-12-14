import type { Metadata } from "next";
import { manabiMeta } from "@/lib/manabi/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdultBlock, AdultMore, AdultZone } from "@/components/manabi/AdultZone";
import { EigoText, Hanasu, Kiku, Mane } from "@/components/manabi/Eigo";
import { Illust } from "@/components/manabi/Illust";
import UnitEnd from "@/components/manabi/UnitEnd";
import UnitFlow, { type Stage } from "@/components/manabi/UnitFlow";
import Who from "@/components/manabi/Who";
import { bun, plain } from "@/components/manabi/bun";
import { EIGO, eigoScene } from "@/lib/manabi/eigo";
import { EigoAdult } from "../adult";
import "../eigo.css";

/* えいごで はなそう の 1場面(/manabi/eigo/[slug])。きく → いってみよう → はなそう → おしまい の 1本道 */

export const dynamicParams = false;

export function generateStaticParams() {
  return EIGO.map((s) => ({ slug: s.slug }));
}

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const s = eigoScene((await params).slug);
  if (!s) return {};
  return manabiMeta({ title: `${s.en} ${s.title}｜小学生の英会話練習`, description: `「${s.point.en}」を、聞いて、まねして、相手と話して身につける英会話の場面練習。小学${s.meyasu}年生ごろから。日野原市の無料Web教材。`, path: `/manabi/eigo/${s.slug}` });
}

export default async function EigoScenePage({ params }: { params: Params }) {
  const s = eigoScene((await params).slug);
  if (!s) notFound();
  const kids = s.meyasu <= 2;
  const i = EIGO.indexOf(s);
  const prev = EIGO[i - 1];
  const next = EIGO[i + 1];

  const stages: Stage[] = [
    {
      id: "hajime",
      label: "ばめん",
      node: (
        <section className="mx-sec mx-kids">
          <div className="mn-say">
            <span className="who"><Who name="noppy" face="think" /><small>のっぴー</small></span>
            <p>{bun(s.hook)}</p>
          </div>
          <div className="eg-point">
            <span className="eg-point-ic"><Illust name={s.icon} size={56} /></span>
            <div>
              <small>{bun(kids ? "きょう いえるように なる ことば" : "今日{きょう}言{い}えるようになる言葉{ことば}")}</small>
              <p className="eg-point-en" lang="en">{s.point.en}</p>
              <p className="eg-point-ja">{bun(s.point.ja)}</p>
            </div>
          </div>
          <p className="mn-cap">{bun(kids ? `${s.place}、${s.partner.name} と はなすよ。` : `${s.place}、${s.partner.name}と話{はな}すよ。`)}</p>
        </section>
      ),
    },
    { id: "kiku", label: "きく", node: <section className="mx-sec mx-kids"><Kiku s={s} /></section> },
    { id: "mane", label: "いってみよう", own: true, node: <section className="mx-sec mx-kids"><Mane s={s} /></section> },
    { id: "hanasu", label: "はなそう", own: true, node: <section className="mx-sec mx-kids"><Hanasu s={s} /></section> },
    {
      id: "owari",
      label: "おしまい",
      end: true,
      node: (
        <UnitEnd
          word="ばめん"
          tocLabel="ばめんの いちらん"
          id={`eigo/${s.slug}`}
          path={`/manabi/eigo/${s.slug}`}
          label={`えいごで はなそう ${s.en}`}
          hasPractice={false}
          toc="/manabi/eigo"
          prev={prev ? { href: `/manabi/eigo/${prev.slug}`, title: <>{prev.en} {prev.title}</> } : undefined}
          next={next ? { href: `/manabi/eigo/${next.slug}`, title: <>{next.en} {next.title}</> } : undefined}
          up={{ href: "/manabi/eigo", title: "ばめんの いちらんへ" }}
        />
      ),
    },
  ];

  return (
    <main className={`mx-s-gaikoku${kids ? "" : " mx-kanji"}`} data-g={s.meyasu}>
      <section className="mx-hero mx-unit-hero">
        <div className="mx-hero-shape a" />
        <div className="mx-hero-shape b" />
        <div className="mx-wrap">
          <nav className="mx-crumb">
            <Link href="/manabi">まなび</Link><span>›</span>
            <Link href="/manabi/eigo">えいごで はなそう</Link><span>›</span>
            <span>{s.title}</span>
          </nav>
          <span className="mx-chip glass mx-in">めやす {s.meyasu}ねん〜</span>
          <h1 className="mx-in" style={{ ["--i" as string]: 1 }}><span lang="en">{s.en}</span> <small className="eg-h1-ja">{s.title}</small></h1>
        </div>
      </section>

      <div className="mx-wrap">
        <EigoText s={s}>
          <UnitFlow stages={stages} />
        </EigoText>

        <AdultZone>
          <AdultBlock title="この場面のポイント">
            <p>{s.home}</p>
            <p className="mx-adult-aim"><b>ねらい</b>「{s.point.en}」({plain(s.point.ja)})を、{plain(s.place)}の場面で、相手に向かって口に出して使えるようにする。</p>
          </AdultBlock>
          <AdultMore title="AIとの会話・声・記録の扱い">
            <EigoAdult />
          </AdultMore>
        </AdultZone>
      </div>
    </main>
  );
}
