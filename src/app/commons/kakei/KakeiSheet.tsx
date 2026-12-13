"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import Icon from "@/components/commons/Icon";
import {
  CATEGORIES, GROUP_LABEL, computeKakei, parseYen, emptyKakei, formatMan, formatYen, restoreKakei,
  type Entry, type Group, type KakeiDoc, type KakeiResult,
} from "@/lib/kakei";

const STORAGE_KEY = "hinohara-kakei-v1";
const GROUPS: Group[] = ["fixed", "variable", "saving"];
// はじめに見せるのは、多くの家計に共通する大きな費目だけ。ほかは「くわしく分けて入れる」で出す
const BASIC = new Set(["housing", "utilities", "telecom", "insurance", "car", "food", "other", "saving"]);
const COLORS: Record<Group, string> = { fixed: "var(--cm-c-2)", variable: "var(--cm-c-1)", saving: "var(--cm-c-3)" };

// 見本: 夫婦と子ども1人、手取り月30万円の家計（架空）
function sampleDoc(): KakeiDoc {
  const d = emptyKakei();
  const set = (k: string, now: string, after = "") => { d.entries[k] = { now, after }; };
  d.income = "300000";
  d.bonus = "500000";
  d.deposits = "1200000";
  set("housing", "78000");
  set("utilities", "15000");
  set("telecom", "16000", "6000");
  set("insurance", "28000", "20000");
  set("car", "20000");
  set("education", "15000");
  set("subscription", "6000", "3000");
  set("food", "58000");
  set("daily", "8000");
  set("medical", "3000");
  set("clothing", "8000");
  set("leisure", "8000");
  set("allowance", "20000");
  set("other", "5000");
  set("saving", "10000", "20000");
  // 見本も、入力を離れたときと同じ「3桁区切り」で見せる
  d.income = tidy(d.income); d.bonus = tidy(d.bonus); d.deposits = tidy(d.deposits);
  for (const k of Object.keys(d.entries)) d.entries[k] = { now: tidy(d.entries[k].now), after: tidy(d.entries[k].after) };
  return d;
}

