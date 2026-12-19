/*
 * なぞの「べつの 版」(ふりかえりで 出す。2026-12-19)。
 * なぞと 同じ 絵の 形・同じ 見方で、数だけ ちがう 1問。答えを おぼえて いても 当たらない(Pan・Rickard 2018)。
 * はじめは 単元の れんしゅうから えらんで いたが、れんしゅうは 単元の 中の 前の 画面を 見た 子 むけ。
 * ふりかえりに 1つだけ 出すと「「あ」の ますは いくつ?」のように 何を なぜ 聞くのか わからない(たか 12/19「意味不明」)。
 * だから ふりかえりは なぞ そのものか、ここに 書いた べつの 版だけに する。
 * 書きかた: なぞの きまり(docs/manabi-hensan.md、なぞの 目指す 状態)と 同じ。答えは なぞと ちがう 数に する。
 */
import type { Nazo } from "./types";

export const NAZO_MATA: Record<string, Nazo[]> = {
  // ---- 1年 ----
  "sansu1/kazu-10": [
    { zu: { k: "fig", fig: { k: "tenframe", n: 9 }, flash: true }, imi: "10の わくに ●が 9こ。あきが 1つ", line: "いくつ?", choices: ["8", "9", "10", "わからない"], seikai: "9", after: { k: "tenframe", n: 9, focus: "empty" }, kotae: "あいて いる ところが 1つ。10より 1 すくないから 9" },
  ],
  "sansu1/ikutsu-to-ikutsu": [
    { zu: { k: "fig", fig: { k: "tenframe", n: 6 }, flash: true }, imi: "10の わくに ●が 6こ。6と 4で 10", line: "あと いくつで 10?", choices: ["3", "4", "5", "わからない"], seikai: "4", after: { k: "tenframe", n: 6, focus: "empty" }, kotae: "6と 4で 10" },
  ],
  "sansu1/tashizan-1": [
    { zu: { k: "fig", fig: { k: "groups", parts: [4, 3], icons: ["apple", "apple"] } }, imi: "りんご 4こと 3こ。あわせる 場面", line: "ぜんぶで なんこ?", choices: ["6", "7", "8", "わからない"], seikai: "7", shiki: "4 + 3 = 7", after: { k: "groups", parts: [7], icons: ["apple"] }, kotae: "あわせる ときは たしざん" },
  ],
  "sansu1/hikizan-1": [
    { zu: { k: "fig", fig: { k: "groups", parts: [6, 4], icons: ["girl", "isu"] } }, imi: "こども 6人と いす 4こ。1つずつ くみに すると 2人 あまる", line: "すわれない 子{こ}は なんにん?", choices: ["2", "4", "10", "わからない"], seikai: "2", shiki: "6 − 4 = 2", after: { k: "match", top: 6, bottom: 4, topIcons: ["girl"], bottomIcons: ["isu"] }, kotae: "1つずつ くみに すると、すわれない 子{こ}が 2にん。これが ちがい" },
  ],
  "sansu1/kazu-20": [
    { zu: { k: "fig", fig: { k: "tens", tens: 1, ones: 3 }, flash: true, note: "たば 1つは 10本{ぽん}" }, imi: "10の たば 1つと 3本で 13", line: "なんぼん?", choices: ["4", "13", "31", "わからない"], seikai: "13", after: { k: "place", cols: ["たば", "1本{ぽん}ずつ"], digits: ["1", "3"] }, kotae: "10の たばが 1つと 3本で 13" },
  ],
  "sansu1/tokei-1": [
    { zu: { k: "fig", fig: { k: "clock", h: 9, m: 30 } }, imi: "9じはんの とけい。みじかい はりは 9と 10の あいだ", line: "なんじ?", choices: ["9じはん", "10じはん", "6じ", "わからない"], seikai: "9じはん", kotae: "ながい はりが 6で、ひとまわりの はんぶん。みじかい はりは まだ 10の まえ。だから 9じはん" },
  ],
  "sansu1/tashizan-2": [
    { zu: { k: "fig", fig: { k: "make10", a: 7, b: 5 } }, imi: "10の わく 2つに 7こと 5こ。5から 3こ うつすと 10と 2", line: "あわせると?", choices: ["11", "12", "13", "わからない"], seikai: "12", shiki: "7 + 3 + 2 = 12", after: { k: "make10", a: 10, b: 2 }, kotae: "3こ うつして 10を つくると、10と 2で 12" },
  ],
  "sansu1/hirosa": [
    { zu: { k: "fig", fig: { k: "grid", items: [{ label: "", w: 4, h: 3 }, { label: "", w: 5, h: 2 }] } }, imi: "4×3の 12ますと 5×2の 10ます。かたちが ちがう 2まい", line: "ますの かずは いくつ ちがう?", choices: ["1", "2", "3", "わからない"], seikai: "2", shiki: "12 − 10 = 2", kotae: "ますを かぞえると 12と 10。2つ ちがう" },
  ],
  "sansu1/kazu-100": [
    { zu: { k: "fig", fig: { k: "tens", tens: 4, ones: 5 }, flash: true, note: "たば 1つは 10本{ぽん}" }, imi: "10の たば 4つと 5本で 45", line: "なんぼん?", choices: ["9", "45", "54", "わからない"], seikai: "45", after: { k: "place", cols: ["たば", "1本{ぽん}ずつ"], digits: ["4", "5"] }, kotae: "10の たばが 4つで 40。5本で 45" },
  ],
  "sansu1/tokei-2": [
    { zu: { k: "fig", fig: { k: "clock", h: 4, m: 40 } }, imi: "4じ40ぷんの とけい。ながい はりは 8を さす", line: "なんじ なんぷん?", choices: ["4じ40ぷん", "4じ8ふん", "8じ20ぷん", "わからない"], seikai: "4じ40ぷん", kotae: "すうじ 1つぶんで 5ふん。8の ところで 40ぷん" },
  ],
  // ---- 2年 ----
  "sansu2/hyou-to-graph": [
    { zu: { k: "fig", fig: { k: "row", items: ["orange", "apple", "orange", "banana", "orange", "orange", "apple", "orange"] } }, imi: "ばらばらに ならんだ くだもの。みかん5、りんご2、バナナ1", line: "みかんは りんごより いくつ おおい?", choices: ["2", "3", "4", "わからない"], seikai: "3", shiki: "5 − 2 = 3", after: { k: "graph", cols: [{ icon: "orange", n: 5 }, { icon: "apple", n: 2 }, { icon: "banana", n: 1 }], pic: true }, kotae: "しゅるいごとに ならべると、ちがいが すぐ 見{み}える" },
  ],
  "sansu2/tashizan-hissan": [
    { zu: { k: "fig", fig: { k: "table", head: ["十{じゅう}のくらい", "一{いち}のくらい"], rows: [["4", "7"], ["3", "6"]] } }, imi: "47と 36。一の くらいが 13に なり くり上がる", line: "47と 36を あわせると?", choices: ["73", "83", "713", "わからない"], seikai: "83", shiki: "47 + 36 = 83", kotae: "一{いち}の くらいは 7 + 6 = 13。10は 十{じゅう}の くらいに 1つ くり上{あ}げて 4 + 3 + 1 = 8" },
  ],
  "sansu2/hikizan-hissan": [
    { zu: { k: "fig", fig: { k: "table", head: ["十{じゅう}のくらい", "一{いち}のくらい"], rows: [["6", "1"], ["2", "4"]] } }, imi: "61から 24を ひく。一の くらいは 1から 4が ひけない", line: "61 − 24 は?", choices: ["27", "37", "43", "わからない"], seikai: "37", shiki: "61 − 24 = 37", kotae: "1から 4は ひけないので、十{じゅう}の くらいから 10を かりて 11 − 4 = 7。十{じゅう}の くらいは 6が 5に なって 5 − 2 = 3" },
  ],
  "sansu2/nagasa-cm-mm": [
    { zu: { k: "fig", fig: { k: "scale", from: 6, to: 9, step: 0.1, every: 10, marks: [7.3], unit: "cm" } }, imi: "mmの めもりの ある ものさし。しるしは 7cm3mm", line: "なんcm なんmm?", choices: ["7cm3mm", "73cm", "6cm3mm", "わからない"], seikai: "7cm3mm", kotae: "7cmから 小{ちい}さい めもり 3つで 7cm3mm" },
  ],
  "sansu2/kazu-1000": [
    { zu: { k: "fig", fig: { k: "scale", from: 0, to: 1000, step: 100, every: 1, marks: [600], blank: [600] } }, imi: "100ずつ ふえる 数の線。500の つぎが しるし", line: "□は いくつ?", choices: ["60", "600", "6000", "わからない"], seikai: "600", kotae: "100が 6こで 600" },
  ],
  "sansu2/jikoku-to-jikan": [
    { zu: { k: "figs", figs: [{ k: "clock", h: 9, m: 10 }, { k: "clock", h: 9, m: 40 }], note: "ひだり: つく → みぎ: かえる" }, imi: "9時10分と 9時40分の とけい 2つ。あいだの 時間は 30分", line: "こうえんで あそんだ 時間{じかん}は?", choices: ["30分{ぷん}", "9時{じ}40分{ぷん}", "50分{ぷん}", "わからない"], seikai: "30分{ぷん}", kotae: "9時{じ}40分{ぷん}は 時{じ}こく。あいだの 長{なが}さが 時間{じかん}" },
  ],
  "sansu2/keisan-no-kufuu": [
    { zu: { k: "shiki", text: "26 + 39 + 1" }, imi: "26+39+1。39+1を さきに すると 40 で たしやすい", line: "こたえは?", choices: ["56", "66", "76", "わからない"], seikai: "66", shiki: "39 + 1 = 40、26 + 40 = 66", kotae: "39 + 1 を さきに すると 40。たしやすく なる" },
  ],
  "sansu2/sankaku-shikaku": [
    { zu: { k: "fig", fig: { k: "shapes", items: ["chouhoukei", "seisankaku", "en", "daikei", "chokaku-sankaku"] } }, imi: "形5つ。四角形は 2つ(長方形・台形)。三角形と 円は ちがう", line: "四角形{しかくけい}は いくつ?", choices: ["1", "2", "3", "わからない"], seikai: "2", kotae: "まっすぐな 線{せん} 4本で かこんだ 形{かたち}は 2つ。さんかくは 3本、まるは まっすぐで ない" },
  ],
  "sansu2/kakezan-1": [
    { zu: { k: "sara", per: 4, n: 3, total: 12 }, imi: "りんごが 4こずつ のった おさらが 3まいで 12こ。おさらが 1まい ふえると?", line: "ぜんぶで いくつ?", choices: ["13", "16", "20", "わからない"], seikai: "16", shiki: "12 + 4 = 16", kotae: "1まい ふえたら +4。これが 4の だん" },
  ],
  "sansu2/kakezan-2": [
    { zu: { k: "fig", fig: { k: "array", rows: 8, cols: 7, mark: 7 }, note: "7 × 7 = 49" }, imi: "7こずつ 8れつ。7れつまでが 49、そこに 1れつ ふえる", line: "7 × 8 は?", choices: ["54", "56", "57", "わからない"], seikai: "56", shiki: "49 + 7 = 56", kotae: "7の だんは、1つ ふえると 7 ふえる" },
  ],
  "sansu2/kazu-10000": [
    { zu: { k: "fig", fig: { k: "place", cols: ["千", "百", "十", "一"], digits: ["5", "2", "0", "0"] } }, imi: "5200。100の まとまりが 52こ", line: "100が いくつ?", choices: ["2", "52", "520", "わからない"], seikai: "52", kotae: "1000は 100が 10こ。5000と 200で 100が 52こ" },
  ],
  "sansu2/nagai-nagasa": [
    { zu: { k: "fig", fig: { k: "tape", rows: [{ parts: [{ len: 100, text: "1m" }, { len: 45, text: "45cm" }] }] } }, imi: "1mと 45cmを つなげた 長さ", line: "ぜんぶで なんcm?", choices: ["46cm", "145cm", "1045cm", "わからない"], seikai: "145cm", shiki: "100cm + 45cm = 145cm", kotae: "1mは 100cm" },
  ],
  "sansu2/tape-zu": [
    { zu: { k: "fig", fig: { k: "tape", rows: [{ parts: [{ len: 7, text: "つかった 7本{ほん}" }, { len: 8, text: "のこり ?", q: true }] }], total: "えんぴつ 15本{ほん}" } }, imi: "えんぴつ ぜんぶ 15本。つかった 7本と のこり ?", line: "のこりは なんぼん?", choices: ["7", "8", "22", "わからない"], seikai: "8", shiki: "15 − 7 = 8", kotae: "ぜんぶから、つかった ぶんを ひく" },
  ],
  "sansu2/bunsu-2": [
    { zu: { k: "fig", fig: { k: "frac", d: 8, n: 1, shape: "circle" } }, imi: "おなじ 大きさに 8つに わけた 1つに 色", line: "色{いろ}の ところは?", choices: ["1/4", "1/6", "1/8", "わからない"], seikai: "1/8", kotae: "8つに わけた 1つぶんが 1/8" },
  ],
  "sansu2/hako-no-katachi": [
    { zu: { k: "fig", fig: { k: "solids", items: ["hako"] } }, imi: "はこの 形。かどは 上に 4つ、下に 4つ", line: "かどは いくつ?", choices: ["4", "6", "8", "わからない"], seikai: "8", kotae: "上{うえ}に 4つ、下{した}に 4つで 8つ" },
  ],
};
