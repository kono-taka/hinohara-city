// ツールのページで使う共通の部品（頭・よくある質問・制作の表記）
import Link from "next/link";
import Icon from "@/components/commons/Icon";
import { makerLabel, type CommonsTool } from "@/lib/commons";
import { ADVISOR } from "@/lib/advisor";

export function ToolHead({ tool, lead }: { tool: CommonsTool; lead: React.ReactNode }) {
  return (
    <div className="cm-toolhead">
      <nav className="cm-crumb" aria-label="現在の場所" data-enter style={{ "--i": 0 } as React.CSSProperties}>
        <Link href="/commons">ひのはらコモンズ</Link>
        <span aria-hidden="true">/</span>
        <span>{tool.title}</span>
      </nav>
      <div className="cm-toolhead__row" data-enter style={{ "--i": 1 } as React.CSSProperties}>
        <span className={`cm-icon-tile cm-icon-tile--lg cm-tone-${tool.tone}`}><Icon name={tool.icon} /></span>
        <div>
          <h1>{tool.title}</h1>
        </div>
      </div>
      <p className="cm-lead" data-enter style={{ "--i": 2 } as React.CSSProperties}>{lead}</p>
      <div className="cm-badges" data-enter style={{ "--i": 3 } as React.CSSProperties}>
        <span className="cm-badge cm-badge--line"><Icon name="tag" />無料</span>
        <span className="cm-badge cm-badge--line"><Icon name="bolt" />登録不要</span>
        <span className="cm-badge cm-badge--line"><Icon name="lock" />入力は端末の中だけ</span>
        <span className="cm-badge cm-badge--line"><Icon name="people" />だれでも使えます</span>
      </div>
    </div>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <section className="cm-section" style={{ paddingTop: 72 }}>
      <div className="cm-section__head" data-reveal>
        <span className="cm-eyebrow">FAQ</span>
        <h2 className="cm-h2">よくある質問</h2>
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
