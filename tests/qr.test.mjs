import { test } from "node:test";
import assert from "node:assert/strict";
import { normalizeUrl, wifiPayload, telPayload, qrFileName, qrPayload } from "../src/lib/qr.ts";

test("アドレスに https:// を補う", () => {
  assert.equal(normalizeUrl(" hinohara.city/commons "), "https://hinohara.city/commons");
  assert.equal(normalizeUrl("http://example.jp"), "http://example.jp");
  assert.equal(normalizeUrl("mailto:a@example.jp"), "mailto:a@example.jp");
  assert.equal(normalizeUrl("  "), "");
});

test("Wi-Fi の形式と、区切り文字のエスケープ", () => {
  assert.equal(wifiPayload("Hinohara-Free", "pass;word", "WPA"), "WIFI:T:WPA;S:Hinohara-Free;P:pass\\;word;;");
  assert.equal(wifiPayload("cafe", "", "nopass"), "WIFI:T:nopass;S:cafe;;");
  assert.equal(wifiPayload("x", "y", "WPA", true), "WIFI:T:WPA;S:x;P:y;H:true;;");
  assert.equal(wifiPayload("", "y", "WPA"), "");
});

test("電話番号", () => {
  assert.equal(telPayload("０４７０-１２-３４５６"), "tel:0470123456");
  assert.equal(telPayload(""), "");
});

test("ファイル名", () => {
  assert.equal(qrFileName("url", "https://hinohara.city/commons", "png"), "qr_hinohara.city_commons.png");
  assert.equal(qrFileName("wifi", "WIFI:...", "svg"), "qr_wifi.svg");
  const v = { url: "", text: "  こんにちは ", ssid: "", password: "", security: "WPA", hidden: false, tel: "" };
  assert.equal(qrPayload("text", v), "こんにちは");
});
