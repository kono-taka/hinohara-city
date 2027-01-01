import { MetadataRoute } from "next";
import { posts } from "./blog/posts";
import { TOOLS, categoryPath, visibleCategories } from "@/lib/commons";
import { GUIDES, guidePath } from "@/lib/commons-guides";
import { courses } from "@/lib/manabi/courses";
import { BAMEN } from "@/lib/manabi/bamen";
import { EIGO } from "@/lib/manabi/eigo";
import { GRADES } from "@/lib/manabi/grades";
import { COURSE_REDIRECTS, ROADS } from "@/lib/manabi/michi-road";

const BASE = "https://hinohara.city";

type Freq = MetadataRoute.Sitemap[0]["changeFrequency"];

type PageDef = {
  path: string;
  freq: Freq;
  priority: number;
  lastmod?: string;
};

const pages: PageDef[] = [
  // ── トップ ──
  { path: "/",                              freq: "daily",   priority: 1.0 },

  // ── 市政情報 ──
  { path: "/shisei",                        freq: "weekly",  priority: 0.8 },
  { path: "/shisei/gaiyou",                 freq: "monthly", priority: 0.8 },
  { path: "/shisei/soshiki",                freq: "monthly", priority: 0.7 },
  { path: "/shisei/keikaku",                freq: "monthly", priority: 0.7 },
  { path: "/shisei/rekishi",                freq: "yearly",  priority: 0.5 },
  { path: "/shisei/mascot",                 freq: "monthly", priority: 0.6 },
  { path: "/shisei/toshi",                  freq: "monthly", priority: 0.6 },
  { path: "/shisei/zaisei",                 freq: "monthly", priority: 0.7 },
  { path: "/shisei/joho",                   freq: "monthly", priority: 0.6 },
  { path: "/shisei/reiki",                  freq: "monthly", priority: 0.5 },
  { path: "/shisei/pubcom",                 freq: "weekly",  priority: 0.6 },
  { path: "/shisei/chotatsu",               freq: "weekly",  priority: 0.6 },
  { path: "/shisei/chotatsu/shikaku",       freq: "monthly", priority: 0.5 },
  { path: "/shisei/koho",                   freq: "monthly", priority: 0.7 },
  { path: "/shisei/shingikai",              freq: "monthly", priority: 0.5 },
  { path: "/mayor",                         freq: "monthly", priority: 0.7 },
  { path: "/gikai",                         freq: "weekly",  priority: 0.7 },
  { path: "/senkyo",                        freq: "monthly", priority: 0.6 },
  { path: "/saiyo",                         freq: "monthly", priority: 0.6 },

  // ── くらし・手続き ──
  { path: "/kurashi",                       freq: "weekly",  priority: 0.8 },
  { path: "/kurashi/jumin",                 freq: "monthly", priority: 0.8 },
  { path: "/kurashi/shomeisho",             freq: "monthly", priority: 0.7 },
  { path: "/shinsei",                       freq: "monthly", priority: 0.8 },
  { path: "/kurashi/zei",                   freq: "monthly", priority: 0.8 },
  { path: "/kurashi/gomi",                  freq: "monthly", priority: 0.8 },
  { path: "/kurashi/doro",                  freq: "monthly", priority: 0.7 },
  { path: "/kurashi/suido",                 freq: "monthly", priority: 0.7 },
  { path: "/kurashi/kotsu",                 freq: "monthly", priority: 0.8 },
  { path: "/kurashi/nenkin",                freq: "monthly", priority: 0.7 },
  { path: "/kurashi/jutaku",                freq: "monthly", priority: 0.7 },
  { path: "/kurashi/bousai",                freq: "weekly",  priority: 0.8 },
  { path: "/bousai/keikai",                 freq: "daily",   priority: 0.9 },
  { path: "/faq",                           freq: "monthly", priority: 0.7 },

  // ── 子育て ──
  { path: "/kosodate",                      freq: "monthly", priority: 0.8 },
  { path: "/kosodate/nenrei",               freq: "monthly", priority: 0.7 },
  { path: "/kenko/kosodate",                freq: "monthly", priority: 0.8 },
  { path: "/kenko/kosodate/nyusho",         freq: "monthly", priority: 0.7 },
  { path: "/kenko/kosodate/jidoteate",      freq: "monthly", priority: 0.7 },
  { path: "/kenko/kosodate/kenshin",        freq: "monthly", priority: 0.7 },
  { path: "/kenko/kosodate/center",         freq: "monthly", priority: 0.7 },
  { path: "/kenko/kosodate/gakudo",         freq: "monthly", priority: 0.7 },
  { path: "/kenko/kosodate/hitorioya",      freq: "monthly", priority: 0.7 },

  // ── 健康・福祉 ──
  { path: "/kenko",                         freq: "weekly",  priority: 0.8 },
  { path: "/kenko/kaigo",                   freq: "monthly", priority: 0.8 },
  { path: "/kenko/kaigo/seido",             freq: "monthly", priority: 0.7 },
  { path: "/kenko/kaigo/hokenryo",          freq: "yearly",  priority: 0.6 },
  { path: "/kenko/kaigo/ninchisho",         freq: "monthly", priority: 0.7 },
  { path: "/kenko/kaigo/mimamori",          freq: "monthly", priority: 0.7 },
  { path: "/kenko/kaigo/chiiki",            freq: "monthly", priority: 0.6 },
  { path: "/kenko/koreisha",                freq: "monthly", priority: 0.7 },
  { path: "/kenko/shogai",                  freq: "monthly", priority: 0.7 },
  { path: "/kenko/shogai/techo",            freq: "monthly", priority: 0.6 },
  { path: "/kenko/shogai/service",          freq: "monthly", priority: 0.6 },
  { path: "/kenko/shogai/hosogu",           freq: "monthly", priority: 0.6 },
  { path: "/kenko/shogai/ido",              freq: "monthly", priority: 0.6 },
  { path: "/kenko/shogai/soudan",           freq: "monthly", priority: 0.6 },
  { path: "/kenko/kokuho",                  freq: "monthly", priority: 0.7 },
  { path: "/kenko/kokuho/tetsuzuki",        freq: "monthly", priority: 0.7 },
  { path: "/kenko/kokuho/zei",              freq: "yearly",  priority: 0.6 },
  { path: "/kenko/kokuho/joshi",            freq: "monthly", priority: 0.6 },
  { path: "/kenko/kokuho/kouki",            freq: "monthly", priority: 0.6 },
  { path: "/kenko/kokuho/kyukyu",           freq: "monthly", priority: 0.6 },
  { path: "/kenko/kokuho/iin",              freq: "monthly", priority: 0.5 },
  { path: "/kenko/yobosesshu",              freq: "monthly", priority: 0.7 },
  { path: "/kenko/yobosesshu/nyuyoji",      freq: "monthly", priority: 0.6 },
  { path: "/kenko/yobosesshu/seijin",       freq: "monthly", priority: 0.6 },
  { path: "/kenko/yobosesshu/tokutei",      freq: "monthly", priority: 0.6 },
  { path: "/kenko/yobosesshu/gankenshin",   freq: "monthly", priority: 0.6 },
  { path: "/kenko/yobosesshu/kokoro",       freq: "monthly", priority: 0.6 },
  { path: "/kenko/seikatsu",                freq: "monthly", priority: 0.7 },
  { path: "/kenko/seikatsu/hogo",           freq: "monthly", priority: 0.6 },
  { path: "/kenko/seikatsu/konku",          freq: "monthly", priority: 0.6 },
  { path: "/kenko/seikatsu/foodbank",       freq: "monthly", priority: 0.6 },
  { path: "/kenko/seikatsu/juukyo",         freq: "monthly", priority: 0.6 },

  // ── 教育・文化 ──
  { path: "/kyoiku",                        freq: "weekly",  priority: 0.8 },
  { path: "/kyoiku/gakko",                  freq: "monthly", priority: 0.7 },
  { path: "/kyoiku/gakko/chuo-sho",         freq: "monthly", priority: 0.6 },
  { path: "/kyoiku/gakko/hokubu-sho",       freq: "monthly", priority: 0.6 },
  { path: "/kyoiku/gakko/nanbu-sho",        freq: "monthly", priority: 0.6 },
  { path: "/kyoiku/gakko/tobu-sho",         freq: "monthly", priority: 0.6 },
  { path: "/kyoiku/gakko/haruno-sho",       freq: "monthly", priority: 0.6 },
  { path: "/kyoiku/gakko/shirotaki-sho",    freq: "monthly", priority: 0.6 },
  { path: "/kyoiku/gakko/daiichi-chu",      freq: "monthly", priority: 0.6 },
  { path: "/kyoiku/gakko/daini-chu",        freq: "monthly", priority: 0.6 },
  { path: "/kyoiku/gakko/haruno-chu",       freq: "monthly", priority: 0.6 },
  { path: "/kyoiku/hoiku",                  freq: "monthly", priority: 0.7 },
  { path: "/kyoiku/shogaigakushu",          freq: "monthly", priority: 0.6 },
  { path: "/kyoiku/toshokan",               freq: "monthly", priority: 0.7 },
  { path: "/kyoiku/utabana",                freq: "monthly", priority: 0.7, lastmod: "2026-12-25" },
  { path: "/kyoiku/sport",                  freq: "monthly", priority: 0.6 },

  // ── 産業・環境 ──
  { path: "/sangyo",                        freq: "weekly",  priority: 0.8 },
  { path: "/sangyo/nogyo",                  freq: "monthly", priority: 0.7 },
  { path: "/sangyo/nogyoiinkai",            freq: "monthly", priority: 0.6 },
  { path: "/sangyo/shoko",                  freq: "monthly", priority: 0.7 },
  { path: "/jigyosha",                      freq: "monthly", priority: 0.7 },
  { path: "/commons",                       freq: "weekly",  priority: 0.8 },
  { path: "/commons/design",                freq: "monthly", priority: 0.4 },
  { path: "/hinopon",                       freq: "monthly", priority: 0.5 },
  { path: "/sangyo/kanko",                  freq: "monthly", priority: 0.7 },
  { path: "/sangyo/shigoto",                freq: "monthly", priority: 0.7 },
  { path: "/sangyo/kigyoyuchi",             freq: "monthly", priority: 0.6 },
  { path: "/sangyo/kankyo",                 freq: "monthly", priority: 0.6 },

  // ── 施設案内 ──
  { path: "/shisetsu",                      freq: "monthly", priority: 0.8 },
  { path: "/shisetsu/shiyakusho",           freq: "monthly", priority: 0.7 },
  { path: "/shisetsu/bunka-center",         freq: "monthly", priority: 0.7 },
  { path: "/shisetsu/toshokan",             freq: "monthly", priority: 0.7 },
  { path: "/shisetsu/taiikukan",            freq: "monthly", priority: 0.7 },
  { path: "/shisetsu/rekishi-shiryokan",    freq: "monthly", priority: 0.6 },
  { path: "/shisetsu/michi-no-eki",         freq: "weekly",  priority: 0.7 },
  { path: "/shisetsu/nogyo-koen",           freq: "monthly", priority: 0.6 },
  { path: "/shisetsu/visitor-center",       freq: "monthly", priority: 0.6 },
  { path: "/shisetsu/rojin-fukushi",        freq: "monthly", priority: 0.6 },

  // ── 観光・移住 ──
  { path: "/kanko",                         freq: "weekly",  priority: 0.9 },
  { path: "/kanko/onsen",                   freq: "monthly", priority: 0.8 },
  { path: "/kanko/hiking",                  freq: "monthly", priority: 0.8 },
  { path: "/kanko/alps",                    freq: "monthly", priority: 0.8 },
  { path: "/kanko/biwa",                    freq: "monthly", priority: 0.8 },
  { path: "/kanko/yamabiko",                freq: "monthly", priority: 0.7 },
  { path: "/kanko/bunka",                   freq: "monthly", priority: 0.7 },
  { path: "/kanko/event",                   freq: "weekly",  priority: 0.8 },
  { path: "/kanko/tokusanhin",              freq: "monthly", priority: 0.7 },
  { path: "/kanko/iju",                     freq: "monthly", priority: 0.8 },
  { path: "/kanko/access",                  freq: "monthly", priority: 0.8 },

  // ── ふるさと納税 ──
  { path: "/furusato",                      freq: "monthly", priority: 0.7 },
  { path: "/furusato/H001",                 freq: "monthly", priority: 0.6 },
  { path: "/furusato/H002",                 freq: "monthly", priority: 0.6 },
  { path: "/furusato/H003",                 freq: "monthly", priority: 0.6 },
  { path: "/furusato/H004",                 freq: "monthly", priority: 0.6 },
  { path: "/furusato/H005",                 freq: "monthly", priority: 0.6 },
  { path: "/furusato/H006",                 freq: "monthly", priority: 0.6 },
  { path: "/furusato/H007",                 freq: "monthly", priority: 0.6 },
  { path: "/furusato/H008",                 freq: "monthly", priority: 0.6 },

  // ── お知らせ ──
  { path: "/news",                           freq: "daily",   priority: 0.9, lastmod: "2027-01-01" },
  { path: "/news/r9-hoikusho-2ji",         freq: "monthly", priority: 0.5, lastmod: "2027-01-01" },
  { path: "/news/r9-hatachi-iwaukai",      freq: "monthly", priority: 0.5, lastmod: "2026-12-22" },
  { path: "/news/r8-haienkyukin-yobo",     freq: "monthly", priority: 0.5, lastmod: "2026-12-15" },
  { path: "/news/r8-suishin-komon",        freq: "monthly", priority: 0.5, lastmod: "2026-12-13" },
  { path: "/news/r8-nenmatsu-iryo",        freq: "monthly", priority: 0.5, lastmod: "2026-12-11" },
  { path: "/news/r8-nenmatsu-shiyakusho",  freq: "monthly", priority: 0.5, lastmod: "2026-12-08" },
  { path: "/news/r8-suido-toketsu",        freq: "monthly", priority: 0.5, lastmod: "2026-12-08" },
  { path: "/news/r8-romen-toketsu",        freq: "monthly", priority: 0.5, lastmod: "2026-12-04" },
  { path: "/news/r8-gomi-nenmatsu",        freq: "monthly", priority: 0.5, lastmod: "2026-12-04" },
  { path: "/news/r8-gikai-4kai-teireikai", freq: "monthly", priority: 0.5, lastmod: "2026-11-13" },
  { path: "/news/r8-shiminzei-3ki", freq: "monthly", priority: 0.5, lastmod: "2026-11-13" },
  { path: "/news/r8-satoimo-chokubai", freq: "monthly", priority: 0.5, lastmod: "2026-11-06" },
  { path: "/news/r8-gikai-3kai-kaigiroku", freq: "monthly", priority: 0.5, lastmod: "2026-10-30" },
  { path: "/news/r8-rakkasei-chokubai", freq: "monthly", priority: 0.5, lastmod: "2026-10-23" },
  { path: "/news/r8-kotei-3ki", freq: "monthly", priority: 0.5, lastmod: "2026-10-13" },
  { path: "/news/r8-influenza-shudan", freq: "monthly", priority: 0.5, lastmod: "2026-10-09" },
  { path: "/news/r8-influenza-yobo",       freq: "monthly", priority: 0.5, lastmod: "2026-09-11" },
  { path: "/news/r8-kotsuu-anzen-aki",     freq: "monthly", priority: 0.5, lastmod: "2026-08-21" },
  { path: "/news/r8-shiminzei-2ki",        freq: "monthly", priority: 0.5, lastmod: "2026-08-21" },
  { path: "/news/r8-obon-shiyakusho",      freq: "monthly", priority: 0.5, lastmod: "2026-08-04" },
  { path: "/news/r8-suido-haranochi-0805", freq: "monthly", priority: 0.5, lastmod: "2026-07-31" },
  { path: "/news/r8-gomi-obon",            freq: "monthly", priority: 0.5, lastmod: "2026-07-28" },
  { path: "/news/r8-natsumatsuri-0803",    freq: "monthly", priority: 0.5, lastmod: "2026-07-24" },
  { path: "/news/r8-tokutei-kenshin",      freq: "monthly", priority: 0.5, lastmod: "2026-07-21" },
  { path: "/news/r8-taijo-yobo",          freq: "monthly", priority: 0.5, lastmod: "2026-07-17" },
  { path: "/news/r8-biwa-shuryo",         freq: "monthly", priority: 0.5, lastmod: "2026-07-17" },
  { path: "/news/r8-doro-hokubu-0722",     freq: "monthly", priority: 0.5, lastmod: "2026-07-14" },
  { path: "/news/r8-shiminzei-1ki",        freq: "monthly", priority: 0.5, lastmod: "2026-07-10" },
  { path: "/news/r8-suinan-yobo",          freq: "monthly", priority: 0.5, lastmod: "2026-06-09" },
  { path: "/news/r8-gankenshin",           freq: "monthly", priority: 0.5, lastmod: "2026-06-23" },
  { path: "/news/r8-nessho-yobo",          freq: "monthly", priority: 0.5, lastmod: "2026-06-05" },
  { path: "/news/bousai-map",              freq: "monthly", priority: 0.6 },
  { path: "/news/yamabiko2026",            freq: "monthly", priority: 0.6 },
  { path: "/news/doro-r8-031",             freq: "monthly", priority: 0.5 },
  { path: "/news/kaigo-futanwariai",       freq: "monthly", priority: 0.5 },
  { path: "/news/concert0614",             freq: "monthly", priority: 0.5 },
  { path: "/news/seisosakugyou",           freq: "monthly", priority: 0.5 },
  { path: "/news/mynumber-r8",             freq: "monthly", priority: 0.5 },
  { path: "/news/kosodate-ichiji",         freq: "monthly", priority: 0.5 },
  { path: "/news/r8-018",                  freq: "monthly", priority: 0.5 },
  { path: "/news/r8-biwa-chokubai",        freq: "monthly", priority: 0.5 },
  { path: "/news/r9-shinkoku-junbi", freq: "monthly", priority: 0.5, lastmod: "2026-12-25" },
  { path: "/news/r8-nenmatsu-shisetsu", freq: "monthly", priority: 0.5, lastmod: "2026-12-18" },
  { path: "/news/r8-nozei",                freq: "monthly", priority: 0.5 },
  { path: "/news/renewal2026",             freq: "monthly", priority: 0.4 },
  { path: "/news/r8-kasai-yobo",         freq: "monthly", priority: 0.5, lastmod: "2026-12-29" },
  { path: "/news/r8-yamabiko-koutsuu",     freq: "monthly", priority: 0.5, lastmod: "2026-06-12" },
  { path: "/news/r8-gikai-2kai-teireikai",  freq: "monthly", priority: 0.5, lastmod: "2026-06-19" },
  { path: "/news/r8-dansu-hakuho",         freq: "monthly", priority: 0.5, lastmod: "2026-06-16" },

  // ── サイト情報 ──
  { path: "/inquiry",                       freq: "monthly", priority: 0.7 },
  { path: "/faq",                           freq: "monthly", priority: 0.7 },
  { path: "/about",                         freq: "yearly",  priority: 0.5 },
  { path: "/sitemap",                       freq: "weekly",  priority: 0.5 },
  { path: "/accessibility",                 freq: "yearly",  priority: 0.4 },
  { path: "/privacy",                       freq: "yearly",  priority: 0.4 },
  { path: "/copyright",                     freq: "yearly",  priority: 0.3 },
  { path: "/disclaimer",                    freq: "yearly",  priority: 0.3 },
  { path: "/links",                         freq: "monthly", priority: 0.4 },
];

