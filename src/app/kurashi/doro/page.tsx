import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Sidebar from "@/components/Sidebar";
import PageInfo from "@/components/PageInfo";
import type { Metadata } from "next";

import Glyph from "@/components/Glyph";
export const metadata: Metadata = {
  title: "道路・河川・公共交通",
};

export default function DoroPage() {
  return (
    <>
      <SiteHeader current="/kurashi" />
      <div className="main-container">
        <main className="main-content">
          <div className="breadcrumb">
            <Link href="/">トップ</Link><span>›</span><a href="/kurashi">くらし・手続き</a><span>›</span><span>道路・河川・公共交通</span>
          </div>

          <h1 className="page-title">道路・河川・公共交通</h1>

          <div className="content-box">
            <h2 className="section-title">道路の損傷・陥没の通報</h2>
            <p>市道の穴、路面の陥没、側溝の破損、道路標識の損傷などを発見された場合はご連絡ください。</p>
            <table className="content-table">
              <tbody>
                <tr>
                  <th>通報先（建設課）</th>
                  <td><Glyph name="phone" /> 0100-88-1130</td>
                </tr>
                <tr>
                  <th>受付時間</th>
                  <td>24時間受付（夜間・休日は当直室が対応）</td>
                </tr>
                <tr>
                  <th>市ウェブサイト</th>
                  <td>道路損傷通報フォームから写真付きで通報可能</td>
                </tr>
              </tbody>
            </table>
            <p>※国道・県道の通報先はそれぞれ千葉国道事務所（<Glyph name="phone" /> 043-213-5511）・千葉県君津土木事務所（<Glyph name="phone" /> 0100-56-2100）へお願いします。</p>
          </div>

          <div className="content-box">
            <h2 className="section-title">市道の占用・掘削許可申請</h2>
            <p>ガス管・水道管の設置や電柱の建設など、市道を占用・掘削する場合は事前に許可申請が必要です。</p>
            <h3>必要書類</h3>
            <ul>
              <li>道路占用（掘削）許可申請書</li>
              <li>位置図・平面図・断面図</li>
              <li>工事施工計画書</li>
              <li>写真（現状）</li>
            </ul>
            <h3>審査・許可</h3>
            <ul>
              <li>審査期間：申請受付から約2週間</li>
              <li>占用料：占用物件の種類・面積・期間により算定（道路法施行令に基づく）</li>
              <li>工事完了後は完了届の提出が必要です</li>
            </ul>
          </div>

          <div className="content-box">
            <h2 className="section-title">市営バス・デマンドタクシー</h2>
            <p>市営「ひのはらバス」の路線・時刻表・運賃と、予約制のデマンドタクシーの使い方は「<a href="/kurashi/kotsu">公共交通・バス路線</a>」のページにまとめています。</p>
          </div>
          <div className="content-box">
            <h2 className="section-title">窓口・お問い合わせ</h2>
            <table className="content-table">
              <tbody>
                <tr>
                  <th>窓口</th>
                  <td>建設課（市役所2階）</td>
                </tr>
                <tr>
                  <th>電話番号</th>
                  <td><Glyph name="phone" /> 0100-88-1130</td>
                </tr>
                <tr>
                  <th>開庁時間</th>
                  <td>平日 8:30〜17:15</td>
                </tr>
              </tbody>
            </table>
          </div>
          <PageInfo department="建設課" division="道路係" tel="0100-88-1181（内線 181）" updated="令和8年4月1日" />
        </main>
        <Sidebar />
      </div>
      <SiteFooter />
    </>
  );
}
