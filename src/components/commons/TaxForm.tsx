"use client";
// 手取り計算・ふるさと納税の上限で共通の入力（年収・年齢・家族）。入力は両方のツールで引き継がれる
import { Choice, ManField, Stepper, useStored } from "@/components/commons/Fields";
import { computeTax, parseMan, type TaxResult } from "@/lib/tax";

export type TaxInput = { income: string; age: "u40" | "40to64" | "o65"; spouse: "no" | "yes"; general: number; specific: number };
const INITIAL: TaxInput = { income: "", age: "u40", spouse: "no", general: 0, specific: 0 };

export function useTaxInput() {
  const [v, setV] = useStored<TaxInput>("hinohara-tax-v1", INITIAL);
  const result: TaxResult | null = parseMan(v.income) > 0
    ? computeTax(parseMan(v.income), { spouse: v.spouse === "yes", general: v.general, specific: v.specific, elderly: 0 }, v.age === "40to64")
    : null;
  return { v, setV, result };
}

export default function TaxForm({ v, setV }: { v: TaxInput; setV: (f: (p: TaxInput) => TaxInput) => void }) {
  const set = <K extends keyof TaxInput>(k: K, val: TaxInput[K]) => setV((p) => ({ ...p, [k]: val }));
  return (
    <section className="cm-card">
      <div className="cm-card__head"><h2 className="cm-card__title">あなたのこと</h2></div>
      <div className="cm-card__body">
        <ManField label="年収（額面）" note="源泉徴収票の「支払金額」。ボーナスも含めた1年の合計" value={v.income} placeholder="例 450" onChange={(x) => set("income", x)} />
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
