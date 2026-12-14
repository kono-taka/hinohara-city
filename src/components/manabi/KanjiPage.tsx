import Link from "next/link";
import { bun } from "./bun";
import { AdultBlock, AdultZone } from "./AdultZone";
import { KANJI_GROUPS, type Kanji } from "@/lib/manabi/kanji1";
import { GRADE_COUNT, GRADE_GROUPS } from "@/lib/manabi/kanji-grades";
import { PARTS, type Part } from "@/lib/manabi/kanji-parts";
import { RADICALS, radicalOf, type Radical } from "@/lib/manabi/kanji-radicals";
import KanjiBoard, { type Board } from "./KanjiBoard";
import { gk } from "@/lib/manabi/gakunen-ji";

/* 1〜6年の かんじ一覧ページ(/manabi/kanji と /manabi/kanji/2 〜 6)の なかみ */

export type Grade = 1 | 2 | 3 | 4 | 5 | 6;
export const GRADES: Grade[] = [1, 2, 3, 4, 5, 6];
export const kanjiHref = (g: Grade) => (g === 1 ? "/manabi/kanji" : `/manabi/kanji/${g}`);

const listOf = (g: Grade): Kanji[] => (g === 1 ? KANJI_GROUPS : GRADE_GROUPS[g]).flatMap((x) => x.list);

/**
 * がくねんの 字と、なかま(同じ 部首)の 字を まとめる。
 * 1年は ものの なかま(かず・しぜん…)で、2年からは 部首の なかまで ならべる。
 * 同じ 部首が 3字 いじょう ある ものを 大きい じゅんに、のこりは「そのほか」。
 */
function board(grade: Grade): Board {
  const list = listOf(grade);
  const parts: Record<string, [Part[], string]> = {};
  for (const k of list) if (PARTS[k.c]) parts[k.c] = PARTS[k.c];
  const rad = (c: string) => (PARTS[c] ? radicalOf(PARTS[c][0]) : null);

  const nakama: Record<string, [string, number][]> = {};
  for (const g of GRADES.filter((x) => x <= grade))
    for (const k of listOf(g)) {
      const r = rad(k.c);
      if (r) (nakama[r] ??= []).push([k.c, g]);
    }
  const used = new Set(list.map((k) => rad(k.c)).filter((r): r is string => !!r));
  for (const r of Object.keys(nakama)) if (!used.has(r) || nakama[r].length < 2) delete nakama[r];
  const radicals: Record<string, Radical> = {};
  for (const r of used) radicals[r] = RADICALS[r];

  if (grade === 1) return { groups: KANJI_GROUPS, parts, nakama, radicals };

  const by = new Map<string, Kanji[]>();
  const rest: Kanji[] = [];
  for (const k of list) {
    const r = rad(k.c);
    if (r) by.set(r, [...(by.get(r) ?? []), k]);
    else rest.push(k);
  }
  const big = [...by.entries()].filter(([, l]) => l.length >= 3).sort((a, b) => b[1].length - a[1].length);
  for (const [, l] of [...by.entries()].filter(([, l]) => l.length < 3)) rest.push(...l);
  rest.sort((a, b) => a.n - b.n);
  const groups = [
    ...big.map(([r, l]) => ({ name: `${RADICALS[r].mean.split("・")[0]}の なかま`, lead: grade >= 3 ? RADICALS[r].name : `${RADICALS[r].mean}に かんけいする`, mark: r, list: l })),
    { name: "そのほか", lead: "かくすうの すくない じゅん", list: rest },
  ];
  return { groups, parts, nakama, radicals };
}

