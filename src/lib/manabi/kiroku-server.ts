/*
 * 進みぐあいの きろくを サーバーに おく(サーバーだけで 使う)。
 * 置き場は Upstash Redis(Vercel の Marketplace でつなぐ。無料の わく)。環境変数が なければ「つかえない」と 返し、
 * サイトは これまでどおり 端末の 中だけで 動く。
 *
 * 名前・メール・端末の 情報は もたない。もつのは「でたらめな 番号」と「どの 単元の どこまで できたか」だけ。
 * かぎ(絵4まい+すうじ)と 見守りURLの 文字は そのまま おかず、ハッシュに して さがす。
 * 見守りページで かぎを 見せる ために、かぎは 見守りURLの 文字で 暗号に して おく(データだけ もれても かぎは わからない)。
 */
import { createCipheriv, createDecipheriv, createHash, randomBytes, randomInt } from "node:crypto";
import { cleanStore, mergeStore } from "./kiroku-merge";
import { KAGI_E, KAGI_N, kagiOk, kagiText, type Kagi } from "./kagi";
import type { Store } from "./progress";

const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || "";
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || "";
const PEPPER = process.env.KIROKU_PEPPER || "hinohara-manabi-kiroku";

export const kirokuOn = () => !!(URL_ && TOKEN);

