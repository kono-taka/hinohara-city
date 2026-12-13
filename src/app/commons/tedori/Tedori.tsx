"use client";
import type { CSSProperties } from "react";
import TaxForm, { useTaxInput } from "@/components/commons/TaxForm";
import { man, yen } from "@/components/commons/Fields";

export default function Tedori() {
  const { v, setV, result: r, work } = useTaxInput(true);
  const biz = work === "business";
  const parts = r ? [
    { label: "手取り", value: r.takeHome, c: "var(--cm-c-1)" },
    { label: biz ? "社会保険料（国民健康保険・国民年金）" : "社会保険料（健康保険・年金・雇用保険）", value: r.social, c: "var(--cm-c-2)" },
    { label: "住民税", value: r.residentTax, c: "var(--cm-c-3)" },
    { label: "所得税", value: r.incomeTax, c: "var(--cm-c-4)" },
    ...(biz ? [{ label: "個人事業税", value: r.businessTax, c: "var(--cm-ink-3)" }] : []),
  ] : [];
  return (
    <div className="cm-app"><div className="cm-tool">
      <div className="cm-tool__form"><TaxForm v={v} setV={setV} allowBusiness /></div>
      <div className="cm-tool__preview">
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">手取りの目安</h2></div>
          <div className="cm-card__body">
            {!r ? (
              <p className="cm-note">{biz ? "売上と経費を入れると、ここに手取りが出ます。" : "年収を入れると、ここに手取りが出ます。たとえば「450」と入れてみてください。"}</p>
            ) : (
              <>
                <div className="cm-answer" aria-live="polite">
                  <div className="cm-answer__label">1年の手取り</div>
                  <div key={r.takeHome} className="cm-answer__value cm-tick">{man(r.takeHome)}</div>
                  <div className="cm-answer__sub">月あたり <b>{man(Math.round(r.takeHome / 12))}</b>（12で割った場合）・{biz ? "もうけ（売上−経費）" : "年収"}の <b>{Math.round((r.takeHome / r.income) * 100)}%</b></div>
                </div>
                <h3 className="cm-kakei-h3">{biz ? "もうけ（売上−経費）のゆくえ" : "年収のゆくえ"}</h3>
                {parts.map((p) => (
                  <div className="cm-breakdown" key={p.label}>
                    <div className="cm-breakdown__row">
                      <span className="cm-breakdown__name">{p.label}</span>
                      <span className="cm-breakdown__pct">{Math.round((p.value / r.income) * 1000) / 10}%</span>
                      <b>{yen(p.value)}</b>
                      <span className="cm-breakdown__bar"><i style={{ "--w": `${(p.value / r.income) * 100}%`, "--c": p.c } as CSSProperties} /></span>
                    </div>
                  </div>
                ))}
                <details className="cm-collapse">
                  <summary>計算のくわしい中身</summary>
                  <div className="cm-collapse__body">
                    <table className="cm-table">
                      <tbody>
                        <tr><td>{biz ? "青色申告特別控除" : "給与所得控除"}</td><td className="num">{yen(r.salaryDeduction)}</td></tr>
                        <tr><td>{biz ? "事業所得" : "給与所得"}</td><td className="num">{yen(r.totalIncome)}</td></tr>
                        <tr><td>所得税の課税所得</td><td className="num">{yen(r.taxableIT)}</td></tr>
                        <tr><td>住民税の課税所得</td><td className="num">{yen(r.taxableRT)}</td></tr>
                        <tr><td>所得税の税率</td><td className="num">{Math.round(r.rate * 100)}%</td></tr>
                      </tbody>
                    </table>
                  </div>
                </details>
              </>
            )}
          </div>
        </section>
        <p className="cm-note" style={{ marginTop: 12 }}>
          令和8年（2026年）分の所得税と、それにもとづく住民税で計算した目安です。
          {biz
            ? "国民健康保険料は市区町村で料率がちがうため、平均的な料率で見積もっています。国民年金保険料は月17,920円（令和8年度）、個人事業税は多くの業種の税率5%で計算しています（業種によって3〜5%、かからない業種もあります）。"
            : "社会保険料は会社員の平均的な料率で見積もっています。"}
          ほかの控除（生命保険料・医療費・住宅ローンなど）で実際の額は変わります。
        </p>
      </div>
    </div></div>
  );
}
