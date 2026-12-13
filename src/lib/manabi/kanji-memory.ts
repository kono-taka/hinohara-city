/*
 * 「おもいだす れんしゅう」の きろく(この 端末の localStorage だけ。どこにも 送らない)。
 * 字ごとに [あたった かず, まちがえた かず, さいごが あたりなら 1]。
 */

export type Mem = Record<string, [ok: number, ng: number, last: 0 | 1]>;

const KEY = "mx-kanji-v1";
const listeners = new Set<() => void>();

export function subscribe(cb: () => void) {
  listeners.add(cb);
  const on = (e: StorageEvent) => e.key === KEY && cb();
  window.addEventListener("storage", on);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", on);
  };
}

export function snapshot(): string {
  try {
    return localStorage.getItem(KEY) ?? "{}";
  } catch {
    return "{}";
  }
}

export const serverSnapshot = () => "{}";

export function parse(raw: string): Mem {
  try {
    const m = JSON.parse(raw);
    return m && typeof m === "object" ? m : {};
  } catch {
    return {};
  }
}

export function record(c: string, ok: boolean) {
  const m = parse(snapshot());
  const [a, b] = m[c] ?? [0, 0, 0];
  m[c] = ok ? [a + 1, b, 1] : [a, b + 1, 0];
  try {
    localStorage.setItem(KEY, JSON.stringify(m));
  } catch {
    /* ほぞん できなくても れんしゅうは つづける */
  }
  listeners.forEach((f) => f());
}
