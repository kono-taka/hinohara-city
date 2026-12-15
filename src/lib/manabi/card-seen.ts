/*
 * なかまカードの ページで 見た 枚数(学年ごと)。端末の 中(localStorage)だけ。
 * メニューで「あたらしい カードが あるよ」を 出す ために つかう(もらった 数 > 見た 数)。
 */
import { useSyncExternalStore } from "react";

const KEY = "manabi:card-seen:v1";
const EVENT = "manabi:card-seen";

function raw(): string {
  try {
    return window.localStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
}

function parse(s: string): Record<string, number> {
  try {
    const v = JSON.parse(s || "{}");
    return v && typeof v === "object" ? v : {};
  } catch {
    return {};
  }
}

export function setCardSeen(grade: number, n: number) {
  try {
    const v = parse(raw());
    if (v[grade] === n) return;
    window.localStorage.setItem(KEY, JSON.stringify({ ...v, [grade]: n }));
    window.dispatchEvent(new Event(EVENT));
  } catch {
    /* きろく できなくても よい */
  }
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

/** 学年 grade で 見た 枚数。まだ 読めない あいだは null */
export function useCardSeen(grade: number): number | null {
  const s = useSyncExternalStore(subscribe, raw, () => null);
  return s === null ? null : parse(s)[grade] ?? 0;
}
