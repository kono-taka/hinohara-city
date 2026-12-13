// 制度のしくみの図解。流れのあるものは矢印のフロー図で、内訳は積み上げの帯で見せる（12/13 たか「図解して説明しよう」）。
// 図には、本文で説明したことばだけを書く（新しいことばは1つずつ）。数字は計算ライブラリから渡す。
import type { CSSProperties, ReactNode } from "react";
import Icon, { type IconName } from "@/components/commons/Icon";

export type FlowItem = { label: string; value?: string; note?: ReactNode; op?: "minus" | "times" | "plus"; strong?: boolean; icon?: IconName };

/** 上から下へ、1段ずつ進むフロー図。op で「−」「×」の矢印にする */
export function FlowDown({ caption, items }: { caption: string; items: FlowItem[] }) {
  return (
    <figure className="cm-zflow" data-reveal>
      <figcaption>{caption}</figcaption>
      <ol>
        {items.map((it, i) => (
          <li key={i} className={it.strong ? "is-strong" : undefined} style={{ "--i": i } as CSSProperties}>
            {i > 0 && (
              <span className="cm-zflow__arrow" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 4v15M6 13l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                {it.op && <b>{it.op === "minus" ? "引く" : it.op === "times" ? "かける" : "足す"}</b>}
              </span>
            )}
            <div className="cm-zflow__box">
              {it.icon && <span className="cm-zflow__icon"><Icon name={it.icon} /></span>}
              <span className="cm-zflow__label">{it.label}{it.note && <small>{it.note}</small>}</span>
              {it.value && <span className="cm-zflow__value">{it.value}</span>}
            </div>
          </li>
        ))}
      </ol>
    </figure>
  );
}

/** 横の帯を縦に並べ、額面から手取りまでの減り方を見せる（滝の図）。start は帯の左はし */
export function Waterfall({ caption, total, parts, unit = "円" }: {
  caption: string; total: number; unit?: string;
  parts: { label: string; value: number; start: number; color: string; strong?: boolean }[];
}) {
  return (
    <figure className="cm-zfall" data-reveal>
      <figcaption>{caption}</figcaption>
      <ul>
        {parts.map((p, i) => {
          const style = { "--l": `${(p.start / total) * 100}%`, "--w": `${(p.value / total) * 100}%`, "--c": p.color, "--i": i } as CSSProperties;
          return (
            <li key={p.label} className={p.strong ? "is-strong" : undefined}>
              <span className="cm-zfall__label">{p.label}</span>
              <span className="cm-zfall__track"><i style={style} /></span>
              <span className="cm-zfall__value">{p.value.toLocaleString("ja-JP")}{unit}</span>
            </li>
          );
        })}
      </ul>
    </figure>
  );
}

/** 時間の流れ（いつ何が起こるか） */
export function Timeline({ caption, items }: { caption: string; items: { when: string; label: ReactNode; strong?: boolean }[] }) {
  return (
    <figure className="cm-ztime" data-reveal>
      <figcaption>{caption}</figcaption>
      <ol>
        {items.map((it, i) => (
          <li key={i} className={it.strong ? "is-strong" : undefined} style={{ "--i": i } as CSSProperties}>
            <span className="cm-ztime__when">{it.when}</span>
            <span className="cm-ztime__dot" aria-hidden="true" />
            <span className="cm-ztime__label">{it.label}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

/** 相続人の順番。配偶者はいつも、ほかは1→2→3の順で、先の人がいれば後の人は相続人にならない */
export function HeirOrder() {
  const rows = [
    { n: "1", who: "子", sub: "子が先に亡くなっていれば孫", share: "配偶者 1/2・子 1/2" },
    { n: "2", who: "親", sub: "子も孫もいないとき", share: "配偶者 2/3・親 1/3" },
    { n: "3", who: "兄弟姉妹", sub: "子も親もいないとき", share: "配偶者 3/4・兄弟姉妹 1/4" },
  ];
  return (
    <figure className="cm-zheir" data-reveal>
      <figcaption>だれが相続人になるか（と、受け継ぐ割合の目安）</figcaption>
      <div className="cm-zheir__spouse"><Icon name="people" /><b>配偶者</b><span>いつも相続人</span></div>
      <ol>
        {rows.map((r, i) => (
          <li key={r.n} style={{ "--i": i } as CSSProperties}>
            <span className="cm-zheir__n">{r.n}</span>
            <span className="cm-zheir__who"><b>{r.who}</b><small>{r.sub}</small></span>
            <span className="cm-zheir__share">{r.share}</span>
          </li>
        ))}
      </ol>
      <p className="cm-zheir__note">上の順番に1人でもいれば、下の順番の人は相続人になりません。</p>
    </figure>
  );
}
