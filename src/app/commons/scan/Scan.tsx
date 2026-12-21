"use client";
import { useRevealOnNarrow } from "@/components/commons/useRevealOnNarrow";
// 書類を撮った写真を、スキャナーで読んだように整える。読み込み・計算・書き出しは、すべてこの端末のブラウザの中で行う（市には送らない）
import { useEffect, useRef, useState } from "react";
import { PDFDocument } from "pdf-lib";
import Icon from "@/components/commons/Icon";
import SaveButtons, { PhotoSaveNote } from "@/components/commons/SaveButtons";
import { Choice, useStored } from "@/components/commons/Fields";
import { formatBytes } from "@/lib/shashin";
import { MAX_AREA, MAX_AREA_PC, PAPERS, defaultQuad, insetQuad, orderCorners, outputSize, type Mode, type PaperKey, type Quad } from "@/lib/scan";

type Format = "jpeg" | "png" | "pdf";
type Settings = { paper: PaperKey; mode: Mode; format: Format };
const INITIAL: Settings = { paper: "a4", mode: "clean", format: "jpeg" };
const MODES: [Mode, string][] = [["clean", "影を消して白く"], ["original", "写したままの色"], ["gray", "白黒"]];
const PREVIEW_EDGE = 1400;
const LOUPE = 112; // 拡大鏡の直径（px）
const ZOOM = 3;

type Out = { url: string; name: string; size: number; w: number; h: number; dpi: number | null; view: string };

/** iPhone・iPad（iPadOS はパソコンの名乗りでも指で触れる）では、扱える大きさが小さい */
const areaLimit = () => (/iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent)) ? MAX_AREA : MAX_AREA_PC);

const baseName = (name: string) => name.replace(/\.[^.]+$/, "") || "書類";