const blogPages: PageDef[] = [
  { path: "/blog", freq: "weekly", priority: 0.6, lastmod: posts[0].date },
  ...posts.map((p): PageDef => ({ path: `/blog/${p.slug}`, freq: "monthly", priority: 0.5, lastmod: p.date })),
];

// ひのはらコモンズのツールとカテゴリは一覧（src/lib/commons.ts）から自動で入れる
const commonsPages: PageDef[] = [
  ...TOOLS.map((t): PageDef => ({ path: `/commons/${t.slug}`, freq: "monthly", priority: 0.7 })),
  { path: "/commons/shikumi", freq: "monthly", priority: 0.7 },
  ...GUIDES.map((g): PageDef => ({ path: guidePath(g.slug), freq: "monthly", priority: 0.8, lastmod: g.updatedIso })),
  ...visibleCategories().map((c): PageDef => ({ path: categoryPath(c.slug), freq: "monthly", priority: 0.6 })),
];

// まなびのはらっぱ も 教材の 一覧(src/lib/manabi)から 自動で 入れる。
// ちず・なかまカード(進みぐあいを 見る ページ)と デザインシステムは noindex なので 入れない
const m = (path: string, priority: number, freq: Freq = "monthly"): PageDef => ({ path, freq, priority });
const manabiPages: PageDef[] = [
  m("/manabi", 0.9, "weekly"),
  m("/manabi/about", 0.6),
  m("/manabi/about/taiou", 0.5),
  ...GRADES.map((g) => m(`/manabi/nen/${g}`, 0.8, "weekly")),
  // 学年の 教科の もくじの うち、みちへ 転送する ものは のせない(みちの ページを のせる)
  ...courses.filter((c) => !COURSE_REDIRECTS.some((x) => x.course === c.slug)).map((c) => m(`/manabi/${c.slug}`, c.units.length ? 0.8 : 0.4)),
  ...ROADS.map((r) => m(`/manabi/michi/${r.key}`, 0.8, "weekly")),
  ...courses.flatMap((c) => c.units.map((u) => m(`/manabi/${c.slug}/${u.slug}`, 0.7))),
  m("/manabi/kanji", 0.7),
  ...GRADES.filter((g) => g > 1).map((g) => m(`/manabi/kanji/${g}`, 0.7)),
  m("/manabi/kotoba", 0.6),
  m("/manabi/moji", 0.6),
  ...GRADES.map((g) => m(`/manabi/drill/${g}`, 0.6)),
  ...BAMEN.map((b) => m(`/manabi/bamen/${b.slug}`, 0.6)),
  m("/manabi/zukan", 0.6),
  m("/manabi/chizucho", 0.6),
  m("/manabi/kaimono", 0.6),
  m("/manabi/eigo", 0.7),
  ...EIGO.map((x) => m(`/manabi/eigo/${x.slug}`, 0.6)),
];

export default function sitemap(): MetadataRoute.Sitemap {
  // /faq が重複しているので dedupe
  const seen = new Set<string>();
  return [...pages, ...commonsPages, ...manabiPages, ...blogPages]
    .filter(({ path }) => {
      if (seen.has(path)) return false;
      seen.add(path);
      return true;
    })
    .map(({ path, freq, priority, lastmod }) => ({
      url: `${BASE}${path}`,
      // 更新日は、わかっているページにだけ付ける。Google は実際と合わない更新日があると、サイト全体の更新日を見なくなる
      // https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
      ...(lastmod ? { lastModified: new Date(lastmod) } : {}),
      changeFrequency: freq,
      priority,
    }));
}
