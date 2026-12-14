"use client";
import { Choice, ManField, man, useStored } from "@/components/commons/Fields";
import { NumField, parseNum } from "@/components/commons/NumField";
import { useRevealOnNarrow } from "@/components/commons/useRevealOnNarrow";
import { parseMan } from "@/lib/tax";
import { NENKIN_REI, ROUGO_SEIKATSUHI, ROUGO_START, monthlyForGoal, rougo } from "@/lib/kurashi-money";

type Setai = "fuufu" | "hitori";
type V = { pension: string; setai: Setai; living: string; age: string; until: string; savings: string };

// 年金の例（厚生労働省が示している令和8年度の額）。押すと、年金と世帯が入る
const REI: { label: string; amount: number; setai: Setai }[] = [
  { label: "夫婦（会社員として40年働いた人と、ずっと扶養に入っていた配偶者）", amount: NENKIN_REI.fuufu, setai: "fuufu" },
  { label: "ひとり（会社員の期間が長かった男性）", amount: NENKIN_REI.kaishaOtoko, setai: "hitori" },
  { label: "ひとり（会社員の期間が長かった女性）", amount: NENKIN_REI.kaishaOnna, setai: "hitori" },
  { label: "ひとり（自営業の期間が長かった男性）", amount: NENKIN_REI.jieiOtoko, setai: "hitori" },
  { label: "ひとり（自営業の期間が長かった女性）", amount: NENKIN_REI.jieiOnna, setai: "hitori" },
];

// 増え方はだれにもわからないので、1つの割合だけを出さず、いつも3つを並べる
const RATES = [0, 3, 5];

const toManStr = (yen: number) => String(Math.round(yen / 1000) / 10);

