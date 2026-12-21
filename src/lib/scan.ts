// 書類を撮った写真を、スキャナーで読んだように整える計算（画面に依存しない部分）
// 1) 四すみの点から、真上から見た長方形へ写しなおす（射影変換）
// 2) 紙の色を場所ごとに見積もり、割り算して影と照明のムラを消す。色は残す
//    （Bako, Darabi, Shechtman, Wang, Sunkavalli, Sen「Removing Shadows from Images of Documents」ACCV 2016 の考え方）

export type Pt = { x: number; y: number };
/** 左上・右上・右下・左下の順 */
export type Quad = [Pt, Pt, Pt, Pt];
export type Img = { data: Uint8ClampedArray; width: number; height: number };
export type Mode = "clean" | "original" | "gray";

/** 紙の大きさ（mm、縦向き） */
export const PAPERS = [
  { key: "a1", label: "A1", w: 594, h: 841 },
  { key: "a2", label: "A2", w: 420, h: 594 },
  { key: "a3", label: "A3", w: 297, h: 420 },
  { key: "a4", label: "A4", w: 210, h: 297 },
  { key: "b4", label: "B4", w: 257, h: 364 },
  { key: "b5", label: "B5", w: 182, h: 257 },
  { key: "free", label: "写したとおり", w: 0, h: 0 },
] as const;
export type PaperKey = (typeof PAPERS)[number]["key"];

/** iPhone・iPad の Safari で扱える canvas の大きさ（面積）の上限より少し小さく */
export const MAX_AREA = 16_000_000;
/** パソコンでは、一眼カメラの写真（4500万画素ほど）もそのままの細かさで扱う */
export const MAX_AREA_PC = 50_000_000;

const dist = (a: Pt, b: Pt) => Math.hypot(a.x - b.x, a.y - b.y);

/** ばらばらの4点を、左上・右上・右下・左下の順にならべる */
export function orderCorners(ps: Pt[]): Quad {
  const c = { x: ps.reduce((s, p) => s + p.x, 0) / 4, y: ps.reduce((s, p) => s + p.y, 0) / 4 };
  const byAngle = [...ps].sort((a, b) => Math.atan2(a.y - c.y, a.x - c.x) - Math.atan2(b.y - c.y, b.x - c.x));
  // 角度順（右回り）にならべたあと、x+y がいちばん小さい点を左上にする
  let k = 0;
  byAngle.forEach((p, i) => { if (p.x + p.y < byAngle[k].x + byAngle[k].y) k = i; });
  const r = [0, 1, 2, 3].map((i) => byAngle[(k + i) % 4]);
  return [r[0], r[1], r[2], r[3]];
}

/** 最初の四すみ（見つからなかったとき）: 写真の内側に少し入った長方形 */
export function defaultQuad(w: number, h: number, inset = 0.06): Quad {
  const x0 = w * inset, y0 = h * inset, x1 = w * (1 - inset), y1 = h * (1 - inset);
  return [{ x: x0, y: y0 }, { x: x1, y: y0 }, { x: x1, y: y1 }, { x: x0, y: y1 }];
}

/** 四すみを中心へ少しよせる（自動で見つけた点が紙のふちの外に出て、机の色が細く残らないように） */
export function insetQuad(q: Quad, t = 0.008): Quad {
  const c = { x: (q[0].x + q[1].x + q[2].x + q[3].x) / 4, y: (q[0].y + q[1].y + q[2].y + q[3].y) / 4 };
  return q.map((p) => ({ x: p.x + (c.x - p.x) * t * 2, y: p.y + (c.y - p.y) * t * 2 })) as Quad;
}

/**
 * 書き出す大きさ。写真で見えている辺の長さを、そのまま細かさとして使う（引きのばさない）。
 * 紙を選んだときは縦横の比をその紙にそろえ、何dpi相当かも出す。
 */
export function outputSize(q: Quad, paper: PaperKey, maxArea = MAX_AREA): { w: number; h: number; dpi: number | null } {
  const top = dist(q[0], q[1]), bottom = dist(q[3], q[2]);
  const left = dist(q[0], q[3]), right = dist(q[1], q[2]);
  let w = Math.max(top, bottom), h = Math.max(left, right);
  const p = PAPERS.find((x) => x.key === paper)!;
  if (p.w) {
    const ratio = p.h / p.w;
    if (h >= w) { h = Math.max(h, w * ratio); w = h / ratio; } else { w = Math.max(w, h * ratio); h = w / ratio; }
  }
  const k = Math.min(1, Math.sqrt(maxArea / (w * h)));
  w = Math.max(1, Math.floor(w * k)); h = Math.max(1, Math.floor(h * k));
  const dpi = p.w ? Math.round(Math.max(w, h) / (p.h / 25.4)) : null;
  return { w, h, dpi };
}

