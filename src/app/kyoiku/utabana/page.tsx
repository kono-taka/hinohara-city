import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Sidebar from "@/components/Sidebar";
import PageInfo from "@/components/PageInfo";
import type { Metadata } from "next";
import { UTABANA } from "@/lib/utabana";

const TITLE = "歌の思い出を書き残す「歌バナ」";

export const metadata: Metadata = {
  title: TITLE,
  description: "昭和と平成の歌にまつわる思い出を、だれでも匿名で書き残せる場所「歌バナ」のご案内です。無料で、会員登録もいりません。",
  alternates: { canonical: UTABANA.path },
};

const text = { fontSize: 14, lineHeight: 1.9, margin: "0 0 10px" } as const;
const list = { fontSize: 14, lineHeight: 1.9, paddingLeft: 20, margin: 0 } as const;

export default function UtabanaPage() {
  return (
    <>
      <SiteHeader current="/kyoiku" />
      <div className="main-container">
        <main className="main-content">
          <div className="breadcrumb">
            <Link href="/">トップ</Link><span>›</span>
            <Link href="/kyoiku">教育・文化</Link><span>›</span>
            <span>{UTABANA.name}</span>
          </div>
          <h1 className="page-title">{TITLE}</h1>

          <div className="content-box">
            <p style={text}>
              「{UTABANA.name}」は、昭和と平成の歌にまつわる思い出を、だれでも書き残せるウェブサイトです。無料で、会員登録も本名もいりません。ほかの人が書いた思い出を読むだけでも楽しめます。
            </p>
            <a
              href={UTABANA.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: "inline-block", background: "var(--city-primary)", color: "#fff", fontSize: 16, fontWeight: "bold", padding: "12px 24px", borderRadius: 4, textDecoration: "none" }}
            >
              {UTABANA.name}を開く
            </a>
          </div>

          <h2 className="section-title">歌と一緒に、その頃の暮らしを残す</h2>
          <div className="content-box">
            <p style={text}>
              歌の題名や売れた枚数は、記録に残ります。けれども、その歌を台所で聴いていたことや、帰り道に友だちと歌ったこと、そのときの気持ちは、書いておかなければ残りません。
            </p>
            <p style={{ ...text, marginBottom: 0 }}>
              一人ひとりの思い出が集まると、その時代の人が何を大切にしていたかが見えてきます。市は、こうした思い出も地域の文化のひとつと考え、{UTABANA.name}を紹介しています。
            </p>
          </div>

          <h2 className="section-title">書き方</h2>
          <div className="content-box">
            <ol style={{ ...list, listStyle: "decimal" }}>
              <li>曲名か、生まれた年から、思い出のある歌をさがします。</li>
              <li>歌のページを開いて、思い出を書きます。</li>
              <li>「書き残す」を押すと、だれでも読めるようになります。</li>
            </ol>
            <p style={{ ...text, margin: "10px 0 0" }}>
              うろ覚えでもかまいません。何を書くか迷ったら、いつ頃、どこで聴いた歌か、そのときどう感じたかを思い出してみてください。
            </p>
          </div>

          <h2 className="section-title">書く前に知っておいてほしいこと</h2>
          <div className="content-box">
            <ul style={{ ...list, listStyle: "disc" }}>
              <li>名前や住所など、自分やほかの人がだれか分かることは書かないでください。</li>
              <li>書いた思い出は、だれでも読めます。SNSなどで紹介されることもあります。</li>
              <li>書き直しや削除は、書いたときと同じ端末の、同じブラウザからできます。</li>
              <li>18歳未満の方は、おうちの人に話してから書いてください。</li>
            </ul>
            <p style={{ ...text, margin: "10px 0 0" }}>
              くわしい決まりは、{UTABANA.name}の利用規約をご覧ください。
            </p>
          </div>

          <h2 className="section-title">運営とお問い合わせ</h2>
          <div className="content-box">
            <p style={text}>
              {UTABANA.name}は、{UTABANA.operator} がもうけを目的とせずに運営しています。使い方や、書かれた内容で困ったことは、{UTABANA.name}の「問い合わせ」から運営者へお送りください。
            </p>
            <p style={{ ...text, marginBottom: 0 }}>
              日野原市は架空のまちですが、{UTABANA.name}は実際に使えるサービスです。このホームページと{UTABANA.name}は、同じ運営者が作っています。くわしくは「<Link href="/about">このサイトについて</Link>」をご覧ください。
            </p>
          </div>

          <PageInfo department="生涯学習課" updated="令和8年12月25日" />
        </main>
        <Sidebar />
      </div>
      <SiteFooter />
    </>
  );
}
