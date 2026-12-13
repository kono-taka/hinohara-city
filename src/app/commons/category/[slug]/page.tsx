import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/commons/Icon";
import ToolCard from "@/components/commons/ToolCard";
import { AUDIENCE_LABEL, COMMONS, UPCOMING, categoryPath, toolUrl, toolsIn, visibleCategories } from "@/lib/commons";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return visibleCategories().map((c) => ({ slug: c.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = visibleCategories().find((x) => x.slug === slug);
  if (!c) return {};
  const names = toolsIn(c.slug).map((t) => t.title).join("・");
  return {
    title: `${c.title}のツール（無料・登録不要）`,
    description: `${c.lead}${names ? `（${names}）` : ""} 日野原市の無料ウェブツール「${COMMONS.name}」。`,
    alternates: { canonical: categoryPath(c.slug) },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const c = visibleCategories().find((x) => x.slug === slug);
  if (!c) notFound();
  const tools = toolsIn(c.slug);
  const soon = UPCOMING.filter((u) => u.category === c.slug);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: `${c.title}のツール`,
      description: c.lead,
      url: `${COMMONS.origin}${categoryPath(c.slug)}`,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: tools.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.title, url: toolUrl(t.slug) })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: COMMONS.name, item: `${COMMONS.origin}${COMMONS.base}` },
        { "@type": "ListItem", position: 2, name: c.title, item: `${COMMONS.origin}${categoryPath(c.slug)}` },
      ],
    },
  ];
  return (
    <main className="cm-container">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="cm-toolhead">
        <nav className="cm-crumb" aria-label="現在の場所" data-enter>
          <Link href="/commons">ひのはらコモンズ</Link><span aria-hidden="true">/</span><span>{c.title}</span>
        </nav>
        <div className="cm-toolhead__row" data-enter style={{ "--i": 1 } as React.CSSProperties}>
          <span className={`cm-icon-tile cm-icon-tile--lg cm-tone-${c.tone}`}><Icon name={c.icon} /></span>
          <h1>{c.title}</h1>
        </div>
        <p className="cm-lead" data-enter style={{ "--i": 2 } as React.CSSProperties}>{c.lead}</p>
        <nav className="cm-catnav" aria-label="カテゴリー" data-enter style={{ "--i": 3 } as React.CSSProperties}>
          {visibleCategories().map((x) => (
            <Link key={x.slug} href={categoryPath(x.slug)} aria-current={x.slug === c.slug ? "page" : undefined}>
              <Icon name={x.icon} />{x.title}
            </Link>
          ))}
        </nav>
      </div>

      {tools.length > 0 ? (
        <div className="cm-tools">{tools.map((t, i) => <ToolCard key={t.slug} t={t} i={i} />)}</div>
      ) : (
        <div className="cm-callout" data-reveal>このカテゴリーのツールは準備中です。</div>
      )}

      {soon.length > 0 && (
        <>
          <div className="cm-soon-title" data-reveal>準備中のツール</div>
          <div className="cm-soon" data-reveal>
            {soon.map((u) => (
              <div key={u.title}>
                <span className={`cm-icon-tile cm-icon-tile--sm cm-tone-${c.tone}`}><Icon name={c.icon} /></span>
                <div><b>{u.title}</b><p>{u.desc}（{u.audience.map((a) => AUDIENCE_LABEL[a]).join("・")}向け）</p></div>
              </div>
            ))}
          </div>
        </>
      )}
    </main>
  );
}
