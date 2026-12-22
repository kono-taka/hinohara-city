import { toiOf } from "@/lib/manabi/toi";
import { bun } from "@/components/manabi/bun";
import { gk } from "@/lib/manabi/gakunen-ji";
import Link from "next/link";
import { roadFrom, roadsOfCourse } from "@/lib/manabi/michi-road";
import fs from "node:fs";
import path from "node:path";
import SubjFace from "@/components/manabi/SubjFace";
import { AdultBlock, AdultZone } from "@/components/manabi/AdultZone";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Illust, type IllustName } from "@/components/manabi/Illust";
import { courses, findCourse } from "@/lib/manabi/courses";
import HashiraWorld from "@/components/manabi/HashiraWorld";
import { TERM_ROUTES } from "@/components/manabi/michi-world-sozai";
import { komaLabel, komaOf, usesKoma } from "@/lib/manabi/koma";
import { unitPhoto } from "@/lib/manabi/unit-card";
import { bamenOnPath } from "@/lib/manabi/bamen";
import "@/components/manabi/unit-path.css";
import { plain } from "@/components/manabi/bun";
import { MICHI_ITEMS } from "@/lib/manabi/sitemap";
import { HASHIRA } from "@/lib/manabi/michi";
import { TAIKEN_NOTE } from "@/lib/manabi/taiken";
import { breadcrumbLd, courseDescription, courseLabel, courseLd, ldJson, manabiMeta } from "@/lib/manabi/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return courses.map((c) => ({ course: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ course: string }> }): Promise<Metadata> {
  const { course } = await params;
  const c = findCourse(course);
  if (!c) return {};
  return manabiMeta({ title: c.extra ? `${c.subject}(3つの力)` : c.units.length ? `${courseLabel(c)}の単元一覧` : `${courseLabel(c)}(運動のお手本の動画)`, description: courseDescription(c), path: `/manabi/${c.slug}` });
}

const termName = { 1: "1がっき", 2: "2がっき", 3: "3がっき" } as const;

