"use client";
// 写真の容量を小さくする。読み込み・縮小・書き出しは、すべてこの端末のブラウザの中で行う（市には送らない）
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/commons/Icon";
import { Choice, useStored } from "@/components/commons/Fields";
import { PRESETS, QUALITY_STEPS, fitSize, formatBytes, outName, type OutFormat, type Purpose } from "@/lib/shashin";

type Settings = { purpose: Purpose; longEdge: number; maxKB: number; format: OutFormat };
const INITIAL: Settings = { purpose: "shinsei", longEdge: 1600, maxKB: 1024, format: "jpeg" };

type Item = {
  id: string; name: string; before: number;
  status: "work" | "done" | "error";
  after?: number; w?: number; h?: number; url?: string; outName?: string; over?: boolean;
};

const MIME: Record<OutFormat, string> = { jpeg: "image/jpeg", png: "image/png", webp: "image/webp" };

async function encode(file: File, s: { longEdge: number; maxKB: number; format: OutFormat }) {
  // 写真の向き（スマートフォンの縦横）を反映して読み込む。位置情報などの付帯情報は、書き出すときに含まれない
  const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
  let edge = s.longEdge;
  let last: { blob: Blob; w: number; h: number } | null = null;
  for (let round = 0; round < 4; round++) {
    const { w, h } = fitSize(bmp.width, bmp.height, edge);
    const canvas = document.createElement("canvas");
    canvas.width = w; canvas.height = h;
    const ctx = canvas.getContext("2d")!;
    if (s.format === "jpeg") { ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, w, h); } // 透明な部分は白に
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(bmp, 0, 0, w, h);
    const qualities = s.format === "png" ? [1] : QUALITY_STEPS;
    for (const q of qualities) {
      const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, MIME[s.format], q));
      if (!blob) throw new Error("encode");
      last = { blob, w, h };
      if (!s.maxKB || blob.size <= s.maxKB * 1024) return { ...last, over: false };
    }
    edge = Math.round(Math.max(w, h) * 0.8); // それでも大きいときは、少しずつ小さくする
  }
  bmp.close();
  return { ...last!, over: true };
}

export default function Shashin() {
  const [s, setS] = useStored<Settings>("hinohara-shashin-v1", INITIAL);
  const [items, setItems] = useState<Item[]>([]);
  const [drag, setDrag] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const urls = useRef<string[]>([]);
  useEffect(() => () => urls.current.forEach((u) => URL.revokeObjectURL(u)), []);

  const eff = s.purpose === "custom" ? s : { ...s, ...PRESETS[s.purpose], format: "jpeg" as OutFormat };

  async function add(files: FileList | File[]) {
    const list = Array.from(files).filter((f) => f.type.startsWith("image/") || /\.(heic|heif)$/i.test(f.name));
    for (const f of list) {
      const id = `${Date.now()}-${Math.random()}`;
      setItems((p) => [{ id, name: f.name, before: f.size, status: "work" }, ...p]);
      try {
        const r = await encode(f, eff);
        const url = URL.createObjectURL(r.blob);
        urls.current.push(url);
        setItems((p) => p.map((it) => it.id === id ? { ...it, status: "done", after: r.blob.size, w: r.w, h: r.h, url, outName: outName(f.name, eff.format), over: r.over } : it));
      } catch {
        setItems((p) => p.map((it) => it.id === id ? { ...it, status: "error" } : it));
      }
    }
  }

  return (
    <div className="cm-app"><div className="cm-tool">
      <div className="cm-tool__form">
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">使いみち</h2></div>
          <div className="cm-card__body">
            <Choice label="何に使いますか" value={s.purpose}
              options={[["shinsei", PRESETS.shinsei.label], ["mail", PRESETS.mail.label], ["small", PRESETS.small.label], ["custom", "自分で決める"]]}
              onChange={(x) => setS((p) => ({ ...p, purpose: x }))} />
            <p className="cm-note" style={{ marginTop: 10 }}>
              {s.purpose === "custom" ? "大きさと上限を自分で決めます。" : `${PRESETS[s.purpose].note}のJPEGにします。申請先に決まりがあるときは「自分で決める」を選んでください。`}
            </p>
            {s.purpose === "custom" && (
              <div className="cm-collapse__body" style={{ display: "grid", gap: 20, paddingTop: 16 }}>
                <div className="cm-grid">
                  <label className="cm-field">
                    <span className="cm-field__label">長い辺の大きさ</span>
                    <span className="cm-input-wrap">
                      <input className="cm-input cm-input--num" inputMode="numeric" value={s.longEdge || ""} placeholder="0" onChange={(e) => setS((p) => ({ ...p, longEdge: Number(e.target.value.replace(/\D/g, "")) || 0 }))} />
                      <span className="cm-input-wrap__unit">ピクセル</span>
                    </span>
                    <span className="cm-field__note">0なら大きさは変えません</span>
                  </label>
                  <label className="cm-field">
                    <span className="cm-field__label">ファイルの上限</span>
                    <span className="cm-input-wrap">
                      <input className="cm-input cm-input--num" inputMode="numeric" value={s.maxKB || ""} placeholder="0" onChange={(e) => setS((p) => ({ ...p, maxKB: Number(e.target.value.replace(/\D/g, "")) || 0 }))} />
                      <span className="cm-input-wrap__unit">KB</span>
                    </span>
                    <span className="cm-field__note">1MB＝1024KB。0なら上限なし</span>
                  </label>
                </div>
                <Choice label="保存する形式" value={s.format} options={[["jpeg", "JPEG（写真向け）"], ["png", "PNG（図や文字向け）"], ["webp", "WebP"]]} onChange={(x) => setS((p) => ({ ...p, format: x }))} />
              </div>
            )}
          </div>
        </section>
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">写真をえらぶ</h2></div>
          <div className="cm-card__body">
            <label
              className={`cm-drop${drag ? " is-over" : ""}`}
              onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
              onDragLeave={() => setDrag(false)}
              onDrop={(e) => { e.preventDefault(); setDrag(false); add(e.dataTransfer.files); }}
            >
              <input ref={inputRef} type="file" accept="image/*" multiple className="cm-visually-hidden" onChange={(e) => { if (e.target.files) add(e.target.files); e.target.value = ""; }} />
              <Icon name="photo" />
              <b>写真をえらぶ</b>
              <span>ここに写真をドラッグしても入れられます。何枚でもまとめて選べます。</span>
            </label>
            <p className="cm-note" style={{ marginTop: 12 }}>写真はこの端末の中で処理し、市やほかの場所には送りません。</p>
          </div>
        </section>
      </div>
      <div className="cm-tool__preview">
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">できあがり</h2></div>
          <div className="cm-card__body">
            {items.length === 0 ? (
              <p className="cm-note">写真をえらぶと、ここに小さくした写真が並びます。「保存」を押すと、端末に保存できます。</p>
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
                      <a className="cm-btn cm-btn--sm cm-btn--primary" href={it.url} download={it.outName}><Icon name="download" />保存</a>
                    )}
                  </li>
                ))}
              </ul>
            )}
            {items.length > 0 && (
              <div className="cm-tool__bar">
                <button type="button" className="cm-btn cm-btn--sm cm-btn--ghost" onClick={() => setItems([])}><Icon name="reset" />一覧を消す</button>
              </div>
            )}
          </div>
        </section>
        <p className="cm-note" style={{ marginTop: 12 }}>
          書き出した写真には、撮影した場所（位置情報）や機種などの付帯情報は含まれません。もとの写真は変わりません。
        </p>
      </div>
    </div></div>
  );
}
