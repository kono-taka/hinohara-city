import type { Metadata } from "next";
import Link from "next/link";
import { AdultBlock, AdultZone } from "@/components/manabi/AdultZone";
import Kaimono from "@/components/manabi/Kaimono";
import UnitEnd from "@/components/manabi/UnitEnd";
import { manabiMeta } from "@/lib/manabi/seo";
import "./kaimono.css";

export const metadata: Metadata = manabiMeta({
  title: "おかいものシミュレーション(1000円で何が買える?)",
  description: "1000円と500円で買い物をして、ものの値打ちをくらべる。おこづかいをためて高い物を買い、お年玉を銀行と会社に分けて10年すすめる。最後に、むだづかいとかしこい使い方を自分で考える、小学生向けのお金のシミュレーション。",
  path: "/manabi/kaimono",
});

/*
 * おかいもの シミュレーション(2026-12-17 たか)。中みは src/lib/manabi/kaimono.ts、画面は Kaimono.tsx。
 * 入口: お金・社会の もくじ(/manabi/okane)。ヘッダーは 学ぶ ページの 形(HeaderNav の kaimono)。
 */
export default function KaimonoPage() {
  return (
    <main className="mx-s-okane mx-kanji" data-g={4}>
      <section className="mx-hero mx-unit-hero">
        <div className="mx-hero-shape a" />
        <div className="mx-hero-shape b" />
        <div className="mx-wrap">
          <nav className="mx-crumb">
            <Link href="/manabi">まなび</Link><span>›</span>
            <Link href="/manabi/okane">おかね・しゃかい</Link><span>›</span>
            <span>おかいもの</span>
          </nav>
          <span className="mx-chip glass mx-in">めやす 4ねん〜</span>
          <h1 className="mx-in" style={{ ["--i" as string]: 1 }}>1000<ruby>円<rt>えん</rt></ruby>で、<ruby>何<rt>なに</rt></ruby>が<ruby>買<rt>か</rt></ruby>える?</h1>
        </div>
      </section>

      <div className="mx-wrap">
        <div className="mx-kids">
        <Kaimono
          end={
            <UnitEnd
              id="kaimono"
              path="/manabi/kaimono"
              label="おかいもの シミュレーション"
              hasPractice={false}
              toc="/manabi/okane"
              tocLabel="おかね・しゃかいの いちらんへ"
              next={{ href: "/manabi/okane/hoshii-to-hitsuyou", title: "ほしいと ひつよう" }}
            />
          }
        />
        </div>

        <AdultZone>
          <AdultBlock title="このページについて">
            <p>1000円と500円での買い物、おこづかいをためて買う、お年玉を銀行と会社に分けて10年すすめる、の3つを自分で動かしてから、買った物をふりかえり、「むだづかいとは」「かしこい使い方とは」を考えます。損得の正解は押しつけず、買う前に自分にきく3つの問い(ほしい物か必要な物か/1か月後もうれしいか/かわりに何が買えなくなるか)を渡します。</p>
            <p className="mx-adult-aim"><b>ねらい</b>同じお金でも使い道で値打ちが変わること、使うとほかの物をあきらめること(機会費用)、ふえる可能性があるものはへる可能性もあること(リスクとリターン)を、体験から自分の言葉にする。</p>
          </AdultBlock>
          <AdultBlock title="数字について">
            <p>値段は2026年の日本のお店のめやすを丸めたものです。「1000円はおとなが1時間くらい働いてもらうお金」は、最低賃金の全国平均(時給1,100円台)をもとにしています。銀行の利息は年0.3%(ふつう預金のめやすに近い数)、会社に出したお金の動きは、世界の株式の1年ごとの値動きの大きさを丸めたたとえで、平均すると年6%ほどふえますが、へる年もあります。どれも実際の商品や将来の値動きを示すものではありません。</p>
            <p>お金・社会の単元「あずける」「かぶと はいとう」「ほしいと ひつよう」とあわせて使うと、しくみの説明とつながります。</p>
          </AdultBlock>
        </AdultZone>
      </div>
    </main>
  );
}
