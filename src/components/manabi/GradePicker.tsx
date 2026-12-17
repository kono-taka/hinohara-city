import Link from "next/link";
import { GRADES, gradeSummary } from "@/lib/manabi/grades";
import "./grades.css";
import GradeFlip from "./GradeFlip";
import { gk } from "@/lib/manabi/gakunen-ji";
import { bun } from "./bun";

/*
 * 「なんねんせい?」の 入口。トップの ファーストビューと 学年ページの 上に おく。
 * current を わたすと、いまの 学年に しるしが つく(タブとして つかう)。
 */
export default function GradePicker({ current, compact = false }: { current?: number; compact?: boolean }) {
  return (
    <nav className={`gr-pick${compact ? " compact" : ""}`} aria-label="がくねんを えらぶ">
      {GRADES.map((g, i) => (
        <Link
          key={g}
          href={`/manabi/nen/${g}`}
          className={`gr-tile gr-${g}${current === g ? " on" : ""}${compact ? "" : " mx-in"}`}
          style={compact ? undefined : { ["--i" as string]: i }}
          aria-current={current === g ? "page" : undefined}
        >
          <span className="n">{g}</span>
          <span className="t">{bun(gk(`${g}${compact ? "ねん" : "ねんせい"}`, g).replace(/^\d+/, ""))}</span>
          {!compact && <span className="s">{bun(gk(gradeSummary(g), g))}</span>}
        </Link>
      ))}
      <GradeFlip compact={compact} />
    </nav>
  );
}
