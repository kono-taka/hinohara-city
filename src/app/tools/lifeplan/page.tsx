import Link from "next/link";
import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Sidebar from "@/components/Sidebar";
import PageInfo from "@/components/PageInfo";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { ADVISOR, advisorTool } from "@/lib/advisor";

const tool = advisorTool("lifeplan");

export const metadata: Metadata = {
  title: "ライフプラン試算（無料・登録不要）",
  description:
    "収入・住まい・子育て・老後までのお金の見通しを、無料・登録不要で試算できるツールのご案内です。日野原市 公共SaaS推進顧問 HINOHARAHIRO が公開しているシミュレーターを、市の無料ツールの第一弾としてご案内しています。",
};

const features = [
  { title: "ひとことで結論", body: "「95歳までお金は足りそう」のように、最初に結論を出します。金額は「1億3,000万円」のように億・万で表示します。" },
  { title: "少しの入力から", body: "まずは数項目だけで試算できます。詳しく入れたい所だけ「くわしく設定」で広げられます。" },
  { title: "年ごとの資産の推移", body: "年齢ごとの収入・支出・貯金と投資の残高を、グラフと年表で確かめられます。" },
  { title: "住宅ローン・教育費", body: "変動金利・固定金利の比較や、公立・私立の進路ごとの教育費の目安を入れられます。" },
  { title: "プランをくらべる", body: "「車を手放したら」「住み替えたら」など、複数のプランを重ねてくらべられます。" },
  { title: "Excelに書き出し", body: "結果は Excel ファイルで保存でき、家族やFPとの相談にも使えます。" },
];

export default function LifeplanPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[
        { name: "トップ", href: "/" },
        { name: "市の無料ツール", href: "/tools" },
        { name: "ライフプラン試算" },
      ]} />
      <SiteHeader current="/sangyo" />
      <div className="main-container">
        <main className="main-content">
          <div className="breadcrumb">
            <Link href="/">トップ</Link><span>›</span>
            <Link href="/tools">市の無料ツール</Link><span>›</span>
            <span>ライフプラン試算</span>
          </div>
          <h1 className="page-title">ライフプラン試算</h1>

          <div className="content-box" style={{ borderLeft: "4px solid #1a6e5a", background: "#e7f2ee66" }}>
            <p style={{ fontSize: 13.5, lineHeight: 1.9, margin: 0 }}>
              これからの収入・住まい・子育て・老後までのお金の流れを、無料・登録不要で試算できます。
              <strong>名前もメールアドレスも聞かず、入力も結果もあなたの端末の中にだけ残ります。</strong>
            </p>
            <a
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: "inline-block", marginTop: 14, background: "#1a6e5a", color: "#fff", fontWeight: "bold", fontSize: 15, padding: "12px 24px", borderRadius: 6, textDecoration: "none" }}
            >
              ライフプラン試算を始める（新しいタブで開きます）
            </a>
          </div>

          <div className="content-box">
            <h2 className="section-title">できること</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 12 }}>
              {features.map((f) => (
                <div key={f.title} style={{ border: "1px solid #d5e3dd", borderRadius: 6, padding: "12px 14px", background: "#fff" }}>
                  <div style={{ fontWeight: "bold", fontSize: 13.5, color: "#1a6e5a", marginBottom: 4 }}>{f.title}</div>
                  <div style={{ fontSize: 12.5, lineHeight: 1.8 }}>{f.body}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="content-box">
            <h2 className="section-title">このツールについて</h2>
            <p style={{ fontSize: 13, lineHeight: 1.9, marginTop: 0 }}>
              このツールは、市の無料ツールの第一弾としてご案内している、{ADVISOR.title}の <a href={ADVISOR.url} target="_blank" rel="noopener noreferrer">{ADVISOR.name}</a> が公開しているシミュレーターです。
              市では同じものの複製を作らず、顧問のサイトで公開されているものをそのままご案内しています。
              市のページから開いても、顧問のサイトから開いても、計算も機能もまったく同じです。
            </p>
            <table className="content-table">
              <tbody>
                <tr><th style={{ width: "30%" }}>公開している人</th><td>{ADVISOR.name}（{ADVISOR.title}）</td></tr>
                <tr><th>開く場所</th><td><a href={tool.url} target="_blank" rel="noopener noreferrer">{tool.url.replace(/^https:\/\//, "").replace(/\/$/, "")}</a></td></tr>
                <tr><th>料金・登録</th><td>無料・登録不要</td></tr>
                <tr><th>入力した内容</th><td>あなたの端末のブラウザの中だけに保存され、市にも顧問にも送られません。送られるのは、使った人数を数えるための「1人ふえた」という合図だけです。</td></tr>
              </tbody>
            </table>
            <p style={{ fontSize: 12, color: "#666", marginTop: 8, marginBottom: 0 }}>
              ※ 試算の結果は一般的な目安にもとづく概算で、将来を保証するものではありません。保険や投資の判断に迷うときは、専門家にご相談ください。
            </p>
          </div>

          <PageInfo department="企画政策課" tel="0100-88-1114（内線 114）" updated={ADVISOR.appointedJa} />
        </main>
        <Sidebar />
      </div>
      <SiteFooter />
    </>
  );
}
