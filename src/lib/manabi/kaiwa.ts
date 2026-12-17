/*
 * なかまの 会話の 型の 点検(npm run tenken が よぶ)。
 * 型の 正本は design.ts の kaiwa(/manabi/design#kaiwa)と docs/manabi-hensan.md 5章。
 * ここは「型から 外れて いないか」を データで 確かめる だけ。文を 自動で 入れたり 書きかえたりは しない。
 */
import type { Bamen, Block, Course, Unit } from "./types";
import type { Hook } from "./hooks";

export type KaiwaProblem = { at: string; rule: string; text?: string };

/** 子どもへの 問いかけ・さそい(〜かな/〜して みよう/〜しよう/?)で 終わる 文 */
const ASK_END = /([こそとのほもよろごぞどぼぽ]う|かな|だろう)[。!！]?$|[?？]$/;
/** はら先生の 問いかけ(文の どこかに あれば よい) */
const ASK_ANY = /(かな|だろう|[こそとのほもよろごぞどぼぽ]う[。!！、]|[?？]|ごらん)/;
/** のっぴーが 子どもに 指示する 言い方 */
const NOPPY_ORDER = /(て|で) みよう[。!！]?$/;

const plain = (s: string) => s.replace(/\{[^}]*\}/g, "").replace(/\s+/g, " ").trim();
const says = (bs: Block[] = []) => bs.filter((b): b is Extract<Block, { t: "say" }> => b.t === "say");
const who = (bs: Block[]) => new Set(says(bs).map((b) => b.who));
/** 先生(説明・問いかけの 役)。じょうほうの力では ぽこ先生も 先生 */
const TEACHERS = new Set<string>(["harasensei", "pokosensei"]);
const isHara = (b: Block) => b.t === "say" && TEACHERS.has(b.who);

/** はじめの ひとこと(hooks.ts)が 画面に 出るか。単元ページと 同じ 条件 */
export function hookShown(u: Unit, hook?: Hook) {
  return !!hook && !(u.intro[0]?.t === "say" && u.intro[0].who !== "harasensei") && u.intro[0]?.t !== "story";
}

/** 地の文・図の 説明・ふきだしの 決まり(単元と ばめんで 共通) */
function blockRules(at: string, bs: Block[], out: KaiwaProblem[]) {
  const w = who(bs);
  if (w.size > 2) out.push({ at, rule: "1ばめんに なかまは 2人まで", text: [...w].join("・") });
  for (const b of bs) {
    if (b.t === "p" && ASK_END.test(plain(b.text))) out.push({ at, rule: "問いかけは はら先生の ふきだしで(地の文に 書かない)", text: plain(b.text) });
    const cap = "caption" in b ? b.caption : undefined;
    if (cap && ASK_END.test(plain(cap))) out.push({ at, rule: "問いかけは はら先生の ふきだしで(図の 説明に 書かない)", text: plain(cap) });
    if (b.t === "say" && b.who === "noppy" && NOPPY_ORDER.test(plain(b.text))) out.push({ at, rule: "のっぴーは 子どもに 指示しない(こまる・ぎもん・まちがい・気づき)", text: plain(b.text) });
    if (b.t === "say" && (b.text.match(/ほうほう、/g)?.length ?? 0) > 1) out.push({ at, rule: "「ほうほう、」は ふきだし1つに 1回", text: plain(b.text) });
  }
}

export function checkUnit(id: string, u: Unit, hook?: Hook, wow?: string): KaiwaProblem[] {
  const out: KaiwaProblem[] = [];
  const intro = [...(hookShown(u, hook) ? [{ t: "say", who: hook!.who, text: hook!.text } as Block] : []), ...u.intro];
  blockRules(`${id} はじめ`, intro, out);
  if (u.stepsLead) blockRules(`${id} ステップの前`, u.stepsLead, out);
  (u.steps ?? []).forEach((s, i) => {
    blockRules(`${id} ステップ${i + 1}`, s.body, out);
    if (!s.body.some(isHara)) out.push({ at: `${id} ステップ${i + 1}`, rule: "ステップは はら先生が 1つ 説明するか 問いかける" });
  });
  blockRules(`${id} まとめ`, u.learn, out);

  // はじめ: のっぴーが こまる → はら先生が 問いかける。なかま2人の やりとりで はじまる ときは、つぎの ばめんの はじめで はら先生
  const asks = says(intro).some((b) => TEACHERS.has(b.who) && ASK_ANY.test(plain(b.text)));
  if (!asks) {
    const kids = new Set(says(intro).map((b) => b.who).filter((x) => !TEACHERS.has(x)));
    const next = (u.stepsLead ?? u.steps?.[0]?.body ?? u.learn).find((b) => b.t === "say");
    if (!(kids.size >= 2 && next && isHara(next))) out.push({ at: `${id} はじめ`, rule: "はじめに はら先生が 子どもに 問いかける(〜かな/〜して みよう)" });
  }

  const n = JSON.stringify([u.intro, u.stepsLead, u.steps, u.learn, wow]).match(/ほうほう、/g)?.length ?? 0;
  if (n > 2) out.push({ at: id, rule: "「ほうほう、」は 1単元で 2回まで(はじめの 説明と どこで つかう?)", text: `${n}回` });
  return out;
}

export function checkKaiwa(courses: Course[], hooks: Record<string, Hook>, wakes: Record<string, { wow: string }>, bamen: Bamen[] = []): KaiwaProblem[] {
  const out: KaiwaProblem[] = [];
  for (const c of courses)
    for (const u of c.units) {
      const id = `${c.slug}/${u.slug}`;
      out.push(...checkUnit(id, u, hooks[id], (u.wake ?? wakes[id])?.wow));
    }
  for (const b of bamen)
    b.koma.forEach((k, i) => {
      blockRules(`bamen/${b.slug} コマ${i + 1}`, k.body, out);
      k.erabu?.options.forEach((o) => blockRules(`bamen/${b.slug} コマ${i + 1} 「${plain(o.label)}」の あと`, o.after, out));
    });
  return out;
}
