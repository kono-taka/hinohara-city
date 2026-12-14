import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Sidebar from "@/components/Sidebar";
import PageInfo from "@/components/PageInfo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "令和8年度 帯状疱疹ワクチンの定期接種のご案内",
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
            <span>令和8年度 帯状疱疹ワクチンの定期接種のご案内</span>
          </div>

          <div style={{ background: "#f8f8f8", border: "1px solid var(--border-light)", padding: "8px 12px", marginBottom: 12, fontSize: 12, color: "#555", display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
            <span>発信日：2026年7月17日</span>
            <span>担当課：健康推進課</span>
            <span className="news-tag info" style={{ fontSize: 11 }}>お知らせ</span>
          </div>

          <h1 className="page-title">令和8年度 帯状疱疹ワクチンの定期接種のご案内</h1>

          <div className="content-box" style={{ fontSize: 13, lineHeight: 1.9 }}>
            <p>
              帯状疱疹ワクチンは、令和7年4月から予防接種法にもとづく定期接種になりました。令和8年度の対象の方には、4月に予診票と通知書をお送りしています。帯状疱疹は免疫力が低下した際に発症しやすく、高齢者では後遺症（帯状疱疹後神経痛）が長引く場合があります。
            </p>

            <h3 style={{ fontSize: 13, marginTop: 20, marginBottom: 8 }}>対象者</h3>
            <p>接種日に日野原市に住民登録があり、これまでに帯状疱疹ワクチンの定期接種を受けていない、次のどちらかの方です。</p>
            <ul style={{ paddingLeft: 20, marginBottom: 12 }}>
              <li>令和8年度中に65歳・70歳・75歳・80歳・85歳・90歳・95歳・100歳になる方（令和11年度までの経過措置。令和12年度からは65歳になる方）</li>
              <li>接種日に60〜64歳で、HIVによる免疫の機能の障害があり、日常生活がほとんど不可能な程度の方（身体障害者手帳1級相当）</li>
            </ul>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, marginBottom: 12 }}>
              <thead>
                <tr style={{ background: "#eef3f8" }}>
                  <th style={{ border: "1px solid #ccc", padding: "6px 10px", textAlign: "left" }}>年齢（令和9年3月31日時点）</th>
                  <th style={{ border: "1px solid #ccc", padding: "6px 10px", textAlign: "left" }}>生年月日</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["65歳", "昭和36年4月2日〜昭和37年4月1日"],
                  ["70歳", "昭和31年4月2日〜昭和32年4月1日"],
                  ["75歳", "昭和26年4月2日〜昭和27年4月1日"],
                  ["80歳", "昭和21年4月2日〜昭和22年4月1日"],
                  ["85歳", "昭和16年4月2日〜昭和17年4月1日"],
                  ["90歳", "昭和11年4月2日〜昭和12年4月1日"],
                  ["95歳", "昭和6年4月2日〜昭和7年4月1日"],
                  ["100歳", "大正15年4月2日〜昭和2年4月1日"],
                ].map(([age, born]) => (
                  <tr key={age}>
                    <td style={{ border: "1px solid #ccc", padding: "6px 10px" }}>{age}</td>
                    <td style={{ border: "1px solid #ccc", padding: "6px 10px" }}>{born}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <h3 style={{ fontSize: 13, marginTop: 20, marginBottom: 8 }}>ワクチンの種類と自己負担額</h3>
            <p>どちらか1種類を選んで接種します。</p>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ background: "#eef3f8" }}>
                  <th style={{ border: "1px solid #ccc", padding: "6px 10px", textAlign: "left" }}>ワクチンの種類</th>
                  <th style={{ border: "1px solid #ccc", padding: "6px 10px", textAlign: "left" }}>接種回数</th>
                  <th style={{ border: "1px solid #ccc", padding: "6px 10px", textAlign: "left" }}>自己負担額（1回あたり）</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["生ワクチン（乾燥弱毒生水痘ワクチン「ビケン」）", "1回", "2,500円"],
                  ["組換えワクチン（シングリックス）", "2回（2か月以上の間隔をあける）", "6,500円"],
                ].map(([type, times, cost]) => (
                  <tr key={type}>
                    <td style={{ border: "1px solid #ccc", padding: "6px 10px" }}>{type}</td>
                    <td style={{ border: "1px solid #ccc", padding: "6px 10px" }}>{times}</td>
                    <td style={{ border: "1px solid #ccc", padding: "6px 10px" }}>{cost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p style={{ marginTop: 8, color: "#666", fontSize: 12 }}>
              ※ 市民税非課税世帯の方と生活保護を受けている方は、自己負担はありません。接種の前に健康推進課で免除の手続きをしてください。<br />
              ※ 生ワクチンは、病気や治療によって免疫が低下している方は接種できません。
            </p>

            <h3 style={{ fontSize: 13, marginTop: 20, marginBottom: 8 }}>接種期間</h3>
            <p>令和8年4月1日（水）〜令和9年3月31日（水）。期間を過ぎると、定期接種として受けることはできません。組換えワクチンは、2回目も3月31日までに受けられるよう、1回目を1月末までに受けてください。</p>

            <h3 style={{ fontSize: 13, marginTop: 20, marginBottom: 8 }}>接種場所・受け方</h3>
            <p>
              市内の指定医療機関に予約し、お送りした予診票と通知書、マイナンバーカードなど本人確認ができるものを持って接種を受けてください。自己負担額は医療機関の窓口でお支払いください。
            </p>
            <p>
              予診票をなくした方、年度の途中で転入した方は、健康推進課へご連絡ください。
            </p>

            <h3 style={{ fontSize: 13, marginTop: 20, marginBottom: 8 }}>市内指定医療機関（一部）</h3>
            <ul style={{ paddingLeft: 20, marginBottom: 12 }}>
              <li>日野原市民病院　内科・皮膚科（中央地区 市役所通り）</li>
              <li>みやもと内科クリニック（北部地区 北部センター前）</li>
              <li>原野診療所（原野地区 下原）</li>
              <li>白嶺地区診療センター（白嶺地区）</li>
            </ul>
            <p style={{ color: "#666", fontSize: 12 }}>
              ※ 指定医療機関の詳細は健康推進課へお問い合わせいただくか、市公式ホームページの「指定医療機関一覧」をご確認ください。
            </p>

            <div style={{ background: "#f0f4ff", border: "1px solid #b0c4e8", padding: "10px 14px", borderRadius: 3, marginTop: 20, fontSize: 13 }}>
              <strong>【ご注意】</strong><br />
              対象の年齢でない方の接種は任意接種となり、費用は全額自己負担です。接種を受ける前に、かかりつけ医または接種医療機関にご相談ください。
            </div>
          </div>

          <PageInfo department="健康推進課" division="健康づくり係" updated="令和8年12月14日" />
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
