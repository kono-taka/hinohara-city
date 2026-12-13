import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdultBlock, AdultZone } from "@/components/manabi/AdultZone";
import DrillBoard from "@/components/manabi/Drill";
import { bun } from "@/components/manabi/bun";
import { KANJI_GROUPS, type Kanji } from "@/lib/manabi/kanji1";
import { GRADE_GROUPS } from "@/lib/manabi/kanji-grades";
import { GRADES, isGrade, type Grade } from "@/lib/manabi/grades";

/* れんしゅうドリル(/manabi/drill/1〜6)。計算は1〜3年、漢字は1〜6年 */

export const dynamicParams = false;

export function generateStaticParams() {
  return GRADES.map((g) => ({ g: String(g) }));
}

type Params = Promise<{ g: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const g = Number((await params).g);
  if (!isGrade(g)) return {};
  return {
    title: `${g}ねんせいの ドリル`,
    description: `小学${g}年生の計算ドリルと漢字ドリル。1回10問、まちがえた問題はあとでもう一度出ます。記録はこの端末の中だけに残ります。`,
  };
}

const listOf = (g: Grade): Kanji[] => (g === 1 ? KANJI_GROUPS : GRADE_GROUPS[g]).flatMap((x) => x.list);

export default async function DrillPage({ params }: { params: Params }) {
  const n = Number((await params).g);
  if (!isGrade(n)) notFound();
  const g: Grade = n;
  const kanji = listOf(g);
  const known = GRADES.filter((x) => x <= g)
    .flatMap((x) => listOf(x).map((k) => k.c))
    .join("");

  return (
    <main className={`mx-s-sansu${g >= 3 ? " mx-kanji" : ""}`}>
      <section className="mx-hero">
        <div className="mx-hero-shape a" />
        <div className="mx-hero-shape b" />
        <div className="mx-wrap">
          <nav className="mx-crumb">
            <Link href="/manabi">まなび</Link>
            <span>›</span>
            <Link href={`/manabi/nen/${g}`}>{g}ねんせい</Link>
            <span>›</span>
            <span>ドリル</span>
          </nav>
          <h1 className="mx-in">{g}ねんせいの ドリル</h1>
          <p className="mx-in" style={{ ["--i" as string]: 1 }}>
            {bun(g <= 2 ? "1回{かい} 10もん。まちがえた もんだいは、あとで もう 一度{いちど} 出{で}るよ。" : "1回{かい}10問{もん}。まちがえた問題{もんだい}は、あとでもう一度{いちど}出{で}るよ。")}
          </p>
          <nav className="dr-tabs" aria-label="がくねん">
            {GRADES.map((x) => (
              <Link key={x} href={`/manabi/drill/${x}`} className={x === g ? "on" : ""} aria-current={x === g ? "page" : undefined}>
                {x}ねん
              </Link>
            ))}
          </nav>
        </div>
      </section>
      <div className="mx-wrap mx-kids" style={{ paddingBottom: 64 }}>
        <DrillBoard g={g} kanji={kanji} known={known} />
        <AdultZone>
          <AdultBlock title="このドリルについて">
            <p>
              授業で学んだ計算と漢字を、くり返し練習するためのページです。1回は10問で、数分で終わります。
              問題は毎回その場で作るので、何度でも新しい問題に取り組めます。
            </p>
            <ul>
              <li>まちがえた計算は、その場でもう1回答えられます。2回目もちがったときは答えを見せ、その回の最後にもう一度出します。</li>
              <li>まちがえた問題は記録しておき、次の回で先に出します。1回で正しく答えられたら、記録から外します。</li>
              <li>1回終えるごとにスタンプが1つたまります。毎日続けないと消える記録や、ほかの子との順位はつくっていません。</li>
              <li>計算は、全問1回で正しく答えた回のかかった時間を「ベスト」として残します。くらべる相手は、その子自身だけです。</li>
              <li>続けて3回終えると、ひのぽんが休むように声をかけます。</li>
            </ul>
            <p>記録はこの端末のブラウザの中だけに残り、市やほかのところには送りません。漢字の「かき」の記録は、漢字一覧の「おぼえた」しるしと共通です。</p>
          </AdultBlock>
          <AdultBlock title="問題の範囲">
            <p>
              計算は小学校学習指導要領(平成29年告示)算数の各学年の内容から出しています。1年はたし算・ひき算(10まで、くり上がり・くり下がり)、2年は2けたのたし算・ひき算とかけ算九九、3年は3けたのたし算・ひき算、わり算(あまりなし・あまりあり)、2けた×1けたのかけ算です。4〜6年の計算は準備しています。
            </p>
            <p>
              漢字は学年別漢字配当表のその学年の字です。読みの問題に出す言葉は、その学年までに習う漢字だけでできたものにしています。字の形と部首は<Link href={g === 1 ? "/manabi/kanji" : `/manabi/kanji/${g}`}>{g}年生の漢字一覧</Link>で確かめられます。
            </p>
          </AdultBlock>
          <AdultBlock title="参考にしたもの">
            <p>子ども向けの学習アプリの仕組みのうち、学ぶ中身から気がそれないものを選んで取り入れました。名前・キャラクター・絵・文言は使っていません。</p>
            <ul className="mn-refs">
              <li>
                <a href="https://apps.apple.com/jp/app/id1581994395" target="_blank" rel="noopener noreferrer">小学生手書き計算ドリル</a>・
                <a href="https://apps.apple.com/jp/app/id492090392" target="_blank" rel="noopener noreferrer">小学生手書き漢字ドリル1026</a>
                <span>学年・分野ごとのメニュー、1回5問の短い出題、満点のしるし。ここでは1回10問、スタンプにしています。</span>
              </li>
              <li>
                Yu-kai Chou「<a href="https://yukaichou.com/gamification-examples/top-ten-learning-games-kids/" target="_blank" rel="noopener noreferrer">Top 10 Learning Games for Kids</a>」
                <span>Duolingo・Khan Academy Kids・Prodigy などの仕組みの整理。進み具合が見える道のり、正解の手ごたえ、その子に合わせた出し直しを取り入れました。連続日数・ライフ・ランキングは取り入れていません。</span>
              </li>
              <li>
                Screenwise「<a href="https://screenwiseapp.com/guides/when-learning-apps-become-about-winning" target="_blank" rel="noopener noreferrer">When learning apps become about winning</a>」
                <span>連続日数を失う不安や順位争いが、学ぶことより勝つことに気持ちを向けてしまうという指摘です。ごほうびは小さく、中身と結びつけています。</span>
              </li>
              <li>
                Roediger, H. L. &amp; Karpicke, J. D. (2006). <a href="https://pubmed.ncbi.nlm.nih.gov/16507066/" target="_blank" rel="noopener noreferrer">Test-enhanced learning</a>. Psychological Science, 17(3).
                <span>思い出す練習のほうが、読み返すより長く覚えていられるという研究です。まちがえた問題を時間をおいて出し直すのはこのためです。</span>
              </li>
            </ul>
          </AdultBlock>
        </AdultZone>
      </div>
    </main>
  );
}
