"use client";
import { Fragment } from "react";
import { Choice, ManField, man, useStored } from "@/components/commons/Fields";
import { NumField, parseNum } from "@/components/commons/NumField";
import { parseMan } from "@/lib/tax";
import { KABE, annualFromHourly, annualFromMonthly, kabePassed, weeklyHoursFor } from "@/lib/kurashi-money";

type Mode = "year" | "month" | "hour";
type V = { mode: Mode; income: string; monthly: string; bonus: string; hourly: string; hours: string; days: string };
const INITIAL: V = { mode: "hour", income: "", monthly: "", bonus: "", hourly: "", hours: "", days: "" };

export default function Kabe() {
  const [v, setV] = useStored<V>("hinohara-kabe-v3", INITIAL);
  const set = <K extends keyof V>(k: K, val: V[K]) => setV((p) => ({ ...p, [k]: val }));
  const hourly = parseNum(v.hourly), hours = parseNum(v.hours), days = Math.min(7, parseNum(v.days));
  const monthly = parseNum(v.monthly), bonus = parseNum(v.bonus);
  const income = v.mode === "year" ? parseMan(v.income)
    : v.mode === "month" ? (monthly > 0 ? annualFromMonthly(monthly, bonus) : 0)
    : (hourly > 0 && hours > 0 && days > 0 ? annualFromHourly(hourly, hours, days) : 0);
  const has = income > 0;
  const nextIdx = has ? KABE.findIndex((k) => !kabePassed(k, income)) : -1;
  const youAt = has ? (nextIdx === -1 ? KABE.length : nextIdx) : -1;
  const next = nextIdx >= 0 ? KABE[nextIdx] : null;
  // 壁をこえない上限（130万円は「以上」で外れるので、1円手前まで）
  const limitOf = (k: (typeof KABE)[number]) => (k.kind === "hoken" ? k.amount - 1 : k.amount);
  const weekNow = hours * days;
  const weekMax = next && v.mode === "hour" ? weeklyHoursFor(limitOf(next), hourly) : 0;
  const monthMax = next && v.mode === "month" ? Math.floor((limitOf(next) - bonus) / 12) : 0;
  const wallName = next ? `${next.amount / 10_000}万円の壁の手前に収まるのは` : "";
  return (
    <div className="cm-app"><div className="cm-tool">
      <div className="cm-tool__form">
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">1年の収入の見込み</h2></div>
          <div className="cm-card__body">
            <div style={{ marginBottom: 20 }}>
              <Choice label="わかっている額" value={v.mode} options={[["hour", "時給"], ["month", "月給"], ["year", "年収"]]} onChange={(x) => set("mode", x)} />
            </div>
            {v.mode === "year" && (
              <ManField label="パート・アルバイトの年収（額面）" note="1月〜12月の給料の合計の見込み。交通費は税金では入れず、健康保険では入れます" value={v.income} placeholder="例 120" onChange={(x) => set("income", x)} />
            )}
            {v.mode === "month" && (
              <>
                <NumField label="1か月の給料（額面）" unit="円" note="交通費を除いた額" value={v.monthly} placeholder="例 100000" onChange={(x) => set("monthly", x)} />
                <NumField label="1年の賞与（ボーナス）の合計" unit="円" note="なければ空のまま" value={v.bonus} onChange={(x) => set("bonus", x)} />
              </>
            )}
            {v.mode === "hour" && (
              <>
                <NumField label="時給" unit="円" value={v.hourly} placeholder="例 1200" onChange={(x) => set("hourly", x)} />
                <NumField label="1日に働く時間" unit="時間" note="休けいの時間は除きます" value={v.hours} placeholder="例 5" onChange={(x) => set("hours", x)} />
                <NumField label="1週間に働く日数" unit="日" value={v.days} placeholder="例 4" onChange={(x) => set("days", x)} />
              </>
            )}
            <p className="cm-note" style={{ marginTop: 16 }}>夫や妻の扶養に入っているパートの方を想定しています。学生の方のアルバイトは、下の「よくあるご質問」をご覧ください。</p>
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
                <div className="cm-answer__sub">
                  {v.mode !== "year" && <>年収にすると <b>約{man(income)}</b> です（{v.mode === "hour" ? "1年を52週として計算" : "月給×12か月＋賞与"}）。</>}
                  {next ? <>あと <b>{man(next.amount - income)}</b> で「{next.title}」です。</> : "ここに挙げた壁は、すべてこえています。"}
                </div>
              </div>
            )}
            {has && next && v.mode === "hour" && weekMax > 0 && (
              <div className="cm-breakdown"><div className="cm-breakdown__row">
                <span className="cm-breakdown__name">{wallName}<small style={{ display: "block", fontWeight: 400, fontSize: 12.5, color: "var(--cm-ink-3)" }}>いまは週{Math.round(weekNow * 10) / 10}時間です</small></span>
                <span /><b>週{Math.max(weekMax, Math.round(weekNow * 10) / 10)}時間まで</b>
              </div></div>
            )}
            {has && next && v.mode === "hour" && (
              <p className="cm-note" style={{ marginTop: 12 }}>
                {weekMax >= 20 && "週20時間以上になると、年収にかかわらず勤め先の社会保険に入る場合があります（下の囲み）。"}
                交通費が出る方は、健康保険の130万円の壁はもう少し手前です（健康保険では交通費も収入に入れます）。
              </p>
            )}
            {has && next && v.mode === "month" && monthMax > 0 && (
              <div className="cm-breakdown"><div className="cm-breakdown__row">
                <span className="cm-breakdown__name">{wallName}</span>
                <span /><b>月{man(monthMax)}まで</b>
              </div></div>
            )}
            {!has && <p className="cm-note">時給と働く時間（または月給・年収）を入れると、いまの位置が出ます。</p>}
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
