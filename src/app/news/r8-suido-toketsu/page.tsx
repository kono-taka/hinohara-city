import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Sidebar from "@/components/Sidebar";
import PageInfo from "@/components/PageInfo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "冬季の水道管凍結・破裂防止対策について（令和8年度）",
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
            <span>冬季の水道管凍結・破裂防止対策について（令和8年度）</span>
          </div>

          <div style={{ background: "#f8f8f8", border: "1px solid var(--border-light)", padding: "8px 12px", marginBottom: 12, fontSize: 12, color: "#555", display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
            <span>発信日：2026年12月8日</span>
            <span>担当課：上下水道課</span>
            <span className="news-tag info" style={{ fontSize: 11 }}>お知らせ</span>
          </div>

          <h1 className="page-title">冬季の水道管凍結・破裂防止対策について（令和8年度）</h1>

          <div className="content-box" style={{ fontSize: 13, lineHeight: 1.9 }}>
            <p>
              本市は山間部を多く含む地形のため、12月から2月にかけて最低気温が0℃を下回る日が多くなります。特に白嶺地区・原野地区など標高の高いエリアでは、早朝の気温が－5℃以下に達することもあり、屋外に露出した水道管や蛇口が凍結・破裂するおそれがあります。水道管の凍結・破裂は突然の断水や高額の修理費につながりますので、事前の対策をお願いいたします。
            </p>

            <div style={{ background: "#fff3f3", border: "1px solid #e08080", padding: "10px 14px", borderRadius: 3, marginBottom: 20 }}>
              <strong>【特に凍結しやすい箇所】</strong>
              <ul style={{ paddingLeft: 20, marginTop: 6, marginBottom: 0 }}>
                <li>屋外の露出配管（北向きや日当たりの悪い場所）</li>
                <li>建物の外壁沿い・床下の給水管</li>
                <li>長期間使用していない別荘・空き家等の給水管</li>
                <li>量水器（水道メーター）ボックス内の配管</li>
              </ul>
            </div>

            <h3 style={{ fontSize: 13, marginTop: 20, marginBottom: 8 }}>1．凍結を防ぐための対策</h3>

            <h4 style={{ fontSize: 13, marginTop: 14, marginBottom: 6, fontWeight: "bold" }}>（1）保温材の取り付け</h4>
            <p>
              屋外に露出している水道管には、水道用保温チューブ・発泡スチロール製保温材・布テープ等を巻き付けて保温してください。ホームセンターで市販されている保温材が手軽に入手でき有効です。特に外気に触れやすい継手部分（エルボ・チーズ等）や蛇口付近は重点的に保温してください。
            </p>

            <h4 style={{ fontSize: 13, marginTop: 14, marginBottom: 6, fontWeight: "bold" }}>（2）水抜き（元栓を閉める）</h4>
            <p>
              長期間家を留守にされる場合や、夜間に厳しい冷え込みが予想される場合は、水道の元栓（止水栓）を閉め、各蛇口を開けて管内に残った水を出し切ってください。元栓は、玄関付近の地面に埋設された量水器ボックス内、または外壁の水道メーター付近にあります。ご不明な場合は上下水道課へお問い合わせください。
            </p>

            <h4 style={{ fontSize: 13, marginTop: 14, marginBottom: 6, fontWeight: "bold" }}>（3）夜間に細く水を流し続ける</h4>
            <p>
              急激な冷え込みが予想される夜間には、蛇口から細く水を流し続けることで管内に水の流れをつくり、凍結しにくくなります。ただし水道料金がかかりますので、最小限（鉛筆の芯程度）にとどめてください。
            </p>

            <h3 style={{ fontSize: 13, marginTop: 24, marginBottom: 8 }}>2．凍結してしまった場合の対処法</h3>
            <ul style={{ paddingLeft: 20, marginBottom: 16 }}>
              <li>凍結箇所にタオル等を当て、<strong>ぬるま湯（40〜50℃程度）をゆっくりかけて</strong>解凍してください。熱湯を直接かけると管が急激に膨張して破裂するおそれがありますので、絶対にお使いにならないでください。</li>
              <li>市販の電気式解凍テープ（ヒーターテープ）も有効です。</li>
              <li>自然に気温が上昇すれば、自然解凍することがあります。無理に力を加えないでください。</li>
            </ul>

            <h3 style={{ fontSize: 13, marginTop: 24, marginBottom: 8 }}>3．破裂してしまった場合の対処法</h3>
            <div style={{ background: "#fffbf0", border: "1px solid #e0c060", padding: "10px 14px", borderRadius: 3, marginBottom: 16 }}>
              <ol style={{ paddingLeft: 20, margin: 0 }}>
                <li><strong>ただちに水道の元栓（止水栓）を閉めてください。</strong>被害の拡大を防ぐため、まず元栓を閉めることが最優先です。</li>
                <li style={{ marginTop: 6 }}>水道管の修理は市では行っておりません。<strong>指定給水装置工事事業者（水道局指定業者）</strong>へ修理をご依頼ください。</li>
                <li style={{ marginTop: 6 }}>指定業者の一覧は、<a href="/kurashi/suido" style={{ color: "var(--link-color)" }}>上下水道のご案内（くらし・手続きページ）</a>または上下水道課窓口でご確認ください。</li>
              </ol>
            </div>
            <p style={{ fontSize: 12, color: "#666" }}>
              ※漏水が確認できない場合でも、水道メーターの針が動いていれば管内で漏れている可能性があります。上下水道課へご相談ください。
            </p>

            <h3 style={{ fontSize: 13, marginTop: 24, marginBottom: 8 }}>4．長期不在（別荘・空き家）の方へ</h3>
            <p>
              冬期間に長期不在となる別荘・空き家等をお持ちの方は、給水管内の水を完全に抜いておくことを強くお勧めします。管内に水が残ったまま長期間放置すると、凍結・破裂した場合の発見が遅れ、被害が大きくなるおそれがあります。水抜きの方法については、上下水道課へお問い合わせください。
            </p>

            <div style={{ background: "#f4f8ff", border: "1px solid #b0c8e8", padding: "10px 14px", borderRadius: 3, marginTop: 20, fontSize: 13 }}>
              <strong>水道の漏水・断水（緊急時）の連絡先</strong><br />
              <span style={{ display: "block", marginTop: 6 }}>
                緊急の漏水・断水が発生した場合は、夜間・休日でも対応いたします。<br />
                上下水道課 緊急専用：<strong>0100-88-1275</strong>（24時間対応）
              </span>
            </div>
          </div>

          <PageInfo department="上下水道課" division="給水管理係" tel="0100-88-3131（内線 283）" updated="令和8年12月8日" />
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
