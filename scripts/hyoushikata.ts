/**
 * 表し方の台帳(まなびのはらっぱ)
 *
 * 単元ごとに「はじめに → ステップ1… → まとめ → れんしゅう」で、どの表し方
 * (絵・●・テープ・数の線・○のグラフ・表 など)が、どの順に出てくるかを書き出し、
 * 鉄則「新しい概念は1つずつ」に反する所を見つける。
 *
 *   npx jiti scripts/hyoushikata.ts            … 問題の一覧
 *   npm run daichou                            … docs/manabi-daichou.md を作り直す(問題があれば 終了コード 1)
 *
 * 見つけるもの
 *   A. 1つのかたまり(はじめに/ステップ/まとめ)で、新しい表し方が2つ以上 同時に出る
 *      (かたまりの中に、うつりかわりを見せる「さわって ためす図」があれば よい)
 *   B. 問題(ステップのたしかめ・れんしゅう)が、まだ見せていない表し方で 出てくる
 *   C. 「人数」「直線」など、ことばの説明より先に 問題で使っている(WORDS に登録した語)
 *   D. 前のかたまりと ちがう表し方に、橋わたし(さわって ためす図)なしで かわる。
 *      ことばで「○ 1つが 1人」のように つないでいれば よいので、目で たしかめる候補として出す
 */
import { writeFileSync } from "node:fs";
import { courses as COURSES } from "../src/lib/manabi/courses";
import type { Block, Exercise, Figure, PlayW, Unit } from "../src/lib/manabi/types";

const FIG: Record<string, string> = {
  row: "絵", take: "絵", match: "絵", groups: "絵", cups: "絵", solids: "絵", shapes: "絵",
  letters: "もじ", palette: "いろ", scale: "目もり",
  dots: "●", tenframe: "10のわく", make10: "10のわく", break10: "10のわく", array: "●のならび",
  tens: "10のまとまり", place: "位の部屋",
  bars: "テープ", tape: "テープ図",
  line: "数の線", clock: "時計", grid: "方眼", tiles: "いろ板", parts: "絵",
  table: "表", bargraph: "ぼうグラフ", frac: "分数の図", rect: "方眼", angle: "角",
  linegraph: "おれ線グラフ", lines: "2本の直線", pie: "円グラフ", band: "帯グラフ", dotplot: "ドットプロット",
};
const figRep = (f: Figure): string => {
  if (f.k === "graph") return f.pic ? "絵のグラフ" : "○のグラフ";
  if (f.k === "groups" && f.icons?.length) return "絵";
  if (f.k === "table" && f.head.some((h) => h.includes("くらい"))) return "ひっ算";
  return FIG[f.k] ?? f.k;
};
/** さわって ためす図が見せる表し方(順に うつりかわる = 橋わたし) */
const playReps = (w: PlayW): string[] => {
  switch (w.k) {
    case "graph": return [w.who ? "カード" : "絵", w.who ? "カードのグラフ" : "絵のグラフ", ...(w.dots ? ["○のグラフ"] : []), ...(w.table ? ["表"] : [])];
    case "fill": case "make10": case "break10": return ["10のわく"];
    case "hissan": case "mul": return ["ひっ算"];
    case "place": return ["位の部屋"];
    case "protractor": return ["角"];
    case "array": return ["●のならび"];
    case "frac": return ["分数の図"];
    case "deci": return ["テープ"];
    case "measure": return ["目もり"];
    case "share": return ["絵"];
    case "split": case "hide": return ["●"];
    default: return [w.k];
  }
};

/** ことばの説明より先に問題で使うと困る語(説明に使われた かたまり より後でだけ 問題に出す) */
const WORDS = ["人数", "直線", "直角", "へん", "ちょう点", "ひょう", "グラフ", "くり上がり", "くり下がり", "いくつぶん", "あまり"];
/** WORDS は 1・2年で 新しく 出る ことば。3年からは もう 習った ことばとして あつかう */
const WORDS_UNTIL = 2;

type Sec = { name: string; reps: string[]; bridge: boolean; text: string; exercises: Exercise[] };

const blockReps = (b: Block): { reps: string[]; bridge: boolean; text: string } => {
  if (b.t === "fig") return { reps: [figRep(b.fig)], bridge: false, text: b.caption ?? "" };
  if (b.t === "play") return { reps: playReps(b.w), bridge: playReps(b.w).length > 1, text: b.caption ?? "" };
  if (b.t === "eq") return { reps: ["式"], bridge: false, text: "" };
  if (b.t === "p" || b.t === "key" || b.t === "toi" || b.t === "say") return { reps: [], bridge: false, text: b.text };
  return { reps: [], bridge: false, text: "" };
};
const exReps = (e: Exercise): string[] => (e.fig ? [figRep(e.fig)] : []);

