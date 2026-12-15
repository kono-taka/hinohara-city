import type { Metadata } from "next";
import { manabiMeta } from "@/lib/manabi/seo";
import Link from "next/link";
import { AdultBlock, AdultMore, AdultZone } from "@/components/manabi/AdultZone";
import { Illust } from "@/components/manabi/Illust";
import { bun } from "@/components/manabi/bun";
import { EIGO } from "@/lib/manabi/eigo";
import { gk } from "@/lib/manabi/gakunen-ji";
import { EigoAdult } from "./adult";
import "./eigo.css";

/* えいごで はなそう(/manabi/eigo)。場面の いちらん。学年で 区切らず、めやすの 学年の じゅんに ならべる */

export const metadata: Metadata = manabiMeta({
  path: "/manabi/eigo",
  title: "えいごで はなそう(小学生の英会話練習)",
  description: "あいさつ、お店での注文、道案内。生活の場面で、英語を聞いて、まねして、AIの相手と話して身につける、日野原市の無料の英会話練習。1年生から。",
});

export default function EigoTop() {
  return (
    <main className="mx-s-gaikoku">
      <section className="mx-hero">
        <div className="mx-hero-shape a" />
        <div className="mx-hero-shape b" />
        <div className="mx-wrap">
          <nav className="mx-crumb">
            <Link href="/manabi">まなび</Link><span>›</span><span>えいごで はなそう</span>
          </nav>
          <h1 className="mx-in">えいごで はなそう</h1>
          <p className="mx-in" style={{ ["--i" as string]: 1 }}>
            {bun("ばめんごとに、きいて、まねして、あいてと はなして みよう。こえに だすほど、口{くち}が おぼえるよ。")}
          </p>
        </div>
      </section>
      <div className="mx-wrap mx-kids" style={{ paddingBottom: 64 }}>
        <ol className="eg-list">
          {EIGO.map((s, i) => (
            <li key={s.slug}>
              <Link href={`/manabi/eigo/${s.slug}`} className="mx-card eg-item mx-in" style={{ ["--i" as string]: i }}>
                <span className="eg-item-ic"><Illust name={s.icon} size={44} /></span>
                <span className="eg-item-t">
                  <span className="eg-item-en" lang="en">{s.en}</span>
                  <span className="eg-item-ja">{s.title}</span>
                </span>
                <span className="mx-chip subj">{s.meyasu}ねん〜</span>
                <span className="arrow" aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ol>
        <p className="mn-cap">{bun("3年生{ねんせい}からの えいごの きょうかも あるよ。")}</p>
        <nav className="eg-kyouka" aria-label="えいごの きょうか">
          {[3, 4, 5, 6].map((g) => (
            <Link key={g} href={`/manabi/gaikoku${g}`} className="mx-btn ghost sm"><span>{bun(gk(`${g}ねんせい`, g))}</span></Link>
          ))}
        </nav>

        <AdultZone>
          <AdultBlock title="このページについて">
            <p>
              機械翻訳に頼らず、その場で人と向き合って英語を口に出せることを目指す、市独自の英会話練習です。1つの場面で新しく覚える言い方は1つだけにし、聞く、まねして言う、相手と話す、の順に進みます。1・2年生向けの場面は、英語の文字を出さずに、耳と口だけで進められます。
            </p>
          </AdultBlock>
          <AdultMore title="AIとの会話・声・記録の扱い">
            <EigoAdult />
          </AdultMore>
        </AdultZone>
      </div>
    </main>
  );
}
