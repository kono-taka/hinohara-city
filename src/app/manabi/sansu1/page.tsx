import Link from "next/link";
import type { Metadata } from "next";
import { Illust } from "@/components/manabi/Illust";
import { sansu1 } from "@/lib/manabi/sansu1";

export const metadata: Metadata = {
  title: "1ねん さんすう",
  description: "小学1年生の算数を、だれでも無料で学べるWeb教科書。学習指導要領にそった全20単元。ミニゲームとれんしゅう問題つき。",
};

const termName = { 1: "1がっき", 2: "2がっき", 3: "3がっき" } as const;

export default function Sansu1Page() {
  const c = sansu1;
  const total = c.units.reduce((a, u) => a + u.hours, 0);
  return (
    <main className="mx-s-sansu">
      <section className="mx-hero">
        <div className="mx-hero-shape a" />
        <div className="mx-hero-shape b" />
        <div className="mx-hero-shape c" />
        <div className="mx-wrap">
          <nav className="mx-crumb"><Link href="/manabi">まなび</Link><span>›</span><span>1ねん さんすう</span></nav>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <span className="mx-pop-in" style={{ width: 68, height: 68, borderRadius: 22, background: "rgba(255,255,255,0.2)", display: "grid", placeItems: "center", flex: "none" }}><Illust name="s-sansu" size={44} /></span>
            <h1 className="mx-in">1ねん さんすう</h1>
          </div>
          <p className="mx-in" style={{ ["--i" as string]: 1 }}>かずの かぞえかた から、たしざん・ひきざん、とけい、かたち まで。ぜんぶで {c.units.length}たんげん。</p>
          <Link href={`/manabi/sansu1/${c.units[0].slug}`} className="mx-btn sun mx-in" style={{ marginTop: 12, ["--i" as string]: 2 }}>はじめから まなぶ</Link>
        </div>
      </section>

      <div className="mx-wrap">
        {([1, 2, 3] as const).map((t) => (
          <section key={t}>
            <h2 className="mx-sec-title mx-reveal" style={{ marginTop: 48, marginBottom: 16 }}>{termName[t]}</h2>
            <ul className="mx-units">
              {c.units.filter((u) => u.term === t).map((u, i) => (
                <li key={u.slug} className="mx-in" style={{ ["--i" as string]: i }}>
                  <Link href={`/manabi/sansu1/${u.slug}`} className="mx-card mx-unit-card">
                    <span className="mx-unit-no">{u.no}</span>
                    <span>
                      <span className="t">{u.title}</span>
                      <span className="s">
                        <span className="mx-chip subj">れんしゅう {u.practice.length}もん</span>
                        {u.game && <span className="mx-chip sun">ゲーム</span>}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section className="mx-sec mx-reveal">
          <div className="mx-sec-h"><span className="ic"><Illust name="parent" size={32} /></span><h2 style={{ fontSize: 22 }}>保護者・先生の方へ: 学習指導要領との対応</h2></div>
          <div className="mx-adult">
            <p>
              小学校学習指導要領(平成29年告示)算数 第1学年の内容に対応させています。単元の時数は市のめやすで、合計{total}単位時間(標準授業時数{c.standardHours}単位時間)です。
            </p>
            <div style={{ overflowX: "auto" }}>
              <table className="mx-table">
                <thead><tr><th>指導要領の内容(要約)</th><th>扱う単元</th></tr></thead>
                <tbody>
                  {Object.entries(c.cs).map(([code, text]) => {
                    const us = c.units.filter((u) => u.cs.includes(code));
                    return (
                      <tr key={code}>
                        <td>{text}</td>
                        <td style={{ whiteSpace: "nowrap" }}>{us.length ? us.map((u) => u.no).join("、") : <strong style={{ color: "var(--mx-retry)" }}>未対応</strong>}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
