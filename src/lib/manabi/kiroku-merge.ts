/*
 * 進みぐあいの きろくを 2つ あわせる(端末と サーバー、端末と 端末)。
 * どちらかで「できた」ものは のこす(へらさない)。へらすのは「きろくを もどす」だけ(resets)。
 */
import type { Last, Store, UnitRecord } from "./progress";

const union = (a?: number[], b?: number[]) => {
  if (!a?.length) return b?.length ? [...b] : undefined;
  if (!b?.length) return [...a];
  return [...new Set([...a, ...b])].sort((x, y) => x - y);
};

const later = (a?: Last, b?: Last) => (!a ? b : !b ? a : b.at > a.at ? b : a);

function mergeUnit(a: UnitRecord = {}, b: UnitRecord = {}): UnitRecord {
  const u: UnitRecord = {};
  const steps = union(a.steps, b.steps);
  const koma = union(a.koma, b.koma);
  if (steps) u.steps = steps;
  if (koma) u.koma = koma;
  const done = a.done && b.done ? Math.min(a.done, b.done) : a.done || b.done;
  if (done) u.done = done;
  return u;
}

export function mergeStore(a: Store, b: Store): Store {
  const units: Record<string, UnitRecord> = {};
  for (const id of new Set([...Object.keys(a.units ?? {}), ...Object.keys(b.units ?? {})])) {
    units[id] = mergeUnit(a.units?.[id], b.units?.[id]);
  }
  const out: Store = { units };
  const last = later(a.last, b.last);
  const lastDone = later(a.lastDone, b.lastDone);
  if (last) out.last = last;
  if (lastDone) out.lastDone = lastDone;
  return out;
}

/** 外から 来た きろくを 形だけ たしかめて、へんな ものは すてる(サーバーで 使う) */
export function cleanStore(v: unknown): Store | null {
  if (!v || typeof v !== "object") return null;
  const s = v as Store;
  if (!s.units || typeof s.units !== "object") return null;
  const units: Record<string, UnitRecord> = {};
  const ids = Object.keys(s.units);
  if (ids.length > 3000) return null;
  const nums = (x: unknown) =>
    Array.isArray(x) ? [...new Set(x.filter((n) => Number.isInteger(n) && n >= 0 && n < 500))].slice(0, 500).sort((p, q) => p - q) : undefined;
  for (const id of ids) {
    if (!/^[a-z0-9-]+\/[a-z0-9-]+$/.test(id) || id.length > 80) continue;
    const u = s.units[id] as UnitRecord;
    if (!u || typeof u !== "object") continue;
    const r: UnitRecord = {};
    const st = nums(u.steps);
    const ko = nums(u.koma);
    if (st?.length) r.steps = st;
    if (ko?.length) r.koma = ko;
    if (typeof u.done === "number" && u.done > 0) r.done = u.done;
    units[id] = r;
  }
  const lastOf = (l: unknown): Last | undefined => {
    if (!l || typeof l !== "object") return undefined;
    const x = l as Last;
    if (typeof x.path !== "string" || !x.path.startsWith("/manabi/") || x.path.length > 200) return undefined;
    if (typeof x.label !== "string" || x.label.length > 80 || typeof x.at !== "number") return undefined;
    return { path: x.path, label: x.label, at: x.at };
  };
  const out: Store = { units };
  const last = lastOf(s.last);
  const lastDone = lastOf(s.lastDone);
  if (last) out.last = last;
  if (lastDone) out.lastDone = lastDone;
  return out;
}