export default function KakeiSheet() {
  const [doc, setDoc] = useState<KakeiDoc>(emptyKakei);
  const [loaded, setLoaded] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [detail, setDetail] = useState(false); // 費目をくわしく分けるか
  const [review, setReview] = useState(false); // 「見直し後」の列を出すか

  // 保存データの読み込み（この端末のブラウザだけ。どこにも送らない）
  useEffect(() => {
    let next = emptyKakei();
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) next = restoreKakei(JSON.parse(raw));
    } catch {
      // 読めないときは空のシートから始める
    }
    // 保存データの読み込みはマウント後に一度だけ行う（サーバー描画とずれないように）
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDoc(next);
    // 前にくわしく入れた人・見直しを試した人には、その画面のまま出す
    setDetail(CATEGORIES.some((c) => !BASIC.has(c.key) && next.entries[c.key].now.trim() !== ""));
    setReview(CATEGORIES.some((c) => next.entries[c.key].after.trim() !== ""));
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(doc));
    } catch {
      // 保存できない設定のブラウザでも、画面上の計算はそのまま続けられる
    }
  }, [doc, loaded]);

  const setTop = (key: "income" | "bonus" | "deposits", value: string) => setDoc((d) => ({ ...d, [key]: value }));
  const setEntry = (key: string, patch: Partial<Entry>) =>
    setDoc((d) => ({ ...d, entries: { ...d.entries, [key]: { ...d.entries[key], ...patch } } }));

  const r = useMemo(() => computeKakei(doc), [doc]);

  return (
    <div className="cm-app">
      <div className="cm-tool">
        <div className="cm-tool__form">
          <div className="cm-tool__bar" style={{ marginTop: 0, marginBottom: 12 }}>
            <button type="button" className="cm-btn cm-btn--sm" onClick={() => { setDoc(sampleDoc()); setDetail(true); setReview(true); }}><Icon name="sparkle" />見本を入れる</button>
            {!confirmReset ? (
              <button type="button" className="cm-btn cm-btn--sm" onClick={() => setConfirmReset(true)}><Icon name="reset" />はじめから入れ直す</button>
            ) : (
              <>
                <button type="button" className="cm-btn cm-btn--sm cm-btn--danger" onClick={() => { setDoc(emptyKakei()); setConfirmReset(false); setDetail(false); setReview(false); }}>
                  すべて消す
                </button>
                <button type="button" className="cm-btn cm-btn--sm cm-btn--ghost" onClick={() => setConfirmReset(false)}>やめる</button>
              </>
            )}
          </div>

          <section className="cm-card">
            <div className="cm-card__head"><h2 className="cm-card__title">収入</h2></div>
            <div className="cm-card__body">
              <YenField label="毎月の手取り" note="家族の分を合わせた、口座に入る金額" value={doc.income} onChange={(v) => setTop("income", v)} />
              <details className="cm-collapse" open={doc.bonus.trim() !== "" || doc.deposits.trim() !== "" || undefined}>
                <summary>ボーナスと預貯金も入れる</summary>
                <div className="cm-collapse__body cm-grid">
                  <YenField label="ボーナスの手取り（1年分）" note="なければ空欄" value={doc.bonus} onChange={(v) => setTop("bonus", v)} />
                  <YenField label="今の預貯金" note="すぐ引き出せるお金の合計" value={doc.deposits} onChange={(v) => setTop("deposits", v)} />
                </div>
              </details>
            </div>
          </section>

          {(detail ? GROUPS : (["all"] as const)).map((g, gi, list) => (
            <section className="cm-card" key={g}>
              <div className="cm-card__head">
                <h2 className="cm-card__title">{g === "all" ? "毎月の支出と貯蓄" : GROUP_LABEL[g]}</h2>
              </div>
              <div className="cm-card__body">
                {gi === 0 && (
                  <p className="cm-note" style={{ marginBottom: 12 }}>
                    1か月あたりのだいたいの金額で大丈夫です。年払いのものは12で割ってください。
                    {review && "「見直し後」は、変えられそうな費目だけ入れれば大丈夫です（空欄は今と同じとみなします）。"}
                  </p>
                )}
                <div className={`cm-entries cm-kakei-entries${review ? "" : " cm-kakei-entries--single"}`}>
                  <div className="cm-entries__head"><span>費目</span><span>今（月）</span>{review && <span>見直し後</span>}</div>
                  {CATEGORIES.filter((c) => (g === "all" ? BASIC.has(c.key) : c.group === g)).map((c) => {
                    const e = doc.entries[c.key];
                    const line = r.lines.find((l) => l.key === c.key)!;
                    return (
                      <div className="cm-entry" key={c.key}>
                        <div className="cm-kakei-name">
                          <span>{c.label}</span>
                          <small>{!detail && c.key === "other" ? "日用品・こづかい・服・医療・趣味など" : c.example}</small>
                        </div>
                        <label className="cm-field">
                          <span className="cm-visually-hidden">{c.label}（今）</span>
                          <span className="cm-input-wrap">
                            <input className="cm-input cm-input--num" inputMode="numeric" value={e.now} placeholder="0" onChange={(ev) => setEntry(c.key, { now: ev.target.value })} onBlur={() => setEntry(c.key, { now: tidy(e.now) })} />
                            <span className="cm-input-wrap__unit">円</span>
                          </span>
                        </label>
                        {review && <label className="cm-field">
                          <span className="cm-visually-hidden">{c.label}（見直し後）</span>
                          <span className="cm-input-wrap">
                            <input className="cm-input cm-input--num" inputMode="numeric" value={e.after} placeholder={e.now ? tidy(e.now) : "0"} onChange={(ev) => setEntry(c.key, { after: ev.target.value })} onBlur={() => setEntry(c.key, { after: tidy(e.after) })} />
                            <span className="cm-input-wrap__unit">円</span>
                          </span>
                        </label>}
                        {line.overGuide && (
                          <details className="cm-entry__sub cm-kakei-guide">
                            <summary>
                              <span className="cm-kakei-guide__tag">
                                手取りの{line.share}%・目安{c.guide}%{c.group === "saving" ? "以上" : "まで"}
                              </span>
                              <span className="cm-kakei-guide__more">見直しのヒント</span>
                            </summary>
                            <p>{c.hint}</p>
                          </details>
                        )}
                      </div>
                    );
                  })}
                </div>
                {gi === list.length - 1 && (!detail || !review) && (
                  <div className="cm-kakei-more">
                    {!detail && <button type="button" className="cm-btn cm-btn--sm" onClick={() => setDetail(true)}><Icon name="plus" />くわしく分けて入れる</button>}
                    {!review && <button type="button" className="cm-btn cm-btn--sm" onClick={() => setReview(true)}><Icon name="sparkle" />見直しを試す</button>}
                  </div>
                )}
              </div>
            </section>
          ))}
        </div>

        <div className="cm-tool__preview">
          <Result r={r} />
          <div className="cm-tool__bar">
            <button type="button" className="cm-btn cm-btn--primary" onClick={() => window.print()}><Icon name="print" />印刷・PDFで保存</button>
          </div>
          <p className="cm-note" style={{ margin: "4px 0 0" }}>
            家計の相談に行くときに持っていくと、話が早く進みます。PDFにするときは、印刷の画面で送信先を「PDFに保存」にします。
          </p>
        </div>
      </div>
      {loaded && createPortal(<div className="cm-print-root"><PrintSheet r={r} /></div>, document.body)}
    </div>
  );
}

