#!/usr/bin/env node
/*
 * まなびの「地図帳」(/manabi/chizucho)の形を、Natural Earth(パブリックドメイン)から作る。
 *   node scripts/chizucho-tsukuru.mjs
 * 書き出すもの:
 *   public/manabi/chizucho/nihon.json  … 47都道府県の形(GeoJSON。地図の上で ぬる・タッチする)
 *   public/manabi/chizucho/mawari.json … まわりの国の陸地と、琵琶湖(地図の 下じき)
 *   src/lib/manabi/chizucho-geo.ts      … 県ごとの まん中・はんい・となりの県(手で書きかえない)
 * もと: github.com/nvkelso/natural-earth-vector の geojson(10m 都道府県・湖 / 50m 国)
 * 地図は AI の絵だと形が くずれるので、本物の形から 描く(scripts/chizu-tsukuru.mjs と同じ考え)。
 */
import fs from "node:fs";

const SRC = "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/";
async function get(name) {
  const p = `/tmp/geo/${name}`;
  if (!fs.existsSync(p)) {
    fs.mkdirSync("/tmp/geo", { recursive: true });
    const r = await fetch(SRC + name);
    if (!r.ok) throw new Error(`${name}: ${r.status}`);
    fs.writeFileSync(p, Buffer.from(await r.arrayBuffer()));
  }
  return JSON.parse(fs.readFileSync(p, "utf8"));
}

// 線を まびく(Douglas-Peucker)。eps は 度
function dp(pts, eps) {
  if (pts.length < 3) return pts;
  let max = 0, k = 0;
  const [a, b] = [pts[0], pts[pts.length - 1]];
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1e-9;
  for (let i = 1; i < pts.length - 1; i++) {
    const d = Math.abs(dy * pts[i][0] - dx * pts[i][1] + b[0] * a[1] - b[1] * a[0]) / L;
    if (d > max) { max = d; k = i; }
  }
  if (max <= eps) return [a, b];
  return [...dp(pts.slice(0, k + 1), eps).slice(0, -1), ...dp(pts.slice(k), eps)];
}
const polys = (g) => (g.type === "Polygon" ? [g.coordinates] : g.type === "MultiPolygon" ? g.coordinates : []);
const r3 = (v) => Math.round(v * 1000) / 1000;
const ringArea = (r) => {
  let a = 0;
  for (let i = 0; i < r.length; i++) { const [x1, y1] = r[i], [x2, y2] = r[(i + 1) % r.length]; a += x1 * y2 - x2 * y1; }
  return a / 2;
};
/** 輪を まびく(はじめと おわりが 同じ 点)。小さすぎる 輪は null */
function simpRing(r, eps, minArea) {
  const raw = r.slice(0, -1);
  if (raw.length < 4) return null;
  const h = Math.floor(raw.length / 2);
  const pts = [...dp(raw.slice(0, h + 1), eps).slice(0, -1), ...dp([...raw.slice(h), raw[0]], eps).slice(0, -1)].map(([x, y]) => [r3(x), r3(y)]);
  if (pts.length < 3 || Math.abs(ringArea(pts)) < minArea) return null;
  return [...pts, pts[0]];
}
function simpGeom(g, eps, minArea) {
  const out = [];
  for (const p of polys(g)) {
    const outer = simpRing(p[0], eps, minArea);
    if (!outer) continue;
    out.push([outer, ...p.slice(1).map((h) => simpRing(h, eps, minArea)).filter(Boolean)]);
  }
  return out.length === 1 ? { type: "Polygon", coordinates: out[0] } : { type: "MultiPolygon", coordinates: out };
}

const adm1 = await get("ne_10m_admin_1_states_provinces.geojson");
const lakes = await get("ne_10m_lakes.geojson");
const adm0 = await get("ne_50m_admin_0_countries.geojson");
const jp = adm1.features.filter((f) => f.properties.adm0_a3 === "JPN");
const code = (f) => Number(f.properties.iso_3166_2.slice(3));

