"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useCallback, type ReactNode } from "react";
import { Illust } from "@/components/manabi/Illust";

type PhotoSlide = { kind?: "photo"; src: string; alt: string; caption: string };
type BannerSlide = { kind: "banner"; href: string; label: string; body: ReactNode };

const slides: (PhotoSlide | BannerSlide)[] = [
  {
    src: "/images/hero/hero-1.png",
    alt: "房総丘陵の山並みと棚田",
    caption: "山と水と人が輝く　みんなのふるさと ひのはら",
  },
  {
    kind: "banner",
    href: "/commons",
    label: "ひのはらコモンズ 市の無料ウェブツール",
    body: (
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(120deg, #f4f6f1 0%, #e3f1ea 100%)", display: "flex", alignItems: "center", gap: "4%", padding: "0 5%" }}>
        <div style={{ flex: 1, minWidth: 0, color: "#163c32" }}>
          <div className="hero-banner-kicker">市の無料ウェブツール</div>
          <div className="hero-banner-title">ひのはらコモンズ</div>
          <div className="hero-banner-text">家計の見直し、手取りの計算、写真の容量や形式の変換などを、無料・登録不要でお使いいただけます。入力した内容は市に届きません。</div>
          <span className="hero-banner-button" style={{ background: "#1a6e5a" }}>ツールの一覧を見る ›</span>
        </div>
        <img src="/commons/icon.svg" alt="" className="hero-banner-art" />
      </div>
    ),
  },
  {
    src: "/images/hero/hero-2.png",
    alt: "菜の花畑と青空",
    caption: "一面に広がる菜の花　房総丘陵の春",
  },
  {
    src: "/images/hero/hero-3.png",
    alt: "ぽんなわびわ狩り体験",
    caption: "幻の在来種「ぽんなわびわ」　5月が旬です",
  },
  {
    kind: "banner",
    href: "/manabi",
    label: "まなびのはらっぱ Web学習教材",
    body: (
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(120deg, #fffaf0 0%, #fdeecb 100%)", display: "flex", alignItems: "center", gap: "4%", padding: "0 5%" }}>
        <div style={{ flex: 1, minWidth: 0, color: "#4a3500" }}>
          <div className="hero-banner-kicker">ご家庭での学習に（試作版）</div>
          <div className="hero-banner-title">まなびのはらっぱ</div>
          <div className="hero-banner-text">小学1年生向けのWeb学習教材です。国語・算数・生活・音楽・図画工作・体育・道徳の7教科を、無料・登録不要で公開しています。</div>
          <span className="hero-banner-button" style={{ background: "#a87800" }}>教材を開く ›</span>
        </div>
        <div className="hero-banner-art hero-banner-chars" aria-hidden="true">
          <Illust name="harasensei" size={70} />
          <Illust name="hinopon" size={96} />
          <Illust name="noppy" size={70} />
        </div>
      </div>
    ),
  },
  {
    src: "/images/hero/hero-4.png",
    alt: "白嶺温泉郷の露天風呂",
    caption: "照葉樹林に囲まれた白嶺温泉郷",
  },
];

const INTERVAL = 5000;

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, INTERVAL);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <div className="hero-area">
      {slides.map((slide, i) => {
        const shown = current === i;
        const style = { position: "absolute" as const, inset: 0, opacity: shown ? 1 : 0, transition: "opacity 0.8s ease-in-out", zIndex: shown ? 1 : 0, pointerEvents: shown ? ("auto" as const) : ("none" as const) };
        if (slide.kind === "banner") {
          return (
            <Link key={i} href={slide.href} aria-label={slide.label} tabIndex={shown ? 0 : -1} style={{ ...style, display: "block", textDecoration: "none" }}>
              {slide.body}
            </Link>
          );
        }
        return (
          <div key={i} style={style}>
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              style={{ objectFit: "cover", objectPosition: "center 60%" }}
              priority={i === 0}
              sizes="740px"
            />
            <div style={{ position: "absolute", inset: 0, background: "rgba(10,30,70,0.38)" }} />
          </div>
        );
      })}

      {/* キャプション */}
      {(() => {
        const slide = slides[current];
        return slide.kind === "banner" ? null : (
          <div className="hero-caption" style={{ position: "absolute", bottom: 36, left: 0, zIndex: 2 }}>
            <h2>日野原市公式ホームページへようこそ</h2>
            <p style={{ opacity: 0.9, transition: "opacity 0.4s" }}>{slide.caption}</p>
          </div>
        );
      })()}

      {/* ドットナビ */}
      <div className="hero-dots" style={{ zIndex: 3 }}>
        {slides.map((_, i) => (
          <button
            key={i}
            className={`hero-dot${current === i ? " active" : ""}`}
            aria-label={`${i + 1}枚目`}
            onClick={() => setCurrent(i)}
          />
        ))}
      </div>
    </div>
  );
}
