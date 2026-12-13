import Link from "next/link";
import type { Metadata } from "next";
import { Illust, type IllustName } from "@/components/manabi/Illust";
import { sansu1 } from "@/lib/manabi/sansu1";

export const metadata: Metadata = {
  title: { absolute: "ひのはら まなび｜だれでも学べるWeb教科書" },
  description:
    "日野原市が無料で公開するWeb教科書。学習指導要領にそった単元を、さわって試せる図やミニゲームで楽しく学べます。登録不要・広告なし。",
};

const subjects: { key: string; name: string; href?: string; count?: number }[] = [
  { key: "sansu", name: "さんすう", href: "/manabi/sansu1", count: sansu1.units.length },
  { key: "kokugo", name: "こくご" },
  { key: "seikatsu", name: "せいかつ" },
  { key: "ongaku", name: "おんがく" },
  { key: "zuko", name: "ずがこうさく" },
  { key: "taiiku", name: "たいいく" },
  { key: "doutoku", name: "どうとく" },
];

const stage: { name: IllustName; left: string; top: string; size?: string }[] = [
  { name: "rabbit", left: "6%", top: "10%" },
  { name: "bear", left: "62%", top: "4%" },
  { name: "apple", left: "38%", top: "30%", size: "26%" },
  { name: "pencil", left: "70%", top: "42%", size: "24%" },
  { name: "cat", left: "10%", top: "56%" },
  { name: "star", left: "44%", top: "66%", size: "22%" },
  { name: "fish", left: "66%", top: "72%", size: "26%" },
];

export default function ManabiHome() {
  return (
    <main>
      <section className="mx-hero mx-home-hero">
        <div className="mx-wrap">
          <div>
            <span className="mx-chip sun mx-in">しさくばん</span>
            <h1 className="mx-in" style={{ ["--i" as string]: 1, marginTop: 18 }}>
              <span>まなびは、</span>
              <br />
              <span><em>どこでも</em> ひらける。</span>
            </h1>
            <p className="mx-in" style={{ ["--i" as string]: 2 }}>
              日野原市がつくる、だれでも無料で学べるWeb教科書。さわって ためして、「なぜ?」を かんがえて、くらしと つなげて学びます。
            </p>
            <div className="mx-in" style={{ ["--i" as string]: 3, display: "flex", gap: 12, flexWrap: "wrap", marginTop: 28 }}>
              <Link href="/manabi/sansu1" className="mx-btn mx-s-sansu">1ねん さんすうを はじめる</Link>
              <Link href="/manabi/about" className="mx-btn ghost">おうちのかたへ</Link>
            </div>
          </div>
          <div className="mx-stage" aria-hidden="true">
            <div className="mx-stage-bg" />
            {stage.map((it, i) => (
              <div key={it.name} className="mx-stage-item mx-pop-in" style={{ left: it.left, top: it.top, width: it.size, ["--i" as string]: i + 2 }}>
                <Illust name={it.name} size={160} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-wrap">
        <h2 className="mx-sec-title mx-reveal">1ねんせい</h2>
        <p className="mx-sec-lead mx-reveal">きょうかを えらんでね。2ねんせい から 6ねんせい も じゅんばんに ふやして いきます。</p>
        <div className="mx-grid subjects">
          {subjects.map((s, i) =>
            s.href ? (
              <Link key={s.key} href={s.href} className={`mx-card mx-subject main mx-s-${s.key} mx-in`} style={{ ["--i" as string]: i }}>
                <span className="icon mx-wiggle"><Illust name={`s-${s.key}` as IllustName} size={36} /></span>
                <span>
                  <h3>{s.name}</h3>
                  <span className="mx-chip subj" style={{ marginTop: 8 }}>{s.count}たんげん</span>
                </span>
                <span className="mx-subject-art" aria-hidden="true">
                  {(["apple", "orange", "candy"] as IllustName[]).map((n, j) => (
                    <span key={n} className="mx-float" style={{ ["--i" as string]: j }}><Illust name={n} size={64} /></span>
                  ))}
                </span>
                <span className="arrow" aria-hidden="true">→</span>
              </Link>
            ) : (
              <div key={s.key} className={`mx-card mx-subject soon mx-s-${s.key} mx-in`} style={{ ["--i" as string]: i }} aria-disabled="true">
                <span className="icon"><Illust name={`s-${s.key}` as IllustName} size={36} /></span>
                <span>
                  <h3>{s.name}</h3>
                  <span className="mx-chip" style={{ marginTop: 8 }}>じゅんびちゅう</span>
                </span>
              </div>
            ),
          )}
        </div>

        <h2 className="mx-sec-title mx-reveal">まなびの すすめかた</h2>
        <p className="mx-sec-lead mx-reveal">どの たんげんも、おなじ じゅんばんで すすみます。</p>
        <div className="mx-grid">
          {([
            ["idea", "1. かんがえよう", "くらしの ばめんから、もんだいを みつける"],
            ["play", "2. あそんで まなぶ", "さわって うごかして、じぶんで ためす"],
            ["practice", "3. れんしゅう", "その ばで こたえあわせ。なんどでも できる"],
            ["think", "4. なぜ? を かんがえよう", "こたえが 1つじゃない とい。ことばで せつめいする"],
          ] as [IllustName, string, string][]).map(([ic, t, d]) => (
            <div key={t} className="mx-card mx-reveal">
              <Illust name={ic} size={56} />
              <h3 style={{ fontSize: 19, marginTop: 14 }}>{t}</h3>
              <p style={{ margin: "6px 0 0", fontSize: 15, color: "var(--mx-ink-2)" }}>{d}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