type Cmd = (string | number)[];
async function redis(cmds: Cmd[]): Promise<unknown[]> {
  const r = await fetch(`${URL_}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(cmds.map((c) => c.map(String))),
    cache: "no-store",
  });
  if (!r.ok) throw new Error(`redis ${r.status}`);
  const out = (await r.json()) as { result?: unknown; error?: string }[];
  return out.map((x) => {
    if (x.error) throw new Error(x.error);
    return x.result;
  });
}

const h = (kind: string, s: string) => createHash("sha256").update(`${PEPPER}:${kind}:${s}`).digest("base64url");
const kKey = (k: Kagi) => `mk:k:${h("k", kagiText(k))}`;
const mKey = (t: string) => `mk:m:${h("m", t)}`;
const rKey = (rid: string) => `mk:r:${rid}`;

/** かぎを 見守りURLの 文字で(見守りURLを かぎで)暗号に する */
function seal(text: string, token: string): string {
  const key = createHash("sha256").update(`enc:${token}`).digest();
  const iv = randomBytes(12);
  const c = createCipheriv("aes-256-gcm", key, iv);
  const body = Buffer.concat([c.update(text, "utf8"), c.final()]);
  return Buffer.concat([iv, c.getAuthTag(), body]).toString("base64url");
}
function open(sealed: string, token: string): string | null {
  try {
    const b = Buffer.from(sealed, "base64url");
    const key = createHash("sha256").update(`enc:${token}`).digest();
    const d = createDecipheriv("aes-256-gcm", key, b.subarray(0, 12));
    d.setAuthTag(b.subarray(12, 28));
    return Buffer.concat([d.update(b.subarray(28)), d.final()]).toString("utf8");
  } catch {
    return null;
  }
}

type Rec = {
  /** きろく */ s: Store;
  /** きろくを もどした 単元と その とき */ resets?: Record<string, number>;
  /** 見守りURLで 開ける かぎ */ c: string;
  /** かぎで 開ける 見守りURL(つないだ 端末でも 見守りURLを 送れる ように) */ mc?: string;
  kh: string;
  mh: string;
  /** さいごに かわった とき */ at: number;
};

const newKagi = (): Kagi => ({ e: Array.from({ length: KAGI_N }, () => randomInt(KAGI_E.length)), n: randomInt(100) });
const newToken = () => randomBytes(16).toString("base64url");
const day = (t = Date.now()) => new Date(t + 9 * 3600e3).toISOString().slice(0, 10).replace(/-/g, "");

/* ---------- 回数の せいげん ---------- */

/** 1つの 回数わくを 1 ふやして、こえて いたら false */
export async function limit(kind: string, who: string, max: number, sec: number): Promise<boolean> {
  const key = `mk:rl:${kind}:${h("ip", who)}:${Math.floor(Date.now() / 1000 / sec)}`;
  const [n] = await redis([["INCR", key], ["EXPIRE", key, sec]]);
  return Number(n) <= max;
}

/** かぎ・見守りURLの まちがいは 1つの IP で 10分に 10回、ぜんたいで 1時間に 3000回まで */
async function missOk(who: string): Promise<boolean> {
  const b = Math.floor(Date.now() / 600e3);
  const g = Math.floor(Date.now() / 3600e3);
  const [a, z] = await redis([["GET", `mk:rl:miss:${h("ip", who)}:${b}`], ["GET", `mk:rl:miss:all:${g}`]]);
  return Number(a ?? 0) < 10 && Number(z ?? 0) < 3000;
}
async function miss(who: string) {
  const b = Math.floor(Date.now() / 600e3);
  const g = Math.floor(Date.now() / 3600e3);
  const k1 = `mk:rl:miss:${h("ip", who)}:${b}`;
  const k2 = `mk:rl:miss:all:${g}`;
  await redis([["INCR", k1], ["EXPIRE", k1, 600], ["INCR", k2], ["EXPIRE", k2, 3600]]);
}

/* ---------- きろく ---------- */

async function getRec(rid: string): Promise<Rec | null> {
  const [v] = await redis([["GET", rKey(rid)]]);
  if (typeof v !== "string") return null;
  try {
    return JSON.parse(v) as Rec;
  } catch {
    return null;
  }
}

/** 書く ときに いっしょに: その日・その月に つかった 数(人数を かぞえる)と、その日 はじめの 書きかえ前の うつし(30日) */
function saveCmds(rid: string, rec: Rec, before?: Store): Cmd[] {
  const d = day();
  const cmds: Cmd[] = [
    ["SET", rKey(rid), JSON.stringify(rec)],
    ["SADD", `mk:d:${d}`, rid],
    ["EXPIRE", `mk:d:${d}`, 400 * 86400],
    ["SADD", `mk:mo:${d.slice(0, 6)}`, rid],
    ["EXPIRE", `mk:mo:${d.slice(0, 6)}`, 800 * 86400],
  ];
  if (before) cmds.push(["SET", `mk:s:${rid}:${d}`, JSON.stringify(before), "NX", "EX", 31 * 86400]);
  return cmds;
}

export type Fail = { ng: "off" | "limit" | "nai" };

async function ridOf(key: string, who: string): Promise<string | Fail> {
  if (!(await missOk(who))) return { ng: "limit" };
  const [rid] = await redis([["GET", key]]);
  if (typeof rid !== "string") {
    await miss(who);
    return { ng: "nai" };
  }
  return rid;
}

/** はじめて: かぎと 見守りURLを 作る */
export async function create(who: string, store: unknown): Promise<{ kagi: Kagi; mimamori: string; s: Store; t: number } | Fail> {
  if (!(await limit("new", who, 200, 3600))) return { ng: "limit" };
  const s = cleanStore(store) ?? { units: {} };
  const rid = randomBytes(12).toString("base64url");
  const token = newToken();
  for (let i = 0; i < 5; i++) {
    const kagi = newKagi();
    const kh = kKey(kagi);
    const [ok] = await redis([["SET", kh, rid, "NX"]]);
    if (ok !== "OK") continue; // たまたま かぶった ときは 引きなおす
    const mh = mKey(token);
    const now = Date.now();
    const rec: Rec = { s, c: seal(kagiText(kagi), token), mc: seal(token, kagiText(kagi)), kh, mh, at: now };
    await redis([["SET", mh, rid], ...saveCmds(rid, rec), ["INCR", "mk:all"]]);
    return { kagi, mimamori: token, s, t: now };
  }
  throw new Error("kagi");
}

/** つなぐ・あわせる: 端末の きろくと サーバーの きろくを あわせて 返す */
export async function sync(who: string, kagi: unknown, store: unknown, since: number, withM = false): Promise<{ s: Store; t: number; m?: string } | Fail> {
  if (!kagiOk(kagi)) return { ng: "nai" };
  if (!(await limit("sync", who, 1200, 3600))) return { ng: "limit" };
  const rid = await ridOf(kKey(kagi), who);
  if (typeof rid !== "string") return rid;
  const rec = await getRec(rid);
  if (!rec) return { ng: "nai" };
  const mine = cleanStore(store) ?? { units: {} };
  // ほかの 端末で「もどした」単元は、この 端末が その あとに あわせて いなければ 入れない
  for (const [id, t] of Object.entries(rec.resets ?? {})) if (t > (since || 0)) delete mine.units[id];
  const s = mergeStore(rec.s, mine);
  const now = Date.now();
  if (JSON.stringify(s) !== JSON.stringify(rec.s)) {
    await redis(saveCmds(rid, { ...rec, s, at: now }, rec.s));
  } else {
    // かわらなくても、その日に つかった ことは かぞえる
    const d = day();
    await redis([["SADD", `mk:d:${d}`, rid], ["SADD", `mk:mo:${d.slice(0, 6)}`, rid]]);
  }
  const m = withM && rec.mc ? open(rec.mc, kagiText(kagi)) : null;
  return m ? { s, t: now, m } : { s, t: now };
}

/** 見守りページ: きろくを 見る(kagi: true なら かぎも 返す) */
export async function mimamori(who: string, token: unknown, withKagi: boolean): Promise<{ s: Store; at: number; kagi?: Kagi } | Fail> {
  if (typeof token !== "string" || !/^[A-Za-z0-9_-]{16,40}$/.test(token)) return { ng: "nai" };
  if (!(await limit("mi", who, 600, 3600))) return { ng: "limit" };
  const rid = await ridOf(mKey(token), who);
  if (typeof rid !== "string") return rid;
  const rec = await getRec(rid);
  if (!rec) return { ng: "nai" };
  const out: { s: Store; at: number; kagi?: Kagi } = { s: rec.s, at: rec.at };
  if (withKagi) {
    const t = open(rec.c, token);
    const m = t ? /^(\d+)-(\d+)-(\d+)-(\d+)-(\d+)$/.exec(t) : null;
    if (m) out.kagi = { e: [1, 2, 3, 4].map((i) => Number(m[i])), n: Number(m[5]) };
  }
  return out;
}

/** 1つの 単元の きろくを もどす */
export async function modosu(who: string, kagi: unknown, id: unknown): Promise<{ s: Store; t: number } | Fail> {
  if (!kagiOk(kagi) || typeof id !== "string") return { ng: "nai" };
  const rid = await ridOf(kKey(kagi), who);
  if (typeof rid !== "string") return rid;
  const rec = await getRec(rid);
  if (!rec) return { ng: "nai" };
  const now = Date.now();
  const units = { ...rec.s.units };
  delete units[id];
  const resets = Object.fromEntries(Object.entries({ ...rec.resets, [id]: now }).filter(([, t]) => now - t < 60 * 86400e3));
  const s = { ...rec.s, units };
  await redis(saveCmds(rid, { ...rec, s, resets, at: now }, rec.s));
  return { s, t: now };
}

/** かぎと 見守りURLを 作りなおす(前の ものは つかえなく なる) */
export async function kaeru(who: string, kagi: unknown): Promise<{ kagi: Kagi; mimamori: string } | Fail> {
  if (!kagiOk(kagi)) return { ng: "nai" };
  const rid = await ridOf(kKey(kagi), who);
  if (typeof rid !== "string") return rid;
  const rec = await getRec(rid);
  if (!rec) return { ng: "nai" };
  const token = newToken();
  for (let i = 0; i < 5; i++) {
    const k = newKagi();
    const kh = kKey(k);
    const [ok] = await redis([["SET", kh, rid, "NX"]]);
    if (ok !== "OK") continue;
    const mh = mKey(token);
    await redis([["SET", mh, rid], ["DEL", rec.kh], ["DEL", rec.mh], ["SET", rKey(rid), JSON.stringify({ ...rec, c: seal(kagiText(k), token), mc: seal(token, kagiText(k)), kh, mh })]]);
    return { kagi: k, mimamori: token };
  }
  throw new Error("kagi");
}

/** サーバーの きろくを けす(この あとは 端末の 中だけ) */
export async function kesu(who: string, kagi: unknown): Promise<{ ok: true } | Fail> {
  if (!kagiOk(kagi)) return { ng: "nai" };
  const rid = await ridOf(kKey(kagi), who);
  if (typeof rid !== "string") return rid;
  const rec = await getRec(rid);
  await redis([["DEL", rKey(rid)], ["DEL", kKey(kagi)], ...(rec ? [["DEL", rec.mh] as Cmd] : [])]);
  return { ok: true };
}

/** 人数(名前は ない。でたらめな 番号の 数だけ) */
export async function kazu(): Promise<{ all: number; days: { day: string; n: number }[]; months: { month: string; n: number }[] }> {
  const now = Date.now();
  const days = Array.from({ length: 14 }, (_, i) => day(now - i * 86400e3));
  const months = [...new Set(Array.from({ length: 3 }, (_, i) => day(now - i * 31 * 86400e3).slice(0, 6)))];
  const res = await redis([["GET", "mk:all"], ...days.map((d) => ["SCARD", `mk:d:${d}`]), ...months.map((m) => ["SCARD", `mk:mo:${m}`])]);
  return {
    all: Number(res[0] ?? 0),
    days: days.map((d, i) => ({ day: d, n: Number(res[1 + i]) })),
    months: months.map((m, i) => ({ month: m, n: Number(res[1 + days.length + i]) })),
  };
}

/* ---------- なぞ・ふりかえりの 匿名の 数(kazu-nazo.ts) ---------- */

const NAZO_E = /^(\d{4})-(\d{2})-\d{2}\|[a-z0-9-]+\/[a-z0-9-]+\|[ykft]\|[012]$/;
const nKey = (ym: string) => `mk:nz:${ym}`;

/** 端末に たまった 数を 月ごとの リストに 足す。かぎ・番号・IP は のこさない(IP は 回数わくの ハッシュだけ) */
export async function nazoAdd(who: string, e: unknown): Promise<{ ok: true; n: number } | Fail> {
  if (!Array.isArray(e) || e.length === 0 || e.length > 50) return { ng: "nai" };
  const list = e.filter((x): x is string => typeof x === "string" && NAZO_E.test(x));
  if (!list.length) return { ng: "nai" };
  if (!(await limit("nz", who, 30, 3600))) return { ng: "limit" };
  const by = new Map<string, string[]>();
  for (const x of list) {
    const ym = x.slice(0, 7);
    by.set(ym, [...(by.get(ym) ?? []), x.slice(8)]);
  }
  const cmds: Cmd[] = [];
  for (const [ym, xs] of by) cmds.push(["RPUSH", nKey(ym), ...xs], ["EXPIRE", nKey(ym), 400 * 86400]);
  await redis(cmds);
  return { ok: true, n: list.length };
}

/** 月の 数を 単元ごとに 足す。{ "sansu1/kazu-10": { y: [はずれ, あたり, わからない], k: [...] } } */
export async function nazoKazu(ym: string): Promise<Record<string, Partial<Record<"y" | "k" | "f" | "t", [number, number, number]>>> | Fail> {
  if (!/^\d{4}-\d{2}$/.test(ym)) return { ng: "nai" };
  const [xs] = (await redis([["LRANGE", nKey(ym), 0, -1]])) as string[][];
  const out: Record<string, Partial<Record<"y" | "k" | "f" | "t", [number, number, number]>>> = {};
  for (const x of xs ?? []) {
    const [, unit, kind, r] = x.split("|");
    const u = (out[unit] ??= {});
    const c = (u[kind as "y"] ??= [0, 0, 0]);
    c[Number(r)] += 1;
  }
  return out;
}
