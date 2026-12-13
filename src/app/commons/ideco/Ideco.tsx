"use client";
import TaxForm, { useTaxInput } from "@/components/commons/TaxForm";
import { Choice, man, useStored } from "@/components/commons/Fields";
import { NumField, parseNum } from "@/components/commons/NumField";
import { IDECO_LIMIT, type IdecoType } from "@/lib/kurashi-money";

type V = { type: IdecoType; monthly: string };

export default function Ideco() {
  const { v: tv, setV: setTv, calc, work } = useTaxInput(true);
  const [v, setV] = useStored<V>("hinohara-ideco-v1", { type: "employeeNoPension", monthly: "" });
  const set = <K extends keyof V>(k: K, val: V[K]) => setV((p) => ({ ...p, [k]: val }));
  const type: IdecoType = work === "business" ? "self" : v.type === "self" ? "employeeNoPension" : v.type;
  const limit = IDECO_LIMIT[type];
  const monthly = Math.min(limit, parseNum(v.monthly));
  const annual = monthly * 12;
  const before = calc(0);
  const after = calc(annual);
  const saved = before && after ? (before.incomeTax + before.residentTax) - (after.incomeTax + after.residentTax) : 0;
  return (
    <div className="cm-app"><div className="cm-tool">
      <div className="cm-tool__form">
        <TaxForm v={tv} setV={setTv} allowBusiness />
        <section className="cm-card" style={{ marginTop: 16 }}>
          <div className="cm-card__head"><h2 className="cm-card__title">iDeCoの掛金</h2></div>
          <div className="cm-card__body">
            {work === "salary" && (
              <div style={{ marginBottom: 20 }}>
                <Choice label="お勤め先" value={type} options={[["employeeNoPension", "会社（企業年金なし）"], ["employeeWithPension", "会社（企業年金あり）"], ["civil", "公務員"]]} onChange={(x) => set("type", x)} />
                <p className="cm-field__note" style={{ marginTop: 8 }}>企業年金は、会社が掛金を出す年金です。わからないときは、給与明細や勤め先に確かめてください。迷ったら「企業年金なし」で計算できます。</p>
              </div>
            )}
            <NumField label="毎月の掛金" unit="円" note={`5,000円から1,000円単位。上限は月${limit.toLocaleString("ja-JP")}円です（令和8年12月分から）`} value={v.monthly} placeholder="例 10000" onChange={(x) => set("monthly", x)} />
          </div>
        </section>
      </div>
      <div className="cm-tool__preview">
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">税金が安くなる額の目安</h2></div>
          <div className="cm-card__body">
            {before && monthly <= 0 ? (
              <p className="cm-note">毎月の掛金を入れると、ここに税金が安くなる額が出ます。たとえば「10000」と入れてみてください。</p>
            ) : !before ? (
              <p className="cm-note">{work === "salary" ? "年収を入れると、ここに税金が安くなる額が出ます。たとえば「500」と入れてみてください。" : "売上と経費を入れると、ここに税金が安くなる額が出ます。"}</p>
            ) : saved <= 0 ? (
              <div className="cm-callout cm-callout--warn">
                <div className="cm-callout__title">税金はほとんど安くなりません</div>
                この収入では所得税・住民税がほとんどかからない見込みなので、掛金を出しても税金は安くなりません。老後のための積み立てとしては使えます。
              </div>
            ) : (
              <>
                <div className="cm-answer" aria-live="polite">
                  <div className="cm-answer__label">1年あたりに安くなる税金（所得税と住民税）</div>
                  <div key={saved} className="cm-answer__value cm-tick">約{man(saved)}</div>
                  <div className="cm-answer__sub">掛金は1年で <b>{man(annual)}</b>（毎月{man(monthly)}）です。</div>
                </div>
                <div className="cm-callout cm-callout--accent" style={{ marginTop: 16 }}>
                  <div className="cm-callout__title">原則60歳まで引き出せません</div>
                  iDeCoに入れたお金は、原則60歳になるまで引き出せません。住宅や教育など、それまでに使うお金は、iDeCoとは別に分けておきます。また、受け取るときには税金がかかることがあります。
                </div>
              </>
            )}
          </div>
        </section>
        <p className="cm-note" style={{ marginTop: 12 }}>新しい上限は、令和8年12月分の掛金（令和9年1月に引き落とし）からです。この計算は、1年分の掛金を、令和8年（2026年）の税制にあてはめた目安です（令和9年分の目安）。受け取るときの税金と、口座の手数料は入れていません。</p>
      </div>
    </div></div>
  );
}
