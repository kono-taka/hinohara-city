// 「制度のしくみ」の読みものの部品。見出し・目次・節・表・ツールへの案内
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import Icon from "@/components/commons/Icon";
import FaqJsonLd from "@/components/FaqJsonLd";
import { Faq } from "@/components/commons/ToolParts";
import { COMMONS, commonsTool } from "@/lib/commons";
import { guidePath, guidesForTool, type Guide } from "@/lib/commons-guides";
import { ADVISOR } from "@/lib/advisor";

export type GuideSectionDef = { id: string; title: string };

export function GuideHead({ guide, lead, sections }: { guide: Guide; lead: ReactNode; sections: GuideSectionDef[] }) {
  const url = `${COMMONS.origin}${guidePath(guide.slug)}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: guide.title,
      description: guide.desc,
      inLanguage: "ja",
      dateModified: guide.updatedIso,
      mainEntityOfPage: url,
      author: { "@type": "GovernmentOrganization", name: "日野原市" },
      publisher: { "@type": "GovernmentOrganization", name: "日野原市", url: COMMONS.origin },
      keywords: guide.keywords.join(","),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: COMMONS.name, item: `${COMMONS.origin}${COMMONS.base}` },
        { "@type": "ListItem", position: 2, name: "制度のしくみ", item: `${COMMONS.origin}/commons/shikumi` },
        { "@type": "ListItem", position: 3, name: guide.title, item: url },
      ],
    },
  ];
  return (
    <div className="cm-toolhead cm-guidehead">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/commons/shikumi" className="cm-crumb-back" data-enter style={{ "--i": 0 } as CSSProperties}>
        <Icon name="arrow" />制度のしくみ
      </Link>
      <nav className="cm-crumb" aria-label="現在の場所" data-enter style={{ "--i": 0 } as CSSProperties}>
        <Link href="/commons">ひのはらコモンズ</Link>
        <span aria-hidden="true">/</span>
        <Link href="/commons/shikumi">制度のしくみ</Link>
        <span aria-hidden="true">/</span>
        <span>{guide.short}</span>
      </nav>
      <div className="cm-toolhead__row" data-enter style={{ "--i": 1 } as CSSProperties}>
        <span className={`cm-icon-tile cm-icon-tile--lg cm-tone-${guide.tone}`}><Icon name={guide.icon} /></span>
        <h1>{guide.title}</h1>
      </div>
      <p className="cm-lead" data-enter style={{ "--i": 2 } as CSSProperties}>{lead}</p>
      <p className="cm-guide-meta" data-enter style={{ "--i": 3 } as CSSProperties}>
        <span>更新：{guide.updated}</span><span>令和8年の制度にもとづいています</span>
      </p>
      <nav className="cm-toc" aria-label="このページの目次" data-enter style={{ "--i": 4 } as CSSProperties}>
        <div className="cm-toc__title">このページの目次</div>
        <ol>
          {sections.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.title}</a></li>)}
        </ol>
      </nav>
    </div>
  );
}

export function GuideSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className="cm-guide-sec" id={id} aria-labelledby={`${id}-h`}>
      <h2 className="cm-h2" id={`${id}-h`} data-reveal>{title}</h2>
      <div className="cm-prose" data-reveal>{children}</div>
    </section>
  );
}

/** 横にはみ出す表は、表だけ横に動かせるようにする */
export function GuideTable({ caption, head, rows, note }: { caption: string; head: string[]; rows: (string | number)[][]; note?: ReactNode }) {
  return (
    <figure className="cm-guide-table">
      <figcaption>{caption}</figcaption>
      <div className="cm-guide-table__scroll" tabIndex={0} role="region" aria-label={caption}>
        <table className="cm-table">
          <thead><tr>{head.map((h, i) => <th key={h} scope="col" className={i > 0 ? "num" : undefined}>{h}</th>)}</tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={String(r[0])}>
                {r.map((c, i) => i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i} className="num">{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note && <p className="cm-guide-table__note">{note}</p>}
    </figure>
  );
}

/** 読みものから、計算できるツールへ */
export function ToolCta({ slug, text }: { slug: string; text: ReactNode }) {
  const t = commonsTool(slug);
  return (
    <Link href={`/commons/${t.slug}`} className="cm-tool-cta" data-reveal>
      <span className={`cm-icon-tile cm-tone-${t.tone}`}><Icon name={t.icon} /></span>
      <span className="cm-tool-cta__text"><small>計算してみる</small><b>{t.title}</b><span>{text}</span></span>
      <Icon name="arrow" className="cm-tool-cta__go" />
    </Link>
  );
}

/** 読みものの終わり: よくあるご質問・相談先・出どころ・制作 */
export function GuideFoot({ guide, faqs, sources, consult = "税務署・年金事務所・市役所の窓口や、税理士などの専門家" }: { guide: Guide; faqs: { q: string; a: string }[]; sources: { label: string; url: string }[]; consult?: string }) {
  return (
    <>
      <FaqJsonLd items={faqs} />
      <Faq items={faqs} />
      <section className="cm-section" style={{ paddingTop: 56 }}>
        <div className="cm-callout" data-reveal>
          <div className="cm-callout__title">このページについて</div>
          制度の大まかなしくみを説明したものです。ご自身の場合にどうなるかは、{consult}にご相談ください。
        </div>
        <div className="cm-guide-src" data-reveal>
          <div className="cm-guide-src__title">出どころ</div>
          <ul>{sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}<Icon name="external" /></a></li>)}</ul>
        </div>
        <div className="cm-credit">
          <span>作成：日野原市　監修：<a href={ADVISOR.url} target="_blank" rel="noopener noreferrer">{ADVISOR.name}</a></span>
          <span>更新：{guide.updated}</span>
        </div>
      </section>
    </>
  );
}

/** ツールのページから、そのツールの制度の読みものへ */
export function GuideLinks({ tool }: { tool: string }) {
  const gs = guidesForTool(tool);
  if (gs.length === 0) return null;
  return (
    <div className="cm-guide-links" data-reveal>
      {gs.map((g) => (
        <Link key={g.slug} href={guidePath(g.slug)} className="cm-guide-link">
          <Icon name="book" />
          <span><small>もっとくわしく</small><b>{g.title}</b></span>
          <Icon name="arrow" className="cm-guide-link__go" />
        </Link>
      ))}
    </div>
  );
}