/** 入力を離れたら「300,000」のように3桁ごとに区切って見やすくする（読めない入力はそのまま） */
function tidy(v: string): string {
  const n = parseYen(v);
  return n > 0 ? n.toLocaleString("ja-JP") : v.trim() === "" ? "" : v;
}

function YenField({ label, note, value, onChange }: { label: string; note: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="cm-field">
      <span className="cm-field__label">{label}</span>
      <span className="cm-input-wrap">
        <input className="cm-input cm-input--num" inputMode="numeric" value={value} placeholder="0" onChange={(e) => onChange(e.target.value)} onBlur={() => onChange(tidy(value))} />
        <span className="cm-input-wrap__unit">円</span>
      </span>
      <span className="cm-field__note">{note}</span>
    </label>
  );
}

const VERDICT = {
  deficit: { cls: "cm-verdict--danger", title: (r: KakeiResult) => `毎月 ${formatYen(-r.now.balance)} の赤字です`,
    desc: "まずは毎月かならずかかる固定費（住まい・通信・保険・車）から見直すと、効果が毎月続きます。ボーナスで埋めている場合も、毎月の収支を黒字にしておくと安心です。" },
  thin: { cls: "cm-verdict--warn", title: () => "黒字ですが、貯蓄に回る額は少なめです",
    desc: "手取りの1割をたまるお金にするのがひとつの目安です。固定費をひとつ見直して、その分を先取り貯蓄に回してみましょう。" },
  ok: { cls: "cm-verdict--good", title: () => "毎月お金がたまる家計です",
    desc: "このまま続けましょう。急な出費に備える預貯金（生活防衛資金）があるかも確かめておくと安心です。" },
} as const;

function Result({ r }: { r: KakeiResult }) {
  if (r.income === 0) {
    return (
      <section className="cm-card">
        <div className="cm-card__head"><h2 className="cm-card__title">結果</h2></div>
        <div className="cm-card__body">
          <p className="cm-note">「毎月の手取り」と支出を入れると、ここに毎月の残りや見直しの効果が出ます。まず試すなら「見本を入れる」を押してください。</p>
        </div>
      </section>
    );
  }
  const v = VERDICT[r.verdict];
  const max = Math.max(r.income, r.now.spending + r.now.saving, 1);
  return (
    <section className="cm-card">
      <div className="cm-card__head"><h2 className="cm-card__title">結果</h2></div>
      <div className="cm-card__body">
        <div className={`cm-verdict ${v.cls}`} style={{ paddingTop: 0, borderTop: 0 }} aria-live="polite">
          <div className="cm-verdict__eyebrow">今の家計</div>
          <div className="cm-verdict__title">{v.title(r)}</div>
          <p className="cm-verdict__desc">{v.desc}</p>
          <div className="cm-stats">
            <div className="cm-stat">
              <span className="cm-stat__label">毎月の残り</span>
              <span key={r.now.balance} className={`cm-stat__value cm-tick${r.now.balance < 0 ? " cm-neg" : ""}`}>{formatYen(r.now.balance)}</span>
              <span className="cm-stat__sub">手取り − 支出 − 先取り貯蓄</span>
            </div>
            <div className="cm-stat cm-stat--accent">
              <span className="cm-stat__label">1年でたまるお金</span>
              <span key={r.now.yearly} className={`cm-stat__value cm-tick${r.now.yearly < 0 ? " cm-neg" : ""}`}>{formatMan(r.now.yearly)}</span>
              <span className="cm-stat__sub">先取り貯蓄と残りとボーナス</span>
            </div>
          </div>
        </div>

        <h3 className="cm-kakei-h3">手取りのゆくえ</h3>
        {GROUPS.map((g) => {
          const amount = g === "fixed" ? r.now.fixed : g === "variable" ? r.now.variable : r.now.saving;
          const share = Math.round((amount / r.income) * 1000) / 10;
          return (
            <div className="cm-breakdown" key={g}>
              <div className="cm-breakdown__row">
                <span className="cm-breakdown__name">{GROUP_LABEL[g]}</span>
                <span className="cm-breakdown__pct">{share}%</span>
                <b>{formatYen(amount)}</b>
                <span className="cm-breakdown__bar"><i style={{ "--w": `${(amount / max) * 100}%`, "--c": COLORS[g] } as CSSProperties} /></span>
              </div>
            </div>
          );
        })}

        {r.hasAfter && (
          <div className="cm-callout cm-callout--accent" style={{ marginTop: 20 }}>
            <div className="cm-callout__title">見直しの効果</div>
            {r.cut > 0 ? (
              <>
                <p>支出が毎月 <b>{formatYen(r.cut)}</b> 減ります。1年で <b>{formatMan(r.cut * 12)}</b>、10年で <b>{formatMan(r.cut * 120)}</b> です。</p>
                <p style={{ marginTop: 6 }}>見直し後の1年でたまるお金は <b>{formatMan(r.after.yearly)}</b> になります（今より {formatMan(r.after.yearly - r.now.yearly)} 多い）。</p>
              </>
            ) : (
              <p>見直し後の1年でたまるお金は <b>{formatMan(r.after.yearly)}</b> です（今との差 {formatMan(r.after.yearly - r.now.yearly)}）。</p>
            )}
          </div>
        )}

        <h3 className="cm-kakei-h3">急な出費への備え</h3>
        <p className="cm-note" style={{ color: "var(--cm-ink)" }}>
          病気や仕事の変化に備えて、生活費の半年分（
          <b>{formatMan(r.emergencyTarget)}</b>）を、すぐ引き出せる預貯金で持っておくとひとつの安心になります。
          {r.emergencyMonths !== null && (
            r.deposits > 0
              ? <>今の預貯金で、およそ <b>{r.emergencyMonths}か月</b> 暮らせます。</>
              : <>「今の預貯金」を入れると、何か月暮らせるかが分かります。</>
          )}
        </p>
        <p className="cm-note" style={{ marginTop: 6, fontSize: 12.5 }}>
          ※ 目安の割合や月数は、家族の人数・住む地域・働き方で大きく変わります。決まりではなく、見直す場所を探す手がかりとして使ってください。
        </p>
      </div>
    </section>
  );
}

