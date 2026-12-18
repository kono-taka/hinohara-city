import type { Metadata } from "next";
import Link from "next/link";
import { manabiMeta } from "@/lib/manabi/seo";
import { AdultBlock, AdultZone } from "@/components/manabi/AdultZone";
import MojiBoard from "@/components/manabi/Moji";
import { bun } from "@/components/manabi/bun";

/* ひらがな ドリル(/manabi/moji)。読めなくても すすめる ひらがなの ドリル(こくご1年)。しくみは src/lib/manabi/moji.ts */

export const metadata: Metadata = manabiMeta({
  title: "ひらがな ドリル(小学1年 国語)",
  description: "まだ字が読めない子も、声と絵とタッチで進めるひらがなの練習。聞いて字を選ぶ、絵を見て字を並べる、なぞって書く。1回10問ほど、無料・登録不要で、記録はこの端末の中だけに残ります。",
  path: "/manabi/moji",
});

export default function MojiPage() {
  return (
    <main className="mx-s-kokugo" data-g={1}>
      <section className="mx-hero">
        <div className="mx-hero-shape a" />
        <div className="mx-hero-shape b" />
        <div className="mx-wrap">
          <nav className="mx-crumb">
            <Link href="/manabi">まなび</Link>
            <span>›</span>
            <Link href="/manabi/nen/1">{bun("1ねんせい")}</Link>
            <span>›</span>
            <span>ひらがな ドリル</span>
          </nav>
          <h1 className="mx-in">ひらがな ドリル</h1>
        </div>
      </section>
      <div className="mx-wrap mx-kids" style={{ paddingBottom: 64 }}>
        <MojiBoard />
        <AdultZone>
          <AdultBlock>
            <p>
              ひらがなを、まだ字が読めない子でも一人で進められる練習です。問題は声で読み上げ、答えは字や絵をタッチして選びます。字の説明は書かず、聞く・見る・並べる・なぞるをくり返して覚えます。
            </p>
            <p>
              50音の1行ずつ進み、それまでに習った字だけで問題を作ります。まちがえた問題は、その回の最後と次の回にもう一度出ます。記録はこの端末の中だけに残ります。
            </p>
            <details className="dr-more">
              <summary>くわしく</summary>
              <p>
                小学校学習指導要領(平成29年告示)国語〔第1学年及び第2学年〕の「平仮名を読み、書くこと」(知識及び技能(1)ウ)と、書写の「筆順に従って丁寧に書くこと」((3)ウ)にあたります。なぞる練習の筆順は KanjiVG(Ulrich Apel、CC BY-SA 3.0)を使っています。読み上げは端末に入っている声を使い、声はどこにも送りません。
              </p>
              <p>
                画面でなぞるだけでなく、ますの大きなノートに鉛筆で書く練習も、おうちで一緒にしてください。
              </p>
            </details>
          </AdultBlock>
        </AdultZone>
      </div>
    </main>
  );
}
