"use client";
/*
 * 進みぐあいを 端末どうしで そろえる(きろくの かぎ)。サーバーの 側は kiroku-server.ts。
 *
 * - はじめは なにも しない。きろくが 1つ できたら、うらで かぎ(絵4まい+すうじ)と 見守りURLを 作る。
 * - きろくが かわったら 少し まって サーバーと あわせる。ページを とじる ときも あわせる。
 * - サーバーが つかえない(置き場が まだ ない・つながらない)ときは、これまでどおり 端末の 中だけで 動く。
 * - 端末に おくのは かぎと 見守りURLの 文字だけ(名前などは ない)。
 */
import { useSyncExternalStore } from "react";
import { EVENT as PROG, readStore, writeStore, type Store } from "./progress";
import { kagiParse, kagiText, type Kagi } from "./kagi";

const KEY = "manabi:kiroku:v1";
const EVENT = "manabi:kiroku";
const API = "/api/manabi/kiroku";

export type Kiroku = {
  /** かぎ(12-40-3-55-37 の 形) */ k?: string;
  /** 見守りURLの 文字 */ m?: string;
  /** さいごに サーバーと あわせた とき(サーバーの 時計) */ t?: number;
  /** おうちの人が「サーバーに おかない」に した */ off?: boolean;
  /** サーバーが つかえなかった。この ときまで ためさない */ na?: number;
  /** かぎが サーバーに なかった(作りなおした・けした) */ kireta?: boolean;
};

function rawK(): string {
  try {
    return window.localStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
}
function readK(): Kiroku {
  try {
    return (JSON.parse(rawK() || "{}") as Kiroku) ?? {};
  } catch {
    return {};
  }
}
function writeK(k: Kiroku) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(k));
    window.dispatchEvent(new Event(EVENT));
  } catch {
    /* のこせなくても 学習は つづけられる */
  }
}
const patchK = (p: Partial<Kiroku>) => writeK({ ...readK(), ...p });

function sub(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

/** いまの かぎの ようす(サーバーと さいしょの 描画では 空) */
export function useKiroku(): Kiroku & { kagi: Kagi | null; ready: boolean } {
  const s = useSyncExternalStore(sub, rawK, () => "\u0000");
  if (s === "\u0000") return { kagi: null, ready: false };
  let k: Kiroku = {};
  try {
    k = JSON.parse(s || "{}") as Kiroku;
  } catch {
    /* そのまま */
  }
  return { ...k, kagi: k.k ? kagiParse(k.k) : null, ready: true };
}

type Res<T> = { ok: true; v: T } | { ok: false; ng: "off" | "limit" | "nai" | "net" };

async function call<T>(body: Record<string, unknown>, keepalive = false): Promise<Res<T>> {
  try {
    const r = await fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), keepalive });
    const j = (await r.json().catch(() => ({}))) as { ng?: "off" | "limit" | "nai" };
    if (!r.ok || j.ng) return { ok: false, ng: j.ng ?? "net" };
    return { ok: true, v: j as T };
  } catch {
    return { ok: false, ng: "net" };
  }
}

const hasAny = (s: Store) => Object.keys(s.units).length > 0 || !!s.last;
let busy = false;
let sentRaw = "";

/** サーバーと あわせる(なければ 作る)。いつ よんでも よい */
export async function syncNow(opts: { make?: boolean; keepalive?: boolean } = {}): Promise<void> {
  const k = readK();
  if (busy || k.off) return;
  if (k.na && Date.now() < k.na) return;
  const s = readStore();
  busy = true;
  try {
    if (!k.k || k.kireta) {
      if (k.kireta || (!opts.make && !hasAny(s))) return;
      const r = await call<{ kagi: Kagi; mimamori: string; s: Store; t: number }>({ a: "new", s });
      if (!r.ok) {
        if (r.ng === "off" || r.ng === "net") patchK({ na: Date.now() + 6 * 3600e3 });
        return;
      }
      patchK({ k: kagiText(r.v.kagi), m: r.v.mimamori, t: r.v.t, na: undefined });
      sentRaw = JSON.stringify(readStore());
      return;
    }
    const raw = JSON.stringify(s);
    if (raw === sentRaw && !opts.make) return;
    const r = await call<{ s: Store; t: number; m?: string }>({ a: "sync", k: kagiParse(k.k), s, since: k.t ?? 0, m: !k.m }, opts.keepalive);
    if (!r.ok) {
      if (r.ng === "nai") patchK({ kireta: true });
      else if (r.ng === "off" || r.ng === "net") patchK({ na: Date.now() + 30 * 60e3 });
      return;
    }
    // あわせて いる 間に ふえた ぶんも のこす
    const now = readStore();
    const merged = JSON.stringify(now) === raw ? r.v.s : { ...r.v.s, units: { ...r.v.s.units, ...diffUnits(s, now) } };
    writeStore(merged);
    sentRaw = JSON.stringify(readStore());
    patchK({ t: r.v.t, na: undefined, ...(r.v.m ? { m: r.v.m } : {}) });
  } finally {
    busy = false;
  }
}

