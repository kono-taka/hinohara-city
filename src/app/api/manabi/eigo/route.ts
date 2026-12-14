import Anthropic from "@anthropic-ai/sdk";
import { eigoScene, type EigoScene } from "@/lib/manabi/eigo";

/*
 * まなびのはらっぱ「えいごで はなそう」の 会話相手(AI)。
 * - APIキー(ANTHROPIC_API_KEY)は この サーバーの 環境変数に だけ 置く。画面側には 出さない。
 * - 会話の 中身は 保存しない・ログに 出さない(数と 失敗の 種類だけ)。
 * - 役と 場面から 外れない、個人情報を 聞かない・くり返さない、短く やさしい 英語、を system で 決める。
 * - 1回の 会話は 子どもの 発話 12回まで。1回の 発話は 160字まで。電話番号・メールらしき ものは 送る前に 伏せる。
 * キーが ない ときは 503 を かえし、画面は 台本(free.steps)で 話す。
 */

/** キーは あとから 入れても 効くように、毎回 その場で 見る */
export const dynamic = "force-dynamic";

const MODEL = "claude-opus-5-5";
const MAX_TURNS = 12;
const MAX_CHARS = 160;

/* ---- かんたんな 使いすぎ止め(サーバーの 1台ごと。本当の 上限は Anthropic の 管理画面の 利用上限で かける) ---- */
const WINDOW_MS = 10 * 60 * 1000;
const PER_IP = 80;
const hits = new Map<string, number[]>();
let day = "";
let dayCount = 0;
const DAILY = Number(process.env.EIGO_DAILY_LIMIT ?? 3000);

function limited(ip: string): boolean {
  const now = Date.now();
  const today = new Date(now).toISOString().slice(0, 10);
  if (today !== day) {
    day = today;
    dayCount = 0;
  }
  if (++dayCount > DAILY) return true;
  const xs = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  xs.push(now);
  hits.set(ip, xs);
  if (hits.size > 5000) hits.clear();
  return xs.length > PER_IP;
}

/** 電話番号・メール・住所の 番地らしき ものは 伏せる(AI に わたさない) */
function scrub(t: string): string {
  return t
    .replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g, "[...]")
    .replace(/\d[\d\s-]{6,}\d/g, "[...]")
    .slice(0, MAX_CHARS);
}

function system(s: EigoScene): string {
  return [
    `You are ${s.partner.brief.replace(/\.$/, "")}. You are a speaking-practice partner on "Manabi no Harappa", a free web textbook run by Hinohara City's Board of Education for Japanese elementary school children (about 6 to 12 years old) who are beginning to learn English.`,
    `In this scene the child is practicing "${s.point.en}".`,
    `Goal of this conversation: ${s.free.aim}`,
    `You already opened the conversation with: "${s.free.open.en}"`,
    "",
    "How to talk:",
    "- Stay in your role and in this scene. Speak English only in `say`.",
    "- Use very simple English (pre-A1 to A1): 1 or 2 short sentences, about 12 words or fewer. Be warm and natural, like a kind adult talking to a young child.",
    "- Never say the child was wrong. If the child makes a mistake, use the correct form naturally in your reply. Praise trying.",
    "- If the child writes in Japanese, seems stuck, or the speech recognition text looks garbled, help gently in simple English, and make `replies` easy.",
    "- Do not ask for personal information: no family name, school name, address, phone number, age, birthday, photos, accounts, or where the child is now. A first name or nickname is fine. If the child shares personal information, do not repeat it, and kindly go back to the scene.",
    "- Keep every topic safe and suitable for young children. If the child brings up something off-topic, scary, unkind, or inappropriate, answer briefly and kindly, and go back to the scene. Do not give advice about health, safety, or other serious matters; say to ask a grown-up nearby instead.",
    "- If asked, say honestly that you are an AI practice partner for English.",
    "- After the goal is reached (usually 3 to 6 exchanges), say a friendly goodbye and set `done` to true.",
    "",
    "Output fields:",
    "- say: your next line in English.",
    "- ja: a natural Japanese translation of `say` for young children, written in hiragana and katakana only (no kanji).",
    "- replies: 2 or 3 short English lines the child could say next, at the child's level, using this scene's phrase when it fits. An empty list when done.",
    "- done: true only when the conversation ends.",
  ].join("\n");
}

