import Link from "next/link";
import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import PageInfo from "@/components/PageInfo";
import FaqJsonLd from "@/components/FaqJsonLd";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import InvoiceMaker from "./InvoiceMaker";
import { ADVISOR } from "@/lib/advisor";
import "../tools.css";

export const metadata: Metadata = {
  title: "請求書・見積書メーカー（無料・登録不要）",
  description:
    "日野原市が公開する無料の請求書・見積書づくりツール。インボイス（適格請求書）の記載事項に対応。登録不要で、入力した内容は市に送られずお使いの端末だけに保存されます。印刷やPDF保存ができます。",
};

const GD_CDN = "https://cdn.jsdelivr.net/gh/kono-taka/generic-design@1/dist";

const faqs = [
  {
    q: "本当に無料ですか？登録は要りますか？",
    a: "無料で、登録も要りません。日野原市民・市内事業者でなくても使えます。",
  },
  {
    q: "入力した内容はどこに保存されますか？",
    a: "お使いの端末のブラウザの中だけに保存されます。市のサーバーには送られず、市が内容を見ることはありません。別の端末やブラウザでは引き継がれないので、作った書類はPDFで保存してください。",
  },
  {
    q: "インボイス（適格請求書）として使えますか？",
    a: "登録番号・取引の日付・税率ごとの合計と消費税額など、インボイスに必要な記載事項を入れられるようにしています。画面の「インボイスの記載事項」がすべて「入っています」になっていれば、記載事項はそろっています。",
  },
  {
    q: "インボイス登録をしていない（免税事業者）のですが使えますか？",
    a: "使えます。登録番号を空欄にすれば、ふつうの請求書として作れます。",
  },
  {
    q: "消費税の端数はどう計算していますか？",
    a: "税率（10%・8%）ごとに金額を合計してから、1回だけ端数を処理します。処理の方法は切り捨て・四捨五入・切り上げから選べます（初めは切り捨て）。",
  },
  {
    q: "PDFにするにはどうしますか？",
    a: "「印刷・PDFで保存」を押し、印刷の画面で送信先（プリンター）を「PDFに保存」にしてください。スマートフォンでは、印刷の画面から共有やファイルへの保存ができます。",
  },
];

export default function InvoiceToolPage() {
  return (
    <>
      <FaqJsonLd items={faqs} />
      <BreadcrumbJsonLd items={[
        { name: "トップ", href: "/" },
        { name: "市の無料ツール", href: "/tools" },
        { name: "請求書・見積書メーカー" },
      ]} />
      <SiteHeader current="/sangyo" />
      <div className="main-container">
        <main className="main-content" style={{ maxWidth: "100%" }}>
          <div className="breadcrumb">
            <Link href="/">トップ</Link><span>›</span>
            <Link href="/tools">市の無料ツール</Link><span>›</span>
            <span>請求書・見積書メーカー</span>
          </div>
          <h1 className="page-title">請求書・見積書メーカー</h1>

          <div className="content-box" style={{ borderLeft: "4px solid #1a6e5a", background: "#e7f2ee66" }}>
            <p style={{ fontSize: 13.5, lineHeight: 1.9, margin: 0 }}>
              個人事業主・小さなお店・フリーランスの方のための、無料の請求書・見積書づくりツールです。
              インボイス（適格請求書）の記載事項に対応し、作った書類は印刷やPDF保存ができます。
              <strong>登録は要らず、入力した内容は市には送られません</strong>（お使いの端末のブラウザの中だけに保存されます）。
            </p>
          </div>

          {/* 共通デザインシステム Generic Design（トークンと部品だけ。全体の初期化 base.css は市サイトに合わせて読まない） */}
          <link rel="stylesheet" href={`${GD_CDN}/tokens.css`} precedence="default" />
          <link rel="stylesheet" href={`${GD_CDN}/components.css`} precedence="default" />
          <InvoiceMaker />

          <div className="content-box" style={{ marginTop: 32 }}>
            <h2 className="section-title">よくある質問</h2>
            <dl style={{ margin: 0 }}>
              {faqs.map(({ q, a }) => (
                <div key={q} style={{ borderBottom: "1px solid #e0eae5", padding: "12px 0" }}>
                  <dt style={{ fontWeight: "bold", fontSize: 13.5, color: "#1a6e5a", marginBottom: 4 }}>Q. {q}</dt>
                  <dd style={{ fontSize: 13.5, lineHeight: 1.8, margin: 0, paddingLeft: 8, color: "#444" }}>A. {a}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="content-box" style={{ background: "#f0f4f9", border: "1px solid #c0d0e8" }}>
            <h2 className="section-title">困ったときの相談先</h2>
            <p style={{ fontSize: 13, lineHeight: 1.9, margin: 0 }}>
              ツールの使い方や、帳簿・税務の進め方の相談は、産業振興課（☎ <a href="tel:0100-88-1144">0100-88-1144</a>）または
              日野原市商工会の無料経営・税務相談（☎ <a href="tel:0100-88-3300">0100-88-3300</a>）へどうぞ。
              インボイス制度そのものについては、国税庁（<a href="https://www.nta.go.jp/" target="_blank" rel="noopener noreferrer">www.nta.go.jp</a>）の案内もご覧ください。
            </p>
            <p style={{ fontSize: 12, color: "#666", marginTop: 8, marginBottom: 0 }}>
              ※ 計算の結果や書類の内容は、ご自身で確認のうえお使いください。税務上の判断に迷うときは、税理士や税務署にご相談ください。
            </p>
          </div>

          <p style={{ fontSize: 12, color: "#666", margin: "0 0 12px" }}>
            制作：日野原市　監修：<a href={ADVISOR.url} target="_blank" rel="noopener noreferrer">{ADVISOR.name}</a>（{ADVISOR.title}）
          </p>

          <PageInfo department="産業振興課" tel="0100-88-1144（内線 144）" updated="令和8年12月11日" />
        </main>
      </div>
      <SiteFooter />
    </>
  );
}