export default function KanjiPage({ grade }: { grade: Grade }) {
  const data = board(grade);
  const n = GRADE_COUNT[grade];
  return (
    <main className="mx-s-kokugo" data-g={grade}>
      <section className="mx-hero">
        <div className="mx-hero-shape a" />
        <div className="mx-hero-shape b" />
        <div className="mx-wrap">
          <nav className="mx-crumb">
            <Link href="/manabi">まなび</Link>
            <span>›</span>
            <Link href={`/manabi/nen/${grade}`}>{bun(gk(`${grade}ねんせい`, grade))}</Link>
            <span>›</span>
            <span>{bun(gk("かんじ", grade))}</span>
          </nav>
          <h1 className="mx-in">{bun(gk(`${grade}ねんせいの かんじ`, grade))} {n}じ</h1>
          <p className="mx-in" style={{ ["--i" as string]: 1 }}>
            {grade === 1
              ? "なかまごとに ならべたよ。かんじを タッチして、みる・わける・かく の じゅんに ためそう。"
              : grade === 2
                ? "おなじ ぶぶんを もつ なかまごとに ならべたよ。かんじを タッチして、みる・わける・かく の じゅんに ためそう。"
                : bun("同{おな}じ部首{ぶしゅ}をもつ字{じ}ごとにならべたよ。漢字{かんじ}をタッチして、「みる・わける・かく」の順{じゅん}にためそう。")}
          </p>
        </div>
      </section>
      <div className="mx-wrap mx-kids" style={{ paddingTop: 24, paddingBottom: 64 }}>
        <nav className="kj-tabs mx-run-hide" aria-label="がくねん">
          {GRADES.map((g) => (
            <Link key={g} href={kanjiHref(g)} aria-current={g === grade ? "page" : undefined} className={g === grade ? "on" : ""}>
              {bun(gk(`${g}ねん`, grade))}<small>{GRADE_COUNT[g]}じ</small>
            </Link>
          ))}
        </nav>
        <KanjiBoard key={grade} grade={grade} {...data} />
        <AdultZone>
          <AdultBlock title="この漢字一覧について">
            <p>
              学年別漢字配当表(小学校学習指導要領 平成29年告示、令和2年度から)の第{grade}学年の{n}字です。6学年であわせて1026字です。
              {grade === 1
                ? "1年生は80字を「読み、少しずつ書く」ことが目標です。"
                : "その学年までに習った漢字は読めるように、そして少しずつ書けるようにすることが目標です。"}
            </p>
          </AdultBlock>
          <AdultBlock title="よりどころ">
            <ul className="mn-refs">
              <li>文部科学省「小学校学習指導要領(平成29年告示)」国語 別表「学年別漢字配当表」<span>字と学年。2〜6年は同じ部首をもつ字ごとにまとめています(3字以上ある部首。のこりは画数順に「そのほか」)。</span></li>
              <li>
                文部科学省「<a href="https://www.mext.go.jp/a_menu/shotou/new-cs/1385768.htm" target="_blank" rel="noopener noreferrer">音訓の小・中・高等学校段階別割り振り表</a>」(平成29年3月)
                <span>読みは小学校の段階で習うものです(おんよみはカタカナ、くんよみはひらがな、送りがなはかっこ)。2〜6年で小学校の段階に読みのない「滋」「阪」は、中学校の段階の読みを載せています。</span>
              </li>
              <li>KANJIDIC2(EDRDG、CC BY-SA 4.0)<span>画数。</span></li>
              <li>文部科学省「小学校学習指導要領(平成29年告示)」国語〔第3学年及び第4学年〕〔知識及び技能〕<span>「漢字が、へんやつくりなどから構成されていることについて理解すること」。部首の名前は3年生から出しています。</span></li>
              <li>
                Shu, H. &amp; Anderson, R. C. (1997). <a href="https://experts.illinois.edu/en/publications/role-of-radical-awareness-in-the-character-and-word-acquisition-o/" target="_blank" rel="noopener noreferrer">Role of radical awareness in the character and word acquisition of Chinese children</a>. Reading Research Quarterly, 32(1).
                <span>部首が意味を表すと気づいている子どもほど、知らない字の意味を推しはかりやすいという研究です。丸暗記にせず、「わける」で部品と意味・音を見せ、同じ部首の「なかま」をまとめて見せています。</span>
              </li>
              <li>
                Roediger, H. L. &amp; Karpicke, J. D. (2006). <a href="https://pubmed.ncbi.nlm.nih.gov/16507066/" target="_blank" rel="noopener noreferrer">Test-enhanced learning: Taking memory tests improves long-term retention</a>. Psychological Science, 17(3).
                <span>読み返すより、思い出す練習のほうが長く覚えていられるという研究です。「おもいだす れんしゅう」は、言葉の中の字を思い出して選びます。まちがえた字やまだの字から先に出します。記録はこの端末の中だけに残ります。</span>
              </li>
              <li>
                <a href="https://kanjivg.tagaini.net/" target="_blank" rel="noopener noreferrer">KanjiVG</a>(Ulrich Apel、CC BY-SA 3.0)
                <span>かきじゅんの線と、字を形づくる部品(部首・音を表す部分)。教科書の筆順と違う字がまれにあります。そのときは教科書に合わせてください。「わける」の音を表す部分は、その字と同じ音読みをもつときだけ示しています。</span>
              </li>
            </ul>
            {grade !== 1 && <p>「つかう ことば」の言葉の例は市が選び、読みをつけています。まだ習っていない漢字が入る言葉もあります。</p>}
          </AdultBlock>
        </AdultZone>
      </div>
    </main>
  );
}
