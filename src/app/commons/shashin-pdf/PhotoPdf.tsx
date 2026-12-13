"use client";
import { useRevealOnNarrow } from "@/components/commons/useRevealOnNarrow";
// 写真をPDFにまとめる。読み込み・PDFづくりは、すべてこの端末のブラウザの中で行う（市には送らない）
import { useEffect, useRef, useState } from "react";
import { PDFDocument } from "pdf-lib";
import Icon from "@/components/commons/Icon";
import { Choice, useStored } from "@/components/commons/Fields";
import { PhotoDrop, encodePhoto } from "@/components/commons/PhotoBatch";
import { formatBytes } from "@/lib/shashin";
import { a4For, fitInPage, move } from "@/lib/pdftools";

type Settings = { page: "a4" | "photo"; quality: "light" | "normal" | "fine" };
const INITIAL: Settings = { page: "a4", quality: "normal" };
const EDGE = { light: 1200, normal: 1600, fine: 2400 } as const;
const MARGIN = 28; // A4のときの余白（約1センチ）

type Photo = { id: string; file: File; thumb?: string; error?: boolean };

export default function PhotoPdf() {
  const [s, setS] = useStored<Settings>("hinohara-shashin-pdf-v1", INITIAL);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ url: string; size: number; pages: number } | null>(null);
  const [name, setName] = useState("まとめた写真");
  const urls = useRef<string[]>([]);
  useEffect(() => () => urls.current.forEach((u) => URL.revokeObjectURL(u)), []);

  function keep(url: string) { urls.current.push(url); return url; }

  async function add(input: FileList) {
    const list = Array.from(input)
      .filter((f) => f.type.startsWith("image/") || /\.(heic|heif)$/i.test(f.name))
      .map((file) => ({ id: `${Date.now()}-${Math.random()}`, file }));
    setPhotos((p) => [...p, ...list]);
    setResult(null);
    for (const { id, file } of list) {
      try {
        const t = await encodePhoto(file, { longEdge: 160, maxKB: 0, format: "jpeg", quality: 0.7 });
        const thumb = keep(URL.createObjectURL(t.blob));
        setPhotos((p) => p.map((x) => x.id === id ? { ...x, thumb } : x));
      } catch {
        setPhotos((p) => p.map((x) => x.id === id ? { ...x, error: true } : x));
      }
    }
  }

  async function make() {
    setBusy(true); setResult(null);
    try {
      const doc = await PDFDocument.create();
      for (const ph of photos.filter((x) => !x.error)) {
        const r = await encodePhoto(ph.file, { longEdge: EDGE[s.quality], maxKB: 0, format: "jpeg", quality: 0.85 });
        const img = await doc.embedJpg(await r.blob.arrayBuffer());
        if (s.page === "a4") {
          const pg = a4For(r.w, r.h);
          const page = doc.addPage([pg.w, pg.h]);
          const f = fitInPage(r.w, r.h, pg.w, pg.h, MARGIN);
          page.drawImage(img, { x: f.x, y: f.y, width: f.w, height: f.h });
        } else {
          // 写真の大きさのまま（長い辺をA4の長い辺にそろえる）
          const k = 841.89 / Math.max(r.w, r.h);
          const page = doc.addPage([r.w * k, r.h * k]);
          page.drawImage(img, { x: 0, y: 0, width: r.w * k, height: r.h * k });
        }
      }
      const bytes = await doc.save();
      const blob = new Blob([bytes as BlobPart], { type: "application/pdf" });
      setResult({ url: keep(URL.createObjectURL(blob)), size: blob.size, pages: doc.getPageCount() });
    } finally {
      setBusy(false);
    }
  }

  const ok = photos.filter((x) => !x.error).length;
  const file = `${name.trim().replace(/[\\/:*?"<>|]+/g, "_") || "まとめた写真"}.pdf`;

  const previewRef = useRevealOnNarrow<HTMLDivElement>(photos.length);

  return (
    <div className="cm-app"><div className="cm-tool" data-steps>
      <div className="cm-tool__form">
        <PhotoDrop onFiles={add} />
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">まとめかた</h2></div>
          <div className="cm-card__body" style={{ display: "grid", gap: 20 }}>
            <Choice label="ページの大きさ" value={s.page} options={[["a4", "A4に合わせる"], ["photo", "写真の形のまま"]]} onChange={(x) => { setS((p) => ({ ...p, page: x })); setResult(null); }} />
            <Choice label="画質" value={s.quality} options={[["light", "軽く"], ["normal", "ふつう"], ["fine", "きれい"]]} onChange={(x) => { setS((p) => ({ ...p, quality: x })); setResult(null); }} />
            <p className="cm-note">書類を撮った写真なら「A4に合わせる」「ふつう」で、文字まで読める大きさになります。容量の上限があるときは「軽く」を選んでください。</p>
          </div>
        </section>
      </div>
      <div className="cm-tool__preview" ref={previewRef}>
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">ページの順番</h2></div>
          <div className="cm-card__body">
            {photos.length === 0 ? (
              <p className="cm-note">写真をえらぶと、ここに並びます。並んだ順にPDFのページになります。矢印で順番を入れかえられます。</p>
            ) : (
              <ul className="cm-photos">
                {photos.map((ph, i) => (
                  <li key={ph.id} className="has-order">
                    {/* 端末の中で作った縮小写真（blob:）なので、next/image の最適化は使わない */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <span className="cm-photos__thumb">{ph.thumb ? <img src={ph.thumb} alt="" /> : <Icon name="photo" />}</span>
                    <span className="cm-photos__info">
                      <span className="cm-photos__num">{ph.error ? "読み込めません" : `${i + 1}ページ目`}</span>
                      <b>{ph.file.name}</b>
                      {ph.error && <small className="is-error">この写真は読み込めませんでした。PDFには入りません。</small>}
                    </span>
                    <span className="cm-order">
                      <button type="button" className="is-up" aria-label={`${ph.file.name}を前へ`} disabled={i === 0} onClick={() => { setPhotos((p) => move(p, i, -1)); setResult(null); }}><Icon name="arrow" /></button>
                      <button type="button" className="is-down" aria-label={`${ph.file.name}を後ろへ`} disabled={i === photos.length - 1} onClick={() => { setPhotos((p) => move(p, i, 1)); setResult(null); }}><Icon name="arrow" /></button>
                      <button type="button" aria-label={`${ph.file.name}を外す`} onClick={() => { setPhotos((p) => p.filter((x) => x.id !== ph.id)); setResult(null); }}><Icon name="close" /></button>
                    </span>
                  </li>
                ))}
              </ul>
            )}
            {ok > 0 && (
              <div style={{ display: "grid", gap: 16, marginTop: 16 }}>
                <label className="cm-field">
                  <span className="cm-field__label">PDFの名前</span>
                  <span className="cm-input-wrap">
                    <input className="cm-input" value={name} onChange={(e) => { setName(e.target.value); }} />
                    <span className="cm-input-wrap__unit">.pdf</span>
                  </span>
                </label>
                {result ? (
                  <div className="cm-result">
                    <Icon name="pdf" />
                    <span className="cm-result__info"><b>{file}</b><small>{result.pages}ページ・{formatBytes(result.size)}</small></span>
                    <a className="cm-btn cm-btn--sm cm-btn--primary" href={result.url} download={file}><Icon name="download" />保存</a>
                  </div>
                ) : (
                  <button type="button" className="cm-btn cm-btn--primary" disabled={busy} onClick={make}>
                    <Icon name="pdf" />{busy ? "PDFをつくっています…" : `${ok}枚をPDFにまとめる`}
                  </button>
                )}
                <button type="button" className="cm-btn cm-btn--sm cm-btn--ghost" style={{ justifySelf: "start" }} onClick={() => { setPhotos([]); setResult(null); }}><Icon name="reset" />写真をすべて外す</button>
              </div>
            )}
          </div>
        </section>
        <p className="cm-note" style={{ marginTop: 12 }}>
          PDFの中の写真には、撮影した場所（位置情報）などの付帯情報は含まれません。もとの写真は変わりません。
        </p>
      </div>
    </div></div>
  );
}
