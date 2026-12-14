import type { Course, Unit } from "./types";

/*
 * まなびのはらっぱ 3年 外国語活動(英語)
 * 小学校学習指導要領(平成29年告示)第4章 外国語活動。第3・4学年 各35単位時間。
 * 「聞くこと」「話すこと(やり取り)」「話すこと(発表)」の3領域。読み書きはまだ求めない(文字は大文字を「見て分かる」まで)。
 * 会話は市の書き下ろし。cs は 4年と共有する(gaikoku4 が import)。
 */
export const cs: Record<string, string> = {
  E1a: "聞くこと: ゆっくりはっきりと話された際に、自分のことや身の回りの物を表す簡単な語句を聞き取るようにする(2(1)ア)",
  E1b: "聞くこと: ゆっくりはっきりと話された際に、身近で簡単な事柄に関する基本的な表現の意味が分かるようにする(2(1)イ)",
  E1c: "聞くこと: 文字の読み方が発音されるのを聞いた際に、どの文字であるかが分かるようにする(2(1)ウ)",
  E2a: "話すこと[やり取り]: 基本的な表現を用いて挨拶、感謝、簡単な指示をしたり、それらに応じたりするようにする(2(2)ア)",
  E2b: "話すこと[やり取り]: 自分のことや身の回りの物について、動作を交えながら、自分の考えや気持ちなどを、簡単な語句や基本的な表現を用いて伝え合うようにする(2(2)イ)",
  E2c: "話すこと[やり取り]: サポートを受けて、自分や相手のこと及び身の回りの物に関する事柄について、簡単な語句や基本的な表現を用いて質問をしたり質問に答えたりするようにする(2(2)ウ)",
  E3a: "話すこと[発表]: 身の回りの物について、人前で実物などを見せながら、簡単な語句や基本的な表現を用いて話すようにする(2(3)ア)",
  E3b: "話すこと[発表]: 自分のことについて、人前で実物などを見せながら、簡単な語句や基本的な表現を用いて話すようにする(2(3)イ)",
  E3c: "話すこと[発表]: 日常生活に関する身近で簡単な事柄について、人前で実物などを見せながら、自分の考えや気持ちなどを、簡単な語句や基本的な表現を用いて話すようにする(2(3)ウ)",
  EK1: "知識: 外国語を通して、言語や文化について体験的に理解を深め、日本語と外国語との音声の違い等に気付く(1 目標(1))",
  EK2: "相手に配慮しながら、主体的に外国語を用いてコミュニケーションを図ろうとする態度を養う(1 目標(3))",
};

