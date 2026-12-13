import { test } from "node:test";
import assert from "node:assert/strict";
import { initialBox, moveBox, resizeBox, rotatedSize, toPixels } from "../src/lib/kirinuki.ts";

const near = (a, b) => Math.abs(a - b) < 1e-9;

test("縦横比を保った最初の枠", () => {
  const b = initialBox(4000, 3000, 3 / 4); // 横長の写真に証明写真の枠
  assert.ok(near((b.w * 4000) / (b.h * 3000), 3 / 4));
  assert.ok(near(b.h, 0.9) && near(b.x, (1 - b.w) / 2));
  const s = initialBox(3000, 4000, 1);
  assert.ok(near(b.y + b.h / 2, 0.5) && near(s.w * 3000, s.h * 4000));
});

test("枠は写真の外に出ない", () => {
  assert.deepEqual(moveBox({ x: 0.5, y: 0.5, w: 0.4, h: 0.4 }, 0.5, -1), { x: 0.6, y: 0, w: 0.4, h: 0.4 });
  const r = resizeBox({ x: 0.1, y: 0.5, w: 0.3, h: 0.3 }, 0.5, 0, 1, 1000, 1000);
  assert.ok(r.y + r.h <= 1 + 1e-9 && near(r.w, r.h));
});

test("回転と切り抜き範囲", () => {
  assert.deepEqual(rotatedSize(4000, 3000, 90), { w: 3000, h: 4000 });
  assert.deepEqual(rotatedSize(4000, 3000, 180), { w: 4000, h: 3000 });
  assert.deepEqual(toPixels({ x: 0.25, y: 0.25, w: 0.5, h: 0.5 }, 1000, 800), { x: 250, y: 200, w: 500, h: 400 });
});
