import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Sidebar from "@/components/Sidebar";
import PageInfo from "@/components/PageInfo";
import type { Metadata } from "next";

import Glyph from "@/components/Glyph";
export const metadata: Metadata = { title: "がん検診のご案内（令和8年度）" };

export default function Page() {
  return (
    <>
      <SiteHeader current="/kenko" />
      <div className="main-container">
        <main className="main-content">
          <div className="breadcrumb">
            <Link href="/">トップ</Link><span>›</span>
            <a href="/kenko">健康・福祉</a><span>›</span>
            <a href="/kenko/yobosesshu">予防接種・健康診断</a><span>›</span>
            <span>がん検診のご案内（令和8年度）</span>
          </div>
          <h1 className="page-title">がん検診のご案内（令和8年度）</h1>
          
          <div className="content-box">
            <h3>令和8年度 各種がん検診</h3>
            <table className="content-table">
              
              <tbody>
                <tr><th>胃がん検診</th><td>対象：40歳以上　費用：1,200円　方法：バリウム検査または胃カメラを選べます</td></tr>
                <tr><th>肺がん検診</th><td>対象：40歳以上　費用：500円（喫煙歴のある50〜64歳の方は喀痰検査を追加できます・追加300円）</td></tr>
                <tr><th>大腸がん検診</th><td>対象：40歳以上　費用：500円（検査キットは申込後に送付）</td></tr>
                <tr><th>子宮頸がん検診</th><td>対象：20歳以上女性（2年に1回）　費用：700円</td></tr>
                <tr><th>乳がん検診（マンモグラフィ）</th><td>対象：40歳以上女性（2年に1回）　費用：1,300円</td></tr>
                <tr><th>前立腺がん検診（PSA）</th><td>対象：50歳以上男性　費用：500円</td></tr>
              </tbody>
            </table>
          </div>
          <div className="content-box">
            <h3>申込・受診方法</h3>
            <table className="content-table">
              
              <tbody>
                <tr><th>申込方法</th><td>健康推進課への電話申込（<Glyph name="phone" /> 0100-88-1122）または市ウェブフォーム</td></tr>
                <tr><th>申込受付</th><td>令和8年度は6月23日〜7月31日に受け付けました（集団検診は8月〜11月）。令和9年度の日程は、決まりしだいお知らせします</td></tr>
                <tr><th>自己負担の免除</th><td>市民税非課税世帯の方・生活保護を受けている方は、申込時にお申し出ください</td></tr>
                <tr><th>受診場所</th><td>市保健センター・市内指定医療機関・巡回会場</td></tr>
                <tr><th>結果通知</th><td>受診後3〜6週間で郵送</td></tr>
                <tr><th>精密検査が必要な場合</th><td>要精密検査通知が届いた方は必ず専門医を受診してください</td></tr>
              </tbody>
            </table>
          </div>
          <div style={{ padding: 14, background: "var(--bg-section)", border: "1px solid var(--border-light)", fontSize: 12.5, lineHeight: 1.9, borderRadius: "0 0 var(--radius-sm) var(--radius-sm)" }}>
            <strong>お問い合わせ</strong>　健康推進課　<Glyph name="phone" /> 0100-88-1122
          </div>
          <PageInfo department="健康推進課" division="保健係" tel="0100-88-1167（内線 167）" updated="令和7年4月1日" />
        </main>
        <Sidebar />
      </div>
      <SiteFooter />
    </>
  );
}
