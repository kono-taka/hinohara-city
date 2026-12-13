// ツールのページの共通の骨組み（見出し → ツール → ほかのツール → 制度のきほん → 制度のしくみ → 会話 → よくある質問 → 結果について）
import type { ReactNode } from "react";
import FaqJsonLd from "@/components/FaqJsonLd";
import { ToolHead, Faq, Credit, Related } from "@/components/commons/ToolParts";
import Basics, { type BasicStep } from "@/components/commons/Basics";
import Talk from "@/components/commons/Talk";
import { GuideLinks } from "@/components/commons/Guide";
import type { CommonsTool } from "@/lib/commons";

export default function ToolPage({ tool, lead, children, basics, faqs, about, updated }: {
  tool: CommonsTool;
  lead: ReactNode;
  children: ReactNode;
  basics: { title: string; lead: ReactNode; figure?: ReactNode; steps: BasicStep[]; note?: ReactNode };
  faqs: { q: string; a: string }[];
  about: ReactNode;
  updated: string;
}) {
  return (
    <main className="cm-container">
      <FaqJsonLd items={faqs} />
      <ToolHead tool={tool} lead={lead} />
      {children}
      <Related tool={tool} />
      <Basics {...basics} />
      <GuideLinks tool={tool.slug} />
      <Talk id={tool.slug} />
      <Faq items={faqs} />
      <section className="cm-section" style={{ paddingTop: 56 }}>
        <div className="cm-callout" data-reveal>
          <div className="cm-callout__title">結果について</div>
          {about}
        </div>
        <Credit tool={tool} updated={updated} />
      </section>
    </main>
  );
}
