import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Sidebar from "@/components/Sidebar";
import PageInfo from "@/components/PageInfo";
import type { Metadata } from "next";

import Glyph from "@/components/Glyph";
export const metadata: Metadata = { title: "避難情報・警戒レベル" };

export default function KeikaiPage() {
  return (
    <>
      <SiteHeader current="/" />
      <div style={{ maxWidth: 860, margin: "0 auto", padding: "0 16px 40px" }}>
        <div className="breadcrumb">
          <Link href="/">トップ</Link><span>›</span><a href="/kurashi/bousai">防災・安全</a><span>›</span><span>避難情報・警戒レベル</span>
        </div>
        <h1 className="page-title">避難情報・警戒レベル</h1>

        {/* 現在の情報 */}
        <div style={{ background: "#e8f5e9", border: "1px solid #a5d6a7", borderRadius: 6, padding: "14px 18px", marginBottom: 20, fontSize: 14, lineHeight: 1.8 }}>
          <strong>現在、市内に発令中の避難情報はありません。</strong><br />
          避難情報を発令したときは、このページのほか、防災行政無線・市公式LINE・市防災メールでお知らせします。
        </div>

        {/* 警戒レベル早見表 */}
        <div className="content-box" style={{ padding: 0, overflow: "hidden" }}>
          <h2 className="section-title" style={{ margin: "0 0 0 0", padding: "10px 14px", background: "#37474f", color: "#fff" }}>警戒レベル早見表</h2>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ background: "#eceff1" }}>
                <th style={{ padding: "8px 10px", border: "1px solid #ccc", width: 110 }}>レベル</th>
                <th style={{ padding: "8px 10px", border: "1px solid #ccc", width: 140 }}>情報の種類</th>
                <th style={{ padding: "8px 10px", border: "1px solid #ccc" }}>とるべき行動</th>
                <th style={{ padding: "8px 10px", border: "1px solid #ccc", width: 80 }}>発令者</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ background: "#1a1a1a", color: "#fff" }}>
                <td style={{ padding: "10px", border: "1px solid #c62828", textAlign: "center", fontWeight: "bold", fontSize: 16 }}>レベル5<br /><span style={{ fontSize: 11, fontWeight: "normal" }}>（黒）</span></td>
                <td style={{ padding: "10px", border: "1px solid #c62828", fontWeight: "bold" }}>緊急安全確保</td>
                <td style={{ padding: "10px", border: "1px solid #c62828" }}>
                  <strong>命を守る最後の行動を！</strong><br />
                  <span style={{ fontSize: 12 }}>すでに安全な避難ができない状況。崖や川から離れた場所の2階以上や建物の上に移動するなど、直ちに身の安全を確保してください。</span>
                </td>
                <td style={{ padding: "10px", border: "1px solid #c62828", textAlign: "center", fontSize: 12 }}>市区町村</td>
              </tr>
              <tr style={{ background: "#6a1b9a", color: "#fff" }}>
                <td style={{ padding: "10px", border: "1px solid #c62828", textAlign: "center", fontWeight: "bold", fontSize: 16 }}>レベル4<br /><span style={{ fontSize: 11, fontWeight: "normal" }}>（紫）</span></td>
                <td style={{ padding: "10px", border: "1px solid #c62828", fontWeight: "bold" }}>避難指示</td>
                <td style={{ padding: "10px", border: "1px solid #c62828" }}>
                  <strong>危険な場所から全員避難！</strong><br />
                  <span style={{ fontSize: 12 }}>対象地区にいる方は全員、ただちに指定緊急避難場所等へ避難してください。</span>
                </td>
                <td style={{ padding: "10px", border: "1px solid #c62828", textAlign: "center", fontSize: 12 }}>市区町村</td>
              </tr>
              <tr style={{ background: "#d32f2f", color: "#fff" }}>
                <td style={{ padding: "10px", border: "1px solid #e65100", textAlign: "center", fontWeight: "bold", fontSize: 16 }}>レベル3<br /><span style={{ fontSize: 11, fontWeight: "normal" }}>（赤）</span></td>
                <td style={{ padding: "10px", border: "1px solid #e65100", fontWeight: "bold" }}>高齢者等避難</td>
                <td style={{ padding: "10px", border: "1px solid #e65100" }}>
                  <strong>危険な場所から高齢者等は避難！</strong><br />
                  <span style={{ fontSize: 12 }}>高齢者・障がいのある方・乳幼児のいる家庭等は、ただちに安全な場所へ避難を。その他の方も避難の準備を。</span>
                </td>
                <td style={{ padding: "10px", border: "1px solid #e65100", textAlign: "center", fontSize: 12 }}>市区町村</td>
              </tr>
              <tr style={{ background: "#fff9c4" }}>
                <td style={{ padding: "10px", border: "1px solid #ccc", textAlign: "center", fontWeight: "bold", fontSize: 16 }}>レベル2<br /><span style={{ fontSize: 11, fontWeight: "normal" }}>（黄）</span></td>
                <td style={{ padding: "10px", border: "1px solid #ccc", fontWeight: "bold" }}>大雨注意報等</td>
                <td style={{ padding: "10px", border: "1px solid #ccc" }}>
                  <strong>自らの避難行動を確認！</strong><br />
                  <span style={{ fontSize: 12 }}>ハザードマップ等で自分の地区のリスクを確認し、避難場所・避難経路・避難タイミングを再確認してください。</span>
                </td>
                <td style={{ padding: "10px", border: "1px solid #ccc", textAlign: "center", fontSize: 12 }}>気象庁</td>
              </tr>
              <tr style={{ background: "#f5f5f5" }}>
                <td style={{ padding: "10px", border: "1px solid #ccc", textAlign: "center", fontWeight: "bold", fontSize: 16 }}>レベル1<br /><span style={{ fontSize: 11, fontWeight: "normal" }}>（白）</span></td>
                <td style={{ padding: "10px", border: "1px solid #ccc", fontWeight: "bold" }}>早期注意情報</td>
                <td style={{ padding: "10px", border: "1px solid #ccc" }}>
                  <strong>最新情報に注意！</strong><br />
                  <span style={{ fontSize: 12 }}>気象情報・ニュース・市の防災行政無線を定期的に確認してください。</span>
                </td>
                <td style={{ padding: "10px", border: "1px solid #ccc", textAlign: "center", fontSize: 12 }}>気象庁</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p style={{ fontSize: 13, margin: "0 0 20px" }}>
          <a href="/kurashi/bousai" style={{ color: "#1565c0" }}>▶ 市内の指定避難所一覧・ハザードマップは「防災・安全のご案内」へ</a>
        </p>

        {/* 確認ダイヤル */}
        <div className="content-box" style={{ background: "#f3e5f5", border: "1px solid #ce93d8" }}>
          <h2 className="section-title">防災行政無線 放送内容確認ダイヤル</h2>
          <p style={{ fontSize: 15, fontWeight: "bold", textAlign: "center", padding: "10px 0" }}>
            <Glyph name="phone" /> <span style={{ fontSize: 22, color: "#6a1b9a" }}>0100-88-7799</span>（24時間自動応答）
          </p>
          <p style={{ fontSize: 13, textAlign: "center", color: "#555" }}>防災行政無線の放送が聞き取れなかった場合は、上記番号に電話すると直近の放送内容を自動音声で確認できます。</p>
        </div>
        <PageInfo department="総務課" division="防災係" tel="0100-88-1112" updated="令和8年12月13日" />
      </div>
      <SiteFooter />
    </>
  );
}
