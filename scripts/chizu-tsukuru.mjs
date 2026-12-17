#!/usr/bin/env node
/*
 * まなびの地図(日本・千葉県・世界)の形を、Natural Earth(パブリックドメイン)から SVG の path にして
 * src/lib/manabi/chizu-data.ts に書き出す。地図はAIの絵だと形・地名がくずれるので、本物の形から描く。
 *   node scripts/chizu-tsukuru.mjs
 * もと: github.com/nvkelso/natural-earth-vector の geojson(10m 都道府県 / 110m 国)
 */
import fs from "node:fs";

const SRC = "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/";
async function get(name) {
  const p = `/tmp/geo/${name}`;
  if (!fs.existsSync(p)) {
    fs.mkdirSync("/tmp/geo", { recursive: true });
    const r = await fetch(SRC + name);
    fs.writeFileSync(p, Buffer.from(await r.arrayBuffer()));
  }
  return JSON.parse(fs.readFileSync(p, "utf8"));
}

// 線を まびく(Douglas-Peucker)
function dp(pts, eps) {
  if (pts.length < 3) return pts;
  let max = 0, k = 0;
  const [a, b] = [pts[0], pts[pts.length - 1]];
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
  for (let i = 1; i < pts.length - 1; i++) {
    const d = Math.abs(dy * pts[i][0] - dx * pts[i][1] + b[0] * a[1] - b[1] * a[0]) / L;
    if (d > max) { max = d; k = i; }
  }
  if (max <= eps) return [a, b];
  return [...dp(pts.slice(0, k + 1), eps).slice(0, -1), ...dp(pts.slice(k), eps)];
}
const rings = (g) => (g.type === "Polygon" ? g.coordinates : g.type === "MultiPolygon" ? g.coordinates.flat() : []);

/** box: [経度の西, 東, 緯度の南, 北] を 幅 W の絵に。minArea より小さい島は消す */
function toPath(geom, box, W, eps, minArea, lonShift = 0, ys = 1) {
  const [w, e, s, n] = box;
  const k = Math.cos(((s + n) / 2) * Math.PI / 180);
  const sx = W / ((e - w) * k);
  const P = ([lon, lat]) => {
    let L = lon;
    if (lonShift && L < lonShift - 180) L += 360;
    return [(L - w) * k * sx, (n - lat) * sx * ys];
  };
  let d = "";
  for (const r of rings(geom)) {
    const raw = r.map(P);
    if (raw.length > 1 && raw[0][0] === raw[raw.length - 1][0] && raw[0][1] === raw[raw.length - 1][1]) raw.pop();
    const h = Math.floor(raw.length / 2);
    const pts = raw.length < 4 ? raw : [...dp(raw.slice(0, h + 1), eps).slice(0, -1), ...dp([...raw.slice(h), raw[0]], eps).slice(0, -1)];
    if (pts.length < 3) continue;
    let area = 0;
    for (let i = 0; i < pts.length; i++) { const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % pts.length]; area += x1 * y2 - x2 * y1; }
    if (Math.abs(area / 2) < minArea) continue;
    d += "M" + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L") + "Z";
  }
  return { d, H: Math.round((n - s) * sx * ys), proj: P };
}

const adm1 = await get("ne_10m_admin_1_states_provinces.geojson");
const adm0 = await get("ne_110m_admin_0_countries.geojson");
const jp = adm1.features.filter((f) => f.properties.adm0_a3 === "JPN");

// 地方(小学校の8地方)
const CHIHOU = { hokkaido: [1], tohoku: [2, 3, 4, 5, 6, 7], kanto: [8, 9, 10, 11, 12, 13, 14], chubu: [15, 16, 17, 18, 19, 20, 21, 22, 23], kinki: [24, 25, 26, 27, 28, 29, 30], chugoku: [31, 32, 33, 34, 35], shikoku: [36, 37, 38, 39], kyushu: [40, 41, 42, 43, 44, 45, 46, 47] };
const code = (f) => Number(f.properties.iso_3166_2.slice(3));

const out = [];
out.push("/* scripts/chizu-tsukuru.mjs が作る。手で書きかえない。もと: Natural Earth(パブリックドメイン) */");

