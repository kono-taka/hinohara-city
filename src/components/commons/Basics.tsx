// 制度のきほん。ツールの前提になる制度を、図と3つの段落でやさしく説明する
import type { CSSProperties, ReactNode } from "react";
import Icon, { type IconName } from "@/components/commons/Icon";

export type BasicStep = { icon: IconName; title: string; body: ReactNode };

export default function Basics({ title, lead, figure, steps, note, eyebrow = "制度のきほん" }: {
  eyebrow?: string; title: string; lead: ReactNode; figure?: ReactNode; steps: BasicStep[]; note?: ReactNode;
}) {
  return (
    <section className="cm-section cm-basics" style={{ paddingTop: 72 }}>
      <div className="cm-section__head" data-reveal>
        <span className="cm-eyebrow">{eyebrow}</span>
        <h2 className="cm-h2">{title}</h2>
        <p className="cm-lead">{lead}</p>
      </div>
      {figure && <div className="cm-basics__figure" data-reveal>{figure}</div>}
      <ol className="cm-basics__steps">
        {steps.map((s, i) => (
          <li key={s.title} data-reveal style={{ "--i": i } as CSSProperties}>
            <span className="cm-basics__num">{i + 1}</span>
            <span className="cm-icon-tile cm-icon-tile--sm"><Icon name={s.icon} /></span>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
          </li>
        ))}
      </ol>
      {note && <div className="cm-callout" style={{ marginTop: 24 }} data-reveal>{note}</div>}
    </section>
  );
}

/** 横に積んだ帯の図。合計を1本の帯で見せ、内訳を色分けする */
export function StackBar({ caption, total, parts }: {
  caption: string; total: string; parts: { label: string; value: string; ratio: number; color: string }[];
}) {
  return (
    <figure className="cm-stack">
      <figcaption><span>{caption}</span><b>{total}</b></figcaption>
      <div className="cm-stack__bar">
        {parts.map((p) => <i key={p.label} style={{ "--w": `${p.ratio * 100}%`, "--c": p.color } as CSSProperties} />)}
      </div>
      <ul className="cm-stack__legend">
        {parts.map((p) => <li key={p.label}><i style={{ background: p.color }} />{p.label}<b>{p.value}</b></li>)}
      </ul>
    </figure>
  );
}

/** 「A → B → C」の流れの図 */
export function Flow({ items }: { items: { label: string; sub?: string; strong?: boolean }[] }) {
  return (
    <div className="cm-flow" role="list">
      {items.map((it, i) => (
        <div key={i} role="listitem" className={`cm-flow__item${it.strong ? " is-strong" : ""}`}>
          <b>{it.label}</b>
          {it.sub && <small>{it.sub}</small>}
        </div>
      ))}
    </div>
  );
}
