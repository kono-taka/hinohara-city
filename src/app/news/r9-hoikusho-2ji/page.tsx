import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Sidebar from "@/components/Sidebar";
import PageInfo from "@/components/PageInfo";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "令和9年4月入所分 保育所・認定こども園の二次申込のご案内（1月6日〜1月31日）",
};

export default function Page() {
  return (
    <>
      <SiteHeader />
      <div className="main-container">
        <main className="main-content">
          <div className="breadcrumb">
            <Link href="/">トップ</Link><span>›</span>
            <a href="/news">お知らせ・新着情報</a><span>›</span>
            <span>保育所・認定こども園の二次申込</span>
          </div>

          <div style={{ background: "#f8f8f8", border: "1px solid var(--border-light)", padding: "8px 12px", marginBottom: 12, fontSize: 12, color: "#555", display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
            <span>発信日：2027年1月1日</span>
            <span>担当課：子育て支援課</span>
            <span className="news-tag info" style={{ fontSize: 11 }}>お知らせ</span>
          </div>

          <h1 className="page-title">令和9年4月入所分 保育所・認定こども園の二次申込のご案内（1月6日〜1月31日）</h1>

          <div className="content-box" style={{ fontSize: 13, lineHeight: 1.9 }}>
            <p>
              令和9年4月に保育所・認定こども園へ入所を希望する方のための二次申込を、<strong>令和9年1月6日（水）から1月31日（日）まで</strong>受け付けます。令和8年11月までの一次申込で入所先が決まらなかった方と、4月からの入所をこれから希望する方が対象です。
            </p>

            <h3 style={{ fontSize: 13, marginTop: 20, marginBottom: 8 }}>申込の方法と受付時間</h3>
            <table className="content-table">
              <tbody>
                <tr><th>受付期間</th><td>令和9年1月6日（水）〜1月31日（日）</td></tr>
                <tr><th>窓口</th><td>市役所3階 子育て支援課 保育係。月〜金曜日 8:30〜17:15。土曜日・日曜日は窓口がお休みのため、窓口での受付は<strong>1月29日（金）まで</strong>です。</td></tr>
                <tr><th>マイナポータル</th><td>受付期間中は時間を問わず申し込めます。最終日は1月31日（日）です。</td></tr>
                <tr><th>申込書</th><td>市役所窓口、各保育所の窓口で配布しています。市ウェブからもダウンロードできます（<Link href="/shinsei">各種申請書ダウンロード</Link>・様式第30号）。</td></tr>
                <tr><th>主な書類</th><td>入所申込書、就労証明書、源泉徴収票など。世帯の状況によって必要な書類が変わります。</td></tr>
              </tbody>
            </table>

            <h3 style={{ fontSize: 13, marginTop: 20, marginBottom: 8 }}>申込の前に確かめていただきたいこと</h3>
            <ul style={{ paddingLeft: 20, marginBottom: 12 }}>
              <li>就労証明書は、勤務先に作成を依頼してから手元に届くまで日数がかかることがあります。早めにご依頼ください。</li>
              <li>年末年始の休業のため、市役所の窓口は<strong>1月4日（月）</strong>から再開します。二次申込の受付開始は1月6日（水）です。</li>
              <li>園ごとの特色や所在地は、<Link href="/kyoiku/hoiku">市内の保育所・認定こども園の一覧</Link>をご覧ください。</li>
              <li>3〜5歳児は、幼児教育・保育の無償化の対象です。0〜2歳児の保育料は世帯の所得に応じて決まります。</li>
            </ul>

            <h3 style={{ fontSize: 13, marginTop: 20, marginBottom: 8 }}>これからの流れ</h3>
            <p>
              受付期間の終了後に、利用調整（入所先を決める作業）を行い、令和9年4月1日の入所につなげます。年度の途中から入所を希望される場合は、年間を通して随時受け付けています。
            </p>
            <p>
              申込の時期・保育料の目安など、くわしくは<Link href="/kenko/kosodate/nyusho">保育所・認定こども園の入所申込</Link>をご覧ください。お子さんの年齢から手続きを探すときは、<Link href="/kosodate/nenrei">年齢・時期から探す子育ての手続き</Link>もご利用いただけます。
            </p>

            <h3 style={{ fontSize: 13, marginTop: 20, marginBottom: 8 }}>お問い合わせ</h3>
            <p>
              子育て支援課 保育係（市役所3階）　電話 0100-88-1172（内線 172）。1月4日（月）から、平日 8:30〜17:15に承ります。
            </p>
          </div>

          <PageInfo department="子育て支援課" division="保育係" updated="令和9年1月1日" />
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
