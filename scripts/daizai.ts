/**
 * 題材と図の点検(まなびのはらっぱ・算数)
 *
 * 文に出てくる もの(きんぎょ・犬・りんご・人 …)と、すぐ そばの 図が 合って いるかを 見る。
 *   npx jiti scripts/daizai.ts
 *   X: 図が ●・○ だけで、題材の 絵が ない(その単元で まだ 絵から ●への 置きかえを 見せて いない)
 *   Y: 図の 絵が 文の 題材と ちがう(きんぎょの 文に 犬の 絵 など)
 */
import { courses } from "../src/lib/manabi/courses";
import type { Block, Exercise, Figure } from "../src/lib/manabi/types";

/** 題材の ことば → 図で つかう 絵 */
export const SUBJECT: [RegExp, string[]][] = [
  [/きんぎょ|金魚/, ["kingyo", "kingyoKuro"]],
  [/いぬ|犬/, ["dog"]],
  [/どうぶつ|動物/, ["dog", "cat", "rabbit", "bear", "panda", "pig"]],
  [/ねこ|猫/, ["cat"]],
  [/うさぎ/, ["rabbit"]],
  [/くま/, ["bear"]],
  [/りんご/, ["apple"]],
  [/みかん/, ["orange"]],
  [/バナナ/, ["banana"]],
  [/あめ(?!が ふ)/, ["candy"]],
  [/えんぴつ/, ["pencil"]],
  [/さかな|魚/, ["fish"]],
  [/おにぎり/, ["onigiri"]],
  [/パン/, ["bread"]],
  [/[0-9]+(?:にん|人)|こども|子ども|人{/, ["boy", "girl"]],
  [/花{|はなが|はなを/, ["flower"]],
  [/くるま|車{/, ["car"]],
  [/どんぐり/, ["donguri"]],
  [/いす/, ["isu"]],
];
const DOTS = new Set(["dots", "groups", "take", "tenframe", "make10", "break10", "array", "match", "share"]);
const icons = (f?: Figure): string[] => {
  if (!f) return [];
  const o = f as Record<string, unknown>;
  const out: string[] = [];
  for (const k of ["items", "icons", "topIcons", "bottomIcons"]) if (Array.isArray(o[k])) out.push(...(o[k] as unknown[]).filter((x): x is string => typeof x === "string"));
  if (typeof o.icon === "string") out.push(o.icon);
  // グラフの 下の 絵は なかまの 名前(ラベル)なので くらべない
  return out;
};
const subjects = (t: string) => SUBJECT.filter(([rx]) => rx.test(t));
const LIST = process.argv.includes("--list");

type Issue = { where: string; kind: "X" | "Y"; msg: string };
const issues: Issue[] = [];
for (const c of courses) {
  if (c.key !== "sansu") continue;
  for (const u of c.units) {
    let shownPicToDot = false; // 絵 → ● の 置きかえを 見せたか(絵と ●が 同じ かたまりに ある)
    const check = (where: string, text: string, fig?: Figure) => {
      const subs = subjects(text);
      if (LIST && fig && DOTS.has(fig.k) && !icons(fig).length) console.log("●", c.slug, u.slug, where, text.slice(0, 50));
      if (!subs.length || !fig) return;
      const ic = icons(fig);
      if (ic.length) {
        if (!subs.some(([, want]) => want.some((w) => ic.includes(w))))
          issues.push({ where: `${c.slug}/${u.slug} ${where}`, kind: "Y", msg: `「${text.slice(0, 40)}」の 図が ${[...new Set(ic)].join(",")}` });
      } else if (DOTS.has(fig.k) && !shownPicToDot) {
        issues.push({ where: `${c.slug}/${u.slug} ${where}`, kind: "X", msg: `「${text.slice(0, 40)}」の 図が ●だけ(${fig.k})` });
      }
    };
    const blocks = (where: string, bs: Block[] = []) => {
      let text = "";
      const figs: Figure[] = [];
      for (const b of bs) {
        if (b.t === "p" || b.t === "say" || b.t === "key" || b.t === "toi") text = b.text;
        if (b.t === "fig") {
          check(where, `${text} ${b.caption ?? ""}`, b.fig);
          figs.push(b.fig);
        }
        // さわれる図も 同じに 見る(くばる ものの 絵など)
        if (b.t === "play" && b.w.k !== "graph") check(`${where}(さわれる図)`, `${text} ${b.caption ?? ""}`, b.w as unknown as Figure);
      }
      if (figs.some((f) => icons(f).length) && figs.some((f) => DOTS.has(f.k))) shownPicToDot = true;
    };
    blocks("はじめに", u.intro);
    (u.steps ?? []).forEach((s, i) => {
      blocks(`ステップ${i + 1}`, s.body);
      if (s.check) check(`ステップ${i + 1}の問題`, s.check.q, (s.check as Exercise).fig);
    });
    blocks("まとめ", u.learn);
    (u.practice ?? []).forEach((e, i) => check(`れんしゅう${i + 1}`, e.q, e.fig));
  }
}
for (const i of issues) console.log(i.kind, i.where, i.msg);
console.log(`\n${issues.length} 件 (X=${issues.filter((i) => i.kind === "X").length} Y=${issues.filter((i) => i.kind === "Y").length})`);
process.exitCode = issues.length ? 1 : 0;
