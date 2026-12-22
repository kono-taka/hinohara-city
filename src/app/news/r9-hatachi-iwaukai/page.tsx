import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Sidebar from "@/components/Sidebar";
import PageInfo from "@/components/PageInfo";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "令和9年 日野原市 二十歳を祝う会のご案内（1月10日開催）",
};

export default function Page() {
  return (
    <>
      <SiteHeader />
      <div className="main-container">
        <main className="main-content">
          <div className="breadcrumb">
            <Link href="/">トップ</Link><span>›</span>
            <a href="/news">お知らせ</a><span>›</span>
            <span>令和9年 日野原市 二十歳を祝う会のご案内</span>
          </div>

          <div style={{ background: "#f8f8f8", border: "1px solid var(--border-light)", padding: "8px 12px", marginBottom: 12, fontSize: 12, color: "#555", display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
            <span>発信日：2026年12月22日</span>
            <span>担当課：生涯学習課</span>
            <span className="news-tag event" style={{ fontSize: 11 }}>イベント</span>
          </div>

          <h1 className="page-title">令和9年 日野原市 二十歳を祝う会のご案内（1月10日開催）</h1>

          <div className="content-box" style={{ fontSize: 13, lineHeight: 1.9 }}>
            <p>
              令和9年1月10日（日）午後1時30分から、日野原市民文化センター 大ホールで「令和9年 日野原市 二十歳を祝う会」を開催します。参加は無料です。対象の方には、12月中旬に案内状をお送りしています。
            </p>

            <div style={{ background: "#f0f4fa", border: "1px solid #b8c8e0", padding: "12px 16px", borderRadius: 3, marginBottom: 16 }}>
              <strong style={{ fontSize: 13 }}>開催日時・会場</strong><br />
              <span style={{ fontSize: 14, fontWeight: "bold" }}>令和9年1月10日（日）13:30〜15:00（受付 12:45から）</span><br />
              <span style={{ fontSize: 13 }}>日野原市民文化センター 大ホール</span>
            </div>

            <h3 style={{ fontSize: 13, marginTop: 20, marginBottom: 8 }}>対象の方</h3>
            <p>
              平成18年4月2日から平成19年4月1日までに生まれた方です。市内にお住まいの対象の方には案内状をお送りしています。
            </p>
            <p style={{ fontSize: 12, color: "#666" }}>
              ※ 市外にお住まいで、日野原市の二十歳を祝う会に参加を希望される方（市内の中学校の卒業生など）は、生涯学習課へご連絡ください。
            </p>

            <h3 style={{ fontSize: 13, marginTop: 20, marginBottom: 8 }}>当日の流れ</h3>
            <ol style={{ paddingLeft: 20, marginBottom: 12 }}>
              <li>12:45　受付開始（案内状をお持ちください。お持ちでない場合は受付でお申し出ください）</li>
              <li>13:30　式典（市長のあいさつ、新成人代表のことば）</li>
              <li>14:15　交流の時間（同級生との再会、記念撮影）</li>
              <li>15:00　閉会</li>
            </ol>
            <p style={{ fontSize: 12, color: "#666" }}>
              ※ 服装は自由です。式典の前後に、会場内で記念撮影ができます。
            </p>

            <h3 style={{ fontSize: 13, marginTop: 20, marginBottom: 8 }}>お越しになるときの注意</h3>
            <ul style={{ paddingLeft: 20, marginBottom: 12 }}>
              <li>会場の駐車場には台数に限りがあります。乗り合わせか、市内循環バスなどの公共交通機関をご利用ください。</li>
              <li>1月は路面が凍結することがあります。お出かけの前に、路面や道路の状況をご確認ください（<Link href="/news/r8-romen-toketsu" style={{ color: "var(--link-color)" }}>冬期間の路面凍結・積雪に関する注意喚起</Link>）。</li>
              <li>大雪などで開催を変更する場合は、当日の朝8時までにこのサイトのトップページでお知らせします。</li>
              <li>案内状が届いていない対象の方、住所を移した方は、生涯学習課へご連絡ください。</li>
            </ul>

            <p>
              この催しは、令和9年1月〜3月の行事予定にも掲載しています（<Link href="/kanko/event" style={{ color: "var(--link-color)" }}>行事・イベント一覧</Link>）。
            </p>
          </div>

          <PageInfo department="生涯学習課" division="社会教育係" updated="令和8年12月22日" />
          <div style={{ marginTop: 24, paddingTop: 16, borderTop: "1px solid var(--border-light)" }}>
            <a href="/news" style={{ fontSize: 13, color: "var(--link-color)" }}>← お知らせ・新着情報 一覧に戻る</a>
          </div>
        </main>
        <Sidebar />
      </div>
      <SiteFooter />
    </>
  );
}
