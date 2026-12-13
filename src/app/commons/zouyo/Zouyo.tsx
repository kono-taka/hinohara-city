"use client";
import { ManField, man, useStored } from "@/components/commons/Fields";
import { StackBar } from "@/components/commons/Basics";
import { parseMan } from "@/lib/tax";
import { ZOUYO_BASIC, zouyoMixed } from "@/lib/kurashi-money";

type V = { special: string; general: string };

export default function Zouyo() {
  const [v, setV] = useStored<V>("hinohara-zouyo-v1", { special: "", general: "" });
  const set = <K extends keyof V>(k: K, val: V[K]) => setV((p) => ({ ...p, [k]: val }));
  const sp = parseMan(v.special);
  const ge = parseMan(v.general);
  const total = sp + ge;
  const tax = zouyoMixed(ge, sp);
  return (
    <div className="cm-app"><div className="cm-tool">
      <div className="cm-tool__form">
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">1年にもらったお金や物</h2></div>
          <div className="cm-card__body">
            <ManField label="父母・祖父母からもらった額" note="もらった年の1月1日に18歳以上の方の場合。1月〜12月の合計" value={v.special} placeholder="例 300" onChange={(x) => set("special", x)} />
            <ManField label="それ以外の人からもらった額" note="夫や妻、兄弟姉妹、おじ・おばなど。18歳未満の方は、父母・祖父母からの分もここに" value={v.general} onChange={(x) => set("general", x)} />
          </div>
        </section>
      </div>
      <div className="cm-tool__preview">
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">贈与税の目安</h2></div>
          <div className="cm-card__body">
            {total <= 0 ? (
              <p className="cm-note">もらった額を入れると、ここに贈与税の目安が出ます。たとえば「300」と入れてみてください。</p>
            ) : total <= ZOUYO_BASIC ? (
              <div className="cm-answer" aria-live="polite">
                <div className="cm-answer__label">贈与税</div>
                <div className="cm-answer__value cm-tick">かかりません</div>
                <div className="cm-answer__sub">1年の合計が110万円以下なので、贈与税はかからず、申告も要りません。</div>
              </div>
            ) : (
              <>
                <div className="cm-answer" aria-live="polite">
                  <div className="cm-answer__label">贈与税（もらった人が納めます）</div>
                  <div key={tax} className="cm-answer__value cm-tick">約{man(tax)}</div>
                  <div className="cm-answer__sub">もらった額の <b>{Math.round((tax / total) * 1000) / 10}%</b> です。</div>
                </div>
                <StackBar
                  caption="もらった額のうち"
                  total={man(total)}
                  parts={[
                    { label: "基礎控除（税金がかからない分）", value: man(ZOUYO_BASIC), ratio: ZOUYO_BASIC / total, color: "var(--cm-c-1)" },
                    { label: "税金がかかる分", value: man(total - ZOUYO_BASIC), ratio: (total - ZOUYO_BASIC) / total, color: "var(--cm-c-4)" },
                  ]}
                />
                <p className="cm-note" style={{ marginTop: 12 }}>もらった翌年の2月1日から3月15日までに、もらった人が税務署に申告して納めます。</p>
              </>
            )}
          </div>
        </section>
        <p className="cm-note" style={{ marginTop: 12 }}>令和8年の決まりで、1年ごとに計算するふつうのしくみ（暦年課税）の目安です。家を買うための資金には、税金がかからない特例があります（使える期間と条件があります）。</p>
      </div>
    </div></div>
  );
}
