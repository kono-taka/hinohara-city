"use client";
import { useRevealOnNarrow } from "@/components/commons/useRevealOnNarrow";
// PDFをまとめる・分ける。読み込み・書き出しは、すべてこの端末のブラウザの中で行う（市には送らない）
import { useEffect, useRef, useState } from "react";
import { PDFDocument } from "pdf-lib";
import Icon from "@/components/commons/Icon";
import { Choice, useStored } from "@/components/commons/Fields";
import { formatBytes } from "@/lib/shashin";
import { move, parseRanges, pdfName } from "@/lib/pdftools";

type Mode = "merge" | "pick" | "each";
type Doc = { id: string; name: string; size: number; pages: number; bytes: ArrayBuffer; error?: string };
type Out = { url: string; name: string; size: number; pages: number };

async function load(file: File): Promise<Doc> {
  const id = `${Date.now()}-${Math.random()}`;
  const bytes = await file.arrayBuffer();
  try {
    const doc = await PDFDocument.load(bytes);
    return { id, name: file.name, size: file.size, pages: doc.getPageCount(), bytes };
  } catch (e) {
    const locked = /encrypt/i.test(String(e));
    return { id, name: file.name, size: file.size, pages: 0, bytes, error: locked ? "パスワードがかかったPDFは扱えません。" : "このPDFは読み込めませんでした。" };
  }
}

async function copyPages(src: ArrayBuffer[], pick: (doc: PDFDocument, i: number) => number[]) {
  const out = await PDFDocument.create();
  for (let i = 0; i < src.length; i++) {
    const doc = await PDFDocument.load(src[i]);
    const pages = await out.copyPages(doc, pick(doc, i));
    pages.forEach((p) => out.addPage(p));
  }
  return out;
}