// 日本(本土。沖縄は左上の わくに)
const JBOX = [128.6, 146.0, 30.6, 45.6];
const JW = 340;
const pref = {};
let JH = 0;
for (const f of jp) {
  const c = code(f);
  if (c === 47) continue;
  const r = toPath(f.geometry, JBOX, JW, 0.6, 0.8);
  pref[c] = r.d;
  JH = r.H;
}
const jproj = toPath(jp[0].geometry, JBOX, JW, 1, 1).proj;
const oki = jp.find((f) => code(f) === 47);
const OBOX = [127.5, 128.5, 26.0, 27.0];
const okiR = toPath(oki.geometry, OBOX, 50, 0.4, 0.5);
const cen = {};
for (const [k, cs] of Object.entries(CHIHOU)) {
  let sx = 0, sy = 0, n = 0;
  for (const f of jp) if (cs.includes(code(f)) && code(f) !== 47) for (const r of rings(f.geometry)) for (const p of r) { const q = jproj(p); sx += q[0]; sy += q[1]; n++; }
  cen[k] = [Math.round(sx / n), Math.round(sy / n)];
}
// 関東は 東京湾・房総の 海岸線の 点が 多く、平均が 海の 上に 出る(12/17 たか「ずれてる かんとう」)→ 内陸(埼玉の あたり)に 置く
cen.kanto = [214, 232];
out.push(`/** 地方の まん中あたり */\nexport const CHIHOU_PT: Record<string, number[]> = ${JSON.stringify(cen)};`);
out.push(`export const NIHON = { w: ${JW}, h: ${JH}, pref: ${JSON.stringify(pref)} as Record<number, string>, okinawa: ${JSON.stringify(okiR.d)} };`);
out.push(`export const CHIHOU: Record<string, number[]> = ${JSON.stringify(CHIHOU)};`);
{
  const k = Math.cos(((JBOX[2] + JBOX[3]) / 2) * Math.PI / 180);
  out.push(`/** 日本地図に 経度・緯度を おく(本土の わく。沖縄は ちがう わく) */\nexport const nihonXY = (lon: number, lat: number): [number, number] => [(lon - ${JBOX[0]}) * ${k.toFixed(6)} * ${(JW / ((JBOX[1] - JBOX[0]) * k)).toFixed(6)}, (${JBOX[3]} - lat) * ${(JW / ((JBOX[1] - JBOX[0]) * k)).toFixed(6)}];`);
}
const jpt = (lon, lat) => jproj([lon, lat]).map((v) => Math.round(v));
const JPTS = { chiba: jpt(140.12, 35.6), hinohara: jpt(140.12, 35.22), tokyo: jpt(139.69, 35.69), nagasaki: jpt(129.87, 32.75), hiroshima: jpt(132.46, 34.39), osaka: jpt(135.5, 34.69), nagoya: jpt(136.9, 35.18), fukuoka: jpt(130.4, 33.59), sapporo: jpt(141.35, 43.06), nara: jpt(135.8, 34.68), kyoto: jpt(135.77, 35.01), sendai: jpt(140.87, 38.27), kitakyushu: jpt(130.88, 33.88) };
out.push(`/** 日本地図の上の 場所(x, y) */\nexport const NIHON_PT = ${JSON.stringify(JPTS)};`);

// 千葉県と まわり
const CBOX = [139.55, 141.0, 34.85, 36.15];
const CW = 330;
const near = { 12: "chiba", 13: "tokyo", 11: "saitama", 8: "ibaraki", 14: "kanagawa" };
const ck = {};
let CH = 0;
let cproj;
for (const f of jp) {
  const c = code(f);
  if (!near[c]) continue;
  const r = toPath(f.geometry, CBOX, CW, 0.5, 2);
  ck[near[c]] = r.d;
  CH = r.H;
  cproj = r.proj;
}
const cpt = (lon, lat) => cproj([lon, lat]).map((v) => Math.round(v));
const CPTS = { chibashi: cpt(140.12, 35.61), narita: cpt(140.32, 35.78), choshi: cpt(140.83, 35.73), hinohara: cpt(140.12, 35.22), kisarazu: cpt(139.92, 35.38), tateyama: cpt(139.87, 34.99), funabashi: cpt(139.98, 35.69), kamogawa: cpt(140.1, 35.11), tokyowan: cpt(139.85, 35.45), taiheiyou: cpt(140.65, 35.15), tonegawa: cpt(140.35, 35.92) };
out.push(`export const CHIBA = { w: ${CW}, h: ${CH}, ken: ${JSON.stringify(ck)} as Record<string, string> };`);
out.push(`export const CHIBA_PT = ${JSON.stringify(CPTS)};`);

// 世界(日本が まん中。経度 -30〜330)
const WBOX = [-25, 325, -50, 75];
const WW = 360;
const cont = {};
let WH = 0;
let wproj;
for (const f of adm0.features) {
  const ct = f.properties.CONTINENT;
  if (ct === "Antarctica" || ct === "Seven seas (open ocean)") continue;
  // 経度を 日本 まん中に ずらす
  const g = JSON.parse(JSON.stringify(f.geometry));
  for (const r of rings(g)) for (const p of r) if (p[0] < -25) p[0] += 360;
  // 日付変更線を またぐ 輪(ロシア・フィジー)は 点を ならべ直さない ため、ずらした あとで 幅が 大きい 輪は とばす
  const fixed = { type: "MultiPolygon", coordinates: rings(g).filter((r) => { const xs = r.map((p) => p[0]); return Math.max(...xs) - Math.min(...xs) < 200; }).map((r) => [r]) };
  const r = toPath(fixed, WBOX, WW, 0.4, 0.6, 0, 1.45);
  const key = { Asia: "asia", Europe: "europe", Africa: "africa", "North America": "nAmerica", "South America": "sAmerica", Oceania: "oceania" }[ct];
  if (!key) continue;
  if (f.properties.ADM0_A3 === "JPN") cont.japan = r.d;
  cont[key] = (cont[key] ?? "") + r.d;
  WH = r.H;
  wproj = r.proj;
}
const wpt = (lon, lat) => wproj([lon < -25 ? lon + 360 : lon, lat]).map((v) => Math.round(v));
const WPTS = { japan: wpt(138, 36), asia: wpt(95, 48), europe: wpt(20, 52), africa: wpt(20, 5), nAmerica: wpt(-100, 45), sAmerica: wpt(-60, -15), oceania: wpt(134, -25), taiheiyou: wpt(-170, 15), taiseiyou: wpt(-35, 25), indoyou: wpt(78, -20), usa: wpt(-98, 39), china: wpt(104, 35), korea: wpt(127.8, 36.4), russia: wpt(100, 62), australia: wpt(134, -25), brazil: wpt(-52, -10), saudi: wpt(45, 24) };
out.push(`export const SEKAI = { w: ${WW}, h: ${WH}, land: ${JSON.stringify(cont)} as Record<string, string> };`);
out.push(`export const SEKAI_PT = ${JSON.stringify(WPTS)};`);

fs.writeFileSync(new URL("../src/lib/manabi/chizu-data.ts", import.meta.url), out.join("\n") + "\n");
console.log("書いた: src/lib/manabi/chizu-data.ts", fs.statSync(new URL("../src/lib/manabi/chizu-data.ts", import.meta.url)).size, "バイト");
