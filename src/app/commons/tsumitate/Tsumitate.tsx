"use client";
import { Choice, ManField, man, useStored } from "@/components/commons/Fields";
import { NumField, parseNum } from "@/components/commons/NumField";
import GrowthChart from "@/components/commons/GrowthChart";
import { parseMan } from "@/lib/tax";
import { monthlyForGoal, tsumitate } from "@/lib/kurashi-money";

type V = { mode: "grow" | "goal"; monthly: string; initial: string; years: string; rate: string; goal: string };

// 将来の増え方はだれにもわからないので、1つの割合だけを出さず、いつも3つを並べる
const RATES = [0, 3, 5];

export default function Tsumitate() {
  const [v, setV] = useStored<V>("hinohara-tsumitate-v2", { mode: "grow", monthly: "", initial: "", years: "20", rate: "", goal: "" });
  const set = <K extends keyof V>(k: K, val: V[K]) => setV((p) => ({ ...p, [k]: val }));
  const years = Math.min(60, Math.round(parseNum(v.years)));
  const own = v.rate.trim() === "" ? null : Math.min(15, parseNum(v.rate));
  const rates = own === null || RATES.includes(own) ? RATES : [...RATES, own].sort((a, b) => a - b);
  const goal = parseMan(v.goal);
  const monthly = parseMan(v.monthly);
  const initial = parseMan(v.initial);
  const ready = years > 0 && (v.mode === "goal" ? goal > 0 : monthly > 0 || initial > 0);
  const rows = ready ? rates.map((r) => {
    const m = v.mode === "goal" ? monthlyForGoal(goal, years, r) : monthly;
    const last = tsumitate(m, years, r, v.mode === "goal" ? 0 : initial).at(-1)!;
    return { r, m, last };
  }) : [];
  const chartRate = own ?? 3;
  const pts = ready && v.mode === "grow" ? tsumitate(monthly, years, chartRate, initial) : null;
  return (
    <div className="cm-app"><div className="cm-tool">
      <div className="cm-tool__form">
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">積み立ての条件</h2></div>
          <div className="cm-card__body">
            <div style={{ marginBottom: 20 }}>
              <Choice label="知りたいこと" value={v.mode} options={[["grow", "いくらになるか"], ["goal", "毎月いくら必要か"]]} onChange={(x) => set("mode", x)} />
            </div>
            {v.mode === "grow" ? (
              <ManField label="毎月の積立額" note="1万円なら「1」、5千円なら「0.5」" value={v.monthly} placeholder="例 3" onChange={(x) => set("monthly", x)} />
            ) : (
              <ManField label="ためたい額" value={v.goal} placeholder="例 1000" onChange={(x) => set("goal", x)} />
            )}
            <details className="cm-collapse" style={{ marginTop: 20 }}>
              <summary>条件を変える（いまは {years}年{own !== null ? `・年${own}%も計算` : ""}）</summary>
              <div className="cm-collapse__body">
                <NumField label="積み立てる年数" unit="年" value={v.years} onChange={(x) => set("years", x)} />
                {v.mode === "grow" && <ManField label="はじめに入れるお金" note="なければ空のまま" value={v.initial} onChange={(x) => set("initial", x)} />}
                <NumField label="ほかに計算したい増え方（年）" unit="%" note="0%・3%・5%は、いつも並べて出します" value={v.rate} placeholder="例 4" onChange={(x) => set("rate", x)} />
              </div>
            </details>
          </div>
        </section>
      </div>
      <div className="cm-tool__preview">
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">{v.mode === "grow" ? `${years}年後の額` : `${years}年で${goal > 0 ? man(goal) : "ためたい額"}にするには`}</h2></div>
          <div className="cm-card__body">
            {!ready ? (
              <p className="cm-note">{v.mode === "grow" ? "毎月の積立額を入れると、ここに結果が出ます。たとえば「3」と入れてみてください。" : "ためたい額を入れると、ここに毎月の積立額が出ます。"}</p>
            ) : (
              <>
                <p className="cm-note" style={{ color: "var(--cm-ink)" }}>将来どれだけ増えるかは、だれにもわかりません。そのため、増え方を変えた{rates.length}つの場合を並べています。</p>
                {rows.map(({ r, m, last }) => (
                  <div className="cm-breakdown" key={r}>
                    <div className="cm-breakdown__row">
                      <span className="cm-breakdown__name">1年に{r}%ずつ増えた場合<small style={{ display: "block", fontWeight: 400, fontSize: 12.5, color: "var(--cm-ink-3)" }}>{v.mode === "grow" ? `払ったお金 ${man(last.paid)}・増えた分 ${man(Math.max(0, last.value - last.paid))}` : `払うお金の合計 ${man(last.paid)}`}</small></span>
                      <span />
                      <b>{v.mode === "grow" ? `約${man(Math.round(last.value / 1000) * 1000)}` : `毎月${man(m)}`}</b>
                    </div>
                  </div>
                ))}
                {pts && (
                  <>
                    <h3 className="cm-kakei-h3">1年に{chartRate}%ずつ増えた場合の、年ごとの額</h3>
                    <GrowthChart caption="年ごとの払ったお金と増えた分" labels={["払ったお金", "増えた分"]} points={pts.map((p) => ({ x: p.year, a: p.paid / 10_000, b: Math.max(0, p.value - p.paid) / 10_000 }))} />
                    <p className="cm-note" style={{ marginTop: 12 }}>増えた分を引き出さずに続けると、その分にもまた増える分がつきます（複利）。そのため、年数が長いほど「増えた分」の面が大きくなります。</p>
                  </>
                )}
              </>
            )}
          </div>
        </section>
        <p className="cm-note" style={{ marginTop: 12 }}>毎年同じ割合で増えると仮にした計算です。実際の投資では、値下がりする年もあり、元本を下回ることもあります。税金と手数料は入れていません（NISAの口座なら、増えた分に税金はかかりません）。</p>
      </div>
    </div></div>
  );
}
