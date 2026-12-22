import { kanjiGrade } from "./kanji-grade-map";

/*
 * 学年に あわせた 書き方(2026-12 たか「年とか国語とか、途中から漢字にしてあげて」)。
 * 学年・教科名など 画面の見出しや ボタンの ことばは、その学年までに 習う 漢字(学年別漢字配当表)なら 漢字+ふりがなで、
 * 1字でも まだ 習わない 字が あれば ぜんぶ かなで 書く(交ぜ書きは しない)。
 * つかい方: bun(gk("4ねんせいの ちず", 4)) → 「4年生{ねんせい}の 地図{ちず}」。学年が きまらない ページ(トップなど)は g=0 で かなのまま。
 * 点検: scripts/tenken.mjs の「学年の漢字」。
 */
export const WORDS: [kana: string, kanji: string][] = [
  ["ずがこうさく", "図画工作"],
  ["さんすう", "算数"],
  ["しゃかい", "社会"],
  ["せいかつ", "生活"],
  ["おんがく", "音楽"],
  ["たいいく", "体育"],
  ["どうとく", "道徳"],
  ["こくご", "国語"],
  ["りか", "理科"],
  ["かてい", "家庭"],
  ["えいご", "英語"],
  ["ずこう", "図工"],
  ["きょうか", "教科"],
  ["たんげん", "単元"],
  ["かんじ", "漢字"],
  ["ちず", "地図"],
  ["ねんせい", "年生"],
  ["ねん", "年"],
];

/** その 学年で 漢字で 書けるか(ぜんぶの 字が g年までに 習う 字) */
export const canKanji = (kanji: string, g: number) => [...kanji].every((c) => kanjiGrade(c) <= g);

/** 学年 g の 子が 読める 書き方に する(ふりがなの 書き方つき) */
export function gk(text: string, g: number, words: [string, string][] = WORDS): string {
  if (!g) return text;
  let out = text;
  for (const [kana, kanji] of words) {
    if (!canKanji(kanji, g)) continue;
    // 「ねん」は 数字の あとだけ(ざんねん などを かえない)。ほかは ことばの 切れ目にあるときだけ
    // うしろは かな以外か 助詞(の・を・は…)だけ(かんじる などを かえない)
    const after = "(?=$|[^\\u3040-\\u309f{]|[のをはがにでともへや])";
    const re = kana === "ねん" || kana === "ねんせい"
      ? new RegExp(`(?<=\\d)${kana}${after}`, "g")
      : new RegExp(`(?<![\\u3040-\\u309f}])${kana}${after}`, "g");
    out = out.replace(re, `${kanji}{${kana}}`);
  }
  return out;
}

/**
 * 学ぶ 画面の ボタンの ことば(つぎへ・つぎの もんだい など)。3年から「次へ」「次の 問題」(2026-12-17 たか「6年生なら 次とか わかる」)。
 * 「もどる」の 戻は 小学校で 習わない 字なので かなの まま
 */
export const BTN_WORDS: [string, string][] = [["もんだい", "問題"], ["たんげん", "単元"], ["つぎ", "次"]];
export const gkBtn = (text: string, g: number) => gk(text, g, BTN_WORDS);

/** 学年の ページ・ドリル・カード・メニューの 見出しに 出る ことば。教科名と 同じ きまりで、習う 学年から 漢字に(6年生に「かんじの れんしゅう」と 出さない) */
export const PAGE_WORDS: [string, string][] = [...WORDS, ["れんしゅう", "練習"], ["けいさん", "計算"], ["もんだい", "問題"], ["ことば", "言葉"], ["もじ", "文字"]];
export const gkPage = (text: string, g: number) => gk(text, g, PAGE_WORDS);

/** ふりがなの 書き方を はずす(title や aria-label 用) */
export const gkPlain = (text: string, g: number) => gk(text, g).replace(/\{[^}]*\}/g, "");
