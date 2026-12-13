import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import PageInfo from "@/components/PageInfo";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import Figure from "@/components/manabi/Figure";
import Practice from "@/components/manabi/Practice";
import GameBox from "@/components/manabi/Games";
import { sansu1, findUnit } from "@/lib/manabi/sansu1";
import type { Block } from "@/lib/manabi/types";
import "../../manabi.css";

export function generateStaticParams() {
  return sansu1.units.map((u) => ({ unit: u.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ unit: string }> }): Promise<Metadata> {
  const { unit } = await params;
  const u = findUnit(unit);
  if (!u) return {};
  return { title: `${u.title}（1ねん さんすう ${u.no}）｜ひのはら まなび`, description: u.aim };
}

function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.t) {
          case "p": return <p key={i}>{b.text}</p>;
          case "key": return <div key={i} className="mn-key">{b.text}</div>;
          case "eq": return <div key={i} className="mn-eq">{b.text}</div>;
          case "fig":
            return (
              <div key={i}>
                <div className="mn-fig"><Figure fig={b.fig} /></div>
                {b.caption && <p className="mn-cap">{b.caption}</p>}
              </div>
            );
        }
      })}
    </>
  );
}

export default async function UnitPage({ params }: { params: Promise<{ unit: string }> }) {
  const { unit } = await params;
  const u = findUnit(unit);
  if (!u) notFound();
  const units = sansu1.units;
  const idx = units.indexOf(u);
  const prev = units[idx - 1];
  const next = units[idx + 1];

  return (
    <>
      <BreadcrumbJsonLd items={[
        { name: "トップ", href: "/" },
        { name: "ひのはら まなび", href: "/manabi" },
        { name: "1ねん さんすう", href: "/manabi/sansu1" },
        { name: u.title },
      ]} />
      <SiteHeader current="/kyoiku" />
      <div className="main-container">
        <main className="main-content mn mn-unit" style={{ maxWidth: 860 }}>
          <div className="breadcrumb">
            <Link href="/">トップ</Link><span>›</span>
            <Link href="/manabi">ひのはら まなび</Link><span>›</span>
            <Link href="/manabi/sansu1">1ねん さんすう</Link><span>›</span>
            <span>{u.title}</span>
          </div>
          <p style={{ margin: "8px 0 0" }}><span className="mn-badge">1ねん さんすう {u.no}</span></p>
          <h1 className="page-title">{u.title}</h1>

          <section className="mn-sec mn-kids">
            <h2>かんがえよう</h2>
            <Blocks blocks={u.intro} />
          </section>

          <section className="mn-sec mn-kids">
            <h2>わかったこと</h2>
            <Blocks blocks={u.learn} />
          </section>

          {u.game && (
            <section className="mn-sec mn-kids">
              <h2>あそんで まなぶ: {u.game.title}</h2>
              <GameBox game={u.game.game} />
            </section>
          )}

          <section className="mn-sec mn-kids">
            <h2>れんしゅう</h2>
            <Practice items={u.practice} figs={u.practice.map((ex, i) => (ex.fig ? <Figure key={i} fig={ex.fig} /> : null))} />
          </section>

          {u.think && (
            <section className="mn-sec mn-kids">
              <h2>なぜ? を かんがえよう</h2>
              <ul className="mn-think">
                {u.think.map((q, i) => <li key={i}>{q}</li>)}
              </ul>
              <p className="mn-cap">こたえは 1つじゃ ないよ。おうちの ひとや ともだちと はなして みよう。</p>
            </section>
          )}

          {u.kurashi && (
            <section className="mn-sec">
              <div className="mn-kurashi"><strong>くらしと つながる</strong>{u.kurashi}</div>
            </section>
          )}

          <section className="mn-sec mn-adult">
            <h2>おうちのかたへ</h2>
            <p style={{ margin: "0 0 10px" }}>{u.home}</p>
            <h2>この単元のねらい</h2>
            <p style={{ margin: "0 0 10px" }}>{u.aim}</p>
            <h2>学習指導要領との対応（平成29年告示 算数 第1学年）</h2>
            <ul>
              {u.cs.map((code) => <li key={code}>{sansu1.cs[code]}</li>)}
            </ul>
            <p style={{ margin: "8px 0 0", color: "#666" }}>授業時数のめやす：{u.hours}単位時間</p>
          </section>

          <nav className="mn-nav" aria-label="たんげんの いどう">
            {prev ? <Link href={`/manabi/sansu1/${prev.slug}`}>← {prev.no}. {prev.title}</Link> : <span />}
            <Link href="/manabi/sansu1">もくじ</Link>
            {next ? <Link href={`/manabi/sansu1/${next.slug}`}>{next.no}. {next.title} →</Link> : <span />}
          </nav>

          <PageInfo department="教育委員会 学校教育課" tel="0100-88-1140" updated="令和8年12月13日" />
        </main>
      </div>
      <SiteFooter />
    </>
  );
}
