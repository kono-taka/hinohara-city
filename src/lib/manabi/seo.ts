import type { Metadata } from "next";
import type { Course, Unit } from "./types";

/*
 * まなびのはらっぱ の 検索・共有むけの 情報(メタ・構造化データ)。
 *
 * 画面の 見出しは 子ども向けの ひらがなの まま。検索で 探すのは おうちのかた・先生なので、
 * title・description・構造化データは 大人向けに 漢字で 書く(例: 「小学1年 算数」)。
 * どの ページも この 関数を 通して、canonical(?all=1 などの 下見用URLを まとめる)と
 * OGP(市サイトの 絵と 名前ではなく、まなびのはらっぱ の もの)を そろえる。
 */

export const SITE = "まなびのはらっぱ";
/** 漢字で打って探す人のための別名(12/21 たか「学びの原っぱ」で検索に出ない)。トップの説明・構造化データ・about に出す */
export const SITE_KANJI = "学びの原っぱ";
export const BASE = "https://hinohara.city";
export const OG_IMAGE = { url: "/manabi/og.png", width: 1200, height: 630, alt: "まなびのはらっぱ だれでも学べるWeb教科書(日野原市)" };

/** 運営(フッターと おなじ) */
export const PROVIDER = {
  "@type": "GovernmentOrganization",
  name: "日野原市教育委員会",
  url: `${BASE}/kyoiku`,
  parentOrganization: { "@type": "GovernmentOrganization", name: "日野原市", url: BASE },
} as const;

type MetaIn = {
  /** ページの 名前(うしろに「｜まなびのはらっぱ」が つく)。absolute なら そのまま */
  title: string;
  absolute?: boolean;
  description: string;
  path: string;
  noindex?: boolean;
};

export function manabiMeta({ title, absolute, description, path, noindex }: MetaIn): Metadata {
  const full = absolute ? title : `${title}｜${SITE}`;
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      siteName: SITE,
      locale: "ja_JP",
      type: "website",
      url: path,
      title: full,
      description,
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title: full, description, images: [OG_IMAGE.url] },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

/** 「小学1年 算数」。3つの力は 学年で 区切らないので「お金・社会のしくみ」 */
export function courseLabel(c: Course): string {
  return c.extra ? c.subject : `小学${c.grade}年 ${c.subject}`;
}

/** 単元の 題(検索結果に 出す 形)。ふりがなの 記号は はずす */
export function unitTitle(c: Course, u: Unit): string {
  return `${plainText(u.title)}｜${courseLabel(c)}`;
}

export function unitDescription(c: Course, u: Unit): string {
  const parts = [`${courseLabel(c)}「${plainText(u.title)}」の無料Web教材。`, ensureStop(u.aim)];
  const has: string[] = [];
  if (u.steps?.length) has.push("ステップで考える");
  if (u.practice.length) has.push(`練習問題${u.practice.length}問`);
  if (u.teach) has.push("おうちのかた・先生向けの教え方");
  if (has.length) parts.push(`${has.join("・")}つき。`);
  return parts.join("");
}

/** 漢字{かんじ} → 漢字 */
export function plainText(s: string): string {
  return s.replace(/([\u4e00-\u9fff々]+)\{([^}]+)\}/g, "$1");
}

function ensureStop(s: string): string {
  return /[。.!?！？]$/.test(s) ? s : `${s}。`;
}

/* ---- 構造化データ ---- */

type Crumb = { name: string; path?: string };

export function breadcrumbLd(items: Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      ...(it.path ? { item: `${BASE}${it.path}` } : {}),
    })),
  };
}

const level = (c: Course, u?: Unit) => (c.extra ? `小学${u?.meyasu ?? c.grade}年ごろから` : `小学${c.grade}年`);

/** 単元 = LearningResource。指導要領の 内容は educationalAlignment に のせる */
export function unitLd(c: Course, u: Unit) {
  const path = `/manabi/${c.slug}/${u.slug}`;
  return {
    "@type": "LearningResource",
    "@id": `${BASE}${path}#unit`,
    name: `${plainText(u.title)}(${courseLabel(c)})`,
    description: u.aim,
    url: `${BASE}${path}`,
    inLanguage: "ja",
    isAccessibleForFree: true,
    learningResourceType: u.practice.length ? ["教材", "練習問題"] : ["教材"],
    educationalLevel: level(c, u),
    educationalUse: ["自学自習", "家庭学習", "授業"],
    audience: [
      { "@type": "EducationalAudience", educationalRole: "student" },
      { "@type": "EducationalAudience", educationalRole: "parent" },
      { "@type": "EducationalAudience", educationalRole: "teacher" },
    ],
    about: { "@type": "Thing", name: c.subject },
    teaches: u.aim,
    educationalAlignment: [
      { "@type": "AlignmentObject", alignmentType: "educationalSubject", targetName: c.subject },
      { "@type": "AlignmentObject", alignmentType: "educationalLevel", targetName: level(c, u) },
      ...u.cs
        .map((code) => c.cs[code])
        .filter(Boolean)
        .map((t) => ({
          "@type": "AlignmentObject",
          alignmentType: "teaches",
          educationalFramework: c.extra ? `日野原市 3つの力 単元表(${c.csTitle})` : `小学校学習指導要領(平成29年告示)${c.csTitle}`,
          targetName: t,
        })),
    ],
    isPartOf: { "@id": `${BASE}/manabi/${c.slug}#course` },
    provider: PROVIDER,
    publisher: PROVIDER,
  };
}

/** 教科(学年×教科) = Course。単元を hasPart で つなぐ */
export function courseLd(c: Course) {
  const path = `/manabi/${c.slug}`;
  return {
    "@type": "Course",
    "@id": `${BASE}${path}#course`,
    name: `${courseLabel(c)}(${SITE})`,
    description: courseDescription(c),
    url: `${BASE}${path}`,
    inLanguage: "ja",
    isAccessibleForFree: true,
    educationalLevel: level(c),
    about: { "@type": "Thing", name: c.subject },
    provider: PROVIDER,
    hasPart: c.units.map((u) => ({
      "@type": "LearningResource",
      name: plainText(u.title),
      url: `${BASE}${path}/${u.slug}`,
    })),
  };
}

export function courseDescription(c: Course): string {
  if (c.extra) return `日野原市が学習指導要領の教科に足す独自の学び「${c.subject}」。全${c.units.length}単元を、学年で区切らず順に学べる無料のWeb教材です。`;
  if (!c.units.length) return `${courseLabel(c)}。運動は学校や家庭で体を動かして学ぶので、お手本の動画を紹介しています。日野原市の無料Web教科書。`;
  const titles = c.units.slice(0, 4).map((u) => plainText(u.title)).join("、");
  return `${courseLabel(c)}の無料Web教科書。学習指導要領にそった全${c.units.length}単元(${titles}など)を、図と練習問題で学べます。登録不要・広告なし。`;
}

/** サイト全体(トップに だけ のせる) */
export function siteLd() {
  return {
    "@type": "WebSite",
    "@id": `${BASE}/manabi#site`,
    name: SITE,
    alternateName: [SITE_KANJI, "まなびのはらっぱ だれでも学べるWeb教科書"],
    url: `${BASE}/manabi`,
    inLanguage: "ja",
    description: "日野原市が無料で公開するWeb教科書。小学1〜6年の学習指導要領にそった単元を、図や練習問題、ミニゲームで学べます。登録不要・広告なし。",
    publisher: PROVIDER,
  };
}

/** <script type="application/ld+json"> の 中身。@graph に まとめる */
export function ldJson(...nodes: object[]): string {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }).replace(/</g, "\\u003c");
}