export default function Scan() {
  const [s, setS] = useStored<Settings>("hinohara-scan-v1", INITIAL);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [size, setSize] = useState({ w: 1, h: 1 }); // 計算に使う写真の大きさ（px）
  const [quad, setQuad] = useState<Quad>(defaultQuad(1, 1)); // 0〜1 の位置
  const [found, setFound] = useState<boolean | null>(null);
  const [active, setActive] = useState<number | null>(null);
  const [stageSize, setStageSize] = useState({ w: 0, h: 0 }); // 拡大鏡の計算に使う、表示中の写真の大きさ
  const [turn, setTurn] = useState(0); // 仕上がりを右へ90度ずつ回す回数
  const [busy, setBusy] = useState("");
  const [out, setOut] = useState<Out | null>(null);
  const [error, setError] = useState("");
  const [drag, setDrag] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const src = useRef<HTMLCanvasElement | null>(null);
  const pixels = useRef<ImageData | null>(null);
  const worker = useRef<Worker | null>(null);
  const urls = useRef<string[]>([]);
  useEffect(() => () => { urls.current.forEach((u) => URL.revokeObjectURL(u)); worker.current?.terminate(); }, []);
  const keep = (u: string) => { urls.current.push(u); return u; };

  async function open(list: FileList) {
    const f = Array.from(list).find((x) => x.type.startsWith("image/") || /\.(heic|heif)$/i.test(x.name));
    if (!f) return;
    setError(""); setOut(null); setFound(null);
    let bmp: ImageBitmap;
    try {
      bmp = await createImageBitmap(f, { imageOrientation: "from-image" });
    } catch {
      setError("この写真は読み込めませんでした。HEIC形式の写真は、お使いのブラウザによっては読み込めないことがあります。「写真の形式を変える」でJPEGにしてからお試しください。");
      return;
    }
    setBusy("紙の四すみをさがしています…");
    // スマートフォンのブラウザで扱える大きさまでにする（4800万画素の写真など）
    const k = Math.min(1, Math.sqrt(areaLimit() / (bmp.width * bmp.height)));
    const c = document.createElement("canvas");
    c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
    c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
    bmp.close();
    src.current = c; pixels.current = null;
    setFile(f); setSize({ w: c.width, h: c.height });

    const pk = Math.min(1, PREVIEW_EDGE / Math.max(c.width, c.height));
    const p = document.createElement("canvas");
    p.width = Math.round(c.width * pk); p.height = Math.round(c.height * pk);
    p.getContext("2d")!.drawImage(c, 0, 0, p.width, p.height);
    p.toBlob((b) => b && setPreview(keep(URL.createObjectURL(b))), "image/jpeg", 0.85);

    // 四すみを自動でさがす（scanic: MITライセンス。端末の中で動く）
    let q = defaultQuad(1, 1);
    let ok = false;
    try {
      const { scanDocument } = await import("scanic");
      const r = await scanDocument(p, { mode: "detect", maxProcessingDimension: 1000 });
      const cs = r.corners;
      if (r.success && cs && (r.confidence ?? 0) >= 0.5) {
        q = insetQuad(orderCorners([cs.topLeft, cs.topRight, cs.bottomRight, cs.bottomLeft].map((pt) => ({ x: pt.x / p.width, y: pt.y / p.height }))));
        ok = true;
      }
    } catch { /* 見つからないときは、手で合わせてもらう */ }
    setQuad(q); setFound(ok); setTurn(0); setBusy("");
  }

  // 四すみの点を指で動かす
  function startDrag(e: React.PointerEvent, i: number) {
    e.preventDefault(); e.stopPropagation();
    const rect = stage.current!.getBoundingClientRect();
    const start = { x: e.clientX, y: e.clientY, p: quad[i] };
    setStageSize({ w: rect.width, h: rect.height });
    setActive(i);
    const onMove = (ev: PointerEvent) => {
      const x = Math.min(1, Math.max(0, start.p.x + (ev.clientX - start.x) / rect.width));
      const y = Math.min(1, Math.max(0, start.p.y + (ev.clientY - start.y) / rect.height));
      setQuad((q) => q.map((pt, j) => (j === i ? { x, y } : pt)) as Quad);
      setOut(null);
    };
    const onUp = () => { setActive(null); window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerup", onUp); };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  }

  // キーボードでも動かせる（矢印。Shift と一緒なら大きく）
  function onKey(e: React.KeyboardEvent, i: number) {
    const step = e.shiftKey ? 0.02 : 0.003;
    const d = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
    if (!d) return;
    e.preventDefault();
    setQuad((q) => q.map((pt, j) => (j === i ? { x: Math.min(1, Math.max(0, pt.x + d[0])), y: Math.min(1, Math.max(0, pt.y + d[1])) } : pt)) as Quad);
    setOut(null);
  }

  const px = (q: Quad) => q.map((p) => ({ x: p.x * size.w, y: p.y * size.h })) as Quad;
  // 回すときは、四すみの順をずらす（右へ1回 = 左下の点が新しい左上になる）
  const turned = (n: number) => { const q = orderCorners(quad); const k = (4 - (n % 4)) % 4; return [0, 1, 2, 3].map((i) => q[(i + k) % 4]) as Quad; };
  const plan = outputSize(px(turned(turn)), s.paper, size.w * size.h);

  function ask(msg: object, transfer: Transferable[]): Promise<{ data: Uint8ClampedArray; width: number; height: number }> {
    if (!worker.current) worker.current = new Worker(new URL("./scan.worker.ts", import.meta.url), { type: "module" });
    return new Promise((resolve, reject) => {
      const w = worker.current!;
      w.onmessage = (e) => (e.data.type === "error" ? reject(new Error(e.data.message)) : resolve(e.data));
      w.postMessage(msg, transfer);
    });
  }

  async function make(n = turn) {
    if (!src.current || !file) return;
    setTurn(n);
    const plan = outputSize(px(turned(n)), s.paper, size.w * size.h);
    setBusy("整えています…（数秒ほど）"); setError("");
    try {
      const c = src.current;
      pixels.current ??= c.getContext("2d")!.getImageData(0, 0, c.width, c.height);
      const data = pixels.current.data.slice(); // 何度でもやり直せるよう、写しを渡す
      const r = await ask({ data, width: c.width, height: c.height, quad: px(turned(n)), w: plan.w, h: plan.h, mode: s.mode }, [data.buffer]);
      const oc = document.createElement("canvas");
      oc.width = r.width; oc.height = r.height;
      oc.getContext("2d")!.putImageData(new ImageData(new Uint8ClampedArray(r.data), r.width, r.height), 0, 0);
      const toBlob = (type: string, q?: number) => new Promise<Blob>((ok, ng) => oc.toBlob((b) => (b ? ok(b) : ng(new Error("toBlob"))), type, q));
      const jpg = await toBlob("image/jpeg", 0.9);
      const view = keep(URL.createObjectURL(jpg));
      let blob = jpg;
      if (s.format === "png") blob = await toBlob("image/png");
      if (s.format === "pdf") {
        const doc = await PDFDocument.create();
        const img = await doc.embedJpg(await jpg.arrayBuffer());
        const paper = PAPERS.find((x) => x.key === s.paper)!;
        const mm = 72 / 25.4;
        // 紙を選んだときは、その紙の大きさのページに。写したとおりのときは長い辺をA4にそろえる
        const long = paper.w ? paper.h * mm : 297 * mm;
        const k = long / Math.max(r.width, r.height);
        const pw = r.width * k, ph = r.height * k;
        doc.addPage([pw, ph]).drawImage(img, { x: 0, y: 0, width: pw, height: ph });
        const bytes = await doc.save();
        blob = new Blob([bytes as BlobPart], { type: "application/pdf" });
      }
      const ext = s.format === "jpeg" ? "jpg" : s.format;
      setOut({ url: blob === jpg ? view : keep(URL.createObjectURL(blob)), name: `${baseName(file.name)}_スキャン.${ext}`, size: blob.size, w: r.width, h: r.height, dpi: plan.dpi, view });
    } catch {
      setError("うまく整えられませんでした。写真を小さくしてから、もう一度お試しください。");
    } finally {
      setBusy("");
    }
  }

  const previewRef = useRevealOnNarrow<HTMLDivElement>(file);
  const pts = quad.map((p) => `${p.x},${p.y}`).join(" ");
  const ap = active === null ? null : quad[active];
  const paperLabel = PAPERS.find((x) => x.key === s.paper)!.label;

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
              <b>{file ? "別の写真をえらぶ" : "書類の写真をえらぶ"}</b>
              <span><i className="cm-drop__drag">ここにドラッグしても入れられます。</i>1枚ずつ整えます。</span>
            </label>
            {error && <p className="cm-note is-error" style={{ marginTop: 12 }}>{error}</p>}
            <p className="cm-note" style={{ marginTop: 12 }}>写真はこの端末の中で処理し、市やほかの場所には送りません。</p>
          </div>
        </section>
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">仕上がり</h2></div>
          <div className="cm-card__body" style={{ display: "grid", gap: 20 }}>
            <Choice label="紙の大きさ" value={s.paper} options={PAPERS.map((p) => [p.key, p.label] as [PaperKey, string])} onChange={(x) => { setS((p) => ({ ...p, paper: x })); setOut(null); }} />
            <Choice label="色" value={s.mode} options={MODES} onChange={(x) => { setS((p) => ({ ...p, mode: x })); setOut(null); }} />
            <Choice label="保存する形式" value={s.format} options={[["jpeg", "JPEG"], ["png", "PNG"], ["pdf", "PDF"]]} onChange={(x) => { setS((p) => ({ ...p, format: x })); setOut(null); }} />
            <p className="cm-note">「影を消して白く」は、紙の色を白にそろえ、印やグラフの色はそのまま残します。</p>
          </div>
        </section>
      </div>
      <div className="cm-tool__preview" ref={previewRef}>
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">{out ? "整えた書類" : "紙の四すみ"}</h2></div>
          <div className="cm-card__body">
            {!file || !preview ? (
              <p className="cm-note">{busy || "写真をえらぶと、ここに表示されます。紙の四すみに白い丸が付くので、ずれていたら指で動かして合わせます。"}</p>
            ) : out ? (
              <>
                <div className="cm-scan__result">
                  {/* 端末の中で作った絵（blob:）なので、next/image の最適化は使わない */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={out.view} alt="整えた書類" />
                </div>
                <div className="cm-result">
                  <Icon name={s.format === "pdf" ? "pdf" : "photo"} />
                  <span className="cm-result__info">
                    <b>{out.name}</b>
                    <small>{out.w}×{out.h}・{formatBytes(out.size)}{out.dpi ? `・${paperLabel}で約${out.dpi}dpi` : ""}</small>
                  </span>
                  <SaveButtons url={out.url} name={out.name} />
                </div>
                <PhotoSaveNote style={{ marginTop: 8 }} />
                {out.dpi !== null && out.dpi < 200 && (
                  <p className="cm-note" style={{ marginTop: 12 }}>細かい文字がつぶれることがあります。紙が写真いっぱいに写るよう近づいて撮りなおすと、細かく残せます。</p>
                )}
                <div className="cm-tool__bar" style={{ marginTop: 12 }}>
                  <button type="button" className="cm-btn cm-btn--sm cm-btn--ghost" disabled={!!busy} onClick={() => make((turn + 3) % 4)}><Icon name="reset" />左に回す</button>
                  <button type="button" className="cm-btn cm-btn--sm cm-btn--ghost" disabled={!!busy} onClick={() => make((turn + 1) % 4)}><Icon name="reset" style={{ transform: "scaleX(-1)" }} />右に回す</button>
                  <button type="button" className="cm-btn cm-btn--sm cm-btn--ghost" disabled={!!busy} onClick={() => setOut(null)}><Icon name="crop" />四すみを合わせなおす</button>
                </div>
              </>
            ) : (
              <>
                <div className="cm-crop cm-scan" ref={stage} style={{ aspectRatio: `${size.w} / ${size.h}`, width: `min(100%, calc(60vh * ${size.w / size.h}))` }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={preview} alt="書類の写真" draggable={false} />
                  <svg className="cm-scan__shade" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true">
                    <path d={`M0,0H1V1H0Z M${pts.replace(/ /g, " L")}Z`} fillRule="evenodd" />
                    <polygon points={pts} />
                  </svg>
                  {quad.map((p, i) => (
                    <button
                      key={i} type="button" className={`cm-scan__pt${active === i ? " is-active" : ""}`}
                      style={{ left: `${p.x * 100}%`, top: `${p.y * 100}%` }}
                      aria-label={`${["左上", "右上", "右下", "左下"][i]}のすみ。矢印キーで動かします`}
                      onPointerDown={(e) => startDrag(e, i)} onKeyDown={(e) => onKey(e, i)}
                    />
                  ))}
                  {ap && (
                    <div
                      className="cm-scan__loupe" aria-hidden="true"
                      style={{
                        [ap.x < 0.5 ? "right" : "left"]: 8,
                        backgroundImage: `url(${preview})`,
                        backgroundSize: `${stageSize.w * ZOOM}px ${stageSize.h * ZOOM}px`,
                        backgroundPosition: `${LOUPE / 2 - ap.x * stageSize.w * ZOOM}px ${LOUPE / 2 - ap.y * stageSize.h * ZOOM}px`,
                      }}
                    />
                  )}
                </div>
                <p className="cm-note" style={{ marginTop: 12 }}>
                  {found === false
                    ? "紙のふちを見つけられませんでした。白い丸を、紙の四すみまで指で動かしてください。"
                    : "白い丸が紙の四すみに合っているかを確かめてください。ずれていたら、指で動かして合わせます。"}
                </p>
                <div className="cm-tool__bar" style={{ marginTop: 4 }}>
                  <span className="cm-note">{plan.w}×{plan.h}ピクセル{plan.dpi ? `（${paperLabel}で約${plan.dpi}dpi）` : ""}</span>
                </div>
                <button type="button" className="cm-btn cm-btn--primary" style={{ width: "100%", marginTop: 12 }} onClick={() => make()} disabled={!!busy}>
                  <Icon name="check" />{busy || "スキャンのように整える"}
                </button>
              </>
            )}
          </div>
        </section>
        <p className="cm-note" style={{ marginTop: 12 }}>
          書き出したファイルには、撮影した場所（位置情報）などの付帯情報は含まれません。もとの写真は変わりません。
        </p>
      </div>
    </div></div>
  );
}
