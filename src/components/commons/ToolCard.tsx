import Link from "next/link";
import Icon from "@/components/commons/Icon";
import { AUDIENCE_LABEL, commonsCategory, type CommonsTool } from "@/lib/commons";

export default function ToolCard({ t, i = 0 }: { t: CommonsTool; i?: number }) {
  const cat = commonsCategory(t.category);
  return (
    <Link href={`/commons/${t.slug}`} className="cm-toolcard" data-reveal style={{ "--i": i } as React.CSSProperties}>
      <div className="cm-toolcard__top">
        <span className={`cm-icon-tile cm-tone-${t.tone}`}><Icon name={t.icon} /></span>
        <span className="cm-badges" style={{ justifyContent: "flex-end" }}>
          {t.isNew && <span className="cm-badge cm-badge--sun"><Icon name="sparkle" />新しく公開</span>}
          {t.maker === "advisor" && <span className="cm-badge">提携外部サービス</span>}
        </span>
      </div>
      <div>
        <div className="cm-toolcard__cat">{cat.title}・{t.audience.map((a) => AUDIENCE_LABEL[a]).join("・")}向け</div>
        <div className="cm-toolcard__title">{t.title}</div>
        <p className="cm-toolcard__catch">{t.catch}</p>
      </div>
      <p className="cm-toolcard__desc">{t.desc}</p>
      <div className="cm-toolcard__foot">
        <span>{t.who}</span>
        <span className="cm-toolcard__go">使う<Icon name="arrow" /></span>
      </div>
    </Link>
  );
}
