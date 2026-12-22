/*
 * まなびのはらっぱの サイトマップ(正本)。12/19 たか「どうせんが ばらばら。サイトマップを 作って 整理して」「デザインシステムを オブジェクト指向で」。
 * 設計書: https://claude.ai/artifact/SvTgwTAfeQv3SfP8oRmA31
 *
 * ページは「トップ → みち・もの → その中」の 3段。
 *  - 子どもが 押す 入口は、トップと メニューの 2か所だけ。どちらも この 表から 出す(ならびを 2か所に 書かない)
 *  - 学年は 中身を もたない しぼりこみ(みちの その学年の ところへ つれて いく だけ)
 *  - 1つ上(ヘッダーの × と ←)は parentOf() だけで 決める。単元の × と おわりの「もどる」は 同じ みちへ
 * 画面からも 読むので、単元の データは 入れない(単元 → みち の 表は sitemap-data.ts で 作って わたす)。
 * 点検: npm run check:sitemap(scripts/check-sitemap.mjs)
 */
import type { Road } from "./michi-road";

/** みちの 一覧に ならべる 1つ(学年 またぎの みち、または みちと 同じ 形の ページ) */
export type MichiItem = {
  key: string;
  /** みちの key(michi-road.ts)。おかね・じょうほう・えいごで はなそう は なし */
  road?: Road["key"];
  href: string;
  /** 題(全学年の 入口なので 漢字+ふりがな。ひらがなだけの 題を まぜない) */
  name: string;
  /** 題の 下の 1行(どの 学年の ことか) */
  span: string;
  /** 学年の しぼりこみで 出す 学年(1〜6) */
  grades: number[];
  /** 色と 絵の 教科(design.ts の subjectColors・Illust の s-*) */
  subj: string;
};

const r = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i);
/** 題の 下の 1行は いつも「何年生から」の 1種類(12/19 子ども役レビュー: 1〜6年・どこからでも・中身の 説明が まざって 読めない)。
 *  おわりが ある みち(生活は 1・2年だけ)は そう 書く */
const span = (g: number[]) => (g[g.length - 1] < 6 ? `${g[0]}・${g[g.length - 1]}年生{ねんせい}` : `${g[0]}年生{ねんせい}から`);
const road = (key: Road["key"], name: string, grades: number[], subj: string = key): MichiItem => ({ key, road: key, href: `/manabi/michi/${key}`, name, span: span(grades), grades, subj });

/** みちの まとまり(教科 / いまを 生きる 力) */
export const MICHI_GROUPS: { key: string; name: string; items: MichiItem[] }[] = [
  {
    // 教科は 学年の はじまる じゅん。生活(1・2年)の あとに 理科・社会(3年〜)が つづく ことが ならびで わかる。
    // 学年の はんいは 題の 下の 1行で 見せる(12/19「生活は 1・2年だけなのに 同列」)
    key: "kyouka",
    name: "教科{きょうか}の みち",
    items: [
      road("kokugo", "国語{こくご}の みち", r(1, 6)),
      road("sansu", "算数{さんすう}の みち", r(1, 6)),
      road("seikatsu", "生活{せいかつ}の みち", r(1, 2)),
      road("ongaku", "音楽{おんがく}の みち", r(1, 6)),
      road("zuko", "図工{ずこう}の みち", r(1, 6)),
      road("rika", "理科{りか}の みち", r(3, 6)),
      road("shakai", "社会{しゃかい}の みち", r(3, 6)),
      road("eigo", "英語{えいご}の みち", r(3, 6), "gaikoku"),
      road("taiiku", "体育{たいいく}の みち", r(3, 6)),
      road("katei", "家庭{かてい}の みち", r(5, 6)),
    ],
  },
  {
    // 12/18 たか「お金・社会、情報、英語で話そう、道徳は『現代を生きる力』みたいなまとめ方」
    key: "ima",
    name: "いまを 生{い}きる 力{ちから}",
    items: [
      road("doutoku", "道徳{どうとく}の みち", r(1, 6)),
      { key: "okane", href: "/manabi/okane", name: "お金{かね}の みち", span: span(r(1, 6)), grades: r(1, 6), subj: "okane" },
      { key: "joho", href: "/manabi/joho", name: "情報{じょうほう}の みち", span: span(r(1, 6)), grades: r(1, 6), subj: "joho" },
      { key: "hanasou", href: "/manabi/eigo", name: "英語{えいご}で 話{はな}そう", span: span(r(1, 6)), grades: r(1, 6), subj: "gaikoku" },
    ],
  },
];
export const MICHI_ITEMS: MichiItem[] = MICHI_GROUPS.flatMap((g) => g.items);

