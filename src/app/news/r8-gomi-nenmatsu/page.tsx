import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Sidebar from "@/components/Sidebar";
import PageInfo from "@/components/PageInfo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "年末年始のごみ収集スケジュールについて（令和8年度）",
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
            <span>年末年始のごみ収集スケジュールについて（令和8年度）</span>
          </div>

          <div style={{ background: "#f8f8f8", border: "1px solid var(--border-light)", padding: "8px 12px", marginBottom: 12, fontSize: 12, color: "#555", display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
            <span>発信日：2026年12月4日</span>
            <span>担当課：環境対策課</span>
            <span className="news-tag info" style={{ fontSize: 11 }}>お知らせ</span>
          </div>

          <h1 className="page-title">年末年始のごみ収集スケジュールについて（令和8年度）</h1>

          <div className="content-box" style={{ fontSize: 13, lineHeight: 1.9 }}>
            <p>
              令和8年度の年末年始期間中は、ごみ収集日程が変更となります。各ご家庭のごみ出し計画にご注意いただくとともに、年内のごみは年内にお出しいただけるよう、早めの整理をお願いいたします。
            </p>

            <div style={{ background: "#fffbf0", border: "1px solid #e0c060", padding: "10px 14px", borderRadius: 3, marginBottom: 20 }}>
              <strong>【収集休止期間】</strong><br />
              令和8年12月29日（火）〜 令和9年1月4日（月）の期間は、ごみ収集を休止します。
            </div>

            <h3 style={{ fontSize: 13, marginTop: 20, marginBottom: 8 }}>1．年末最終収集日・年始収集再開日</h3>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, marginBottom: 12 }}>
              <thead>
                <tr style={{ background: "#eef3f8" }}>
                  <th style={{ border: "1px solid #ccc", padding: "6px 10px", textAlign: "left", width: "35%" }}>ごみの種類</th>
                  <th style={{ border: "1px solid #ccc", padding: "6px 10px", textAlign: "left" }}>年末最終収集日</th>
                  <th style={{ border: "1px solid #ccc", padding: "6px 10px", textAlign: "left" }}>年始収集再開日</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["燃やすごみ（可燃ごみ）", "令和8年12月28日（月）", "令和9年1月5日（月）"],
                  ["資源物（缶・びん・ペットボトル）", "令和8年12月27日（土）", "令和9年1月10日（土）"],
                  ["古紙・古布類（集団回収を含む）", "令和8年12月27日（土）", "令和9年1月10日（土）"],
                  ["燃やさないごみ（不燃ごみ）", "令和8年12月19日（金）", "令和9年1月16日（金）"],
                  ["プラスチック製容器包装", "令和8年12月26日（金）", "令和9年1月9日（金）"],
                ].map(([kind, last, first]) => (
                  <tr key={kind}>
                    <td style={{ border: "1px solid #ccc", padding: "6px 10px" }}>{kind}</td>
                    <td style={{ border: "1px solid #ccc", padding: "6px 10px" }}>{last}</td>
                    <td style={{ border: "1px solid #ccc", padding: "6px 10px" }}>{first}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <ul style={{ paddingLeft: 20, marginBottom: 16, fontSize: 13 }}>
              <li>上記日程は、各地区の通常収集曜日にかかわらず適用されます。地区によっては年末最終収集日が異なる場合がありますので、お配りした地区別収集日程表またはごみ収集カレンダーでご確認ください。</li>
              <li>収集日の変更はありませんが、年末は収集量が増加するため、例年よりも収集時間が遅くなる場合があります。ごみは収集日当日の朝8時までに集積場へお出しください。</li>
            </ul>

            <h3 style={{ fontSize: 13, marginTop: 24, marginBottom: 8 }}>2．日野原市環境センター（ごみの直接搬入）の年末年始休業について</h3>
            <p>
              日野原市環境センターは、以下の期間を休業とします。この期間中の直接搬入（持ち込み）はできません。
            </p>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, marginBottom: 12 }}>
              <tbody>
                {[
                  ["年末最終受入日", "令和8年12月28日（月）　受付時間：8:30〜16:30"],
                  ["休業期間", "令和8年12月29日（火）〜 令和9年1月4日（月）（7日間）"],
                  ["年始受入再開", "令和9年1月5日（火）　受付時間：8:30〜（通常通り）"],
                ].map(([k, v]) => (
                  <tr key={k}>
                    <th style={{ border: "1px solid #ccc", padding: "6px 10px", background: "#f5f5f5", whiteSpace: "nowrap", width: 170, textAlign: "left", fontWeight: "normal" }}>{k}</th>
                    <td style={{ border: "1px solid #ccc", padding: "6px 10px" }}>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p style={{ fontSize: 12, color: "#666", marginBottom: 16 }}>
              ※粗大ごみの臨時収集は実施しません。大型ごみの搬入を希望される方は、年末最終受入日（12月28日）までに直接環境センターへお持ちください。
            </p>

            <h3 style={{ fontSize: 13, marginTop: 24, marginBottom: 8 }}>3．年末年始のごみ出しに際してのお願い</h3>
            <ul style={{ paddingLeft: 20, marginBottom: 16 }}>
              <li>年末の大掃除で出る大量のごみは、収集量の集中を避けるため、早めに分けて出してください。</li>
              <li>年末最終収集日を過ぎたごみは、次回収集日（1月5日以降）まで各ご家庭で保管してください。</li>
              <li>収集休止中に集積場へのごみ出しは絶対にしないでください。周辺環境や美観を損なうだけでなく、カラス・害獣の被害にもつながります。</li>
              <li>年始の収集量増加に備えて、収集車の到着時間が通常よりも遅くなる場合があります。ごみは当日朝8時までにお出しいただければ確実に収集いたします。</li>
            </ul>

            <div style={{ background: "#f4f8ff", border: "1px solid #b0c8e8", padding: "10px 14px", borderRadius: 3, marginTop: 20, fontSize: 13 }}>
              <strong>地区別収集日程表・分別方法のご確認は</strong><br />
              <span style={{ display: "block", marginTop: 6 }}>
                ・<a href="/kurashi/gomi" style={{ color: "var(--link-color)" }}>ごみの出し方・分別（くらし・手続きページ）</a><br />
                ・地区別ごみ収集カレンダー（各戸配布済み）/ 環境対策課窓口・市ホームページでも配布
              </span>
            </div>
          </div>

          <PageInfo department="環境対策課" division="廃棄物対策係" tel="0439-88-1293（内線 293）" updated="令和8年12月4日" />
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
