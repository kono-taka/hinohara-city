import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { SITE_ABOUT } from "@/lib/site-about";
import { Inter, Noto_Sans_JP } from "next/font/google";
import Brand from "@/components/commons/Logo";
import Motion from "@/components/commons/Motion";
import { COMMONS, TOOLS, categoryPath, visibleCategories } from "@/lib/commons";
import { ADVISOR } from "@/lib/advisor";
import { GUIDES, guidePath } from "@/lib/commons-guides";
import "./commons.css";
import "./tools.css";

// 文字: 欧文と数字は Inter、和文は Noto Sans JP（どちらもサイトの中に置いて配信。外部へは通信しない）
const latin = Inter({ subsets: ["latin"], variable: "--cm-font-latin", display: "swap" });
const ja = Noto_Sans_JP({ subsets: ["latin"], variable: "--cm-font-ja", display: "swap", preload: false });

export const viewport: Viewport = { themeColor: "#f5f6f2" };

export const metadata: Metadata = {
  title: { default: `${COMMONS.name}｜${COMMONS.tagline}`, template: `%s｜${COMMONS.name}` },
  description: COMMONS.description,
  icons: { icon: "/commons/icon.svg", apple: "/commons/icon.png" },
  openGraph: {
    siteName: COMMONS.name,
    locale: "ja_JP",
    type: "website",
    title: `${COMMONS.name}｜${COMMONS.tagline}`,
    description: COMMONS.description,
    images: [{ url: "/commons/og.png", width: 1200, height: 630, alt: `${COMMONS.name} ${COMMONS.tagline}` }],
  },
  twitter: { card: "summary_large_image", title: `${COMMONS.name}｜${COMMONS.tagline}`, description: COMMONS.description, images: ["/commons/og.png"] },
};

export default function CommonsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`cm ${latin.variable} ${ja.variable}`}>
      <a className="cm-skip" href="#cm-main">本文へ</a>
      <header className="cm-header">
        <div className="cm-container cm-header__inner">
          <Brand />
          <nav className="cm-header__nav" aria-label="ひのはらコモンズ">
            <Link href="/commons#tools">ツール</Link>
            <Link href="/commons/shikumi"><span className="cm-hide-sm">制度の</span>しくみ</Link>
            <Link href="/commons#about" className="cm-hide-sm">このページについて</Link>
            <Link href="/commons/design" className="cm-hide-sm">デザイン</Link>
            <Link href="/" className="cm-hide-sm">日野原市</Link>
          </nav>
        </div>
      </header>
      <div id="cm-main">{children}</div>
      <footer className="cm-footer">
        <div className="cm-container">
          <div className="cm-footer__grid">
            <div>
              <Brand id="foot" />
              <p style={{ marginTop: 16, maxWidth: "28em" }}>
                {COMMONS.name}（{COMMONS.nameKanji}）は、日野原市が提供している、暮らしと仕事の計算に使える無料のウェブツールです。安心してお使いいただけるものをめざしてつくっています。登録は要りません。
              </p>
            </div>
            <div>
              <div className="cm-footer__title">ツール</div>
              <ul>
                {TOOLS.map((t) => <li key={t.slug}><Link href={`/commons/${t.slug}`}>{t.title}</Link></li>)}
              </ul>
            </div>
            <div>
              <div className="cm-footer__title">分野からさがす</div>
              <ul>
                {visibleCategories().map((c) => <li key={c.slug}><Link href={categoryPath(c.slug)}>{c.title}</Link></li>)}
              </ul>
              <div className="cm-footer__title" style={{ marginTop: 20 }}>制度のしくみ</div>
              <ul>
                {GUIDES.map((g) => <li key={g.slug}><Link href={guidePath(g.slug)}>{g.short}</Link></li>)}
              </ul>
            </div>
            <div>
              <div className="cm-footer__title">運営</div>
              <ul>
                <li>日野原市 {COMMONS.department}</li>
                <li>監修 <a href={ADVISOR.url} target="_blank" rel="noopener noreferrer">{ADVISOR.name}</a>（{ADVISOR.shortTitle}）</li>
                <li><Link href="/">日野原市 公式サイト</Link></li>
                <li><Link href="/about">このサイトについて</Link></li>
                <li><Link href="/privacy">個人情報の取り扱い</Link></li>
                <li><Link href="/commons/design">Commons Design System</Link></li>
              </ul>
            </div>
          </div>
          <div className="cm-footer__bottom">
            <span>© 日野原市 ひのはらコモンズ</span>
            <span>入力した内容は市に送られず、お使いの端末の中だけに保存されます。</span>
            <span>{SITE_ABOUT.short}<Link href="/about" style={{ marginLeft: 8 }}>このサイトについて</Link></span>
          </div>
        </div>
      </footer>
      <Motion />
    </div>
  );
}
