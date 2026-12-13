// 背景を消すツールで使う ONNX Runtime（ブラウザ版）の実行ファイルを public/ort にコピーする。
// node_modules から取り出すだけなので、リポジトリには入れない（.gitignore）
import { copyFileSync, mkdirSync } from "node:fs";
const from = "node_modules/onnxruntime-web/dist/";
mkdirSync("public/ort", { recursive: true });
for (const f of ["ort-wasm-simd-threaded.wasm", "ort-wasm-simd-threaded.mjs"]) copyFileSync(from + f, "public/ort/" + f);
