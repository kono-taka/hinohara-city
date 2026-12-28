import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Sidebar from "@/components/Sidebar";
import PageInfo from "@/components/PageInfo";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import type { Metadata } from "next";
import { PERIODS, EVENTS, type Item } from "@/lib/kosodate-nenrei";

export const metadata: Metadata = {
  title: "お子さんの年齢・時期からさがす 子育ての手続き",
  description:
    "妊娠中から高校生年代まで、お子さんの年齢や時期ごとに、申請が必要な手続きと、届く・受けられるものを、期限つきで一覧にしました。児童手当は出生・転入の翌日から15日以内など。",
};

function Row({ item }: { item: Item }) {
  return (
    <li style={{ padding: "10px 0", borderBottom: "1px solid #eee" }}>
      <div style={{ fontWeight: "bold", fontSize: 14 }}>
        <Link href={item.href} style={{ color: "var(--link-color)" }}>{item.label}</Link>
      </div>
      {item.when && (
        <div
          style={{
            display: "inline-block",
            marginTop: 4,
            padding: "2px 8px",
            fontSize: 12,
            fontWeight: "bold",
            background: item.when.kind === "event" ? "#fff3e0" : "#e3f2fd",
            border: `1px solid ${item.when.kind === "event" ? "#f57c00" : "#1976d2"}`,
            color: "#333",
          }}
        >
          {item.when.kind === "event" ? "期限：" : "受付："}
          {item.when.text}
        </div>
      )}
      <p style={{ margin: "4px 0 0", fontSize: 13, lineHeight: 1.8 }}>{item.note}</p>
      {item.where && <p style={{ margin: 0, fontSize: 12, color: "#555" }}>窓口：{item.where}</p>}
    </li>
  );
}

export default function NenreiPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[
        { name: "トップ", href: "/" },
        { name: "子育て支援", href: "/kosodate" },
        { name: "お子さんの年齢・時期からさがす" },
      ]} />
      <SiteHeader current="/kosodate" />
      <div className="main-container">
        <main className="main-content">
          <div className="breadcrumb">
            <Link href="/">トップ</Link><span>›</span>
            <Link href="/kosodate">子育て支援</Link><span>›</span>
            <span>お子さんの年齢・時期からさがす</span>
          </div>
          <h1 className="page-title">お子さんの年齢・時期からさがす</h1>

          <div className="content-box" style={{ borderLeft: "4px solid #e91e63", fontSize: 13, lineHeight: 1.9 }}>
            <p style={{ margin: 0 }}>
              お子さんの年齢や時期ごとに、<strong>申請が必要なもの</strong>と、<strong>通知が届く・受けられるもの</strong>に分けて並べています。
              きょうだいがいる方は、それぞれの年齢のところを見てください。
              くわしい内容や窓口の電話番号は、各項目のリンク先に書いてあります。
            </p>
          </div>

          <h2 className="section-title">出来事からさがす</h2>
          <div className="content-box">
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 8, gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
              {EVENTS.map((e) => (
                <li key={e.label} style={{ border: "1px solid #f3c0d0", borderLeft: "3px solid #e91e63", background: "#fce4ec33", padding: "10px 12px" }}>
                  <a href={e.to} style={{ fontWeight: "bold", fontSize: 14, color: "#c2185b" }}>{e.label}</a>
                  <p style={{ margin: "4px 0 0", fontSize: 12, lineHeight: 1.7 }}>{e.note}</p>
                </li>
              ))}
            </ul>
          </div>

          <h2 className="section-title">年齢・時期からさがす</h2>
          <nav aria-label="年齢・時期" className="content-box">
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: 8 }}>
              {PERIODS.map((p) => (
                <li key={p.id}>
                  <a href={`#${p.id}`} style={{ display: "block", padding: "6px 12px", border: "1px solid #ccc", background: "#fff", fontSize: 13 }}>{p.title}</a>
                </li>
              ))}
            </ul>
            <p style={{ fontSize: 12, color: "#555", margin: "8px 0 0" }}>
              年齢は満年齢です。保育所と小学校は、4月1日を基準にした年度で動きます。
            </p>
          </nav>

          {PERIODS.map((p) => (
            <section key={p.id} id={p.id} className="content-box" style={{ scrollMarginTop: 12 }}>
              <h2 className="section-title">{p.title}</h2>
              <p style={{ fontSize: 12, color: "#555", margin: "0 0 8px" }}>{p.age}</p>
              {p.apply.length > 0 && (
                <>
                  <h3 style={{ fontSize: 13, margin: "8px 0 0", color: "#c2185b" }}>申請・申込が必要なもの</h3>
                  <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                    {p.apply.map((i) => <Row key={i.label} item={i} />)}
                  </ul>
                </>
              )}
              {p.receive.length > 0 && (
                <>
                  <h3 style={{ fontSize: 13, margin: "12px 0 0", color: "#2e7d32" }}>届く・受けられるもの</h3>
                  <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                    {p.receive.map((i) => <Row key={i.label} item={i} />)}
                  </ul>
                </>
              )}
            </section>
          ))}

          <section id="tennyu" className="content-box" style={{ scrollMarginTop: 12 }}>
            <h2 className="section-title">日野原市に引っ越してきた方へ</h2>
            <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
              <Row item={{ label: "児童手当の申請", href: "/kenko/kosodate/jidoteate", note: "転入の翌日から15日以内に申請します。遅れると、受給が翌月からになる場合があります。", when: { kind: "event", text: "転入の翌日から15日以内" }, where: "子育て支援課（市役所3階）" }} />
              <Row item={{ label: "子ども医療費の「医療費助成受給券」", href: "/kenko/kokuho/joshi", note: "転入時に申請します。", where: "市民課または子育て支援課" }} />
              <Row item={{ label: "移住支援金（子育て加算）・住まいの補助", href: "/kanko/iju", note: "移住に関する支援は、このページにまとめています。" }} />
            </ul>
          </section>

          <div className="content-box" style={{ fontSize: 13 }}>
            <p style={{ margin: 0 }}>
              手続きをテーマごとに見たいときは、<Link href="/kosodate" style={{ color: "var(--link-color)" }}>子育て支援のトップ</Link>から探せます。
              この一覧は、令和9年4月入所の日程にあわせています。
            </p>
          </div>

          <PageInfo department="子育て支援課" updated="令和8年12月28日" />
        </main>
        <Sidebar />
      </div>
      <SiteFooter />
    </>
  );
}