function diffUnits(before: Store, after: Store) {
  const out: Store["units"] = {};
  for (const [id, u] of Object.entries(after.units)) if (JSON.stringify(u) !== JSON.stringify(before.units[id])) out[id] = u;
  return out;
}

let timer: ReturnType<typeof setTimeout> | undefined;
/** まなびの どの ページでも 1つだけ 動かす(KirokuSync.tsx) */
export function startKiroku(): () => void {
  const later = () => {
    clearTimeout(timer);
    timer = setTimeout(() => void syncNow(), 4000);
  };
  const hide = () => {
    if (document.visibilityState === "hidden") void syncNow({ keepalive: true });
  };
  window.addEventListener(PROG, later);
  document.addEventListener("visibilitychange", hide);
  void syncNow();
  return () => {
    clearTimeout(timer);
    window.removeEventListener(PROG, later);
    document.removeEventListener("visibilitychange", hide);
  };
}

/* ---------- おうちの人・子どもが えらぶ こと ---------- */

/** べつの 端末の かぎで つなぐ(この 端末の きろくも まぜる) */
export async function tsunagu(kagi: Kagi): Promise<"ok" | "nai" | "limit" | "off"> {
  const s = readStore();
  const r = await call<{ s: Store; t: number; m?: string }>({ a: "sync", k: kagi, s, since: 0, m: true });
  if (!r.ok) return r.ng === "net" ? "off" : r.ng;
  writeStore(r.v.s);
  sentRaw = JSON.stringify(readStore());
  writeK({ k: kagiText(kagi), m: r.v.m, t: r.v.t });
  return "ok";
}

/** いまの かぎを 作る(まだ ない とき。きろくが なくても 作る) */
export async function tsukuru(): Promise<boolean> {
  patchK({ na: undefined, off: undefined, kireta: undefined, k: undefined, m: undefined });
  await syncNow({ make: true });
  return !!readK().k;
}

export async function modosu(id: string): Promise<boolean> {
  const k = readK();
  const kagi = k.k ? kagiParse(k.k) : null;
  if (!kagi) {
    const s = readStore();
    const units = { ...s.units };
    delete units[id];
    writeStore({ ...s, units });
    return true;
  }
  const r = await call<{ s: Store; t: number }>({ a: "modosu", k: kagi, id });
  if (!r.ok) return false;
  writeStore(r.v.s);
  sentRaw = JSON.stringify(readStore());
  patchK({ t: r.v.t });
  return true;
}

export async function kaeru(): Promise<boolean> {
  const k = readK();
  const kagi = k.k ? kagiParse(k.k) : null;
  if (!kagi) return false;
  const r = await call<{ kagi: Kagi; mimamori: string }>({ a: "kaeru", k: kagi });
  if (!r.ok) return false;
  patchK({ k: kagiText(r.v.kagi), m: r.v.mimamori });
  return true;
}

/** サーバーの きろくを けして、この あとは 端末の 中だけに する */
export async function yameru(): Promise<boolean> {
  const k = readK();
  const kagi = k.k ? kagiParse(k.k) : null;
  if (kagi) {
    const r = await call<{ ok: true }>({ a: "kesu", k: kagi });
    if (!r.ok && r.ng !== "nai") return false;
  }
  writeK({ off: true });
  return true;
}

/** また サーバーに おく */
export async function saikai(): Promise<boolean> {
  writeK({});
  return tsukuru();
}

/** 見守りページ */
export async function miru(m: string, withKagi = false) {
  return call<{ s: Store; at: number; kagi?: Kagi }>({ a: "mimamori", m, kagi: withKagi });
}

export function mimamoriUrl(m: string): string {
  return `${window.location.origin}/manabi/mimamori#m=${m}`;
}
export function kagiUrl(k: Kagi): string {
  return `${window.location.origin}/manabi/kiroku#k=${kagiText(k)}`;
}
