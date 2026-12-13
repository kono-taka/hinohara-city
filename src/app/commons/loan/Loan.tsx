"use client";
import { Choice, ManField, man, useStored } from "@/components/commons/Fields";
import { NumField, parseNum } from "@/components/commons/NumField";
import GrowthChart from "@/components/commons/GrowthChart";
import { parseMan } from "@/lib/tax";
import { loan, type Repay } from "@/lib/kurashi-money";

type V = { principal: string; rate: string; years: string; repay: Repay };

export default function Loan() {
  const [v, setV] = useStored<V>("hinohara-loan-v1", { principal: "", rate: "1", years: "35", repay: "ganri" });
  const set = <K extends keyof V>(k: K, val: V[K]) => setV((p) => ({ ...p, [k]: val }));
  const P = parseMan(v.principal);
  const years = Math.min(50, Math.round(parseNum(v.years)));
  const rate = Math.min(20, parseNum(v.rate));
  const r = P > 0 && years > 0 ? loan(P, rate, years, v.repay) : null;
  const other = P > 0 && years > 0 ? loan(P, rate, years, v.repay === "ganri" ? "ganpon" : "ganri") : null;
  return (
    <div className="cm-app"><div className="cm-tool">
      <div className="cm-tool__form">
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">借りる額と条件</h2></div>
          <div className="cm-card__body cm-stack-fields">
            <ManField label="借りる額" note="物件の価格から頭金を引いた額" value={v.principal} placeholder="例 3000" onChange={(x) => set("principal", x)} />
            <details className="cm-collapse" style={{ marginTop: 20 }}>
              <summary>条件を変える（いまは 金利{rate}%・{years}年・{v.repay === "ganri" ? "毎月同じ額" : "はじめ多め"}）</summary>
              <div className="cm-collapse__body">
                <NumField label="金利（年）" unit="%" note="変動金利は、これから上がることもあります" value={v.rate} onChange={(x) => set("rate", x)} />
                <NumField label="返す年数" unit="年" note="最長は多くの場合35年です" value={v.years} onChange={(x) => set("years", x)} />
                <Choice label="返し方" value={v.repay} options={[["ganri", "毎月同じ額（元利均等）"], ["ganpon", "はじめ多め（元金均等）"]]} onChange={(x) => set("repay", x)} />
              </div>
            </details>
          </div>
        </section>
      </div>
      <div className="cm-tool__preview">
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">毎月の返済額</h2></div>
          <div className="cm-card__body">
            {!r ? (
              <p className="cm-note">借りる額を入れると、ここに毎月の返済額が出ます。たとえば「3000」と入れてみてください。</p>
            ) : (
              <>
                <div className="cm-answer" aria-live="polite">
                  <div className="cm-answer__label">{v.repay === "ganri" ? "毎月の返済額" : "1回目の返済額"}</div>
                  <div key={r.monthlyFirst} className="cm-answer__value cm-tick">{man(r.monthlyFirst)}</div>
                  <div className="cm-answer__sub">
                    {v.repay === "ganri" ? <>{years}年間、毎月この額です。</> : <>少しずつ減り、最後の回は <b>{man(r.monthlyLast)}</b> です。</>}
                  </div>
                </div>
                <div className="cm-breakdown"><div className="cm-breakdown__row"><span className="cm-breakdown__name">返す額の合計</span><span /><b>{man(r.total)}</b></div></div>
                <div className="cm-breakdown"><div className="cm-breakdown__row"><span className="cm-breakdown__name">そのうち利息</span><span /><b>{man(r.interest)}</b></div></div>
                {other && (
                  <p className="cm-note" style={{ marginTop: 12 }}>
                    {v.repay === "ganri" ? "はじめ多めの返し方（元金均等）" : "毎月同じ額の返し方（元利均等）"}にすると、利息の合計は <b>{man(other.interest)}</b> です。
                  </p>
                )}
                <h3 className="cm-kakei-h3">借りたお金の残り</h3>
                <GrowthChart caption="年ごとの借りたお金の残り" labels={["残り"]} points={[{ x: 0, a: P / 10_000 }, ...r.yearly.map((y) => ({ x: y.year, a: y.balance / 10_000 }))]} />
                <details className="cm-collapse">
                  <summary>5年ごとの残りを見る</summary>
                  <div className="cm-collapse__body">
                    <table className="cm-table">
                      <thead><tr><th>年</th><th className="num">残り</th><th className="num">その年の利息</th></tr></thead>
                      <tbody>
                        {r.yearly.filter((y) => y.year % 5 === 0 || y.year === 1).map((y) => (
                          <tr key={y.year}><td>{y.year}年目</td><td className="num">{man(y.balance)}</td><td className="num">{man(y.paidInterest)}</td></tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </details>
              </>
            )}
          </div>
        </section>
        <p className="cm-note" style={{ marginTop: 12 }}>金利が変わらず、ボーナス払い・繰り上げ返済をしない場合の目安です。実際の返済額は、借りる金融機関で確かめてください。</p>
      </div>
    </div></div>
  );
}
