"use client";
import { useRevealOnNarrow } from "@/components/commons/useRevealOnNarrow";
// 写真の形式を変える（HEIC・PNG・WebP などを JPEG に、など）。処理はすべてこの端末のブラウザの中で行う
import { PhotoDrop, PhotoResults, usePhotoBatch } from "@/components/commons/PhotoBatch";
import { Choice, useStored } from "@/components/commons/Fields";
import type { OutFormat } from "@/lib/shashin";

type Settings = { format: OutFormat };
const INITIAL: Settings = { format: "jpeg" };

const NOTES: Record<OutFormat, string> = {
  jpeg: "写真に向いた、いちばん広く使える形式です。オンライン申請で「JPEG」「JPG」と書かれているときは、これを選んでください。",
  png: "文字や図をくっきり残せる形式です。透明な部分もそのまま残ります。写真では容量が大きくなります。",
  webp: "JPEGより軽くできる新しい形式です。ホームページに載せる画像に向いています。古い機器では開けないことがあります。",
};

export default function Keishiki() {
  const [s, setS] = useStored<Settings>("hinohara-keishiki-v1", INITIAL);
  const { items, add, clear } = usePhotoBatch({ longEdge: 0, maxKB: 0, format: s.format, quality: 0.92 }, "");

  const previewRef = useRevealOnNarrow<HTMLDivElement>(items.length);

  return (
    <div className="cm-app"><div className="cm-tool" data-steps>
      <div className="cm-tool__form">
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">形式</h2></div>
          <div className="cm-card__body">
            <Choice label="どの形式にしますか" value={s.format}
              options={[["jpeg", "JPEG（.jpg）"], ["png", "PNG（.png）"], ["webp", "WebP（.webp）"]]}
              onChange={(x) => setS((p) => ({ ...p, format: x }))} />
            <p className="cm-note" style={{ marginTop: 12 }}>{NOTES[s.format]}大きさ（ピクセル数）は変えません。</p>
          </div>
        </section>
        <PhotoDrop onFiles={add} />
      </div>
      <div className="cm-tool__preview" ref={previewRef}>
        <PhotoResults items={items} clear={clear} empty="写真をえらぶと、ここに形式を変えた写真が並びます。「保存」を押すと、端末に保存できます。" />
      </div>
    </div></div>
  );
}