export default function Rougo() {
  const [v, setV] = useStored<V>("hinohara-rougo-v1", { pension: "", setai: "fuufu", living: "", age: "40", until: "95", savings: "" });
  const set = <K extends keyof V>(k: K, val: V[K]) => setV((p) => ({ ...p, [k]: val }));
  const pension = parseMan(v.pension);
  const livingDefault = ROUGO_SEIKATSUHI[v.setai];
  const living = v.living.trim() === "" ? livingDefault : parseMan(v.living);
  const age = Math.min(94, Math.round(parseNum(v.age)));
  const until = Math.max(ROUGO_START + 1, Math.min(110, Math.round(parseNum(v.until)) || 95));
  const savings = parseMan(v.savings);
  const ready = pension > 0;
  const r = ready ? rougo({ pension, living, age, until, savings }) : null;
  const previewRef = useRevealOnNarrow<HTMLDivElement>(ready);
  const setaiLabel = v.setai === "fuufu" ? "夫婦" : "ひとり";
  return (
    <div className="cm-app"><div className="cm-tool" data-steps>
      <div className="cm-tool__form">
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">年金の見込みを入れる</h2></div>
          <div className="cm-card__body">
            <ManField label="65歳から受け取る年金（1か月）" note="毎年の誕生月に届く「ねんきん定期便」に書いてあります。夫婦なら2人の合計です。1年の額が書いてあるときは、12で割ってください。" value={v.pension} placeholder="例 23.7" onChange={(x) => set("pension", x)} />
            <details className="cm-collapse" style={{ marginTop: 16 }}>
              <summary>わからないときは、例から選ぶ</summary>
              <div className="cm-collapse__body">
                <p className="cm-note" style={{ marginTop: 0 }}>厚生労働省が示している、令和8年度の年金額の例です（1か月）。</p>
                <div style={{ display: "grid", gap: 8 }}>
                  {REI.map((x) => (
                    <button key={x.label} type="button" className="cm-btn cm-btn--ghost cm-btn--sm" style={{ justifyContent: "space-between", textAlign: "left", height: "auto", padding: "10px 14px" }}
                      onClick={() => setV((p) => ({ ...p, pension: toManStr(x.amount), setai: x.setai }))}>
                      <span>{x.label}</span><b style={{ whiteSpace: "nowrap" }}>{man(Math.round(x.amount / 100) * 100)}</b>
                    </button>
                  ))}
                </div>
              </div>
            </details>
            <details className="cm-collapse" style={{ marginTop: 12 }}>
              <summary>条件を変える（いまは {setaiLabel}・生活費 月{man(Math.round(living / 1000) * 1000)}・{age}歳から・{until}歳まで）</summary>
              <div className="cm-collapse__body">
                <Choice label="世帯" value={v.setai} options={[["fuufu", "夫婦"], ["hitori", "ひとり"]]} onChange={(x) => set("setai", x)} />
                <ManField label="老後の生活費（1か月）" note={`空のままなら、65歳以上の${setaiLabel}の世帯の平均 ${man(Math.round(livingDefault / 1000) * 1000)}（総務省「家計調査」2025年）で計算します`} value={v.living} placeholder={toManStr(livingDefault)} onChange={(x) => set("living", x)} />
                <NumField label="いまの年齢" unit="歳" value={v.age} onChange={(x) => set("age", x)} />
                <NumField label="何歳までの分を考えるか" unit="歳" note="長生きしたときに備えて、長めに見ておく方法もあります" value={v.until} onChange={(x) => set("until", x)} />
                <ManField label="老後に使える貯え" note="いまの貯金と、退職金の見込みなど。なければ空のまま" value={v.savings} onChange={(x) => set("savings", x)} />
              </div>
            </details>
          </div>
        </section>
      </div>
      <div className="cm-tool__preview" ref={previewRef}>
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">年金で足りない分</h2></div>
          <div className="cm-card__body">
            {!r ? (
              <p className="cm-note">年金の見込みを入れると、ここに結果が出ます。たとえば、夫婦の例の「23.7」と入れてみてください。</p>
            ) : r.gapMonthly === 0 ? (
              <div className="cm-answer" aria-live="polite">
                <div className="cm-answer__label">毎月の生活費は</div>
                <div className="cm-answer__value cm-tick">年金でまかなえる見込み</div>
                <div className="cm-answer__sub">年金の手取り（約{man(Math.round(r.net / 1000) * 1000)}）が、生活費（{man(Math.round(living / 1000) * 1000)}）を上回っています。病気や家の修理など、ときどきの出費には貯えで備えます。</div>
              </div>
            ) : (
              <>
                <div className="cm-answer" aria-live="polite">
                  <div className="cm-answer__label">{Math.max(age, ROUGO_START)}歳から{until}歳までの{r.years}年で足りない分</div>
                  <div key={r.need} className="cm-answer__value cm-tick">約{man(Math.round(r.need / 100_000) * 100_000)}</div>
                  <div className="cm-answer__sub">1か月あたり約<b>{man(Math.round(r.gapMonthly / 1000) * 1000)}</b>の不足が、{r.years}年続く場合です。</div>
                </div>
                <div className="cm-breakdown"><div className="cm-breakdown__row"><span className="cm-breakdown__name">生活費（1か月）</span><span /><b>{man(living)}</b></div></div>
                <div className="cm-breakdown"><div className="cm-breakdown__row"><span className="cm-breakdown__name">年金の手取り（1か月）</span><span /><b>{man(r.net)}</b></div></div>
                {savings > 0 && <div className="cm-breakdown"><div className="cm-breakdown__row"><span className="cm-breakdown__name">老後に使える貯え</span><span /><b>{man(savings)}</b></div></div>}
                <p className="cm-note" style={{ marginTop: 8 }}>年金の手取りは、年金から引かれる税金と保険料を1割として見ています。</p>
              </>
            )}
          </div>
        </section>
        {r && r.need > 0 && (
          <section className="cm-card" style={{ marginTop: 16 }}>
            <div className="cm-card__head"><h2 className="cm-card__title">今から備える額</h2></div>
            <div className="cm-card__body">
              {r.toPrepare === 0 ? (
                <p className="cm-note" style={{ color: "var(--cm-ink)" }}>老後に使える貯え（{man(savings)}）で、足りない分をまかなえる見込みです。</p>
              ) : r.yearsToStart === 0 ? (
                <p className="cm-note" style={{ color: "var(--cm-ink)" }}>足りない分のうち、貯えでまかなえないのは約<b>{man(Math.round(r.toPrepare / 100_000) * 100_000)}</b>です。働いて得る収入や、生活費の見直しで埋めることも考えられます。</p>
              ) : (
                <>
                  <p className="cm-note" style={{ color: "var(--cm-ink)" }}>
                    {savings > 0 ? <>貯えを引いた約<b>{man(Math.round(r.toPrepare / 100_000) * 100_000)}</b>を、</> : null}
                    {age}歳から{ROUGO_START}歳までの{r.yearsToStart}年でためるには、毎月これだけ積み立てます（年齢は「条件を変える」で変えられます）。お金が増える割合はだれにもわからないため、3つの場合を並べています。
                  </p>
                  {RATES.map((rate) => (
                    <div className="cm-breakdown" key={rate}>
                      <div className="cm-breakdown__row">
                        <span className="cm-breakdown__name">{rate === 0 ? "増えない場合（預金など）" : `1年に${rate}%ずつ増えた場合`}</span>
                        <span />
                        <b>毎月{man(Math.round(monthlyForGoal(r.toPrepare, r.yearsToStart, rate) / 100) * 100)}</b>
                      </div>
                    </div>
                  ))}
                </>
              )}
            </div>
          </section>
        )}
        <p className="cm-note" style={{ marginTop: 12 }}>いまの物価と年金額のままで計算した目安です。介護や家の修理など、ときどきの大きな出費は入っていません。投資では、値下がりして元本を下回ることもあります。</p>
      </div>
    </div></div>
  );
}
