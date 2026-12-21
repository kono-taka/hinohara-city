import { test } from "node:test";
import assert from "node:assert/strict";
import { finish, homography, mapPoint, orderCorners, outputSize, warp } from "../src/lib/scan.ts";

const near = (a, b, e = 1e-6) => Math.abs(a - b) < e;

test("四すみは左上・右上・右下・左下の順になる", () => {
  const q = orderCorners([{ x: 90, y: 95 }, { x: 10, y: 5 }, { x: 5, y: 90 }, { x: 95, y: 10 }]);
  assert.deepEqual(q.map((p) => [p.x, p.y]), [[10, 5], [95, 10], [90, 95], [5, 90]]);
});

test("射影変換は四すみを長方形の角へ写す", () => {
  const q = [{ x: 30, y: 20 }, { x: 400, y: 50 }, { x: 420, y: 300 }, { x: 10, y: 280 }];
  const H = homography(q, 200, 100);
  [[0, 0], [200, 0], [200, 100], [0, 100]].forEach(([x, y], i) => {
    const p = mapPoint(H, x, y);
    assert.ok(near(p.x, q[i].x) && near(p.y, q[i].y));
  });
});

test("A3を選ぶと縦横の比がA3になり、dpiが出る。iPhoneの上限をこえない", () => {
  const q = [{ x: 0, y: 0 }, { x: 3600, y: 0 }, { x: 3600, y: 2500 }, { x: 0, y: 2500 }];
  const o = outputSize(q, "a3");
  assert.ok(near(o.w / o.h, 420 / 297, 1e-3));
  assert.equal(o.dpi, Math.round(o.w / (420 / 25.4)));
  const big = outputSize([{ x: 0, y: 0 }, { x: 8000, y: 0 }, { x: 8000, y: 6000 }, { x: 0, y: 6000 }], "free");
  assert.ok(big.w * big.h <= 16_000_000 && big.dpi === null);
});

function photo(w, h, paint) {
  const data = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const [r, g, b] = paint(x, y);
    const o = (y * w + x) * 4;
    data[o] = r; data[o + 1] = g; data[o + 2] = b; data[o + 3] = 255;
  }
  return { data, width: w, height: h };
}

test("影を消して紙を白くし、色のついた図は残す", () => {
  // 右へいくほど暗く黄ばむ紙に、赤い四角と黒い線
  const img = photo(400, 300, (x, y) => {
    const k = 1 - 0.45 * (x / 400);
    if (x > 250 && x < 330 && y > 60 && y < 220) return [200 * k, 30 * k, 30 * k];
    if (y > 140 && y < 144 && x < 220) return [30 * k, 30 * k, 30 * k];
    return [235 * k, 220 * k, 190 * k];
  });
  const out = finish(warp(img, [{ x: 0, y: 0 }, { x: 400, y: 0 }, { x: 400, y: 300 }, { x: 0, y: 300 }], 400, 300), "clean");
  const at = (x, y) => Array.from(out.data.slice((y * 400 + x) * 4, (y * 400 + x) * 4 + 3));
  for (const x of [10, 200, 390]) assert.ok(at(x, 20).every((v) => v >= 245), `紙が白い x=${x} ${at(x, 20)}`);
  const red = at(290, 140);
  assert.ok(red[0] > 150 && red[1] < 80 && red[2] < 80, `赤が残る ${red}`);
  assert.ok(at(100, 142).every((v) => v < 60), "線は黒いまま");
});
