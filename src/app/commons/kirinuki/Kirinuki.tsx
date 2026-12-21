"use client";
import { useRevealOnNarrow } from "@/components/commons/useRevealOnNarrow";
// 写真を切り抜く・回す。読み込み・書き出しは、すべてこの端末のブラウザの中で行う（市には送らない）
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/commons/Icon";
import SaveButtons, { PhotoSaveNote } from "@/components/commons/SaveButtons";
import { Choice, useStored } from "@/components/commons/Fields";
import { formatBytes, outName, type OutFormat } from "@/lib/shashin";
import { ASPECTS, initialBox, moveBox, resizeBox, rotatedSize, toPixels, type Box } from "@/lib/kirinuki";

type Settings = { aspect: string; format: OutFormat };
const INITIAL: Settings = { aspect: "free", format: "jpeg" };
const MIME: Record<OutFormat, string> = { jpeg: "image/jpeg", png: "image/png", webp: "image/webp" };

/** 回した写真を canvas に描く（maxEdge で縮小。0ならそのまま） */
function drawRotated(bmp: ImageBitmap, deg: number, maxEdge: number) {
  const { w, h } = rotatedSize(bmp.width, bmp.height, deg);
  const k = maxEdge ? Math.min(1, maxEdge / Math.max(w, h)) : 1;
  const c = document.createElement("canvas");
  c.width = Math.round(w * k); c.height = Math.round(h * k);
  const ctx = c.getContext("2d")!;
  ctx.translate(c.width / 2, c.height / 2);
  ctx.rotate((deg * Math.PI) / 180);
  const dw = bmp.width * k, dh = bmp.height * k;
  ctx.drawImage(bmp, -dw / 2, -dh / 2, dw, dh);
  return c;
}

