import Link from "next/link";
import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import PageInfo from "@/components/PageInfo";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { sansu1 } from "@/lib/manabi/sansu1";
import "../manabi.css";

export const metadata: Metadata = {
  title: "1ねん さんすう｜ひのはら まなび",
  description: "小学1年生の算数を、だれでも無料で学べるWeb教科書。学習指導要領にそった全20単元とれんしゅう問題。",
};

const termName = { 1: "1がっき", 2: "2がっき", 3: "3がっき" } as const;

export default function Sansu1Page() {
  const c = sansu1;
  const total = c.units.reduce((a, u) => a + u.hours, 0);
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "トップ", href: "/" }, { name: "ひのはら まなび", href: "/manabi" }, { name: "1ねん さんすう" }]} />
      <SiteHeader current="/kyoiku" />
      <div className="main-container">
        <main className="main-content mn" style={{ maxWidth: "100%" }}>
          <div className="breadcrumb">
            <Link href="/">トップ</Link><span>›</span>
            <Link href="/manabi">ひのはら まなび</Link><span>›</span>
            <span>1ねん さんすう</span>
          </div>
          <h1 className="page-title">1ねん さんすう</h1>
          <p><span className="mn-badge trial">試作版</span><span className="mn-badge">ぜんぶで {c.units.length}たんげん</span></p>

          {([1, 2, 3] as const).map((t) => (
            <section key={t}>
              <h2 className="section-title">{termName[t]}</h2>
              <ul className="mn-units">
                {c.units.filter((u) => u.term === t).map((u) => (
                  <li key={u.slug}>
                    <Link href={`/manabi/sansu1/${u.slug}`}>
                      <span className="mn-no">{u.no}</span>
                      <span>
                        <span className="t">{u.title}</span>
                        <br />
                        <span className="s">れんしゅう {u.practice.length}もん</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <section className="mn-adult" style={{ marginTop: 28 }}>
            <h2>保護者・先生の方へ：学習指導要領との対応</h2>
            <p style={{ margin: "0 0 8px" }}>
              小学校学習指導要領（平成29年告示）算数 第1学年の内容に対応させています。
              単元の時数は市のめやすで、合計{total}単位時間（標準授業時数{c.standardHours}単位時間）です。
            </p>
            <div style={{ overflowX: "auto" }}>
              <table className="mn-table">
                <thead><tr><th>指導要領の内容（要約）</th><th>扱う単元</th></tr></thead>
                <tbody>
                  {Object.entries(c.cs).map(([code, text]) => {
                    const us = c.units.filter((u) => u.cs.includes(code));
                    return (
                      <tr key={code}>
                        <td>{text}</td>
                        <td>{us.length ? us.map((u) => u.no).join("、") : <strong style={{ color: "#a3482f" }}>未対応</strong>}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          <PageInfo department="教育委員会 学校教育課" tel="0100-88-1140" updated="令和8年12月13日" />
        </main>
      </div>
      <SiteFooter />
    </>
  );
}
