"use client";
import { useRevealOnNarrow } from "@/components/commons/useRevealOnNarrow";
// 写真の背景を消す。AIも写真の処理も、すべてこの端末のブラウザの中で動かす（市には送らない）
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/commons/Icon";
import SaveButtons, { PhotoSaveNote } from "@/components/commons/SaveButtons";
import { Choice, useStored } from "@/components/commons/Fields";
import { formatBytes, outName } from "@/lib/shashin";
import { whiteAlpha, type Strength } from "@/lib/haikei";

const MODEL_URL = "/commons/models/isnet-general-use-q8.onnx";
const SIZE = 1024; // AIに渡す大きさ
const MAX_EDGE = 3000; // 書き出す写真の長い辺の上限

type Mode = "ai" | "white";
type Settings = { mode: Mode; strength: Strength; bg: "clear" | "white" };
const INITIAL: Settings = { mode: "ai", strength: "normal", bg: "clear" };

type Out = { url: string; name: string; size: number; w: number; h: number };

/** AIのモデルを読み込む。一度読み込んだら端末に残し、次からは読み込まない */
async function fetchModel(onProgress: (p: number) => void): Promise<ArrayBuffer> {
  const cache = "caches" in self ? await caches.open("hinohara-commons-models") : null;
  const hit = await cache?.match(MODEL_URL);
  if (hit) return hit.arrayBuffer();
  const res = await fetch(MODEL_URL);
  if (!res.ok || !res.body) throw new Error("model");
  const total = Number(res.headers.get("content-length")) || 46_000_000;
  const reader = res.body.getReader();
  const chunks: Uint8Array[] = [];
  let got = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value); got += value.length; onProgress(Math.min(0.99, got / total));
  }
  const buf = new Uint8Array(got);
  let o = 0;
  for (const c of chunks) { buf.set(c, o); o += c.length; }
  try { await cache?.put(MODEL_URL, new Response(buf.slice(0), { headers: { "content-type": "application/octet-stream" } })); } catch { /* 残せなくても使える */ }
  return buf.buffer;
}

