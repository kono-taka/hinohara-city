"use client";
import TaxForm, { useTaxInput } from "@/components/commons/TaxForm";
import Icon from "@/components/commons/Icon";
import { man } from "@/components/commons/Fields";
import { furusatoLimit } from "@/lib/tax";

export default function Furusato() {
  const { v, setV, result: r } = useTaxInput();
  const limit = r ? furusatoLimit(r) : 0;
  return (
    <div className="cm-app"><div className="cm-tool">
      <div className="cm-tool__form"><TaxForm v={v} setV={setV} /></div>
      <div className="cm-tool__preview">
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">ふるさと納税の上限の目安</h2></div>
          <div className="cm-card__body">
            {!r ? (
              <p className="cm-note">年収を入れると、ここに上限額の目安が出ます。たとえば「450」と入れてみてください。</p>
            ) : limit === 0 ? (
              <div className="cm-callout cm-callout--warn">
                <div className="cm-callout__title"><Icon name="info" />ふるさと納税の得はほとんどありません</div>
                この年収と家族構成では住民税の所得割がかからない見込みなので、寄付しても税金がほとんど戻りません。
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
                  寄付した額から2,000円を引いた分が、所得税と翌年の住民税から差し引かれます。会社員で寄付先が5つまでなら、確定申告のかわりに「ワンストップ特例」の申請書を寄付先に出すだけで済みます。
                </p>
              </>
            )}
          </div>
        </section>
        <p className="cm-note" style={{ marginTop: 12 }}>
          令和8年（2026年）分の所得税と、それにもとづく住民税で計算した目安です（会社員・給与収入だけの場合）。社会保険料は平均的な料率で見積もっています。正確な上限は、お住まいの市区町村の住民税の決定通知書や、源泉徴収票をもとに確かめてください。
        </p>
      </div>
    </div></div>
  );
}
