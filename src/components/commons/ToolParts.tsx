// ツールのページで使う共通の部品（頭・よくある質問・制作の表記）
import Link from "next/link";
import Icon from "@/components/commons/Icon";
import { COMMONS, categoryPath, commonsCategory, makerLabel, toolUrl, toolsIn, type CommonsTool } from "@/lib/commons";
import { ADVISOR } from "@/lib/advisor";

/** 検索エンジン向けの説明（無料のウェブアプリであること・パンくず） */
function ToolJsonLd({ tool }: { tool: CommonsTool }) {
  const cat = commonsCategory(tool.category);
  const app = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: tool.title,
    description: tool.desc,
    url: toolUrl(tool.slug),
    applicationCategory: tool.audience.includes("business") ? "BusinessApplication" : "FinanceApplication",
    operatingSystem: "Web",
    inLanguage: "ja",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "JPY" },
    keywords: tool.keywords.join(","),
    publisher: { "@type": "GovernmentOrganization", name: "日野原市", url: COMMONS.origin },
  };
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: COMMONS.name, item: `${COMMONS.origin}${COMMONS.base}` },
      { "@type": "ListItem", position: 2, name: cat.title, item: `${COMMONS.origin}${categoryPath(cat.slug)}` },
      { "@type": "ListItem", position: 3, name: tool.title, item: toolUrl(tool.slug) },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([app, crumbs]) }} />;
}

export function ToolHead({ tool, lead }: { tool: CommonsTool; lead: React.ReactNode }) {
  const cat = commonsCategory(tool.category);
  return (
    <div className="cm-toolhead">
      <ToolJsonLd tool={tool} />
      {/* スマートフォンでは、戻り先だけを短く出す */}
      <Link href={categoryPath(cat.slug)} className="cm-crumb-back" data-enter style={{ "--i": 0 } as React.CSSProperties}>
        <Icon name="arrow" />{cat.title}のツール
      </Link>
      <nav className="cm-crumb" aria-label="現在の場所" data-enter style={{ "--i": 0 } as React.CSSProperties}>
        <Link href="/commons">ひのはらコモンズ</Link>
        <span aria-hidden="true">/</span>
        <Link href={categoryPath(cat.slug)}>{cat.title}</Link>
        <span aria-hidden="true">/</span>
        <span>{tool.title}</span>
      </nav>
      <div className="cm-toolhead__row" data-enter style={{ "--i": 1 } as React.CSSProperties}>
        <span className={`cm-icon-tile cm-icon-tile--lg cm-tone-${tool.tone}`}><Icon name={tool.icon} /></span>
        <div>
          {/* 長いカタカナ語は途中で折れないので、スマートフォンでは1行に収まる大きさにする */}
          <h1 className={/[ァ-ヶー]{11,}/.test(tool.title) ? "is-longword" : undefined}>{tool.title}</h1>
        </div>
      </div>
      <p className="cm-lead" data-enter style={{ "--i": 2 } as React.CSSProperties}>{lead}</p>
      <div className="cm-badges" data-enter style={{ "--i": 3 } as React.CSSProperties}>
        <span className="cm-badge cm-badge--line"><Icon name="tag" />無料</span>
        <span className="cm-badge cm-badge--line"><Icon name="bolt" />登録不要</span>
        <span className="cm-badge cm-badge--line"><Icon name="lock" />入力は端末の中だけ</span>
        <span className="cm-badge cm-badge--line"><Icon name="people" />市外の方も使えます</span>
      </div>
    </div>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <section className="cm-section" style={{ paddingTop: 72 }}>
      <div className="cm-section__head" data-reveal>
        <span className="cm-eyebrow">お問い合わせの前に</span>
        <h2 className="cm-h2">よくあるご質問</h2>
      </div>
      <div className="cm-faq" data-reveal>
        {items.map(({ q, a }) => (
          <details key={q}>
            <summary>{q}</summary>
            <div>{a}</div>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Credit({ tool, updated }: { tool: CommonsTool; updated: string }) {
  return (
    <div className="cm-credit">
      <span>{tool.maker === "city" ? <>制作：日野原市　監修：<a href={ADVISOR.url} target="_blank" rel="noopener noreferrer">{ADVISOR.name}</a></> : makerLabel(tool)}</span>
      <span>更新：{updated}</span>
    </div>
  );
}

/** 同じカテゴリーのほかのツール（使い終わったあとに、つぎのツールへ移れるように） */
export function Related({ tool }: { tool: CommonsTool }) {
  const cat = commonsCategory(tool.category);
  const others = toolsIn(cat.slug).filter((t) => t.slug !== tool.slug);
  if (others.length === 0) return null;
  return (
    <section className="cm-section cm-related" style={{ paddingTop: 56 }} aria-labelledby="related-title">
      <div className="cm-section__head" data-reveal>
        <span className="cm-eyebrow">つづけて使えるツール</span>
        <h2 className="cm-h2" id="related-title">{cat.title}のほかのツール</h2>
      </div>
      <ul className="cm-related__list" data-reveal>
        {others.map((t) => (
          <li key={t.slug}>
            <Link href={`/commons/${t.slug}`}>
              <span className={`cm-icon-tile cm-tone-${t.tone}`}><Icon name={t.icon} /></span>
              <span className="cm-related__text"><b>{t.title}</b><small>{t.catch}</small></span>
              <Icon name="arrow" className="cm-related__go" />
            </Link>
          </li>
        ))}
      </ul>
      <p className="cm-related__more" data-reveal>
        <Link href="/commons#tools">ほかのツールを見る<Icon name="arrow" /></Link>
      </p>
    </section>
  );
}
