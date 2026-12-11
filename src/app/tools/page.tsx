import Link from "next/link";
import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Sidebar from "@/components/Sidebar";
import PageInfo from "@/components/PageInfo";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

export const metadata: Metadata = {
  title: "市の無料ツール",
  description:
    "日野原市が公開している無料のオンラインツールの一覧です。登録不要で、入力した内容は市に送られず、お使いの端末だけに保存されます。",
};

const tools = [
  {
    href: "/tools/invoice",
    title: "請求書・見積書メーカー",
    who: "個人事業主・小さなお店・フリーランス",
    desc: "インボイス（適格請求書）の記載事項に対応した請求書・見積書を作り、印刷やPDF保存ができます。",
  },
];

export default function ToolsPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "トップ", href: "/" }, { name: "市の無料ツール" }]} />
      <SiteHeader current="/sangyo" />
      <div className="main-container">
        <main className="main-content">
          <div className="breadcrumb">
            <Link href="/">トップ</Link><span>›</span>
            <span>市の無料ツール</span>
          </div>
          <h1 className="page-title">市の無料ツール</h1>

          <div className="content-box" style={{ borderLeft: "4px solid #1a6e5a", background: "#e7f2ee66" }}>
            <p style={{ fontSize: 13.5, lineHeight: 1.9, margin: 0 }}>
              暮らしや仕事に役立つオンラインツールを、日野原市が無料で公開しています。
              図書館の本のように、だれでも気軽に使えることを目指しています。
            </p>
            <ul style={{ fontSize: 13, lineHeight: 1.9, margin: "8px 0 0", paddingLeft: 20 }}>
              <li>無料・登録不要です。市民でなくても使えます。</li>
              <li>入力した内容は市に送られず、お使いの端末のブラウザの中だけに保存されます。</li>
              <li>市が内容と使いやすさを確かめてから公開しています。</li>
            </ul>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16, margin: "20px 0" }}>
            {tools.map((t) => (
              <Link
                key={t.href}
                href={t.href}
                style={{ display: "block", border: "2px solid #1a6e5a", borderRadius: 6, padding: "16px 18px", textDecoration: "none", color: "#222", background: "#fff" }}
              >
                <div style={{ fontWeight: "bold", fontSize: 16, color: "#1a6e5a" }}>{t.title}</div>
                <div style={{ fontSize: 12, color: "#666", margin: "4px 0 8px" }}>対象: {t.who}</div>
                <div style={{ fontSize: 13, lineHeight: 1.8 }}>{t.desc}</div>
                <div style={{ fontSize: 13, color: "#1a6e5a", fontWeight: "bold", marginTop: 10 }}>使ってみる →</div>
              </Link>
            ))}
          </div>

          <p style={{ fontSize: 12.5, color: "#666", lineHeight: 1.8 }}>
            ツールは順次ふやしていきます。「こんなツールがあると助かる」というご意見は、ページ下の「このページの情報は役に立ちましたか？」からお寄せください。
          </p>

          <PageInfo department="企画政策課" tel="0100-88-1114（内線 114）" updated="令和8年12月11日" />
        </main>
        <Sidebar />
      </div>
      <SiteFooter />
    </>
  );
}
