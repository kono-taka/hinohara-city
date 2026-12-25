import Link from "next/link";
import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { SITE_ABOUT } from "@/lib/site-about";
import { UTABANA } from "@/lib/utabana";

export const metadata: Metadata = {
  title: "このサイトについて(日野原市は架空のまちです)",
  description: "日野原市は架空のまちです。このサイトは HINOHARAHIRO が運営しています。ひのはらコモンズのツールと、まなびのはらっぱの教材は、どなたでも実際にお使いいただけます。",
  alternates: { canonical: "/about" },
};

export default function AboutSitePage() {
  return (
    <>
      <SiteHeader current="/" />
      <div className="main-container">
        <main className="main-content">
          <div className="breadcrumb">
            <Link href="/">トップ</Link><span>›</span><span>このサイトについて</span>
          </div>
          <h1 className="page-title">このサイトについて</h1>

          <div className="content-box">
            <h2 className="section-title">日野原市は架空のまちです</h2>
            <p>日野原市は、実在しないまちです。このサイトは、架空の市が市民のために公共サービスを用意したら、という形で作っている取り組みです。市の行政として話す書き方は、その物語の一部です。</p>
            <p>住所・電話番号・メールアドレス・市の部署・施設・行事・お知らせなどは、物語の設定です。実在の役所や施設とは関係がありません。掲載している電話番号やメールアドレスには、連絡しないでください。</p>
          </div>

          <div className="content-box">
            <h2 className="section-title">ツールと教材、歌バナは、実際に使えます</h2>
            <p>次の3つは、物語の中の飾りではなく、どなたでも実際に使えるものとして作っています。どれも無料で、登録は要りません。広告もありません。</p>
            <ul style={{ paddingLeft: 18, lineHeight: 1.9 }}>
              <li><Link href="/commons">ひのはらコモンズ</Link>: 手取りや年収の壁などのお金の計算、請求書づくり、写真やPDFの加工に使える道具です。入力した内容や写真は、お使いの端末の中で処理し、外には送りません。</li>
              <li><Link href="/manabi">まなびのはらっぱ</Link>: 小学1〜6年の学習指導要領にそったWeb教材です。子どもが一人でも進められるように作っています。</li>
              <li><Link href={UTABANA.path}>{UTABANA.name}</Link>: 昭和と平成の歌にまつわる思い出を、匿名で書き残せるウェブサイトです。書いた内容は{UTABANA.name}に保存され、だれでも読めます。</li>
            </ul>
            <p>税や社会保険の計算は、公的な資料をもとに年度ごとに確かめていますが、目安としてお使いください。大切な手続きの前には、勤務先・税務署・お住まいの市区町村などの実際の窓口でお確かめください。</p>
          </div>

          <div className="content-box">
            <h2 className="section-title">運営</h2>
            <p>このサイトは <a href={SITE_ABOUT.operatorUrl} target="_blank" rel="noopener noreferrer">{SITE_ABOUT.operator}</a> が運営しています。内容の誤りやご意見は、運営者のサイトからお寄せください。</p>
          </div>
        </main>
      </div>
      <SiteFooter />
    </>
  );
}
