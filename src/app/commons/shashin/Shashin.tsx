"use client";
// 写真の容量を小さくする。読み込み・縮小・書き出しは、すべてこの端末のブラウザの中で行う（市には送らない）
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/commons/Icon";
import { Choice, useStored } from "@/components/commons/Fields";
import { SIZE_CHOICES, QUALITY_STEPS, autoEdge, fitSize, formatBytes, outName, toKB, type OutFormat } from "@/lib/shashin";

/** size は SIZE_CHOICES の KB（文字列）か "other"。longEdge は0なら容量に合わせておまかせ */
type Settings = { size: string; otherValue: string; otherUnit: "KB" | "MB"; longEdge: number; format: OutFormat };
const INITIAL: Settings = { size: "1024", otherValue: "", otherUnit: "KB", longEdge: 0, format: "jpeg" };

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
  for (let round = 0; round < 8; round++) {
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
  const [s, setS] = useStored<Settings>("hinohara-shashin-v2", INITIAL);
  const [items, setItems] = useState<Item[]>([]);
  const [drag, setDrag] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const urls = useRef<string[]>([]);
  useEffect(() => () => urls.current.forEach((u) => URL.revokeObjectURL(u)), []);

  const maxKB = s.size === "other" ? toKB(s.otherValue, s.otherUnit) : Number(s.size);
  const eff = { maxKB, longEdge: s.longEdge || autoEdge(maxKB) || 1600, format: s.format };

  const files = useRef(new Map<string, File>());
  const gen = useRef(0);

  async function run(list: { id: string; f: File }[], g: number) {
    for (const { id, f } of list) {
      try {
        const r = await encode(f, eff);
        if (g !== gen.current) return; // 途中で容量を変えたら、古い結果は使わない
        const url = URL.createObjectURL(r.blob);
        urls.current.push(url);
        setItems((p) => p.map((it) => it.id === id ? { ...it, status: "done", after: r.blob.size, w: r.w, h: r.h, url, outName: outName(f.name, eff.format), over: r.over } : it));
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

  // 容量や大きさを変えたら、入れてある写真を作り直す
  const key = `${eff.maxKB}-${eff.longEdge}-${eff.format}`;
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

  return (
    <div className="cm-app"><div className="cm-tool">
      <div className="cm-tool__form">
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">容量</h2></div>
          <div className="cm-card__body">
            <Choice label="何KB以下にしますか" value={s.size}
              options={[...SIZE_CHOICES.map((c) => [String(c.kb), c.label] as [string, string]), ["other", "数字を入れる"]]}
              onChange={(x) => setS((p) => ({ ...p, size: x }))} />
            {s.size === "other" && (
              <div className="cm-grid" style={{ marginTop: 16 }}>
                <label className="cm-field">
                  <span className="cm-field__label">ファイルの上限</span>
                  <span className="cm-input-wrap">
                    <input className="cm-input cm-input--num" inputMode="decimal" value={s.otherValue} placeholder="例：150" autoFocus onChange={(e) => setS((p) => ({ ...p, otherValue: e.target.value }))} />
                    <span className="cm-input-wrap__unit">{s.otherUnit}</span>
                  </span>
                  <span className="cm-field__note">{maxKB ? `${formatBytes(maxKB * 1024)}以下にします` : "数字を入れてください"}</span>
                </label>
                <Choice label="単位" value={s.otherUnit} options={[["KB", "KB"], ["MB", "MB"]]} onChange={(x) => setS((p) => ({ ...p, otherUnit: x }))} />
              </div>
            )}
            <p className="cm-note" style={{ marginTop: 12 }}>
              申請先に「〇〇KB以下」などの決まりがあるときは、その数字を選んでください。目安は、オンライン申請の多くが1MB、メールやLINEで送るなら500KBです。1MBは1024KBです。
            </p>
            <details className="cm-collapse">
              <summary>大きさと形式を変える</summary>
              <div style={{ display: "grid", gap: 20, paddingTop: 16 }}>
                <label className="cm-field">
                  <span className="cm-field__label">長い辺の大きさ</span>
                  <span className="cm-input-wrap">
                    <input className="cm-input cm-input--num" inputMode="numeric" value={s.longEdge || ""} placeholder={String(autoEdge(maxKB) || 1600)} onChange={(e) => setS((p) => ({ ...p, longEdge: Number(e.target.value.normalize("NFKC").replace(/\D/g, "")) || 0 }))} />
                    <span className="cm-input-wrap__unit">ピクセル</span>
                  </span>
                  <span className="cm-field__note">空欄なら、容量に合わせて決めます（いまは{autoEdge(maxKB) || 1600}ピクセル）。容量に収まらないときは、さらに小さくします</span>
                </label>
                <Choice label="保存する形式" value={s.format} options={[["jpeg", "JPEG（写真向け）"], ["png", "PNG（図や文字向け）"], ["webp", "WebP"]]} onChange={(x) => setS((p) => ({ ...p, format: x }))} />
              </div>
            </details>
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
                <button type="button" className="cm-btn cm-btn--sm cm-btn--ghost" onClick={() => { files.current.clear(); gen.current++; setItems([]); }}><Icon name="reset" />一覧を消す</button>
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
