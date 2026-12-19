import type { Metadata } from "next";
import Link from "next/link";
import { manabiMeta } from "@/lib/manabi/seo";
import { AdultBlock, AdultZone } from "@/components/manabi/AdultZone";
import YomuBoard from "@/components/manabi/Yomu";
import { bun } from "@/components/manabi/bun";

/* ことばで あそぼう(/manabi/moji)。ひらがなの ことばが 読めるように なる ミニゲーム(こくご1年)。しくみと 根拠は src/lib/manabi/yomu.ts */

export const metadata: Metadata = manabiMeta({
  title: "ことばで あそぼう(小学1年 国語・ひらがなを読む)",
  description:
    "ひらがなのことばが読めるようになるミニゲーム。絵に合うことば・ことばのかくれんぼ・しりとり・音の数・小さい「っ」の聞き分け・1分チャレンジ。無料・登録不要で、記録はこの端末の中だけに残ります。",
  path: "/manabi/moji",
});

export default function MojiPage() {
  return (
    <main className="mx-s-kokugo" data-g={1}>
      <section className="mx-hero mx-run-hide">
        <div className="mx-hero-shape a" />
        <div className="mx-hero-shape b" />
        <div className="mx-wrap">
          <nav className="mx-crumb">
            <Link href="/manabi">まなび</Link>
            <span>›</span>
            <Link href="/manabi/nen/1">{bun("1ねんせい")}</Link>
            <span>›</span>
            <span>ことばで あそぼう</span>
          </nav>
          <h1 className="mx-in">ことばで あそぼう</h1>
        </div>
      </section>
      <div className="mx-wrap mx-kids" style={{ paddingBottom: 64 }}>
        <YomuBoard />
        <div className="mx-run-hide">
          <AdultZone>
            <AdultBlock>
              <p>
                ひらがなのことばを読めるようになるためのミニゲームです。問題文は字で出さず声で伝えるので、まだ字が読めない子も一人で遊べます。1つのゲームは1〜2分です。書く練習は、ますの大きなノートに鉛筆で、おうちで一緒にしてください。
              </p>
              <p>
                はじめは「1ぷん
                よめるかな」で、1分間に絵に合うことばをいくつ選べるかをはかります。少ない子には音の数をあてる遊びから、読める子にはことばのかくれんぼ・小さい「っ」やのばす音の聞き分け・ことばのくぎりをすすめます。まちがえた問題は、次に遊ぶときに先に出ます。記録はこの端末の中だけに残ります。
              </p>
              <details className="dr-more">
                <summary>くわしく(つくりの根拠)</summary>
                <p>
                  年長児は清音46字のうち平均43字を読め、6割は全部読めます。そのため1字ずつ教えるのではなく、ことばを読む遊びにしました。字が読めない子は、ことばを音に分けたり、はじめの音を取り出したりする力が育っていないことが多いため、音の数をあてる遊びを入れています。1年生がつまずきやすい小さい「っ」・のばす音・小さい「ゃゅょ」は、学校で使われている多層指導モデルMIMにならって、音を●で見せて聞き分けます。「1ぷん
                  よめるかな」と「くぎって」は、MIMの1分間のテストと同じ形です。ことばのかくれんぼの力は、ことばを読む速さとつながるという研究があります。
                </p>
                <p>
                  小学校学習指導要領(平成29年告示)国語〔第1学年及び第2学年〕の「平仮名を読むこと」「長音、拗音、促音、撥音などの表記」「音節と文字との関係」「長く親しまれている言葉遊び」にあたります。声は録音した音声ファイルを使い、どこにも送りません。
                </p>
              </details>
            </AdultBlock>
          </AdultZone>
        </div>
      </div>
    </main>
  );
}
