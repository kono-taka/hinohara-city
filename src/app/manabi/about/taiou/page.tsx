import Link from "next/link";
import type { Metadata } from "next";
import { AdultMore } from "@/components/manabi/AdultZone";
import { plain } from "@/components/manabi/bun";
import { GRADES, gradeCourses } from "@/lib/manabi/grades";
import { manabiMeta } from "@/lib/manabi/seo";
import { taiouId, taiouRows } from "@/lib/manabi/taiou";
import type { Course, Unit } from "@/lib/manabi/types";
import "./taiou.css";

export const metadata: Metadata = manabiMeta({
  title: "学習指導要領との対応表(小学1〜6年)",
  description: "小学校学習指導要領(平成29年告示)の内容と、まなびのはらっぱの単元の対応表です。学年と教科ごとに、どの内容をどの単元で学ぶかを確かめられます。",
  path: "/manabi/about/taiou",
});

const MEXT = "https://www.mext.go.jp/a_menu/shotou/new-cs/1384661.htm";

function UnitLinks({ course, units }: { course: Course; units: Unit[] }) {
  return (
    <ul>
      {units.map((u) => (
        <li key={u.slug}><Link href={`/manabi/${course.slug}/${u.slug}`} prefetch={false}>{plain(u.title)}</Link></li>
      ))}
    </ul>
  );
}

function CourseTable({ c }: { c: Course }) {
  const hours = c.units.reduce((a, u) => a + u.hours, 0);
  return (
    <>
      <p>{c.csTitle}の内容です。{c.units.length}単元、授業時数のめやすは合計{hours}単位時間です(国が示す標準は{c.standardHours}単位時間)。</p>
      <table className="mx-table mn-taiou">
        <thead><tr><th scope="col">指導要領の内容(要約)</th><th scope="col">学ぶ単元</th></tr></thead>
        <tbody>
          {taiouRows(c).map((r) => (
            <tr key={r.text}>
              <td>{r.text}</td>
              <td>
                {r.units.length > 0 ? <UnitLinks course={c} units={r.units} />
                  : r.other ? <><small>{r.other.course.grade}年で学びます</small><UnitLinks course={r.other.course} units={r.other.units} /></>
                  : r.taiken ? "学校・家庭で"
                  : "単元なし"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default function TaiouPage() {
  return (
    <main className="mx-otona">
      <section className="mx-hero mx-s-seikatsu">
        <div className="mx-hero-shape a" />
        <div className="mx-hero-shape b" />
        <div className="mx-wrap">
          <nav className="mx-crumb"><Link href="/manabi">まなび</Link><span>›</span><Link href="/manabi/about">おうちのかた・先生へ</Link><span>›</span><span>学習指導要領との対応表</span></nav>
          <h1 className="mx-in">学習指導要領との対応表</h1>
          <p>学習指導要領のどの内容を、どの単元で学ぶかの一覧です。</p>
        </div>
      </section>
      <div className="mx-wrap" style={{ maxWidth: 820 }}>
        <section className="mx-sec">
          <div className="mx-adult">
            <p>小学校学習指導要領(平成29年告示)の内容を、市が要約して載せています。正式な文言は、<a href={MEXT} target="_blank" rel="noopener noreferrer">文部科学省のページ</a>をご確認ください。</p>
            <ul>
              <li>「学校・家庭で」は、歌う・つくる・運動するなど、実際にやって身につける内容です。まなびでは扱っていません。</li>
              <li>「単元なし」は、対応する単元を決めていない内容です。学校の教科書などで補ってください。</li>
            </ul>
          </div>
          <nav className="mn-taiou-nav" aria-label="学年">
            {GRADES.map((g) => <a key={g} href={`#nen${g}`}>{g}年</a>)}
          </nav>
        </section>
        {GRADES.map((g) => (
          <section className="mx-sec" key={g} id={`nen${g}`}>
            <h2 className="mn-taiou-h">小学{g}年</h2>
            <div className="mn-taiou-list">
              {gradeCourses(g).map((c) => (
                <div key={c.slug} id={taiouId(c)} className="mn-taiou-c">
                  <AdultMore title={c.subject}><CourseTable c={c} /></AdultMore>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
