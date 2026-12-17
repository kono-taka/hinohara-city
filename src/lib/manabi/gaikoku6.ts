import type { Course, Unit } from "./types";
import { cs } from "./gaikoku5";

/*
 * まなびのはらっぱ 6年 外国語(英語)
 * 小学校学習指導要領(平成29年告示)第2章 第10節 外国語 〔第5学年及び第6学年〕(cs は gaikoku5 と共有)。年間の標準授業時数は70単位時間。
 * 6年では 過去のこと(I went / I enjoyed)・日本の紹介・行きたい国・思い出・将来の夢・中学校生活・文字と音を扱う。
 */

const units: Unit[] = [
  {
    slug: "this-is-me",
    no: 1,
    title: "This is me. わたしの こと",
    toi: "自分の ことを、英語で つたえるには?",
    term: 1,
    hours: 8,
    cs: ["S2", "W1", "K2"],
    aim: "I'm good at 〇〇. / I can 〇〇. / My favorite 〇〇 is 〇〇. を使って、得意なことや好きなものをくわしく伝える自己紹介をする。",
    intro: [
      { t: "photo", src: "/manabi/photo/gaikoku6-this-is-me.webp", w: 1200, h: 896, alt: "サッカーボールを持って、自こしょうかいをする6年生" },
      { t: "say", who: "hinopon", text: "6年生{ねんせい}のしょうかいは、もっとくわしく伝{つた}えよう!" },
      { t: "say", who: "harasensei", text: "ほうほう、得意{とくい}なことと、一番{いちばん}好{す}きなもの。2つの言{い}い方{かた}を使{つか}って、自分{じぶん}を伝{つた}えてみよう。" },
    ],
    learn: [
      { t: "diagram", d: { k: "flow", items: [{ icon: "noppy", text: "Hi, I'm Noppy." }, { icon: "noppy", text: "I'm good at drawing." }, { icon: "noppy", text: "My favorite food is curry." }, { icon: "noppy", text: "I want to visit Canada." }] }, caption: "くわしい自己{じこ}紹介{しょうかい}" },
      { t: "key", text: "I'm good at 〇〇. で得意{とくい}なこと、My favorite 〇〇 is 〇〇. で一番{いちばん}好{す}きなものを伝{つた}える。" },
    ],
    practice: [
      { q: "「絵{え}をかくのが得意{とくい}」は?", a: "I'm good at drawing.", choices: ["I'm good at drawing.", "I'm drawing good.", "I good drawing."] },
      { q: "「一番{いちばん}好{す}きな食{た}べ物{もの}はカレー」は?", a: "My favorite food is curry.", choices: ["My favorite food is curry.", "I food curry.", "Curry is me."] },
    ],
    think: ["相手{あいて}が質問{しつもん}したくなる自己{じこ}紹介{しょうかい}にするには?"],
    kurashi: "得意{とくい}なことを英語{えいご}で1文{ぶん}書{か}いて、家族{かぞく}に読{よ}んで聞{き}かせよう。",
    home: "子どもの得意なことを一緒に英語で言ってみると、自信にもつながります。",
    teach: {
      flow: [
        "大人が I'm good at 〇〇. My favorite 〇〇 is 〇〇. と自己紹介をして見せ、何を言ったかを推測させます。",
        "I'm good at 〇〇. で得意なことを言う練習をします。動作を表す言葉は drawing のように -ing の形で聞いてまねます。",
        "My favorite 〇〇 is 〇〇. で一番好きなものを加え、ペアで伝え合います。",
        "友だちの自己紹介を聞き、聞き取ったことを1つ伝え返します。",
        "言えるようになった文を、例文を見ながら書き写します。",
      ],
      stuck: [
        ["I'm good at の後に何を入れればよいかわからない", "soccer・cooking・drawing など、よく使う言葉の絵カードから選ばせます。"],
        ["My favorite の後の言葉(food・color など)をぬかす", "「何の一番?」を先に日本語で決め、食べ物なら food と1つずつ当てはめます。"],
      ],
    },
    wake: {
      scenes: [
        { photo: "/manabi/photo/wake-gaikoku6-this-is-me-1.webp", icon: "school", text: "中学校{ちゅうがっこう}の最初{さいしょ}の授業{じゅぎょう}で自己{じこ}紹介{しょうかい}する。" },
        { icon: "star", text: "海外{かいがい}の子{こ}とオンラインで交流{こうりゅう}する。" },
        { icon: "hands", text: "得意{とくい}なことを伝{つた}えて、仲間{なかま}を見{み}つける。" },
      ],
      wow: "得意{とくい}なことを伝{つた}えると、相手{あいて}はあなたのことを覚{おぼ}えて、話{はな}しかけたくなるんだ。",
    },
  },
  {
    slug: "welcome-japan",
    no: 2,
    title: "Welcome to Japan. 日本を しょうかい",
    toi: "日本の よさを、英語で つたえるには?",
    term: 1,
    hours: 8,
    cs: ["S2", "K2", "R1"],
    aim: "In spring, we have 〇〇. / You can 〇〇. / It's 〇〇. を使い、日本の季節の行事や食べ物を外国の人にしょうかいする。",
    intro: [
      { t: "photo", src: "/manabi/photo/gaikoku6-welcome-japan.webp", w: 1200, h: 896, alt: "さくらの下で、6年生が外国の旅行者に話している" },
      { t: "say", who: "noppy", face: "think", text: "外国{がいこく}の人{ひと}に、日本{にほん}のよさをどう伝{つた}えたらいい?" },
      { t: "say", who: "harasensei", text: "ほうほう、季節{きせつ}の行事{ぎょうじ}と、そこでできることを考{かんが}えてみよう。" },
    ],
    learn: [
      { t: "diagram", d: { k: "list", items: [{ text: "In spring, we have hanami.(春{はる}はお花見{はなみ}があります)" }, { text: "You can see cherry blossoms.(さくらが見{み}られます)" }, { text: "You can eat dango. It's sweet.(だんごが食{た}べられます。あまいです)" }] }, caption: "季節{きせつ}の行事{ぎょうじ}のしょうかい" },
      { t: "key", text: "In 季節{きせつ}, we have 行事{ぎょうじ}. / You can 〇〇. で、日本{にほん}の行事{ぎょうじ}をしょうかいできる。" },
    ],
    practice: [
      { q: "「春{はる}には お花見{はなみ}が あります」は?", a: "In spring, we have hanami.", choices: ["In spring, we have hanami.", "Spring is have hanami.", "We spring hanami."] },
      { q: "「あまい」は?", a: "sweet", choices: ["sweet", "salty", "spicy"] },
    ],
    think: ["外国{がいこく}の人{ひと}に一番{いちばん}知{し}ってほしい日本{にほん}の行事{ぎょうじ}は?"],
    kurashi: "日本{にほん}の季節{きせつ}の行事{ぎょうじ}を1つ選{えら}び、英語{えいご}で3文{ぶん}でしょうかいしよう。",
    home: "季節の行事の時に、英語でどう紹介するか一緒に考えてみてください。",
    teach: {
      flow: [
        "「外国の人に、日本のよさをどう伝える?」と聞き、季節の行事を日本語で出させます。",
        "In spring, we have hanami. のように、季節と行事を言う形を聞いてまねます。",
        "You can 〇〇. でできること、It's 〇〇. で感想や様子を加えます。",
        "1つの季節を選んで紹介文を組み立て、発表し合います。",
      ],
      stuck: [
        ["行事の名前を英語にしようとして止まる", "hanami や dango のように、日本語の名前のまま伝えてよいことを示し、You can 〇〇. で説明を加えさせます。"],
        ["sweet・salty・spicy などの感想の言葉が出てこない", "食べ物の絵と一緒に味を表す言葉を聞いてまね、使う言葉を2つか3つにしぼります。"],
      ],
    },
    wake: {
      scenes: [
        { photo: "/manabi/photo/wake-gaikoku6-welcome-japan-1.webp", icon: "star", text: "日本{にほん}に来{き}た観光客{かんこうきゃく}に、祭{まつ}りをしょうかいする。" },
        { icon: "flower", text: "お花見{はなみ}を英語{えいご}で説明{せつめい}する。" },
        { icon: "school", text: "姉妹{しまい}校{こう}に、日本{にほん}の行事{ぎょうじ}のビデオを送{おく}る。" },
      ],
      wow: "日本{にほん}のことを英語{えいご}で話{はな}そうとすると、自分{じぶん}の国{くに}のことをよく知{し}らないと気{き}づくんだ。英語{えいご}は、自分{じぶん}の国{くに}を見直{みなお}す窓{まど}にもなるよ。",
    },
  },
  {
    slug: "summer-vacation",
    no: 3,
    title: "My summer vacation. 夏休みの 思い出",
    toi: "夏休みの 思い出、英語で 話せる?",
    term: 1,
    hours: 8,
    cs: ["S2", "L1", "K1"],
    aim: "I went to 〇〇. / I enjoyed 〇〇. / I ate 〇〇. / It was 〇〇. を使い、過去にしたことと感想を伝える。",
    intro: [
      { t: "photo", src: "/manabi/photo/gaikoku6-summer-vacation.webp", w: 1200, h: 896, alt: "夏の海辺で遊ぶ6年生と家族" },
      { t: "say", who: "noppy", face: "think", text: "「海{うみ}に行{い}った」みたいに、前{まえ}のことは英語{えいご}でどう言{い}うの?" },
      { t: "say", who: "harasensei", text: "ほうほう、前{まえ}のことを言{い}うときは、言葉{ことば}の形{かたち}が変{か}わるんだ。見{み}てみよう。" },
    ],
    learn: [
      { t: "diagram", d: { k: "compare", a: { title: "今{いま}のこと", text: "I go to the sea. / I eat watermelon." }, b: { title: "前{まえ}のこと", text: "I went to the sea. / I ate watermelon." } }, caption: "過去{かこ}の言{い}い方{かた}" },
      { t: "diagram", d: { k: "flow", items: [{ text: "I went to the sea." }, { text: "I enjoyed swimming." }, { text: "I ate shaved ice." }, { text: "It was fun." }] }, caption: "夏休{なつやす}みの思{おも}い出{で}の伝{つた}え方{かた}" },
      { t: "key", text: "前{まえ}のことは、go → went、eat → ate、enjoy → enjoyed のように形{かたち}が変{か}わる。" },
    ],
    practice: [
      { q: "「海{うみ}に 行{い}った」は?", a: "I went to the sea.", choices: ["I went to the sea.", "I go to the sea.", "I going to the sea."] },
      { q: "「楽{たの}しかった」は?", a: "It was fun.", choices: ["It was fun.", "It is fun.", "It fun."] },
      { q: "eat の過去{かこ}の形{かたち}は?", a: "ate", choices: ["ate", "eated", "eat"] },
    ],
    think: ["夏休{なつやす}みの思{おも}い出{で}で、一番{いちばん}伝{つた}えたいことは?"],
    kurashi: "週末{しゅうまつ}にしたことを、英語{えいご}で3文{ぶん}で家族{かぞく}に話{はな}そう。",
    home: "週末の出来事を英語で話す習慣をつけると、過去の言い方が自然に身につきます。",
    teach: {
      flow: [
        "大人が I went to the sea. It was fun. と夏休みの話をして見せ、何をしたかを推測させます。",
        "go → went、eat → ate のように、前のことを言うときは形が変わることを、今の文と並べて聞かせます。",
        "I went to 〇〇. / I enjoyed 〇〇. / I ate 〇〇. を1つずつ練習します。",
        "It was 〇〇. で感想を加え、夏休みの思い出をペアで伝え合います。",
      ],
      stuck: [
        ["過去の形をすべて -ed にしてしまう(eated など)", "この単元で使う went・ate・saw だけを絵カードで覚え、きまりを広げすぎないようにします。"],
        ["It is fun. と今の形で言ってしまう", "「前のことは was」と1つにしぼり、思い出を言うときの合言葉にします。"],
      ],
    },
    wake: {
      scenes: [
        { photo: "/manabi/photo/wake-gaikoku6-summer-vacation-1.webp", icon: "water", text: "休{やす}みの思{おも}い出{で}を、英語{えいご}の日記{にっき}に書{か}く。" },
        { icon: "star", text: "外国{がいこく}の友{とも}だちに、旅行{りょこう}の話{はなし}をする。" },
        { icon: "school", text: "ALTの先生{せんせい}に、週末{しゅうまつ}のことを話{はな}す。" },
      ],
      wow: "過去{かこ}のことを話{はな}せると、自分{じぶん}の体験{たいけん}を相手{あいて}と分{わ}かち合{あ}えるんだ。会話{かいわ}がぐっと広{ひろ}がるよ。",
    },
  },
  {
    slug: "go-abroad",
    no: 4,
    title: "Where do you want to go? 行きたい 国",
    toi: "行きたい 国と その わけを、英語で 言える?",
    term: 2,
    hours: 8,
    cs: ["S1", "S2", "R1"],
    aim: "I want to go to 〇〇. / You can see 〇〇. / You can eat 〇〇. を使い、行きたい国とその理由を伝え合う。",
    intro: [
      { t: "photo", src: "/manabi/photo/gaikoku6-go-abroad.webp", w: 1200, h: 896, alt: "世界の名所の写真カードを見て話す6年生" },
      { t: "say", who: "noppy", face: "think", text: "世界{せかい}の国{くに}で、どこに行{い}ってみたい?" },
      { t: "say", who: "harasensei", text: "ほうほう、行{い}きたい国{くに}と、その理由{りゆう}を考{かんが}えてみよう。" },
    ],
    learn: [
      { t: "diagram", d: { k: "flow", items: [{ icon: "noppy", text: "Where do you want to go?" }, { icon: "hinopon", text: "I want to go to Italy." }, { icon: "hinopon", text: "You can eat pizza." }, { icon: "noppy", text: "Sounds nice!" }] }, caption: "行{い}きたい国{くに}を伝{つた}え合{あ}う" },
      { t: "key", text: "I want to go to 国{くに}. のあとに、You can 〇〇. で理由{りゆう}を伝{つた}える。" },
    ],
    practice: [
      { q: "「イタリアに 行{い}きたい」は?", a: "I want to go to Italy.", choices: ["I want to go to Italy.", "I went to Italy.", "I can go Italy."] },
      { q: "相手{あいて}の話{はなし}に「いいね!」と返{かえ}すのは?", a: "Sounds nice!", choices: ["Sounds nice!", "I'm sorry.", "See you."] },
    ],
    think: ["行{い}きたい国{くに}について調{しら}べて、意外{いがい}だったことは?"],
    kurashi: "行{い}きたい国{くに}の有名{ゆうめい}な物{もの}を3つ調{しら}べて、英語{えいご}で言{い}おう。",
    home: "地図帳や地球儀を見ながら、行きたい国を英語で話し合ってみてください。",
    teach: {
      flow: [
        "世界地図を見せ、「どこに行ってみたい?」と聞きます。",
        "Where do you want to go? / I want to go to 〇〇. のやりとりを聞いてまねます。",
        "You can see 〇〇. / You can eat 〇〇. で、その国に行きたい理由を加えます。",
        "ペアで聞き合い、Sounds nice! などで反応を返します。",
      ],
      stuck: [
        ["行きたい理由が思いつかない", "国の写真や資料を見せ、見たい物・食べたい物を1つ選ばせます。"],
        ["I went to と I want to を混同する", "「行きたい」は want、「行った」は went と、カードを並べて声に出して比べます。"],
      ],
    },
    wake: {
      scenes: [
        { photo: "/manabi/photo/wake-gaikoku6-go-abroad-1.webp", icon: "star", text: "海外旅行{かいがいりょこう}の計画{けいかく}を立{た}てる。" },
        { icon: "book", text: "世界{せかい}の国{くに}の本{ほん}を読{よ}む。" },
        { icon: "school", text: "修学旅行{しゅうがくりょこう}で、外国{がいこく}の観光客{かんこうきゃく}と話{はな}す。" },
      ],
      wow: "行{い}きたい国{くに}を調{しら}べると、世界地図{せかいちず}が自分{じぶん}ごとになるんだ。いつか本当{ほんとう}に行{い}ける日{ひ}が来{く}るよ。",
    },
  },
  {
    slug: "best-memory",
    no: 5,
    title: "My best memory. 小学校の 思い出",
    toi: "小学校の 一番の 思い出は?",
    term: 2,
    hours: 8,
    cs: ["S2", "W1", "K1"],
    aim: "My best memory is 〇〇. / I 〇〇. / It was 〇〇. を使い、小学校の一番の思い出を発表し、例を見ながら英語で書く。",
    intro: [
      { t: "photo", src: "/manabi/photo/gaikoku6-best-memory.webp", w: 1200, h: 896, alt: "さくらの木の下で、かたを組んで笑う6年生" },
      { t: "say", who: "noppy", face: "think", text: "6年間{ねんかん}の一番{いちばん}の思{おも}い出{で}、英語{えいご}で言{い}えるかな?" },
      { t: "say", who: "harasensei", text: "ほうほう、6年間{ねんかん}をふり返{かえ}って、一番{いちばん}の思{おも}い出{で}を1つ選{えら}んでみよう。" },
    ],
    learn: [
      { t: "diagram", d: { k: "flow", items: [{ text: "My best memory is our school trip." }, { text: "We went to Kyoto." }, { text: "We saw old temples." }, { text: "It was exciting." }] }, caption: "思{おも}い出{で}の発表{はっぴょう}の組{く}み立{た}て" },
      { t: "p", text: "書{か}くときは、例文{れいぶん}の一部{いちぶ}を自分{じぶん}のことに入{い}れかえて書{か}き写{うつ}す。単語{たんご}と単語{たんご}の間{あいだ}をあけ、文{ぶん}の終{お}わりにピリオドを打{う}つ。" },
      { t: "key", text: "My best memory is 〇〇. で始{はじ}め、したことと感想{かんそう}を続{つづ}ける。" },
    ],
    practice: [
      { q: "「一番{いちばん}の思{おも}い出{で}は 修学旅行{しゅうがくりょこう}」は?", a: "My best memory is our school trip.", choices: ["My best memory is our school trip.", "My memory best our school trip.", "I best memory school trip."] },
      { q: "「わくわくした」は?", a: "It was exciting.", choices: ["It was exciting.", "It was sleepy.", "It was cold."] },
    ],
    think: ["友{とも}だちの思{おも}い出{で}を聞{き}いて、同{おな}じ気持{きも}ちになったことはある?"],
    kurashi: "一番{いちばん}の思{おも}い出{で}を英語{えいご}で書{か}き、家族{かぞく}に読{よ}んで聞{き}かせよう。",
    home: "子どもの英語の発表を聞き、思い出話を一緒にふり返ってみてください。",
    teach: {
      flow: [
        "「6年間の一番の思い出は何?」と聞き、日本語で1つ選ばせます。",
        "My best memory is 〇〇. の後に、We went to 〇〇. / We saw 〇〇. などのしたこと、It was 〇〇. の感想を続ける組み立てを聞いてまねます。",
        "自分の思い出に当てはめて話す練習をし、発表します。",
        "例文の一部を自分のことに入れかえて書き写します。単語の間をあけ、ピリオドを打ちます。",
      ],
      stuck: [
        ["言いたいことが多く、英語にしきれない", "したことは1つ、感想は1つと決め、3文にまとめさせます。"],
        ["書くときに、例文の入れかえる所がわからない", "入れかえる所に下線を引いた例文を用意し、そこだけを自分の言葉にします。"],
      ],
    },
    wake: {
      scenes: [
        { icon: "school", text: "卒業{そつぎょう}の前{まえ}に、思{おも}い出{で}を発表{はっぴょう}する。" },
        { icon: "notebook", text: "英語{えいご}で、思{おも}い出{で}のアルバムを作{つく}る。" },
        { icon: "star", text: "外国{がいこく}の友{とも}だちに、学校{がっこう}生活{せいかつ}をしょうかいする。" },
      ],
      wow: "思{おも}い出{で}を言葉{ことば}にすると、その時{とき}の気持{きも}ちがもう一度{いちど}よみがえるんだ。",
    },
  },
  {
    slug: "my-dream",
    no: 6,
    title: "What do you want to be? しょう来の ゆめ",
    toi: "しょう来、何に なりたい?",
    term: 3,
    hours: 8,
    cs: ["S2", "S1", "W1"],
    aim: "I want to be 〇〇. / I like 〇〇. / I'm good at 〇〇. を使い、将来の夢とその理由を伝え合う。",
    intro: [
      { t: "photo", src: "/manabi/photo/gaikoku6-my-dream.webp", w: 1200, h: 896, alt: "星空を見上げて、将来の夢を思いうかべる6年生" },
      { t: "say", who: "noppy", face: "think", text: "将来{しょうらい}の夢{ゆめ}、まだはっきり決{き}まっていないんだけど…。" },
      { t: "say", who: "harasensei", text: "ほうほう、決{き}まっていなくても大丈夫{だいじょうぶ}。今{いま}「してみたいこと」を考{かんが}えてみよう。" },
    ],
    learn: [
      { t: "diagram", d: { k: "flow", items: [{ text: "I want to be a vet.(じゅう医{い}になりたい)" }, { text: "I like animals.(動物{どうぶつ}が好{す}き)" }, { text: "I want to help sick animals.(病気{びょうき}の動物{どうぶつ}を助{たす}けたい)" }] }, caption: "夢{ゆめ}と理由{りゆう}の伝{つた}え方{かた}" },
      { t: "p", text: "夢{ゆめ}が決{き}まっていなくても、I want to 〇〇. で「したいこと」を伝{つた}えればよい。" },
      { t: "key", text: "I want to be 〇〇. で夢{ゆめ}、I like 〇〇. などで理由{りゆう}を伝{つた}える。" },
      { t: "say", who: "harasensei", text: "ほうほう、夢{ゆめ}は変{か}わっていいんだ。今{いま}の「好{す}き」が、未来{みらい}への手{て}がかりだよ。" },
    ],
    practice: [
      { q: "「じゅう医{い}に なりたい」は?", a: "I want to be a vet.", choices: ["I want to be a vet.", "I want to go a vet.", "I am want a vet."] },
      { q: "夢{ゆめ}の理由{りゆう}を伝{つた}える文{ぶん}は?", a: "I like animals.", choices: ["I like animals.", "I went to the zoo.", "Goodbye."] },
    ],
    think: ["自分{じぶん}の「好{す}き」や「得意{とくい}」から、つながる仕事{しごと}は?"],
    kurashi: "家族{かぞく}の仕事{しごと}を英語{えいご}で言{い}ってみよう。",
    home: "家族の仕事について話すと、子どもが将来を考える手がかりになります。",
    teach: {
      flow: [
        "「将来の夢、まだ決まっていなくても大丈夫」と伝え、今してみたいことを考えさせます。",
        "I want to be 〇〇. で夢を言う形を、職業の絵カードと一緒に聞いてまねます。",
        "I like 〇〇. / I'm good at 〇〇. で理由を加えます。",
        "ペアで夢と理由を伝え合い、聞き取ったことを紹介します。",
      ],
      stuck: [
        ["夢が決まっていなくて話せない", "I want to 〇〇. で「したいこと」を言えばよいことを示し、職業名にこだわらせません。"],
        ["職業の英語がわからない", "よく出る職業の絵カードを用意し、ないものは大人が英語を教えて、まねて言わせます。"],
      ],
    },
    wake: {
      scenes: [
        { photo: "/manabi/photo/wake-gaikoku6-my-dream-1.webp", icon: "parent", text: "家族{かぞく}の仕事{しごと}について話{はなし}を聞{き}く。" },
        { icon: "star", text: "将来{しょうらい}の夢{ゆめ}を、英語{えいご}でスピーチする。" },
        { icon: "school", text: "職業{しょくぎょう}体験{たいけん}で、その仕事{しごと}につきたい理由{りゆう}を伝{つた}える。" },
      ],
      wow: "英語{えいご}を使{つか}う仕事{しごと}は、世界中{せかいじゅう}にあるんだ。英語{えいご}は、夢{ゆめ}の選択肢{せんたくし}を広{ひろ}げてくれるよ。",
    },
  },
  {
    slug: "junior-high",
    no: 7,
    title: "I want to join the 〇〇 club. 中学校で",
    toi: "中学校で、何を したい?",
    term: 3,
    hours: 6,
    cs: ["S1", "L1", "K2"],
    aim: "I want to join the 〇〇 club. / I want to study 〇〇 hard. を使い、中学校でがんばりたいことを伝え合う。",
    intro: [
      { t: "photo", src: "/manabi/photo/gaikoku6-junior-high.webp", w: 1200, h: 896, alt: "6年生が、中学校の部活動を見学している" },
      { t: "say", who: "noppy", face: "think", text: "中学校{ちゅうがっこう}で入{はい}りたい部活{ぶかつ}、もう決{き}めた?" },
      { t: "say", who: "harasensei", text: "ほうほう、中学校{ちゅうがっこう}の部活{ぶかつ}には、どんなものがあるかな。入{はい}りたい部活{ぶかつ}を英語{えいご}で言{い}ってみよう。" },
    ],
    learn: [
      { t: "diagram", d: { k: "flow", items: [{ icon: "noppy", text: "What club do you want to join?" }, { icon: "hinopon", text: "I want to join the brass band." }, { icon: "noppy", text: "I want to study English hard." }] }, caption: "中学校{ちゅうがっこう}でしたいこと" },
      { t: "key", text: "I want to join the 〇〇 club. で入{はい}りたい部活{ぶかつ}を伝{つた}える。" },
    ],
    practice: [
      { q: "「吹奏楽部{すいそうがくぶ}に 入{はい}りたい」は?", a: "I want to join the brass band.", choices: ["I want to join the brass band.", "I join want the brass band.", "The brass band is join."] },
      { q: "「一生{いっしょう}けんめい勉強{べんきょう}したい」は?", a: "I want to study hard.", choices: ["I want to study hard.", "I study want.", "Hard study I."] },
    ],
    think: ["中学校{ちゅうがっこう}で一番{いちばん}楽{たの}しみなことは何{なん}?"],
    kurashi: "中学校{ちゅうがっこう}でがんばりたいことを、英語{えいご}で2文{ぶん}書{か}こう。",
    home: "中学校への期待や不安を話す時間をつくると、安心して進学を迎えられます。",
    teach: {
      flow: [
        "「中学校で入りたい部活は?」と聞き、部活の絵カードを見せます。",
        "What club do you want to join? / I want to join the 〇〇 club. を聞いてまねます。",
        "I want to study 〇〇 hard. で、がんばりたい教科も加えます。",
        "ペアで聞き合い、中学校でしたいことを発表します。",
      ],
      stuck: [
        ["部活の英語の名前がわからない", "brass band・tennis team などよく出る名前を絵カードで示し、まねて言わせます。"],
        ["I join want のように語順がくずれる", "I want to join まで手拍子に合わせて言い、そのあとに部活名を入れる練習をします。"],
      ],
    },
    wake: {
      scenes: [
        { photo: "/manabi/photo/wake-gaikoku6-junior-high-1.webp", icon: "school", text: "中学校{ちゅうがっこう}の部活動{ぶかつどう}を見学{けんがく}する。" },
        { icon: "ball", text: "新{あたら}しいスポーツにちょうせんする。" },
        { icon: "note", text: "吹奏楽{すいそうがく}部{ぶ}で楽器{がっき}を始{はじ}める。" },
      ],
      wow: "中学校{ちゅうがっこう}では英語{えいご}の授業{じゅぎょう}がもっと広{ひろ}がるんだ。小学校{しょうがっこう}で身{み}につけた「伝{つた}えたい気持{きも}ち」が一番{いちばん}の土台{どだい}だよ。",
    },
  },
  {
    slug: "phonics",
    no: 8,
    title: "文字と 音の きまり",
    toi: "文字の 名前と 音は、なぜ ちがう?",
    term: 3,
    hours: 8,
    cs: ["R1", "K1", "W1"],
    aim: "アルファベットの文字には名前と音があることに気づき、c-a-t のように音をつなげて、簡単な単語を読む。",
    intro: [
      { t: "photo", src: "/manabi/photo/gaikoku6-phonics.webp", w: 1200, h: 896, alt: "外国の先生がねこの絵のカードを見せ、6年生が音を言っている" },
      { t: "say", who: "noppy", face: "think", text: "「a」は「エイ」なのに、「cat」では「ア」みたいに聞{き}こえるのはなぜ?" },
      { t: "say", who: "harasensei", text: "ほうほう、文字{もじ}には、名前{なまえ}と音{おと}があるんだ。音{おと}のほうを聞{き}いてみよう。" },
    ],
    learn: [
      { t: "diagram", d: { k: "compare", a: { title: "文字{もじ}の名前{なまえ}", text: "A(エイ)・B(ビー)・C(スィー)" }, b: { title: "文字{もじ}の音{おと}", text: "a(ア)・b(ブ)・c(ク)" } }, caption: "名前{なまえ}と音{おと}" },
      { t: "diagram", d: { k: "flow", items: [{ text: "c(ク)" }, { text: "a(ア)" }, { text: "t(トゥ)" }, { text: "cat(キャット)" }] }, caption: "音{おと}をつなげて読{よ}む" },
      { t: "key", text: "文字{もじ}の音{おと}をつなげると、知{し}らない単語{たんご}も読{よ}めることがある。" },
    ],
    practice: [
      { q: "c-a-t をつなげると?", a: "cat", choices: ["cat", "car", "cut"] },
      { q: "「b」の音{おと}は?", a: "ブ", choices: ["ブ", "ビー", "ド"] },
      { q: "d-o-g をつなげると?", a: "dog", choices: ["dog", "big", "dig"] },
    ],
    think: ["身{み}の回{まわ}りの英語{えいご}の看板{かんばん}を、音{おと}をつなげて読{よ}んでみよう。"],
    kurashi: "家{いえ}にある英語{えいご}の文字{もじ}を見{み}つけて、音{おと}で読{よ}んでみよう。",
    home: "商品のパッケージなどの英単語を、音をつなげて一緒に読んでみてください。",
    teach: {
      flow: [
        "「a はエイなのに、cat ではアに聞こえるのはなぜ?」と聞きます。",
        "文字には名前(エイ・ビー)と音(ア・ブ)があることを、数文字ずつ聞き比べます。",
        "c・a・t の音を1つずつ言い、だんだん速くつなげて cat と読みます。",
        "dog・big など、3文字の単語を音をつなげて読む練習をします。",
      ],
      stuck: [
        ["文字の名前と音を混ぜて読む", "名前は大文字のカード、音は小文字のカードと分けて見せ、今はどちらを言うかをはっきりさせます。"],
        ["音に母音をつけすぎる(ブ→ブー)", "大人が短く切った音を聞かせ、口の形をまねさせます。"],
        ["すべての単語がこのきまりで読めると考える", "音をつなげて読める単語もある、という手がかりとして伝え、読めない単語は聞いて覚えればよいと伝えます。"],
      ],
    },
    wake: {
      scenes: [
        { photo: "/manabi/photo/wake-gaikoku6-phonics-1.webp", icon: "book", text: "英語{えいご}の絵本{えほん}を、自分{じぶん}で読{よ}む。" },
        { icon: "home", text: "商品{しょうひん}の英語{えいご}の名前{なまえ}を読{よ}む。" },
        { icon: "school", text: "中学校{ちゅうがっこう}の教科書{きょうかしょ}を読{よ}む準備{じゅんび}をする。" },
      ],
      wow: "音{おと}のきまりが分{わ}かると、英語{えいご}を自分{じぶん}で読{よ}めるようになるんだ。読{よ}める単語{たんご}がふえると、世界{せかい}が広{ひろ}がるよ。",
    },
  },
];

export const gaikoku6: Course = {
  slug: "gaikoku6",
  key: "gaikoku",
  lead: "わたしのこと・日本のしょうかい・夏休みの思い出・行きたい国・小学校の思い出・将来の夢・中学校・文字と音。",
  csTitle: "外国語 第5学年及び第6学年(第6学年)",
  grade: 6,
  subject: "外国語",
  subjectKana: "えいご",
  standardHours: 70,
  cs,
  units,
  labels: { intro: "Let's try!", learn: "まなぼう", practice: "たしかめよう" },
};