function sections(u: Unit): Sec[] {
  const out: Sec[] = [];
  const add = (name: string, blocks: Block[] = [], exercises: Exercise[] = []) => {
    const rs = blocks.map(blockReps);
    out.push({ name, reps: rs.flatMap((r) => r.reps), bridge: rs.some((r) => r.bridge), text: rs.map((r) => r.text).join(" "), exercises });
  };
  add("はじめに", u.intro);
  (u.steps ?? []).forEach((s, i) => add(`ステップ${i + 1}「${s.title.replace(/\{[^}]*\}/g, "")}」`, s.body, s.check ? [s.check] : []));
  add("まとめ", u.learn);
  add("れんしゅう", [], u.practice ?? []);
  return out;
}

type Issue = { course: string; unit: string; kind: "A" | "B" | "C" | "D"; where: string; msg: string };
const issues: Issue[] = [];
const ledger: string[] = [];

for (const c of COURSES) {
  if (c.key !== "sansu") continue;
  ledger.push(`\n## ${c.csTitle}\n`, "| 単元 | 表し方の順 |", "|---|---|");
  for (const u of c.units) {
    const seen = new Set<string>();
    const said = new Set<string>();
    const seq: string[] = [];
    let prev: string[] = [];
    for (const s of sections(u)) {
      const fresh = [...new Set(s.reps)].filter((r) => !seen.has(r));
      if (fresh.length >= 2 && !s.bridge && s.name !== "れんしゅう")
        issues.push({ course: c.slug, unit: u.slug, kind: "A", where: s.name, msg: `新しい表し方が同時に${fresh.length}つ: ${fresh.join("・")}` });
      if (fresh.length && prev.length && !s.bridge && s.name !== "れんしゅう" && !prev.some((r) => s.reps.includes(r)))
        issues.push({ course: c.slug, unit: u.slug, kind: "D", where: s.name, msg: `${[...new Set(prev)].join("・")} → ${fresh.join("・")} に かわる(つなぎを 目で たしかめる)` });
      if (s.reps.length) prev = s.reps;
      fresh.forEach((r) => seen.add(r));
      if (fresh.length) seq.push(`${s.name.replace(/「.*」/, "")}: ${fresh.join("→")}`);
      for (const w of WORDS) if (s.text.includes(w)) said.add(w);
      if (/\dつぶん/.test(s.text)) said.add("いくつぶん"); // 「4つぶん」と 数で 見せて いれば よい
      for (const e of s.exercises) {
        // 「まとめ」単元は ほかの単元の ふりかえりなので、表し方は 前の単元で 見ている
        for (const r of exReps(e)) if (!seen.has(r) && u.slug !== "matome") issues.push({ course: c.slug, unit: u.slug, kind: "B", where: s.name, msg: `問題「${e.q}」が まだ見せていない「${r}」で出る` });
        if (c.grade <= WORDS_UNTIL) for (const w of WORDS) if (e.q.includes(w) && !said.has(w)) issues.push({ course: c.slug, unit: u.slug, kind: "C", where: s.name, msg: `問題「${e.q}」が 説明前の ことば「${w}」を使う` });
      }
      // ステップの問題で使った表し方は、それ以降は見たことに
      s.exercises.forEach((e) => exReps(e).forEach((r) => seen.add(r)));
    }
    ledger.push(`| ${u.title.replace(/\{[^}]*\}/g, "")} | ${seq.join(" / ") || "(図なし)"} |`);
  }
}

if (process.argv.includes("--ledger")) {
  const head = [
    "# 表し方の台帳(自動生成)",
    "",
    "`npm run daichou` で作り直す。手で直さない。",
    "単元の中で、新しい表し方(絵・●・テープ・表・グラフ など)がどこで初めて出るかの一覧。",
    "1つのかたまりで新しい表し方は1つまで(うつりかわりを見せる、さわって ためす図があれば別)。",
  ];
  writeFileSync("docs/manabi-daichou.md", [...head, ...ledger, ""].join("\n"));
}
for (const i of issues) console.log(`${i.kind} ${i.course}/${i.unit} ${i.where}: ${i.msg}`);
console.log(`\n${issues.length} 件 (${["A", "B", "C", "D"].map((k) => `${k}=${issues.filter((i) => i.kind === k).length}`).join(" ")})`);
// D は 目で たしかめる 候補なので、A・B・C だけを まちがいと する
process.exitCode = issues.some((i) => i.kind !== "D") ? 1 : 0;
