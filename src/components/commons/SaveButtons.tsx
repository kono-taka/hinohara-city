"use client";
// 書き出した画像の保存ボタン（画像のツールで共通）。
// スマートフォンでは共有シート（Web Share API）で「写真」アプリや Googleフォトに直接入れられるようにし、
// ファイルとしての保存も残す。共有シートが使えないパソコンなどでは、これまでどおりの「保存」だけを出す。
import { useEffect, useState } from "react";
import Icon from "@/components/commons/Icon";

/** この端末のブラウザが、画像を共有シートに渡せるか */
function canSharePhoto(f: File) {
  return typeof navigator !== "undefined" && typeof navigator.canShare === "function" && navigator.canShare({ files: [f] });
}

/** 写真アプリに入る画像の形式（SVG・PDF は入らない） */
const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];

/** 画像を共有シートに渡せる端末なら true（説明の文を出すかどうかに使う） */
export function usePhotoShare() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    // 描いた直後に調べる（サーバーで作る画面と食いちがわないよう、はじめは false）
    const f = new File([new Uint8Array([0xff, 0xd8, 0xff])], "a.jpg", { type: "image/jpeg" });
    const id = requestAnimationFrame(() => setOk(canSharePhoto(f)));
    return () => cancelAnimationFrame(id);
  }, []);
  return ok;
}

export function PhotoSaveNote({ style }: { style?: React.CSSProperties }) {
  const ok = usePhotoShare();
  if (!ok) return null;
  return <p className="cm-note" style={style}>「写真に保存」を押したあとの画面で、iPhoneは「画像を保存」、Androidは「フォト」を選びます。</p>;
}

export default function SaveButtons({ url, name, label = "保存" }: { url: string; name: string; label?: string }) {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState(false);

  // 押してから読み込むと、iPhone では共有シートが開かないことがあるため、先に File を用意しておく
  useEffect(() => {
    let alive = true;
    fetch(url).then((r) => r.blob()).then((b) => {
      if (!alive || !PHOTO_TYPES.includes(b.type)) return;
      const f = new File([b], name, { type: b.type });
      setFile(canSharePhoto(f) ? f : null);
    }).catch(() => {});
    return () => { alive = false; setFile(null); setError(false); };
  }, [url, name]);

  async function share() {
    if (!file) return;
    try { await navigator.share({ files: [file] }); }
    catch (e) { if ((e as Error).name !== "AbortError") setError(true); } // 閉じただけのときは何もしない
  }

  if (!file) {
    return <a className="cm-btn cm-btn--sm cm-btn--primary" href={url} download={name}><Icon name="download" />{label}</a>;
  }
  return (
    <span className="cm-save">
      <button type="button" className="cm-btn cm-btn--sm cm-btn--primary" onClick={share}><Icon name="photo" />写真に保存</button>
      <a className="cm-btn cm-btn--sm cm-btn--ghost" href={url} download={name}><Icon name="download" />ファイル</a>
      {error && <small className="is-error">写真に渡せませんでした。「ファイル」から保存してください。</small>}
    </span>
  );
}
