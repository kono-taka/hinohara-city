"use client";
import { useRevealOnNarrow } from "@/components/commons/useRevealOnNarrow";
// 写真の容量を小さくする。読み込み・縮小・書き出しは、すべてこの端末のブラウザの中で行う（市には送らない）
import { PhotoDrop, PhotoResults, usePhotoBatch } from "@/components/commons/PhotoBatch";
import { Choice, useStored } from "@/components/commons/Fields";
import { SIZE_CHOICES, autoEdge, formatBytes, toKB, type OutFormat } from "@/lib/shashin";

/** size は SIZE_CHOICES の KB（文字列）か "other"。longEdge は0なら容量に合わせておまかせ */
type Settings = { size: string; otherValue: string; otherUnit: "KB" | "MB"; longEdge: number; format: OutFormat };
const INITIAL: Settings = { size: "1024", otherValue: "", otherUnit: "KB", longEdge: 0, format: "jpeg" };

export default function Shashin() {
  const [s, setS] = useStored<Settings>("hinohara-shashin-v2", INITIAL);
  const maxKB = s.size === "other" ? toKB(s.otherValue, s.otherUnit) : Number(s.size);
  const eff = { maxKB, longEdge: s.longEdge || autoEdge(maxKB) || 1600, format: s.format };

  const { items, add, clear } = usePhotoBatch(eff, "_小");

  const previewRef = useRevealOnNarrow<HTMLDivElement>(items.length);

  return (
    <div className="cm-app"><div className="cm-tool" data-steps>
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
        <PhotoDrop onFiles={add} />
      </div>
      <div className="cm-tool__preview" ref={previewRef}>
        <PhotoResults items={items} clear={clear} empty="写真をえらぶと、ここに小さくした写真が並びます。「保存」を押すと、端末に保存できます。" />
      </div>
    </div></div>
  );
}
