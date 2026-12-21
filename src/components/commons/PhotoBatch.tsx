"use client";
// 写真を何枚か入れて、まとめて書き出す部品（写真の容量・形式のツールで共通）。処理はすべて端末のブラウザの中で行う
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/commons/Icon";
import SaveButtons, { PhotoSaveNote } from "@/components/commons/SaveButtons";
import { QUALITY_STEPS, fitSize, formatBytes, outName, type OutFormat } from "@/lib/shashin";

export type EncodeOpts = { longEdge: number; maxKB: number; format: OutFormat; quality?: number };

export type PhotoItem = {
  id: string; name: string; before: number;
  status: "work" | "done" | "error";
  after?: number; w?: number; h?: number; url?: string; outName?: string; over?: boolean;
};

const MIME: Record<OutFormat, string> = { jpeg: "image/jpeg", png: "image/png", webp: "image/webp" };

/** 写真を読み込み、大きさ（長い辺）と容量の上限に合わせて書き出す */
export async function encodePhoto(file: File, s: EncodeOpts) {
  // 写真の向き（スマートフォンの縦横）を反映して読み込む。位置情報などの付帯情報は、書き出すときに含まれない
  const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
  let edge = s.longEdge;
  let last: { blob: Blob; w: number; h: number } | null = null;
  try {
    for (let round = 0; round < 8; round++) {
      const { w, h } = fitSize(bmp.width, bmp.height, edge);
      const canvas = document.createElement("canvas");
      canvas.width = w; canvas.height = h;
      const ctx = canvas.getContext("2d")!;
      if (s.format === "jpeg") { ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, w, h); } // 透明な部分は白に
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(bmp, 0, 0, w, h);
      const qualities = s.format === "png" ? [1] : s.quality ? [s.quality] : QUALITY_STEPS;
      for (const q of qualities) {
        const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, MIME[s.format], q));
        if (!blob) throw new Error("encode");
        last = { blob, w, h };
        if (!s.maxKB || blob.size <= s.maxKB * 1024) return { ...last, over: false };
      }
      edge = Math.round(Math.max(w, h) * 0.8); // それでも大きいときは、少しずつ小さくする
    }
    return { ...last!, over: true };
  } finally {
    bmp.close();
  }
}

