"use client";
import Link from "next/link";
import { Choice, man, useStored } from "@/components/commons/Fields";
import { NumField, parseNum } from "@/components/commons/NumField";
import { useRevealOnNarrow } from "@/components/commons/useRevealOnNarrow";
import { DAIGAKU, DAIGAKU_NEN, GAKUSHUHI, SHINRO, type Gakko, daigakuTotal, gakushuhiRest, jidouTeate, monthlyForGoal, type Setchi } from "@/lib/kurashi-money";

type V = { age: string; youchien: "none" | Setchi; jun: "1" | "3" };

const SETCHI: Record<Setchi, string> = { kou: "公立", shi: "私立" };
const ichi = (n: number) => `約${man(Math.round(n / 10_000) * 10_000)}`;
const small = { display: "block", fontWeight: 400, fontSize: 12.5, color: "var(--cm-ink-3)" } as const;

/** いまの年齢から先に通う学校だけを「小学校 公立・中学校 公立…」と並べる */
function stages(age: number, s: Record<"shou" | "chuu" | "kou", Setchi>, youchien: Setchi | null) {
  const list: [Gakko, Setchi | null][] = [["youchien", youchien], ["shou", s.shou], ["chuu", s.chuu], ["kou", s.kou]];
  return list
    .filter(([g, x]) => x && age < GAKUSHUHI[g].from + GAKUSHUHI[g].years)
    .map(([g, x], i) => <span key={g} style={{ whiteSpace: "nowrap" }}>{i > 0 ? "・" : ""}{GAKUSHUHI[g].label} {SETCHI[x!]}</span>);
}

export default function Kyouikuhi() {
  const [v, setV] = useStored<V>("hinohara-kyouikuhi-v1", { age: "", youchien: "none", jun: "1" });
  const set = <K extends keyof V>(k: K, val: V[K]) => setV((p) => ({ ...p, [k]: val }));
  const ready = v.age.trim() !== "";
  const age = Math.min(30, Math.round(parseNum(v.age)));
  const yearsTo18 = Math.max(0, 18 - age);
  const youchien = v.youchien === "none" ? null : v.youchien;
  const teate = jidouTeate(age, v.jun === "3");
  const previewRef = useRevealOnNarrow<HTMLDivElement>(ready);
  return (
    <div className="cm-app"><div className="cm-tool" data-steps>
      <div className="cm-tool__form">
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">子どもの年齢を入れる</h2></div>
          <div className="cm-card__body">
            <NumField label="子どもの年齢" unit="歳" note="これから生まれる子は「0」。きょうだいがいるときは、1人ずつ入れてください" value={v.age} placeholder="例 3" onChange={(x) => set("age", x)} />
            <details className="cm-collapse" style={{ marginTop: 20 }}>
              <summary>条件を変える（いまは 幼稚園の分{youchien ? `を${SETCHI[youchien]}で入れる` : "は入れない"}・{v.jun === "3" ? "第3子以降" : "第1子か第2子"}）</summary>
              <div className="cm-collapse__body">
                <Choice label="3歳から5歳の幼稚園の分" value={v.youchien} options={[["none", "入れない"], ["kou", "公立"], ["shi", "私立"]]} onChange={(x) => set("youchien", x)} />
                <p className="cm-field__note" style={{ marginTop: -8 }}>保育所などに通うときは「入れない」を選んでください。</p>
                <Choice label="子どもの順番（児童手当の額が変わります）" value={v.jun} options={[["1", "第1子・第2子"], ["3", "第3子以降"]]} onChange={(x) => set("jun", x)} />
              </div>
            </details>
          </div>
        </section>
      </div>
      <div className="cm-tool__preview" ref={previewRef}>
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">高校卒業までにかかるお金</h2></div>
          <div className="cm-card__body">
            {!ready ? (
              <p className="cm-note">子どもの年齢を入れると、ここに進路ごとの額が出ます。たとえば「3」と入れてみてください。</p>
            ) : age >= 18 ? (
              <p className="cm-note">高校卒業までの分は、もうかかり終えています。下の大学の額をご覧ください。</p>
            ) : (
              <>
                <p className="cm-note" style={{ color: "var(--cm-ink)" }}>{age}歳から高校卒業まで、学校・給食・塾や習いごとにかかるお金です。食費などの生活費は入っていません。</p>
                {SHINRO.filter((s) => !(s.key === "shou-shi" && age >= 12) && !(s.key === "chuu-shi" && age >= 15)).map((s) => (
                  <div className="cm-breakdown" key={s.key}>
                    <div className="cm-breakdown__row">
                      <span className="cm-breakdown__name">{s.label}<small style={small}>{stages(age, s, youchien)}</small></span>
                      <span />
                      <b>{ichi(gakushuhiRest(age, s, youchien))}</b>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
        </section>
        {ready && (
          <section className="cm-card" style={{ marginTop: 16 }}>
            <div className="cm-card__head"><h2 className="cm-card__title">大学の{DAIGAKU_NEN}年間に納めるお金</h2></div>
            <div className="cm-card__body">
              <p className="cm-note" style={{ color: "var(--cm-ink)" }}>入学料と、{DAIGAKU_NEN}年分の授業料・施設設備費の合計です。{yearsTo18 > 0 ? `18歳の春までの${yearsTo18}年で、預金でためる場合の毎月の額も出しています。` : ""}</p>
              {DAIGAKU.map((d) => {
                const total = daigakuTotal(d);
                return (
                  <div className="cm-breakdown" key={d.key}>
                    <div className="cm-breakdown__row">
                      <span className="cm-breakdown__name">{d.label}<small style={small}>{yearsTo18 > 0 ? `毎月${man(Math.round(monthlyForGoal(total, yearsTo18, 0) / 100) * 100)}ずつためると入学までに届きます` : `入学料 ${ichi(d.nyugaku)}・1年に ${ichi(d.nenkan)}`}</small></span>
                      <span />
                      <b>{ichi(total)}</b>
                    </div>
                  </div>
                );
              })}
              <p className="cm-note" style={{ marginTop: 12 }}>家を出て通う場合の家賃や仕送りは入っていません。増える割合を変えて比べるときは、<Link href="/commons/tsumitate">つみたて投資の計算</Link>が使えます。</p>
            </div>
          </section>
        )}
        {ready && teate > 0 && (
          <section className="cm-card" style={{ marginTop: 16 }}>
            <div className="cm-card__head"><h2 className="cm-card__title">児童手当で受け取れる額</h2></div>
            <div className="cm-card__body">
              <div className="cm-answer" aria-live="polite">
                <div className="cm-answer__label">{age}歳から高校卒業まで（{v.jun === "3" ? "第3子以降" : "第1子・第2子"}）</div>
                <div key={teate} className="cm-answer__value cm-tick">{ichi(teate)}</div>
                <div className="cm-answer__sub">使わずにためておくと、大学の入学のときの備えになります。</div>
              </div>
            </div>
          </section>
        )}
        <p className="cm-note" style={{ marginTop: 12 }}>いまの学費のままで計算した目安です。学費は、学校や地域によって大きく違います。</p>
      </div>
    </div></div>
  );
}