const units: Unit[] = [
  {
    slug: "hello",
    no: 1,
    title: "Hello! あいさつを しよう",
    term: 1,
    hours: 4,
    cs: ["E2a", "E3b", "EK1"],
    aim: "Hello. / I'm 〇〇. / Nice to meet you. を使って、相手の目を見て笑顔であいさつし、名前を伝え合う。",
    intro: [
      { t: "photo", src: "/manabi/photo/gaikoku3-hello.webp", w: 1200, h: 896, alt: "向かい合って、えがおであいさつする3年生" },
      { t: "say", who: "hinopon", text: "Hello! I'm Hinopon. きみの名前{なまえ}も教{おし}えてほしいぽん!" },
      { t: "say", who: "harasensei", text: "ひのぽんにあいさつを返{かえ}してみよう。Hello! のあとに、自分{じぶん}の名前{なまえ}を言{い}えるかな。" },
    ],
    learn: [
      { t: "diagram", d: { k: "flow", items: [{ icon: "hinopon", text: "Hello! I'm Hinopon." }, { icon: "noppy", text: "Hello! I'm Noppy." }, { icon: "hinopon", text: "Nice to meet you." }, { icon: "noppy", text: "Nice to meet you, too." }] }, caption: "はじめて会{あ}ったときのあいさつ" },
      { t: "p", text: "英語{えいご}のあいさつでは、相手{あいて}の目{め}を見{み}て、笑顔{えがお}で言{い}う。手{て}をふったり、あく手{しゅ}をしたりすることもある。" },
      { t: "key", text: "Hello. I'm 〇〇. で、自分{じぶん}の名前{なまえ}を伝{つた}えられる。" },
      { t: "say", who: "harasensei", text: "ほうほう、世界{せかい}には、おじぎやあく手{しゅ}、ほっぺを合{あ}わせるあいさつなど、いろいろなあいさつがあるんだよ。" },
    ],
    practice: [
      { q: "はじめて会{あ}った人{ひと}に言{い}うのは?", a: "Nice to meet you.", choices: ["Nice to meet you.", "Good night.", "See you."] },
      { q: "「ぼくはケンです」は?", a: "I'm Ken.", choices: ["I'm Ken.", "Ken is.", "You Ken."] },
      { q: "あいさつのとき、どこを見{み}る?", a: "あいての め", choices: ["あいての め", "じぶんの あし", "そら"] },
    ],
    think: ["言葉{ことば}が通{つう}じない人{ひと}とも、なかよくなるには、どうすればいいかな?"],
    kurashi: "家族{かぞく}に、英語{えいご}で Hello! I'm 〇〇. と言{い}ってみよう。",
    home: "英語は「伝わった」という喜びが一番の動機になります。間違いを直すより、伝えようとしたことを認めてください。",
    wake: {
      scenes: [
        { icon: "car", text: "駅{えき}や観光地{かんこうち}で、外国{がいこく}から来{き}た人{ひと}にあいさつする。" },
        { icon: "school", text: "外国語{がいこくご}の先生{せんせい}(ALT)と、英語{えいご}であいさつする。" },
        { icon: "home", text: "オンラインで、ほかの国{くに}の子{こ}どもと話{はな}す。" },
      ],
      wow: "あいさつ1つで、知{し}らない人{ひと}と友達{ともだち}になる最初{さいしょ}の一{いち}歩{ほ}がふめるんだ。英語{えいご}は、世界{せかい}のたくさんの人{ひと}と話{はな}せる言葉{ことば}だよ。",
    },
  },
  {
    slug: "how-are-you",
    no: 2,
    title: "How are you? 気もちを つたえよう",
    term: 1,
    hours: 4,
    cs: ["E2b", "E1b"],
    aim: "How are you? / I'm happy (fine, sleepy, hungry). を使い、表情やジェスチャーを付けて気持ちを伝え合う。",
    intro: [
      { t: "photo", src: "/manabi/photo/gaikoku3-how-are-you.webp", w: 1200, h: 896, alt: "ねむい子、元気な子、おなかがすいた子" },
      { t: "say", who: "noppy", face: "think", text: "今日{きょう}はねむい。英語{えいご}で何{なん}て言{い}えばいいの?" },
      { t: "say", who: "harasensei", text: "ほうほう、今{いま}の気持{きも}ちを、英語{えいご}で言{い}ってみよう。いろいろな気持{きも}ちの言{い}い方{かた}があるよ。" },
    ],
    learn: [
      { t: "diagram", d: { k: "steps", items: [{ text: "happy(うれしい)" }, { text: "fine(元気{げんき})" }, { text: "sleepy(ねむい)" }, { text: "hungry(おなかがすいた)" }] }, caption: "気持{きも}ちを表{あらわ}す言葉{ことば}" },
      { t: "diagram", d: { k: "flow", items: [{ icon: "harasensei", text: "How are you?" }, { icon: "noppy", text: "I'm sleepy." }] }, caption: "たずねて、こたえる" },
      { t: "key", text: "How are you? と聞{き}かれたら、I'm happy. のように、I'm のあとに今{いま}の気持{きも}ちを言{い}う。" },
    ],
    practice: [
      { q: "「おなかがすいた」は?", a: "hungry", choices: ["hungry", "happy", "sleepy"] },
      { q: "How are you? への答{こた}え方{かた}は?", a: "I'm fine.", choices: ["I'm fine.", "I'm Ken.", "Thank you."] },
      { q: "今{いま}の気持{きも}ちをえらぼう", a: "", choices: ["happy", "fine", "sleepy"], open: true },
    ],
    think: ["英語{えいご}と日本語{にほんご}で、気持{きも}ちの言{い}い方{かた}がにているところは?"],
    kurashi: "朝{あさ}、家族{かぞく}に How are you? と聞{き}いてみよう。",
    home: "表情やジェスチャーを付けると、言葉の意味が体で覚えられます。",
    wake: {
      scenes: [
        { icon: "school", text: "英語{えいご}の授業{じゅぎょう}のはじめに、気持{きも}ちを伝{つた}え合{あ}う。" },
        { icon: "home", text: "家族{かぞく}のようすを聞{き}いて、思{おも}いやる。" },
        { icon: "hands", text: "ジェスチャーで、言葉{ことば}の足{た}りない所{ところ}をおぎなう。" },
      ],
      wow: "気持{きも}ちを言葉{ことば}にすると、相手{あいて}は思{おも}いやりやすくなるんだ。表情{ひょうじょう}やジェスチャーも、世界{せかい}共通{きょうつう}の大事{だいじ}な言葉{ことば}だよ。",
    },
  },
  {
    slug: "numbers",
    no: 3,
    title: "How many? 数を かぞえよう",
    term: 1,
    hours: 5,
    cs: ["E1a", "E2c", "EK1"],
    aim: "1〜20の数の言い方に慣れ、How many 〜? を使って数をたずね合う。",
    intro: [
      { t: "photo", src: "/manabi/photo/gaikoku3-numbers.webp", w: 1200, h: 896, alt: "かごのりんごを指でさす3年生" },
      { t: "say", who: "hinopon", text: "りんごはいくつかな? 英語{えいご}で数{かぞ}えてみようぽん!" },
      { t: "say", who: "harasensei", text: "1つずつ指{さ}して、英語{えいご}で数{かぞ}えてみよう。" },
    ],
    learn: [
      { t: "diagram", d: { k: "chips", parts: [{ text: "one", label: "1" }, { text: "two", label: "2" }, { text: "three", label: "3" }, { text: "ten", label: "10", hi: true }, { text: "twenty", label: "20" }] }, caption: "数{かず}の言{い}い方{かた}" },
      { t: "diagram", d: { k: "flow", items: [{ icon: "noppy", text: "How many apples?" }, { icon: "hinopon", text: "Five apples." }] }, caption: "いくつ? と聞{き}く" },
      { t: "p", text: "英語{えいご}では、2つ以上{いじょう}の物{もの}には、ことばの終{お}わりに「s」をつけることが多{おお}い(apple → apples)。" },
      { t: "key", text: "How many apples? のように数{かず}をたずねて、Five apples. と数{かず}で答{こた}える。" },
    ],
    practice: [
      { q: "「3」は?", a: "three", choices: ["three", "tree", "ten"] },
      { q: "数{かず}をたずねる言{い}い方{かた}は?", a: "How many?", choices: ["How many?", "How are you?", "What's this?"] },
      { q: "りんご5こは?", a: "five apples", choices: ["five apples", "five apple", "apple five"] },
    ],
    think: ["日本語{にほんご}の数{かぞ}え方{かた}(1こ・1本{ぽん}・1まい)と、英語{えいご}の数{かぞ}え方{かた}は何{なん}がちがうかな?"],
    kurashi: "階{かい}だんを上{のぼ}るとき、英語{えいご}で数{かぞ}えながら上{のぼ}ろう。",
    home: "日本語は「〜こ」「〜本」と数え方が変わりますが、英語は語尾の s で複数を表します。違いを面白がってください。",
    wake: {
      scenes: [
        { icon: "apple", text: "外国{がいこく}の店{みせ}で、ほしい数{かず}を伝{つた}える。" },
        { icon: "run", text: "スポーツの点数{てんすう}を英語{えいご}で数{かぞ}える。" },
        { icon: "school", text: "エレベーターやカレンダーにも英語{えいご}の数{かず}がある。" },
      ],
      wow: "数{かず}は、どの国{くに}でも使{つか}う大事{だいじ}な言葉{ことば}なんだ。英語{えいご}で数{かぞ}えられると、世界{せかい}の買{か}い物{もの}や遊{あそ}びに参加{さんか}できるよ。",
    },
  },
  {
    slug: "i-like",
    no: 4,
    title: "I like blue. すきな ものを つたえよう",
    term: 2,
    hours: 5,
    cs: ["E2b", "E2c", "E3b"],
    aim: "I like 〜. / Do you like 〜? / Yes, I do. No, I don't. を使って、好きな色や物を伝え合う。",
    intro: [
      { t: "photo", src: "/manabi/photo/gaikoku3-i-like.webp", w: 1200, h: 896, alt: "青い色えんぴつを見せて話す3年生" },
      { t: "say", who: "noppy", face: "think", text: "ぼくは青{あお}が好{す}き。英語{えいご}で友達{ともだち}に好{す}きな色{いろ}を聞{き}いてみたい。" },
      { t: "say", who: "harasensei", text: "ほうほう、好{す}きな物{もの}の言{い}い方{かた}と、聞{き}き方{かた}があるよ。まずは自分{じぶん}の好{す}きな色{いろ}を言{い}ってみよう。" },
    ],
    learn: [
      { t: "diagram", d: { k: "steps", items: [{ text: "red(赤{あか})" }, { text: "blue(青{あお})" }, { text: "yellow(黄色{きいろ})" }, { text: "green(みどり)" }] }, caption: "色{いろ}の言{い}い方{かた}" },
      { t: "diagram", d: { k: "flow", items: [{ icon: "noppy", text: "Do you like blue?" }, { icon: "hinopon", text: "Yes, I do. I like blue." }] }, caption: "好{す}き? と聞{き}く" },
      { t: "key", text: "I like blue. で好{す}きな物{もの}を言{い}い、Do you like blue? で相手{あいて}に聞{き}く。" },
    ],
    practice: [
      { q: "「わたしは赤{あか}が好{す}き」は?", a: "I like red.", choices: ["I like red.", "Red like I.", "I red."] },
      { q: "Do you like blue? に「はい」と答{こた}えるのは?", a: "Yes, I do.", choices: ["Yes, I do.", "No, I don't.", "I'm fine."] },
      { q: "「黄色{きいろ}」は?", a: "yellow", choices: ["yellow", "green", "white"] },
    ],
    think: ["友達{ともだち}の好{す}きな物{もの}を知{し}ると、どんないいことがあるかな?"],
    kurashi: "家族{かぞく}の好{す}きな色{いろ}を Do you like red? のように聞{き}いて、表{ひょう}にまとめよう。",
    home: "Do you like ~? のやり取りは、相手を知ろうとする気持ちが土台です。家族の好みを聞き合ってみてください。",
    wake: {
      scenes: [
        { icon: "crayon", text: "外国{がいこく}の友達{ともだち}に、好{す}きな色{いろ}をプレゼントでえらぶ。" },
        { icon: "school", text: "自己{じこ}紹介{しょうかい}で、好{す}きな物{もの}を英語{えいご}で伝{つた}える。" },
        { icon: "ball", text: "好{す}きなスポーツの話{はなし}で、外国{がいこく}の人{ひと}となかよくなる。" },
      ],
      wow: "「好{す}き」を伝{つた}え合{あ}うと、言葉{ことば}がちがっても共通点{きょうつうてん}が見{み}つかるんだ。それが友達{ともだち}になる近道{ちかみち}だよ。",
    },
  },
  {
    slug: "abc",
    no: 5,
    title: "ABC アルファベットの 大文字",
    term: 2,
    hours: 6,
    cs: ["E1c", "EK1"],
    aim: "アルファベットの大文字の読み方を聞いて、どの文字か分かり、身の回りの大文字を見つける。",
    intro: [
      { t: "photo", src: "/manabi/photo/gaikoku3-abc.webp", w: 1200, h: 896, alt: "町のかんばんを指さす3年生" },
      { t: "say", who: "noppy", face: "think", text: "かんばんの「P」って、どういう意味{いみ}だろう?" },
      { t: "say", who: "harasensei", text: "ほうほう、町{まち}のかんばんには、アルファベットがたくさんあるよ。どんな文字{もじ}があるか、さがしてみよう。" },
    ],
    learn: [
      { t: "diagram", d: { k: "chips", parts: [{ text: "A", label: "エイ" }, { text: "B", label: "ビー" }, { text: "C", label: "シー" }, { text: "P", label: "ピー", hi: true }] }, caption: "文字{もじ}には名前{なまえ}(読{よ}み方{かた})がある" },
      { t: "p", text: "アルファベットは26文字{もじ}。町{まち}のかんばんにも、P(ちゅう車{しゃ}場{じょう})、WC(トイレ)、JR などの大文字{だいもんじ}がある。" },
      { t: "key", text: "アルファベットの大文字{だいもんじ}は26こ。1つ1つに読{よ}み方{かた}(名前{なまえ})がある。" },
      { t: "say", who: "harasensei", text: "ほうほう、ローマ字{じ}で使{つか}った文字{もじ}と同{おな}じだね。国語{こくご}で習{なら}ったことが英語{えいご}でも役{やく}に立{た}つんだ。" },
    ],
    practice: [
      { q: "アルファベットはいくつ?", a: "26", choices: ["26", "50", "10"] },
      { q: "ちゅう車{しゃ}場{じょう}のかんばんの文字{もじ}は?", a: "P", choices: ["P", "A", "Z"] },
      { q: "「ビー」と読{よ}む文字{もじ}は?", a: "B", choices: ["B", "D", "V"] },
    ],
    think: ["町{まち}の中{なか}の大文字{だいもんじ}を見{み}つけて、その意味{いみ}を考{かんが}えよう。"],
    kurashi: "家{いえ}の中{なか}やお店{みせ}で、アルファベットの大文字{だいもんじ}を5つさがそう。",
    home: "身の回りの看板や商品にある大文字を一緒に探すと、文字への関心が高まります。",
    wake: {
      scenes: [
        { icon: "car", text: "道路{どうろ}のかんばんの「P」で、ちゅう車{しゃ}場{じょう}を見{み}つける。" },
        { icon: "home", text: "服{ふく}やおもちゃに書{か}かれた文字{もじ}を読{よ}む。" },
        { icon: "school", text: "パソコンのキーボードにもアルファベットが並{なら}ぶ。" },
      ],
      wow: "26この文字{もじ}で、英語{えいご}のすべての言葉{ことば}が書{か}けるんだ。世界{せかい}の多{おお}くの国{くに}が、この文字{もじ}を使{つか}っているよ。",
    },
  },
  {
    slug: "whats-this",
    no: 6,
    title: "What's this? クイズを 出そう",
    term: 3,
    hours: 5,
    cs: ["E2c", "E3a", "E1b"],
    aim: "What's this? / It's a 〜. を使って、ヒントを出しながらクイズを出し合う。",
    intro: [
      { t: "photo", src: "/manabi/photo/gaikoku3-whats-this.webp", w: 1200, h: 896, alt: "スクリーンのかげを見て考える3年生" },
      { t: "say", who: "hinopon", text: "かげだけ見{み}せるよ。What's this? 当{あ}ててみてぽん!" },
      { t: "say", who: "harasensei", text: "かげの形{かたち}をよく見{み}て、何{なん}かを考{かんが}えてみよう。英語{えいご}で答{こた}えられるかな。" },
    ],
    learn: [
      { t: "diagram", d: { k: "flow", items: [{ icon: "hinopon", text: "What's this?" }, { icon: "noppy", text: "Hint, please." }, { icon: "hinopon", text: "It's red. It's a fruit." }, { icon: "noppy", text: "It's an apple!" }] }, caption: "クイズのやり取{と}り" },
      { t: "p", text: "ヒントは、色{いろ}(red)・形{かたち}(round)・なかま(fruit, animal)などで出{だ}す。" },
      { t: "key", text: "What's this? と聞{き}いて、It's a cat. のように答{こた}える。" },
    ],
    practice: [
      { q: "「これは何{なん}?」は?", a: "What's this?", choices: ["What's this?", "How many?", "How are you?"] },
      { q: "「それはねこです」は?", a: "It's a cat.", choices: ["It's a cat.", "I like cat.", "Cat is."] },
      { q: "ヒントをお願{ねが}いするときは?", a: "Hint, please.", choices: ["Hint, please.", "Good bye.", "Yes, I do."] },
    ],
    think: ["分{わ}かりやすいヒントを出{だ}すコツは何{なん}だろう?"],
    kurashi: "家族{かぞく}に What's this? クイズを出{だ}してみよう。",
    home: "クイズは「伝わるヒントを考える」相手意識を育てます。",
    wake: {
      scenes: [
        { icon: "play", text: "英語{えいご}のクイズで、友達{ともだち}と遊{あそ}ぶ。" },
        { icon: "car", text: "外国{がいこく}で、知{し}らない物{もの}の名前{なまえ}をたずねる。" },
        { icon: "book", text: "英語{えいご}の絵本{えほん}で、物{もの}の名前{なまえ}を知{し}る。" },
      ],
      wow: "What's this? が言{い}えると、知{し}らない物{もの}の名前{なまえ}をどんどん聞{き}けるんだ。新{あたら}しい言葉{ことば}は、質問{しつもん}から増{ふ}えていくよ。",
    },
  },
  {
    slug: "hinohara-intro-3",
    no: 7,
    title: "日野原市を しょうかいしよう",
    term: 3,
    hours: 6,
    cs: ["E3c", "E3a", "EK2"],
    aim: "This is 〜. / I like 〜. / It's 〜. を使い、写真や絵を見せながら日野原市の好きな物を短く紹介する。",
    intro: [
      { t: "photo", src: "/manabi/photo/gaikoku3-hinohara-intro-3.webp", w: 1200, h: 896, alt: "外国から来た人に町をあんないする3年生" },
      { t: "say", who: "noppy", face: "think", text: "外国{がいこく}から来{き}た人{ひと}に、日野原市{ひのはらし}のいい所{ところ}を英語{えいご}で教{おし}えたい。" },
      { t: "say", who: "harasensei", text: "ほうほう、日野原市{ひのはらし}のいい所{ところ}を、まず日本語{にほんご}で3つ考{かんが}えてみよう。" },
    ],
    learn: [
      { t: "diagram", d: { k: "flow", items: [{ text: "This is biwa.(これはびわです)" }, { text: "It's sweet.(あまいです)" }, { text: "I like biwa.(わたしはびわが好{す}き)" }] }, caption: "3つの文{ぶん}でしょうかい" },
      { t: "p", text: "絵{え}や写真{しゃしん}を見{み}せながら話{はな}すと、言葉{ことば}が少{すく}なくても伝{つた}わる。" },
      { t: "key", text: "This is biwa. It's sweet. I like biwa. のように、3つの文{ぶん}で物{もの}をしょうかいできる。" },
      { t: "say", who: "harasensei", text: "ほうほう、自分{じぶん}の町{まち}のよさを伝{つた}えられるのは、すてきなことだね。" },
    ],
    practice: [
      { q: "「これはびわです」は?", a: "This is biwa.", choices: ["This is biwa.", "I'm biwa.", "Biwa is this."] },
      { q: "「あまい」は?", a: "sweet", choices: ["sweet", "big", "red"] },
      { q: "しょうかいしたい物{もの}をえらぼう", a: "", choices: ["びわ", "らっかせい", "うみ"], open: true },
    ],
    think: ["外国{がいこく}の人{ひと}に日野原市{ひのはらし}のことを伝{つた}えるなら、何{なに}を見{み}せる?"],
    kurashi: "家族{かぞく}の前{まえ}で、日野原市{ひのはらし}の好{す}きな物{もの}を英語{えいご}で3文{ぶん}しょうかいしよう。",
    home: "地域の良さを英語で伝える経験は、地元への愛着と発信力の両方を育てます。",
    wake: {
      scenes: [
        { icon: "orange", text: "外国{がいこく}から来{き}た人{ひと}に、町{まち}の特産品{とくさんひん}をすすめる。" },
        { icon: "school", text: "外国{がいこく}の学校{がっこう}とのオンライン交流{こうりゅう}で、自分{じぶん}の町{まち}をしょうかいする。" },
        { icon: "home", text: "旅行先{りょこうさき}で、自分{じぶん}の住{す}んでいる町{まち}を伝{つた}える。" },
      ],
      wow: "自分{じぶん}の町{まち}を英語{えいご}で伝{つた}えられると、世界{せかい}と日野原市{ひのはらし}がつながるんだ。町{まち}のよさを一番{いちばん}知{し}っているのは、そこに住{す}む人{ひと}だよ。",
    },
  },
];

export const gaikoku3: Course = {
  slug: "gaikoku3",
  key: "gaikoku",
  lead: "あいさつ・気持ち・数・好きな物・ABC・クイズ・町のしょうかい。英語で伝え合おう。",
  csTitle: "外国語活動 第3学年及び第4学年(第3学年)",
  grade: 3,
  subject: "外国語活動",
  subjectKana: "えいご",
  standardHours: 35,
  cs,
  units,
  labels: { intro: "Let's try!", learn: "わかったこと", practice: "たしかめよう" },
};
