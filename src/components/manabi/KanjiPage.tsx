import Link from "next/link";
import { KANJI_GROUPS } from "@/lib/manabi/kanji1";
import { GRADE_COUNT, GRADE_GROUPS } from "@/lib/manabi/kanji-grades";
import KanjiBoard from "./KanjiBoard";

/* 1〜6年の かんじ一覧ページ(/manabi/kanji と /manabi/kanji/2 〜 6)の なかみ */

export type Grade = 1 | 2 | 3 | 4 | 5 | 6;
export const GRADES: Grade[] = [1, 2, 3, 4, 5, 6];
export const kanjiHref = (g: Grade) => (g === 1 ? "/manabi/kanji" : `/manabi/kanji/${g}`);

export default function KanjiPage({ grade }: { grade: Grade }) {
  const groups = grade === 1 ? KANJI_GROUPS : GRADE_GROUPS[grade];
  const n = GRADE_COUNT[grade];
  return (
    <main className="mx-s-kokugo">
      <section className="mx-hero">
        <div className="mx-hero-shape a" />
        <div className="mx-hero-shape b" />
        <div className="mx-wrap">
          <nav className="mx-crumb">
            <Link href="/manabi">まなび</Link>
            <span>›</span>
            <Link href="/manabi/kokugo1">1ねん こくご</Link>
            <span>›</span>
            <span>{grade}ねんせいの かんじ</span>
          </nav>
          <h1 className="mx-in">{grade}ねんせいの かんじ {n}じ</h1>
          <p className="mx-in" style={{ ["--i" as string]: 1 }}>
            {grade === 1 ? "なかまごとに ならべたよ。" : "おんよみの じゅんに ならべたよ。"}
            かんじを タッチすると、よみかたや かきじゅん、つかいかたが わかるよ。
          </p>
        </div>
      </section>
      <div className="mx-wrap mx-kids" style={{ paddingTop: 24, paddingBottom: 64 }}>
        <nav className="kj-tabs" aria-label="がくねん">
          {GRADES.map((g) => (
            <Link key={g} href={kanjiHref(g)} aria-current={g === grade ? "page" : undefined} className={g === grade ? "on" : ""}>
              {g}ねん<small>{GRADE_COUNT[g]}じ</small>
            </Link>
          ))}
        </nav>
        <KanjiBoard key={grade} groups={groups} grade={grade} />
        <section className="mx-sec">
          <div className="mx-adult">
            <p>
              学年別漢字配当表(小学校学習指導要領 平成29年告示、令和2年度から)の第{grade}学年の{n}字です。6学年であわせて1026字です。
              {grade === 1
                ? "1年生は80字を「読み、少しずつ書く」ことが目標です。"
                : "その学年までに習った漢字は読めるように、そして少しずつ書けるようにすることが目標です。"}
            </p>
            <h3>よりどころ</h3>
            <ul className="mn-refs">
              <li>文部科学省「小学校学習指導要領(平成29年告示)」国語 別表「学年別漢字配当表」<span>字と学年。2〜6年は配当表の順(音読みの五十音順)に並べ、音読みのはじめの行で分けています。</span></li>
              <li>
                文部科学省「<a href="https://www.mext.go.jp/a_menu/shotou/new-cs/1385768.htm" target="_blank" rel="noopener noreferrer">音訓の小・中・高等学校段階別割り振り表</a>」(平成29年3月)
                <span>読みは小学校の段階で習うものです(おんよみはカタカナ、くんよみはひらがな、送りがなはかっこ)。2〜6年で小学校の段階に読みのない「滋」「阪」は、中学校の段階の読みを載せています。</span>
              </li>
              <li>KANJIDIC2(EDRDG、CC BY-SA 4.0)<span>画数。</span></li>
              <li>
                <a href="https://kanjivg.tagaini.net/" target="_blank" rel="noopener noreferrer">KanjiVG</a>(Ulrich Apel、CC BY-SA 3.0)
                <span>かきじゅんの線。教科書の筆順と違う字がまれにあります。そのときは教科書に合わせてください。</span>
              </li>
            </ul>
            {grade !== 1 && <p>「つかいかた」の言葉の例は市が選び、読みをつけています。まだ習っていない漢字が入る言葉もあります。</p>}
          </div>
        </section>
      </div>
    </main>
  );
}
