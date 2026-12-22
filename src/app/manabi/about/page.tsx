import Link from "next/link";
import type { Metadata } from "next";
import { manabiMeta } from "@/lib/manabi/seo";
import { Illust } from "@/components/manabi/Illust";
import { characters } from "@/lib/manabi/characters";
import { UNDOU_LINKS } from "@/lib/manabi/taiken";
import { SITE_ABOUT } from "@/lib/site-about";

export const metadata: Metadata = manabiMeta({
  title: "おうちのかた・先生へ(使い方と考え方)",
  description: "まなびのはらっぱ の考え方と使い方。小学1〜6年の学習指導要領にそった、無料・登録不要・広告なしのWeb教材です。家庭学習や授業での使い方、記録の扱いを説明しています。",
  path: "/manabi/about",
});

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
            <h3>学ぶべきことは、きちんと押さえる</h3>
            <p>教科の単元は、すべて小学校学習指導要領(平成29年告示)の内容に対応させています。対応は、<Link href="/manabi/about/taiou">学年・教科ごとの対応表</Link>と、各単元の「おうちのかた・先生へ」に載せています。このほかに、お金や社会のしくみなど、市が独自に加えている学びがあります。</p>
            <h3>画面で学ぶほうが深まることに、しぼる</h3>
            <p>国語・算数・理科・社会に力を注いでいます。歌う・演奏する・絵をかく・工作をする・体を動かすといった、実際にやってこそ身につく学習は、学校やご家庭での活動にお任せしています。音楽はリズム・聞いて比べる鑑賞・楽ふの読み方、図画工作は名画を見て話す鑑賞と色や形のしくみ、体育は保健にしぼり、運動はお手本の動画の紹介にとどめています。</p>
            <ul>
              {UNDOU_LINKS.map((l) => (
                <li key={l.href}><a href={l.href} target="_blank" rel="noopener noreferrer">{l.title}</a>（{l.by}）: {l.text}</li>
              ))}
            </ul>
            <h3>丸暗記ではなく、自分で考える</h3>
            <p>各単元に、答えが一つでない「なぜ?」の問いを置いています。答えそのものより、どう考えたかを言葉にすることを大切にしています。</p>
            <h3>さわって、楽しく</h3>
            <p>Webだからできる、動かせる図やミニゲームで、自分の手で確かめながら学べるようにしています。</p>
            <h3>くらしや社会とつなげる</h3>
            <p>買い物、時間、地域の仕事など、学んだことが暮らしのどこで使われるかを、各単元で示しています。1年生には、運動会や買い物などの「ばめん」があり、習ったことを使いながら、答えが一つでない判断を選びます。</p>
          </div>
        </section>
        <section className="mx-sec" id="kimari">
          <div className="mx-sec-h"><span className="ic"><Illust name="idea" size={34} /></span><h2>一人でも進めるように</h2></div>
          <div className="mx-adult">
            <p>そばに付いていられないときも、子どもが自分で先へ進めるように作っています。はじめは<Link href="/manabi">まなびのトップ</Link>で、学びたい教科のみちか学年を選んでください。学年を選ぶと、どの教科もその学年のところから始まります。漢字やドリルへは、右上のメニューからも進めます。</p>
            <h3>新しいことは1つずつ</h3>
            <p>1つの画面に出てくる新しい言葉や考え方は、1つだけです。「つぎへ」を押して、自分の速さで進めます。</p>
            <h3>ボタンやタッチで答える</h3>
            <p>数の答えは画面の数字ボタンを押して、絵の中に答えがある問題は絵をタッチして答えます。</p>
            <h3>まちがえても大丈夫</h3>
            <p>まちがえると、ヒントと助けの図が出ます。2回まちがえたら、答えと考え方を見られます。できていない問題があっても、先へ進めます。</p>
            <h3>読むのが苦手でも大丈夫</h3>
            <p>漢字にはふりがなが付いています。問題文とふきだしは、ボタンを押すと声で読み上げます。声は、お使いの端末によって変わります。</p>
            <h3>動きや色が苦手でも使える</h3>
            <p>画面の動きが苦手な場合は、端末を「動きを減らす」設定にすると動きが止まります。正解かどうかは、色だけでなく言葉と絵でも伝えます。</p>
          </div>
        </section>
        <section className="mx-sec">
          <div className="mx-sec-h"><span className="ic"><Illust name="hinopon" size={34} /></span><h2>登場するなかま</h2></div>
          <div className="mx-adult">
            <p>市名の「日・野・原」から1字ずつとった3人が、全教科に案内役として登場します。子どもと同じ目線で問いかける「ひのぽん」と「のっぴー」、答えを教えるかわりにヒントをくれる「はら先生」です。</p>
            <ul>
              {characters.map((c) => <li key={c.name}><strong>{c.name}({c.kanji})</strong>: {c.role}。{c.text}</li>)}
            </ul>
            <p>「まなびのはらっぱ」（学びの原っぱ）という名前は、原っぱで遊ぶように、のびのびと学べる場所になってほしいという思いから付けました。「ひのはら」の「はら」もかけています。</p>
          </div>
        </section>
        <section className="mx-sec" id="unei">
          <div className="mx-sec-h"><span className="ic"><Illust name="parent" size={34} /></span><h2>日野原市と運営について</h2></div>
          <div className="mx-adult">
            <p>日野原市は架空のまちです。架空の市が子どもたちのために教材を用意したら、という形で作っています。教育委員会などの名前や連絡先は物語の設定で、実在しません。</p>
            <p>教材そのものは、どなたでも実際に使えるものとして作っています。運営は <a href={SITE_ABOUT.operatorUrl} target="_blank" rel="noopener noreferrer">{SITE_ABOUT.operator}</a> です。くわしくは<Link href="/about">このサイトについて</Link>をご覧ください。</p>
          </div>
        </section>
        <section className="mx-sec" id="anshin">
          <div className="mx-sec-h"><span className="ic"><Illust name="parent" size={34} /></span><h2>安心して使えるように</h2></div>
          <div className="mx-adult">
            <ul>
              <li>無料・登録不要です。広告はありません。</li>
              <li>名前などの個人情報は集めません。問題やゲームの答えは、お使いの端末の中だけで確かめます。</li>
              <li>「できた」「つづきから」のしるしは、お使いの端末の中と、まなびのはらっぱのサーバーに保存します。サーバーに置くのは、でたらめに作った番号と、どの単元をどこまで進めたかだけで、名前や連絡先、端末の情報は預かりません。</li>
              <li>別の端末で続きから始めるときは、メニューの「<Link href="/manabi/kiroku">きろくの かぎ</Link>」(絵4まいと数字)でつなぎます。おうちのかたは、同じページの「見守りURL」から、離れた場所でも進みぐあいを見られます。サーバーに置きたくない場合は、同じページで消せます。</li>
              <li>市内の子どもでなくても、大人でも、どなたでも使えます。</li>
              <li>学校では国の検定教科書が主な教材です。まなびは家庭学習や復習、授業の補助としてお使いください。</li>
              <li>試作版です。内容の誤りやご意見は、運営者の <a href={SITE_ABOUT.operatorUrl} target="_blank" rel="noopener noreferrer">{SITE_ABOUT.operator}</a> のサイトからお寄せください。</li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
