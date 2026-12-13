import Link from "next/link";
import type { Metadata } from "next";
import { Illust, type IllustName } from "@/components/manabi/Illust";
import { courses } from "@/lib/manabi/courses";
import { characters } from "@/lib/manabi/characters";

export const metadata: Metadata = {
  title: { absolute: "ひのはら まなび｜だれでも学べるWeb教科書" },
  description:
    "日野原市が無料で公開するWeb教科書。学習指導要領にそった単元を、さわって試せる図やミニゲームで楽しく学べます。登録不要・広告なし。",
};

/* 教科カードの大きさと、カードに のせる イラスト(bento の ならび) */
const look: Record<string, { size: "main" | "wide" | "std"; art: IllustName[] }> = {
  kokugo: { size: "main", art: ["book", "pencil", "notebook"] },
  sansu: { size: "main", art: ["apple", "orange", "candy"] },
  seikatsu: { size: "std", art: [] },
  ongaku: { size: "std", art: [] },
  zuko: { size: "std", art: [] },
  taiiku: { size: "wide", art: ["ball", "rope"] },
  doutoku: { size: "wide", art: ["heart", "hands"] },
};

const stage: { name: IllustName; left: string; top: string; size?: string }[] = [
  { name: "hinopon", left: "26%", top: "26%", size: "44%" },
  { name: "noppy", left: "64%", top: "50%", size: "30%" },
  { name: "harasensei", left: "4%", top: "54%", size: "32%" },
  { name: "star", left: "66%", top: "10%", size: "18%" },
  { name: "pencil", left: "8%", top: "12%", size: "18%" },
  { name: "note", left: "44%", top: "76%", size: "16%" },
];

export default function ManabiHome() {
  const upper = courses.filter((c) => c.grade > 1).sort((a, b) => a.grade - b.grade);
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
              日野原市がつくる、だれでも無料で学べるWeb教科書です。さわって試し、「なぜ?」を考え、くらしとつなげて学びます。
            </p>
            <div className="mx-in" style={{ ["--i" as string]: 3, display: "flex", gap: 12, flexWrap: "wrap", marginTop: 28 }}>
              <Link href="#subjects" className="mx-btn mx-s-sansu">1ねんせいを はじめる</Link>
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
        <h2 className="mx-sec-title mx-reveal" id="subjects">1ねんせい</h2>
        <p className="mx-sec-lead mx-reveal">7つの きょうかが ぜんぶ そろったよ。2ねんせいから 6ねんせいも、じゅんばんに ふえるよ。</p>
        <div className="mx-grid subjects">
          {courses.filter((c) => c.grade === 1).map((c, i) => {
            const lk = look[c.key];
            return (
              <Link key={c.slug} href={`/manabi/${c.slug}`} className={`mx-card mx-subject ${lk.size} mx-s-${c.key} mx-in`} style={{ ["--i" as string]: i }}>
                <span className="icon mx-wiggle"><Illust name={`s-${c.key}` as IllustName} size={36} /></span>
                <span>
                  <h3>{c.subjectKana}</h3>
                  <span className="mx-chip subj" style={{ marginTop: 8 }}>{c.units.length}たんげん</span>
                </span>
                {lk.art.length > 0 && (
                  <span className="mx-subject-art" aria-hidden="true">
                    {lk.art.map((n, j) => (
                      <span key={n} className="mx-float" style={{ ["--i" as string]: j }}><Illust name={n} size={lk.size === "main" ? 64 : 52} /></span>
                    ))}
                  </span>
                )}
                <span className="arrow" aria-hidden="true">→</span>
              </Link>
            );
          })}
        </div>

        {upper.length > 0 && (
          <>
            <h2 className="mx-sec-title mx-reveal" id="upper">2ねんせいから</h2>
            <p className="mx-sec-lead mx-reveal">さんすうから じゅんばんに ふえて いくよ。</p>
            <ul className="mx-units">
              {upper.map((c, i) => (
                <li key={c.slug} className="mx-in" style={{ ["--i" as string]: i }}>
                  <Link href={`/manabi/${c.slug}`} className={`mx-card mx-unit-card mx-s-${c.key}`}>
                    <span className="mx-unit-no">{c.grade}</span>
                    <span>
                      <span className="t">{c.grade}ねん {c.subjectKana}</span>
                      <span className="s"><span className="mx-chip subj">{c.units.length}たんげん</span></span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}

        <h2 className="mx-sec-title mx-reveal">なかまを しょうかい</h2>
        <p className="mx-sec-lead mx-reveal">「日」「野」「原」から うまれた 3にん。どの きょうかにも でて くるよ。</p>
        <div className="mx-grid mx-chars-grid">
          {characters.map((c, i) => (
            <div key={c.name} className={`mx-card mx-char-card mx-reveal`} style={{ ["--i" as string]: i }}>
              <span className="pic mx-wiggle"><Illust name={c.icon} size={112} /></span>
              <span className="kanji" aria-hidden="true">{c.kanji}</span>
              <h3>{c.name}</h3>
              <span className="mx-chip">{c.role}</span>
              <p>{c.text}</p>
            </div>
          ))}
        </div>

        <h2 className="mx-sec-title mx-reveal">まなびの すすめかた</h2>
        <p className="mx-sec-lead mx-reveal">どの たんげんも、おなじ じゅんばんで すすむよ。</p>
        <div className="mx-grid">
          {([
            ["idea", "1. かんがえよう", "くらしの ばめんから、もんだいを みつけよう"],
            ["play", "2. あそんで まなぶ", "さわって うごかして、じぶんで ためそう"],
            ["practice", "3. れんしゅう", "その ばで こたえあわせ。なんどでも できるよ"],
            ["think", "4. なぜ? を かんがえよう", "こたえが 1つじゃない もんだいを、ことばで せつめいしよう"],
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
