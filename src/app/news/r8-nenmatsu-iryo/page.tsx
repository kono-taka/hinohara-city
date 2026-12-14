import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Sidebar from "@/components/Sidebar";
import PageInfo from "@/components/PageInfo";
import type { Metadata } from "next";

import Glyph from "@/components/Glyph";
export const metadata: Metadata = {
  title: "年末年始の救急・在宅当番医のご案内（令和8〜9年）",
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
            <span>年末年始の救急・在宅当番医のご案内（令和8〜9年）</span>
          </div>

          <div style={{ background: "#f8f8f8", border: "1px solid var(--border-light)", padding: "8px 12px", marginBottom: 12, fontSize: 12, color: "#555", display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
            <span>発信日：2026年12月11日</span>
            <span>担当課：健康推進課</span>
            <span className="news-tag info" style={{ fontSize: 11 }}>お知らせ</span>
          </div>

          <h1 className="page-title">年末年始の救急・在宅当番医のご案内（令和8〜9年）</h1>

          <div className="content-box" style={{ fontSize: 13, lineHeight: 1.9 }}>
            <p>
              令和8年の年末年始（12月29日〜令和9年1月3日）は、市内の多くの医療機関が休診となります。急病の際にご利用いただける救急医療機関および在宅当番医についてお知らせします。
            </p>
            <p>
              <strong>生命に関わる重篤な症状（意識不明、高熱と激しい嘔吐、胸の激しい痛みなど）はすぐに119番へ通報してください。</strong>
            </p>

            <div style={{ background: "#fff3f3", border: "1px solid #e08080", padding: "10px 14px", borderRadius: 3, marginBottom: 20 }}>
              <strong>【救急・重症の場合】</strong><br />
              <span style={{ fontSize: 13, display: "block", marginTop: 4 }}>
                日野原市民病院の救急外来は年末年始を含め<strong>24時間365日対応</strong>しています。<br />
                日野原市民病院　<Glyph name="phone" /> 0100-88-2000（代表）<br />
                所在地：日野原市中央二丁目1番1号
              </span>
            </div>

            <h3 style={{ fontSize: 13, marginTop: 20, marginBottom: 8 }}>在宅当番医（軽症・一般外来）</h3>
            <p>
              休日・年末年始の軽症の急病に対応するため、市内の診療所が輪番制で在宅当番を実施します。受診前に必ずお電話でご確認のうえ、お越しください。診療時間は各日とも<strong>9:00〜12:00・13:00〜17:00</strong>（元日を除く）です。
            </p>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ background: "#eef3f8" }}>
                  <th style={{ border: "1px solid #ccc", padding: "6px 10px", textAlign: "left" }}>日　程</th>
                  <th style={{ border: "1px solid #ccc", padding: "6px 10px", textAlign: "left" }}>当番医（診療所名）</th>
                  <th style={{ border: "1px solid #ccc", padding: "6px 10px", textAlign: "left" }}>所在地・電話</th>
                  <th style={{ border: "1px solid #ccc", padding: "6px 10px", textAlign: "left" }}>診療科</th>
                </tr>
              </thead>
              <tbody>
                {([
                  ["12月29日（火）", "中央内科クリニック", "中央一丁目15番3号　電話 0100-88-3301", "内科・消化器科"],
                  ["12月30日（水）", "原野医院", "原野町北川原地内　電話 0100-85-1082", "内科・外科"],
                  ["12月31日（木）", "白嶺クリニック", "白嶺町高峰地内　電話 0100-86-2210", "内科・整形外科"],
                  ["1月1日（金）元日", "対応なし（市立病院救急のみ）", "日野原市民病院　電話 0100-88-2000", "救急外来（24時間）"],
                  ["1月2日（土）", "川辺内科外科クリニック", "北部町川辺地内　電話 0100-85-5520", "内科・外科・整形外科"],
                  ["1月3日（日）", "こずえ医院", "中央三丁目8番12号　電話 0100-88-4401", "内科・小児科"],
                ] as [string, string, string, string][]).map(([day, name, addr, dept], i) => (
                  <tr key={i} style={i === 3 ? { background: "#fff8f0" } : {}}>
                    <td style={{ border: "1px solid #ccc", padding: "6px 10px", whiteSpace: "nowrap", fontWeight: i === 3 ? "bold" : "normal" }}>{day}</td>
                    <td style={{ border: "1px solid #ccc", padding: "6px 10px", fontWeight: i === 3 ? "bold" : "normal" }}>{name}</td>
                    <td style={{ border: "1px solid #ccc", padding: "6px 10px", fontSize: 12 }}>{addr}</td>
                    <td style={{ border: "1px solid #ccc", padding: "6px 10px", fontSize: 12 }}>{dept}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p style={{ marginTop: 8, color: "#666", fontSize: 12 }}>
              ※ 1月1日（元日）は在宅当番医の対応はありません。急病の場合は日野原市民病院救急外来（<Glyph name="phone" /> 0100-88-2000）にご相談ください。<br />
              ※ 受診前に必ず電話でご確認ください。混雑状況により受付時間が短縮される場合があります。<br />
              ※ 1月4日（月）以降は各医療機関の通常診療が順次再開されます。
            </p>

            <h3 style={{ fontSize: 13, marginTop: 20, marginBottom: 8 }}>小児救急電話相談</h3>
            <p>
              夜間・休日にお子さんの急病への対応に迷ったときは、下記の相談窓口をご利用ください。
            </p>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <tbody>
                {([
                  ["子ども医療電話相談（#8000）", "毎日19:00〜翌8:00（年末年始も対応）", "千葉県小児救急電話相談。医師・看護師が相談に応じます。"],
                  ["救急安心センター（#7119）", "24時間365日", "救急車を呼ぶべきか判断に迷う場合の相談窓口。"],
                ] as [string, string, string][]).map(([name, time, note]) => (
                  <tr key={name}>
                    <td style={{ border: "1px solid #ccc", padding: "6px 10px", fontWeight: "bold", width: "30%", background: "#eef3f8" }}>{name}</td>
                    <td style={{ border: "1px solid #ccc", padding: "6px 10px", width: "25%" }}>{time}</td>
                    <td style={{ border: "1px solid #ccc", padding: "6px 10px", fontSize: 12 }}>{note}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <h3 style={{ fontSize: 13, marginTop: 20, marginBottom: 8 }}>歯科急患対応</h3>
            <p>
              年末年始の歯科急患は、千葉県歯科医師会の休日歯科診療所をご利用ください。
              受付時間や最新の当番情報は千葉県歯科医師会ホームページまたはお電話でご確認ください。
            </p>

            <div style={{ background: "#f4f8ff", border: "1px solid #b0c8e8", padding: "10px 14px", borderRadius: 3, marginTop: 20, fontSize: 13 }}>
              <strong>年末年始の関連情報</strong><br />
              <span style={{ display: "block", marginTop: 6 }}>
                ・<a href="/news/r8-nenmatsu-shiyakusho" style={{ color: "var(--link-color)" }}>年末年始の市役所窓口業務のお知らせ（令和8年度）</a><br />
                ・<a href="/news/r8-gomi-nenmatsu" style={{ color: "var(--link-color)" }}>年末年始のごみ収集スケジュールについて（令和8年度）</a>
              </span>
            </div>
          </div>

          <PageInfo department="健康推進課" tel="0100-88-1161（内線 161）" updated="令和8年12月11日" />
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
