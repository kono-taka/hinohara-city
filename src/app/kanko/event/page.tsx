import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Sidebar from "@/components/Sidebar";
import PageInfo from "@/components/PageInfo";
import EventCalendar from "@/components/EventCalendar";
import { todayInJst } from "@/lib/notice-period";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "イベント情報", description: "日野原市で開かれる行事の案内です。これからの行事と、開催済みの行事を分けて載せています。" };

export default function EventPage() {
  return (
    <>
      <SiteHeader current="/kanko" />
      <div className="main-container">
        <main className="main-content">
          <div className="breadcrumb">
            <Link href="/">トップ</Link><span>›</span>
            <a href="/kanko">観光・移住</a><span>›</span>
            <span>イベント情報</span>
          </div>
          <h1 className="page-title">イベント情報</h1>

          <p style={{ fontSize: 13, color: "#555", lineHeight: 1.7, marginBottom: 14 }}>
            日野原市内で開催される各種イベント・行事の情報をお知らせします。
            詳細・最新情報は各主催者にお問い合わせください。
          </p>

          <EventCalendar builtOn={todayInJst()} />

          <div style={{ padding: 14, background: "#f4f6fb", border: "1px solid var(--border-light)", fontSize: 12, lineHeight: 1.8 }}>
            <strong>イベント情報の掲載・お問い合わせ</strong><br />
            掲載依頼・お問い合わせ：日野原市役所 企画政策課 広報広聴係<br />
            電話：0100-88-1115　メール：koho@city.hinohara.lg.jp
          </div>
          <PageInfo department="産業振興課" division="観光係" tel="0100-88-1144（内線 144）" updated="令和8年12月14日" />
        </main>
        <Sidebar />
      </div>
      <SiteFooter />
    </>
  );
}
