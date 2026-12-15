import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Sidebar from "@/components/Sidebar";
import PageInfo from "@/components/PageInfo";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "令和8年度 高齢者肺炎球菌ワクチン定期接種のご案内（65歳以上の方へ）",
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
            <span>令和8年度 高齢者肺炎球菌ワクチン定期接種のご案内</span>
          </div>

          <div style={{ background: "#f8f8f8", border: "1px solid var(--border-light)", padding: "8px 12px", marginBottom: 12, fontSize: 12, color: "#555", display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
            <span>発信日：2026年12月15日</span>
            <span>担当課：健康推進課</span>
            <span className="news-tag info" style={{ fontSize: 11 }}>お知らせ</span>
          </div>

          <h1 className="page-title">令和8年度 高齢者肺炎球菌ワクチン定期接種のご案内（65歳以上の方へ）</h1>

          <div className="content-box" style={{ fontSize: 13, lineHeight: 1.9 }}>
            <p>
              日野原市では、65歳以上の市民を対象に高齢者肺炎球菌ワクチン（23価肺炎球菌多糖体ワクチン）の定期接種を実施しています。令和9年3月31日（水）まで接種を受けられます。まだお済みでない方はお早めにご利用ください。
            </p>

            <div style={{ background: "#f0f4fa", border: "1px solid #b8c8e0", padding: "12px 16px", borderRadius: 3, marginBottom: 16 }}>
              <strong style={{ fontSize: 13 }}>接種期間</strong><br />
              <span style={{ fontSize: 14, fontWeight: "bold" }}>令和8年10月1日（木）〜令和9年3月31日（水）</span><br />
              <span style={{ fontSize: 12, color: "#666", marginTop: 4, display: "block" }}>
                ※期間内であっても、ワクチンの在庫状況により接種できない場合があります。事前に医療機関へご確認ください。
              </span>
            </div>

            <h3 style={{ fontSize: 13, marginTop: 20, marginBottom: 8 }}>対象者</h3>
            <ul style={{ paddingLeft: 20, marginBottom: 12 }}>
              <li>接種日において日野原市に住民登録がある方</li>
              <li>令和8年度内（令和9年3月31日まで）に満65歳・70歳・75歳・80歳・85歳・90歳・95歳・100歳になる方</li>
              <li>過去に23価肺炎球菌多糖体ワクチンの定期接種を受けたことがない方</li>
            </ul>
            <p style={{ fontSize: 12, color: "#666" }}>
              ※ 対象の方には、令和8年9月下旬に「予防接種のご案内」をお送りしています。案内が届いていない場合は健康推進課にご相談ください。
            </p>

            <h3 style={{ fontSize: 13, marginTop: 20, marginBottom: 8 }}>自己負担額</h3>
            <p>
              <strong>2,000円</strong>（接種費用から市が助成した額を差し引いた自己負担分です）
            </p>
            <p style={{ fontSize: 12, color: "#666" }}>
              ※ 生活保護受給者および市民税非課税世帯の方は自己負担が免除されます。接種前に健康推進課へご申請ください。
            </p>

            <h3 style={{ fontSize: 13, marginTop: 20, marginBottom: 8 }}>接種の受け方</h3>
            <ol style={{ paddingLeft: 20, marginBottom: 12 }}>
              <li>市内の指定医療機関に電話でご予約ください。</li>
              <li>接種当日は、送付した<strong>「予防接種予診票」</strong>と健康保険証（またはマイナンバーカード）をご持参ください。</li>
              <li>窓口で自己負担額（2,000円）をお支払いください。</li>
            </ol>
            <p style={{ fontSize: 12, color: "#666" }}>
              ※ 予診票を紛失した場合は、健康推進課窓口または各指定医療機関で再発行できます。本人確認書類をお持ちください。
            </p>

            <h3 style={{ fontSize: 13, marginTop: 20, marginBottom: 8 }}>市内指定医療機関（主な例）</h3>
            <ul style={{ paddingLeft: 20, marginBottom: 12 }}>
              <li>日野原市民病院　内科（中央地区 市役所通り）</li>
              <li>みやもと内科クリニック（北部地区 北部センター前）</li>
              <li>原野診療所（原野地区 下原）</li>
              <li>白嶺地区診療センター（白嶺地区）</li>
            </ul>
            <p style={{ fontSize: 12, color: "#666" }}>
              ※ 指定医療機関の一覧は健康推進課窓口でお渡しします。市外の医療機関では定期接種の対象外となります。
            </p>

            <h3 style={{ fontSize: 13, marginTop: 20, marginBottom: 8 }}>肺炎球菌感染症について</h3>
            <p>
              肺炎球菌感染症は、主に高齢者や免疫力の低下した方に重篤な肺炎・髄膜炎・敗血症などを引き起こす感染症です。冬季は感染リスクが高まる時期です。ワクチン接種により感染症の予防と重症化防止が期待できます。
            </p>

            <div style={{ background: "#f0f7f0", border: "1px solid #a8cca8", padding: "10px 14px", borderRadius: 3, marginTop: 20, fontSize: 13 }}>
              <strong>【インフルエンザワクチンとの同時接種について】</strong><br />
              インフルエンザワクチンとの同時接種は可能です。接種を希望する場合は医療機関にご相談ください。
            </div>
          </div>

          <PageInfo department="健康推進課" division="感染症対策係" updated="令和8年12月15日" />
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