function PrintSheet({ r }: { r: KakeiResult }) {
  const today = new Date();
  const dateJa = `${today.getFullYear()}年${today.getMonth() + 1}月${today.getDate()}日`;
  return (
    <div className="cm-sheet cm-sheet--compact" aria-label="家計の見直しシート（印刷用）">
      <div className="cm-sheet__title" style={{ letterSpacing: "0.2em" }}>家計の見直しシート</div>
      <div className="cm-sheet__meta"><div>作成日 {dateJa}</div><div>日野原市 ひのはらコモンズ</div></div>
      <table style={{ marginTop: 12 }}>
        <tbody>
          <tr><th style={{ width: "40%", textAlign: "left" }}>毎月の手取り</th><td className="num">{formatYen(r.income)}</td></tr>
          <tr><th style={{ textAlign: "left" }}>ボーナスの手取り（1年分）</th><td className="num">{formatYen(r.bonus)}</td></tr>
          <tr><th style={{ textAlign: "left" }}>今の預貯金</th><td className="num">{formatYen(r.deposits)}</td></tr>
        </tbody>
      </table>
      <table style={{ marginTop: 12 }}>
        <thead>
          <tr><th>費目</th><th>今（月）</th><th>手取りに対して</th><th>見直し後（月）</th><th>差</th></tr>
        </thead>
        <tbody>
          {GROUPS.map((g) => (
            <PrintGroup key={g} g={g} r={r} />
          ))}
        </tbody>
      </table>
      <table className="cm-sheet__totals">
        <tbody>
          <tr><td>毎月の残り（今 → 見直し後）</td><td className="num">{formatYen(r.now.balance)} → {formatYen(r.after.balance)}</td></tr>
          <tr><td>1年でたまるお金（今 → 見直し後）</td><td className="num">{formatMan(r.now.yearly)} → {formatMan(r.after.yearly)}</td></tr>
          <tr className="grand"><td>見直しで減る支出（月）</td><td className="num">{formatYen(r.cut)}</td></tr>
        </tbody>
      </table>
      <div className="cm-sheet__foot">＊ は、よく使われる目安の割合から外れている費目です（家族の人数や地域で目安は変わります）。</div>
      <div className="cm-sheet__box"><b>相談したいこと・メモ</b>{"\n\n\n"}</div>
    </div>
  );
}

function PrintGroup({ g, r }: { g: Group; r: KakeiResult }) {
  const cats = CATEGORIES.filter((c) => c.group === g);
  return (
    <>
      <tr><td colSpan={5} style={{ background: "#f6f6f6", fontWeight: 700 }}>{GROUP_LABEL[g]}</td></tr>
      {cats.map((c) => {
        const l = r.lines.find((x) => x.key === c.key)!;
        if (l.now === 0 && l.after === 0) return null;
        const diff = l.after - l.now;
        return (
          <tr key={c.key}>
            <td>{c.label}</td>
            <td className="num">{formatYen(l.now)}</td>
            <td className="num">{l.share === null ? "" : `${l.share}%`}{l.overGuide ? " ＊" : ""}</td>
            <td className="num">{formatYen(l.after)}</td>
            <td className="num">{diff === 0 ? "" : formatYen(diff)}</td>
          </tr>
        );
      })}
    </>
  );
}