export default function Kirinuki() {
  const [s, setS] = useStored<Settings>("hinohara-kirinuki-v1", INITIAL);
  const [file, setFile] = useState<File | null>(null);
  const [bmp, setBmp] = useState<ImageBitmap | null>(null);
  const [deg, setDeg] = useState(0);
  const [preview, setPreview] = useState("");
  const [box, setBox] = useState<Box>({ x: 0.05, y: 0.05, w: 0.9, h: 0.9 });
  const [out, setOut] = useState<{ url: string; name: string; size: number; w: number; h: number } | null>(null);
  const [error, setError] = useState("");
  const [drag, setDrag] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const urls = useRef<string[]>([]);
  useEffect(() => () => urls.current.forEach((u) => URL.revokeObjectURL(u)), []);

  const ratio = ASPECTS.find((a) => a.key === s.aspect)?.ratio ?? 0;
  const size = bmp ? rotatedSize(bmp.width, bmp.height, deg) : { w: 1, h: 1 };

  async function open(list: FileList) {
    const f = Array.from(list).find((x) => x.type.startsWith("image/") || /\.(heic|heif)$/i.test(x.name));
    if (!f) return;
    try {
      const b = await createImageBitmap(f, { imageOrientation: "from-image" });
      setFile(f); setBmp(b); setDeg(0); setOut(null); setError("");
      setBox(initialBox(b.width, b.height, ratio));
    } catch {
      setError("この写真は読み込めませんでした。HEIC形式の写真は、お使いのブラウザによっては読み込めないことがあります。");
    }
  }

  // 回したら、見本の絵を作り直す
  useEffect(() => {
    if (!bmp) return;
    let alive = true;
    drawRotated(bmp, deg, 1200).toBlob((b) => {
      if (!alive || !b) return;
      const url = URL.createObjectURL(b);
      urls.current.push(url);
      setPreview(url);
    }, "image/jpeg", 0.85);
    return () => { alive = false; };
  }, [bmp, deg]);

  function rotate(d: number) {
    if (!bmp) return;
    const next = (deg + d + 360) % 360;
    const sz = rotatedSize(bmp.width, bmp.height, next);
    setDeg(next); setOut(null);
    setBox(initialBox(sz.w, sz.h, ratio));
  }

  function setAspect(key: string) {
    setS((p) => ({ ...p, aspect: key })); setOut(null);
    const r = ASPECTS.find((a) => a.key === key)?.ratio ?? 0;
    if (bmp) setBox(initialBox(size.w, size.h, r));
  }

  // 枠を指でなぞって動かす・角で大きさを変える
  function startDrag(e: React.PointerEvent, mode: "move" | "resize") {
    e.preventDefault(); e.stopPropagation();
    const rect = stage.current!.getBoundingClientRect();
    const start = { x: e.clientX, y: e.clientY, box };
    const onMove = (ev: PointerEvent) => {
      const dx = (ev.clientX - start.x) / rect.width;
      const dy = (ev.clientY - start.y) / rect.height;
      setBox(mode === "move" ? moveBox(start.box, dx, dy) : resizeBox(start.box, dx, dy, ratio, size.w, size.h));
      setOut(null);
    };
    const onUp = () => { window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerup", onUp); };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  }

  // キーボードでも動かせる（矢印で移動、Shift+矢印で大きさ）
  function onKey(e: React.KeyboardEvent) {
    const step = 0.01;
    const d = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
    if (!d) return;
    e.preventDefault();
    setBox((b) => (e.shiftKey ? resizeBox(b, d[0], d[1], ratio, size.w, size.h) : moveBox(b, d[0], d[1])));
    setOut(null);
  }

  function save() {
    if (!bmp || !file) return;
    const full = drawRotated(bmp, deg, 0);
    const px = toPixels(box, full.width, full.height);
    const c = document.createElement("canvas");
    c.width = px.w; c.height = px.h;
    const ctx = c.getContext("2d")!;
    if (s.format === "jpeg") { ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, px.w, px.h); }
    ctx.drawImage(full, px.x, px.y, px.w, px.h, 0, 0, px.w, px.h);
    c.toBlob((b) => {
      if (!b) return;
      const url = URL.createObjectURL(b);
      urls.current.push(url);
      setOut({ url, name: outName(file.name, s.format, "_切り抜き"), size: b.size, w: px.w, h: px.h });
    }, MIME[s.format], 0.92);
  }

  const px = toPixels(box, size.w, size.h);

  const previewRef = useRevealOnNarrow<HTMLDivElement>(file);

  return (
    <div className="cm-app"><div className="cm-tool" data-steps>
      <div className="cm-tool__form">
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">写真をえらぶ</h2></div>
          <div className="cm-card__body">
            <label
              className={`cm-drop${drag ? " is-over" : ""}`}
              onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
              onDragLeave={() => setDrag(false)}
              onDrop={(e) => { e.preventDefault(); setDrag(false); open(e.dataTransfer.files); }}
            >
              <input type="file" accept="image/*" className="cm-visually-hidden" onChange={(e) => { if (e.target.files) open(e.target.files); e.target.value = ""; }} />
              <Icon name="photo" />
              <b>{file ? "別の写真をえらぶ" : "写真をえらぶ"}</b>
              <span><i className="cm-drop__drag">ここにドラッグしても入れられます。</i>1枚ずつ切り抜きます。</span>
            </label>
            {error && <p className="cm-note is-error" style={{ marginTop: 12 }}>{error}</p>}
            <p className="cm-note" style={{ marginTop: 12 }}>写真はこの端末の中で処理し、市やほかの場所には送りません。</p>
          </div>
        </section>
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">切り抜きかた</h2></div>
          <div className="cm-card__body" style={{ display: "grid", gap: 20 }}>
            <Choice label="枠の形" value={s.aspect} options={ASPECTS.map((a) => [a.key, a.label] as [string, string])} onChange={setAspect} />
            <Choice label="保存する形式" value={s.format} options={[["jpeg", "JPEG"], ["png", "PNG"], ["webp", "WebP"]]} onChange={(x) => { setS((p) => ({ ...p, format: x })); setOut(null); }} />
            <p className="cm-note">証明写真の枠は、縦4cm×横3cmの比率です。申請先が決めている写し方（顔の大きさ・背景など）もあわせてご確認ください。</p>
          </div>
        </section>
      </div>
      <div className="cm-tool__preview" ref={previewRef}>
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">切り抜く範囲</h2></div>
          <div className="cm-card__body">
            {!bmp || !preview ? (
              <p className="cm-note">写真をえらぶと、ここに表示されます。枠を動かしたり、右下の角を引っぱったりして、残したい範囲を決めてください。</p>
            ) : (
              <>
                <div className="cm-crop" ref={stage} style={{ aspectRatio: `${size.w} / ${size.h}`, width: `min(100%, calc(60vh * ${size.w / size.h}))` }}>
                  {/* 端末の中で作った見本（blob:）なので、next/image の最適化は使わない */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={preview} alt="切り抜く写真" draggable={false} />
                  <div
                    className="cm-crop__box" tabIndex={0} role="group"
                    aria-label="切り抜く範囲。矢印キーで動かし、Shiftと矢印キーで大きさを変えます"
                    style={{ left: `${box.x * 100}%`, top: `${box.y * 100}%`, width: `${box.w * 100}%`, height: `${box.h * 100}%` }}
                    onPointerDown={(e) => startDrag(e, "move")} onKeyDown={onKey}
                  >
                    <span className="cm-crop__handle" onPointerDown={(e) => startDrag(e, "resize")} />
                  </div>
                </div>
                <div className="cm-tool__bar" style={{ marginTop: 12 }}>
                  <button type="button" className="cm-btn cm-btn--sm cm-btn--ghost" onClick={() => rotate(-90)}><Icon name="reset" />左に回す</button>
                  <button type="button" className="cm-btn cm-btn--sm cm-btn--ghost" onClick={() => rotate(90)}><Icon name="reset" style={{ transform: "scaleX(-1)" }} />右に回す</button>
                  <span className="cm-note" style={{ marginLeft: "auto" }}>{px.w}×{px.h}ピクセル</span>
                </div>
                {out ? (
                  <div className="cm-result">
                    <Icon name="photo" />
                    <span className="cm-result__info"><b>{out.name}</b><small>{out.w}×{out.h}・{formatBytes(out.size)}</small></span>
                    <SaveButtons url={out.url} name={out.name} />
                  </div>
                ) : (
                  <button type="button" className="cm-btn cm-btn--primary" style={{ width: "100%" }} onClick={save}><Icon name="check" />この範囲で切り抜く</button>
                )}
              </>
            )}
          </div>
        </section>
        {out && <PhotoSaveNote style={{ marginTop: 12 }} />}
        <p className="cm-note" style={{ marginTop: 12 }}>
          書き出した写真には、撮影した場所（位置情報）などの付帯情報は含まれません。もとの写真は変わりません。
        </p>
      </div>
    </div></div>
  );
}
