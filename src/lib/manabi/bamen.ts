import type { Bamen, Block, Exercise } from "./types";
import { withHints } from "./hints";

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
      { t: "say", who: "hinopon", face: "think", text: "なに 書{か}いてるぽん?" },
      { t: "say", who: "noppy", face: "happy", text: "数字{すうじ}だよ! 10まで 書{か}けるんだ。" },
      p("ならった ことは、学校{がっこう}の 外{そと}でも つかえるよ。"),
    ],
    lead: "のっぴーの 1年{ねん}を、いっしょに 見{み}て みよう。",
  },
};

const BAMEN_SRC: Bamen[] = [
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
          { t: "photo", src: "/manabi/photo/isu-tomodachi.webp", w: 2336, h: 1752, alt: "いえの へやに、リュックを せおった 友だちが ならんで いる。テーブルには おやつと ジュース" },
          p("日曜日{にちようび}。のっぴーの 家{いえ}に、友達{ともだち}が 遊{あそ}びに 来{き}ました。"),
          { t: "say", who: "noppy", face: "happy", text: "いらっしゃい! おやつに しよう。きょうは みどりの シャツの 子{こ}に へんしん して いるよ。" },
          { t: "fig", fig: { k: "row", items: ["girl", "boy", "girl", "boy", "girl"] } },
        ],
        check: q("友達{ともだち}は なんにん 来{き}た?", 5, { fig: { k: "row", items: ["girl", "boy", "girl", "boy", "girl"] } }),
      },
      {
        title: "いすは たりる?",
        yaku: "tsukau",
        tags: ["sansu1:A1a"],
        units: ["sansu1/kazu-10"],
        body: [
          p("テーブルの いすは 4つ。"),
          { t: "say", who: "harasensei", text: "ひとりが 1つずつ すわると、どう なるかな。" },
          { t: "say", who: "hinopon", face: "proud", text: "ひのぽんは びわの はこに すわるから、だいじょうぶぽん。" },
        ],
        check: ch("ひとりが 1つずつ すわるよ。どう なる? 選{えら}ぼう", "いすが たりない", ["いすが あまる", "いすが たりない", "ぴったり"], {
          hint: "いすに すわれない 子{こ}は いるかな。",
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
          { t: "fig", fig: { k: "match", top: 5, bottom: 4, topIcons: ["girl", "boy", "girl", "boy", "girl"], bottomIcons: ["isu"] }, caption: "友達{ともだち}は 5人{にん}。いすは 4つ" },
          { t: "say", who: "harasensei", text: "いすに すわれない 人{ひと}は なんにん かな。その 人{ひと}の ぶんだけ、いすが いるね。" },
          { t: "say", who: "noppy", face: "happy", text: "すわれないのは 1人{ひとり}。いすを 1つ もって くるね!" },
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
        body: [
          { t: "say", who: "noppy", face: "happy", text: "いすは あと 1つ。となりの へやから もって くるね!" },
          p("のっぴーが もどるまで、いすは 4つの まま。友達{ともだち}は 5人{にん}なので、ひとりは すわれません。"),
          { t: "fig", fig: { k: "match", top: 5, bottom: 4, topIcons: ["girl", "boy", "girl", "boy", "girl"], bottomIcons: ["isu"] }, caption: "のっぴーが もどるまで、ひとり すわれない" },
        ],
        erabu: {
          q: "きみが 友達{ともだち}の ひとりなら、どう する?",
          options: [
            {
              label: "じぶんが たつ",
              after: [p("「ぼく、たってるよ。」と 言{い}うと、すわった 友達{ともだち}が 言{い}いました。「ありがとう。あとで かわるね。」")],
            },
            {
              label: "じゃんけんで きめる",
              after: [p("じゃんけんで まけた 子{こ}が たちました。"), { t: "say", who: "harasensei", text: "みんなが なっとく できる きめ方{かた}だね。まけた 子{こ}は、どんな 気持{きも}ちかな。" }],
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
    slug: "tsuugakuro",
    title: "がっこうまでの みち",
    grade: 1,
    term: 1,
    kisetsu: "はる",
    toi: "「おはよう」と いわれた。こえが でない。どう する?",
    icon: "bag",
    koma: [
      {
        title: "みちを わたる",
        yaku: "tsukau",
        tags: ["seikatsu1:S1", "seikatsu1:S4"],
        units: ["seikatsu1/tsuugakuro"],
        body: [
          { t: "photo", src: "/manabi/photo/bamen-tsuugakuro.webp", w: 1200, h: 896, alt: "朝{あさ}の つうがくろ。びわの 木{き}の 先{さき}に しんごうと おうだんほどう。みどりの シャツの 男{おとこ}の子{こ}が 立{た}ち止{ど}まって いる", caption: "みどりの シャツの 子{こ}が のっぴー" },
          p("朝{あさ}。のっぴーと ひのぽんは、歩{ある}いて 学校{がっこう}へ 行{い}きます。びわの はたけの 先{さき}に、しんごうの ある 道{みち}が あります。"),
          { t: "say", who: "hinopon", face: "happy", text: "あおに なった! 行{い}くぽん!" },
          { t: "say", who: "noppy", face: "worried", text: "まって、ひのぽん。" },
        ],
        check: ch("しんごうが あおに なった。先{さき}に する ことを 選{えら}ぼう", "くるまが とまったか たしかめる", ["くるまが とまったか たしかめる", "すぐ はしる"], {
          why: "あおでも、車{くるま}が 止{と}まって いない ことが あるよ。",
        }),
      },
      {
        title: "まえから なんばんめ?",
        yaku: "tsukau",
        tags: ["sansu1:A1b", "sansu1:B1c"],
        units: ["sansu1/nanbanme"],
        body: [
          p("道{みち}の てまえで、1年生{ねんせい}が 1れつに ならんで まちます。"),
          p("色{いろ}が ついて いる 子{こ}が、のっぴーの 前{まえ}に いる ゆいちゃんです。"),
        ],
        check: q("ゆいちゃんは 前{まえ}から なんばんめ?", 4, {
          fig: { k: "row", items: ["boy", "girl", "boy", "girl", "boy"], mark: [3], front: "right" },
          hint: "「まえ」の やじるしの がわから 1、2、3 … と 数{かぞ}えよう。",
        }),
      },
      {
        title: "こまった ときは",
        yaku: "tsukau",
        tags: ["seikatsu1:S1"],
        units: ["seikatsu1/tsuugakuro"],
        body: [
          p("道{みち}の かどに、きいろい はたを もった おじさんが 立{た}って います。みまもりの おおきさんです。"),
          p("その となりの 家{いえ}の げんかんには、「こども110ばんの いえ」の しるしが はって あります。こわい とき 入{はい}って いい 家{いえ}の しるしです。"),
          { t: "photo", src: "/manabi/photo/seikatsu1-kodomo110.webp", w: 1200, h: 896, alt: "家{いえ}の げんかんの よこに、きいろい「こども110ばんの いえ」の しるしが はって ある" },
        ],
        check: ch("こわい ことが あった とき、にげこんで いい ところを 選{えら}ぼう", "こども110ばんの いえ", ["こども110ばんの いえ", "だれも いない こうえん"]),
      },
      {
        title: "おはようと いわれた",
        yaku: "erabu",
        tags: ["doutoku1:B3"],
        chikara: ["aite"],
        units: ["doutoku1/aisatsu"],
        body: [
          { t: "say", who: "parent", name: "おおきさん", text: "おはよう! きょうも 元気{げんき}だね。" },
          p("のっぴーは どきどきして、声{こえ}が 出{で}ません。おおきさんとは、まだ 話{はな}した ことが ないのです。"),
        ],
        erabu: {
          q: "きみが のっぴーなら、どう する?",
          options: [
            {
              label: "「おはようございます」と いう",
              after: [p("小{ちい}さな 声{こえ}に なりました。それでも おおきさんは、はたを ふって こたえて くれました。")],
            },
            {
              label: "おじぎを する",
              after: [p("声{こえ}は 出{で}なかったけれど、ぺこりと 頭{あたま}を 下{さ}げました。おおきさんも、にっこり うなずきました。")],
            },
            {
              label: "ひのぽんの うしろに かくれる",
              after: [
                { t: "say", who: "hinopon", face: "happy", text: "おはよう! この 子{こ}は のっぴーぽん。" },
                p("おおきさんは わらって 言{い}いました。「のっぴーか。あしたも ここに いるからね。」"),
              ],
            },
          ],
        },
      },
    ],
    matome: [
      { t: "key", text: "道{みち}では、止{と}まって、見{み}て、たしかめてから わたる。" },
      { t: "say", who: "harasensei", face: "happy", text: "みまもりの 人{ひと}は、毎朝{まいあさ} 同{おな}じ 場所{ばしょ}に 立{た}って いる。あいさつは、きょう できなくても、あしたも できるんだよ。" },
    ],
    aim: "登校の場面で、信号の渡り方と困ったときに頼れる場所を確かめ、列の中の位置を「前から何番目」で表す。地域の人に声をかけられたときの応じ方を考える。",
    home: "通学路で子どもを見守る人の顔と名前を、子どもと一緒に確かめてみてください。あいさつは、声が出ない日があって当然です。この場面では、どの選び方にも続きがあります。「どれがよいか」より「次の日はどうしたい?」と聞いてみてください。",
  },
  {
    slug: "mizuyari",
    title: "あさがおの みずやり",
    grade: 1,
    term: 1,
    kisetsu: "なつ",
    toi: "ともだちが みずやりを わすれて いる。どう する?",
    icon: "asagao",
    koma: [
      {
        title: "あさの みずやり",
        yaku: "tsukau",
        tags: ["seikatsu1:S7"],
        units: ["seikatsu1/asagao"],
        body: [
          { t: "photo", src: "/manabi/photo/bamen-mizuyari.webp", w: 1200, h: 896, alt: "夏{なつ}の 朝{あさ}。あさがおの うえきばちが ならび、みどりの シャツの 男{おとこ}の子{こ}が じょうろで 水{みず}を やって いる", caption: "みどりの シャツの 子{こ}が のっぴー" },
          p("夏{なつ}の 朝{あさ}。1年生{ねんせい}は、じぶんの あさがおに 水{みず}を やります。土{つち}が かわいて いると、葉{は}が しょんぼり して きます。"),
          { t: "say", who: "hinopon", face: "think", text: "びわジュースを あげたら、あまい 花{はな}が さくぽん?" },
          { t: "say", who: "noppy", face: "laugh", text: "さかないよ! あさがおが びっくりしちゃう。" },
        ],
        check: ch("水{みず}を やるのは、どんな とき? 選{えら}ぼう", "つちが かわいて いる とき", ["つちが ぬれて いる とき", "つちが かわいて いる とき"], { hint: "葉{は}が しょんぼり するのは、土{つち}が どんな ときかな。" }),
      },
      {
        title: "じょうろの れつ",
        yaku: "tsukau",
        tags: ["sansu1:A1b", "sansu1:B1c"],
        units: ["sansu1/nanbanme"],
        body: [
          p("じょうろは 2つしか ありません。みんなで 1れつに ならびます。"),
          { t: "fig", fig: { k: "row", items: ["girl", "boy", "girl", "boy", "girl"], mark: [2], front: "left" }, caption: "まるの ついた 子{こ}は、前{まえ}から 3ばんめ" },
        ],
        check: q("まるの ついた 子{こ}は、前{まえ}から なんばんめ?", 4, { fig: { k: "row", items: ["boy", "girl", "boy", "girl", "boy", "girl"], mark: [3], front: "right" }, hint: "「まえ」の やじるしの がわから「1ばんめ、2ばんめ」と かぞえよう。" }),
      },
      {
        title: "かんさつカード",
        yaku: "tsukau",
        tags: ["kokugo1:K1f"],
        units: ["kokugo1/bun-wo-tsukurou"],
        body: [
          p("水{みず}を やったら、かんさつカードに 文{ぶん}を 書{か}きます。のっぴーは こう 書{か}きました。"),
          { t: "key", text: "あさがおが さいた。" },
        ],
        check: ch("「あさがおが さいた。」の 文{ぶん}で、「どう した」に あたる ことばを 選{えら}ぼう", "さいた", ["あさがおが", "さいた"]),
      },
      {
        title: "となりの うえきばち",
        yaku: "erabu",
        tags: ["doutoku1:B4"],
        chikara: ["aite"],
        units: ["doutoku1/nakayoku"],
        body: [p("となりの ひのぽんの あさがおが、ぐったり して います。ひのぽんは、きのうも きょうも 水{みず}やりを わすれて いる みたいです。")],
        erabu: {
          q: "きみなら、どう する?",
          options: [
            {
              label: "かわりに みずを やって おく",
              after: [p("あさがおは 元気{げんき}に なりました。ひのぽんは、わすれて いた ことに 気{き}づいて いません。"), { t: "say", who: "harasensei", text: "あしたの 水{みず}やりは、どう なるかな。" }],
            },
            {
              label: "ひのぽんに おしえる",
              after: [
                { t: "say", who: "hinopon", face: "surprise", text: "わすれてたぽん! おしえて くれて たすかった。" },
                p("ひのぽんは じょうろを もって、はしって いきました。"),
              ],
            },
            {
              label: "せんせいに いう",
              after: [p("先生{せんせい}が ひのぽんに 声{こえ}を かけました。あさがおは たすかりました。ひのぽんは、すこし はずかしそうな かおを して います。")],
            },
          ],
        },
      },
    ],
    matome: [
      { t: "key", text: "じゅんばんは、「前{まえ}から なんばんめ」のように 言{い}える。" },
      { t: "say", who: "harasensei", face: "happy", text: "生{い}きものの せわは、だれかが わすれると つづかない。気{き}づいた ときに どう つたえるかも、せわの うちだね。" },
    ],
    aim: "栽培の世話の場面で、順番を「前から何番目」で表し、主語と述語のある文で観察を書く。友達の失敗に気づいたときの伝え方を考える。",
    home: "「何番目」は、数える向き(左から・前から)をそろえないと伝わりません。買い物の列やくつ箱で「左から何番目?」と聞いてみてください。最後の問いは、友達のまちがいにどう関わるかです。どれにもよいところと気がかりがあります。",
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
        tags: ["seikatsu1:T2"],
        units: ["seikatsu1/ball"],
        body: [
          { t: "photo", src: "/manabi/photo/bamen-tamaire.webp", w: 1200, h: 896, alt: "うんどうかいの 玉入{たまい}れ。赤{あか}い かごと 白{しろ}い かごに むかって、赤{あか}組{ぐみ}と 白{しろ}組{ぐみ}の 子{こ}どもが 玉{たま}を なげて いる" },
          p("秋{あき}の 運動会{うんどうかい}。1年生{ねんせい}は 玉入{たまい}れです。のっぴーは 赤組{あかぐみ}。ひのぽんは 白組{しろぐみ}。"),
          p("「よーい、どん!」みんなが かごを めがけて、玉{たま}を なげます。"),
          { t: "say", who: "hinopon", face: "surprise", text: "えいっ! …あれ、じぶんの あたまに おちて きたぽん。" },
        ],
        check: ch("高{たか}い かごに 入{い}れたい。なげる とき 見{み}る ところを 選{えら}ぼう", "かご", ["かご", "じめん"], { why: "入{い}れたい ところを 見{み}て、上{うえ}に むかって なげよう。" }),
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
        check: ch("白{しろ}の かごが 先{さき}に からに なったよ。玉{たま}が 多{おお}い 組{くみ}を 選{えら}ぼう", "あか", ["あか", "しろ"], {
          hint: "1こずつ いっしょに 出{だ}したよ。まだ 玉{たま}が のこって いるのは どっちの かごかな。",
          why: "赤{あか}の かごには、まだ 玉{たま}が のこって いる。のこった 方{ほう}が 多{おお}い。",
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
        check: ch("玉{たま}が 多{おお}い 組{くみ}を 選{えら}ぼう", "あか", ["あか", "しろ"], { hint: "10の まとまりは どちらも 1つ。のこりの 4と 2を くらべよう。", why: "14の 方{ほう}が 12より 大{おお}きい。赤組{あかぐみ}の かち。" }),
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
        check: ch("りすと ねずみが さいごに した くらべ方{かた}を 選{えら}ぼう", "1こずつ いっしょに だした", ["1こずつ いっしょに だした", "おおきな こえで いいあった"]),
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
                p("ひのぽんは 小{ちい}さな こえで 言{い}いました。かって うれしい 気持{きも}ちは 本当{ほんとう}。"), { t: "say", who: "harasensei", text: "今{いま}の ひのぽんには、どう 聞{き}こえたかな。" },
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
    slug: "omise",
    title: "どんぐりの おみせやさん",
    grade: 1,
    term: 2,
    kisetsu: "あき",
    toi: "ねだんが きまって いない。どう する?",
    icon: "donguri",
    koma: [
      {
        title: "あきを あつめる",
        yaku: "tsukau",
        tags: ["seikatsu1:S5", "seikatsu1:S6"],
        units: ["seikatsu1/aki"],
        body: [
          { t: "photo", src: "/manabi/photo/bamen-omise.webp", w: 1200, h: 896, alt: "ねんどで つくった あきの こうえん。きりかぶの 上{うえ}に どろの ケーキが ならび、子{こ}どもが 3人{にん} おみせやさんごっこを して いる", caption: "みどりの シャツの 子{こ}が のっぴー" },
          p("秋{あき}の 公園{こうえん}。のっぴーたちは、どんぐりと おちばを あつめて、おみせやさんごっこを します。"),
          { t: "say", who: "noppy", face: "proud", text: "どろで つくった どんぐりケーキ、うりますよー!" },
        ],
        check: ch("秋{あき}の 公園{こうえん}で ひろえる ものを 選{えら}ぼう", "どんぐり", ["どんぐり", "あさがおの はな"]),
      },
      {
        title: "かんばんを かく",
        yaku: "tsukau",
        tags: ["kokugo1:K1c"],
        units: ["kokugo1/katakana"],
        body: [p("お店{みせ}には かんばんが いります。「どんぐりケーキ」と 書{か}く ことに しました。")],
        check: ch("かんばんの ことばで、カタカナで 書{か}く ほうを 選{えら}ぼう", "ケーキ", ["ケーキ", "どんぐり"]),
      },
      {
        title: "どんぐりが ふえた",
        yaku: "deau",
        tags: ["sansu1:A2c"],
        units: ["sansu1/tashizan-2"],
        body: [
          p("お金{かね}の かわりは どんぐりです。はこの 中{なか}に 8こ。そこへ、お客{きゃく}さんが 5こ はらって くれました。"),
          { t: "say", who: "noppy", face: "worried", text: "8こと 5こ。10こより 多{おお}く なっちゃった。ぜんぶで いくつだろう。" },
        ],
      },
      {
        title: "10を つくって かぞえる",
        yaku: "tsukau",
        tags: ["sansu1:A2c", "sansu1:A1d"],
        units: ["sansu1/tashizan-2"],
        body: [
          p("5こを 2こと 3こに 分{わ}けます。8こに 2こを たして 10こ。10こと 3こで 13こです。"),
          { t: "say", who: "harasensei", text: "ボタンで 1つずつ すすめて みよう。" },
          { t: "play", w: { k: "make10", a: 8, b: 5 } },
          { t: "eq", text: "8 + 5 = 13" },
        ],
        check: q("はこに どんぐりが 9こ。4こ もらった。ぜんぶで なんこ?", 13, { help: { k: "make10", a: 9, b: 4 }, hint: "9こは、あと 1こで 10こ。4こを 1こと 3こに 分{わ}けよう。" }),
      },
      {
        title: "ねだんは いくつ?",
        yaku: "erabu",
        tags: ["doutoku1:C1"],
        chikara: ["okane"],
        units: ["doutoku1/kimari"],
        body: [
          { t: "say", who: "hinopon", face: "happy", text: "どんぐり 1こで、ケーキを 10こ くださいぽん!" },
          p("のっぴーは こまりました。ケーキの ねだんを、まだ きめて いなかったのです。"),
        ],
        erabu: {
          q: "きみが お店{みせ}の 人{ひと}なら、どう する?",
          options: [
            {
              label: "ねだんを きめて かんばんに かく",
              after: [p("「ケーキ 1こ どんぐり 2こ」と 書{か}きました。だれが 来{き}ても 同{おな}じ ねだんです。ひのぽんは、どんぐりを さがしに 走{はし}って いきました。")],
            },
            {
              label: "その ばで はなして きめる",
              after: [p("ひのぽんとは「1こで 2こ」に きまりました。つぎの お客{きゃく}さんとは「1こで 1こ」。あとから「ずるい」と いう 声{こえ}が 出{で}ました。")],
            },
            {
              label: "ほしい だけ あげる",
              after: [p("ひのぽんは 大{おお}よろこび。ケーキは すぐに なくなりました。あとから 来{き}た お客{きゃく}さんの ぶんは、もう ありません。")],
            },
          ],
        },
      },
    ],
    matome: [
      { t: "key", text: "10を こえる たし算{ざん}は、10を つくると かぞえやすい。" },
      { t: "say", who: "harasensei", face: "happy", text: "ねだんは、お店{みせ}と お客{きゃく}さんの やくそく。きめ方{かた}に よって、あとで おきる ことが かわるんだね。" },
    ],
    aim: "秋の自然物を使った遊びの中で、繰り上がりのあるたし算に出会い、10をつくって計算する。値段というきまりが何のためにあるかを、決め方のちがいから考える。",
    home: "繰り上がりのたし算は1年生の山場です。この場面は「10より多くなって困る」ところから単元へ進みます。お店屋さんごっこは、値段を先に決める・その場で決める・決めないで結果が変わります。ご家庭でも、どんぐりやおはじきをお金にして試してみてください。",
  },
  {
    slug: "ongakukai",
    title: "おんがくかいの れんしゅう",
    grade: 1,
    term: 2,
    kisetsu: "あき",
    toi: "となりの ともだちが だんだん はやく なる。どう する?",
    icon: "drum",
    koma: [
      {
        title: "どの がっきに する?",
        yaku: "tsukau",
        tags: ["seikatsu1:M3", "seikatsu1:K1"],
        units: ["seikatsu1/gakki-no-oto"],
        body: [
          { t: "photo", src: "/manabi/photo/bamen-ongakukai.webp", w: 1200, h: 896, alt: "音楽室{おんがくしつ}の つくえに トライアングル、すず、タンバリン、小{こ}だいこ。みどりの シャツの 男{おとこ}の子{こ}が カスタネットを 手{て}に もって いる", caption: "みどりの シャツの 子{こ}が のっぴー" },
          p("もうすぐ 音楽会{おんがくかい}。1年生{ねんせい}は、歌{うた}に あわせて がっきを たたきます。"),
          p("のっぴーは カスタネット。ひのぽんは トライアングルを 選{えら}びました。"),
          { t: "say", who: "hinopon", face: "proud", text: "ちーんと のびる 音{おと}が すきぽん。" },
        ],
        check: ch("音{おと}が 長{なが}く ひびく がっきを 選{えら}ぼう", "トライアングル", ["トライアングル", "カスタネット"]),
      },
      {
        title: "リズムを よむ",
        yaku: "tsukau",
        tags: ["seikatsu1:K2"],
        units: ["seikatsu1/rizumu"],
        body: [
          p("先生{せんせい}が、カスタネットの リズムを 見{み}せて くれました。"),
          { t: "diagram", d: { k: "beat", pattern: "ta ta ta un" }, caption: "たん・たん・たん・うん" },
        ],
        check: q("「たん たん たん うん」で、たたくのは なんかい?", 3, { hint: "「うん」は おやすみ。たたかないよ。" }),
      },
      {
        title: "2かい くりかえすと",
        yaku: "tsukau",
        tags: ["sansu1:A2b", "sansu1:A2c"],
        units: ["sansu1/tashizan-1"],
        body: [
          p("この リズムを 2かい くりかえします。たたくのは、3かいと 3かいです。"),
          { t: "eq", text: "3 + 3 = 6" },
          { t: "say", who: "noppy", face: "happy", text: "ぜんぶで 6かい たたけば いいんだ。" },
        ],
        check: q("「たん たん うん うん」を 2かい くりかえすと、たたくのは ぜんぶで なんかい?", 4, { hint: "1かいめに 2かい。2かいめにも 2かい。" }),
      },
      {
        title: "じぶんの おとしか きこえない",
        yaku: "tsukau",
        tags: ["seikatsu1:K1"],
        units: ["seikatsu1/haku"],
        body: [
          p("みんなで あわせて みました。数{かず}は あって いるのに、音{おと}が ばらばらに 聞{き}こえます。"),
          { t: "say", who: "noppy", face: "worried", text: "いっしょうけんめい たたくと、自分{じぶん}の 音{おと}しか 聞{き}こえない。どう すれば そろうんだろう。" },
          { t: "say", who: "hinopon", face: "think", text: "みんなの「はく」を 聞{き}いて みるぽん。" },
        ],
        check: ch("みんなで そろえる とき、よく 聞{き}く 音{おと}を 選{えら}ぼう", "みんなの はく", ["みんなの はく", "じぶんの おとだけ"], { why: "まわりの はくを 聞{き}きながら たたくと、音{おと}が そろうよ。" }),
      },
      {
        title: "ともだちが はやく なる",
        yaku: "erabu",
        tags: ["doutoku1:B1", "doutoku1:B4"],
        chikara: ["aite"],
        units: ["doutoku1/shinsetsu", "doutoku1/nakayoku"],
        body: [p("となりの はるとくんの カスタネットは、だんだん はやく なります。はるとくんは 気{き}づいて いません。音楽会{おんがくかい}は あしたです。")],
        erabu: {
          q: "きみが のっぴーなら、どう する?",
          options: [
            {
              label: "「はやく なってるよ」と いう",
              after: [p("はるとくんは すこし むっと しました。つぎの れんしゅうでは、先生{せんせい}の 手{て}を じっと 見{み}て たたいて いました。")],
            },
            {
              label: "「いっしょに れんしゅう しよう」と さそう",
              after: [
                p("休{やす}み時間{じかん}に、ふたりで ならんで たたきました。"),
                { t: "say", who: "boy", name: "はるとくん", text: "あれ。ぼく、はやかった?" },
              ],
            },
            {
              label: "なにも いわない",
              after: [p("つぎの 日{ひ}。はるとくんは やっぱり すこし はやく なりました。音楽会{おんがくかい}は ぶじに おわりました。のっぴーは、言{い}った 方{ほう}が よかったのかな、と 考{かんが}えて います。")],
            },
          ],
        },
      },
    ],
    matome: [
      { t: "key", text: "たたく 回数{かいすう}は、たし算{ざん}で 数{かぞ}えられる。" },
      { t: "say", who: "harasensei", face: "happy", text: "音楽{おんがく}の 中{なか}にも 数{かず}が かくれて いるね。みんなで そろえる こつは、まわりの はくを 聞{き}く ことだよ。" },
    ],
    aim: "音楽会の練習で、楽器の音色とリズムの読み方を使い、たたく回数をたし算で求める。合わせる難しさに出会い、友達のずれに気づいたときの関わり方を考える。",
    home: "リズムの「たたく数」は、音楽と算数がつながるところです。手拍子で「たん たん うん」を2回くり返し、何回たたいたかを一緒に数えてみてください。最後の問いは、友達のまちがいを本人にどう伝えるかです。言う・誘う・言わないのどれにも、よいところと気がかりがあります。",
  },
  {
    slug: "karuta",
    title: "おしょうがつの かるた",
    grade: 1,
    term: 3,
    kisetsu: "ふゆ",
    toi: "ふたりの てが どうじに でた。どう する?",
    icon: "fuda",
    koma: [
      {
        title: "かるたを しよう",
        yaku: "tsukau",
        tags: ["seikatsu1:S5", "seikatsu1:S6"],
        units: ["seikatsu1/fuyu"],
        body: [
          { t: "photo", src: "/manabi/photo/bamen-karuta.webp", w: 1200, h: 896, alt: "お正月{しょうがつ}の わしつで、おばあちゃんと みどりの ふくの 男{おとこ}の子{こ}が かるたを して いる", caption: "みどりの ふくの 子{こ}が のっぴー" },
          p("お正月{しょうがつ}。のっぴーと ひのぽんは、おばあちゃんの 家{いえ}で かるたを します。"),
          { t: "say", who: "parent", name: "おばあちゃん", text: "かるたは とくいだよ。てかげんは しないからね。" },
        ],
        check: ch("むかしから ある お正月{しょうがつ}の 遊{あそ}びを 選{えら}ぼう", "かるた", ["サッカー", "かるた"]),
      },
      {
        title: "さいしょの もじ",
        yaku: "tsukau",
        tags: ["kokugo1:K3b"],
        units: ["kokugo1/kotoba-atsume"],
        body: [
          p("読{よ}む 人{ひと}が 言{い}いました。「いぬも あるけば ぼうに あたる。」"),
          p("とる ふだには、さいしょの 1もじが 大{おお}きく 書{か}いて あります。"),
        ],
        check: ch("「いぬも あるけば …」で とる ふだの もじを 選{えら}ぼう", "い", ["い", "ぬ"]),
      },
      {
        title: "だれが いちばん?",
        yaku: "tsukau",
        tags: ["sansu1:A1c"],
        units: ["sansu1/kazu-20"],
        body: [p("かるたが おわりました。とった ふだは、のっぴーが 6まい。ひのぽんが 4まい。おばあちゃんは 8まいです。"), { t: "say", who: "hinopon", face: "surprise", text: "おばあちゃん、本当{ほんとう}に てかげん しなかったぽん。" }],
        check: ch("いちばん 多{おお}く とった 人{ひと}を 選{えら}ぼう", "おばあちゃん", ["のっぴー", "ひのぽん", "おばあちゃん"], { hint: "6と 4と 8。いちばん 大{おお}きい 数{かず}は どれかな。" }),
      },
      {
        title: "ちがいは なんまい?",
        yaku: "tsukau",
        tags: ["sansu1:A2a", "sansu1:A2c"],
        units: ["sansu1/hikizan-1"],
        body: [p("のっぴーは くやしくて たまりません。おばあちゃんとの ちがいを しらべます。"), { t: "eq", text: "8 - 6 = 2" }, p("あと 2まい とれば、おばあちゃんと 同{おな}じだった。"), { t: "say", who: "noppy", face: "proud", text: "つぎは まけないぞ。" }],
        check: q("おばあちゃんは 8まい。ひのぽんは 4まい。ちがいは なんまい?", 4, { fig: { k: "match", top: 8, bottom: 4, topIcons: ["fuda"], bottomIcons: ["fuda"] }, hint: "1まいずつ ならべると、なんまい あまるかな。" }),
      },
      {
        title: "どうじに てが でた",
        yaku: "erabu",
        tags: ["doutoku1:C1", "doutoku1:C2"],
        chikara: ["aite"],
        units: ["doutoku1/kimari", "doutoku1/nakayoku"],
        body: [p("もう 1かい。こんどは、のっぴーと ひのぽんの 手{て}が、同{おな}じ ふだの 上{うえ}に かさなりました。どちらが 先{さき}かは、だれにも わかりません。")],
        erabu: {
          q: "きみが のっぴーなら、どう する?",
          options: [
            {
              label: "「ぼくが さきだった」と いう",
              after: [p("ひのぽんも「ひのぽんが 先{さき}だった」と 言{い}いました。どちらも ゆずりません。かるたは、しばらく とまって しまいました。")],
            },
            {
              label: "じゃんけんで きめる",
              after: [p("じゃんけんで ひのぽんが かちました。のっぴーは くやしいけれど、きめ方{かた}には なっとく して います。かるたは すぐに つづきました。")],
            },
            {
              label: "「どうぞ」と ゆずる",
              after: [
                { t: "say", who: "hinopon", face: "shy", text: "いいの? じゃあ つぎに かさなったら、のっぴーの ばんぽん。" },
                p("ふたりで きまりを 1つ つくりました。"),
              ],
            },
          ],
        },
      },
    ],
    matome: [
      { t: "key", text: "ちがいは、ひき算{ざん}で わかる。" },
      { t: "say", who: "harasensei", face: "happy", text: "「いすが たりない」の ときと 同{おな}じ ひき算{ざん}だね。遊{あそ}びの きまりは、こまった ときに みんなで つくっても いいんだよ。" },
    ],
    aim: "昔からの遊びの中で、数の大小を比べ、ちがいをひき算で求める(求差を2つ目の場面で使う)。同時に手が出たときの決め方を考える。",
    home: "「ちがいはいくつ」は、春の場面「いすが たりない」と同じ考え方です。ちがう場面で同じ計算を使うと、使いどころが見えてきます。勝ち負けのある遊びでは、判定に迷う場面が必ず起きます。ご家庭の遊びでも、きまりを一緒に作ってみてください。",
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
        check: ch("たのまれた ものを 選{えら}ぼう", "ラムネを 1つ", ["ラムネを 1つ", "あめを 2つ"]),
      },
      {
        title: "おみせに はいる",
        yaku: "tsukau",
        tags: ["doutoku1:B3"],
        units: ["doutoku1/aisatsu"],
        body: [
          { t: "photo", src: "/manabi/photo/bamen-otsuri.webp", w: 1200, h: 896, alt: "ふゆの だがしやさん。たなに おかしが ならび、ジャンパーを きた 男{おとこ}の子{こ}が のぞきこんで いる", caption: "みどりの ジャンパーの 子{こ}が のっぴー" },
          p("のっぴーは、だがしやさんに つきました。お店{みせ}の 人{ひと}が、こちらを 見{み}て います。"),
        ],
        check: { q: "お店{みせ}に 入{はい}る とき、きみなら なんと 言{い}う?", a: "", choices: ["こんにちは", "おじゃまします", "ごめんください"], open: true },
      },
      {
        title: "たのみかた",
        yaku: "deau",
        tags: ["kokugo1:K1g"],
        units: ["kokugo1/teinei-na-kotoba"],
        body: [
          { t: "say", who: "noppy", face: "happy", text: "ラムネ、ちょうだい!" },
          p("お店{みせ}の 人{ひと}は、はじめて 会{あ}う 大人{おとな}です。"), { t: "say", who: "harasensei", text: "友達{ともだち}に 言{い}う ときと、同{おな}じ 言{い}い方{かた}で いいのかな。" },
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
          { t: "photo", src: "/manabi/photo/otsuri-10en4.webp", w: 1200, h: 896, alt: "手{て}の ひらに 10円玉{えんだま}が 4まい" },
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
                p("その 夜{よる}。ポケットの 10円{えん}が、なんだか 重{おも}く かんじます。"), { t: "say", who: "harasensei", text: "きみなら、あしたは どう する?" },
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
    home: "おつりのまちがいに「あれ?」と気づけるのは、計算がすぐにできるときだけです。この場面には決まった正解を置いていません。子どもがどれを選んだか、なぜそう思ったかを聞いてみてください。「ていねいな ことば」の単元へ行くコマがあります。終わったら、この場面に戻って続きを読んでください。",
    refs: [
      {
        by: "K. Lee ほか(Psychological Science)",
        title: "Can Classic Moral Stories Promote Honesty in Children?(2014)",
        url: "https://www.psychologicalscience.org/news/releases/moral-tales-with-positive-outcomes-motivate-kids-to-be-honest.html",
        use: "3〜7歳では、うそで悪い結果になる話より、正直に言って受け止められる話のほうが正直さにつながった。伝えたときは「ありがとう」と受け止められる結末にし、伝えなかったときも罰は描かない。",
      },
    ],
  },
  {
    slug: "kazari",
    title: "おわかれかいの かざり",
    grade: 1,
    term: 3,
    kisetsu: "ふゆ",
    toi: "みんなの わっかを つないだら、いろが ばらばら。どう する?",
    icon: "scissors",
    koma: [
      {
        title: "かみを きる",
        yaku: "tsukau",
        tags: ["seikatsu1:Z4"],
        units: ["seikatsu1/hasami"],
        body: [
          { t: "photo", src: "/manabi/photo/bamen-kazari.webp", w: 1200, h: 896, alt: "きょうしつで、1ねんせいが おりがみの わっかを つないで かざりを つくって いる", caption: "みどりの シャツの 子{こ}が のっぴー" },
          p("3月{がつ}。6年生{ねんせい}を おくる 会{かい}が あります。1年生{ねんせい}は、体育館{たいいくかん}の かざりを 作{つく}ります。"),
          p("おりがみを 細{ほそ}く 切{き}って、わっかに して つなぎます。"),
          { t: "say", who: "hinopon", face: "happy", text: "のっぴー、はさみ かしてぽん。" },
        ],
        check: ch("はさみを わたす とき、相手{あいて}に むける ところを 選{えら}ぼう", "もつ ところ", ["もつ ところ", "はの さき"], { why: "はを とじて、持{も}つ ところを 相手{あいて}に むけるよ。" }),
      },
      {
        title: "もようを つくる",
        yaku: "tsukau",
        tags: ["seikatsu1:Z3", "seikatsu1:ZK2"],
        units: ["seikatsu1/narabete"],
        body: [
          p("のっぴーは、わっかを あか、きいろ、あか、きいろの じゅんに つなぎました。"),
          { t: "fig", fig: { k: "palette", colors: ["あか", "きいろ", "あか", "きいろ"] } },
          p("同{おな}じ ならびを くりかえすと、もように なります。"),
        ],
        check: ch("あか、きいろ、あか、きいろ。つぎに つなぐ 色{いろ}を 選{えら}ぼう", "あか", ["あか", "きいろ"]),
      },
      {
        title: "ぜんぶで なんこ?",
        yaku: "tsukau",
        tags: ["sansu1:A1e"],
        units: ["sansu1/kazu-100"],
        body: [
          p("わっかを 10こずつ つないで、かざりに します。のっぴーの はんは、10こ つないだ かざりが 3本{ぼん} できました。つないで いない わっかが 4こ あります。"),
        ],
        check: q("10こ つないだ かざりが 3本{ぼん}と、ばらの わっかが 4こ。わっかは ぜんぶで なんこ?", 34, { hint: "10が 3つで 30。30と 4で いくつかな。" }),
      },
      {
        title: "ともだちの かざりを みる",
        yaku: "deau",
        tags: ["seikatsu1:Z5"],
        units: ["seikatsu1/sakuhin-wo-miyou"],
        body: [
          p("みんなの かざりを ゆかに 並{なら}べました。あおだけの かざり。にじの じゅんばんの かざり。色{いろ}が つぎつぎ かわる かざり。"),
          { t: "say", who: "noppy", face: "think", text: "同{おな}じ わっかなのに、ぜんぜん ちがう。「いいな」と 思{おも}ったら、どう 言{い}えば つたわるんだろう。" },
        ],
      },
      {
        title: "つないだら ばらばら",
        yaku: "erabu",
        tags: ["doutoku1:B4", "doutoku1:A4"],
        chikara: ["aite"],
        units: ["doutoku1/nakayoku", "doutoku1/jibun-no-iitokoro"],
        body: [p("みんなの かざりを 1本{ぽん}に つなぎました。もようが とちゅうで なんども かわって、ばらばらに 見{み}えます。会{かい}は あしたです。")],
        erabu: {
          q: "きみが 1ねんせいの ひとりなら、どう する?",
          options: [
            {
              label: "そのまま かざる",
              after: [p("つぎの 日{ひ}。6年生{ねんせい}が かざりを 見上{みあ}げて 言{い}いました。「ここから 作{つく}った 人{ひと}が かわってる。みんなで 作{つく}って くれたんだね。」")],
            },
            {
              label: "いろの じゅんばんを そろえて つなぎなおす",
              after: [p("ほどく ときに、やぶれた わっかも ありました。作{つく}りなおして、おわったのは 夕方{ゆうがた}です。体育館{たいいくかん}に、長{なが}い にじが かかりました。")],
            },
            {
              label: "にた いろを あつめて ばしょを わける",
              after: [p("入{い}り口{ぐち}は あお。まどは きいろ。ぶたいは あか。つなぎなおさずに、かざる 場所{ばしょ}を かえました。体育館{たいいくかん}が 色{いろ}で 分{わ}かれました。")],
            },
          ],
        },
      },
    ],
    matome: [
      { t: "key", text: "10の まとまりと ばらで、大{おお}きな 数{かず}も 数{かぞ}えられる。" },
      { t: "say", who: "harasensei", face: "happy", text: "同{おな}じ 紙{かみ}でも、作{つく}る 人{ひと}で ちがう かざりに なる。そろえるのも、そのままに するのも、みんなで きめた ことなら いい かざりだね。" },
    ],
    aim: "6年生を送る会の準備で、はさみの安全な使い方と模様づくりを使い、10のまとまりで数を数える。友達の作品のよさを伝える必要に出会い、ちがいをそろえるか生かすかを考える。",
    home: "折り紙の輪かざりは、10こずつつなぐと「10のまとまりがいくつ」で数えられます。ご家庭の行事のかざりでも試してみてください。最後の問いは、ひとりひとりのちがいをどう扱うかです。そろえるよさも、ちがいを残すよさもあります。選んだ理由を聞いてあげてください。",
  },
];

/** ばめんの 問題に はら先生の ヒント(hints.ts)を つける */
export const BAMEN: Bamen[] = BAMEN_SRC.map((b) => withHints(`bamen/${b.slug}`, b));

export const bamenOf = (grade: number) => BAMEN.filter((b) => b.grade === grade).sort((a, b) => a.term - b.term);
export const findBamen = (slug: string) => BAMEN.find((b) => b.slug === slug);
/** その 単元(例: sansu1/hikizan-1)が 出て くる 場面 */
export const bamenForUnit = (id: string) => BAMEN.filter((b) => b.koma.some((k) => k.units.includes(id)));
/** 同じ タグを 使う ほかの 場面(ほかでも つかう) */
export function related(b: Bamen): Bamen[] {
  const tags = new Set(b.koma.flatMap((k) => k.tags));
  return BAMEN.filter((x) => x.slug !== b.slug && x.grade === b.grade && x.koma.some((k) => k.tags.some((t) => tags.has(t))));
}

/**
 * ばめんを 置く 教科(12/17 たか「浮いていると やり時が わからない。道の どこかに」)。
 * いちばん 多く つながる 教科。同じ 数なら はじめの コマの 教科。
 */
export function bamenHome(b: Bamen): string {
  const cnt = new Map<string, number>();
  const order: string[] = [];
  for (const k of b.koma)
    for (const u of k.units) {
      const c = u.split("/")[0];
      if (!cnt.has(c)) order.push(c);
      cnt.set(c, (cnt.get(c) ?? 0) + 1);
    }
  return order.reduce((best, c) => ((cnt.get(c) ?? 0) > (cnt.get(best) ?? 0) ? c : best), order[0] ?? "");
}

/**
 * その 教科の みちに 置く ばめん と、置く 場所。
 * 習った ことを 使う 場面なので、同じ 学期の つながる 単元の うち いちばん 後の 単元の すぐ あと。
 * その 学期に つながる 単元が なければ、その 学期の はじめ(学期の 1つめの 単元の まえ)。
 */
export function bamenOnPath(course: string, units: { slug: string; term?: number }[]): Map<string, { b: Bamen; before: boolean }[]> {
  const at = new Map<string, { b: Bamen; before: boolean }[]>();
  const put = (slug: string, v: { b: Bamen; before: boolean }) => at.set(slug, [...(at.get(slug) ?? []), v]);
  for (const b of BAMEN) {
    if (bamenHome(b) !== course) continue;
    const linked = new Set(b.koma.flatMap((k) => k.units).filter((u) => u.startsWith(course + "/")).map((u) => u.split("/")[1]));
    const inTerm = units.filter((u) => (u.term ?? 1) === b.term);
    const last = [...inTerm].reverse().find((u) => linked.has(u.slug));
    if (last) put(last.slug, { b, before: false });
    else if (inTerm[0]) put(inTerm[0].slug, { b, before: true });
    else if (units.length) put(units[units.length - 1].slug, { b, before: false });
  }
  return at;
}
