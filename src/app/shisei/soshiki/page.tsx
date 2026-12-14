import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Sidebar from "@/components/Sidebar";
import PageInfo from "@/components/PageInfo";
import type { Metadata } from "next";
import { BUSHO, FLOORS, DAIHYO_TEL } from "@/lib/busho";

export const metadata: Metadata = { title: "組織・部署案内" };

// 部署の一覧は、部署マスタ(src/lib/busho.ts)から作る。部署名・電話番号・内線を直すときは、そちらを直す
const floors = FLOORS.map((floor) => ({ floor, depts: BUSHO.filter((b) => b.floor === floor) }));

export default function SoshikiPage() {
  return (
    <>
      <SiteHeader current="/shisei" />
      <div className="main-container">
        <main className="main-content">
          <nav className="breadcrumb">
            <Link href="/">トップ</Link> › <a href="/shisei">市政情報</a> › 組織・部署案内
          </nav>
          <h1 className="page-title">組織・部署案内</h1>

          <div className="content-box" style={{ marginBottom: 16 }}>
            <p style={{ fontSize: 13, lineHeight: 1.9, margin: 0 }}>
              日野原市役所の各部署の所在階・電話番号・担当業務をご案内します。お問い合わせの際は、担当部署に直接おかけいただくとスムーズです。<br />
              <strong>代表電話：{DAIHYO_TEL}</strong>（平日 8:30〜17:15）
            </p>
          </div>

          {floors.map((floor, fi) => (
            <div key={fi} style={{ marginBottom: 20 }}>
              <div className="section-title">{floor.floor}</div>
              <div style={{ border: "1px solid var(--border-light)", borderTop: "none", background: "#fff" }}>
                <table className="content-table" style={{ margin: 0 }}>
                  <thead>
                    <tr>
                      <th style={{ width: 150 }}>部署名</th>
                      <th style={{ width: 170 }}>電話番号（内線）</th>
                      <th>主な担当業務</th>
                    </tr>
                  </thead>
                  <tbody>
                    {floor.depts.map((d, di) => (
                      <tr key={di}>
                        <td style={{ fontWeight: "bold", fontSize: 13 }}>{d.name}</td>
                        <td style={{ fontSize: 12.5 }}>
                          <a href={`tel:${d.tel}`}>{d.tel}</a>
                          <span style={{ color: "#888", fontSize: 11.5 }}>（内線 {d.ext}）</span>
                        </td>
                        <td style={{ fontSize: 12.5, lineHeight: 1.7 }}>{d.duties}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}

          <div className="content-box">
            <h3>市役所へのアクセス・開庁時間</h3>
            <table className="content-table">
              <tbody>
                <tr><th style={{ width: 120 }}>所在地</th><td>〒299-1401 千葉県日野原市中央一丁目1番地1号</td></tr>
                <tr><th>開庁時間</th><td>平日 午前8時30分〜午後5時15分<br />毎月第2・第4土曜日 8:30〜12:00（市民課・税務課の一部業務のみ）</td></tr>
                <tr><th>休業日</th><td>土曜・日曜・祝日・年末年始（12月29日〜1月3日）</td></tr>
                <tr><th>代表電話</th><td>{DAIHYO_TEL}</td></tr>
                <tr><th>アクセス</th><td>
                  <a href="/kanko/access">アクセスマップはこちら →</a>
                </td></tr>
              </tbody>
            </table>
          </div>

          <PageInfo
            department="総務課"
            division="庶務係"
            updated="令和8年4月1日"
          />
        </main>
        <Sidebar />
      </div>
      <SiteFooter />
    </>
  );
}
