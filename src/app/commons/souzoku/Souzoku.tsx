"use client";
import { Choice, ManField, Stepper, man, useStored } from "@/components/commons/Fields";
import Icon from "@/components/commons/Icon";
import { parseMan } from "@/lib/tax";
import { computeSouzoku } from "@/lib/souzoku";

type V = { estate: string; insurance: string; debts: string; spouse: "yes" | "no"; children: number; parents: number; siblings: number };
const INITIAL: V = { estate: "", insurance: "", debts: "", spouse: "yes", children: 2, parents: 0, siblings: 0 };

const pct = (r: number) => {
  // 1/2・1/4 のような分数で見せる
  for (const d of [1, 2, 3, 4, 6, 8, 9, 10, 12, 16, 20]) { const n = Math.round(r * d); if (Math.abs(n / d - r) < 1e-9) return d === 1 ? "すべて" : `${n}/${d}`; }
  return `${Math.round(r * 100)}%`;
};

export default function Souzoku() {
  const [v, setV] = useStored<V>("hinohara-souzoku-v1", INITIAL);
  const set = <K extends keyof V>(k: K, val: V[K]) => setV((p) => ({ ...p, [k]: val }));
  const heirs = { spouse: v.spouse === "yes", children: v.children, parents: v.children > 0 ? 0 : v.parents, siblings: v.children > 0 || v.parents > 0 ? 0 : v.siblings };
  const hasHeir = heirs.spouse || heirs.children + heirs.parents + heirs.siblings > 0;
  const estate = parseMan(v.estate);
  const r = estate > 0 && hasHeir ? computeSouzoku(estate, parseMan(v.insurance), parseMan(v.debts), heirs) : null;

  return (
    <div className="cm-app"><div className="cm-tool">
      <div className="cm-tool__form">
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">亡くなった方の財産</h2></div>
          <div className="cm-card__body">
            <ManField label="財産の合計" note="預貯金・土地や家・株などのだいたいの合計。土地は固定資産税の評価額の1.1倍くらいが目安" value={v.estate} placeholder="例 6000" onChange={(x) => set("estate", x)} />
            <details className="cm-collapse">
              <summary>生命保険金や、借金・お葬式代がある場合</summary>
              <div className="cm-collapse__body cm-grid">
                <ManField label="受け取る生命保険金" note="亡くなった方が保険料を払っていたもの" value={v.insurance} onChange={(x) => set("insurance", x)} />
                <ManField label="借金・お葬式の費用" note="財産から差し引けます" value={v.debts} onChange={(x) => set("debts", x)} />
              </div>
            </details>
          </div>
        </section>
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">相続する家族</h2></div>
          <div className="cm-card__body" style={{ display: "grid", gap: 20 }}>
            <Choice label="配偶者（夫・妻）" value={v.spouse} options={[["yes", "いる"], ["no", "いない"]]} onChange={(x) => set("spouse", x)} />
            <Stepper label="子ども" value={v.children} onChange={(x) => set("children", x)} note="先に亡くなった子どもに子（孫）がいる場合は、その孫を数えます" />
            {v.children === 0 && <Stepper label="親（父・母）" value={v.parents} max={2} onChange={(x) => set("parents", x)} note="子どもがいないときは、親が相続します" />}
            {v.children === 0 && v.parents === 0 && <Stepper label="兄弟姉妹" value={v.siblings} onChange={(x) => set("siblings", x)} note="子どもも親もいないときは、兄弟姉妹が相続します" />}
          </div>
        </section>
      </div>
      <div className="cm-tool__preview">
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">相続税の目安</h2></div>
          <div className="cm-card__body">
            {!hasHeir ? (
              <p className="cm-note">相続する家族を1人以上入れてください。</p>
            ) : !r ? (
              <p className="cm-note">財産の合計を入れると、ここに相続税の目安が出ます。たとえば「6000」と入れてみてください。</p>
            ) : (
              <>
                {r.payable === 0 ? (
                  <div className="cm-answer" aria-live="polite">
                    <div className="cm-answer__label">相続税は</div>
                    <div className="cm-answer__value cm-tick">かからない見込み</div>
                    <div className="cm-answer__sub">
                      {r.taxableEstate === 0
                        ? <>財産が基礎控除 <b>{man(r.basic)}</b> 以下なので、相続税の申告も要らない見込みです。</>
                        : <>配偶者の税額軽減を使えば0円になる見込みです。ただし、この特例を使うには申告が必要です。</>}
                    </div>
                  </div>
                ) : (
                  <div className="cm-answer" aria-live="polite">
                    <div className="cm-answer__label">家族みんなで納める相続税の合計</div>
                    <div key={r.payable} className="cm-answer__value cm-tick">約{man(r.payable)}</div>
                    <div className="cm-answer__sub">法律で決まった割合（法定相続分）どおりに分けた場合です。申告と納付は、亡くなったことを知った日の翌日から10か月以内です。</div>
                  </div>
                )}
                <h3 className="cm-kakei-h3">ひとりずつの目安</h3>
                <table className="cm-table">
                  <thead><tr><th>相続する人</th><th className="num">割合</th><th className="num">受け取る額</th><th className="num">相続税</th></tr></thead>
                  <tbody>
                    {r.perHeir.map((p) => (
                      <tr key={p.label}><td>{p.label}</td><td className="num">{pct(p.share)}</td><td className="num">{man(p.amount)}</td><td className="num">{man(p.tax)}</td></tr>
                    ))}
                  </tbody>
                </table>
                <details className="cm-collapse">
                  <summary>計算のくわしい中身</summary>
                  <div className="cm-collapse__body">
                    <table className="cm-table">
                      <tbody>
                        <tr><td>法定相続人の数</td><td className="num">{r.heirsCount}人</td></tr>
                        <tr><td>基礎控除（3,000万円＋600万円×人数）</td><td className="num">{man(r.basic)}</td></tr>
                        {r.insuranceExempt > 0 && <tr><td>生命保険金の非課税枠</td><td className="num">{man(r.insuranceExempt)}</td></tr>}
                        <tr><td>税金がかかる部分</td><td className="num">{man(r.taxableEstate)}</td></tr>
                        <tr><td>相続税の総額（軽減の前）</td><td className="num">{man(r.totalTax)}</td></tr>
                      </tbody>
                    </table>
                  </div>
                </details>
              </>
            )}
          </div>
        </section>
        <div className="cm-callout" style={{ marginTop: 12 }}>
          <div className="cm-callout__title"><Icon name="info" />この計算に入っていないもの</div>
          自宅の土地を家族が引き継ぐときの「小規模宅地等の特例」（評価額が最大8割下がる）、生前の贈与、孫への遺贈の2割加算などは入っていません。実際の額は大きく変わることがあるので、くわしくは税務署や税理士にご相談ください。
        </div>
      </div>
    </div></div>
  );
}