export default async function CoursePage({ params }: { params: Promise<{ course: string }> }) {
  const { course } = await params;
  const c = findCourse(course);
  if (!c) notFound();
  const total = c.units.reduce((a, u) => a + u.hours, 0);
  // 3つの力の ページは、トップの みちカードと 同じ 名前で(入口と ページで 名前を かえない)
  const name = c.extra ? (MICHI_ITEMS.find((x) => x.key === c.slug)?.name ?? c.subjectKana) : gk(`${c.grade}ねん ${c.subjectKana}`, c.grade);
  const hashira = c.extra ? HASHIRA.find((h) => h.course === c.slug) : undefined;
  const roads = roadsOfCourse(c.slug);
  // 体験で 学ぶ 単元を 閉じた 教科は、入口に「これは 学校や おうちで」の ひとことを そえる(taiken.ts)
  const taiken = c.closedUnits?.length ? (TAIKEN_NOTE[c.slug.replace(/\d+$/, "")] ?? TAIKEN_NOTE[c.key]) : undefined;
  // 運動の お手本の 動画(大人向け)。単元が のこる 学年では、単元の 一覧の あとに 出す
  const links = taiken?.links && (
    <section className="mx-adult mx-taiken-links" aria-labelledby="taiken-links">
      <h2 className="mx-adult-h" id="taiken-links">おうちのかたへ: 運動のお手本の動画</h2>
      <p>{taiken.adult}</p>
      <ul>
        {taiken.links.map((l) => (
          <li key={l.href}>
            <a href={l.href} target="_blank" rel="noopener noreferrer">{l.title}</a>（{l.by}・外部サイト）
            <small>{l.text}</small>
          </li>
        ))}
      </ul>
    </section>
  );
  return (
    <main className={`mx-s-${c.key}`} data-g={c.grade}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: ldJson(
            ...(c.units.length ? [courseLd(c)] : []),
            breadcrumbLd([
              { name: "まなびのはらっぱ", path: "/manabi" },
              ...(c.extra ? [] : [{ name: `小学${c.grade}年`, path: `/manabi/nen/${c.grade}` }]),
              { name: courseLabel(c) },
            ]),
          ),
        }}
      />
      <section className="mx-hero">
        <div className="mx-hero-shape a" />
        <div className="mx-hero-shape b" />
        <div className="mx-hero-shape c" />
        <div className="mx-wrap">
          <nav className="mx-crumb"><Link href="/manabi">まなび</Link><span>›</span>{!c.extra && <><Link href={`/manabi/nen/${c.grade}`}>{bun(gk(`${c.grade}ねんせい`, c.grade))}</Link><span>›</span></>}<span>{bun(c.extra ? c.subjectKana : gk(c.subjectKana, c.grade))}</span></nav>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {fs.existsSync(path.join(process.cwd(), "public", `/manabi/photo/kyouka-${c.key}.webp`)) ? <SubjFace k={c.key} big /> : <span className="mx-pop-in" style={{ width: 68, height: 68, borderRadius: 22, background: "rgba(255,255,255,0.2)", display: "grid", placeItems: "center", flex: "none" }}><Illust name={`s-${c.key}` as IllustName} size={44} /></span>}
            <h1 className="mx-in">{bun(name)}</h1>
          </div>
          <p className="mx-in" style={{ ["--i" as string]: 1 }}>{bun(c.extra ? c.lead : gk(`${c.lead}${c.units.length ? `ぜんぶで ${c.units.length}たんげん。` : ""}`, c.grade))}</p>
          {c.key === "gaikoku" && (
            <Link href="/manabi/eigo" className="mx-btn ghost mx-in" style={{ marginTop: 12, marginLeft: 10, ["--i" as string]: 3 }}>{bun("英語{えいご}で 話{はな}そう")}</Link>
          )}
        </div>
      </section>

      <div className="mx-wrap">
        {taiken && (
          <div className="mx-taiken mx-in">
            <span className="ic" aria-hidden="true"><Illust name="school" size={40} /></span>
            <p>{bun(c.grade <= 2 ? taiken.low : taiken.high)}</p>
          </div>
        )}
        {c.units.length === 0 && links}
        {c.slug === "kokugo1" && (
          <section className="mx-overview">
            <h2 className="mx-sec-title mx-reveal" style={{ marginTop: 48, marginBottom: 16 }}>いつでも みられる ひょう</h2>
            <ul className="mx-units">
              <li className="mx-in">
                <Link href="/manabi/kotoba" className="mx-card mx-unit-card">
                  <span className="mx-unit-no">あ</span>
                  <span><span className="t">50おんひょう・ことばずかん</span><span className="s"><span className="mx-chip subj">あ〜んの ことば</span></span></span>
                </Link>
              </li>
              <li className="mx-in" style={{ ["--i" as string]: 1 }}>
                <Link href="/manabi/kanji" className="mx-card mx-unit-card">
                  <span className="mx-unit-no">山</span>
                  <span><span className="t">1ねんせいの かんじ 80じ</span><span className="s"><span className="mx-chip subj">よみかた・かきじゅん</span><span className="mx-chip">6ねんぶん 1026じ</span></span></span>
                </Link>
              </li>
            </ul>
          </section>
        )}
        {c.slug === "okane" && (
          <section className="mx-overview">
            <h2 className="mx-sec-title mx-reveal" style={{ marginTop: 48, marginBottom: 16 }}>{bun("ためしてみよう")}</h2>
            <ul className="mx-units">
              <li className="mx-in">
                <Link href="/manabi/kaimono" className="mx-card mx-unit-card">
                  <span className="mx-unit-no">円</span>
                  <span><span className="t">{bun("1000円{えん}で、何{なに}が買{か}える?")}</span><span className="s"><span className="mx-chip subj">{bun("おかいものシミュレーション")}</span><span className="mx-chip">{bun("ためる・ふやす・むだづかい")}</span></span></span>
                </Link>
              </li>
            </ul>
          </section>
        )}
        {roads.length > 0 && c.units.length > 0 && (
          // 子どもの 入口は 学年またぎの みち(12/19 たか)。この ページは おうちの方 むけの 対応表として のこす。
          // まとめた 教科(せいかつ+音楽・図工、おんがく・ずこう・たいいく)は 教科ごとの みちが いくつか ある
          <section className="mx-overview mr-to-road">
            <p className="mx-reveal">{bun(gk(roads.length > 1 ? "がくねんを またいで つながった みちに なったよ。どれから やる?" : `${c.subjectKana}は、がくねんを またいで つながった 1ぽんの みちに なったよ。`, c.grade))}</p>
            {roads.map((r) => (
              <Link key={r.key} href={roadFrom(r, c.slug)} className="mx-btn mx-reveal">{bun(roads.length > 1 ? r.name : gk(`${c.grade}ねんの ところから はじめる`, c.grade))}</Link>
            ))}
          </section>
        )}
        {!roads.length && c.units.length > 0 && (() => {
          const bamenAt = bamenOnPath(c.slug, c.units);
          // 3つの力(柱)も 教科と 同じ「こみち」で 見せる。区切りは 学期の かわりに 道(しらべる・まもる …)。12/18 たか「これも こみちに」
          const groups: { name: string; lead?: string; units: typeof c.units }[] = hashira
            ? hashira.michi.map((m) => ({
                name: m.title,
                lead: m.lead,
                units: m.units.flatMap((x) => c.units.filter((u) => u.slug === x.slug)),
              }))
            : ([1, 2, 3] as const).map((t) => ({ name: termName[t], units: c.units.filter((u) => u.term === t) }));
          // おかね・じょうほうは こみちごとに エリアの ちがう ワールドマップ(12/19 たか「情報と お金も 道を リッチに」)
          return (
          <HashiraWorld
            road={hashira && TERM_ROUTES[c.slug] ? c.slug : undefined}
            course={c.slug}
            grade={c.grade}
            terms={groups
              .map((t) => ({
                name: t.name,
                lead: t.lead,
                units: t.units.map((u) => ({
                  slug: u.slug,
                  no: u.no,
                  title: toiOf(u),
                  label: plain(toiOf(u)),
                  photo: unitPhoto(c.slug, u),
                  koma: usesKoma(c.slug, u) ? komaOf(u).map((k) => ({ kind: k.kind, label: komaLabel(k, u) })) : undefined,
                  bamen: (bamenAt.get(u.slug) ?? []).map(({ b, before }) => ({
                    before,
                    slug: b.slug,
                    title: b.title,
                    kisetsu: b.kisetsu,
                    photo: fs.existsSync(path.join(process.cwd(), "public/manabi/photo", `bamen-${b.slug}.webp`)) ? `/manabi/photo/bamen-${b.slug}.webp` : undefined,
                  })),
                  tags: [
                    ...(u.practice.length > 0 ? [`${u.practice.some((x) => x.open) ? "かんがえる" : "れんしゅう"} ${u.practice.length}もん`] : []),
                    ...(u.game ? ["ゲーム"] : []),
                  ],
                })),
              }))
              .filter((t) => t.units.length > 0)}
          />
          );
        })()}

        {c.units.length > 0 && links}
        {!c.extra && (
          <p className="mn-back-up">
            <Link className="mx-btn ghost" href={`/manabi/nen/${c.grade}`}>← {bun(gk(`${c.grade}ねんせいの ほかの きょうか`, c.grade))}</Link>
          </p>
        )}

        <AdultZone>
          <AdultBlock title={c.extra ? "単元表と土台の教科とのつながり" : "学習指導要領との対応"}>
            {c.extra ? (
              <p>
                「3つの力」は、学習指導要領どおりの教科の上に日野原市が足す独自の学びです。1つの単元で教える新しい考え方は1つだけにし、前の単元と、土台の教科でそれまでに習ったことだけで学べる順に並べています。単元の並びと、何年生に置くかの根拠は、市の「3つの力 カリキュラム案」にまとめています。
              </p>
            ) : (
            <p>
              小学校学習指導要領(平成29年告示){c.csTitle}の内容に対応させています(内容は要約です。正式な文言は文部科学省の原文をご確認ください)。
              {taiken
                ? `${taiken.adult.replace(/運動のお手本は.*$/, "")}表で「学校・家庭で」とある内容は、このサイトでは扱っていません。`
                : `単元の時数は市のめやすで、合計${total}単位時間(標準授業時数${c.standardHours}単位時間)です。`}
            </p>
            )}
            <div style={{ overflowX: "auto" }}>
              <table className="mx-table">
                <thead><tr><th>{c.extra ? "単元表の考え方・土台の教科" : "指導要領の内容(要約)"}</th><th>扱う単元</th></tr></thead>
                <tbody>
                  {Object.entries(c.cs).map(([code, text]) => {
                    const us = c.units.filter((u) => u.cs.includes(code));
                    const shut = !us.length && c.closedUnits?.some((u) => u.cs.includes(code));
                    return (
                      <tr key={code}>
                        <td>{text}</td>
                        <td style={{ whiteSpace: "nowrap" }}>{us.length ? us.map((u) => u.no).join("、") : shut ? "学校・家庭で" : <strong style={{ color: "var(--mx-retry)" }}>未対応</strong>}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </AdultBlock>
        </AdultZone>
      </div>
    </main>
  );
}
