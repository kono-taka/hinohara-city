import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Sidebar from "@/components/Sidebar";
import PageInfo from "@/components/PageInfo";
import type { Metadata } from "next";

import Glyph from "@/components/Glyph";
export const metadata: Metadata = {
  title: "冬期間の路面凍結・積雪に関する注意喚起（令和8年度）",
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
            <span>冬期間の路面凍結・積雪に関する注意喚起（令和8年度）</span>
          </div>

          <div style={{ background: "#f8f8f8", border: "1px solid var(--border-light)", padding: "8px 12px", marginBottom: 12, fontSize: 12, color: "#555", display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
            <span>発信日：2026年12月4日</span>
            <span>担当課：建設課</span>
            <span className="news-tag important" style={{ fontSize: 11 }}>重要</span>
          </div>

          <h1 className="page-title">冬期間の路面凍結・積雪に関する注意喚起（令和8年度）</h1>

          <div className="content-box" style={{ fontSize: 13, lineHeight: 1.9 }}>
            <p>
              本市は山間部を多く含む地形のため、12月から2月にかけて市内の市道・農道において路面凍結や積雪が発生しやすくなります。特に白嶺地区・原野地区の山間部および白嶺高原へのアクセス道路周辺では、例年この時期から路面が凍結し始めます。交通事故・転倒事故の防止のため、以下の点にご注意くださいますようお願いいたします。
            </p>

            <div style={{ background: "#fff3f3", border: "1px solid #e08080", padding: "10px 14px", borderRadius: 3, marginBottom: 20 }}>
              <strong>【特に注意が必要な路線・区間（令和8年12月現在）】</strong>
              <ul style={{ paddingLeft: 20, marginTop: 6, marginBottom: 0 }}>
                <li>市道 白嶺高原線（白嶺地区 白嶺登山口〜高原展望台付近）</li>
                <li>市道 原野北部幹線（原野地区 北原交差点〜大平橋付近）</li>
                <li>農道 鷹巣山線（白嶺地区・里山自然公園周辺）</li>
              </ul>
            </div>

            <h3 style={{ fontSize: 13, marginTop: 20, marginBottom: 8 }}>1．路面凍結・積雪時の注意事項</h3>
            <ul style={{ paddingLeft: 20, marginBottom: 16 }}>
              <li><strong>早朝・夜間の走行に特に注意してください。</strong>路面温度が下がりやすい夜明け前から午前9時頃、および日没後は凍結リスクが高まります。</li>
              <li><strong>スタッドレスタイヤの装着またはタイヤチェーンの携行をお願いします。</strong>山間部への往来が多い方は、シーズン前に早めにご準備ください。</li>
              <li>橋梁上（白嶺大橋・原野橋・新田橋など）は周囲の路面よりも先に凍結します。速度を落として慎重に通行してください。</li>
              <li>日陰になりやすい切通し区間や山林に囲まれた道路区間は、日中でも凍結が残っている場合があります。</li>
              <li>大雪が予報されている場合は、不要不急の外出を控えていただくようお願いいたします。</li>
            </ul>

            <h3 style={{ fontSize: 13, marginTop: 24, marginBottom: 8 }}>2．市による凍結防止剤（融雪剤）の散布について</h3>
            <p>
              建設課では、気象情報および道路パトロールの結果に基づき、路面凍結のおそれがある市道に対して凍結防止剤（塩化カルシウム）の散布を実施します。ただし、路線数・延長が多く全ての箇所に即時対応することは困難な場合があります。走行の際は路面状況の変化に常にご注意ください。
            </p>
            <p>
              なお、市が管理する市道以外の道路（県道・国道）の除雪・凍結防止については、千葉県館山土木事務所（<Glyph name="phone" /> 0470-22-1151）および国土交通省関東地方整備局へお問い合わせください。
            </p>

            <h3 style={{ fontSize: 13, marginTop: 24, marginBottom: 8 }}>3．緊急の道路異常（冬期）の通報について</h3>
            <p>
              路面の陥没・亀裂、落下物、倒木など道路上の危険箇所を発見した場合は、建設課（道路維持係）へご連絡ください。夜間・休日は市役所代表番号（<strong>0100-88-1111</strong>）へおかけください。緊急度の高い場合は同番号より当直者へおつなぎします。
            </p>

            <h3 style={{ fontSize: 13, marginTop: 24, marginBottom: 8 }}>4．歩行者・自転車の皆さまへ</h3>
            <ul style={{ paddingLeft: 20, marginBottom: 16 }}>
              <li>歩道・路側帯も凍結・積雪します。滑りにくい靴の着用や杖の使用をお勧めします。高齢の方は特にご注意ください。</li>
              <li>融雪剤散布後は路面に白く粉が残ることがありますが、安全のための措置です。ご理解をお願いいたします。</li>
            </ul>

            <div style={{ background: "#f4f8ff", border: "1px solid #b0c8e8", padding: "10px 14px", borderRadius: 3, marginTop: 20, fontSize: 13 }}>
              <strong>道路状況に関する情報の確認</strong><br />
              <span style={{ display: "block", marginTop: 6 }}>
                ・<a href="/kurashi/doro" style={{ color: "var(--link-color)" }}>道路・公共交通（くらし・手続きページ）</a><br />
                ・気象・積雪情報：<a href="https://www.jma.go.jp/bosai/" style={{ color: "var(--link-color)" }}>気象庁防災気象情報</a>（外部サイト）<br />
                ・道路規制情報：千葉県道路情報提供システム（外部サイト）
              </span>
            </div>
          </div>

          <PageInfo department="建設課" division="道路維持係" tel="0100-88-1261（内線 261）" updated="令和8年12月4日" />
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
