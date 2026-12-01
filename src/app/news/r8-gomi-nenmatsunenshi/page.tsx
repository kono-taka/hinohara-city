import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Sidebar from "@/components/Sidebar";
import PageInfo from "@/components/PageInfo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "年末年始のごみ収集・市役所業務について（令和8年度）",
};

export default function Page() {
  return (
    <>
      <SiteHeader />
      <div className="main-container">
        <main className="main-content">
          <div className="breadcrumb">
            <a href="/">トップ</a><span>›</span>
            <a href="/news">お知らせ</a><span>›</span>
            <span>年末年始のごみ収集・市役所業務について（令和8年度）</span>
          </div>

          <div style={{ background: "#f8f8f8", border: "1px solid var(--border-light)", padding: "8px 12px", marginBottom: 12, fontSize: 12, color: "#555", display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
            <span>発信日：2026年12月1日</span>
            <span>担当課：環境対策課・総務課</span>
            <span className="news-tag info" style={{ fontSize: 11 }}>お知らせ</span>
          </div>

          <h1 className="page-title">年末年始のごみ収集・市役所業務について（令和8年度）</h1>

          <div className="content-box" style={{ fontSize: 13, lineHeight: 1.9 }}>
            <p>
              令和8年度の年末年始期間中におけるごみ収集日程の変更および市役所等の業務取扱についてお知らせします。期間中のごみの出し方や各種手続きについて、事前にご確認をお願いいたします。
            </p>

            <div style={{ background: "#fffbf0", border: "1px solid #e0c060", padding: "10px 14px", borderRadius: 3, marginBottom: 20 }}>
              <strong>【重要】年末年始のごみ収集休止期間</strong><br />
              令和8年12月29日（月）〜令和9年1月3日（土）はごみ収集を休止します。<br />
              年内最終収集は各地区のカレンダーをご確認ください（概ね12月26日（金）が最終日となる地区が多い予定です）。
            </div>

            <h3 style={{ fontSize: 13, marginTop: 20, marginBottom: 8 }}>1．年末年始のごみ収集日程</h3>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, marginBottom: 12 }}>
              <thead>
                <tr style={{ background: "#eef3f8" }}>
                  <th style={{ border: "1px solid #ccc", padding: "6px 10px", textAlign: "left", width: "40%" }}>期間</th>
                  <th style={{ border: "1px solid #ccc", padding: "6px 10px", textAlign: "left" }}>収集状況</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["〜令和8年12月26日（金）", "通常収集（各地区の収集日程のとおり）"],
                  ["令和8年12月27日（土）〜12月28日（日）", "土・日曜日のため通常休止"],
                  ["令和8年12月29日（月）〜令和9年1月3日（土）", "年末年始休止（収集なし）"],
                  ["令和9年1月5日（月）〜", "通常収集再開（各地区の収集日程のとおり）"],
                ].map(([period, status]) => (
                  <tr key={period}>
                    <td style={{ border: "1px solid #ccc", padding: "6px 10px", whiteSpace: "nowrap" }}>{period}</td>
                    <td style={{ border: "1px solid #ccc", padding: "6px 10px" }}>{status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p style={{ fontSize: 12, color: "#666" }}>
              ※ 1月4日（日）は日曜日のため通常休止です。<br />
              ※ 地区によって収集曜日・最終収集日が異なります。配布済みの「令和8年度ごみ収集カレンダー」でご確認ください。
            </p>

            <h3 style={{ fontSize: 13, marginTop: 24, marginBottom: 8 }}>2．日野原市環境センターの年末年始休業</h3>
            <p>
              環境センター（ごみの直接搬入窓口）は、下記の期間を休業します。期間中の直接搬入（持ち込み）はできませんのでご注意ください。
            </p>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, marginBottom: 12 }}>
              <tbody>
                {[
                  ["休業期間", "令和8年12月29日（月）〜令和9年1月4日（日）"],
                  ["搬入再開", "令和9年1月5日（月）8:30〜"],
                  ["通常受入れ時間", "平日 8:30〜16:30（土曜日は12:00まで）"],
                ].map(([k, v]) => (
                  <tr key={k}>
                    <th style={{ border: "1px solid #ccc", padding: "6px 10px", background: "#f5f5f5", whiteSpace: "nowrap", width: 170, textAlign: "left", fontWeight: "normal" }}>{k}</th>
                    <td style={{ border: "1px solid #ccc", padding: "6px 10px" }}>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <h3 style={{ fontSize: 13, marginTop: 24, marginBottom: 8 }}>3．年末年始の市役所・各施設の業務について</h3>
            <p>
              市役所および関係施設は、令和8年12月29日（月）から令和9年1月3日（土）まで年末年始休業となります。令和9年1月5日（月）より通常業務を再開します。
            </p>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, marginBottom: 12 }}>
              <thead>
                <tr style={{ background: "#eef3f8" }}>
                  <th style={{ border: "1px solid #ccc", padding: "6px 10px", textAlign: "left" }}>施設名</th>
                  <th style={{ border: "1px solid #ccc", padding: "6px 10px", textAlign: "left" }}>年末年始の取扱</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["市役所（全課）", "12月29日（月）〜1月3日（土）休業。1月5日（月）8:30〜再開。"],
                  ["市民文化センター", "12月28日（日）〜1月4日（日）休館。1月5日（月）9:00〜再開。"],
                  ["市立図書館", "12月28日（日）〜1月4日（日）休館。1月5日（月）9:30〜再開。"],
                  ["市民体育館", "12月29日（月）〜1月3日（土）休館。1月4日（日）9:00〜再開。"],
                  ["道の駅 ひのはら", "12月31日（水）〜1月1日（木・祝）臨時休業。その他は通常営業予定。"],
                ].map(([facility, note]) => (
                  <tr key={facility}>
                    <td style={{ border: "1px solid #ccc", padding: "6px 10px", whiteSpace: "nowrap" }}>{facility}</td>
                    <td style={{ border: "1px solid #ccc", padding: "6px 10px" }}>{note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p style={{ fontSize: 12, color: "#666" }}>
              ※ 緊急を要する場合（水道・道路等の緊急連絡）は、市役所代表電話（0439-88-1111）の自動応答にて緊急連絡先をご案内します。
            </p>

            <h3 style={{ fontSize: 13, marginTop: 24, marginBottom: 8 }}>4．年末年始のごみ出しマナーについて</h3>
            <p>
              年末年始は大掃除などにより例年よりもごみの量が増加します。収集休止期間中にごみ集積場へのごみ出しは絶対に行わないようにお願いします。ごみは必ず収集日の当日朝8時までに出してください。
            </p>
            <ul style={{ paddingLeft: 20, marginBottom: 12 }}>
              <li>大量のごみが発生する場合は、環境センターへの直接搬入（有料・令和8年12月26日（金）16:00まで）もご利用いただけます。</li>
              <li>大型ごみ（粗大ごみ）は事前申込が必要です。年内申込の受付は12月26日（金）が最終となりますのでご注意ください（電話：0439-88-1293）。</li>
              <li>分別区分は変更ありません。ごみの分別ルールをお守りください。</li>
            </ul>

            <div style={{ background: "#f4f8ff", border: "1px solid #b0c8e8", padding: "10px 14px", borderRadius: 3, marginTop: 20, fontSize: 13 }}>
              <strong>ごみ収集日程・分別方法の詳細は</strong><br />
              <span style={{ display: "block", marginTop: 6 }}>
                ・<a href="/kurashi/gomi" style={{ color: "var(--link-color)" }}>ごみの出し方・分別（くらし・手続きページ）</a><br />
                ・各ご家庭に配布済みの「令和8年度ごみ収集カレンダー」でもご確認いただけます。
              </span>
            </div>
          </div>

          <PageInfo department="環境対策課" division="廃棄物対策係" tel="0439-88-1293（内線 293）" updated="令和8年12月1日" />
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