async function loadBitmap(file: File) {
  const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
  const k = Math.min(1, MAX_EDGE / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
  c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
  bmp.close();
  return c;
}

export default function Haikei() {
  const [s, setS] = useStored<Settings>("hinohara-haikei-v1", INITIAL);
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<{ kind: "idle" | "model" | "work" | "error"; text?: string; p?: number }>({ kind: "idle" });
  const [out, setOut] = useState<Out | null>(null);
  const [before, setBefore] = useState("");
  const [drag, setDrag] = useState(false);
  const worker = useRef<Worker | null>(null);
  const ready = useRef(false);
  const mask = useRef<{ file: File; data: Uint8ClampedArray } | null>(null);
  const urls = useRef<string[]>([]);
  useEffect(() => () => { urls.current.forEach((u) => URL.revokeObjectURL(u)); worker.current?.terminate(); }, []);
  const keep = (u: string) => { urls.current.push(u); return u; };

  function ask<T>(msg: object, transfer: Transferable[] = []): Promise<T> {
    return new Promise((resolve, reject) => {
      const w = worker.current!;
      w.onmessage = (e) => (e.data.type === "error" ? reject(new Error(e.data.message)) : resolve(e.data));
      w.postMessage(msg, transfer);
    });
  }

  async function aiMask(f: File, src: HTMLCanvasElement) {
    if (mask.current?.file === f) return mask.current.data;
    if (!worker.current) worker.current = new Worker(new URL("./ai.worker.ts", import.meta.url), { type: "module" });
    if (!ready.current) {
      setStatus({ kind: "model", p: 0 });
      const model = await fetchModel((p) => setStatus({ kind: "model", p }));
      setStatus({ kind: "work", text: "AIを準備しています…" });
      await ask({ type: "load", model }, [model]);
      ready.current = true;
    }
    setStatus({ kind: "work", text: "背景を見分けています…（数秒〜30秒ほど）" });
    const c = document.createElement("canvas");
    c.width = SIZE; c.height = SIZE;
    const ctx = c.getContext("2d")!;
    ctx.drawImage(src, 0, 0, SIZE, SIZE);
    const pixels = ctx.getImageData(0, 0, SIZE, SIZE).data;
    const r = await ask<{ mask: Uint8ClampedArray }>({ type: "run", pixels, size: SIZE }, [pixels.buffer]);
    mask.current = { file: f, data: r.mask };
    return r.mask;
  }

  async function run(f: File, set: Settings) {
    setOut(null);
    try {
      const src = await loadBitmap(f);
      const { width: w, height: h } = src;
      const out = document.createElement("canvas");
      out.width = w; out.height = h;
      const ctx = out.getContext("2d")!;
      if (set.mode === "ai") {
        const m = await aiMask(f, src);
        // 1024×1024 の見分けた結果を、写真の大きさに広げて透明さに使う
        const mc = document.createElement("canvas");
        mc.width = SIZE; mc.height = SIZE;
        const img = new ImageData(SIZE, SIZE);
        for (let i = 0; i < m.length; i++) { img.data[i * 4 + 3] = m[i]; }
        mc.getContext("2d")!.putImageData(img, 0, 0);
        ctx.drawImage(src, 0, 0);
        ctx.globalCompositeOperation = "destination-in";
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(mc, 0, 0, w, h);
        ctx.globalCompositeOperation = "source-over";
      } else {
        setStatus({ kind: "work", text: "白い部分を消しています…" });
        ctx.drawImage(src, 0, 0);
        const img = ctx.getImageData(0, 0, w, h);
        const d = img.data;
        for (let i = 0; i < d.length; i += 4) d[i + 3] = whiteAlpha(d[i], d[i + 1], d[i + 2], set.strength);
        ctx.putImageData(img, 0, 0);
      }
      let final = out;
      if (set.bg === "white") {
        final = document.createElement("canvas");
        final.width = w; final.height = h;
        const fc = final.getContext("2d")!;
        fc.fillStyle = "#ffffff"; fc.fillRect(0, 0, w, h); fc.drawImage(out, 0, 0);
      }
      const fmt = set.bg === "white" ? "jpeg" : "png";
      const blob = await new Promise<Blob | null>((res) => final.toBlob(res, fmt === "png" ? "image/png" : "image/jpeg", 0.92));
      if (!blob) throw new Error("encode");
      setOut({ url: keep(URL.createObjectURL(blob)), name: outName(f.name, fmt, "_背景なし"), size: blob.size, w, h });
      setStatus({ kind: "idle" });
    } catch {
      setStatus({ kind: "error", text: "うまく処理できませんでした。別の写真で試すか、ページを読み込み直してください。HEIC形式の写真は、お使いのブラウザによっては読み込めないことがあります。" });
    }
  }

  function open(list: FileList) {
    const f = Array.from(list).find((x) => x.type.startsWith("image/") || /\.(heic|heif)$/i.test(x.name));
    if (!f) return;
    setFile(f); mask.current = null;
    setBefore(keep(URL.createObjectURL(f)));
    run(f, s);
  }

  function change(next: Partial<Settings>) {
    const set = { ...s, ...next };
    setS(set);
    if (file) run(file, set);
  }

  const busy = status.kind === "model" || status.kind === "work";

  const previewRef = useRevealOnNarrow<HTMLDivElement>(file);

  return (
    <div className="cm-app"><div className="cm-tool" data-steps>
      <div className="cm-tool__form">
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">消しかた</h2></div>
          <div className="cm-card__body" style={{ display: "grid", gap: 20 }}>
            <Choice label="何を残しますか" value={s.mode} options={[["ai", "人や物（写真）"], ["white", "白い紙の上の字や印"]]} onChange={(x) => change({ mode: x })} />
            <p className="cm-note">
              {s.mode === "ai"
                ? "AIが写っている人や物を見分けて、まわりの背景を消します。はじめて使うときだけ、AIの読み込みに約46MBの通信があります。2回目からは、この端末に残したものを使います。"
                : "はんこ・サイン・手書きの図など、白い紙に書いたものの白い部分を消します。AIは使わないので、すぐにできます。"}
            </p>
            {s.mode === "white" && (
              <Choice label="消す強さ" value={s.strength} options={[["weak", "弱め"], ["normal", "ふつう"], ["strong", "強め"]]} onChange={(x) => change({ strength: x })} />
            )}
            <Choice label="消したあとの背景" value={s.bg} options={[["clear", "透明（PNG）"], ["white", "白（JPEG）"]]} onChange={(x) => change({ bg: x })} />
          </div>
        </section>
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">写真をえらぶ</h2></div>
          <div className="cm-card__body">
            <label
              className={`cm-drop${drag ? " is-over" : ""}`}
              onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
              onDragLeave={() => setDrag(false)}
              onDrop={(e) => { e.preventDefault(); setDrag(false); if (!busy) open(e.dataTransfer.files); }}
            >
              <input type="file" accept="image/*" className="cm-visually-hidden" disabled={busy} onChange={(e) => { if (e.target.files) open(e.target.files); e.target.value = ""; }} />
              <Icon name="photo" />
              <b>{file ? "別の写真をえらぶ" : "写真をえらぶ"}</b>
              <span><i className="cm-drop__drag">ここにドラッグしても入れられます。</i>1枚ずつ処理します。</span>
            </label>
            <p className="cm-note" style={{ marginTop: 12 }}>写真はこの端末の中で処理し、市やほかの場所には送りません。AIもこの端末の中で動きます。</p>
          </div>
        </section>
      </div>
      <div className="cm-tool__preview" ref={previewRef}>
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">できあがり</h2></div>
          <div className="cm-card__body">
            {!file && <p className="cm-note">写真をえらぶと、ここに背景を消した写真が表示されます。</p>}
            {file && (
              <div className="cm-cutout">
                {/* 端末の中で作った写真（blob:）なので、next/image の最適化は使わない */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={out?.url ?? before} alt={out ? "背景を消した写真" : "もとの写真"} className={out ? (s.bg === "clear" ? "is-clear" : "") : "is-before"} />
                {busy && (
                  <div className="cm-cutout__busy" role="status">
                    <span className="cm-spinner" aria-hidden="true" />
                    {status.kind === "model"
                      ? <>AIを読み込んでいます（はじめてのときだけ）<b>{Math.round((status.p ?? 0) * 100)}%</b></>
                      : status.text}
                  </div>
                )}
              </div>
            )}
            {status.kind === "error" && <p className="cm-note is-error" style={{ marginTop: 12 }}>{status.text}</p>}
            {out && (
              <div className="cm-result" style={{ marginTop: 12 }}>
                <Icon name="photo" />
                <span className="cm-result__info"><b>{out.name}</b><small>{out.w}×{out.h}・{formatBytes(out.size)}</small></span>
                <SaveButtons url={out.url} name={out.name} />
              </div>
            )}
            {out && <PhotoSaveNote style={{ marginTop: 8 }} />}
          </div>
        </section>
        <p className="cm-note" style={{ marginTop: 12 }}>
          髪の毛や透けた物のふちは、きれいに消えないことがあります。書き出した写真には、撮影した場所などの付帯情報は含まれません。
        </p>
      </div>
    </div></div>
  );
}
