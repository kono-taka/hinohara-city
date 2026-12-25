import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Sidebar from "@/components/Sidebar";
import PageInfo from "@/components/PageInfo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "令和9年 市民税・県民税の申告と確定申告の受付について（準備のお願い）",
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
            <span>令和9年 市民税・県民税の申告と確定申告の受付について（準備のお願い）</span>
          </div>

          <div style={{ background: "#f8f8f8", border: "1px solid var(--border-light)", padding: "8px 12px", marginBottom: 12, fontSize: 12, color: "#555", display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
            <span>発信日：2026年12月25日</span>
            <span>担当課：税務課</span>
            <span className="news-tag info" style={{ fontSize: 11 }}>お知らせ</span>
          </div>

          <h1 className="page-title">令和9年 市民税・県民税の申告と確定申告の受付について（準備のお願い）</h1>

          <div className="content-box" style={{ fontSize: 13, lineHeight: 1.9 }}>
            <p>
              令和8年分の所得税の確定申告と、令和9年度の市民税・県民税の申告は、令和9年2月16日（火）から令和9年3月15日（月）までです。税務課では、この期間に日野原市民文化センターで申告相談を行います。混み合いますので、年明けから書類のご準備をお願いいたします。
            </p>

            <div style={{ background: "#fffbf0", border: "1px solid #e0c060", padding: "10px 14px", borderRadius: 3, marginBottom: 20 }}>
              <strong>【申告期間】</strong><br />
              令和9年2月16日（火）〜 令和9年3月15日（月）
            </div>

            <h3 style={{ fontSize: 13, marginTop: 20, marginBottom: 8 }}>1．申告相談の会場と日程</h3>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, marginBottom: 12 }}>
              <tbody>
                {[
                  ["会場", "日野原市民文化センター"],
                  ["期間", "令和9年2月16日（火）〜 3月15日（月）"],
                  ["受付時間", "午前9時〜午後4時（受付は午後3時30分まで）"],
                  ["日曜日の開設", "令和9年2月21日（日）に開設します。ほかの土曜日・日曜日・祝日は休みです。"],
                ].map(([k, v]) => (
                  <tr key={k}>
                    <th style={{ border: "1px solid #ccc", padding: "6px 10px", background: "#f5f5f5", whiteSpace: "nowrap", width: 140, textAlign: "left", fontWeight: "normal" }}>{k}</th>
                    <td style={{ border: "1px solid #ccc", padding: "6px 10px" }}>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <h3 style={{ fontSize: 13, marginTop: 24, marginBottom: 8 }}>2．申告が必要な方</h3>
            <ul style={{ paddingLeft: 20, marginBottom: 16 }}>
              <li>事業・農業・不動産などの所得があった方</li>
              <li>公的年金のほかに所得があった方、給与を2か所以上から受けていた方</li>
              <li>医療費控除・住宅ローン控除（初年度）・寄附金控除などで還付を受ける方</li>
              <li>令和8年中に収入がなかった方で、国民健康保険税の軽減判定や各種証明が必要な方（市民税・県民税の申告）</li>
            </ul>
            <p style={{ fontSize: 12, color: "#666", marginBottom: 16 }}>
              ※給与のみで勤め先が年末調整を行った方、公的年金のみで扶養親族等申告書を提出済みの方などは、原則として申告は不要です。
            </p>

            <h3 style={{ fontSize: 13, marginTop: 24, marginBottom: 8 }}>3．お持ちいただくもの</h3>
            <ul style={{ paddingLeft: 20, marginBottom: 16 }}>
              <li>マイナンバーカード（ない場合は、通知カードまたは個人番号が確認できる書類と、運転免許証など本人確認書類）</li>
              <li>源泉徴収票、年金の源泉徴収票、事業・農業・不動産の収支内訳が分かる帳簿</li>
              <li>社会保険料・生命保険料・地震保険料の控除証明書、国民年金保険料の控除証明書</li>
              <li>医療費控除を受ける方は、医療費の明細書（領収書は自宅で5年間保管してください）</li>
              <li>還付金の振込先となる口座が分かるもの</li>
            </ul>

            <h3 style={{ fontSize: 13, marginTop: 24, marginBottom: 8 }}>4．ご自宅からの申告</h3>
            <p>
              国税の確定申告は、国税庁の「確定申告書等作成コーナー」から、ご自宅で作成・送信できます。マイナンバーカードと対応するスマートフォンまたはカードリーダーがあれば、e-Taxで送信できます。市民税・県民税の申告書は、税務課窓口に提出するほか、郵送でもお受けします。
            </p>

            <div style={{ background: "#f4f8ff", border: "1px solid #b0c8e8", padding: "10px 14px", borderRadius: 3, marginTop: 20, fontSize: 13 }}>
              <strong>市税のしくみは</strong><br />
              <span style={{ display: "block", marginTop: 6 }}>
                ・<a href="/kurashi/zei" style={{ color: "var(--link-color)" }}>市民税・固定資産税（くらし・手続きページ）</a><br />
                ・<a href="/commons/iryouhi" style={{ color: "var(--link-color)" }}>ひのはらコモンズ（医療費控除の計算）</a>
              </span>
            </div>
          </div>

          <PageInfo department="税務課" division="市民税係" updated="令和8年12月25日" />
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
