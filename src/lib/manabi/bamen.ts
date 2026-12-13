import type { Bamen, Block, Exercise } from "./types";

/*
 * ばめん(生活の 場面)。docs/manabi-hensan.md 4.7
 *
 * 単元は そのまま。その 上に「のっぴーの 1年」の 場面を のせ、習った ことを くらしの 中で 使う。
 *   であう  場面の 中で「これが できないと こまる」が おきる → 単元で 1つずつ わかる
 *   つかう  習った ことを 使って 場面を すすむ
 *   えらぶ  答えが 1つで ない 判断。どれを えらんでも すすめる。えらぶと、その あとの ようすが 見える
 * きまり(tests/bamen.test.mjs で 確かめる)
 *   - 1つの 場面に「であう」は 1つまで(新しい 概念は 1つずつ)
 *   - 「つかう」コマの タグは、その 場面の 時期までに 単元で 習った ものだけ
 *   - 1つの 場面に「えらぶ」が 1つ以上(服を 着た 計算問題に しない)
 *   - えらぶ コマで、正しい 答えを 決めつけない
 * 文の 書き方は 単元と 同じ(分かち書き・漢字に ふりがな・題と 選ぶ ことばは ひらがな)。
 */

const q = (question: string, a: string | number, more: Partial<Exercise> = {}): Exercise => ({ q: question, a: String(a), ...more });
const ch = (question: string, a: string, choices: string[], more: Partial<Exercise> = {}): Exercise => ({ q: question, a, choices, ...more });
const p = (text: string): Block => ({ t: "p", text });

/** 力の タグ(教科を またいで、人と くらす 力) */
export const CHIKARA: Record<string, string> = {
  shoujiki: "しょうじき",
  aite: "あいての きもち",
  okane: "おかね",
};

/** 学年の はじめに 置く ものがたり(1年を 通して どんな ことが あるか) */
export const MONOGATARI: Record<number, { title: string; intro: Block[]; lead: string }> = {
  1: {
    title: "のっぴーの 1ねん",
    intro: [
      p("日野原{ひのはら}の 春{はる}。のっぴーは 1年生{ねんせい}に なりました。"),
      p("ある 日{ひ}、のっぴーが つくえに むかって、なにかを むちゅうで 書{か}いて います。"),
      { t: "say", who: "hinopon", face: "think", text: "のっぴー、なに やってるぽん?" },
      { t: "say", who: "noppy", face: "happy", text: "たし算{ざん}を おぼえたんだ! これ、すごく たのしいよ。おしえて あげる!" },
      p("おぼえた ことは、学校{がっこう}の 外{そと}でも つかえます。友達{ともだち}が 遊{あそ}びに 来{き}た 日{ひ}。運動会{うんどうかい}。おつかい。"),
    ],
    lead: "のっぴーの 1年{ねん}を、いっしょに 見{み}て みよう。",
  },
};

