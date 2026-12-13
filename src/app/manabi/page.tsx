import Link from "next/link";
import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import PageInfo from "@/components/PageInfo";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { sansu1 } from "@/lib/manabi/sansu1";
import "./manabi.css";

export const metadata: Metadata = {
  title: "ひのはら まなび（だれでも学べるWeb教科書）",
  description:
    "日野原市が公開する、だれでも無料・登録不要で学べるWeb教科書です。小学校学習指導要領にそった単元を、1年生から順に公開しています。",
};

const subjects = ["こくご", "さんすう", "せいかつ", "おんがく", "ずがこうさく", "たいいく", "どうとく"];

export default function ManabiPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "トップ", href: "/" }, { name: "教育・文化", href: "/kyoiku" }, { name: "ひのはら まなび" }]} />
      <SiteHeader current="/kyoiku" />
      <div className="main-container">
        <main className="main-content mn" style={{ maxWidth: "100%" }}>
          <div className="breadcrumb">
            <Link href="/">トップ</Link><span>›</span>
            <Link href="/kyoiku">教育・文化</Link><span>›</span>
            <span>ひのはら まなび</span>
          </div>
          <h1 className="page-title">ひのはら まなび <span style={{ fontSize: 15, fontWeight: "normal" }}>だれでも学べるWeb教科書</span></h1>
          <p><span className="mn-badge trial">試作版</span>令和8年12月 公開開始</p>

          <div className="content-box" style={{ borderLeft: "4px solid #1a6e5a", background: "#e7f2ee66" }}>
            <p className="mn-lead" style={{ margin: 0 }}>
              日野原市は、学校という建物の中だけでなく、だれでも・どこからでも学べる教育をめざしています。
              「ひのはら まなび」は、市がつくって公開するWeb教科書です。
              学習指導要領で学ぶべきことはきちんと押さえたうえで、さわって試せる図やミニゲーム、
              「なぜ？」を考える問い、くらしとのつながりを入れて、楽しく自分で考えながら学べる副教材にしています。
              図書館の本と同じように、だれでも自由に使えます。
            </p>
            <ul className="mn-lead" style={{ margin: "8px 0 0", paddingLeft: 20 }}>
              <li>無料・登録不要で、広告もありません。市内の子どもでなくても、大人でも使えます。</li>
              <li>小学校学習指導要領（平成29年告示）にそって単元を組んでいます。</li>
              <li>名前などの個人情報は集めません。れんしゅう問題やゲームの答えは、お使いの端末の中だけで確かめます。</li>
              <li>試作版です。学校では国の検定教科書が主な教材で、このページは家庭学習や復習の補助としてお使いください。</li>
            </ul>
          </div>

          <h2 className="section-title">1ねんせい</h2>
          <table className="mn-table">
            <thead><tr><th>きょうか</th><th>じょうきょう</th></tr></thead>
            <tbody>
              {subjects.map((s) => (
                <tr key={s}>
                  <td style={{ fontSize: 16 }}>{s}</td>
                  <td>
                    {s === sansu1.subjectKana ? (
                      <Link href="/manabi/sansu1" style={{ fontWeight: "bold" }}>
                        ひらく（{sansu1.units.length}たんげん）→
                      </Link>
                    ) : (
                      <span style={{ color: "#888" }}>じゅんびちゅう</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p style={{ fontSize: 12.5, color: "#666", lineHeight: 1.8 }}>
            2年生から6年生の教科書と、日野原市独自の学び（お金と世の中のしくみ・考える力・つくる力）は順次公開します。
            内容の誤りやご意見は、ページ下の「このページの情報は役に立ちましたか？」からお寄せください。
          </p>

          <PageInfo department="教育委員会 学校教育課" tel="0100-88-1140" updated="令和8年12月13日" />
        </main>
      </div>
      <SiteFooter />
    </>
  );
}
