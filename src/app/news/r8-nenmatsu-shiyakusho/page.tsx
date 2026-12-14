import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Sidebar from "@/components/Sidebar";
import PageInfo from "@/components/PageInfo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "年末年始の市役所窓口業務のお知らせ（令和8年度）",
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
            <span>年末年始の市役所窓口業務のお知らせ（令和8年度）</span>
          </div>

          <div style={{ background: "#f8f8f8", border: "1px solid var(--border-light)", padding: "8px 12px", marginBottom: 12, fontSize: 12, color: "#555", display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
            <span>発信日：2026年12月8日</span>
            <span>担当課：市民課・総務課</span>
            <span className="news-tag info" style={{ fontSize: 11 }}>お知らせ</span>
          </div>

          <h1 className="page-title">年末年始の市役所窓口業務のお知らせ（令和8年度）</h1>

          <div className="content-box" style={{ fontSize: 13, lineHeight: 1.9 }}>
            <p>
              令和8年の年末年始に伴い、日野原市役所の各窓口業務を下記のとおり休業させていただきます。各種手続きのご予定がある市民の皆様は、年末最終開庁日（12月28日）までにお手続きをお済ませいただきますようお願いいたします。
            </p>

            <div style={{ background: "#fff3f3", border: "1px solid #e08080", padding: "10px 14px", borderRadius: 3, marginBottom: 20 }}>
              <strong>【年末年始の閉庁期間】</strong><br />
              <span style={{ fontSize: 14, fontWeight: "bold", display: "block", marginTop: 4 }}>
                令和8年12月29日（火）〜 令和9年1月3日（日）
              </span>
              <span style={{ display: "block", marginTop: 4 }}>
                業務再開：<strong>令和9年1月4日（月）</strong>　8:30〜
              </span>
            </div>

            <h3 style={{ fontSize: 13, marginTop: 20, marginBottom: 6 }}>開庁スケジュール（令和8年12月〜令和9年1月）</h3>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ background: "#eef3f8" }}>
                  <th style={{ border: "1px solid #ccc", padding: "6px 10px", textAlign: "left" }}>日　程</th>
                  <th style={{ border: "1px solid #ccc", padding: "6px 10px", textAlign: "left" }}>開庁状況</th>
                  <th style={{ border: "1px solid #ccc", padding: "6px 10px", textAlign: "left" }}>備　考</th>
                </tr>
              </thead>
              <tbody>
                {([
                  ["12月25日（金）", "通常開庁　8:30〜17:15", ""],
                  ["12月26日（土）", "閉　庁", "第4土曜日の窓口も年末のため休み"],
                  ["12月27日（日）", "閉　庁", ""],
                  ["12月28日（月）", "通常開庁　8:30〜17:15", "年末最終開庁日（大変混雑が予想されます）"],
                  ["12月29日（火）", "閉　庁", "年末年始休業（〜1月3日）"],
                  ["12月30日（水）", "閉　庁", "〃"],
                  ["12月31日（木）", "閉　庁", "〃"],
                  ["1月1日（金）", "閉　庁", "元日（国民の祝日）"],
                  ["1月2日（土）", "閉　庁", "〃"],
                  ["1月3日（日）", "閉　庁", "〃"],
                  ["1月4日（月）", "通常開庁　8:30〜17:15", "業務再開（年始最初の開庁日）"],
                ] as [string, string, string][]).map(([day, status, note]) => (
                  <tr key={day}>
                    <td style={{ border: "1px solid #ccc", padding: "6px 10px", whiteSpace: "nowrap" }}>{day}</td>
                    <td style={{ border: "1px solid #ccc", padding: "6px 10px", color: status.includes("閉") ? "#c00" : "inherit", fontWeight: status.includes("閉") ? "bold" : "normal" }}>{status}</td>
                    <td style={{ border: "1px solid #ccc", padding: "6px 10px", fontSize: 12, color: "#666" }}>{note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p style={{ marginTop: 8, color: "#666", fontSize: 12 }}>
              ※ 12月28日（月）は年末最終開庁日のため、窓口が大変混雑することが予想されます。証明書の発行・各種手続きは早めにお済ませいただくことをお勧めします。<br />
              ※ 市民課窓口の通常開庁時間は月〜金曜日 8:30〜17:15です（祝日・年末年始を除く）。
            </p>

            <div style={{ background: "#eef7ee", border: "1px solid #9ccf9c", padding: "10px 14px", borderRadius: 3, marginTop: 16, marginBottom: 16 }}>
              <strong>コンビニ証明書交付サービスのご利用をお勧めします</strong>
              <p style={{ margin: "6px 0 0", fontSize: 13 }}>
                マイナンバーカードをお持ちの方は、コンビニエンスストア（セブン‐イレブン・ローソン・ファミリーマート等）のマルチコピー機から、住民票の写し・印鑑登録証明書・課税証明書等を取得することができます（6:30〜23:00）。ただし、<strong>年末年始（12月29日〜1月3日）はサービスを休止</strong>しますのでご注意ください。
              </p>
            </div>

            <h3 style={{ fontSize: 13, marginTop: 20, marginBottom: 6 }}>各種サービスの取扱いについて</h3>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ background: "#eef3f8" }}>
                  <th style={{ border: "1px solid #ccc", padding: "6px 10px", textAlign: "left" }}>サービス</th>
                  <th style={{ border: "1px solid #ccc", padding: "6px 10px", textAlign: "left" }}>12月29日〜1月3日（閉庁中）</th>
                  <th style={{ border: "1px solid #ccc", padding: "6px 10px", textAlign: "left" }}>1月4日以降（再開後）</th>
                </tr>
              </thead>
              <tbody>
                {([
                  ["住民票・各種証明書の窓口交付", "✕ 休止", "○ 通常取扱"],
                  ["コンビニ証明書交付", "✕ 休止（12/29〜1/3）", "○ 利用可（1月4日〜）"],
                  ["戸籍届（出生・死亡・婚姻等）の受付", "○ 守衛室にて受付（※1）", "○ 通常取扱"],
                  ["国民健康保険・後期高齢者医療の手続き", "✕ 休止", "○ 通常取扱"],
                  ["水道緊急連絡（漏水・断水等）", "○ 24時間緊急専用で対応", "○ 24時間対応"],
                  ["救急・消防", "○ 119番（終日）", "○ 119番（終日）"],
                ] as [string, string, string][]).map(([service, closed, open]) => (
                  <tr key={service}>
                    <td style={{ border: "1px solid #ccc", padding: "6px 10px" }}>{service}</td>
                    <td style={{ border: "1px solid #ccc", padding: "6px 10px", color: closed.includes("✕") ? "#c00" : "inherit" }}>{closed}</td>
                    <td style={{ border: "1px solid #ccc", padding: "6px 10px" }}>{open}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p style={{ marginTop: 8, color: "#666", fontSize: 12 }}>
              ※1 戸籍届（出生・死亡・婚姻等）は、閉庁中でも市役所1階守衛室にて24時間受付しております（内容の審査は業務再開後となります）。
            </p>

            <h3 style={{ fontSize: 13, marginTop: 20, marginBottom: 6 }}>緊急連絡先（年末年始・夜間）</h3>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <tbody>
                {([
                  ["水道の漏水・断水（緊急）", "0100-88-1275（上下水道課 24時間緊急専用）"],
                  ["市役所代表（夜間・休日当直）", "0100-88-1111"],
                  ["火災・救急", "119番"],
                  ["事件・事故", "110番"],
                ] as [string, string][]).map(([category, contact]) => (
                  <tr key={category}>
                    <td style={{ border: "1px solid #ccc", padding: "6px 10px", fontWeight: "bold", whiteSpace: "nowrap", background: "#eef3f8", width: "35%" }}>{category}</td>
                    <td style={{ border: "1px solid #ccc", padding: "6px 10px" }}>{contact}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div style={{ background: "#f4f8ff", border: "1px solid #b0c8e8", padding: "10px 14px", borderRadius: 3, marginTop: 20, fontSize: 13 }}>
              <strong>年末年始に関する関連情報</strong><br />
              <span style={{ display: "block", marginTop: 6 }}>
                ・<a href="/news/r8-gomi-nenmatsu" style={{ color: "var(--link-color)" }}>年末年始のごみ収集スケジュールについて（令和8年度）</a><br />
                ・<a href="/kurashi/shomeisho" style={{ color: "var(--link-color)" }}>各種証明書の交付について（くらし・手続きページ）</a>
              </span>
            </div>
          </div>

          <PageInfo department="市民課・総務課" tel="0100-88-1201（市民課 内線201）" updated="令和8年12月8日" />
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
