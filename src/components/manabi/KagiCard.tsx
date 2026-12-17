"use client";
/*
 * きろくの かぎの カード(絵4まい+すうじ+QR)。スクショ・写真に のこす ための 1まい。
 * QR は /manabi/kiroku#k=… を さす(読むと その 端末が つながる)。
 */
import { useEffect, useState } from "react";
import QRCode from "qrcode";
import KagiPic from "./KagiPic";
import { KAGI_E, kagiYomi, type Kagi } from "@/lib/manabi/kagi";
import { kagiUrl } from "@/lib/manabi/kiroku";

export default function KagiCard({ kagi, qr = true }: { kagi: Kagi; qr?: boolean }) {
  const [svg, setSvg] = useState("");
  useEffect(() => {
    if (!qr) return;
    let live = true;
    QRCode.toString(kagiUrl(kagi), { type: "svg", margin: 1, errorCorrectionLevel: "M", color: { dark: "#1e2246", light: "#ffffff" } }).then((s) => live && setSvg(s));
    return () => {
      live = false;
    };
  }, [kagi, qr]);
  return (
    <figure className="kg-card" aria-label={`きろくの かぎ: ${kagiYomi(kagi)}`}>
      <figcaption>きろくの かぎ</figcaption>
      <div className="kg-row">
        {kagi.e.map((i, n) => (
          <span key={n} className="kg-e">
            <KagiPic i={i} size={56} />
            <small>{KAGI_E[i].yomi}</small>
          </span>
        ))}
        {String(kagi.n).padStart(2, "0").split("").map((d, i) => (
          <span key={`n${i}`} className="kg-n" aria-hidden="true">{d}</span>
        ))}
      </div>
      {qr && svg && (
        <div className="kg-qr">
          <span dangerouslySetInnerHTML={{ __html: svg }} />
          <small>おうちの 人が ほかの タブレットや スマホで よみとるよ</small>
        </div>
      )}
      <p className="kg-site">まなびのはらっぱ</p>
    </figure>
  );
}