/** 8元の連立方程式（ガウスの消去法） */
function solve(a: number[][], b: number[]): number[] {
  const n = b.length;
  const m = a.map((row, i) => [...row, b[i]]);
  for (let i = 0; i < n; i++) {
    let p = i;
    for (let r = i + 1; r < n; r++) if (Math.abs(m[r][i]) > Math.abs(m[p][i])) p = r;
    [m[i], m[p]] = [m[p], m[i]];
    const d = m[i][i] || 1e-12;
    for (let r = 0; r < n; r++) {
      if (r === i) continue;
      const f = m[r][i] / d;
      for (let c = i; c <= n; c++) m[r][c] -= f * m[i][c];
    }
  }
  return m.map((row, i) => row[n] / (row[i] || 1e-12));
}

/** 出来上がりの長方形 (0,0)-(w,h) の点を、写真の上の点へ写す変換（3×3、最後の1は省略） */
export function homography(q: Quad, w: number, h: number): number[] {
  const dst: Pt[] = [{ x: 0, y: 0 }, { x: w, y: 0 }, { x: w, y: h }, { x: 0, y: h }];
  const A: number[][] = [], B: number[] = [];
  for (let i = 0; i < 4; i++) {
    const { x, y } = dst[i], { x: u, y: v } = q[i];
    A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]); B.push(u);
    A.push([0, 0, 0, x, y, 1, -v * x, -v * y]); B.push(v);
  }
  return solve(A, B);
}

export function mapPoint(H: number[], x: number, y: number): Pt {
  const d = H[6] * x + H[7] * y + 1;
  return { x: (H[0] * x + H[1] * y + H[2]) / d, y: (H[3] * x + H[4] * y + H[5]) / d };
}

/** 四すみの中を、w×h の長方形に写しなおす（なめらかに見えるよう、まわり4画素から色をまぜる） */
export function warp(src: Img, q: Quad, w: number, h: number): Img {
  const H = homography(q, w, h);
  const out = new Uint8ClampedArray(w * h * 4);
  const sw = src.width, sh = src.height, s = src.data;
  for (let y = 0; y < h; y++) {
    const yy = y + 0.5;
    for (let x = 0; x < w; x++) {
      const xx = x + 0.5;
      const d = H[6] * xx + H[7] * yy + 1;
      let u = (H[0] * xx + H[1] * yy + H[2]) / d - 0.5;
      let v = (H[3] * xx + H[4] * yy + H[5]) / d - 0.5;
      u = u < 0 ? 0 : u > sw - 1 ? sw - 1 : u;
      v = v < 0 ? 0 : v > sh - 1 ? sh - 1 : v;
      const x0 = u | 0, y0 = v | 0;
      const x1 = x0 + 1 < sw ? x0 + 1 : x0, y1 = y0 + 1 < sh ? y0 + 1 : y0;
      const fx = u - x0, fy = v - y0;
      const i00 = (y0 * sw + x0) * 4, i10 = (y0 * sw + x1) * 4, i01 = (y1 * sw + x0) * 4, i11 = (y1 * sw + x1) * 4;
      const o = (y * w + x) * 4;
      for (let c = 0; c < 3; c++) {
        const top = s[i00 + c] + (s[i10 + c] - s[i00 + c]) * fx;
        const bot = s[i01 + c] + (s[i11 + c] - s[i01 + c]) * fx;
        out[o + c] = top + (bot - top) * fy;
      }
      out[o + 3] = 255;
    }
  }
  return { data: out, width: w, height: h };
}

const lum = (r: number, g: number, b: number) => 0.299 * r + 0.587 * g + 0.114 * b;

/**
 * 紙の色の地図（ます目ごとの RGB）を作る。
 * ます目の中でいちばん明るい1割の色を、そこでの紙の色とみる。
 * 色のついた図や写真のように「紙らしくない」ます目は、まわりの紙の色でうめる（図の色を消さないため）。
 */
