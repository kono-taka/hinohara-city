// 書類の写真を整える重い計算を、画面を止めないよう別の流れ（Web Worker）で行う。写真は端末の外に出さない
import { finish, warp, type Mode, type Quad } from "@/lib/scan";

type Msg = { data: Uint8ClampedArray; width: number; height: number; quad: Quad; w: number; h: number; mode: Mode };

self.onmessage = (e: MessageEvent<Msg>) => {
  try {
    const { data, width, height, quad, w, h, mode } = e.data;
    const out = finish(warp({ data, width, height }, quad, w, h), mode);
    self.postMessage({ type: "done", data: out.data, width: out.width, height: out.height }, { transfer: [out.data.buffer] });
  } catch (err) {
    self.postMessage({ type: "error", message: String(err) });
  }
};
