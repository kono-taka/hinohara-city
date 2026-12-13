"use client";
import { Fragment } from "react";
import { ManField, man, useStored } from "@/components/commons/Fields";
import { parseMan } from "@/lib/tax";
import { KABE, kabePassed } from "@/lib/kurashi-money";

type V = { income: string };

export default function Kabe() {
  const [v, setV] = useStored<V>("hinohara-kabe-v1", { income: "" });
  const income = parseMan(v.income);
  const has = income > 0;
  const nextIdx = has ? KABE.findIndex((k) => !kabePassed(k, income)) : -1;
  const youAt = has ? (nextIdx === -1 ? KABE.length : nextIdx) : -1;
  return (
    <div className="cm-app"><div className="cm-tool">
      <div className="cm-tool__form">
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">1年の収入の見込み</h2></div>
          <div className="cm-card__body">
            <ManField label="パート・アルバイトの年収（額面）" note="1月〜12月の給料の合計の見込み。交通費は税金では入れず、健康保険では入れます" value={v.income} placeholder="例 120" onChange={(x) => setV({ income: x })} />
            <p className="cm-note" style={{ marginTop: 16 }}>夫や妻の扶養に入っているパートの方を想定しています。学生の方のアルバイトは、下の「よくある質問」をご覧ください。</p>
          </div>
        </section>
      </div>
      <div className="cm-tool__preview">
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">年収の壁と、いまの位置</h2></div>
          <div className="cm-card__body">
            {has && (
              <div className="cm-answer" aria-live="polite">
                <div className="cm-answer__label">つぎの壁</div>
                <div key={youAt} className="cm-answer__value cm-tick">{nextIdx === -1 ? "ありません" : `${man(KABE[nextIdx].amount)}`}</div>
                <div className="cm-answer__sub">{nextIdx === -1 ? "ここに挙げた壁は、すべてこえています。" : <>あと <b>{man(KABE[nextIdx].amount - income)}</b> で「{KABE[nextIdx].title}」です。</>}</div>
              </div>
            )}
            {!has && <p className="cm-note">年収の見込みを入れると、いまの位置が出ます。たとえば「120」と入れてみてください。</p>}
            <ol className="cm-kabe">
              {KABE.map((k, i) => (
                <Fragment key={k.amount}>
                  {i === youAt && <li className="cm-kabe__you">いまの見込み {man(income)}</li>}
                  <li className={has ? (kabePassed(k, income) ? "is-passed" : i === nextIdx ? "is-next" : undefined) : undefined}>
                    <span className="cm-kabe__amount">{k.amount / 10_000}万円</span>
                    <span className="cm-kabe__title">{k.title}<span className="cm-kabe__tag">{k.who === "self" ? "自分" : "夫や妻の税金"}</span></span>
                    <span className="cm-kabe__body">{k.body}</span>
                  </li>
                </Fragment>
              ))}
              {youAt === KABE.length && <li className="cm-kabe__you">いまの見込み {man(income)}</li>}
            </ol>
            <div className="cm-callout cm-callout--accent" style={{ marginTop: 16 }}>
              <div className="cm-callout__title">年収とは別に、勤め先の社会保険の条件があります</div>
              週20時間以上働くなどの条件を満たすと、年収にかかわらず勤め先の健康保険と厚生年金に入ります（令和8年10月から、月8.8万円以上という賃金の条件はなくなりました）。条件は勤め先の規模でも違うので、勤め先に確かめてください。
            </div>
          </div>
        </section>
        <p className="cm-note" style={{ marginTop: 12 }}>令和8年（2026年）分の税金と、令和8年12月時点の社会保険の決まりで整理した目安です。夫や妻の税金の壁は、夫や妻の合計所得が900万円以下の場合です。勤め先の家族手当の条件は、勤め先ごとに違います。</p>
      </div>
    </div></div>
  );
}