export const BAMEN: Bamen[] = [
  {
    slug: "isu",
    title: "いすが たりない",
    grade: 1,
    term: 1,
    kisetsu: "はる",
    toi: "ともだちが 5にん。いすは 4つ。どう する?",
    icon: "isu",
    koma: [
      {
        title: "ともだちが きた",
        yaku: "tsukau",
        tags: ["sansu1:A1b"],
        units: ["sansu1/kazu-10"],
        body: [
          p("日曜日{にちようび}。のっぴーの 家{いえ}に、友達{ともだち}が 遊{あそ}びに 来{き}ました。"),
          { t: "fig", fig: { k: "row", items: ["girl", "boy", "girl", "boy", "girl"] } },
          { t: "say", who: "noppy", face: "happy", text: "いらっしゃい! おやつに しよう。" },
        ],
        check: q("友達{ともだち}は なんにん 来{き}た?", 5, { fig: { k: "row", items: ["girl", "boy", "girl", "boy", "girl"] } }),
      },
      {
        title: "いすは たりる?",
        yaku: "tsukau",
        tags: ["sansu1:A1a"],
        units: ["sansu1/kazu-10"],
        body: [
          p("テーブルの いすは 4つ。ひとりが 1つずつ すわると、どう なるかな。"),
          { t: "say", who: "hinopon", face: "proud", text: "ひのぽんは びわの はこに すわるから、だいじょうぶぽん。" },
        ],
        check: ch("多{おお}い 方{ほう}を タッチしよう", "うえ", ["うえ", "した"], {
          fig: { k: "match", top: 5, bottom: 4, topIcons: ["girl", "boy", "girl", "boy", "girl"], bottomIcons: ["isu"] },
          why: "友達{ともだち}が ひとり あまる。いすが たりないね。",
        }),
      },
      {
        title: "いくつ たりない?",
        yaku: "deau",
        tags: ["sansu1:A2a"],
        units: ["sansu1/hikizan-1"],
        body: [
          { t: "say", who: "noppy", face: "worried", text: "いすが たりない。あと いくつ もって くれば いいんだろう。" },
          p("友達{ともだち}は 5人{にん}。いすは 4つ。ちがいは いくつかな。"),
        ],
      },
      {
        title: "しきで たしかめる",
        yaku: "tsukau",
        tags: ["sansu1:A2b", "sansu1:A2c"],
        units: ["sansu1/hikizan-1"],
        body: [
          p("5人{にん}と 4つの ちがいは、ひき算{ざん}で わかります。"),
          { t: "eq", text: "5 - 4 = 1" },
          p("いすを 1つ もって くれば、みんな すわれるね。"),
        ],
        check: q("友達{ともだち}が 6人{にん}。いすは 4つ。いすは あと いくつ いる?", 2, {
          fig: { k: "match", top: 6, bottom: 4, topIcons: ["girl", "boy"], bottomIcons: ["isu"] },
          hint: "いすに すわれない 人{ひと}は なんにん いるかな。",
        }),
      },
      {
        title: "いすが くるまで",
        yaku: "erabu",
        tags: ["doutoku1:B4", "doutoku1:C2"],
        chikara: ["aite"],
        units: ["doutoku1/nakayoku"],
        body: [p("のっぴーは、となりの へやに いすを とりに 行{い}きました。もどるまで、ひとりは すわれません。")],
        erabu: {
          q: "きみが 友達{ともだち}の ひとりなら、どう する?",
          options: [
            {
              label: "じぶんが たつ",
              after: [p("「ぼく、たってるよ。」と 言{い}うと、すわった 友達{ともだち}が 言{い}いました。「ありがとう。あとで かわるね。」")],
            },
            {
              label: "じゃんけんで きめる",
              after: [p("じゃんけんで まけた 子{こ}が たちました。みんなが なっとく できる きめ方{かた}だね。まけた 子{こ}は、どんな 気持{きも}ちかな。")],
            },
            {
              label: "みんなで ゆかに すわる",
              after: [p("「いすは やめて、みんなで ゆかに すわろう。」だれも たたなくて よく なりました。ひのぽんも、びわの はこから おりて きました。")],
            },
          ],
        },
      },
    ],
    matome: [
      { t: "key", text: "ちがいを しらべると、あと いくつ いるかが わかる。" },
      { t: "say", who: "harasensei", face: "happy", text: "数{かず}が わかると、こまった ときに「あと 1つ」と 言{い}える。その あと どう するかは、そこに いる みんなで きめるんだね。" },
    ],
    aim: "人数といすの数を1対1に対応させて比べ、ちがいを求める必要に出会う(ひき算の求差)。足りない間をどうするかを、友達の立場で考える。",
    home: "「あといくつ足りない?」は、ひき算の中でも子どもがつまずきやすい「ちがい」の場面です。食卓のお皿やコップを並べるときに、「あと何こいる?」と聞いてみてください。最後の問いに決まった答えはありません。選んだ理由を聞いてあげてください。",
  },
  {
    slug: "tamaire",
    title: "たまいれ、どっちが かち?",
    grade: 1,
    term: 2,
    kisetsu: "あき",
    toi: "あかと しろ、どっちが おおい? まけた ともだちに どう する?",
    icon: "ball",
    koma: [
      {
        title: "たまを なげる",
        yaku: "tsukau",
        tags: ["taiiku1:T2"],
        units: ["taiiku1/ball"],
        body: [
          p("秋{あき}の 運動会{うんどうかい}。1年生{ねんせい}は 玉入{たまい}れです。のっぴーは 赤組{あかぐみ}。ひのぽんは 白組{しろぐみ}。"),
          p("「よーい、どん!」みんなが かごを めがけて、玉{たま}を なげます。"),
          { t: "say", who: "hinopon", face: "surprise", text: "えいっ! …あれ、じぶんの あたまに おちて きたぽん。" },
        ],
        check: ch("高{たか}い かごに 入{い}れたい。どこを 見{み}て なげる?", "かご", ["かご", "じめん"], { why: "入{い}れたい ところを 見{み}て、上{うえ}に むかって なげよう。" }),
      },
      {
        title: "いっしょに かぞえる",
        yaku: "tsukau",
        tags: ["sansu1:A1a"],
        units: ["sansu1/kazu-10"],
        body: [
          p("玉入{たまい}れが おわりました。先生{せんせい}が、赤{あか}と 白{しろ}の 玉{たま}を 1こずつ いっしょに 出{だ}して いきます。「いーち、にーい、さーん。」"),
          p("先{さき}に かごが からに なった 方{ほう}が まけ。玉{たま}が のこった 方{ほう}が かちです。"),
        ],
        check: ch("1こずつ いっしょに 出{だ}したよ。多{おお}い 方{ほう}を タッチしよう", "した", ["うえ", "した"], {
          fig: { k: "match", top: 4, bottom: 6, topIcons: ["ball"], bottomIcons: ["ball"] },
          why: "下{した}の 玉{たま}が 2こ のこった。のこった 方{ほう}が 多{おお}い。",
        }),
      },
      {
        title: "10の まとまりで かぞえる",
        yaku: "tsukau",
        tags: ["sansu1:A1e", "sansu1:A1g"],
        units: ["sansu1/kazu-20"],
        body: [
          p("赤組{あかぐみ}の 玉{たま}を ならべました。10こで ひとまとまりに すると、かぞえやすいね。"),
          { t: "fig", fig: { k: "groups", parts: [10, 4], icons: ["ball"] }, caption: "10と 4で 14" },
        ],
        check: q("白組{しろぐみ}の 玉{たま}は、10こと 2こ。ぜんぶで なんこ?", 12, { fig: { k: "groups", parts: [10, 2], icons: ["ball"] } }),
      },
      {
        title: "どっちが かち?",
        yaku: "tsukau",
        tags: ["sansu1:A1c"],
        units: ["sansu1/kazu-20"],
        body: [p("赤組{あかぐみ}は 14こ。白組{しろぐみ}は 12こでした。")],
        check: ch("玉{たま}が 多{おお}いのは どっち?", "あか", ["あか", "しろ"], { hint: "10の まとまりは どちらも 1つ。のこりの 4と 2を くらべよう。", why: "14の 方{ほう}が 12より 大{おお}きい。赤組{あかぐみ}の かち。" }),
      },
      {
        title: "はらせんせいの おはなし",
        yaku: "tsukau",
        tags: ["kokugo1:KCb"],
        units: ["kokugo1/kuma-to-ame"],
        body: [
          { t: "say", who: "harasensei", face: "normal", text: "1こずつ いっしょに 出{だ}す くらべ方{かた}には、こんな お話{はなし}が あるよ。" },
          {
            t: "story",
            title: "どんぐりくらべ",
            by: "お話{はなし}: 日野原市{ひのはらし}(書{か}き下{お}ろし)",
            lines: [
              "むかし、山{やま}に りすと ねずみが すんで いました。",
              "りすが 言{い}いました。「ぼくの どんぐりの 方{ほう}が 多{おお}いよ。山{やま}みたいに つんで あるもの。」",
              "ねずみも 言{い}いました。「わたしの 方{ほう}が 多{おお}いわ。ずらっと 長{なが}く ならべて あるもの。」",
              "2ひきは、日{ひ}が くれるまで 言{い}いあいました。",
              "そこへ かめが 来{き}て 言{い}いました。「1こずつ、いっしょに 出{だ}して ごらん。」",
              "りすが 1こ。ねずみが 1こ。りすが 1こ。ねずみが 1こ。",
              "さいごに、ねずみの どんぐりが 1こ のこりました。りすは「本当{ほんとう}だ。」と わらいました。",
            ],
          },
        ],
        check: ch("りすと ねずみは、さいごに どう やって くらべた?", "1こずつ いっしょに だした", ["1こずつ いっしょに だした", "おおきな こえで いいあった"]),
      },
      {
        title: "まけた ともだちに",
        yaku: "erabu",
        tags: ["doutoku1:B1", "doutoku1:B4"],
        chikara: ["aite"],
        units: ["doutoku1/shinsetsu", "doutoku1/nakayoku"],
        body: [p("まけた 白組{しろぐみ}の ひのぽんが、しょんぼり して います。")],
        erabu: {
          q: "赤組{あかぐみ}の きみは、ひのぽんに どう する?",
          options: [
            {
              label: "「かったよ!」と いいに いく",
              after: [
                { t: "say", who: "hinopon", face: "sad", text: "…うん。おめでとうぽん。" },
                p("ひのぽんは 小{ちい}さな こえで 言{い}いました。かって うれしい 気持{きも}ちは 本当{ほんとう}。今{いま}の ひのぽんには、どう 聞{き}こえたかな。"),
              ],
            },
            {
              label: "そっと となりに すわる",
              after: [
                p("なにも 言{い}わずに、となりに すわりました。しばらく して、ひのぽんが 口{くち}を ひらきました。"),
                { t: "say", who: "hinopon", face: "shy", text: "あたまに 3かいも おちて きたぽん。" },
                p("ふたりは 声{こえ}を 出{だ}して わらいました。"),
              ],
            },
            {
              label: "「つぎは いっしょに れんしゅう しよう」と いう",
              after: [{ t: "say", who: "hinopon", face: "happy", text: "する! こんどは あたまじゃ なくて、かごに 入{い}れるぽん。" }],
            },
          ],
        },
      },
    ],
    matome: [
      { t: "key", text: "1こずつ いっしょに 出{だ}すと、どちらが 多{おお}いかが わかる。10の まとまりを つくると、かぞえやすい。" },
      { t: "say", who: "harasensei", face: "happy", text: "くらべ方{かた}が みんな 同{おな}じだから、かった 方{ほう}も まけた 方{ほう}も なっとく できるんだね。" },
    ],
    aim: "玉入れの数え方が1対1対応であることに気づき、10のまとまりで20までの数を数えて大小を比べる。勝ち負けのあとの友達への接し方を、相手の立場で考える。",
    home: "玉入れで「いーち、にーい」と同時に投げ上げる数え方は、数を知らなくても多い少ないがわかる「1対1対応」そのものです。山に積んだどんぐりと1列に並べたどんぐりは、見た目では比べられません。おはじきやブロックで、同じことを試してみてください。",
    refs: [
      {
        by: "J. ピアジェ",
        title: "数の保存の研究(並べ方を変えると、幼い子どもは数が変わったと答えやすい)",
        use: "「どんぐりくらべ」で、山に積む・長く並べるという見た目の多さと、1こずつ対応させた多さのちがいを物語にした。",
      },
    ],
  },
  {
    slug: "otsuri",
    title: "おつりが 10えん おおい",
    grade: 1,
    term: 3,
    kisetsu: "ふゆ",
    toi: "おつりが おおかった。どう する? どう いう?",
    icon: "coin10",
    koma: [
      {
        title: "おつかいを たのまれる",
        yaku: "tsukau",
        tags: ["seikatsu1:S2", "kokugo1:KAd"],
        units: ["seikatsu1/ouchi-no-shigoto", "kokugo1/jungo-yoku-hanasou"],
        body: [
          p("冬{ふゆ}の ある 日{ひ}。お母{かあ}さんが、のっぴーに 言{い}いました。"),
          { t: "say", who: "parent", name: "おかあさん", text: "ラムネを 1つ 買{か}って きて くれる? 100円玉{えんだま}を 1まい わたすね。" },
          { t: "say", who: "noppy", face: "proud", text: "まかせて! ひとりで 行{い}けるよ。" },
        ],
        check: ch("たのまれたのは、なにを いくつ?", "ラムネを 1つ", ["ラムネを 1つ", "あめを 2つ"]),
      },
      {
        title: "おみせに はいる",
        yaku: "tsukau",
        tags: ["doutoku1:B3"],
        units: ["doutoku1/aisatsu"],
        body: [p("のっぴーは、だがしやさんに つきました。お店{みせ}の 人{ひと}が、こちらを 見{み}て います。")],
        check: { q: "お店{みせ}に 入{はい}る とき、きみなら なんと 言{い}う?", a: "", choices: ["こんにちは", "おじゃまします", "ごめんください"], open: true },
      },
      {
        title: "たのみかた",
        yaku: "deau",
        tags: ["kokugo1:K1g"],
        units: ["kokugo1/teinei-na-kotoba"],
        body: [
          { t: "say", who: "noppy", face: "happy", text: "ラムネ、ちょうだい!" },
          p("お店{みせ}の 人{ひと}は、はじめて 会{あ}う 大人{おとな}です。友達{ともだち}に 言{い}う ときと、同{おな}じ 言{い}い方{かた}で いいのかな。"),
        ],
      },
      {
        title: "おつりは いくら?",
        yaku: "tsukau",
        tags: ["sansu1:A1g", "sansu1:A2d"],
        chikara: ["okane"],
        units: ["sansu1/kazu-100"],
        body: [
          p("ラムネは 70円{えん}。のっぴーは 100円玉{えんだま}を 出{だ}しました。"),
          p("100円{えん}は、10円玉{えんだま}が 10まい。70円{えん}は 7まいです。"),
          { t: "fig", fig: { k: "take", n: 10, minus: 7, icon: "coin10" }, caption: "10まいから 7まい とると、のこりは 3まい" },
          { t: "eq", text: "100 - 70 = 30" },
        ],
        check: q("80円{えん}の おかしを 買{か}って、100円玉{えんだま}を 出{だ}した。おつりは なんえん?", 20, {
          help: { k: "take", n: 10, minus: 8, icon: "coin10" },
          hint: "100円{えん}は 10円玉{えんだま}が 10まい。80円{えん}は 8まいだよ。",
        }),
      },
      {
        title: "あれ?",
        yaku: "tsukau",
        tags: ["sansu1:A1c", "sansu1:A2d", "sansu1:A2a"],
        units: ["sansu1/kazu-100", "sansu1/hikizan-1"],
        body: [
          p("お店{みせ}の 人{ひと}が、10円玉{えんだま}を 4まい くれました。"),
          { t: "fig", fig: { k: "row", items: ["coin10", "coin10", "coin10", "coin10"] } },
          { t: "say", who: "noppy", face: "surprise", text: "あれ? おつりは 30円{えん}の はずだよ。" },
        ],
        check: q("もらったのは 40円{えん}。おつりは 30円{えん}の はず。なんえん 多{おお}い?", 10, { hint: "10円玉{えんだま}が 4まいと 3まい。ちがいは なんまいかな。" }),
      },
      {
        title: "どう する?",
        yaku: "erabu",
        tags: ["doutoku1:A2", "doutoku1:A1"],
        chikara: ["shoujiki"],
        units: ["doutoku1/shoujiki", "doutoku1/yoi-koto"],
        body: [p("のっぴーの 手{て}の 上{うえ}には、10円{えん} 多{おお}い おつりが あります。お店{みせ}の 人{ひと}は 気{き}づいて いません。")],
        erabu: {
          q: "きみが のっぴーなら、どう する?",
          options: [
            {
              label: "おみせの ひとに いう",
              after: [
                p("のっぴーが つたえると、お店{みせ}の 人{ひと}は 目{め}を まるく しました。"),
                { t: "say", who: "parent", name: "おみせの ひと", text: "あら、本当{ほんとう}だ。おしえて くれて ありがとう。" },
              ],
            },
            {
              label: "そのまま もって かえる",
              after: [
                p("のっぴーは、10円玉{えんだま}を ポケットに 入{い}れて 帰{かえ}りました。"),
                p("その 夜{よる}。ポケットの 10円{えん}が、なんだか 重{おも}く かんじます。あしたは どう しようかな。"),
              ],
            },
            {
              label: "おうちの ひとに きく",
              after: [
                p("のっぴーは 帰{かえ}って、お母{かあ}さんに 話{はな}しました。"),
                { t: "say", who: "parent", name: "おかあさん", text: "よく 気{き}が ついたね。いっしょに かえしに 行{い}こうか。" },
              ],
            },
          ],
        },
      },
      {
        title: "どう いう?",
        yaku: "erabu",
        tags: ["kokugo1:KAb", "kokugo1:KAc"],
        chikara: ["aite"],
        units: ["kokugo1/jungo-yoku-hanasou"],
        body: [p("お店{みせ}の 人{ひと}に つたえる ことに しました。言{い}い方{かた}は いろいろ あります。")],
        erabu: {
          q: "きみなら、どの 言{い}い方{かた}で つたえる?",
          options: [
            {
              label: "「まちがえてるよ!」",
              after: [p("お店{みせ}の 人{ひと}は、びくっと しました。まちがいは つたわったけれど、すこし かたい かおに なりました。")],
            },
            {
              label: "「すみません。おつりが 10えん おおいです。」",
              after: [p("お店{みせ}の 人{ひと}は すぐに 分{わ}かって、にっこり しました。なにが、いくつ ちがうのかが 入{はい}って いると、つたわりやすいね。")],
            },
            {
              label: "だまって 10えんだまを さしだす",
              after: [p("お店{みせ}の 人{ひと}は「あら、どう したの?」と 首{くび}を かしげました。ことばが ないと、なんの ことか 分{わ}からないね。")],
            },
          ],
        },
      },
    ],
    matome: [
      { t: "key", text: "100円{えん}や 70円{えん}は、10円玉{えんだま}が なんまいかで 考{かんが}えると 計算{けいさん}できる。" },
      { t: "say", who: "harasensei", face: "happy", text: "計算{けいさん}が できると、「あれ?」と 気{き}づける。気{き}づいた あとに どう するか、どう 言{い}うかは、きみが きめるんだよ。" },
    ],
    aim: "何十の計算を10円玉の枚数に置きかえて使い、おつりのまちがいに気づく。気づいたあとの行動と伝え方を、自分で選んで考える。",
    home: "おつりのまちがいに「あれ?」と気づけるのは、計算がすぐにできるときだけです。この場面には決まった正解を置いていません。お子さんがどれを選んだか、なぜそう思ったかを聞いてみてください。「ていねいな ことば」の単元へ行くコマがあります。終わったら、この場面に戻って続きを読んでください。",
    refs: [
      {
        by: "K. Lee ほか(Psychological Science)",
        title: "Can Classic Moral Stories Promote Honesty in Children?(2014)",
        url: "https://www.psychologicalscience.org/news/releases/moral-tales-with-positive-outcomes-motivate-kids-to-be-honest.html",
        use: "3〜7歳では、うそで悪い結果になる話より、正直に言って受け止められる話のほうが正直さにつながった。伝えたときは「ありがとう」と受け止められる結末にし、伝えなかったときも罰は描かない。",
      },
    ],
  },
];

export const bamenOf = (grade: number) => BAMEN.filter((b) => b.grade === grade).sort((a, b) => a.term - b.term);
export const findBamen = (slug: string) => BAMEN.find((b) => b.slug === slug);
/** その 単元(例: sansu1/hikizan-1)が 出て くる 場面 */
export const bamenForUnit = (id: string) => BAMEN.filter((b) => b.koma.some((k) => k.units.includes(id)));
/** 同じ タグを 使う ほかの 場面(ほかでも つかう) */
export function related(b: Bamen): Bamen[] {
  const tags = new Set(b.koma.flatMap((k) => k.tags));
  return BAMEN.filter((x) => x.slug !== b.slug && x.grade === b.grade && x.koma.some((k) => k.tags.some((t) => tags.has(t))));
}
