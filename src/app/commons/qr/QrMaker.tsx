"use client";
// QRコードをつくる。入力した内容は端末の中だけで扱い、市には送らない
import { useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";
import Icon from "@/components/commons/Icon";
import SaveButtons, { PhotoSaveNote } from "@/components/commons/SaveButtons";
import { Choice, useStored } from "@/components/commons/Fields";
import { qrFileName, qrPayload, type QrKind, type WifiSecurity } from "@/lib/qr";

type Settings = {
  kind: QrKind; url: string; text: string; ssid: string; security: WifiSecurity; hidden: boolean; tel: string;
  color: "black" | "forest" | "navy";
};
// Wi-Fi のパスワードは端末にも保存しない（画面を閉じると消える）
const INITIAL: Settings = { kind: "url", url: "", text: "", ssid: "", security: "WPA", hidden: false, tel: "", color: "black" };
const COLORS: Record<Settings["color"], string> = { black: "#111111", forest: "#1a6e5a", navy: "#1f3a68" };

function Field({ label, note, children }: { label: string; note?: string; children: React.ReactNode }) {
  return (
    <label className="cm-field">
      <span className="cm-field__label">{label}</span>
      {children}
      {note && <span className="cm-field__note">{note}</span>}
    </label>
  );
}

export default function QrMaker() {
  const [s, setS] = useStored<Settings>("hinohara-qr-v1", INITIAL);
  const [password, setPassword] = useState("");
  // 作ったQRコード（どの中身・色から作ったかも持っておき、入力が変わったら古いものは出さない）
  const [made, setMade] = useState({ key: "", svg: "", png: "", error: "" });
  const set = <K extends keyof Settings>(k: K) => (v: Settings[K]) => setS((p) => ({ ...p, [k]: v }));

  const payload = useMemo(() => qrPayload(s.kind, { ...s, password }), [s, password]);
  const dark = COLORS[s.color];

  const key = `${dark}|${payload}`;
  useEffect(() => {
    if (!payload) return;
    // 画面に出す SVG と、写真アプリにも入れられる PNG を、いっしょに作っておく
    Promise.all([
      QRCode.toString(payload, { type: "svg", errorCorrectionLevel: "M", margin: 2, color: { dark, light: "#ffffff" } }),
      QRCode.toDataURL(payload, { errorCorrectionLevel: "M", margin: 2, width: 1200, color: { dark, light: "#ffffff" } }),
    ])
      .then(([svg, png]) => setMade({ key, svg, png, error: "" }))
      .catch(() => setMade({ key, svg: "", png: "", error: "文字が多すぎて、QRコードにできません。短くしてください。" }));
  }, [key, payload, dark]);
  const fresh = payload && made.key === key;
  const svg = fresh ? made.svg : "";
  const error = fresh ? made.error : "";

  function saveSvg() {
    const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
    const a = document.createElement("a");
    a.href = url; a.download = qrFileName(s.kind, payload, "svg"); a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <div className="cm-app"><div className="cm-tool" data-steps>
      <div className="cm-tool__form">
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">QRコードにするもの</h2></div>
          <div className="cm-card__body" style={{ display: "grid", gap: 20 }}>
            <Choice label="何をQRコードにしますか" value={s.kind}
              options={[["url", "ウェブページ"], ["text", "文章"], ["wifi", "Wi-Fiの接続"], ["tel", "電話番号"]]}
              onChange={set("kind")} />
            {s.kind === "url" && (
              <Field label="ページのアドレス（URL）" note="「https://」は省略できます。">
                <input className="cm-input" type="url" inputMode="url" value={s.url} placeholder="例：hinohara.city/commons" onChange={(e) => set("url")(e.target.value)} />
              </Field>
            )}
            {s.kind === "text" && (
              <Field label="文章" note="読み取ると、この文章がそのまま表示されます。">
                <textarea className="cm-textarea" rows={4} value={s.text} placeholder="例：受付は2階 3番窓口です" onChange={(e) => set("text")(e.target.value)} />
              </Field>
            )}
            {s.kind === "wifi" && (
              <>
                <Field label="ネットワーク名（SSID）">
                  <input className="cm-input" value={s.ssid} placeholder="例：Hinohara-Guest" onChange={(e) => set("ssid")(e.target.value)} />
                </Field>
                <Choice label="セキュリティ" value={s.security} options={[["WPA", "WPA・WPA2・WPA3"], ["WEP", "WEP"], ["nopass", "パスワードなし"]]} onChange={set("security")} />
                {s.security !== "nopass" && (
                  <Field label="パスワード" note="パスワードは保存しません。画面を閉じると消えます。">
                    <input className="cm-input" value={password} autoComplete="off" onChange={(e) => setPassword(e.target.value)} />
                  </Field>
                )}
              </>
            )}
            {s.kind === "tel" && (
              <Field label="電話番号" note="読み取ると、電話をかける画面が開きます。">
                <input className="cm-input" type="tel" inputMode="tel" value={s.tel} placeholder="例：0470-00-0000" onChange={(e) => set("tel")(e.target.value)} />
              </Field>
            )}
            <Choice label="色" value={s.color} options={[["black", "黒"], ["forest", "緑"], ["navy", "紺"]]} onChange={set("color")} />
          </div>
        </section>
      </div>
      <div className="cm-tool__preview">
        <section className="cm-card">
          <div className="cm-card__head"><h2 className="cm-card__title">できあがり</h2></div>
          <div className="cm-card__body">
            {svg ? (
              <>
                <div className="cm-qr" aria-label="できあがったQRコード" role="img" dangerouslySetInnerHTML={{ __html: svg }} />
                <p className="cm-qr__payload">{s.kind === "wifi" ? `Wi-Fi「${s.ssid}」につながります` : payload}</p>
                <div className="cm-tool__bar" style={{ justifyContent: "center" }}>
                  <SaveButtons url={made.png} name={qrFileName(s.kind, payload, "png")} label="画像で保存（PNG）" />
                  <button type="button" className="cm-btn cm-btn--sm cm-btn--ghost" onClick={saveSvg}><Icon name="download" />印刷用に保存（SVG）</button>
                </div>
                <PhotoSaveNote style={{ marginTop: 8, textAlign: "center" }} />
              </>
            ) : (
              <p className={error ? "cm-note is-error" : "cm-note"}>{error || "入力すると、ここにQRコードが表示されます。"}</p>
            )}
          </div>
        </section>
        <p className="cm-note" style={{ marginTop: 12 }}>
          チラシや掲示物に使う前に、お使いのスマートフォンのカメラで読み取れるかを確かめてください。
        </p>
      </div>
    </div></div>
  );
}