const FORMAT = {
  type: "json_schema" as const,
  schema: {
    type: "object",
    properties: {
      say: { type: "string" },
      ja: { type: "string" },
      replies: { type: "array", items: { type: "string" } },
      done: { type: "boolean" },
    },
    required: ["say", "ja", "replies", "done"],
    additionalProperties: false,
  },
};

type Turn = { role: "you" | "me"; text: string };

export async function GET() {
  // 画面が「AI と 話せるか」を 知る ため(キーの 中身は かえさない)
  return Response.json({ ai: Boolean(process.env.ANTHROPIC_API_KEY) });
}

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) return Response.json({ error: "no-ai" }, { status: 503 });

  // ほかの サイトからの 呼び出しは 受けない
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) return Response.json({ error: "origin" }, { status: 403 });

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "local";
  if (limited(ip)) return Response.json({ error: "busy" }, { status: 429 });

  let body: { scene?: string; turns?: Turn[] };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "bad" }, { status: 400 });
  }
  const s = typeof body.scene === "string" ? eigoScene(body.scene) : undefined;
  const turns = Array.isArray(body.turns) ? body.turns : [];
  if (!s || turns.length === 0 || turns.length > MAX_TURNS * 2 + 1) return Response.json({ error: "bad" }, { status: 400 });
  if (!turns.every((t) => t && (t.role === "you" || t.role === "me") && typeof t.text === "string")) return Response.json({ error: "bad" }, { status: 400 });
  if (turns[turns.length - 1].role !== "me") return Response.json({ error: "bad" }, { status: 400 });

  // 子どもの 発話が user、相手(AI)の 発話が assistant。さいしょの 相手の ひとことは system に 書いたので はぶく
  const messages: Anthropic.Beta.BetaMessageParam[] = [];
  for (const t of turns) {
    if (messages.length === 0 && t.role === "you") continue;
    const role = t.role === "me" ? "user" : "assistant";
    const text = t.role === "me" ? scrub(t.text) : t.text.slice(0, 400);
    if (!text.trim()) continue;
    const last = messages[messages.length - 1];
    if (last && last.role === role) last.content = `${last.content as string}\n${text}`;
    else messages.push({ role, content: text });
  }
  if (messages.length === 0 || messages[0].role !== "user") return Response.json({ error: "bad" }, { status: 400 });
  const lastTurn = turns.filter((t) => t.role === "me").length >= MAX_TURNS;
  if (lastTurn) messages.push({ role: "system", content: "This is the child's last turn. Say a friendly goodbye now and set done to true." } as unknown as Anthropic.Beta.BetaMessageParam);

  try {
    const client = new Anthropic();
    const res = await client.beta.messages.create({
      model: MODEL,
      max_tokens: 2000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: { effort: "low", format: FORMAT },
      system: system(s),
      messages,
    });
    if (res.stop_reason === "refusal") return Response.json({ error: "refusal" }, { status: 502 });
    const text = res.content.find((b) => b.type === "text");
    if (!text || text.type !== "text") return Response.json({ error: "empty" }, { status: 502 });
    const out = JSON.parse(text.text) as { say: string; ja: string; replies: string[]; done: boolean };
    return Response.json({
      say: String(out.say).slice(0, 300),
      ja: String(out.ja).slice(0, 300),
      replies: (Array.isArray(out.replies) ? out.replies : []).slice(0, 3).map((r) => String(r).slice(0, 80)),
      done: Boolean(out.done) || lastTurn,
    });
  } catch (e) {
    console.error("eigo: AI error", e instanceof Anthropic.APIError ? e.status : "other");
    return Response.json({ error: "ai" }, { status: 502 });
  }
}
