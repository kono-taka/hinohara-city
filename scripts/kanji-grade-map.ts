import { writeFileSync } from "node:fs";
import { ALL_KANJI } from "../src/lib/manabi/kanji1";
import { GRADE_GROUPS } from "../src/lib/manabi/kanji-grades";
const rows = [ALL_KANJI.map((k) => k.c).join("")];
for (const g of [2, 3, 4, 5, 6] as const) rows.push(GRADE_GROUPS[g].flatMap((x) => x.list).map((k) => k.c).join(""));
console.log(rows.map((r) => r.length).join(","));
const out = `/*
 * 字ごとの 学年(学年別漢字配当表、1026字)。ふりがなの 出し分けに つかう。
 * kanji1.ts と kanji-grades.ts から つくった ファイル(scripts/kanji-grade-map.ts)。
 */
const ROWS = ${JSON.stringify(rows, null, 2)};

const MAP = new Map<string, number>();
ROWS.forEach((r, i) => { for (const c of r) MAP.set(c, i + 1); });

/** 字を ならう 学年(1〜6)。表に ない 字は 7。 */
export function kanjiGrade(c: string): number {
  return MAP.get(c) ?? 7;
}

/** ことばの なかで いちばん あとに ならう 字の 学年。漢字が なければ 0。 */
export function wordGrade(w: string): number {
  let g = 0;
  for (const c of w) if (/\\p{Script=Han}/u.test(c)) g = Math.max(g, kanjiGrade(c));
  return g;
}
`;
writeFileSync("src/lib/manabi/kanji-grade-map.ts", out);
