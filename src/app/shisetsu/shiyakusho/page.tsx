import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Sidebar from "@/components/Sidebar";
import PageInfo from "@/components/PageInfo";
import type { Metadata } from "next";
import Image from "next/image";

import Glyph from "@/components/Glyph";
import { BUSHO, FLOORS, DAIHYO_TEL, DAIHYO_FAX } from "@/lib/busho";

// フロアごとの部署は、部署マスタ(src/lib/busho.ts)から作る
const FLOOR_EXTRA: Record<string, string> = { "1階": "自動交付機（2台）", "2階": "会議室（第1〜第3）", "4階": "議場、委員会室" };
export const metadata: Metadata = { title: "日野原市役所のご案内" };

export default function Page() {
  return (
    <>
      <SiteHeader current="/shisetsu" />
      <div className="main-container">
        <main className="main-content">
          <div className="breadcrumb">
            <Link href="/">トップ</Link><span>›</span>
            <a href="/shisetsu">施設案内</a><span>›</span>
            <span>日野原市役所</span>
          </div>
          <h1 className="page-title">日野原市役所のご案内</h1>

          <div style={{ marginBottom: 16, borderRadius: 4, overflow: "hidden", maxHeight: 220, position: "relative" }}>
            <Image
              src="/images/facilities/facility-shiyakusho.png"
              alt="日野原市役所 外観"
              width={740}
              height={220}
              style={{ objectFit: "cover", objectPosition: "center", width: "100%", height: 220 }}
            />
          </div>

          <div className="content-box">
            <h3>基本情報</h3>
            <table className="content-table">
              <tbody>
                <tr><th>所在地</th><td>〒299-1401　千葉県日野原市中央1丁目1番地1号</td></tr>
                <tr><th>代表電話</th><td>{DAIHYO_TEL}</td></tr>
                <tr><th>FAX</th><td>{DAIHYO_FAX}</td></tr>
                <tr><th>開庁時間</th><td>平日 午前8時30分〜午後5時15分（土日祝・年末年始を除く）</td></tr>
                <tr><th>時間外窓口</th><td>毎月第2・第4土曜日 午前8時30分〜正午（住民票・印鑑証明の交付のみ）</td></tr>
                <tr><th>駐車場</th><td>市役所前駐車場（無料・120台）　障がい者用駐車スペース6台</td></tr>
              </tbody>
            </table>
          </div>

          <div className="content-box">
            <h3>フロアガイド</h3>
            <table className="content-table">
              <thead><tr><th>階</th><th>主な窓口・部署</th></tr></thead>
              <tbody>
                {FLOORS.map((f) => (
                  <tr key={f}><td>{f}</td><td>{[...BUSHO.filter((b) => b.floor === f).map((b) => b.name), ...(FLOOR_EXTRA[f] ? [FLOOR_EXTRA[f]] : [])].join("、")}</td></tr>
                ))}
                <tr><td>地下1階</td><td>食堂（平日11:00〜14:00）、印刷室、倉庫</td></tr>
              </tbody>
            </table>
          </div>

          <div className="content-box">
            <h3>主な窓口の電話番号</h3>
            <table className="content-table">
              <tbody>
                {BUSHO.filter((b) => b.inquiry).map((b) => (
                  <tr key={b.name}><th>{b.name}（{b.inquiry!.label}）</th><td><Glyph name="phone" /> {b.tel}</td></tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="content-box">
            <h3>アクセス</h3>
            <table className="content-table">
              <tbody>
                <tr><th>バス</th><td>市営ひのはらバス「市役所前」停留所下車すぐ（日野原中央バスターミナルより約8分）</td></tr>
                <tr><th>最寄り駅</th><td>JR内房線「君津駅」（君津駅南口より市営バス「日野原中央行き」乗車 約35分）</td></tr>
                <tr><th>車</th><td>館山自動車道 君津ICより約35分。国道沿い。</td></tr>
              </tbody>
            </table>
          </div>
          <PageInfo department="総務課" updated="令和6年4月1日" />
        </main>
        <Sidebar />
      </div>
      <SiteFooter />
    </>
  );
}
