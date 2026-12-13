// QRコードをつくるツールの、中身（読み取ったときに出る文字）の組み立て。画面から切り離してテストする

export type QrKind = "url" | "text" | "wifi" | "tel";
export type WifiSecurity = "WPA" | "WEP" | "nopass";

/** アドレスの前後の空白を取り、「https://」がなければ付ける */
export function normalizeUrl(input: string): string {
  const s = input.trim();
  if (!s) return "";
  if (/^[a-z][a-z0-9+.-]*:/i.test(s)) return s;
  return `https://${s}`;
}

/** Wi-Fi のQRコードで、区切りに使う文字（\ ; , : "）の前に \ を付ける */
export function escapeWifi(s: string): string {
  return s.replace(/([\;,:"])/g, "\\$1");
}

/** スマートフォンのカメラで読み取ると、そのまま Wi-Fi につながる形式 */
export function wifiPayload(ssid: string, password: string, security: WifiSecurity, hidden = false): string {
  if (!ssid) return "";
  const parts = [`T:${security}`, `S:${escapeWifi(ssid)}`];
  if (security !== "nopass") parts.push(`P:${escapeWifi(password)}`);
  if (hidden) parts.push("H:true");
  return `WIFI:${parts.join(";")};;`;
}

/** 電話番号（ハイフンや空白は取る。全角の数字も読む） */
export function telPayload(input: string): string {
  const n = input.normalize("NFKC").replace(/[^\d+]/g, "");
  return n ? `tel:${n}` : "";
}

/** 画面の入力から、QRコードに入れる文字を決める */
export function qrPayload(kind: QrKind, v: { url: string; text: string; ssid: string; password: string; security: WifiSecurity; hidden: boolean; tel: string }): string {
  switch (kind) {
    case "url": return normalizeUrl(v.url);
    case "text": return v.text.trim();
    case "wifi": return wifiPayload(v.ssid, v.password, v.security, v.hidden);
    case "tel": return telPayload(v.tel);
  }
}

/** 保存するときのファイル名（中身から、ファイル名に使えない文字を除いて短く） */
export function qrFileName(kind: QrKind, payload: string, ext: "png" | "svg"): string {
  let head = kind === "wifi" ? "wifi" : kind === "tel" ? "tel" : payload.replace(/^https?:\/\//, "").replace(/[\\/:*?"<>|\s]+/g, "_");
  head = head.slice(0, 32).replace(/_+$/, "") || "qr";
  return `qr_${head}.${ext}`;
}
