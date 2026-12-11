"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import {
  computeTotals, emptyDoc, formatDateJa, formatYen, invoiceRequirements, isValidRegNoFormat,
  lineAmount, newItem, normalizeRegNo, parseNumber, rateLabel, restoreDoc,
  type InvoiceDoc, type LineItem, type TaxRate,
} from "@/lib/invoice";

const STORAGE_KEY = "hinohara-invoice-v1";

function todayIso(): string {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function sampleDoc(base: InvoiceDoc): InvoiceDoc {
  return {
    ...base,
    kind: "invoice",
    number: "2026-001",
    tradeDate: "2026年12月分",
    dueDate: "",
    subject: "ホームページ更新作業",
    toName: "日野原商店",
    honorific: "御中",
    fromName: base.fromName || "ひのはらデザイン室 山田 花子",
    fromAddress: base.fromAddress || "千葉県日野原市中央一丁目2番3号",
    fromTel: base.fromTel || "0100-88-0000",
    regNo: base.regNo || "T1234567890123",
    bank: base.bank || "日野原信用金庫 本店 普通 1234567 ヤマダ ハナコ",
    note: "",
    priceMode: "excl",
    rounding: "floor",
    items: [
      { ...newItem(10), name: "ページ更新作業", qty: "6", unit: "時間", price: "4000" },
      { ...newItem(10), name: "写真撮影", qty: "1", unit: "式", price: "15000" },
      { ...newItem(8), name: "打ち合わせ用のお弁当", qty: "2", unit: "個", price: "800" },
    ],
  };
}

type Setter = <K extends keyof InvoiceDoc>(key: K, value: InvoiceDoc[K]) => void;

export default function InvoiceMaker() {
  const [doc, setDoc] = useState<InvoiceDoc>(() => emptyDoc(""));
  const [loaded, setLoaded] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  // 保存データの読み込み（この端末のブラウザだけ。どこにも送らない）
  useEffect(() => {
    const today = todayIso();
    let next = emptyDoc(today);
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) next = restoreDoc(JSON.parse(raw), today);
    } catch {
      // 読めないときは空の書類から始める
    }
    // 保存データの読み込みはマウント後に一度だけ行う（サーバー描画とずれないように）
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDoc(next);
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(doc));
    } catch {
      // 保存できない設定のブラウザでも、画面上の作成はそのまま続けられる
    }
  }, [doc, loaded]);

  const set: Setter = (key, value) => setDoc((d) => ({ ...d, [key]: value }));
  const setItem = (id: string, patch: Partial<LineItem>) =>
    setDoc((d) => ({ ...d, items: d.items.map((it) => (it.id === id ? { ...it, ...patch } : it)) }));
  const addItem = () => setDoc((d) => ({ ...d, items: [...d.items, newItem(10)] }));
  const removeItem = (id: string) =>
    setDoc((d) => ({ ...d, items: d.items.length > 1 ? d.items.filter((it) => it.id !== id) : [newItem(10)] }));

  const totals = useMemo(() => computeTotals(doc), [doc]);
  const reqs = useMemo(() => invoiceRequirements(doc), [doc]);
  const isInvoice = doc.kind === "invoice";
  const regNoTyped = doc.regNo.trim() !== "";
  const regNoOk = isValidRegNoFormat(doc.regNo);

  const startNew = () => {
    // 発行者の情報（名前・住所・電話・登録番号・振込先）は残し、宛先と明細を空にする
    setDoc((d) => ({
      ...emptyDoc(todayIso()),
      kind: d.kind,
      fromName: d.fromName, fromAddress: d.fromAddress, fromTel: d.fromTel, regNo: d.regNo, bank: d.bank,
      priceMode: d.priceMode, rounding: d.rounding,
    }));
    setConfirmReset(false);
  };

  return (
    <div className="hc-gd">
      <div className="hc-tool">
        <div className="hc-tool__form">
          <section className="gd-card">
            <div className="gd-card__head"><h2 className="gd-card__title">つくる書類</h2></div>
            <div className="gd-card__body">
              <div className="gd-choice" role="radiogroup" aria-label="書類の種類">
                {([["invoice", "請求書"], ["estimate", "見積書"]] as const).map(([k, label]) => (
                  <button key={k} type="button" className="gd-choice__opt" role="radio" aria-checked={doc.kind === k} onClick={() => set("kind", k)}>
                    {label}
                  </button>
                ))}
              </div>
              <div className="gd-grid" style={{ marginTop: 20 }}>
                <label className="gd-field">
                  <span className="gd-field__label">発行日</span>
                  <input type="date" className="gd-input gd-input--date" value={doc.issueDate} onChange={(e) => set("issueDate", e.target.value)} />
                  <span className="gd-field__note" />
                </label>
                <label className="gd-field">
                  <span className="gd-field__label">{isInvoice ? "支払期限" : "有効期限"}</span>
                  <input type="date" className="gd-input gd-input--date" value={doc.dueDate} onChange={(e) => set("dueDate", e.target.value)} />
                  <span className="gd-field__note">空欄なら書類に出しません</span>
                </label>
                <label className="gd-field">
                  <span className="gd-field__label">書類の番号</span>
                  <input className="gd-input" value={doc.number} placeholder="例 2026-001" onChange={(e) => set("number", e.target.value)} />
                  <span className="gd-field__note" />
                </label>
                <label className="gd-field">
                  <span className="gd-field__label">取引の日付</span>
                  <input className="gd-input" value={doc.tradeDate} placeholder="例 2026年12月分" onChange={(e) => set("tradeDate", e.target.value)} />
                  <span className="gd-field__note">納品日や「12月分」など</span>
                </label>
              </div>
            </div>
          </section>

          <section className="gd-card">
            <div className="gd-card__head"><h2 className="gd-card__title">宛先</h2></div>
            <div className="gd-card__body">
              <div className="gd-grid">
                <label className="gd-field gd-field--wide">
                  <span className="gd-field__label">相手の名前</span>
                  <input className="gd-input" value={doc.toName} placeholder="例 株式会社日野原商店" onChange={(e) => set("toName", e.target.value)} />
                  <span className="gd-field__note" />
                </label>
              </div>
              <div className="gd-choice" role="radiogroup" aria-label="敬称" style={{ marginTop: 12 }}>
                {(["御中", "様"] as const).map((h) => (
                  <button key={h} type="button" className="gd-choice__opt" role="radio" aria-checked={doc.honorific === h} onClick={() => set("honorific", h)}>
                    {h === "御中" ? "御中（会社・団体）" : "様（個人）"}
                  </button>
                ))}
              </div>
              <label className="gd-field" style={{ marginTop: 20 }}>
                <span className="gd-field__label">件名</span>
                <input className="gd-input" value={doc.subject} placeholder="例 ホームページ更新作業" onChange={(e) => set("subject", e.target.value)} />
              </label>
            </div>
          </section>

          <section className="gd-card">
            <div className="gd-card__head"><h2 className="gd-card__title">あなた（発行する人）</h2></div>
            <div className="gd-card__body">
              <div className="gd-grid gd-grid--wide">
                <label className="gd-field">
                  <span className="gd-field__label">名前・屋号</span>
                  <input className="gd-input" value={doc.fromName} placeholder="例 ひのはらデザイン室 山田 花子" onChange={(e) => set("fromName", e.target.value)} />
                  <span className="gd-field__note" />
                </label>
                <label className="gd-field">
                  <span className="gd-field__label">住所</span>
                  <input className="gd-input" value={doc.fromAddress} onChange={(e) => set("fromAddress", e.target.value)} />
                  <span className="gd-field__note" />
                </label>
              </div>
              <div className="gd-grid" style={{ marginTop: 20 }}>
                <label className="gd-field">
                  <span className="gd-field__label">電話番号</span>
                  <input className="gd-input" inputMode="tel" value={doc.fromTel} onChange={(e) => set("fromTel", e.target.value)} />
                  <span className="gd-field__note" />
                </label>
                <label className="gd-field">
                  <span className="gd-field__label">登録番号</span>
                  <input
                    className="gd-input" value={doc.regNo} placeholder="T から始まる13桁"
                    aria-invalid={regNoTyped && !regNoOk}
                    onChange={(e) => set("regNo", e.target.value)}
                    onBlur={() => regNoOk && set("regNo", normalizeRegNo(doc.regNo))}
                  />
                  {regNoTyped && !regNoOk
                    ? <span className="gd-field__note gd-field__note--warn">T と数字13桁の形になっていません</span>
                    : <span className="gd-field__note">インボイス登録をしていなければ空欄</span>}
                </label>
              </div>
              <p className="hc-note" style={{ marginTop: 12 }}>
                ここに入れた内容は、次に開いたときも残ります（この端末のブラウザの中だけに保存し、市には送られません）。
              </p>
            </div>
          </section>

          <section className="gd-card">
            <div className="gd-card__head"><h2 className="gd-card__title">明細</h2></div>
            <div className="gd-card__body">
              <div className="gd-choice" role="radiogroup" aria-label="単価の入れ方">
                <button type="button" className="gd-choice__opt" role="radio" aria-checked={doc.priceMode === "excl"} onClick={() => set("priceMode", "excl")}>単価は税抜</button>
                <button type="button" className="gd-choice__opt" role="radio" aria-checked={doc.priceMode === "incl"} onClick={() => set("priceMode", "incl")}>単価は税込</button>
              </div>
              <div style={{ marginTop: 20 }}>
                {doc.items.map((it, i) => (
                  <div className="gd-item" key={it.id}>
                    <div className="gd-item__head">
                      <span className="gd-item__title">明細 {i + 1}</span>
                      <span className="hc-line-amount">{formatYen(totals.lines.find((l) => l.id === it.id)?.amount ?? 0)}</span>
                      <button type="button" className="gd-btn gd-btn--sm gd-btn--danger" onClick={() => removeItem(it.id)} aria-label={`明細 ${i + 1} を削除`}>削除</button>
                    </div>
                    <label className="gd-field">
                      <span className="gd-field__label">品目</span>
                      <input className="gd-input" value={it.name} placeholder="例 作業費" onChange={(e) => setItem(it.id, { name: e.target.value })} />
                    </label>
                    <div className="gd-grid" style={{ marginTop: 14, gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))" }}>
                      <label className="gd-field">
                        <span className="gd-field__label">数量</span>
                        <input className="gd-input gd-input--num" inputMode="decimal" value={it.qty} onChange={(e) => setItem(it.id, { qty: e.target.value })} />
                        <span className="gd-field__note" />
                      </label>
                      <label className="gd-field">
                        <span className="gd-field__label">単位</span>
                        <input className="gd-input" value={it.unit} placeholder="式・時間・個" onChange={(e) => setItem(it.id, { unit: e.target.value })} />
                        <span className="gd-field__note" />
                      </label>
                      <label className="gd-field">
                        <span className="gd-field__label">単価</span>
                        <span className="gd-input-wrap">
                          <input className="gd-input gd-input--num" inputMode="numeric" value={it.price} onChange={(e) => setItem(it.id, { price: e.target.value })} />
                          <span className="gd-input-wrap__unit">円</span>
                        </span>
                        <span className="gd-field__note">値引きはマイナス</span>
                      </label>
                      <label className="gd-field">
                        <span className="gd-field__label">税率</span>
                        <select className="gd-select" value={it.rate} onChange={(e) => setItem(it.id, { rate: Number(e.target.value) as TaxRate })}>
                          <option value={10}>10%</option>
                          <option value={8}>8%（軽減）</option>
                          <option value={0}>対象外</option>
                        </select>
                        <span className="gd-field__note" />
                      </label>
                    </div>
                  </div>
                ))}
              </div>
              <button type="button" className="gd-btn" style={{ marginTop: 20 }} onClick={addItem}>＋ 明細を追加</button>

              <details className="gd-collapse">
                <summary>端数の処理</summary>
                <div className="gd-collapse__body">
                  <div className="gd-choice" role="radiogroup" aria-label="端数の処理">
                    {([["floor", "切り捨て"], ["round", "四捨五入"], ["ceil", "切り上げ"]] as const).map(([k, label]) => (
                      <button key={k} type="button" className="gd-choice__opt" role="radio" aria-checked={doc.rounding === k} onClick={() => set("rounding", k)}>{label}</button>
                    ))}
                  </div>
                  <p className="hc-note" style={{ marginTop: 10 }}>
                    消費税は、税率ごとに合計してから1回だけ端数を処理します（インボイスのきまり）。迷ったら切り捨てで大丈夫です。
                  </p>
                </div>
              </details>

              <div className="gd-total">
                <div className="gd-total__title">{isInvoice ? "ご請求金額" : "お見積金額"}</div>
                <div className="gd-total__figs">
                  <div className="gd-total__fig is-main"><span>合計（税込）</span><b>{formatYen(totals.total)}</b></div>
                  <div className="gd-total__fig"><span>うち消費税</span><b>{formatYen(totals.tax)}</b></div>
                  <div className="gd-total__fig"><span>税抜</span><b>{formatYen(totals.subtotal)}</b></div>
                </div>
              </div>
            </div>
          </section>

          <section className="gd-card">
            <div className="gd-card__head"><h2 className="gd-card__title">振込先・備考</h2></div>
            <div className="gd-card__body">
              {isInvoice && (
                <label className="gd-field">
                  <span className="gd-field__label">振込先</span>
                  <textarea className="gd-textarea" style={{ minHeight: 80 }} value={doc.bank} placeholder="例 日野原信用金庫 本店 普通 1234567 ヤマダ ハナコ" onChange={(e) => set("bank", e.target.value)} />
                </label>
              )}
              <label className="gd-field" style={{ marginTop: isInvoice ? 20 : 0 }}>
                <span className="gd-field__label">備考</span>
                <textarea className="gd-textarea" style={{ minHeight: 80 }} value={doc.note} placeholder={isInvoice ? "例 振込手数料はご負担ください" : "例 作業開始日はご相談のうえ決めます"} onChange={(e) => set("note", e.target.value)} />
              </label>
            </div>
          </section>

          {isInvoice && (
            <section className="gd-card">
              <div className="gd-card__head"><h2 className="gd-card__title">インボイスの記載事項</h2></div>
              <div className="gd-card__body">
                <ul className="hc-req">
                  {reqs.map((r) => (
                    <li key={r.key}>
                      <span>{r.label}</span>
                      <span className={r.ok ? "hc-req__ok" : "hc-req__ng"}>{r.ok ? "入っています" : "まだです"}</span>
                    </li>
                  ))}
                </ul>
                <p className="hc-note" style={{ marginTop: 10 }}>
                  すべてそろうと、適格請求書（インボイス）として使える形になります。登録番号がない場合も、ふつうの請求書として使えます。
                </p>
              </div>
            </section>
          )}
        </div>

        <div className="hc-tool__preview">
          <div className="hc-tool__bar">
            <button type="button" className="gd-btn gd-btn--primary" onClick={() => window.print()}>印刷・PDFで保存</button>
            <button type="button" className="gd-btn" onClick={() => setDoc((d) => sampleDoc(d))}>見本を入れる</button>
            {confirmReset ? (
              <>
                <button type="button" className="gd-btn gd-btn--danger" onClick={startNew}>宛先と明細を消す</button>
                <button type="button" className="gd-btn gd-btn--ghost" onClick={() => setConfirmReset(false)}>やめる</button>
              </>
            ) : (
              <button type="button" className="gd-btn" onClick={() => setConfirmReset(true)}>新しく作る</button>
            )}
          </div>
          <p className="hc-note" style={{ margin: "4px 0 12px" }}>
            PDFにするときは、印刷の画面で送信先を「PDFに保存」にします。あなたの情報と振込先は残ります。
          </p>
          <div className="hc-sheet-scroll">
            <Sheet doc={doc} />
          </div>
        </div>
      </div>
      {loaded && createPortal(<div className="hc-print-root"><Sheet doc={doc} /></div>, document.body)}
    </div>
  );
}

