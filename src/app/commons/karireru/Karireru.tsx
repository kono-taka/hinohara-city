"use client";
import { ManField, man, useStored } from "@/components/commons/Fields";
import { NumField, parseNum } from "@/components/commons/NumField";
import { parseMan } from "@/lib/tax";
import { borrowable } from "@/lib/kurashi-money";

type V = { income: string; rate: string; years: string; other: string };

export default function Karireru() {
  const [v, setV] = useStored<V>("hinohara-karireru-v1", { income: "", rate: "1", years: "35", other: "" });
  const set = <K extends keyof V>(k: K, val: V[K]) => setV((p) => ({ ...p, [k]: val }));
  const income = parseMan(v.income);
  const years = Math.min(50, Math.round(parseNum(v.years)));
  const rate = Math.min(20, parseNum(v.rate));
  const other = parseMan(v.other);
  const b = income > 0 && years > 0 ? borrowable(income, rate, years, other) : null;
  const rows = b ? [
    { key: "safe", title: "年収の20%を返済にあてる場合", sub: "", ...b.safe },
    { key: "normal", title: "年収の25%を返済にあてる場合", sub: "", ...b.normal },
    { key: "max", title: "フラット35の基準で、上限にあたる額", sub: `年収の${Math.round(b.max.ratio * 100)}%。審査では高めの金利で見るので、実際はこれより少なくなることがあります`, ...b.max },
  ] : [];
  return (
    <div className="cm-app"><div className="cm-tool">
      <div className="cm-tool__form">
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">年収と条件</h2></div>
          <div className="cm-card__body">
            <ManField label="年収（額面）" note="共働きで2人で借りる場合は、2人の合計" value={v.income} placeholder="例 500" onChange={(x) => set("income", x)} />
            <details className="cm-collapse" style={{ marginTop: 20 }}>
              <summary>条件を変える（いまは 金利{rate}%・{years}年{other > 0 ? `・ほかの返済 月${man(other)}` : ""}）</summary>
              <div className="cm-collapse__body">
                <NumField label="金利（年）" unit="%" value={v.rate} onChange={(x) => set("rate", x)} />
                <NumField label="返す年数" unit="年" value={v.years} onChange={(x) => set("years", x)} />
                <ManField label="ほかの借り入れの返済（毎月）" note="車のローンなど。2万円なら「2」。なければ空のまま" value={v.other} onChange={(x) => set("other", x)} />
              </div>
            </details>
          </div>
        </section>
      </div>
      <div className="cm-tool__preview">
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">借りられる額の目安</h2></div>
          <div className="cm-card__body">
            {!b ? (
              <p className="cm-note">年収を入れると、ここに借りられる額の目安が出ます。たとえば「500」と入れてみてください。</p>
            ) : (
              <>
                <div className="cm-answer" aria-live="polite">
                  <div className="cm-answer__label">年収の25%を返済にあてる場合</div>
                  <div key={b.normal.principal} className="cm-answer__value cm-tick">約{man(Math.floor(b.normal.principal / 100_000) * 100_000)}</div>
                  <div className="cm-answer__sub">毎月の返済は <b>{man(b.normal.monthly)}</b> です。</div>
                </div>
                {rows.map((r) => (
                  <div className="cm-breakdown" key={r.key}>
                    <div className="cm-breakdown__row">
                      <span className="cm-breakdown__name">{r.title}<small style={{ display: "block", fontWeight: 400, fontSize: 12.5, color: "var(--cm-ink-3)" }}>{r.sub ? `${r.sub}。` : ""}毎月{man(r.monthly)}</small></span>
                      <span />
                      <b>約{man(Math.floor(r.principal / 100_000) * 100_000)}</b>
                    </div>
                  </div>
                ))}
                <div className="cm-callout cm-callout--accent" style={{ marginTop: 16 }}>
                  <div className="cm-callout__title">借りられる額と、返せる額は違います</div>
                  金融機関が貸してくれる額は、返せる額とは限りません。子どもの教育費や車の買い替えなど、これからの出費も並べて考えます。このツールでは、年収の20%・25%・金融機関の上限の3つで比べています。
                </div>
              </>
            )}
          </div>
        </section>
        <p className="cm-note" style={{ marginTop: 12 }}>毎月同じ額を返す（元利均等）、金利が変わらない場合の目安です。金融機関の審査では、実際より高い金利で計算することが多く、借りられる額はこれより少なくなることがあります。</p>
      </div>
    </div></div>
  );
}
