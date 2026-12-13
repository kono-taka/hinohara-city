import { test } from "node:test";
import assert from "node:assert/strict";
import { fitSize, outName, formatBytes, autoEdge, toKB } from "../src/lib/shashin.ts";

test("長い辺に合わせて縦横比を保つ。小さい写真は大きくしない", () => {
  assert.deepEqual(fitSize(4032, 3024, 1600), { w: 1600, h: 1200 });
  assert.deepEqual(fitSize(3024, 4032, 1600), { w: 1200, h: 1600 });
  assert.deepEqual(fitSize(800, 600, 1600), { w: 800, h: 600 });
});

test("ファイル名と大きさの表示", () => {
  assert.equal(outName("IMG_0001.HEIC", "jpeg"), "IMG_0001_小.jpg");
  assert.equal(outName("scan.png", "png"), "scan_小.png");
  assert.equal(formatBytes(1536 * 1024), "1.5MB");
  assert.equal(formatBytes(380 * 1024), "380KB");
});

test("容量の上限から大きさを決める", () => {
  assert.equal(autoEdge(100), 800);
  assert.equal(autoEdge(500), 1280);
  assert.equal(autoEdge(1024), 1600);
  assert.equal(autoEdge(5000), 3200);
  assert.equal(autoEdge(0), 0);
});

test("指定した容量をKBに直す", () => {
  assert.equal(toKB("1.5", "MB"), 1536);
  assert.equal(toKB("３００", "KB"), 300);
  assert.equal(toKB("300", "KB"), 300);
  assert.equal(toKB("", "KB"), 0);
});
