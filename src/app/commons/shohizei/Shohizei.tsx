"use client";
import { Choice, ManField, man, useStored } from "@/components/commons/Fields";
import { parseMan } from "@/lib/tax";
import { GYOUSHU_LABEL, shohizei, type Gyoushu } from "@/lib/kurashi-money";

type V = { sales10: string; sales8: string; gyoushu: string; year: "2026" | "2027" | "2028" };

export default function Shohizei() {
  const [v, setV] = useStored<V>("hinohara-shohizei-v1", { sales10: "", sales8: "", gyoushu: "5", year: "2026" });
  const set = <K extends keyof V>(k: K, val: V[K]) => setV((p) => ({ ...p, [k]: val }));
  const s10 = parseMan(v.sales10);
  const s8 = parseMan(v.sales8);
  const g = Number(v.gyoushu) as Gyoushu;
  const year = Number(v.year) as 2026 | 2027 | 2028;
  const r = s10 + s8 > 0 ? shohizei(s10, s8, g, year) : null;
  const tokureiName = year === 2026 ? "2割特例" : "3割特例";
  const better = r ? (r.tokurei === r.kani ? "same" : r.tokurei < r.kani ? "tokurei" : "kani") : null;
  return (
    <div className="cm-app"><div className="cm-tool">
      <div className="cm-tool__form">
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">1年の売上</h2></div>
          <div className="cm-card__body">
            <ManField label="1年の売上（税込）" note="1月〜12月の合計。消費税10%の売上" value={v.sales10} placeholder="例 550" onChange={(x) => set("sales10", x)} />
            <details className="cm-collapse" style={{ marginTop: 20 }}>
              <summary>条件を変える（いまは {year === 2026 ? "令和8年分" : year === 2027 ? "令和9年分" : "令和10年分"}・{GYOUSHU_LABEL[g]}）</summary>
              <div className="cm-collapse__body">
                <Choice label="何年分か" value={v.year} options={[["2026", "令和8年分"], ["2027", "令和9年分"], ["2028", "令和10年分"]]} onChange={(x) => set("year", x)} />
                <label className="cm-field">
                  <span className="cm-field__label">事業の種類</span>
                  <select className="cm-input" value={v.gyoushu} onChange={(e) => set("gyoushu", e.target.value)}>
                    {(Object.keys(GYOUSHU_LABEL) as unknown as Gyoushu[]).map((k) => <option key={k} value={k}>{GYOUSHU_LABEL[k]}</option>)}
                  </select>
                  <span className="cm-field__note">簡易課税（事業の種類ごとに決まった割合で計算する方法）で比べるときに使います。デザイン・ライター・エンジニアなどは「サービス業」です。わからないときは「サービス業」のままで</span>
                </label>
                <ManField label="軽減税率8%の売上（税込）" note="食料品を売る方など。なければ空のまま" value={v.sales8} onChange={(x) => set("sales8", x)} />
              </div>
            </details>
          </div>
        </section>
      </div>
      <div className="cm-tool__preview">
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">納める消費税の目安</h2></div>
          <div className="cm-card__body">
            {!r ? (
              <p className="cm-note">1年の売上を入れると、ここに納める消費税の目安が出ます。たとえば「550」と入れてみてください。</p>
            ) : (
              <>
                <div className="cm-answer" aria-live="polite">
                  <div className="cm-answer__label">{tokureiName}を使った場合</div>
                  <div key={r.tokurei} className="cm-answer__value cm-tick">約{man(r.tokurei)}</div>
                  <div className="cm-answer__sub">売上に含まれる消費税 <b>{man(r.uriageTax)}</b> の{Math.round(r.tokureiRatio * 100)}%です。</div>
                </div>
                <div className="cm-breakdown"><div className="cm-breakdown__row">
                  <span className="cm-breakdown__name">簡易課税を使った場合<small style={{ display: "block", fontWeight: 400, fontSize: 12.5, color: "var(--cm-ink-3)" }}>{GYOUSHU_LABEL[g]}の場合</small></span>
                  <span /><b>約{man(r.kani)}</b>
                </div></div>
                <p className="cm-note" style={{ marginTop: 12, color: "var(--cm-ink)" }}>
                  {better === "same" ? "この売上と事業の種類では、どちらも同じくらいになります。" : better === "tokurei" ? `この売上と事業の種類では、${tokureiName}のほうが少なくなります。` : "この売上と事業の種類では、簡易課税のほうが少なくなります。簡易課税は、使う年の前の年の12月31日までに届出が要ります（2割特例を使った次の年は、その年のうちに届け出れば使えます）。"}
                </p>
              </>
            )}
          </div>
        </section>
        <p className="cm-note" style={{ marginTop: 12 }}>インボイス登録をきっかけに消費税を納めるようになった個人事業者の方の目安です。2年前の売上が1,000万円をこえる年は、どちらの特例も使えません。仕入れや経費にかかった消費税をもとに計算する方法（本則課税）と、いくつかの種類の事業をしている場合の計算は入れていません。</p>
      </div>
    </div></div>
  );
}