/** 入れた写真の一覧と、設定を変えたときの作り直し */
export function usePhotoBatch(opts: EncodeOpts, suffix: string) {
  const [items, setItems] = useState<PhotoItem[]>([]);
  const urls = useRef<string[]>([]);
  const files = useRef(new Map<string, File>());
  const gen = useRef(0);
  useEffect(() => () => urls.current.forEach((u) => URL.revokeObjectURL(u)), []);

  async function run(list: { id: string; f: File }[], g: number) {
    for (const { id, f } of list) {
      try {
        const r = await encodePhoto(f, opts);
        if (g !== gen.current) return; // 途中で設定を変えたら、古い結果は使わない
        const url = URL.createObjectURL(r.blob);
        urls.current.push(url);
        setItems((p) => p.map((it) => it.id === id ? { ...it, status: "done", after: r.blob.size, w: r.w, h: r.h, url, outName: outName(f.name, opts.format, suffix), over: r.over } : it));
      } catch {
        if (g !== gen.current) return;
        setItems((p) => p.map((it) => it.id === id ? { ...it, status: "error" } : it));
      }
    }
  }

  function add(input: FileList | File[]) {
    const list = Array.from(input)
      .filter((f) => f.type.startsWith("image/") || /\.(heic|heif)$/i.test(f.name))
      .map((f) => ({ id: `${Date.now()}-${Math.random()}`, f }));
    list.forEach(({ id, f }) => files.current.set(id, f));
    setItems((p) => [...list.map(({ id, f }) => ({ id, name: f.name, before: f.size, status: "work" as const })).reverse(), ...p]);
    run(list, gen.current);
  }

  function clear() { files.current.clear(); gen.current++; setItems([]); }

  // 設定を変えたら、入れてある写真を作り直す
  const key = `${opts.maxKB}-${opts.longEdge}-${opts.format}-${opts.quality ?? ""}`;
  const lastKey = useRef(key);
  useEffect(() => {
    if (lastKey.current === key) return;
    lastKey.current = key;
    const list = Array.from(files.current, ([id, f]) => ({ id, f }));
    if (list.length === 0) return;
    const g = ++gen.current;
    setItems((p) => p.map((it) => ({ ...it, status: "work" as const })));
    run(list.reverse(), g);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return { items, add, clear };
}

/** 写真をえらぶ（ドラッグでも入れられる） */
export function PhotoDrop({ onFiles, title = "写真をえらぶ", accept = "image/*" }: { onFiles: (f: FileList) => void; title?: string; accept?: string }) {
  const [drag, setDrag] = useState(false);
  return (
    <section className="cm-card">
      <div className="cm-card__head"><h2 className="cm-card__title">{title}</h2></div>
      <div className="cm-card__body">
        <label
          className={`cm-drop${drag ? " is-over" : ""}`}
          onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => { e.preventDefault(); setDrag(false); onFiles(e.dataTransfer.files); }}
        >
          <input type="file" accept={accept} multiple className="cm-visually-hidden" onChange={(e) => { if (e.target.files) onFiles(e.target.files); e.target.value = ""; }} />
          <Icon name="photo" />
          <b>{title}</b>
          <span><i className="cm-drop__drag">ここにドラッグしても入れられます。</i>何枚でもまとめて選べます。</span>
        </label>
        <p className="cm-note" style={{ marginTop: 12 }}>写真はこの端末の中で処理し、市やほかの場所には送りません。</p>
      </div>
    </section>
  );
}

/** できあがりの一覧 */
export function PhotoResults({ items, clear, empty }: { items: PhotoItem[]; clear: () => void; empty: string }) {
  return (
    <>
      <section className="cm-card">
        <div className="cm-card__head"><h2 className="cm-card__title">できあがり</h2></div>
        <div className="cm-card__body">
          {items.length === 0 ? (
            <p className="cm-note">{empty}</p>
          ) : (
            <ul className="cm-photos">
              {items.map((it) => (
                <li key={it.id}>
                  {/* 端末の中で作った写真（blob:）なので、next/image の最適化は使わない */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <span className="cm-photos__thumb">{it.url ? <img src={it.url} alt="" /> : <Icon name="photo" />}</span>
                  <span className="cm-photos__info">
                    <b>{it.outName ?? it.name}</b>
                    {it.status === "work" && <small>処理しています…</small>}
                    {it.status === "error" && <small className="is-error">この写真は読み込めませんでした。HEIC形式の写真は、お使いのブラウザによっては読み込めないことがあります。</small>}
                    {it.status === "done" && (
                      <small>
                        {formatBytes(it.before)} → <b>{formatBytes(it.after!)}</b>（{it.w}×{it.h}）
                        {it.over && <span className="is-error">　上限までは小さくできませんでした</span>}
                      </small>
                    )}
                  </span>
                  {it.status === "done" && (
                    <SaveButtons url={it.url!} name={it.outName!} />
                  )}
                </li>
              ))}
            </ul>
          )}
          {items.some((it) => it.status === "done") && <PhotoSaveNote style={{ marginTop: 12 }} />}
          {items.length > 0 && (
            <div className="cm-tool__bar">
              <button type="button" className="cm-btn cm-btn--sm cm-btn--ghost" onClick={clear}><Icon name="reset" />一覧を消す</button>
            </div>
          )}
        </div>
      </section>
      <p className="cm-note" style={{ marginTop: 12 }}>
        書き出した写真には、撮影した場所（位置情報）や機種などの付帯情報は含まれません。もとの写真は変わりません。
      </p>
    </>
  );
}
