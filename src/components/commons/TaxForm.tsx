"use client";
// 手取り計算・ふるさと納税の上限で共通の入力（働き方・年収・年齢・家族）。入力は両方のツールで引き継がれる
import { Choice, ManField, Stepper, useStored } from "@/components/commons/Fields";
import { computeTax, computeTaxBusiness, parseMan, type Age, type Blue, type TaxResult } from "@/lib/tax";

export type Work = "salary" | "business";
export type TaxInput = {
  work: Work; income: string; sales: string; expenses: string; blue: Blue;
  age: Age; spouse: "no" | "yes"; general: number; specific: number;
};
const INITIAL: TaxInput = { work: "salary", income: "", sales: "", expenses: "", blue: "blue65", age: "u40", spouse: "no", general: 0, specific: 0 };

/** allowBusiness が false のツール（手取り計算）では、会社員として計算する */
export function useTaxInput(allowBusiness = false) {
  const [v, setV] = useStored<TaxInput>("hinohara-tax-v1", INITIAL);
  const work: Work = allowBusiness ? v.work : "salary";
  const family = { spouse: v.spouse === "yes", general: v.general, specific: v.specific, elderly: 0 };
  /** extra: 医療費控除・iDeCoの掛金など、ほかに差し引く控除の額 */
  const calc = (extra = 0): TaxResult | null => {
    if (work === "salary" && parseMan(v.income) > 0) return computeTax(parseMan(v.income), family, v.age === "40to64", extra);
    if (work === "business" && parseMan(v.sales) > 0) return computeTaxBusiness(parseMan(v.sales), parseMan(v.expenses), v.blue, family, v.age, extra);
    return null;
  };
  return { v, setV, result: calc(0), calc, work };
}

export default function TaxForm({ v, setV, allowBusiness = false }: {
  v: TaxInput; setV: (f: (p: TaxInput) => TaxInput) => void; allowBusiness?: boolean;
}) {
  const set = <K extends keyof TaxInput>(k: K, val: TaxInput[K]) => setV((p) => ({ ...p, [k]: val }));
  const work: Work = allowBusiness ? v.work : "salary";
  return (
    <section className="cm-card">
      <div className="cm-card__head"><h2 className="cm-card__title">収入と家族</h2></div>
      <div className="cm-card__body">
        {allowBusiness && (
          <div style={{ marginBottom: 20 }}>
            <Choice label="働き方" value={v.work} options={[["salary", "会社員・パート"], ["business", "自営業・フリーランス"]]} onChange={(x) => set("work", x)} />
          </div>
        )}
        {work === "salary" ? (
          <ManField label="年収（額面）" note="源泉徴収票の「支払金額」。ボーナスも含めた1年の合計" value={v.income} placeholder="例 450" onChange={(x) => set("income", x)} />
        ) : (
          <div style={{ display: "grid", gap: 20 }}>
            <div className="cm-grid">
              <ManField label="1年の売上" note="確定申告書の「収入金額」" value={v.sales} placeholder="例 600" onChange={(x) => set("sales", x)} />
              <ManField label="1年の経費" note="仕入れ・家賃・通信費など" value={v.expenses} placeholder="例 200" onChange={(x) => set("expenses", x)} />
            </div>
            <div>
              <Choice label="申告のしかた" value={v.blue} options={[["blue65", "青色（65万円控除）"], ["blue10", "青色（10万円控除）"], ["white", "白色"]]} onChange={(x) => set("blue", x)} />
              <p className="cm-note" style={{ marginTop: 8 }}>青色申告は、帳簿をつけて申告すると、もうけから一定の額を差し引けるしくみです。わからないときは「白色」を選んでください。</p>
            </div>
          </div>
        )}
        <div style={{ marginTop: 20 }}>
          <Choice label="年齢" value={v.age} options={[["u40", "40歳未満"], ["40to64", "40〜64歳"], ["o65", "65歳以上"]]} onChange={(x) => set("age", x)} />
        </div>
        <details className="cm-collapse">
          <summary>家族を扶養している場合</summary>
          <div className="cm-collapse__body" style={{ display: "grid", gap: 20 }}>
            <Choice label="配偶者を扶養している" value={v.spouse} options={[["no", "いいえ"], ["yes", "はい"]]} onChange={(x) => set("spouse", x)} />
            <div className="cm-grid">
              <Stepper label="扶養している家族（16〜18歳・23歳以上）" value={v.general} onChange={(x) => set("general", x)} />
              <Stepper label="扶養している家族（19〜22歳）" value={v.specific} onChange={(x) => set("specific", x)} />
            </div>
            <p className="cm-note">15歳以下の子どもは、税金の扶養控除の対象ではないので数えません。配偶者は、年収（給与だけの場合）136万円以下なら「はい」です。</p>
          </div>
        </details>
      </div>
    </section>
  );
}
