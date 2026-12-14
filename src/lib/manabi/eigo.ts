import type { IllustName } from "@/components/manabi/Illust";

/*
 * まなびのはらっぱ「えいごで はなそう」(英会話の 場面練習)。
 * 指導要領の 外国語(3〜6年 gaikoku3〜6)は そのまま 土台に し、その 上に 足す 市独自の 学び。
 * ねらいは「その場で、人と 向き合って 英語を 口に 出せる」こと(2026-12 たか)。
 *
 * 1つの 場面で 新しく 教える 言い方は 1つだけ(point)。前の 場面で 習った 言い方は 使って よい。
 * 1場面は 3つの ばめん: きく(お手本の 会話)→ いってみよう(まねして 言う)→ はなそう(相手と 自由に 話す)。
 * 「はなそう」は、市の サーバーに AI(Claude)が つながって いれば AI と、つながって いなければ 台本(free.steps)で 話す。
 *
 * 文の 書き方は meyasu に あわせる: 1・2年(meyasu <= 2)は 分かち書き、3年からは ふつうに 書く。
 * 英語の 文字は 1・2年の 場面では はじめは かくし(耳と 口で まなぶ)、ボタンで 出せる。
 */

export type EigoLine = { who: "you" | "me"; en: string; ja: string };

export type EigoScene = {
  slug: string;
  /** 子ども向けの 題(ひらがな) */
  title: string;
  /** 英語の 題(この 場面で 言えるように なる 言い方) */
  en: string;
  /** 何年生ごろから(目安) */
  meyasu: number;
  icon: IllustName;
  /** どこで(子ども向け) */
  place: string;
  /** 相手 */
  partner: {
    name: string;
    who: IllustName;
    /** 子ども向けの 説明 */
    role: string;
    /** AI に わたす 役の 説明(英語) */
    brief: string;
  };
  /** この 場面で 新しく 言えるように なる 言い方(1つ) */
  point: { en: string; ja: string };
  /** はじめの ひとこと(こんな とき こまるよね) */
  hook: string;
  /** お手本の 会話 */
  model: EigoLine[];
  /** はなそうの めあて(子ども向け) */
  goal: string;
  free: {
    /** AI に わたす めあて(英語) */
    aim: string;
    /** 相手の さいしょの ひとこと */
    open: { en: string; ja: string; replies: string[] };
    /** 台本(AI が つかえない とき)。相手の ことばと、子どもが 言える こたえ */
    steps: { en: string; ja: string; replies: string[] }[];
    /** さいごの ひとこと */
    end: { en: string; ja: string };
  };
  /** おうちのかた・先生へ */
  home: string;
};

const EMMA = {
  name: "Emma",
  who: "girl" as const,
  role: "日野原{ひのはら}小学校{しょうがっこう}に 来{き}て いる 英語{えいご}の 先生{せんせい}",
  brief: "Emma, a friendly English teacher (ALT) visiting an elementary school in Hinohara City, Japan",
};

