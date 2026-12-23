import Link from "next/link";
import { SITE_ABOUT } from "@/lib/site-about";
import type { Metadata } from "next";
import { Zen_Maru_Gothic } from "next/font/google";
import { Illust } from "@/components/manabi/Illust";
import RubyTap from "@/components/manabi/RubyTap";
import PageMove from "@/components/manabi/PageMove";
import HeaderNav from "@/components/manabi/HeaderNav";
import { siteCtx } from "@/lib/manabi/sitemap-data";
import OtoRoot from "@/components/manabi/Oto";
import KirokuSync from "@/components/manabi/KirokuSync";
import { courses } from "@/lib/manabi/courses";
import { BAMEN } from "@/lib/manabi/bamen";
import { GRADES } from "@/lib/manabi/grades";
import { gradeAreas } from "@/lib/manabi/machi-areas";
import "./manabi.css";
import "./steps.css";
import "./flow.css";
import "./cursor.css";
import "./ima.css";
import "./note.css";
import "./kirikae.css";

/*
 * まなびのはらっぱ は、市サイト(hinohara.city)の中にある独自の専門サイト。
 * 市サイトのヘッダー・フッター・デザインは使わず、まなびデザインシステム(manabi.css)で作る。
 */

const font = Zen_Maru_Gothic({
  weight: ["500", "700"],
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--mx-font",
});

export const metadata: Metadata = {
  title: {
    default: "まなびのはらっぱ｜だれでも学べるWeb教科書",
    template: "%s｜まなびのはらっぱ",
  },
  // まなびのはらっぱ の タブの しるしは のっぴー(市サイトの /icon.png と 分ける)
  icons: {
    icon: { url: "/manabi/icon.svg", type: "image/svg+xml" },
    apple: "/manabi/apple-icon.png",
  },
};

/** メニューで なかまカードを 数える ための、学年ごとの まちの かく(題は いらない) */
const menuAreas = Object.fromEntries(GRADES.map((g) => [g, gradeAreas(g).map(({ key, total, ids }) => ({ key, total, ids }))]));

export default function ManabiLayout({ children }: { children: React.ReactNode }) {
  const site = siteCtx();
  return (
    <div className={`mx ${font.variable}`}>
      <RubyTap />
      <header className="mx-header">
        <div className="mx-wrap">
          <Link href="/manabi" className="mx-logo" aria-label="まなびのはらっぱ ホーム">
            <span className="mx-logo-mark"><Illust name="logo" size={30} /></span>
            <span className="mx-logo-text">
              まなびのはらっぱ
              <small>だれでも学べるWeb教科書</small>
            </span>
          </Link>
          <HeaderNav courses={Object.fromEntries(courses.map((c) => [c.slug, { grade: c.grade, extra: !!c.extra }]))} bamen={Object.fromEntries(BAMEN.map((b) => [b.slug, b.grade]))} areas={menuAreas} site={site} />
        </div>
      </header>
      <PageMove site={site}>{children}</PageMove>
      <OtoRoot />
      <KirokuSync />
      <footer className="mx-footer">
        <div className="mx-wrap">
          <strong>まなびのはらっぱ</strong>
          <span>無料・登録不要・広告なし。名前などの個人情報は集めません。</span>
          <span id="mx-kakuu">※ {SITE_ABOUT.short}<Link href="/about" style={{ marginLeft: 8 }}>くわしく</Link></span>
          <span>
            <Link href="/manabi/about">このサイトについて</Link>　
            <Link href="/">日野原市のホームページへ</Link>
          </span>
        </div>
      </footer>
    </div>
  );
}