function unitPrice(input: string): string {
  const p = parseNumber(input);
  return p === null ? "" : formatYen(Math.round(p));
}

function Sheet({ doc }: { doc: InvoiceDoc }) {
  const totals = computeTotals(doc);
  const isInvoice = doc.kind === "invoice";
  const title = isInvoice ? "請求書" : "見積書";
  const incl = doc.priceMode === "incl";
  const items = doc.items.filter((it) => it.name.trim() !== "" || lineAmount(it, doc.rounding) !== 0);
  const hasReduced = items.some((it) => it.rate === 8);
  const regNo = isValidRegNoFormat(doc.regNo) ? normalizeRegNo(doc.regNo) : doc.regNo.trim();

  return (
    <div className="hc-sheet" aria-label={`${title}の仕上がり`}>
      <div className="hc-sheet__title">{title}</div>
      <div className="hc-sheet__meta">
        {doc.number && <div>番号 {doc.number}</div>}
        {doc.issueDate && <div>発行日 {formatDateJa(doc.issueDate)}</div>}
      </div>
      <div className="hc-sheet__parties">
        <div className="hc-sheet__to">
          <div className="hc-sheet__toname">
            {doc.toName ? `${doc.toName} ${doc.honorific}` : <span className="hc-sheet__empty">（宛先）</span>}
          </div>
          <p className="hc-sheet__lead" style={{ marginTop: 12 }}>
            {isInvoice ? "下記のとおりご請求申し上げます。" : "下記のとおりお見積り申し上げます。"}
          </p>
          {doc.subject && <div>件名　{doc.subject}</div>}
          <div className="hc-sheet__amount">
            <span>{isInvoice ? "ご請求金額" : "お見積金額"}</span>
            <b>{formatYen(totals.total)}</b>
            <span>（税込）</span>
          </div>
          <div className="hc-sheet__sub">
            {doc.tradeDate && <div>取引年月日　{doc.tradeDate}</div>}
            {doc.dueDate && <div>{isInvoice ? "お支払期限" : "有効期限"}　{formatDateJa(doc.dueDate)}</div>}
          </div>
        </div>
        <div className="hc-sheet__from">
          <div className="hc-sheet__fromname">{doc.fromName || <span className="hc-sheet__empty">（発行する人）</span>}</div>
          {doc.fromAddress && <div>{doc.fromAddress}</div>}
          {doc.fromTel && <div>電話 {doc.fromTel}</div>}
          {regNo && <div>登録番号 {regNo}</div>}
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th style={{ width: "44%" }}>品目</th>
            <th>数量</th>
            <th>単位</th>
            <th>単価{incl ? "（税込）" : ""}</th>
            <th>金額{incl ? "（税込）" : ""}</th>
          </tr>
        </thead>
        <tbody>
          {items.length === 0 && (
            <tr><td colSpan={5} className="hc-sheet__empty">（明細を入れると、ここに並びます）</td></tr>
          )}
          {items.map((it) => (
            <tr key={it.id}>
              <td>{it.name}{it.rate === 8 ? " ※" : it.rate === 0 ? "（対象外）" : ""}</td>
              <td className="num">{it.qty}</td>
              <td className="c">{it.unit}</td>
              <td className="num">{unitPrice(it.price)}</td>
              <td className="num">{formatYen(totals.lines.find((l) => l.id === it.id)?.amount ?? 0)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <table className="hc-sheet__totals">
        <tbody>
          <tr><td>小計（税抜）</td><td className="num">{formatYen(totals.subtotal)}</td></tr>
          {totals.byRate.map((r) =>
            r.rate === 0 ? (
              <tr key={r.rate}><td>消費税の対象外</td><td className="num">{formatYen(r.amount)}</td></tr>
            ) : (
              <tr key={r.rate}>
                <td>{rateLabel(r.rate)}対象（税抜）<br />消費税（{r.rate}%）</td>
                <td className="num">{formatYen(r.base)}<br />{formatYen(r.tax)}</td>
              </tr>
            ),
          )}
          <tr><td>消費税 合計</td><td className="num">{formatYen(totals.tax)}</td></tr>
          <tr className="grand"><td>合計（税込）</td><td className="num">{formatYen(totals.total)}</td></tr>
        </tbody>
      </table>
      {hasReduced && <div className="hc-sheet__foot">※ は軽減税率（8%）の対象です。</div>}

      {isInvoice && doc.bank && (
        <div className="hc-sheet__box"><b>お振込先</b>{doc.bank}</div>
      )}
      {doc.note && (
        <div className="hc-sheet__box"><b>備考</b>{doc.note}</div>
      )}
    </div>
  );
}
