/*
 * はら先生の ヒント(図も しきも ない 問題の ぶん)
 *
 * まちがえた ときに 出る ひとこと。中身の ない「もういちど よんで」は 出さない。
 * 書き方(docs/manabi-hensan.md「ヒント」):
 *   - こたえは 言わない。でも、その問いで 何を 手がかりに すれば いいかを 1つ はっきり 言う
 *     (ステップで ならった かぎの ことば、見分け方、ちがう えらびを 消せる 見方)。
 *   - 「〜しよう」より「〜だよ」の 形で、こたえを 見た あとに 読んでも かんがえかたに なる 文に する
 *     (why が ない 問題は、こたえと いっしょに これを もう一度 出す)。
 *
 * 表は「場所|問題|こたえ」で ひく(場所 = 教科の slug/単元の slug、ばめんは bamen/slug)。
 * 問題の 文を かえたら、ここの 表も かえる(tenken が 合わない 行と、ヒントの ない 問題を 止める)。
 */
import type { Exercise } from "./types";
import { G1 } from "./hints/g1";
import { G2 } from "./hints/g2";
import { G3 } from "./hints/g3";
import { G4 } from "./hints/g4";
import { G5 } from "./hints/g5";
import { G6 } from "./hints/g6";
import { BAMEN_HINTS } from "./hints/bamen";

export const HINTS: Record<string, string> = { ...G1, ...G2, ...G3, ...G4, ...G5, ...G6, ...BAMEN_HINTS };

export const hintKey = (scope: string, ex: Pick<Exercise, "q" | "a">) => `${scope}|${ex.q}|${ex.a}`;

const isEx = (o: unknown): o is Exercise => !!o && typeof o === "object" && typeof (o as Exercise).q === "string" && typeof (o as Exercise).a === "string";

/** 単元・ばめんの 中の 問題に、表の ヒントを つける(書いて ある hint が 先) */
export function withHints<T>(scope: string, o: T): T {
  if (Array.isArray(o)) return o.map((x) => withHints(scope, x)) as T;
  if (!o || typeof o !== "object") return o;
  if (isEx(o)) {
    const h = o.hint ? undefined : HINTS[hintKey(scope, o)];
    return (h ? { ...o, hint: h } : o) as T;
  }
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(o)) out[k] = typeof v === "object" ? withHints(scope, v) : v;
  return out as T;
}

/** 中身の ない 声かけ(これだけでは 次の手が 出ない)。ヒントに 書かない */
const EMPTY = /もんだいを もういちど|もう一度{いちど} 読{よ}んで|ゆっくり よんで/;

/**
 * 点検(tenken が よぶ)
 *   - 答えを えらぶ・入れる 問題(open で ない もの)は、どれも はら先生の ヒントが 出る
 *   - 表の 行が、どの 問題にも あたって いない(問題の 文を かえて ずれた)ものは ない
 *   - 中身の ない 声かけを ヒントに しない
 */
export function checkHints(
  courses: { slug: string; units: { slug: string }[] }[],
  bamen: { slug: string }[],
  hintOf: (ex: Exercise) => string | undefined,
): { at: string; rule: string; text?: string }[] {
  const out: { at: string; rule: string; text?: string }[] = [];
  const used = new Set<string>();
  const walk = (o: unknown, scope: string) => {
    if (Array.isArray(o)) return o.forEach((x) => walk(x, scope));
    if (!o || typeof o !== "object") return;
    if (isEx(o)) {
      used.add(hintKey(scope, o));
      if (o.open) return;
      const h = hintOf(o);
      if (!h) out.push({ at: scope, rule: "はら先生の ヒントが ない(src/lib/manabi/hints/ に書く)", text: o.q });
      else if (EMPTY.test(h)) out.push({ at: scope, rule: "中身の ない ヒント(何を 手がかりに するかを 書く)", text: h });
      return;
    }
    for (const v of Object.values(o)) walk(v, scope);
  };
  for (const c of courses) for (const u of c.units) walk(u, `${c.slug}/${u.slug}`);
  for (const b of bamen) walk(b, `bamen/${b.slug}`);
  for (const k of Object.keys(HINTS)) if (!used.has(k)) out.push({ at: "src/lib/manabi/hints/", rule: "ヒントの 表の 行が どの 問題にも あたらない(問題の 文か こたえを かえた?)", text: k });
  return out;
}
