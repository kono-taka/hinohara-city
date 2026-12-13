"use client";
import TaxForm, { useTaxInput } from "@/components/commons/TaxForm";
import { Choice, ManField, man, useStored, yen } from "@/components/commons/Fields";
import { NumField, parseNum } from "@/components/commons/NumField";
import { parseMan } from "@/lib/tax";
import { iryouhiDeduction, selfMedDeduction } from "@/lib/kurashi-money";

type V = { kind: "iryou" | "self"; paid: string; covered: string; otc: string };

export default function Iryouhi() {
  const { v: tv, setV: setTv, calc, result, work } = useTaxInput(true);
  const [v, setV] = useStored<V>("hinohara-iryouhi-v1", { kind: "iryou", paid: "", covered: "", otc: "" });
  const set = <K extends keyof V>(k: K, val: V[K]) => setV((p) => ({ ...p, [k]: val }));
  const paid = parseMan(v.paid);
  const covered = parseMan(v.covered);
  const otc = parseNum(v.otc);
  const dIryou = result ? iryouhiDeduction(paid, covered, result.totalIncome) : 0;
  const dSelf = selfMedDeduction(otc);
  const ded = v.kind === "iryou" ? dIryou : dSelf;
  const otherDed = v.kind === "iryou" ? dSelf : dIryou;
  const after = calc(ded);
  const afterOther = otherDed > 0 ? calc(otherDed) : null;
  const otherTotal = result && afterOther ? result.incomeTax + result.residentTax - afterOther.incomeTax - afterOther.residentTax : 0;
  const backIT = result && after ? result.incomeTax - after.incomeTax : 0;
  const lessRT = result && after ? result.residentTax - after.residentTax : 0;
  const floor = result ? Math.min(100_000, Math.floor(result.totalIncome * 0.05)) : 100_000;
  const hasInput = v.kind === "iryou" ? paid > 0 : otc > 0;
  return (
    <div className="cm-app"><div className="cm-tool">
      <div className="cm-tool__form">
        <TaxForm v={tv} setV={setTv} allowBusiness />
        <section className="cm-card" style={{ marginTop: 16 }}>
          <div className="cm-card__head"><h2 className="cm-card__title">1年に払ったお金</h2></div>
          <div className="cm-card__body">
            <div style={{ marginBottom: 20 }}>
              <Choice label="使う制度" value={v.kind} options={[["iryou", "医療費控除"], ["self", "市販薬の控除（セルフメディケーション税制）"]]} onChange={(x) => set("kind", x)} />
            </div>
            {v.kind === "iryou" ? (
              <>
                <ManField label="払った医療費（家族の分も合わせて）" note="1月〜12月に払った額。病院・歯医者・薬局・通院の交通費など" value={v.paid} placeholder="例 25" onChange={(x) => set("paid", x)} />
                <ManField label="保険などで戻ったお金" note="生命保険の入院給付金など。その治療や出産にかかった額までを入れます。なければ空のまま" value={v.covered} onChange={(x) => set("covered", x)} />
              </>
            ) : (
              <NumField label="対象の市販薬を買った額" unit="円" note="レシートに★などの印がある薬。家族の分も合わせた1年の合計" value={v.otc} placeholder="例 30000" onChange={(x) => set("otc", x)} />
            )}
          </div>
        </section>
      </div>
      <div className="cm-tool__preview">
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">税金が戻る・安くなる額の目安</h2></div>
          <div className="cm-card__body">
            {!result ? (
              <p className="cm-note">{work === "salary" ? "年収を入れてください。たとえば「400」と入れてみてください。" : "売上と経費を入れてください。"}</p>
            ) : !hasInput ? (
              <p className="cm-note">{v.kind === "iryou" ? `払った医療費を入れると、ここに結果が出ます。この収入では、医療費が${man(floor)}をこえた分が控除になります。` : "市販薬を買った額を入れると、ここに結果が出ます。12,000円をこえた分が控除になります。"}</p>
            ) : ded <= 0 ? (
              <div className="cm-callout cm-callout--warn">
                <div className="cm-callout__title">この額では控除になりません</div>
                {v.kind === "iryou" ? `医療費（戻ったお金を引いた額）が${man(floor)}をこえた分が控除になります。` : "市販薬は、1年で12,000円をこえた分が控除になります。"}
              </div>
            ) : (
              <>
                <div className="cm-answer" aria-live="polite">
                  <div className="cm-answer__label">戻る所得税と、安くなる住民税の合計</div>
                  <div key={backIT + lessRT} className="cm-answer__value cm-tick">約{man(backIT + lessRT)}</div>
                  <div className="cm-answer__sub">控除になる額は <b>{man(ded)}</b> です。</div>
                </div>
                <div className="cm-breakdown"><div className="cm-breakdown__row"><span className="cm-breakdown__name">戻る所得税<small style={{ display: "block", fontWeight: 400, fontSize: 12.5, color: "var(--cm-ink-3)" }}>確定申告のあと、口座に振り込まれます</small></span><span /><b>{yen(backIT)}</b></div></div>
                <div className="cm-breakdown"><div className="cm-breakdown__row"><span className="cm-breakdown__name">安くなる住民税<small style={{ display: "block", fontWeight: 400, fontSize: 12.5, color: "var(--cm-ink-3)" }}>翌年6月からの住民税が少なくなります</small></span><span /><b>{yen(lessRT)}</b></div></div>
                {otherTotal > 0 && (
                  <p className="cm-note" style={{ marginTop: 12 }}>
                    入れていただいた額では、{v.kind === "iryou" ? "市販薬の控除" : "医療費控除"}を選ぶと約{man(otherTotal)}です。{otherTotal > backIT + lessRT ? "そちらのほうが多くなります。" : "いまの選び方のほうが多くなります。"}
                  </p>
                )}
                <p className="cm-note" style={{ marginTop: 12 }}>受けるには確定申告が要ります。会社員の方も、年末調整ではなく確定申告で受けます。5年前の分までさかのぼって申告できます。</p>
              </>
            )}
          </div>
        </section>
        <p className="cm-note" style={{ marginTop: 12 }}>令和8年（2026年）分の所得税と、それにもとづく住民税で計算した目安です。医療費控除と市販薬の控除は、どちらか1つしか選べません。</p>
      </div>
    </div></div>
  );
}
