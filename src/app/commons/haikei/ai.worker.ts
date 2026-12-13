// 背景を消すAI（IS-Net）を、画面を止めないよう別の流れ（Web Worker）で動かす。写真は端末の外に出さない
import * as ort from "onnxruntime-web/wasm";
import { normalizeMask, toInput } from "@/lib/haikei";

ort.env.wasm.wasmPaths = "/ort/";
let session: ort.InferenceSession | null = null;

type Msg = { type: "load"; model: ArrayBuffer } | { type: "run"; pixels: Uint8ClampedArray; size: number };

self.onmessage = async (e: MessageEvent<Msg>) => {
  try {
    if (e.data.type === "load") {
      session ??= await ort.InferenceSession.create(e.data.model, { executionProviders: ["wasm"] });
      self.postMessage({ type: "ready" });
    } else if (e.data.type === "run" && session) {
      const { pixels, size } = e.data;
      const input = new ort.Tensor("float32", toInput(pixels, size), [1, 3, size, size]);
      const out = await session.run({ [session.inputNames[0]]: input });
      const mask = normalizeMask(out[session.outputNames[0]].data as Float32Array);
      self.postMessage({ type: "mask", mask }, { transfer: [mask.buffer] });
    }
  } catch (err) {
    self.postMessage({ type: "error", message: String(err) });
  }
};
