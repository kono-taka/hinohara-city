import Link from "next/link";
import type { Metadata } from "next";
import { Illust } from "@/components/manabi/Illust";
import { characters } from "@/lib/manabi/characters";

export const metadata: Metadata = {
  title: "おうちのかた・先生へ",
  description: "まなびのはらっぱ の考え方と使い方。学習指導要領にそった、無料・登録不要・広告なしの副教材です。",
};

export default function AboutPage() {
  return (
    <main className="mx-otona">
      <section className="mx-hero mx-s-seikatsu">
        <div className="mx-hero-shape a" />
        <div className="mx-hero-shape b" />
        <div className="mx-wrap">
          <nav className="mx-crumb"><Link href="/manabi">まなび</Link><span>›</span><span>おうちのかた・先生へ</span></nav>
          <h1 className="mx-in">おうちのかた・先生へ</h1>
          <p>「まなびのはらっぱ」は、日野原市が無料で公開するWeb教科書です。学校の教科書と並べて使う副教材として作っています。</p>
        </div>
      </section>
      <div className="mx-wrap" style={{ maxWidth: 820 }}>
        <section className="mx-sec">
          <div className="mx-sec-h"><span className="ic"><Illust name="book" size={34} /></span><h2>大切にしていること</h2></div>
          <div className="mx-adult">
            <h3>名前について</h3>
            <p>「まなびのはらっぱ」は、子どもたちが原っぱで遊ぶように、のびのびと学べる場所になってほしいという思いから名付けました。「ひのはら」の「はら」と、「ひのはらっぱ」の響きもかけています。</p>
            <h3>学ぶべきことは、きちんと押さえる</h3>
            <p>小学校学習指導要領(平成29年告示)の内容に、すべての単元を対応させています。対応は各教科のもくじページと、各単元の「おうちのかた・先生へ」に載せています。</p>
            <h3>丸暗記ではなく、自分で考える</h3>
            <p>各単元に、答えが一つでない「なぜ?」の問いを置いています。答えそのものより、どう考えたかを言葉にすることを大切にしています。</p>
            <h3>さわって、楽しく</h3>
            <p>Webだからできる、動かせる図やミニゲームで、自分の手で確かめながら学べるようにしています。</p>
            <h3>くらしや社会とつなげる</h3>
            <p>買い物、時間、地域の仕事など、学んだことが暮らしのどこで使われるかを、各単元で示しています。</p>
          </div>
        </section>
        <section className="mx-sec" id="kimari">
          <div className="mx-sec-h"><span className="ic"><Illust name="idea" size={34} /></span><h2>画面とことばの決まり</h2></div>
          <div className="mx-adult">
            <p>子どもが一人でも迷わずに進めるように、すべての単元を同じ決まりで作っています。</p>
            <h3>新しいことは1つずつ</h3>
            <p>1つの画面で出す新しい言葉・記号・操作・考え方は1つだけです。ステップは1つずつ表示し、「つぎへ」で進みます。</p>
            <h3>押せるものは、見てわかる</h3>
            <p>押せるものには、ふちと厚みを付けています。数の答えは画面の数字ボタンで入れ、絵の中に答えがある問題は絵をタッチして答えます。</p>
            <h3>まちがいを責めない</h3>
            <p>まちがえたときは、ヒントと助けの図が出ます。2回まちがえると、答えと考え方を見られます。先のステップや問題へは、できていなくても進めます。</p>
            <h3>読むのが苦手でも進められる</h3>
            <p>漢字にはふりがなを付け、問題文とふきだしには読み上げのボタンがあります。読み上げは端末に入っている声を使います。</p>
            <h3>動きと色</h3>
            <p>端末で「視差効果を減らす」などの設定をしているときは、動きを止めます。正解・不正解は色だけでなく、言葉と絵でも伝えます。</p>
          </div>
        </section>
        <section className="mx-sec">
          <div className="mx-sec-h"><span className="ic"><Illust name="hinopon" size={34} /></span><h2>登場するなかま</h2></div>
          <div className="mx-adult">
            <p>市名の「日・野・原」から1字ずつとった3人が、全教科に案内役として登場します。子どもと同じ目線で問いかける「ひのぽん」と「のっぴー」、答えを教えるかわりにヒントをくれる「はら先生」です。</p>
            <ul>
              {characters.map((c) => <li key={c.name}><strong>{c.name}({c.kanji})</strong>: {c.role}。{c.text}</li>)}
            </ul>
          </div>
        </section>
        <section className="mx-sec">
          <div className="mx-sec-h"><span className="ic"><Illust name="parent" size={34} /></span><h2>安心して使えるように</h2></div>
          <div className="mx-adult">
            <ul>
              <li>無料・登録不要です。広告はありません。</li>
              <li>名前などの個人情報は集めません。問題やゲームの答えは、お使いの端末の中だけで確かめます。</li>
              <li>「できた」「つづきから」のしるしは、お使いの端末の中だけに保存しています。市には送られません。別の端末やブラウザには引き継がれず、ブラウザの履歴やサイトデータを消すと消えます。</li>
              <li>市内の子どもでなくても、大人でも、どなたでも使えます。</li>
              <li>学校では国の検定教科書が主な教材です。まなびは家庭学習や復習、授業の補助としてお使いください。</li>
              <li>試作版です。内容の誤りやご意見は、日野原市教育委員会 学校教育課(電話 0100-88-1140)へお寄せください。</li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
