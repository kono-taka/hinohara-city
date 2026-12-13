"use client";
import TaxForm, { useTaxInput } from "@/components/commons/TaxForm";
import Icon from "@/components/commons/Icon";
import { man } from "@/components/commons/Fields";
import { furusatoLimit } from "@/lib/tax";

export default function Furusato() {
  const { v, setV, result: r, work } = useTaxInput(true);
  const limit = r ? furusatoLimit(r) : 0;
  return (
    <div className="cm-app"><div className="cm-tool">
      <div className="cm-tool__form"><TaxForm v={v} setV={setV} allowBusiness /></div>
      <div className="cm-tool__preview">
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">ふるさと納税の上限の目安</h2></div>
          <div className="cm-card__body">
            {!r ? (
              <p className="cm-note">{work === "salary" ? "年収を入れると、ここに上限額の目安が出ます。たとえば「450」と入れてみてください。" : "売上と経費を入れると、ここに上限額の目安が出ます。"}</p>
            ) : limit === 0 ? (
              <div className="cm-callout cm-callout--warn">
                <div className="cm-callout__title"><Icon name="info" />寄付しても、税金はほとんど戻りません</div>
                この収入と家族構成では、住民税のうち収入に応じてかかる部分（所得割）がかからない見込みです。ふるさと納税で差し引ける税金が、ほとんどありません。
              </div>
            ) : (
              <>
                <div className="cm-answer" aria-live="polite">
                  <div className="cm-answer__label">自己負担2,000円で済む寄付の上限</div>
                  <div key={limit} className="cm-answer__value cm-tick">約{man(limit)}</div>
                  <div className="cm-answer__sub">1年間（1月〜12月）に寄付する合計の目安です。</div>
                </div>
                <div className="cm-callout cm-callout--accent" style={{ marginTop: 16 }}>
                  <div className="cm-callout__title">安心して使うためのコツ</div>
                  上限は目安なので、<b>9割くらい（約{man(Math.floor((limit * 0.9) / 1000) * 1000)}）</b>までにしておくと安心です。
                  医療費控除や住宅ローン控除を使う年は、上限が下がることがあります。
                </div>
                <h3 className="cm-kakei-h3">税金が戻るしくみ</h3>
                <p className="cm-note" style={{ color: "var(--cm-ink)" }}>
                  寄付した額から2,000円を引いた分が、所得税と翌年の住民税から差し引かれます。
                  {work === "salary"
                    ? "会社員で確定申告をしない方は、寄付先が5つまでなら、寄付先に「ワンストップ特例」の申請書を出すだけで済みます。"
                    : "自営業の方は確定申告をするので、ワンストップ特例は使えません。確定申告で「寄附金控除」として申告してください。寄付先から届く受領証明書を保管しておきます。"}
                </p>
              </>
            )}
          </div>
        </section>
        <p className="cm-note" style={{ marginTop: 12 }}>
          {work === "salary"
            ? "令和8年（2026年）分の所得税と、それにもとづく住民税で計算した目安です（会社員・給与収入だけの場合）。社会保険料は平均的な料率で見積もっています。"
            : "令和8年（2026年）分の所得税と、それにもとづく住民税で計算した目安です（事業所得だけの場合）。国民健康保険料は市区町村で料率がちがうため、平均的な料率で見積もっています。国民年金保険料は月17,920円（令和8年度）で計算しています。"}
          正確な上限は、住民税の決定通知書や確定申告書の控えをもとに確かめてください。
        </p>
      </div>
    </div></div>
  );
}
