import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Sidebar from "@/components/Sidebar";
import PageInfo from "@/components/PageInfo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "冬期の道路凍結・積雪にご注意ください（令和8年度）",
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
            <span>冬期の道路凍結・積雪にご注意ください（令和8年度）</span>
          </div>

          <div style={{ background: "#f8f8f8", border: "1px solid var(--border-light)", padding: "8px 12px", marginBottom: 12, fontSize: 12, color: "#555", display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
            <span>発信日：2026年12月1日</span>
            <span>担当課：建設課</span>
            <span className="news-tag important" style={{ fontSize: 11 }}>重要</span>
          </div>

          <h1 className="page-title">冬期の道路凍結・積雪にご注意ください（令和8年度）</h1>

          <div className="content-box" style={{ fontSize: 13, lineHeight: 1.9 }}>
            <p>
              12月に入り、市内山間部を中心に気温が氷点下まで低下する日が増えてまいります。道路の凍結・積雪による交通事故が発生しやすい季節となりますことから、市民の皆様に注意点をお知らせします。
            </p>

            <div style={{ background: "#fff4f4", border: "1px solid #e0a0a0", padding: "10px 14px", borderRadius: 3, marginBottom: 20 }}>
              <strong>【特に注意が必要な地区・路線】</strong><br />
              白峰地区（市道白峰高原線・白峰古道周辺）、原野地区（原野川沿い市道・原野橋付近）、北部地区（北部幹線 大沢地内）は、例年12月上旬から路面凍結が確認されています。これらの路線をご通行の際は十分ご注意ください。
            </div>

            <h3 style={{ fontSize: 13, marginTop: 20, marginBottom: 8 }}>1．路面凍結・積雪の特徴と危険箇所</h3>
            <p>
              路面凍結は気温が低い夜間から早朝にかけて特に発生しやすく、晴れた日でも日陰のカーブや橋梁上、交差点前後など水はけの悪い箇所では昼間でも凍結が残る場合があります。見た目には乾いているように見える「ブラックアイスバーン」は大変危険ですので、路面が黒く光って見える際は速度を落としてお通行ください。
            </p>
            <p>
              積雪は例年、白峰地区や原野地区の標高400〜600メートル付近で12月中旬以降に発生する場合があります。今シーズンも気象情報に注意し、早めの冬タイヤへの交換をお願いします。
            </p>

            <h3 style={{ fontSize: 13, marginTop: 24, marginBottom: 8 }}>2．冬期間の安全運転について</h3>
            <ul style={{ paddingLeft: 20, marginBottom: 12 }}>
              <li><strong>スタッドレスタイヤへの早めの交換をお願いします。</strong>チェーンについても、常時車内に携帯することをお勧めします。</li>
              <li>スピードを出しすぎず、車間距離を十分に取って走行してください。急ブレーキ・急ハンドルは大変危険です。</li>
              <li>橋梁上・トンネル出入口・日陰のカーブは特に凍結しやすいため、速度を落とし慎重にご通行ください。</li>
              <li>歩行者の方は、滑りにくい靴の着用や杖の活用をお勧めします。特に高齢の方は転倒事故に十分ご注意ください。</li>
            </ul>

            <h3 style={{ fontSize: 13, marginTop: 24, marginBottom: 8 }}>3．市による凍結防止剤の散布について</h3>
            <p>
              建設課では、市道の凍結が予想される時期に、主要路線への凍結防止剤（塩化カルシウム）の散布を実施します。12月から3月にかけて、気象予報に応じて随時対応します。なお、農道・里道（法定外公共物）については市による散布対象外となりますのでご了承ください。
            </p>
            <p>
              また、凍結防止剤は各地区の自治会・区長を通じて無償配布しております。今年度分の申込は既に受付を終了していますが、追加配布を希望される地区は建設課までご相談ください。
            </p>

            <h3 style={{ fontSize: 13, marginTop: 24, marginBottom: 8 }}>4．道路の異常・危険箇所の通報について</h3>
            <p>
              市道の凍結・積雪による通行に危険な箇所をご発見の際は、建設課（道路維持係）までお知らせください。夜間・休日のご連絡は、市役所代表電話（0439-88-1111）の自動応答にて緊急連絡先をご案内します。
            </p>

            <div style={{ background: "#f4f8ff", border: "1px solid #b0c8e8", padding: "10px 14px", borderRadius: 3, marginTop: 20, fontSize: 13 }}>
              <strong>道路の凍結・通行障害に関するご連絡先</strong><br />
              <span style={{ display: "block", marginTop: 6 }}>
                建設課 道路維持係　☎ 0439-88-1265（内線 265）<br />
                受付時間：平日 8:30〜17:15 ／ 夜間・休日は市役所代表電話（0439-88-1111）
              </span>
            </div>
          </div>

          <PageInfo department="建設課" division="道路維持係" tel="0439-88-1265（内線 265）" updated="令和8年12月1日" />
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