export const EIGO: EigoScene[] = [
  {
    slug: "hello",
    title: "あいさつ",
    en: "Hello!",
    meyasu: 1,
    icon: "hands",
    place: "学校{がっこう}の ろうかで",
    partner: EMMA,
    point: { en: "Hello!", ja: "こんにちは" },
    hook: "ろうかで 英語{えいご}の 先生{せんせい}に 会{あ}ったよ。なんて 言{い}えば いいかな。",
    model: [
      { who: "you", en: "Hello!", ja: "こんにちは!" },
      { who: "me", en: "Hello!", ja: "こんにちは!" },
      { who: "you", en: "See you!", ja: "またね!" },
      { who: "me", en: "See you!", ja: "またね!" },
    ],
    goal: "Emma 先生{せんせい}に、えがおで Hello! と 言{い}おう。",
    free: {
      aim: "Greet each other with 'Hello!' and say goodbye with 'See you!'. Nothing else is needed.",
      open: { en: "Hello!", ja: "こんにちは!", replies: ["Hello!", "Hi!"] },
      steps: [{ en: "Nice to see you! See you!", ja: "あえて うれしいな! またね!", replies: ["See you!", "Bye!"] }],
      end: { en: "Bye-bye!", ja: "ばいばい!" },
    },
    home: "最初は意味より音です。目を見て、笑顔で、相手より少し大きな声で言えたら十分です。",
  },
  {
    slug: "namae",
    title: "なまえを つたえる",
    en: "I'm ...",
    meyasu: 1,
    icon: "boy",
    place: "はじめて 会{あ}った 人{ひと}と",
    partner: EMMA,
    point: { en: "I'm ...", ja: "わたしは …です" },
    hook: "はじめて 会{あ}った 人{ひと}に、じぶんの 名前{なまえ}を おしえたいね。",
    model: [
      { who: "you", en: "Hello! I'm Emma.", ja: "こんにちは! わたしは エマです。" },
      { who: "me", en: "Hello! I'm Hinopon.", ja: "こんにちは! ぼくは ひのぽんです。" },
      { who: "you", en: "Nice to meet you, Hinopon!", ja: "よろしくね、ひのぽん!" },
    ],
    goal: "Hello! I'm のあとに、じぶんの 名前{なまえ}を 言{い}おう。 よびなでも いいよ。",
    free: {
      aim: "The child says 'I'm (name).' A first name or nickname is fine. Reply 'Nice to meet you, (name)!' and nothing more personal.",
      open: { en: "Hello! I'm Emma.", ja: "こんにちは! わたしは エマです。", replies: ["Hello! I'm Hinopon.", "Hi! I'm Noppy."] },
      steps: [{ en: "Nice to meet you!", ja: "よろしくね!", replies: ["Nice to meet you, too!", "Thank you!"] }],
      end: { en: "See you!", ja: "またね!" },
    },
    home: "名前は、本名でもニックネームでもかまいません。AIとの会話でも名字や学校名は求めません。",
  },
  {
    slug: "arigatou",
    title: "ありがとう",
    en: "Thank you.",
    meyasu: 1,
    icon: "pencil",
    place: "えんぴつを おとした とき",
    partner: EMMA,
    point: { en: "Thank you.", ja: "ありがとう" },
    hook: "おとした えんぴつを、先生{せんせい}が ひろって くれたよ。",
    model: [
      { who: "you", en: "Here you are.", ja: "はい、どうぞ。" },
      { who: "me", en: "Thank you!", ja: "ありがとう!" },
      { who: "you", en: "You're welcome.", ja: "どういたしまして。" },
    ],
    goal: "なにかを もらったら、Thank you! と 言{い}おう。",
    free: {
      aim: "Hand the child something small (a pencil, an eraser, a sticker) with 'Here you are.' so the child can say 'Thank you.' Reply 'You're welcome.'",
      open: { en: "Oh, your pencil! Here you are.", ja: "あ、きみの えんぴつだね! はい、どうぞ。", replies: ["Thank you!", "Thank you very much!"] },
      steps: [{ en: "You're welcome! And here is a sticker for you.", ja: "どういたしまして! それと、シールを どうぞ。", replies: ["Thank you!", "Wow! Thank you!"] }],
      end: { en: "You're welcome. See you!", ja: "どういたしまして。またね!" },
    },
    home: "「ありがとう」は世界のどこでも通じる一番の武器です。家でも物を渡すときに Here you are. / Thank you. を交わしてみてください。",
  },
  {
    slug: "mouichido",
    title: "もう いちど いって",
    en: "One more time, please.",
    meyasu: 1,
    icon: "think",
    place: "ききとれなかった とき",
    partner: EMMA,
    point: { en: "One more time, please.", ja: "もう 一度{いちど} 言{い}って ください" },
    hook: "先生{せんせい}の 英語{えいご}が はやくて、ききとれなかったよ。だまって いると、つたわらないね。",
    model: [
      { who: "you", en: "Do you like apples?", ja: "りんごは すき?" },
      { who: "me", en: "One more time, please.", ja: "もう 一度{いちど} 言{い}って ください。" },
      { who: "you", en: "Do you like apples?", ja: "りんごは すき?" },
      { who: "me", en: "Yes!", ja: "うん!" },
    ],
    goal: "わからなかったら、One more time, please. と 言{い}おう。",
    free: {
      aim: "Ask simple yes/no questions a little fast. When the child says 'One more time, please.', repeat the same question slowly and clearly. Praise asking again.",
      open: { en: "Do you like bananas?", ja: "バナナは すき?", replies: ["One more time, please.", "Yes!", "No."] },
      steps: [
        { en: "Sure! Do... you... like... bananas?", ja: "いいよ! バナナは すき?", replies: ["Yes!", "No."] },
        { en: "Great! Do you like dogs?", ja: "そっか! いぬは すき?", replies: ["One more time, please.", "Yes!", "No."] },
      ],
      end: { en: "Good job! Asking again is a great skill.", ja: "よく できたね! ききかえすのは すごい ことだよ。" },
    },
    home: "わからないときに聞き返せることは、実際の会話で一番役に立つ力です。聞き返すのは失礼ではなく、話を続けたいという合図だと伝えてください。",
  },
  {
    slug: "yukkuri",
    title: "ゆっくり いって",
    en: "Slowly, please.",
    meyasu: 2,
    icon: "run",
    place: "はやくて わからない とき",
    partner: EMMA,
    point: { en: "Slowly, please.", ja: "ゆっくり 言{い}って ください" },
    hook: "もう 一度{いちど} きいても、まだ はやかったよ。",
    model: [
      { who: "you", en: "What's your favorite color?", ja: "すきな 色{いろ}は なに?" },
      { who: "me", en: "Slowly, please.", ja: "ゆっくり 言{い}って ください。" },
      { who: "you", en: "What's... your... favorite... color?", ja: "すきな 色{いろ}は なに?" },
      { who: "me", en: "Blue!", ja: "あお!" },
    ],
    goal: "はやくて わからなかったら、Slowly, please. と 言{い}おう。",
    free: {
      aim: "Ask about favorite colors, fruits or animals at a natural speed. When the child says 'Slowly, please.' or 'One more time, please.', repeat slowly.",
      open: { en: "What's your favorite fruit?", ja: "すきな くだものは なに?", replies: ["Slowly, please.", "One more time, please."] },
      steps: [
        { en: "OK! What's... your... favorite... fruit?", ja: "いいよ! すきな くだものは なに?", replies: ["Apples!", "Bananas!", "Oranges!"] },
        { en: "Nice! What's your favorite animal?", ja: "いいね! すきな どうぶつは なに?", replies: ["Slowly, please.", "Dogs!", "Cats!"] },
      ],
      end: { en: "Thank you! You did great.", ja: "ありがとう! とても よかったよ。" },
    },
    home: "One more time, please. と組み合わせると、相手に合わせてもらいながら会話を続けられます。",
  },
  {
    slug: "suki",
    title: "すきな ものを つたえる",
    en: "I like ...",
    meyasu: 2,
    icon: "heart",
    place: "休{やす}み 時間{じかん}に",
    partner: EMMA,
    point: { en: "I like ...", ja: "わたしは …が すき" },
    hook: "Emma 先生{せんせい}と もっと なかよく なりたいな。",
    model: [
      { who: "you", en: "What do you like?", ja: "なにが すき?" },
      { who: "me", en: "I like dogs.", ja: "いぬが すき。" },
      { who: "you", en: "Me too!", ja: "わたしも!" },
    ],
    goal: "I like のあとに、すきな ものを 言{い}おう。",
    free: {
      aim: "Talk about things the child likes (animals, food, sports, colors). The child practices 'I like ...'. React with interest ('Me too!', 'Nice!') and share what you like.",
      open: { en: "What do you like?", ja: "なにが すき?", replies: ["I like dogs.", "I like soccer.", "I like pink."] },
      steps: [
        { en: "Nice! I like cats.", ja: "いいね! わたしは ねこが すき。", replies: ["Me too!", "I like cats, too!"] },
        { en: "What food do you like?", ja: "どんな たべものが すき?", replies: ["I like curry.", "I like sushi.", "I like ice cream."] },
      ],
      end: { en: "Thank you for telling me!", ja: "おしえて くれて ありがとう!" },
    },
    home: "好きなものの話は、知らない人と仲良くなる一番の近道です。「Me too!」で相手に合わせられると会話が続きます。",
  },
  {
    slug: "kudasai",
    title: "おみせで たのむ",
    en: "..., please.",
    meyasu: 3,
    icon: "candy",
    place: "アイスクリーム屋{や}さんで",
    partner: {
      name: "Leo",
      who: "boy",
      role: "アイスクリーム屋{や}さんの店員{てんいん}さん",
      brief: "Leo, a cheerful clerk at an ice cream shop. Flavors: vanilla, chocolate, strawberry, matcha. Cup or cone.",
    },
    point: { en: "..., please.", ja: "…を ください" },
    hook: "旅行先{りょこうさき}のアイスクリーム屋{や}さん。ほしい味{あじ}をたのみたいな。",
    model: [
      { who: "you", en: "Hi! What would you like?", ja: "いらっしゃい! 何{なに}にしますか?" },
      { who: "me", en: "Chocolate, please.", ja: "チョコレートをください。" },
      { who: "you", en: "Here you are.", ja: "はい、どうぞ。" },
      { who: "me", en: "Thank you!", ja: "ありがとう!" },
    ],
    goal: "ほしい味{あじ}を「…, please.」でたのもう。",
    free: {
      aim: "Take the child's ice cream order. The child practices '(flavor), please.' You may also ask 'Cup or cone?'. Hand it over with 'Here you are.'",
      open: { en: "Hi! What would you like?", ja: "いらっしゃい! なににしますか?", replies: ["Chocolate, please.", "Vanilla, please.", "Strawberry, please."] },
      steps: [
        { en: "Sure! Cup or cone?", ja: "はい! カップとコーン、どっちにする?", replies: ["Cup, please.", "Cone, please."] },
        { en: "Here you are.", ja: "はい、どうぞ。", replies: ["Thank you!"] },
      ],
      end: { en: "Enjoy! Have a nice day!", ja: "めしあがれ! よい一日を!" },
    },
    home: "「ほしいもの + please」だけで、世界中のお店で注文できます。文法が完全でなくても通じる体験を大切にしています。",
  },
  {
    slug: "ikura",
    title: "ねだんを きく",
    en: "How much?",
    meyasu: 4,
    icon: "coin10",
    place: "おみやげ屋{や}さんで",
    partner: {
      name: "Mia",
      who: "girl",
      role: "おみやげ屋{や}さんの店員{てんいん}さん",
      brief: "Mia, a kind clerk at a souvenir shop. Items: a key chain (300 yen), a postcard (100 yen), a T-shirt (1,500 yen), a cap (800 yen).",
    },
    point: { en: "How much is this?", ja: "これはいくらですか" },
    hook: "ねだんが書{か}いていないおみやげがあるよ。いくらか知{し}りたいな。",
    model: [
      { who: "me", en: "How much is this?", ja: "これはいくらですか?" },
      { who: "you", en: "It's 300 yen.", ja: "300円{えん}です。" },
      { who: "me", en: "This one, please.", ja: "これをください。" },
      { who: "you", en: "Thank you!", ja: "ありがとう!" },
    ],
    goal: "How much is this? でねだんを聞{き}いてから、買{か}うものをたのもう。",
    free: {
      aim: "The child asks prices with 'How much is this?' and buys something with '(item / This one), please.' Answer prices clearly with numbers in English.",
      open: { en: "Hello! Welcome to my shop.", ja: "こんにちは! いらっしゃいませ。", replies: ["How much is this?", "Hello!"] },
      steps: [
        { en: "This key chain? It's 300 yen.", ja: "このキーホルダー? 300えんです。", replies: ["This one, please.", "How much is this?"] },
        { en: "The postcard is 100 yen.", ja: "はがきは 100えんです。", replies: ["This one, please.", "Thank you!"] },
      ],
      end: { en: "Thank you! Have a nice trip!", ja: "ありがとう! よい旅を!" },
    },
    home: "3年の数(1〜20)と4年の大きな数(hundred)を、実際に使う場面で練習します。値段を聞く・確かめるは、旅行で一番よく使うやり取りです。",
  },
  {
    slug: "michi",
    title: "みちを おしえる",
    en: "Go straight.",
    meyasu: 5,
    icon: "car",
    place: "日野原駅{ひのはらえき}の前{まえ}で",
    partner: {
      name: "Sam",
      who: "boy",
      role: "外国{がいこく}から来{き}た旅行者{りょこうしゃ}",
      brief: "Sam, a tourist visiting Hinohara City, standing in front of Hinohara Station and looking for places (the city hall, the library, the post office, the park).",
    },
    point: { en: "Go straight. Turn right / left.", ja: "まっすぐ行{い}って、右{みぎ}/左{ひだり}に曲{ま}がって" },
    hook: "駅{えき}の前{まえ}で、旅行者{りょこうしゃ}に道{みち}を聞{き}かれたよ。",
    model: [
      { who: "you", en: "Excuse me. Where is the library?", ja: "すみません。図書館{としょかん}はどこですか?" },
      { who: "me", en: "Go straight. Turn left.", ja: "まっすぐ行{い}って、左{ひだり}に曲{ま}がってください。" },
      { who: "you", en: "Thank you!", ja: "ありがとう!" },
      { who: "me", en: "You're welcome.", ja: "どういたしまして。" },
    ],
    goal: "Go straight. と Turn right. / Turn left. で道{みち}を教{おし}えよう。",
    free: {
      aim: "Ask the child for directions to places near the station. The child practices 'Go straight.' and 'Turn right / left.' Accept any reasonable directions and thank them.",
      open: { en: "Excuse me. Where is the post office?", ja: "すみません。ゆうびんきょくは どこですか?", replies: ["Go straight.", "Turn right.", "Slowly, please."] },
      steps: [
        { en: "Go straight... and then?", ja: "まっすぐ行って…そのあとは?", replies: ["Turn right.", "Turn left."] },
        { en: "Thank you! And where is the park?", ja: "ありがとう! こうえんは どこですか?", replies: ["Go straight.", "Turn left.", "One more time, please."] },
      ],
      end: { en: "Thank you so much! You're very kind.", ja: "ほんとうにありがとう! やさしいね。" },
    },
    home: "身振りで方向を示しながら言うと伝わりやすくなります。正確な道順より、困っている人に声で応えられたことをほめてください。",
  },
  {
    slug: "tasukeru",
    title: "こまっている ひとを たすける",
    en: "Can I help you?",
    meyasu: 5,
    icon: "hands",
    place: "駅{えき}で地図{ちず}を見{み}て困{こま}っている人{ひと}に",
    partner: {
      name: "Sam",
      who: "boy",
      role: "外国{がいこく}から来{き}た旅行者{りょこうしゃ}",
      brief: "Sam, a tourist in Hinohara City who looks a little lost with a map near the station. Sam wants to find the bus stop or the park.",
    },
    point: { en: "Can I help you?", ja: "お手伝{てつだ}いしましょうか" },
    hook: "地図{ちず}を見{み}て困{こま}っている人{ひと}がいるよ。こんどは自分{じぶん}から声{こえ}をかけてみよう。",
    model: [
      { who: "me", en: "Can I help you?", ja: "お手伝{てつだ}いしましょうか?" },
      { who: "you", en: "Yes, please! Where is the bus stop?", ja: "はい、お願{ねが}いします! バス停{てい}はどこですか?" },
      { who: "me", en: "Go straight. Turn right.", ja: "まっすぐ行{い}って、右{みぎ}に曲{ま}がってください。" },
      { who: "you", en: "Thank you so much!", ja: "本当{ほんとう}にありがとう!" },
    ],
    goal: "自分{じぶん}から Can I help you? と声{こえ}をかけよう。",
    free: {
      aim: "Wait for the child to offer help with 'Can I help you?'. Then ask where the bus stop or the park is, so the child can use 'Go straight. / Turn right / left.'",
      open: { en: "Hmm... where is it...?", ja: "うーん…どこかな…?", replies: ["Can I help you?", "Are you OK?"] },
      steps: [
        { en: "Oh, yes, please! Where is the bus stop?", ja: "あ、おねがいします! バスていは どこですか?", replies: ["Go straight.", "Turn right.", "Turn left."] },
        { en: "I see! Thank you so much!", ja: "わかった! ほんとうにありがとう!", replies: ["You're welcome.", "Have a nice day!"] },
      ],
      end: { en: "You helped me a lot. Bye!", ja: "とてもたすかったよ。バイバイ!" },
    },
    home: "知らない大人に自分から声をかけるのは、家族と一緒のときや、駅員さんなど周りに大人がいる場所にしましょう、と添えてください。",
  },
];

export const eigoScene = (slug: string) => EIGO.find((s) => s.slug === slug);

/** 1・2年の 場面は 分かち書き(3年からは ふつうに 書く) */
export const eigoKids = (s: EigoScene) => s.meyasu <= 2;