export default function PdfTool() {
  const [s, setS] = useStored<{ mode: Mode }>("hinohara-pdf-v1", { mode: "merge" });
  const [docs, setDocs] = useState<Doc[]>([]);
  const [range, setRange] = useState("");
  const [outs, setOuts] = useState<Out[]>([]);
  const [busy, setBusy] = useState(false);
  const [drag, setDrag] = useState(false);
  const urls = useRef<string[]>([]);
  useEffect(() => () => urls.current.forEach((u) => URL.revokeObjectURL(u)), []);

  const multi = s.mode === "merge";
  const one = docs[0];
  const parsed = one && !one.error ? parseRanges(range, one.pages) : null;

  async function add(input: FileList) {
    const list = Array.from(input).filter((f) => f.type === "application/pdf" || /\.pdf$/i.test(f.name));
    const loaded = await Promise.all(list.map(load));
    setOuts([]);
    setDocs((p) => (multi ? [...p, ...loaded] : loaded.slice(0, 1)));
  }

  function finish(doc: PDFDocument, bytes: Uint8Array, name: string): Out {
    const blob = new Blob([bytes as BlobPart], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    urls.current.push(url);
    return { url, name, size: blob.size, pages: doc.getPageCount() };
  }

  async function run() {
    setBusy(true); setOuts([]);
    try {
      if (s.mode === "merge") {
        const ok = docs.filter((d) => !d.error);
        const doc = await copyPages(ok.map((d) => d.bytes), (d) => d.getPageIndices());
        setOuts([finish(doc, await doc.save(), pdfName(ok[0].name, "_まとめ"))]);
      } else if (s.mode === "pick" && parsed?.pages.length) {
        const doc = await copyPages([one.bytes], () => parsed.pages);
        setOuts([finish(doc, await doc.save(), pdfName(one.name, `_${range.normalize("NFKC").replace(/[\s、，]+/g, "_").replace(/[^\d_,-]/g, "-")}`))]);
      } else if (s.mode === "each") {
        const list: Out[] = [];
        for (let i = 0; i < one.pages; i++) {
          const doc = await copyPages([one.bytes], () => [i]);
          list.push(finish(doc, await doc.save(), pdfName(one.name, `_${String(i + 1).padStart(String(one.pages).length, "0")}`)));
        }
        setOuts(list);
      }
    } finally {
      setBusy(false);
    }
  }

  const ready = s.mode === "merge" ? docs.filter((d) => !d.error).length >= 2 : !!one && !one.error && (s.mode === "each" || !!parsed?.pages.length);
  const label = s.mode === "merge" ? `${docs.filter((d) => !d.error).length}つのPDFを1つにまとめる` : s.mode === "pick" ? "指定したページを取り出す" : `${one?.pages ?? 0}ページを1ページずつに分ける`;

  const previewRef = useRevealOnNarrow<HTMLDivElement>(docs.length);

  return (
    <div className="cm-app"><div className="cm-tool" data-steps>
      <div className="cm-tool__form">
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">すること</h2></div>
          <div className="cm-card__body">
            <Choice label="何をしますか" value={s.mode}
              options={[["merge", "いくつかのPDFを1つにまとめる"], ["pick", "必要なページだけ取り出す"], ["each", "1ページずつに分ける"]]}
              onChange={(x) => { setS({ mode: x }); setOuts([]); if (x !== "merge") setDocs((p) => p.slice(0, 1)); }} />
          </div>
        </section>
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">PDFをえらぶ</h2></div>
          <div className="cm-card__body">
            <label
              className={`cm-drop${drag ? " is-over" : ""}`}
              onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
              onDragLeave={() => setDrag(false)}
              onDrop={(e) => { e.preventDefault(); setDrag(false); add(e.dataTransfer.files); }}
            >
              <input type="file" accept="application/pdf,.pdf" multiple={multi} className="cm-visually-hidden" onChange={(e) => { if (e.target.files) add(e.target.files); e.target.value = ""; }} />
              <Icon name="pdf" />
              <b>PDFをえらぶ</b>
              <span><i className="cm-drop__drag">ここにドラッグしても入れられます。</i>{multi ? "いくつでもまとめて選べます。" : "1つ選んでください。"}</span>
            </label>
            <p className="cm-note" style={{ marginTop: 12 }}>PDFはこの端末の中で処理し、市やほかの場所には送りません。</p>
          </div>
        </section>
      </div>
      <div className="cm-tool__preview" ref={previewRef}>
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">{multi ? "まとめる順番" : "えらんだPDF"}</h2></div>
          <div className="cm-card__body">
            {docs.length === 0 ? (
              <p className="cm-note">{multi ? "PDFをえらぶと、ここに並びます。上から順に1つにまとめます。矢印で順番を入れかえられます。" : "PDFをえらぶと、ここにページ数が出ます。"}</p>
            ) : (
              <ul className="cm-photos">
                {docs.map((d, i) => (
                  <li key={d.id} className={multi ? "has-order" : undefined}>
                    <span className="cm-photos__thumb"><Icon name="pdf" /></span>
                    <span className="cm-photos__info">
                      <b>{d.name}</b>
                      {d.error ? <small className="is-error">{d.error}</small> : <small>{d.pages}ページ・{formatBytes(d.size)}</small>}
                    </span>
                    <span className="cm-order">
                      {multi && <button type="button" className="is-up" aria-label={`${d.name}を前へ`} disabled={i === 0} onClick={() => { setDocs((p) => move(p, i, -1)); setOuts([]); }}><Icon name="arrow" /></button>}
                      {multi && <button type="button" className="is-down" aria-label={`${d.name}を後ろへ`} disabled={i === docs.length - 1} onClick={() => { setDocs((p) => move(p, i, 1)); setOuts([]); }}><Icon name="arrow" /></button>}
                      <button type="button" aria-label={`${d.name}を外す`} onClick={() => { setDocs((p) => p.filter((x) => x.id !== d.id)); setOuts([]); }}><Icon name="close" /></button>
                    </span>
                  </li>
                ))}
              </ul>
            )}
            {s.mode === "pick" && one && !one.error && (
              <label className="cm-field" style={{ marginTop: 16 }}>
                <span className="cm-field__label">取り出すページ</span>
                <input className="cm-input" value={range} placeholder="例：1-3, 5" onChange={(e) => { setRange(e.target.value); setOuts([]); }} />
                <span className={parsed?.error && range ? "cm-field__note is-error" : "cm-field__note"}>
                  {range && parsed?.error ? parsed.error : parsed?.pages.length ? `${parsed.pages.length}ページを取り出します` : `1〜${one.pages}ページの中で、「1-3, 5」のように入れてください。`}
                </span>
              </label>
            )}
            {multi && docs.length === 1 && <p className="cm-note" style={{ marginTop: 12 }}>まとめるには、PDFをもう1つ以上えらんでください。</p>}
            {docs.length > 0 && (
              <div style={{ display: "grid", gap: 12, marginTop: 16 }}>
                {outs.length === 0 && (
                  <button type="button" className="cm-btn cm-btn--primary" disabled={!ready || busy} onClick={run}>
                    <Icon name="pdf" />{busy ? "つくっています…" : label}
                  </button>
                )}
                {outs.map((o) => (
                  <div key={o.url} className="cm-result">
                    <Icon name="pdf" />
                    <span className="cm-result__info"><b>{o.name}</b><small>{o.pages}ページ・{formatBytes(o.size)}</small></span>
                    <a className="cm-btn cm-btn--sm cm-btn--primary" href={o.url} download={o.name}><Icon name="download" />保存</a>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
        <p className="cm-note" style={{ marginTop: 12 }}>
          もとのPDFは変わりません。できあがったPDFは、新しいファイルとして保存されます。
        </p>
      </div>
    </div></div>
  );
}
