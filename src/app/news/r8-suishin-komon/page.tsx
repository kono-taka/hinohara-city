import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Sidebar from "@/components/Sidebar";
import PageInfo from "@/components/PageInfo";
import type { Metadata } from "next";
import { ADVISOR, ADVISOR_TOOLS } from "@/lib/advisor";

const TITLE = `${ADVISOR.shortTitle}に ${ADVISOR.name} を招きました`;

export const metadata: Metadata = {
  title: TITLE,
  description: `日野原市は、市の無料ツール（公共SaaS）の監修を担う${ADVISOR.title}として、${ADVISOR.name} を招きました。`,
};

export default function Page() {
  return (
    <>
      <SiteHeader />
      <div className="main-container">
        <main className="main-content">
          <div className="breadcrumb">
            <Link href="/">トップ</Link><span>›</span>
            <Link href="/news">お知らせ</Link><span>›</span>
            <span>{TITLE}</span>
          </div>

          <div style={{ background: "#f8f8f8", border: "1px solid var(--border-light)", padding: "8px 12px", marginBottom: 12, fontSize: 12, color: "#555", display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
            <span>発信日：2026年12月13日</span>
            <span>担当課：企画政策課</span>
            <span className="news-tag info" style={{ fontSize: 11 }}>お知らせ</span>
          </div>

          <h1 className="page-title">{TITLE}</h1>

          <div className="content-box" style={{ fontSize: 13, lineHeight: 1.9 }}>
            <p style={{ marginTop: 0 }}>
              日野原市は、{ADVISOR.appointedJa}付けで、<a href={ADVISOR.url} target="_blank" rel="noopener noreferrer">{ADVISOR.name}</a> を{ADVISOR.shortTitle}に招きました。
            </p>
            <p>
              市では、暮らしや仕事に役立つオンラインツールを、図書館の本のようにだれでも無料で使える「公共SaaS」として公開する取り組みを始めています。
              ツールは市が主導して企画・制作し、{ADVISOR.name} には公開前の監修を担っていただきます。
              {ADVISOR.name} は、ライフプランのシミュレーターなど、無料・登録不要のツールを自ら作り公開してきた作り手です。
            </p>

            <h2 className="section-title" style={{ marginTop: 20 }}>第一弾：ライフプラン試算</h2>
            <p>
              招へいの第一弾として、顧問が公開しているライフプランのシミュレーターを、市の無料ツールとしてご案内します。市では複製を作らず、顧問のサイトで公開されているものをそのままご案内するため、市のページから開いても顧問のサイトから開いても中身は同じです。
            </p>
            <ul>
              {ADVISOR_TOOLS.map((t) => (
                <li key={t.slug}><Link href={`/commons/${t.slug}`}>{t.title}</Link>：{t.desc}</li>
              ))}
            </ul>

            <h2 className="section-title" style={{ marginTop: 20 }}>これからのツール</h2>
            <p>
              これからのツールは市が主導して作り、顧問の監修を経て公開します。
              市が作った<Link href="/commons/invoice">請求書・見積書メーカー</Link>も、顧問の監修のもとで公開しています。
            </p>
            <p style={{ marginBottom: 0 }}>
              公開中のツールは市の無料ツールの特設サイト<Link href="/commons">ひのはらコモンズ</Link>でご覧いただけます。
            </p>
          </div>

          <PageInfo department="企画政策課" tel="0100-88-1114（内線 114）" updated="令和8年12月13日" />
        </main>
        <Sidebar />
      </div>
      <SiteFooter />
    </>
  );
}