/** はらっぱに ある もの(やる こと で なく、もの の 名前) */
export type MonoItem = { key: string; href: string; name: string; sub: string };
export const MONO: MonoItem[] = [
  { key: "kanji", href: "/manabi/kanji", name: "漢字{かんじ}", sub: "1026字{じ}" },
  { key: "kotoba", href: "/manabi/kotoba", name: "ひらがな", sub: "50音{おん}と ことば" },
  { key: "zukan", href: "/manabi/zukan", name: "草花{くさばな}と 虫{むし}", sub: "ずかん" },
  { key: "chizucho", href: "/manabi/chizucho", name: "日本{にほん}の 地図{ちず}", sub: "47都道府県{とどうふけん}" },
];

export type Parent = { href: string; label: string };
/** 単元・ばめん から みちへの 表(sitemap-data.ts で 作る) */
export type SiteCtx = {
  /** 学年の 教科 → みち(みちが 1つに 決まる 教科だけ) */
  courseRoad: Record<string, string>;
  /** "教科/単元" → みち(まとめた 教科: 生活1・2年、音楽・図工・体育) */
  unitRoad: Record<string, string>;
  /** ばめん → みち */
  bamenRoad: Record<string, string>;
  /** 学年で 区切らない 教科(おかね・じょうほう。ページ そのものが みち) */
  extra: string[];
};

const HOME: Parent = { href: "/manabi", label: "ホーム" };
const roadParent = (key: string | undefined): Parent => {
  const it = MICHI_ITEMS.find((x) => x.road === key);
  return it ? { href: it.href, label: it.name } : HOME;
};

/** その ページの 1つ上(トップは null) */
export function parentOf(path: string, ctx: SiteCtx): Parent | null {
  const seg = path.split(/[?#]/)[0].replace(/\/+$/, "").split("/").slice(2);
  if (seg.length === 0) return null;
  const [a, b] = seg;
  switch (a) {
    case "michi":
      // たしかめ・ふりかえり・とびこす は その みちへ。みちは トップへ
      return seg.length > 2 ? roadParent(b) : HOME;
    case "kanji":
      return b ? { href: "/manabi/kanji", label: "漢字{かんじ}" } : HOME;
    case "eigo":
      return b ? { href: "/manabi/eigo", label: "英語{えいご}で 話{はな}そう" } : HOME;
    case "kaimono":
      return { href: "/manabi/okane", label: "お金{かね}の みち" };
    case "bamen":
      return roadParent(b ? ctx.bamenRoad[b] : undefined);
    case "about":
      return b ? { href: "/manabi/about", label: "おうちのかた・先生へ" } : HOME;
    case "nen":
    case "card":
    case "drill":
    case "chizu":
    case "kotoba":
    case "moji":
    case "zukan":
    case "chizucho":
    case "kiroku":
    case "mimamori":
    case "doutoku":
    case "design":
      return HOME;
  }
  if (ctx.extra.includes(a)) return b ? { href: `/manabi/${a}`, label: a === "okane" ? "お金{かね}の みち" : "情報{じょうほう}の みち" } : HOME;
  // 学年の 教科の 単元 → その 単元の みち
  if (b) return roadParent(ctx.unitRoad[`${a}/${b}`] ?? ctx.courseRoad[a]);
  return HOME;
}
