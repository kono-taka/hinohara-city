/*
 * まなび: 進みぐあいの きろくを 端末どうしで そろえる・おうちの人が 見守る(src/lib/manabi/kiroku-server.ts)。
 * POST { a: "new" | "sync" | "mimamori" | "modosu" | "kaeru" | "kesu", ... }
 * GET  ?kazu=1 … つかって いる 数(名前は ない)
 * GET  ?nazo=YYYY-MM … なぞ・ふりかえりの 単元ごとの 数(だれの こたえかは もたない)
 * POST { a: "nazo", e: ["日付|単元|しゅるい|けっか", ...] } … 端末に たまった 数(kazu-nazo.ts)
 */
import { create, kaeru, kazu, kesu, kirokuOn, mimamori, modosu, nazoAdd, nazoKazu, sync, type Fail } from "@/lib/manabi/kiroku-server";

export const dynamic = "force-dynamic";

const who = (req: Request) =>
  (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || req.headers.get("x-real-ip") || "?";

const json = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

const isFail = (x: unknown): x is Fail => !!x && typeof x === "object" && "ng" in x;
const reply = (x: unknown) => (isFail(x) ? json(x, x.ng === "limit" ? 429 : x.ng === "nai" ? 404 : 503) : json(x));

export async function GET(req: Request) {
  if (!kirokuOn()) return json({ ng: "off" }, 503);
  const nz = new URL(req.url).searchParams.get("nazo");
  if (nz) return reply(await nazoKazu(nz));
  if (!new URL(req.url).searchParams.has("kazu")) return json({ on: true });
  return json(await kazu());
}

export async function POST(req: Request) {
  if (!kirokuOn()) return json({ ng: "off" }, 503);
  const text = await req.text();
  if (text.length > 200_000) return json({ ng: "nai" }, 413);
  let b: Record<string, unknown>;
  try {
    b = JSON.parse(text);
  } catch {
    return json({ ng: "nai" }, 400);
  }
  const w = who(req);
  try {
    switch (b.a) {
      case "new":
        return reply(await create(w, b.s));
      case "sync":
        return reply(await sync(w, b.k, b.s, Number(b.since) || 0, b.m === true));
      case "mimamori":
        return reply(await mimamori(w, b.m, b.kagi === true));
      case "modosu":
        return reply(await modosu(w, b.k, b.id));
      case "kaeru":
        return reply(await kaeru(w, b.k));
      case "nazo":
        return reply(await nazoAdd(w, b.e));
      case "kesu":
        return reply(await kesu(w, b.k));
      default:
        return json({ ng: "nai" }, 400);
    }
  } catch (e) {
    console.error("kiroku", e);
    return json({ ng: "off" }, 503);
  }
}