// となりの県: まびく 前の 点が 同じなら となり(Natural Earth は 県ざかいの 点を 共有している)
const owner = new Map();
const nb = {};
for (const f of jp) {
  const c = code(f);
  nb[c] = new Set();
  for (const p of polys(f.geometry)) for (const r of p) for (const [x, y] of r) {
    const k = `${x.toFixed(4)},${y.toFixed(4)}`;
    const o = owner.get(k);
    if (o === undefined) owner.set(k, c);
    else if (o !== c) { nb[c].add(o); nb[o]?.add(c); }
  }
}

// 県の形・まん中(いちばん 大きい 島の 重心)・はんい
const feats = [];
const info = {};
for (const f of jp.sort((a, b) => code(a) - code(b))) {
  const c = code(f);
  const g = simpGeom(f.geometry, 0.003, 0.00002);
  feats.push({ type: "Feature", id: c, properties: { c }, geometry: g });
  let best = null, bestA = 0, w = 180, e = -180, s = 90, n = -90;
  for (const p of polys(g)) {
    const a = Math.abs(ringArea(p[0]));
    if (a > bestA) { bestA = a; best = p[0]; }
  }
  // はんいは 大きい 島だけで 見る(遠くの 小さな 島で 地図が 引きのばされないように)
  for (const p of polys(g)) {
    if (Math.abs(ringArea(p[0])) < bestA * 0.1) continue;
    for (const [x, y] of p[0]) { w = Math.min(w, x); e = Math.max(e, x); s = Math.min(s, y); n = Math.max(n, y); }
  }
  let cx = 0, cy = 0, A = 0;
  for (let i = 0; i < best.length - 1; i++) {
    const [x1, y1] = best[i], [x2, y2] = best[i + 1];
    const k = x1 * y2 - x2 * y1;
    A += k; cx += (x1 + x2) * k; cy += (y1 + y2) * k;
  }
  info[c] = { at: [r3(cx / (3 * A)), r3(cy / (3 * A))], box: [r3(w), r3(s), r3(e), r3(n)], nb: [...nb[c]].sort((a, b) => a - b) };
}

// まわり: 日本の まわりの 国(陸地だけ。名前は 出さない)と 琵琶湖
const BOX = [118, 20, 152, 50];
const inBox = (g) => polys(g).some((p) => p[0].some(([x, y]) => x > BOX[0] && x < BOX[2] && y > BOX[1] && y < BOX[3]));
const mawari = adm0.features
  .filter((f) => f.properties.ADM0_A3 !== "JPN" && inBox(f.geometry))
  .map((f) => ({ type: "Feature", properties: { k: "riku" }, geometry: simpGeom(f.geometry, 0.02, 0.002) }));
for (const f of lakes.features) {
  if (f.properties.name !== "Biwa-ko" && !/琵琶/.test(f.properties.name_ja ?? "")) continue;
  mawari.push({ type: "Feature", properties: { k: "mizu" }, geometry: simpGeom(f.geometry, 0.002, 0.00001) });
}

const dir = new URL("../public/manabi/chizucho/", import.meta.url);
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(new URL("nihon.json", dir), JSON.stringify({ type: "FeatureCollection", features: feats }));
fs.writeFileSync(new URL("mawari.json", dir), JSON.stringify({ type: "FeatureCollection", features: mawari }));

const ts = [
  "/* scripts/chizucho-tsukuru.mjs が作る。手で書きかえない。もと: Natural Earth(パブリックドメイン) */",
  "/** 県ごとの まん中[経度, 緯度]・はんい[西, 南, 東, 北]・となりの県(陸で さかいを 接する) */",
  `export const KEN_GEO: Record<number, { at: [number, number]; box: [number, number, number, number]; nb: number[] }> = ${JSON.stringify(info)};`,
];
fs.writeFileSync(new URL("../src/lib/manabi/chizucho-geo.ts", import.meta.url), ts.join("\n") + "\n");
for (const f of ["nihon.json", "mawari.json"]) console.log(f, fs.statSync(new URL(f, dir)).size, "バイト");
