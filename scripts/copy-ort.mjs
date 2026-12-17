// 背景を消すツールで使う ONNX Runtime（ブラウザ版）の実行ファイルを public/ort にコピーする。
// node_modules から取り出すだけなので、リポジトリには入れない（.gitignore）
import { copyFileSync, mkdirSync } from "node:fs";
const from = "node_modules/onnxruntime-web/dist/";
mkdirSync("public/ort", { recursive: true });
for (const f of ["ort-wasm-simd-threaded.wasm", "ort-wasm-simd-threaded.mjs"]) copyFileSync(from + f, "public/ort/" + f);

// まなびの地図帳(MapLibre)の worker。ビルドで まとめ直すと worker が こわれるので、配布物を そのまま public から 読む
mkdirSync("public/maplibre", { recursive: true });
copyFileSync("node_modules/maplibre-gl/dist/maplibre-gl-csp-worker.js", "public/maplibre/maplibre-gl-csp-worker.js");
