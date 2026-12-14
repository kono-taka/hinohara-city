import type { Course, Unit } from "./types";
import { cs } from "./gaikoku3";

/*
 * まなびのはらっぱ 4年 外国語活動(英語)
 * 小学校学習指導要領(平成29年告示)第4章 外国語活動(cs は gaikoku3 と共有)。第4学年 35単位時間。
 * 4年では 曜日・時こく・天気・持ち物・小文字・道案内・1日の生活を扱う。会話は市の書き下ろし。
 */

const units: Unit[] = [
  {
    slug: "weather",
    no: 1,
    title: "How's the weather? 天気と あそび",
    term: 1,
    hours: 4,
    cs: ["E1b", "E2a", "E2b"],
    aim: "How's the weather? / It's sunny. / Let's play 〜. を使い、天気に合わせた遊びにさそい合う。",
    intro: [
      { t: "photo", src: "/manabi/photo/gaikoku4-weather.webp", w: 1200, h: 896, alt: "晴れた校庭で、4年生と外国の先生が空を指さして話している" },
      { t: "say", who: "hinopon", text: "今日{きょう}は晴{は}れ! 外{そと}で遊{あそ}ぼうって、英語{えいご}で言{い}ってみたいぽん。" },
      { t: "say", who: "harasensei", text: "ほうほう、まず、天気{てんき}の聞{き}き方{かた}から言{い}ってみよう。晴{は}れの日{ひ}は、何{なに}をしてあそびたいかな。" },
    ],
    learn: [
      { t: "diagram", d: { k: "steps", items: [{ text: "sunny(晴{は}れ)" }, { text: "rainy(雨{あめ})" }, { text: "cloudy(くもり)" }, { text: "snowy(雪{ゆき})" }] }, caption: "天気{てんき}の言{い}い方{かた}" },
      { t: "diagram", d: { k: "flow", items: [{ icon: "noppy", text: "How's the weather?" }, { icon: "hinopon", text: "It's sunny." }, { icon: "noppy", text: "Let's play tag!" }, { icon: "hinopon", text: "Yes, let's!" }] }, caption: "天気{てんき}を聞{き}いて、あそびにさそう会話{かいわ}" },
      { t: "key", text: "How's the weather? で天気{てんき}を聞{き}き、Let's play tag! のようにさそう。" },
    ],
    practice: [
      { q: "「雨{あめ}」は?", a: "rainy", choices: ["rainy", "sunny", "snowy"] },
      { q: "さそう言{い}い方{かた}は?", a: "Let's play.", choices: ["Let's play.", "I'm fine.", "How many?"] },
      { q: "さそわれて「いいよ」は?", a: "Yes, let's!", choices: ["Yes, let's!", "No, I'm not.", "See you."] },
    ],
    think: ["雨{あめ}の日{ひ}に、英語{えいご}でさそうならどんな遊{あそ}び?"],
    kurashi: "朝{あさ}、家族{かぞく}に How's the weather? と聞{き}いてみよう。",
    home: "天気は毎日変わる身近な話題で、英語の練習にぴったりです。",
    wake: {
      scenes: [
        { icon: "sun", text: "外国{がいこく}の友達{ともだち}と、天気{てんき}の話{はなし}であいさつする。" },
        { icon: "umbrella", text: "英語{えいご}の天気予報{てんきよほう}を見{み}てみる。" },
        { icon: "play", text: "遊{あそ}びにさそって、いっしょに楽{たの}しむ。" },
      ],
      wow: "天気{てんき}の話{はなし}は、世界中{せかいじゅう}で会話{かいわ}のきっかけになるんだ。Let's play! で、だれとでも遊{あそ}びの約束{やくそく}ができるよ。",
    },
  },
  {
    slug: "days",
    no: 2,
    title: "What day is it? 曜日",
    term: 1,
    hours: 4,
    cs: ["E1a", "E2c"],
    aim: "曜日の言い方に慣れ、What day is it? と聞いて答え合い、好きな曜日とその理由を伝える。",
    intro: [
      { t: "say", who: "noppy", face: "think", text: "英語{えいご}の曜日{ようび}、全部{ぜんぶ}言{い}えるかな?" },
      { t: "say", who: "harasensei", text: "ほうほう、月曜日{げつようび}から順番{じゅんばん}に、声{こえ}に出{だ}して言{い}ってみよう。" },
    ],
    learn: [
      { t: "diagram", d: { k: "cycle", items: [{ text: "Sunday" }, { text: "Monday" }, { text: "Tuesday" }, { text: "Wednesday" }, { text: "Thursday" }, { text: "Friday" }, { text: "Saturday" }], center: "7 days" }, caption: "曜日{ようび}はぐるっとくり返{かえ}す" },
      { t: "diagram", d: { k: "flow", items: [{ icon: "harasensei", text: "What day is it?" }, { icon: "noppy", text: "It's Monday." }] }, caption: "曜日{ようび}を聞{き}く" },
      { t: "key", text: "What day is it? と聞{き}かれたら、It's Monday. のように答{こた}える。" },
    ],
    practice: [
      { q: "「月曜日{げつようび}」は?", a: "Monday", choices: ["Monday", "Sunday", "Friday"] },
      { q: "曜日{ようび}を聞{き}く言{い}い方{かた}は?", a: "What day is it?", choices: ["What day is it?", "What time is it?", "How are you?"] },
      { q: "「土曜日{どようび}」は?", a: "Saturday", choices: ["Saturday", "Sunday", "Thursday"] },
    ],
    think: ["好{す}きな曜日{ようび}と、その理由{りゆう}を英語{えいご}と日本語{にほんご}で言{い}ってみよう。"],
    kurashi: "カレンダーを見{み}ながら、英語{えいご}で曜日{ようび}を言{い}ってみよう。",
    home: "カレンダーの英語表記(Mon, Tue…)を一緒に見ると覚えやすくなります。",
    wake: {
      scenes: [
        { icon: "school", text: "時間{じかん}わりを英語{えいご}で言{い}ってみる。" },
        { icon: "home", text: "カレンダーの英語{えいご}の曜日{ようび}を読{よ}む。" },
        { icon: "car", text: "外国{がいこく}の駅{えき}やお店{みせ}の営業日{えいぎょうび}を読{よ}む。" },
      ],
      wow: "曜日{ようび}の名前{なまえ}には、太陽{たいよう}や月{つき}、むかしの神{かみ}様{さま}の名前{なまえ}がかくれているんだ。言葉{ことば}の由来{ゆらい}を調{しら}べるのもおもしろいよ。",
    },
  },
  {
    slug: "time",
    no: 3,
    title: "What time is it? 時こく",
    term: 2,
    hours: 5,
    cs: ["E1a", "E2c", "E3c"],
    aim: "What time is it? / It's 〜. を使って時こくをたずね合い、その時こくに何をするか伝える。",
    intro: [
      { t: "photo", src: "/manabi/photo/gaikoku4-time.webp", w: 1200, h: 896, alt: "昼の部屋から、夜の国の友だちとビデオ通話をしている" },
      { t: "say", who: "noppy", face: "think", text: "外国{がいこく}の友達{ともだち}に「今{いま}何時{なんじ}?」って聞{き}きたい。" },
      { t: "say", who: "harasensei", text: "ほうほう、時計{とけい}を見{み}ながら、英語{えいご}で時{じ}こくを言{い}ってみよう。" },
    ],
    learn: [
      { t: "diagram", d: { k: "flow", items: [{ icon: "noppy", text: "What time is it?" }, { icon: "hinopon", text: "It's 7 o'clock." }, { icon: "noppy", text: "It's breakfast time!" }] }, caption: "時{じ}こくを聞{き}く" },
      { t: "p", text: "ちょうどの時{じ}こくは o'clock をつける。「おひるの時間{じかん}」は lunch time、「ねる時間{じかん}」は bed time。" },
      { t: "key", text: "What time is it? で時{じ}こくを聞{き}き、It's 7 o'clock. のように答{こた}える。" },
    ],
    practice: [
      { q: "時{じ}こくを聞{き}く言{い}い方{かた}は?", a: "What time is it?", choices: ["What time is it?", "What day is it?", "How many?"] },
      { q: "「3時{じ}」は?", a: "It's 3 o'clock.", choices: ["It's 3 o'clock.", "It's 3 days.", "I'm 3."] },
      { q: "「ねる時間{じかん}」は?", a: "bed time", choices: ["bed time", "lunch time", "play time"] },
    ],
    think: ["世界{せかい}の国{くに}では、今{いま}この時{じ}こくに何{なに}をしているかな?"],
    kurashi: "時計{とけい}を見{み}て、家族{かぞく}に英語{えいご}で時{じ}こくを伝{つた}えよう。",
    home: "世界の時差(日本が朝の時、ほかの国は夜)を話題にすると、世界への興味が広がります。",
    wake: {
      scenes: [
        { icon: "school", text: "外国{がいこく}の学校{がっこう}とオンラインでつなぐ時{じ}こくを決{き}める。" },
        { icon: "car", text: "外国{がいこく}で、電車{でんしゃ}の時{じ}こくを聞{き}く。" },
        { icon: "home", text: "時計{とけい}を見{み}て、英語{えいご}で予定{よてい}を言{い}う。" },
      ],
      wow: "日本{にほん}が朝{あさ}のとき、ほかの国{くに}では夜{よる}のことがあるんだ。時{じ}こくの英語{えいご}が分{わ}かると、世界{せかい}の時間{じかん}ともつながれるよ。",
    },
  },
  {
    slug: "have",
    no: 4,
    title: "Do you have a pen? もちもの",
    term: 2,
    hours: 5,
    cs: ["E2b", "E2c", "E1a"],
    aim: "文ぼう具の言い方に慣れ、Do you have 〜? / I have 〜. を使って持ち物をたずね合う。",
    intro: [
      { t: "photo", src: "/manabi/photo/gaikoku4-have.webp", w: 1200, h: 896, alt: "けしゴムをわすれた4年生が、となりの子に話しかけている" },
      { t: "say", who: "noppy", face: "think", text: "けしゴムをわすれちゃった。英語{えいご}でかりるには?" },
      { t: "say", who: "harasensei", text: "ほうほう、まず、持{も}っているかを聞{き}く言{い}い方{かた}を言{い}ってみよう。" },
    ],
    learn: [
      { t: "diagram", d: { k: "steps", items: [{ text: "pen(ペン)" }, { text: "pencil(えんぴつ)" }, { text: "eraser(けしゴム)" }, { text: "ruler(じょうぎ)" }] }, caption: "文{ぶん}ぼう具{ぐ}" },
      { t: "diagram", d: { k: "flow", items: [{ icon: "noppy", text: "Do you have an eraser?" }, { icon: "hinopon", text: "Yes, I do. Here you are." }, { icon: "noppy", text: "Thank you!" }] }, caption: "持{も}っているか聞{き}く" },
      { t: "key", text: "Do you have an eraser? のように持{も}っているか聞{き}き、Here you are. でわたす。" },
    ],
    practice: [
      { q: "「けしゴム」は?", a: "eraser", choices: ["eraser", "ruler", "pen"] },
      { q: "物{もの}をわたすときの言{い}い方{かた}は?", a: "Here you are.", choices: ["Here you are.", "See you.", "I'm fine."] },
      { q: "「持{も}っている?」は?", a: "Do you have?", choices: ["Do you have?", "Do you like?", "What's this?"] },
    ],
    think: ["かりたあと、どんな言葉{ことば}で返{かえ}す?"],
    kurashi: "筆箱{ふでばこ}の中身{なかみ}を、英語{えいご}で言{い}ってみよう。",
    home: "Here you are. / Thank you. のやり取りは、家庭でも使える英語です。",
    wake: {
      scenes: [
        { icon: "pencil", text: "外国{がいこく}の友達{ともだち}と、文{ぶん}ぼう具{ぐ}をかし借{か}りする。" },
        { icon: "school", text: "英語{えいご}の授業{じゅぎょう}で、持{も}ち物{もの}を聞{き}き合{あ}う。" },
        { icon: "bag", text: "旅行先{りょこうさき}のお店{みせ}で、ほしい物{もの}があるか聞{き}く。" },
      ],
      wow: "Do you have a pen? が言{い}えると、こまったときに助{たす}けを求{もと}められるんだ。お礼{れい}の Thank you! もわすれずにね。",
    },
  },
  {
    slug: "small-letters",
    no: 5,
    title: "abc 小文字",
    term: 2,
    hours: 6,
    cs: ["E1c", "EK1"],
    aim: "アルファベットの小文字の形と読み方に親しみ、大文字と小文字を結び付ける。",
    intro: [
      { t: "photo", src: "/manabi/photo/gaikoku4-small-letters.webp", w: 1200, h: 896, alt: "4年生が、指で空中に文字の形をなぞっている" },
      { t: "say", who: "noppy", face: "think", text: "大文字{だいもんじ}の「A」と小文字{こもじ}の「a」、形{かたち}がちがうね。" },
      { t: "say", who: "harasensei", text: "ほうほう、大文字{おおもじ}と小文字{こもじ}をならべて、形{かたち}をくらべてみよう。" },
    ],
    learn: [
      { t: "diagram", d: { k: "chips", parts: [{ text: "A a" }, { text: "B b" }, { text: "D d", hi: true }, { text: "G g" }] }, caption: "大文字{だいもんじ}と小文字{こもじ}" },
      { t: "p", text: "「b」と「d」は形{かたち}がにているので、まちがえやすい。「b」はおなかが右{みぎ}、「d」はおなかが左{ひだり}。" },
      { t: "key", text: "アルファベットには大文字{だいもんじ}と小文字{こもじ}がある。読{よ}み方{かた}は同{おな}じ。" },
    ],
    practice: [
      { q: "「B」の小文字{こもじ}は?", a: "b", choices: ["b", "d", "p"] },
      { q: "おなかが左{ひだり}にあるのは?", a: "d", choices: ["d", "b"] },
      { q: "大文字{だいもんじ}と小文字{こもじ}の読{よ}み方{かた}は?", a: "おなじ", choices: ["おなじ", "ちがう"] },
    ],
    think: ["町{まち}の中{なか}で、小文字{こもじ}が使{つか}われているものをさがそう。"],
    kurashi: "おかしのふくろから、小文字{こもじ}を5つさがそう。",
    home: "商品名やロゴの小文字を探すと、文字への関心が高まります。",
    wake: {
      scenes: [
        { icon: "candy", text: "おかしのふくろの英語{えいご}を読{よ}む。" },
        { icon: "school", text: "パソコンで、小文字{こもじ}と大文字{だいもんじ}を打{う}ち分{わ}ける。" },
        { icon: "book", text: "英語{えいご}の本{ほん}は、ほとんどが小文字{こもじ}。" },
      ],
      wow: "英語{えいご}の文章{ぶんしょう}のほとんどは小文字{こもじ}で書{か}かれているんだ。小文字{こもじ}が分{わ}かると、英語{えいご}の本{ほん}の世界{せかい}に近{ちか}づけるよ。",
    },
  },
  {
    slug: "school-map",
    no: 6,
    title: "Go straight. 学校を あんないしよう",
    term: 3,
    hours: 5,
    cs: ["E2a", "E3a", "E1b"],
    aim: "Go straight. / Turn right (left). / This is 〜. を使い、学校の中の好きな場所へ道案内をする。",
    intro: [
      { t: "photo", src: "/manabi/photo/gaikoku4-school-map.webp", w: 1200, h: 896, alt: "4年生が、外国から来た友だちに学校を案内している" },
      { t: "say", who: "noppy", face: "think", text: "外国{がいこく}から来{き}た友達{ともだち}を、音楽室{おんがくしつ}まで案内{あんない}したい。" },
      { t: "say", who: "harasensei", text: "ほうほう、まっすぐ、右{みぎ}、左{ひだり}。この3つが言{い}えると、案内{あんない}できるよ。言{い}ってみよう。" },
    ],
    learn: [
      { t: "diagram", d: { k: "flow", items: [{ text: "Go straight.(まっすぐ)" }, { text: "Turn right.(右{みぎ}へ)" }, { text: "Turn left.(左{ひだり}へ)" }, { text: "This is the music room.(ここが音楽室{おんがくしつ})" }] }, caption: "道案内{みちあんない}の言{い}い方{かた}" },
      { t: "key", text: "Go straight. / Turn right. / Turn left. で道案内{みちあんない}ができる。" },
      { t: "say", who: "harasensei", text: "ほうほう、指{ゆび}で方向{ほうこう}を指{さ}しながら言{い}うと、もっと伝{つた}わるよ。" },
    ],
    practice: [
      { q: "「右{みぎ}に曲{ま}がって」は?", a: "Turn right.", choices: ["Turn right.", "Turn left.", "Go straight."] },
      { q: "「まっすぐ行{い}って」は?", a: "Go straight.", choices: ["Go straight.", "Stop.", "Turn left."] },
      { q: "「ここは音楽室{おんがくしつ}です」は?", a: "This is the music room.", choices: ["This is the music room.", "I like music.", "Music is fun."] },
    ],
    think: ["学校{がっこう}で一番{いちばん}好{す}きな場所{ばしょ}を、英語{えいご}で紹介{しょうかい}しよう。"],
    kurashi: "家{いえ}の中{なか}で、家族{かぞく}を英語{えいご}で道案内{みちあんない}してみよう。",
    home: "家の中で目的地を決め、英語で道案内するゲームが楽しめます。",
    wake: {
      scenes: [
        { icon: "car", text: "外国{がいこく}から来{き}た人{ひと}に、駅{えき}への道{みち}を教{おし}える。" },
        { icon: "school", text: "転校{てんこう}してきた友達{ともだち}に、学校{がっこう}を案内{あんない}する。" },
        { icon: "home", text: "地図{ちず}アプリの英語{えいご}の道案内{みちあんない}を聞{き}く。" },
      ],
      wow: "道案内{みちあんない}ができると、町{まち}に来{き}た外国{がいこく}の人{ひと}を助{たす}けられるんだ。3つの言葉{ことば}で、たくさんの場所{ばしょ}へ案内{あんない}できるよ。",
    },
  },
  {
    slug: "my-day",
    no: 7,
    title: "This is my day. わたしの 1日",
    term: 3,
    hours: 6,
    cs: ["E3c", "E3b", "EK2"],
    aim: "I wake up at 〜. / I go to school at 〜. を使って、自分の1日の生活を時こくといっしょに発表する。",
    intro: [
      { t: "photo", src: "/manabi/photo/gaikoku4-my-day.webp", w: 1200, h: 896, alt: "朝、目を覚ましてのびをする4年生" },
      { t: "say", who: "noppy", face: "think", text: "ぼくの1日{にち}を、英語{えいご}で紹介{しょうかい}してみたい。" },
      { t: "say", who: "harasensei", text: "ほうほう、朝{あさ}起{お}きてからねるまで、何時{なんじ}に何{なに}をしているか思{おも}い出{だ}してみよう。" },
    ],
    learn: [
      { t: "diagram", d: { k: "timeline", items: [{ text: "I wake up at 6.(6時{じ}に起{お}きる)" }, { text: "I go to school at 8.(8時{じ}に学校{がっこう}へ)" }, { text: "I go home at 3.(3時{じ}に帰{かえ}る)" }, { text: "I go to bed at 9.(9時{じ}にねる)" }] }, caption: "1日{にち}の流{なが}れ" },
      { t: "key", text: "I wake up at 6. のように、することと時{じ}こくで1日{にち}の生活{せいかつ}を伝{つた}えられる。" },
    ],
    practice: [
      { q: "「起{お}きる」は?", a: "wake up", choices: ["wake up", "go to bed", "go home"] },
      { q: "「8時{じ}に学校{がっこう}へ行{い}く」は?", a: "I go to school at 8.", choices: ["I go to school at 8.", "I'm 8.", "8 school."] },
      { q: "「ねる」は?", a: "go to bed", choices: ["go to bed", "wake up"] },
    ],
    think: ["ほかの国{くに}の子{こ}どもの1日{にち}は、自分{じぶん}とどこがちがうかな?"],
    kurashi: "自分{じぶん}の1日{にち}を英語{えいご}で4文{ぶん}にして、家族{かぞく}に発表{はっぴょう}しよう。",
    home: "1日の生活を英語で言うと、生活リズムを見直すきっかけにもなります。",
    wake: {
      scenes: [
        { icon: "school", text: "外国{がいこく}の学校{がっこう}とオンラインで、1日{にち}の生活{せいかつ}をくらべる。" },
        { icon: "home", text: "家族{かぞく}に、英語{えいご}で今日{きょう}の予定{よてい}を言{い}う。" },
        { icon: "notebook", text: "英語{えいご}の日記{にっき}に、1日{にち}のことを書{か}く。" },
      ],
      wow: "1日{にち}の生活{せいかつ}をくらべると、世界{せかい}の子{こ}どものくらしのちがいと同{おな}じ所{ところ}が見{み}えてくるんだ。英語{えいご}は、世界{せかい}の友達{ともだち}を知{し}る窓{まど}だよ。",
    },
  },
];

export const gaikoku4: Course = {
  slug: "gaikoku4",
  key: "gaikoku",
  lead: "天気・曜日・時こく・持ち物・小文字・道案内・わたしの1日。英語で伝え合おう。",
  csTitle: "外国語活動 第3学年及び第4学年(第4学年)",
  grade: 4,
  subject: "外国語活動",
  subjectKana: "えいご",
  standardHours: 35,
  cs,
  units,
  labels: { intro: "Let's try!", learn: "わかったこと", practice: "たしかめよう" },
};
