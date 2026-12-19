/*
 * なぞ・ふりかえりの 匿名の 数(設計案「なぞ・ふりかえりの匿名の数を集める」、12/19 たか「いいよ」)。
 * 送るのは「日付|単元|しゅるい|けっか」だけ。かぎ・番号・名前は 入れない。
 * 1つずつ 送らず 端末に ためて、8けん たまったか 画面が かくれた ときに まとめて 1回(Upstash の 無料わくを まもる)。
 * 同じ 単元・同じ しゅるいは 1つの タブで 1回だけ(やりなおしで 数が ふくらまない)。
 */
const Q = "manabi:kazu-nazo:q";
const SEEN = "manabi:kazu-nazo:seen";
const API = "/api/manabi/kiroku";
const MAX = 8;

/** y=なぞの よそう k=なぞの こたえ(1回め) f=ふりかえり(1回め) t=とびこえ */
export type KazuKind = "y" | "k" | "f" | "t";
/** 1=あたり 0=はずれ 2=わからない */
export type KazuRes = 0 | 1 | 2;

const today = () => new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);

function read(k: string, s: Storage): string[] {
  try {
    const v = JSON.parse(s.getItem(k) ?? "[]");
    return Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export function kazuNazo(unit: string, kind: KazuKind, res: KazuRes) {
  kazuHook();
  try {
    const seen = read(SEEN, window.sessionStorage);
    const tag = `${unit}|${kind}`;
    if (seen.includes(tag)) return;
    window.sessionStorage.setItem(SEEN, JSON.stringify([...seen, tag].slice(-200)));
    const q = [...read(Q, window.localStorage), `${today()}|${unit}|${kind}|${res}`].slice(-50);
    window.localStorage.setItem(Q, JSON.stringify(q));
    if (q.length >= MAX) flush();
  } catch {
    /* 数えられなくても 学習は つづく */
  }
}

let hooked = false;
/** 画面が かくれたら たまった ぶんを 送る(はじめて 数えた ときに 1回だけ つなぐ) */
function kazuHook() {
  if (hooked || typeof window === "undefined") return;
  hooked = true;
  window.addEventListener("visibilitychange", () => document.visibilityState === "hidden" && flush());
}

function flush() {
  try {
    const q = read(Q, window.localStorage);
    if (!q.length) return;
    const body = JSON.stringify({ a: "nazo", e: q });
    const sent = navigator.sendBeacon?.(API, new Blob([body], { type: "application/json" }));
    if (sent === false) return; // 送れなかったら のこして つぎに
    if (sent === undefined) void fetch(API, { method: "POST", body, keepalive: true }).catch(() => {});
    window.localStorage.removeItem(Q);
  } catch {
    /* つぎの 機会に */
  }
}
