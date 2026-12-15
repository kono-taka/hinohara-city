#!/usr/bin/env node
/*
 * 名前を指した絵(src/components/manabi/e/)を、ビルドせずに 390px で撮って見る。
 *   node scripts/e-mitoru.mjs [id ...] --out /tmp/e
 * id を書かなければ全部。絵の字のかさなり・はみ出しは、ここで見てから単元に入れる。
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import ts from "typescript";

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const args = process.argv.slice(2);
const oi = args.indexOf("--out");
const out = oi >= 0 ? args[oi + 1] : "/tmp/e-mitoru";
const ids = args.filter((a, i) => !a.startsWith("--") && i !== oi + 1);
fs.mkdirSync(out, { recursive: true });

const tmp = fs.mkdtempSync("/tmp/e-src-");
const src = path.join(root, "src/components/manabi/e");
for (const f of fs.readdirSync(src)) {
  if (!/\.tsx?$/.test(f)) continue;
  const code = fs.readFileSync(path.join(src, f), "utf8").replace(/from "\.\.\/bun"/g, 'from "./bun"').replace(/from "@\/lib\/manabi\/chizu-data"/g, 'from "./chizu-data"').replace(/from "\.\.\/Illust"/g, 'from "./illust-stub"');
  const js = ts.transpileModule(code, { compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true } }).outputText;
  fs.writeFileSync(path.join(tmp, f.replace(/\.tsx?$/, ".js")), js);
}
{ const c = fs.readFileSync(path.join(root, "src/lib/manabi/chizu-data.ts"), "utf8"); fs.writeFileSync(path.join(tmp, "chizu-data.js"), ts.transpileModule(c, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText); }
// 絵(Illust)は ここでは 灰色の まるで 代わりに 出す(字の かさなりを 見るため)
fs.writeFileSync(path.join(tmp, "illust-stub.js"), 'const R = require("react"); exports.IllustAt = (p) => R.createElement("circle", { cx: (p.x ?? 0) + (p.size ?? 40) / 2, cy: (p.y ?? 0) + (p.size ?? 40) / 2, r: (p.size ?? 40) / 2, fill: "#ddd" });');
fs.writeFileSync(path.join(tmp, "bun.js"), "exports.bun = (s) => s;");
fs.symlinkSync(path.join(root, "node_modules"), path.join(tmp, "node_modules"));
const req = createRequire(path.join(tmp, "x.js"));
const { renderToStaticMarkup } = req("react-dom/server");
const React = req("react");
const mod = req(path.join(tmp, "index.js"));
const E = mod.default;
const all = Object.keys({ ...req(path.join(tmp, "e3.js")).E3, ...req(path.join(tmp, "e4.js")).E4, ...req(path.join(tmp, "e5.js")).E5, ...req(path.join(tmp, "e6.js")).E6, ...req(path.join(tmp, "chizu.js")).CHIZU, ...[1, 2, 3, 4, 5, 6].reduce((o, g) => ({ ...o, ...req(path.join(tmp, `e-sansu${g}.js`))[`S${g}`] }), {}) });
const list = ids.length ? ids : all;
const bad = list.filter((id) => !all.includes(id));
if (bad.length) console.error("ない id:", bad.join(", "));

const { chromium } = require("playwright");
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 800 } });
for (const id of list.filter((x) => all.includes(x))) {
  const html = renderToStaticMarkup(React.createElement(E, { id, caption: "(絵の下の説明)" }));
  await page.setContent(`<html><body style="margin:0;padding:16px;font-family:sans-serif;background:#f6f4ee"><div style="background:#fff;border-radius:12px;padding:16px">${html}</div></body></html>`);
  // 字の かさなりを しらべる
  const over = await page.evaluate(() => {
    const t = [...document.querySelectorAll("svg text")].map((e) => ({ s: e.textContent, r: e.getBoundingClientRect() }));
    const svg = document.querySelector("svg").getBoundingClientRect();
    const res = [];
    for (let i = 0; i < t.length; i++) {
      const a = t[i].r;
      if (a.left < svg.left - 1 || a.right > svg.right + 1 || a.top < svg.top - 1 || a.bottom > svg.bottom + 1) res.push(`はみ出し: ${t[i].s}`);
      if (a.height < 12) res.push(`小さい字(${a.height.toFixed(0)}px): ${t[i].s}`);
      for (let j = i + 1; j < t.length; j++) {
        const b = t[j].r;
        const w = Math.min(a.right, b.right) - Math.max(a.left, b.left);
        const h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
        if (w > 2 && h > 2) res.push(`かさなり: ${t[i].s} / ${t[j].s}`);
      }
    }
    return res;
  });
  await page.screenshot({ path: path.join(out, `${id}.png`), fullPage: true });
  console.log(`${over.length ? "✗" : "✓"} ${id}${over.length ? "  " + over.join(" | ") : ""}`);
}
await browser.close();
fs.rmSync(tmp, { recursive: true, force: true });
