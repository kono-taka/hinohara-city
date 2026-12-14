import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import Icon from "@/components/commons/Icon";
import { COMMONS } from "@/lib/commons";
import { GUIDES, guidePath } from "@/lib/commons-guides";

const desc = "手取り・ふるさと納税・相続税・老後のお金・教育費など、暮らしのお金にかかわる制度のしくみを、日野原市が順を追って説明します。年収や遺産額ごとの早見表と、計算できる無料ツールもあります。";

export const metadata: Metadata = {
  title: "制度のしくみ（手取り・ふるさと納税・相続税・老後のお金・教育費）",
  description: desc,
  alternates: { canonical: "/commons/shikumi" },
  openGraph: { title: `制度のしくみ｜${COMMONS.name}`, description: desc, url: "/commons/shikumi" },
};

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "制度のしくみ",
    description: desc,
    url: `${COMMONS.origin}/commons/shikumi`,
    hasPart: GUIDES.map((g) => ({ "@type": "Article", headline: g.title, url: `${COMMONS.origin}${guidePath(g.slug)}` })),
  };
  return (
    <main className="cm-container">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="cm-toolhead">
        <nav className="cm-crumb" aria-label="現在の場所" data-enter>
          <Link href="/commons">ひのはらコモンズ</Link><span aria-hidden="true">/</span><span>制度のしくみ</span>
        </nav>
        <div className="cm-toolhead__row" data-enter style={{ "--i": 1 } as CSSProperties}>
          <span className="cm-icon-tile cm-icon-tile--lg cm-tone-life"><Icon name="book" /></span>
          <h1>制度のしくみ</h1>
        </div>
        <p className="cm-lead" data-enter style={{ "--i": 2 } as CSSProperties}>
          税金や保険の制度は、ことばがむずかしく、どこから読めばよいかわかりにくいものです。暮らしのお金にかかわる制度を、ことばを1つずつ説明しながら、順を追ってまとめました。読んだあとに、ご自身の場合を計算できるツールも用意しています。
        </p>
      </div>
      <ul className="cm-guide-list">
        {GUIDES.map((g, i) => (
          <li key={g.slug} data-reveal style={{ "--i": i } as CSSProperties}>
            <Link href={guidePath(g.slug)}>
              <span className={`cm-icon-tile cm-tone-${g.tone}`}><Icon name={g.icon} /></span>
              <span className="cm-guide-list__text"><b>{g.title}</b><small>{g.desc}</small></span>
              <Icon name="arrow" className="cm-related__go" />
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
