import { test } from "node:test";
import assert from "node:assert/strict";
import { normalizeMask, toInput, whiteAlpha } from "../src/lib/haikei.ts";

test("AIの出力を0〜255にそろえる", () => {
  assert.deepEqual([...normalizeMask(new Float32Array([0.2, 0.6, 1.0]))], [0, 128, 255]);
  assert.deepEqual([...normalizeMask(new Float32Array([0.5, 0.5]))], [0, 0]);
});

test("AIに渡す形", () => {
  const px = new Uint8ClampedArray([200, 100, 0, 255]); // 1×1
  const x = toInput(px, 1);
  assert.deepEqual([...x], [0.5, 0, -0.5]);
});

test("白い背景を消す", () => {
  assert.equal(whiteAlpha(250, 252, 255, "normal"), 0); // 紙の白
  assert.equal(whiteAlpha(200, 30, 30, "normal"), 255); // 朱肉の赤
  const mid = whiteAlpha(210, 210, 210, "normal");
  assert.ok(mid > 0 && mid < 255);
  assert.ok(whiteAlpha(230, 230, 230, "strong") < whiteAlpha(230, 230, 230, "weak"));
});
