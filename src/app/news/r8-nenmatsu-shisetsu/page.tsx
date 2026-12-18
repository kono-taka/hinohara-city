import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Sidebar from "@/components/Sidebar";
import PageInfo from "@/components/PageInfo";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "年末年始の公共施設の休館日について（令和8年度）",
};

const rows: { name: string; href: string; closed: string; reopen: string; note?: string }[] = [
  { name: "市立図書館", href: "/shisetsu/toshokan", closed: "12月28日（月）〜1月4日（月）", reopen: "1月5日（火）" },
  { name: "市民文化センター", href: "/shisetsu/bunka-center", closed: "12月28日（月）〜1月3日（日）", reopen: "1月5日（火）", note: "1月4日（月）は通常の休館日です" },
  { name: "歴史資料館", href: "/shisetsu/rekishi-shiryokan", closed: "12月28日（月）〜1月4日（月）", reopen: "1月5日（火）" },
  { name: "市民体育館", href: "/shisetsu/taiikukan", closed: "12月28日（月）〜1月3日（日）", reopen: "1月4日（月）" },
  { name: "老人福祉センター", href: "/shisetsu/rojin-fukushi", closed: "12月29日（火）〜1月3日（日）", reopen: "1月4日（月）" },
  { name: "道の駅", href: "/shisetsu/michi-no-eki", closed: "12月31日（木）〜1月2日（土）", reopen: "1月3日（日）", note: "食堂は月曜定休のため、1月4日（月）も休みです" },
];

const th = { border: "1px solid #ccc", padding: "6px 10px", textAlign: "left" as const };
const td = { border: "1px solid #ccc", padding: "6px 10px" };

export default function Page() {
  return (
    <>
      <SiteHeader />
      <div className="main-container">
        <main className="main-content">
          <div className="breadcrumb">
            <Link href="/">トップ</Link><span>›</span>
            <a href="/news">お知らせ</a><span>›</span>
            <span>年末年始の公共施設の休館日について</span>
          </div>

          <div style={{ background: "#f8f8f8", border: "1px solid var(--border-light)", padding: "8px 12px", marginBottom: 12, fontSize: 12, color: "#555", display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
            <span>発信日：2026年12月18日</span>
            <span>担当課：施設管理課</span>
            <span className="news-tag info" style={{ fontSize: 11 }}>お知らせ</span>
          </div>

          <h1 className="page-title">年末年始の公共施設の休館日について（令和8年度）</h1>

          <div className="content-box" style={{ fontSize: 13, lineHeight: 1.9 }}>
            <p>
              市内の公共施設は、12月28日（月）から順に年末年始の休館に入ります。いちばん早く再開するのは、1月3日（日）の道の駅です。図書館・市民文化センター・歴史資料館は、1月5日（火）から利用できます。
            </p>

            <h3 style={{ fontSize: 13, marginTop: 20, marginBottom: 6 }}>施設ごとの休館期間と再開日</h3>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ background: "#eef3f8" }}>
                  <th style={th}>施設</th>
                  <th style={th}>休館期間</th>
                  <th style={th}>再開日</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.name}>
                    <td style={td}><Link href={r.href}>{r.name}</Link></td>
                    <td style={td}>{r.closed}</td>
                    <td style={td}>
                      <strong>{r.reopen}</strong>
                      {r.note && <span style={{ display: "block", fontSize: 12, color: "#666" }}>{r.note}</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p style={{ fontSize: 12, color: "#666", marginTop: 8 }}>
              ※ 開館時間・所在地・電話番号は、各施設のページをご覧ください。
            </p>

            <h3 style={{ fontSize: 13, marginTop: 20, marginBottom: 8 }}>ご利用の方へ</h3>
            <ul style={{ paddingLeft: 20, marginBottom: 12 }}>
              <li>市民文化センター・市民体育館は「ひのはら施設予約システム」（要利用者登録）で、休館期間中も再開後の利用日を予約できます。</li>
              <li>図書館の蔵書のインターネット予約は、休館期間中もご利用いただけます。</li>
              <li>市役所の窓口は12月29日（火）から1月3日（日）まで休業です。<Link href="/news/r8-nenmatsu-shiyakusho">年末年始の市役所窓口業務のお知らせ</Link>をご覧ください。</li>
              <li>ごみ収集の日程は、<Link href="/news/r8-gomi-nenmatsu">年末年始のごみ収集スケジュール</Link>をご覧ください。</li>
            </ul>
          </div>

          <PageInfo department="施設管理課" updated="令和8年12月18日" />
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
