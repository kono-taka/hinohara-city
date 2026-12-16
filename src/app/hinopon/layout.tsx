import Link from "next/link";
import { SITE_ABOUT } from "@/lib/site-about";
import type { Metadata } from "next";
import { Zen_Maru_Gothic } from "next/font/google";
import Character from "@/components/hinopon/Character";
import "./hinopon-page.css";

/*
 * ひのぽんと なかまたち のキャラクター一覧とデザインのきまり。
 * 市サイト・まなび・コモンズの3つで使うので、どのサイトにも属さない独立したページにする。
 */

const font = Zen_Maru_Gothic({ weight: ["500", "700", "900"], subsets: ["latin"], display: "swap", preload: false, variable: "--hp-font" });

export const metadata: Metadata = {
  title: { default: "ひのぽんと なかまたち｜キャラクター一覧とデザインのきまり", template: "%s｜ひのぽんと なかまたち" },
  description: "日野原市のマスコット ひのぽんと、なかまたち(のっぴー・はら先生・くるみ先生)の設定、性格、役わり、色・形・表情・動きのきまり。",
};

export default function HinoponLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`hpx ${font.variable}`}>
      <header className="hpx-header">
        <div className="hpx-wrap hpx-header__inner">
          <Link href="/hinopon" className="hpx-brand">
            <Character id="hinopon" size={36} motion="none" label="" />
            <span>ひのぽんと なかまたち</span>
          </Link>
          <nav aria-label="ページ内">
            <a href="#members">なかまたち</a>
            <a href="#design" className="hpx-hide-sm">デザイン</a>
            <a href="#words" className="hpx-hide-sm">ことば</a>
            <a href="#download">素材</a>
          </nav>
        </div>
      </header>
      {children}
      <footer className="hpx-footer">
        <div className="hpx-wrap">
          <p>日野原市 企画政策課 広報広聴係(ひのぽんの姿と公式プロフィール)/ 教育委員会 教育総務課(まなびのはらっぱ)/ ひのはらコモンズ</p>
          <p>
            <Link href="/shisei/mascot">ひのぽん 公式プロフィール</Link>　
            <Link href="/manabi">まなびのはらっぱ</Link>　
            <Link href="/commons">ひのはらコモンズ</Link>　
            <Link href="/">日野原市 公式サイト</Link>
          </p>
          <p>{SITE_ABOUT.short}<Link href="/about" style={{ marginLeft: 8 }}>このサイトについて</Link></p>
        </div>
      </footer>
    </div>
  );
}