export function paperMap(img: Img, cells = 40): { gw: number; gh: number; map: Float32Array; paper: [number, number, number] } {
  const { width: W, height: H, data } = img;
  const cell = Math.max(W, H) / cells;
  const gw = Math.max(1, Math.round(W / cell)), gh = Math.max(1, Math.round(H / cell));
  const map = new Float32Array(gw * gh * 3);
  const ok = new Uint8Array(gw * gh);
  const step = Math.max(1, Math.floor(cell / 12)); // ます目の中は間引いて見る
  const all: number[] = [];
  const pick = (x0: number, y0: number, x1: number, y1: number) => {
    const px: number[] = [];
    for (let y = y0; y < y1; y += step) for (let x = x0; x < x1; x += step) px.push((y * W + x) * 4);
    px.sort((a, b) => lum(data[b], data[b + 1], data[b + 2]) - lum(data[a], data[a + 1], data[a + 2]));
    const n = Math.max(1, Math.round(px.length * 0.1));
    let r = 0, g = 0, b = 0;
    for (let i = 0; i < n; i++) { r += data[px[i]]; g += data[px[i] + 1]; b += data[px[i] + 2]; }
    return [r / n, g / n, b / n] as [number, number, number];
  };
  for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) {
    const c = pick(Math.floor((i * W) / gw), Math.floor((j * H) / gh), Math.floor(((i + 1) * W) / gw), Math.floor(((j + 1) * H) / gh));
    map.set(c, (j * gw + i) * 3);
    all.push(lum(c[0], c[1], c[2]));
  }
  // 全体の紙の色: ます目の明るさの上位から
  const order = all.map((l, i) => [l, i]).sort((a, b) => b[0] - a[0]);
  const top = order.slice(0, Math.max(1, Math.round(order.length * 0.25)));
  const paper: [number, number, number] = [0, 0, 0];
  for (const [, i] of top) for (let c = 0; c < 3; c++) paper[c] += map[i * 3 + c] / top.length;
  const pl = lum(...paper), pc = Math.max(...paper) - Math.min(...paper);
  for (let i = 0; i < gw * gh; i++) {
    const r = map[i * 3], g = map[i * 3 + 1], b = map[i * 3 + 2];
    const l = lum(r, g, b), chroma = Math.max(r, g, b) - Math.min(r, g, b);
    // 影の中の紙は暗くても色味は少ない。色の濃い所や、暗すぎる所は紙ではないとみる
    ok[i] = l >= pl * 0.35 && chroma <= pc + Math.max(24, l * 0.12) ? 1 : 0;
  }
  // 紙でないます目を、まわりの紙のます目の色でうめる
  if (!ok.some((v) => v)) { for (let i = 0; i < gw * gh; i++) map.set(paper, i * 3); }
  else {
    let left = ok.reduce((s, v) => s + (v ? 0 : 1), 0);
    while (left > 0) {
      const next = ok.slice();
      for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) {
        const k = j * gw + i;
        if (ok[k]) continue;
        let n = 0; const sum = [0, 0, 0];
        for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
          const ii = i + di, jj = j + dj;
          if (ii < 0 || jj < 0 || ii >= gw || jj >= gh || !ok[jj * gw + ii]) continue;
          n++; for (let c = 0; c < 3; c++) sum[c] += map[(jj * gw + ii) * 3 + c];
        }
        if (n) { for (let c = 0; c < 3; c++) map[k * 3 + c] = sum[c] / n; next[k] = 1; left--; }
      }
      ok.set(next);
    }
  }
  // ます目どうしの境目が出ないよう、2回ならす
  for (let t = 0; t < 2; t++) {
    const src = map.slice();
    for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) for (let c = 0; c < 3; c++) {
      let s = 0, n = 0;
      for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
        const ii = i + di, jj = j + dj;
        if (ii < 0 || jj < 0 || ii >= gw || jj >= gh) continue;
        s += src[(jj * gw + ii) * 3 + c]; n++;
      }
      map[(j * gw + i) * 3 + c] = s / n;
    }
  }
  return { gw, gh, map, paper };
}

/**
 * 仕上げ。clean: 影を消して紙を白く、色は残す。gray: 同じ処理のあと白黒（灰色の濃淡）に。original: そのまま。
 * img の中身を書きかえる。
 */
export function finish(img: Img, mode: Mode): Img {
  if (mode === "original") return img;
  const { width: W, height: H, data } = img;
  const { gw, gh, map } = paperMap(img);
  const BLACK = 0.1; // 文字を少し濃く: 明るさの下1割を黒によせる
  const row = new Float32Array(W * 3);
  for (let y = 0; y < H; y++) {
    // この行で使う紙の色（ます目の中心どうしを直線でつなぐ）
    const gy = Math.min(gh - 1, Math.max(0, ((y + 0.5) * gh) / H - 0.5));
    const j0 = Math.floor(gy), j1 = Math.min(gh - 1, j0 + 1), fy = gy - j0;
    for (let x = 0; x < W; x++) {
      const gx = Math.min(gw - 1, Math.max(0, ((x + 0.5) * gw) / W - 0.5));
      const i0 = Math.floor(gx), i1 = Math.min(gw - 1, i0 + 1), fx = gx - i0;
      for (let c = 0; c < 3; c++) {
        const a = map[(j0 * gw + i0) * 3 + c], b = map[(j0 * gw + i1) * 3 + c];
        const d = map[(j1 * gw + i0) * 3 + c], e = map[(j1 * gw + i1) * 3 + c];
        const t = a + (b - a) * fx, u = d + (e - d) * fx;
        row[x * 3 + c] = Math.max(16, t + (u - t) * fy);
      }
    }
    for (let x = 0; x < W; x++) {
      const o = (y * W + x) * 4;
      let r = data[o] / row[x * 3], g = data[o + 1] / row[x * 3 + 1], b = data[o + 2] / row[x * 3 + 2];
      if (mode === "gray") { r = g = b = lum(r, g, b); }
      r = (r - BLACK) / (1 - BLACK); g = (g - BLACK) / (1 - BLACK); b = (b - BLACK) / (1 - BLACK);
      data[o] = r * 255; data[o + 1] = g * 255; data[o + 2] = b * 255; // Uint8ClampedArray が 0〜255 におさめる
    }
  }
  return img;
}
