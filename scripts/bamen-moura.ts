/**
 * ばめんの 網羅の 表(まなびのはらっぱ)
 *   npm run moura  → docs/manabi-bamen.md を 作り直す
 * 学年ごと・教科ごとに、指導要領の コードが「単元で 教えられて いるか」「いくつの 場面で 使われて いるか」を 出す。
 * めざす 姿: すべての コードが 単元で 1回以上 教えられ、2つ以上の ちがう 場面で 使われる(場面に 載せない コードは 理由を 書く)。
 */
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { courses } from "../src/lib/manabi/courses";
import { BAMEN } from "../src/lib/manabi/bamen";

const out: string[] = [
  "# ばめんの網羅の表",
  "",
  "`npm run moura` で作り直します。手で書きかえません。きまりは `docs/manabi-hensan.md` 4.7。",
  "",
  "- 単元: そのコードを教える単元の数(0 なら指導要領の抜け)",
  "- 場面: そのコードを使う場面(であう・つかう・えらぶ)。めざす姿は2つ以上",
  "",
];

const grades = [...new Set(BAMEN.map((b) => b.grade))].sort();
for (const g of grades) {
  const scenes = BAMEN.filter((b) => b.grade === g);
  out.push(`## ${g}年(場面 ${scenes.length}本: ${scenes.map((b) => b.title).join("、")})`, "");
  out.push("| 教科 | コード | 場面で使用(1つ以上) | 場面で使用(2つ以上) | 単元で未指導 |", "| --- | --- | --- | --- | --- |");
  const detail: string[] = [];
  let all = 0, one = 0, two = 0;
  for (const c of courses.filter((x) => x.grade === g && !x.extra)) {
    const codes = Object.keys(c.cs);
    const rows = codes.map((code) => {
      const taught = c.units.filter((u) => u.cs.includes(code)).length;
      const used = scenes.filter((b) => b.koma.some((k) => k.tags.includes(`${c.slug}:${code}`)));
      return { code, taught, used };
    });
    const n1 = rows.filter((r) => r.used.length >= 1).length;
    const n2 = rows.filter((r) => r.used.length >= 2).length;
    const n0 = rows.filter((r) => r.taught === 0).length;
    all += codes.length; one += n1; two += n2;
    out.push(`| ${c.subject} | ${codes.length} | ${n1} | ${n2} | ${n0} |`);
    detail.push(`### ${c.subject}`, "", "| コード | 内容 | 単元 | 場面 |", "| --- | --- | --- | --- |");
    for (const r of rows) detail.push(`| ${r.code} | ${c.cs[r.code].replace(/\|/g, "/").slice(0, 48)} | ${r.taught} | ${r.used.map((b) => b.title).join("、") || "—"} |`);
    detail.push("");
  }
  out.push(`| 合計 | ${all} | ${one} | ${two} | |`, "", ...detail);
}

writeFileSync(join(process.cwd(), "docs/manabi-bamen.md"), out.join("\n") + "\n");
console.log(`docs/manabi-bamen.md を 書きました(場面 ${BAMEN.length}本)`);
