import type { Unit } from "./types";

/*
 * 「どこで つかう?」の 本文(算数 1〜6年・音楽・体育 1年)。wakes.ts の WAKES に まぜて つかう。
 * 決まり: docs/manabi-hensan.md 4.4。場面3つ+なかまの ひとこと。その 単元で 出た ことばだけ。
 */
type W = NonNullable<Unit["wake"]>;
const w = (scenes: W["scenes"], wow: string, who?: W["who"]): W => ({ scenes, wow, who });

export const WAKES_KYOUIKU: Record<string, W> = {
  /* ---------- さんすう 1ねん ---------- */
  "sansu1/kazu-10": {
    scenes: [
      { icon: "bento", photo: "/manabi/photo/wake-ohashi.webp", text: "おべんとうの とき、みんなに おはしが 1つずつ あるか たしかめる。" },
      { icon: "isu", photo: "/manabi/photo/wake-isutori.webp", text: "いすとりゲームで、いすと 人{ひと}の かずを くらべる。" },
      { icon: "candy", photo: "/manabi/photo/wake-ame.webp", text: "あめを 友{とも}だちと 1つずつ わける。" },
    ],
    photo: { src: "/manabi/photo/hitsuji-ishi.webp", w: 2336, h: 1752, alt: "ひつじかいが、ひつじ 5ひきの まえに いしを 1こずつ ならべて いる" },
    wow: "ほうほう、「いち、に、さん」の ことばが なかった ころ、人{ひと}は ひつじ 1ぴきに 石{いし}を 1こずつ ならべて、ひつじが みんな いるか たしかめたと いわれて いるよ。1つずつ ならべるのは、数{かず}の はじまりなんだ。",
  },
  "sansu1/nanbanme": w(
    [
      { photo: "/manabi/photo/wake-sansu1-nanbanme-1.webp", icon: "school", text: "せいれつの とき、「前{まえ}から 3ばんめ」が じぶんの ばしょ。" },
      { photo: "/manabi/photo/wake-sansu1-nanbanme-2.webp", icon: "run", text: "かけっこで 何{なん}ばんめに ゴールしたか。" },
      { photo: "/manabi/photo/wake-sansu1-nanbanme-3.webp", icon: "book", text: "本{ほん}だなの 左{ひだり}から 2ばんめの 本{ほん}を とって。" },
    ],
    "ほうほう、「3ばんめ」が わかると、ばしょを ことばで つたえられるんだ。人{ひと}に たのむ ときも、まよわせないよ。",
  ),
  "sansu1/ikutsu-to-ikutsu": w(
    [
      { photo: "/manabi/photo/wake-sansu1-ikutsu-to-ikutsu-1.webp", icon: "apple", text: "りんごを 5こ、2まいの おさらに わける とき。" },
      { photo: "/manabi/photo/wake-sansu1-ikutsu-to-ikutsu-2.webp", icon: "hands", text: "手{て}の ゆびは 5本{ほん}。かくした ゆびは 何本{なんぼん}かな。" },
      { photo: "/manabi/photo/wake-sansu1-ikutsu-to-ikutsu-3.webp", icon: "candy", text: "あめが 7こ。あと いくつで 10こに なるかな。" },
    ],
    "5は 2と 3、10は 7と 3。数{かず}の 中{なか}には、小{ちい}さい 数{かず}が かくれて いるんだね。わかって いると、かぞえなくても すぐ わかるよ。",
    "noppy",
  ),
  "sansu1/tashizan-1": w(
    [
      { photo: "/manabi/photo/wake-sansu1-tashizan-1-1.webp", icon: "dog", text: "こうえんに 犬{いぬ}が 3びき。2ひき きたら、ぜんぶで 何{なん}びき?" },
      { photo: "/manabi/photo/wake-sansu1-tashizan-1-2.webp", icon: "bread", text: "パンを 2こ かって、もう 1こ かったら ぜんぶで 何{なん}こ?" },
      { photo: "/manabi/photo/wake-sansu1-tashizan-1-3.webp", icon: "flower", text: "花{か}だんに 花{はな}を 4本{ほん} うえて、つぎの日{ひ}に 3本{ぼん} うえた。" },
    ],
    "ほうほう、「3 + 2 = 5」と 書{か}くと、その ばに いなかった 人{ひと}にも「3こと 2こで 5こ」が つたわるんだ。おうちの 人{ひと}が かいものの メモに 書{か}くのも、この しきだよ。",
  ),
  "sansu1/hikizan-1": w(
    [
      { photo: "/manabi/photo/wake-sansu1-hikizan-1-1.webp", icon: "orange", text: "みかんが 5こ。2こ たべたら、のこりは いくつ?" },
      { photo: "/manabi/photo/wake-sansu1-hikizan-1-2.webp", icon: "ball", text: "ボールが 6こ。3こ かして あげたら、のこりは 何{なん}こ?" },
      { photo: "/manabi/photo/wake-sansu1-hikizan-1-3.webp", icon: "boy", text: "おにいさんと ぼくの おはじきの 数{かず}の ちがい。" },
    ],
    "ほうほう、「のこりは?」「ちがいは?」が わかると、たりない ものに 気{き}づけるんだ。あと いくつ あれば いいかも わかるよ。",
  ),
  "sansu1/nagasa": w(
    [
      { photo: "/manabi/photo/wake-sansu1-nagasa-1.webp", icon: "pencil", text: "えんぴつの どちらが 長{なが}いか、はしを そろえて くらべる。" },
      { photo: "/manabi/photo/wake-sansu1-nagasa-2.webp", icon: "bag", text: "ランドセルが たなに 入{はい}るか たしかめる とき。" },
      { photo: "/manabi/photo/wake-sansu1-nagasa-3.webp", icon: "rope", text: "なわとびの なわを、せの 高{たか}さに あわせる とき。" },
    ],
    "ほうほう、はしを そろえるのは、くらべる ときの いちばん 大事{だいじ}な きまりなんだ。ずれて いると、正{ただ}しく くらべられないよ。",
  ),
  "sansu1/seiri": w(
    [
      { photo: "/manabi/photo/wake-sansu1-seiri-1.webp", icon: "school", text: "クラスで すきな くだものを しらべる とき。" },
      { photo: "/manabi/photo/wake-sansu1-seiri-2.webp", icon: "crayon", text: "クレヨンの どの いろが 何本{なんぼん} あるか。" },
      { photo: "/manabi/photo/wake-sansu1-seiri-3.webp", icon: "bug", text: "見{み}つけた むしの 数{かず}を くらべる とき。" },
    ],
    "ほうほう、たかさを そろえて ならべると、一目{ひとめ}で わかるんだ。まちの 人{ひと}も、こうやって 数{かず}を せいりして きめごとを して いるよ。",
  ),
  "sansu1/kazu-20": w(
    [
      { photo: "/manabi/photo/wake-sansu1-kazu-20-1.webp", icon: "donguri", text: "どんぐりを 10こずつ まとめて かぞえる。" },
      { photo: "/manabi/photo/wake-sansu1-kazu-20-2.webp", icon: "school", text: "クラスの 人数{にんずう}を、10人{にん}ずつ まとめて かぞえる。" },
      { photo: "/manabi/photo/wake-sansu1-kazu-20-3.webp", icon: "home", text: "カレンダーの 13日{にち}、17日{にち}を よむ とき。" },
    ],
    "ほうほう、10の まとまりを つくると、たくさんでも まちがえずに かぞえられるんだ。りょう手{て}の ゆびが 10本{ぽん}だから、人{ひと}は 10で まとめるように なったと いわれて いるよ。",
  ),
  "sansu1/tokei-1": w(
    [
      { photo: "/manabi/photo/wake-sansu1-tokei-1-1.webp", icon: "school", text: "学校{がっこう}が はじまるのは 8じはん。" },
      { photo: "/manabi/photo/wake-sansu1-tokei-1-2.webp", icon: "bento", text: "12じに おひるごはん。" },
      { photo: "/manabi/photo/wake-sansu1-tokei-1-3.webp", icon: "sun", text: "7じに おきる。とけいを 見{み}て したくを する。" },
    ],
    "ほうほう、とけいが よめると、ともだちと「3じに こうえん」と やくそくが できるんだ。みんなが 同{おな}じ とけいを 見{み}るから、まちの くらしが うまく まわるよ。",
  ),
  "sansu1/mittsu-no-kazu": w(
    [
      { photo: "/manabi/photo/wake-sansu1-mittsu-no-kazu-1.webp", icon: "boy", text: "こうえんに 5人{にん}。3人{にん} きて、2人{ふたり} かえった。" },
      { photo: "/manabi/photo/wake-sansu1-mittsu-no-kazu-2.webp", icon: "candy", text: "あめを 3回{かい} もらった とき、ぜんぶで いくつ。" },
      { photo: "/manabi/photo/wake-sansu1-mittsu-no-kazu-3.webp", icon: "apple", text: "りんごが 8こ。2こ たべて、また 1こ たべた。" },
    ],
    "ほうほう、おはなしの じゅんに 1つの しきに 書{か}けるんだ。ふえたり へったりが 何回{なんかい} あっても、前{まえ}から じゅんに けいさんすれば だいじょうぶだよ。",
  ),
  "sansu1/kasa": w(
    [
      { photo: "/manabi/photo/wake-sansu1-kasa-1.webp", icon: "juice", text: "ジュースを コップで わける とき、どちらが 多{おお}いかな。" },
      { photo: "/manabi/photo/wake-sansu1-kasa-2.webp", icon: "water", text: "すいとうに 入{はい}る 水{みず}は どれくらい。" },
      { photo: "/manabi/photo/wake-sansu1-kasa-3.webp", icon: "asagao", text: "あさがおに やる 水{みず}を、同{おな}じ コップで はかる。" },
    ],
    "ほうほう、同{おな}じ コップの なんばいぶんで くらべると、形{かたち}が ちがう 入{い}れものでも くらべられるんだ。せの 高{たか}い 入{い}れものが 多{おお}いとは かぎらないよ。",
  ),
  "sansu1/tashizan-2": w(
    [
      { photo: "/manabi/photo/wake-sansu1-tashizan-2-1.webp", icon: "candy", text: "あめが 9こ。4こ もらうと 何{なん}こ。" },
      { photo: "/manabi/photo/wake-sansu1-tashizan-2-2.webp", icon: "donguri", text: "どんぐりを 8こと 5こ ひろった とき。" },
      { photo: "/manabi/photo/wake-sansu1-tashizan-2-3.webp", icon: "bread", text: "おみせで パンを 7こと 6こ ならべる とき。" },
    ],
    "10の まとまりを つくる くふうは、大{おお}きい 数{かず}の けいさんでも ずっと つかうんだ。いちど わかると、どんな 数{かず}でも こわくないよ。",
    "hinopon",
  ),
  "sansu1/katachi-asobi": w(
    [
      { photo: "/manabi/photo/wake-sansu1-katachi-asobi-1.webp", icon: "home", text: "つみきで おうちを つくる とき、どの 形{かたち}を 下{した}に するか。" },
      { photo: "/manabi/photo/wake-sansu1-katachi-asobi-2.webp", icon: "ball", text: "ボールは ころがる。はこは ころがらない。" },
      { photo: "/manabi/photo/wake-sansu1-katachi-asobi-3.webp", icon: "juice", text: "かんの ジュースは、よこに すると ころがる。" },
    ],
    "ほうほう、形{かたち}の とくちょうが わかると、つむ・ころがす・ならべるが じょうずに なるんだ。たてものや のりものも、形{かたち}の とくちょうを 生{い}かして つくられて いるよ。",
  ),
  "sansu1/hikizan-2": w(
    [
      { photo: "/manabi/photo/wake-sansu1-hikizan-2-1.webp", icon: "candy", text: "あめが 13こ。9こ あげると、のこりは なんこ?" },
      { photo: "/manabi/photo/wake-sansu1-hikizan-2-2.webp", icon: "car", text: "バスに 15人{にん}。8人{にん} おりたら、のこりは 何人{なんにん}?" },
      { photo: "/manabi/photo/wake-sansu1-hikizan-2-3.webp", icon: "flower", text: "花{はな}が 12本{ほん}。7本{ほん} あげたら、のこりは 何本{なんぼん}?" },
    ],
    "ほうほう、10から ひく くふうを つかうと、ひけない ように 見{み}える ときも ひけるんだ。むずかしそうな ことも、わけて 考{かんが}えれば できるよ。",
  ),
  "sansu1/hirosa": w(
    [
      { photo: "/manabi/photo/wake-sansu1-hirosa-1.webp", icon: "home", text: "テーブルに しく ぬの。2まいの どちらが 広{ひろ}いかな。" },
      { photo: "/manabi/photo/wake-sansu1-hirosa-2.webp", icon: "notebook", text: "ノートと えほん、どちらが 広{ひろ}いか かさねて くらべる。" },
      { photo: "/manabi/photo/wake-sansu1-hirosa-3.webp", icon: "school", text: "花{か}だんの 広{ひろ}さを、ブロックの ますの 数{かず}で くらべる。" },
    ],
    "ほうほう、同{おな}じ ますの いくつぶんかで くらべると、かさねられない ものも くらべられるんだ。タイルや たたみも、同{おな}じ 大{おお}きさの ますが ならんで いるよ。",
  ),
  "sansu1/kazu-100": w(
    [
      { photo: "/manabi/photo/wake-sansu1-kazu-100-1.webp", icon: "donguri", text: "どんぐりを 10こずつ ふくろに 入{い}れて かぞえる。" },
      { photo: "/manabi/photo/wake-sansu1-kazu-100-2.webp", icon: "school", text: "学校{がっこう}の 人{ひと}の 数{かず}を かぞえる とき。" },
      { photo: "/manabi/photo/wake-sansu1-kazu-100-3.webp", icon: "book", text: "本{ほん}の ページの 数{かず}を よむ とき。" },
    ],
    "ほうほう、10の まとまりが 10こで 100。まとまりで かぞえると、大{おお}きい 数{かず}も 書{か}けるし よめるんだ。",
  ),
  "sansu1/tokei-2": w(
    [
      { photo: "/manabi/photo/wake-sansu1-tokei-2-1.webp", icon: "school", text: "学校{がっこう}の 1時間{じかん}めは 8じ45ふんから。" },
      { photo: "/manabi/photo/wake-sansu1-tokei-2-2.webp", icon: "car", text: "バスが 7じ10ぷんに くる。" },
      { photo: "/manabi/photo/wake-sansu1-tokei-2-3.webp", icon: "sun", text: "テレビの ばんぐみは 7じ30ぷんから。" },
    ],
    "ほうほう、「なんじ なんぷん」まで よめると、やくそくを ぴったり きめられるんだ。バスや 電車{でんしゃ}も、なんぷんに くるかまで きめて うごいて いるよ。",
  ),
  "sansu1/zu-de-kangaeru": w(
    [
      { photo: "/manabi/photo/wake-sansu1-zu-de-kangaeru-1.webp", icon: "school", text: "せいれつで、ぼくの 前{まえ}に 4人{にん}、うしろに 3人{にん}。ぜんぶで 何人{なんにん}。" },
      { photo: "/manabi/photo/wake-sansu1-zu-de-kangaeru-2.webp", icon: "candy", text: "あめを 1人{ひとり} 1こ くばると、何{なん}こ あまるかな。" },
      { photo: "/manabi/photo/wake-sansu1-zu-de-kangaeru-3.webp", icon: "flower", text: "赤{あか}い 花{はな}と 白{しろ}い 花{はな}、どちらが 何本{なんぼん} 多{おお}いかを ずに する。" },
    ],
    "ずに 書{か}くと、あたまの 中{なか}が すっきり するんだ。大人{おとな}も、こまった ときは ずを かいて 考{かんが}えるよ。",
    "noppy",
  ),
  "sansu1/katachi-zukuri": w(
    [
      { photo: "/manabi/photo/wake-sansu1-katachi-zukuri-1.webp", icon: "home", text: "ゆかの タイルや かべの もようを 見{み}て みよう。" },
      { photo: "/manabi/photo/wake-sansu1-katachi-zukuri-2.webp", icon: "crayon", text: "いろいたを ならべて、さかなや いえの 形{かたち}を つくる。" },
      { photo: "/manabi/photo/wake-sansu1-katachi-zukuri-3.webp", icon: "flower", text: "花{か}だんの まわりの ブロックの ならびかた。" },
    ],
    "ほうほう、同{おな}じ 形{かたち}でも むきを かえると、ちがう 形{かたち}が できるんだ。まちの タイルや もようも、この くふうで つくられて いるよ。",
  ),
  "sansu1/matome": w(
    [
      { photo: "/manabi/photo/wake-sansu1-matome-1.webp", icon: "home", text: "おてつだいで、さらの 数{かず}を かぞえて ならべる。" },
      { photo: "/manabi/photo/wake-sansu1-matome-2.webp", icon: "school", text: "じかんわりを 見{み}て、とけいで なんじ なんぷんかを たしかめる。" },
      { photo: "/manabi/photo/wake-sansu1-matome-3.webp", icon: "apple", text: "かいものの とき、りんごの 数{かず}を たしたり ひいたり する。" },
    ],
    "1年{ねん}で ならった 数{かず}と けいさんは、まいにちの くらしの あちこちで つかえるんだ。2年生{ねんせい}では、もっと 大{おお}きい 数{かず}に ちょうせんするよ。",
    "hinopon",
  ),
  /* ---------- さんすう 2ねん ---------- */
  "sansu2/hyou-to-graph": w(
    [
      { photo: "/manabi/photo/wake-sansu2-hyou-to-graph-1.webp", icon: "school", text: "クラスで すきな あそびを しらべて、ひょうに まとめる。" },
      { icon: "bento", text: "きゅう食{しょく}で 人気{にんき}の メニューを グラフに する。" },
      { icon: "sun", text: "1か月{げつ}の 晴{は}れ・くもり・雨{あめ}の 日{ひ}を かぞえる。" },
    ],
    "ほうほう、ひょうは 数{かず}を たしかめるのに、グラフは くらべるのに べんりなんだ。市{し}でも、みんなの こえを あつめて グラフに して、何{なに}を するか きめて いるよ。",
  ),
  "sansu2/tashizan-hissan": w(
    [
      { photo: "/manabi/photo/wake-sansu2-tashizan-hissan-1.webp", icon: "bread", text: "パン 38円{えん}と ジュース 45円{えん}で、いくらかな?" },
      { icon: "book", text: "きのう 26ページ、きょう 37ページ 読{よ}んだ。" },
      { icon: "school", text: "1組{くみ} 28人{にん}と 2組{くみ} 27人{にん}で、何人{なんにん}。" },
    ],
    "ほうほう、位{くらい}を そろえて 書{か}けば、どんなに 大{おお}きい 数{かず}でも 同{おな}じ やりかたで たせるんだ。ひっ算{さん}は、むかしから 世界中{せかいじゅう}で つかわれて いる くふうだよ。",
  ),
  "sansu2/hikizan-hissan": w(
    [
      { photo: "/manabi/photo/wake-sansu2-hikizan-hissan-1.webp", icon: "candy", text: "50円{えん} もって いて、32円{えん}の おかしを かうと、のこりは いくらかな?" },
      { icon: "book", text: "64ページの 本{ほん}。いま 28ページまで 読{よ}んだ。あと 何{なん}ページかな?" },
      { icon: "run", text: "なわとび、きのうは 45回{かい}、きょうは 63回{かい}。何回{なんかい} ふえたかな?" },
    ],
    "ほうほう、十{じゅう}の位{くらい}から 10 かりる くふうで、ひけない ときも ひけるんだ。のこりや ちがいが わかると、つぎに どう するか きめられるよ。",
  ),
  "sansu2/nagasa-cm-mm": w(
    [
      { photo: "/manabi/photo/wake-sansu2-nagasa-cm-mm-1.webp", icon: "pencil", text: "えんぴつの 長{なが}さを ものさしで はかる。" },
      { icon: "bug", text: "見{み}つけた むしの 大{おお}きさを かんさつカードに 書{か}く。" },
      { icon: "notebook", text: "ノートに 5cmの 線{せん}を まっすぐ ひく。" },
    ],
    "ほうほう、だれが はかっても 同{おな}じ 長{なが}さに なるように、みんなで「1cm」を きめたんだ。ちがう まちの 人{ひと}とも、長{なが}さを 正{ただ}しく つたえあえるよ。",
  ),
  "sansu2/kazu-1000": w(
    [
      { photo: "/manabi/photo/wake-sansu2-kazu-1000-1.webp", icon: "bread", text: "おみせの ねふだ。350円{えん}は 100円{えん}玉{たま} 3こと 10円{えん}玉{たま} 5こ。" },
      { icon: "book", text: "ぶあつい 本{ほん}の ページの 数{かず}を 読{よ}む。" },
      { icon: "school", text: "学校{がっこう}の 子{こ}どもの 人数{にんずう}を かぞえる。" },
    ],
    "ほうほう、100の まとまりが わかると、1000までの 数{かず}を すっきり 書{か}けるんだ。お金{かね}も 1円{えん}・10円{えん}・100円{えん}の まとまりで できて いるよ。",
  ),
  "sansu2/kasa-l-dl-ml": w(
    [
      { photo: "/manabi/photo/wake-sansu2-kasa-l-dl-ml-1.webp", icon: "juice", text: "牛{ぎゅう}にゅうパックは 1L、小{ちい}さい パックは 200mL。" },
      { icon: "water", text: "すいとうに 入{はい}る 水{みず}の かさを はかる。" },
      { icon: "home", text: "りょうりで 水{みず}を 2dL はかる。" },
    ],
    "ほうほう、かさの たんいが あるから、ジュースや 水{みず}の 多{おお}さを 数{かず}で つたえられるんだ。お店{みせ}の いれものにも、かさが 書{か}いて あるよ。",
  ),
  "sansu2/keisan-no-kufuu": w(
    [
      { photo: "/manabi/photo/wake-sansu2-keisan-no-kufuu-1.webp", icon: "bread", text: "かいもので 48円{えん}、35円{えん}、52円{えん}を たす とき、48と 52を 先{さき}に たす。" },
      { icon: "candy", text: "ふくろの あめが 17こ、8こ、3こ。17と 3を 先{さき}に たすと 20。" },
      { icon: "school", text: "クラスの 本{ほん}の 数{かず}を、組{くみ}ごとに まとめて たす。" },
    ],
    "たすじゅんばんを かえても こたえは 同{おな}じ。だから、らくな じゅんばんを えらんで いいんだ。くふうを 見{み}つけるのも、算数{さんすう}の おもしろさだよ。",
    "noppy",
  ),
  "sansu2/sankaku-shikaku": w(
    [
      { photo: "/manabi/photo/wake-sansu2-sankaku-shikaku-1.webp", icon: "home", text: "やねの 三角形{さんかくけい}、まどの 四角形{しかくけい}を さがして みよう。" },
      { icon: "school", text: "こくばんや つくえの 形{かたち}は 何{なん}かな。" },
      { icon: "car", text: "どうろの ひょうしきにも 三角形{さんかくけい}や 四角形{しかくけい}が ある。" },
    ],
    "ほうほう、へんと ちょう点{てん}の 数{かず}で 形{かたち}を 見{み}わけると、だれとでも 同{おな}じ 名前{なまえ}で よべるんだ。たてものの 中{なか}にも、三角形{さんかくけい}が たくさん かくれて いるよ。",
  ),
  "sansu2/kakezan-1": w(
    [
      { photo: "/manabi/photo/wake-sansu2-kakezan-1-1.webp", icon: "candy", text: "1ふくろに あめが 5こずつ。3ふくろで 何{なん}こかな?" },
      { icon: "isu", text: "いすが 1れつに 4つずつ、5れつ ならぶ。" },
      { icon: "car", text: "車{くるま}の タイヤは 1だいに 4つ。3だいで いくつかな?" },
    ],
    "ほうほう、同{おな}じ 数{かず}ずつの ものは、かけ算{ざん}で いっぺんに もとめられるんだ。九九{くく}は、むかしの 人{ひと}が 早{はや}く けいさんする ために おぼえやすく した ものだよ。",
  ),
  "sansu2/kakezan-2": w(
    [
      { photo: "/manabi/photo/wake-sansu2-kakezan-2-1.webp", icon: "donguri", text: "どんぐりを 6こずつ 7人{にん}に くばるには、何{なん}こ いるかな?" },
      { icon: "school", text: "1週間{しゅうかん}は 7日{なのか}。3週間{しゅうかん}で 何日{なんにち}かな?" },
      { icon: "bento", text: "おべんとうの おにぎり 8こ入{い}りが 4はこ。" },
    ],
    "九九{くく}を ぜんぶ おぼえると、数{かず}を 1つずつ かぞえなくても すぐ わかるんだ。前{まえ}と うしろを 入{い}れかえても 同{おな}じ、と 知{し}って いると おぼえる ことも へるよ。",
    "hinopon",
  ),
  "sansu2/kazu-10000": w(
    [
      { photo: "/manabi/photo/wake-sansu2-kazu-10000-1.webp", icon: "school", text: "日野原市{ひのはらし}の 小学生{しょうがくせい}は 1376人{にん}。" },
      { icon: "book", text: "図書館{としょかん}の 本{ほん}の 数{かず}を 読{よ}む。" },
      { icon: "bread", text: "1000円{えん}さつ 3まいと 100円{えん}玉{たま} 5こで 3500円{えん}。" },
    ],
    "ほうほう、千{せん}・百{ひゃく}・十{じゅう}・一{いち}の 位{くらい}が わかると、まちの 中{なか}の 大{おお}きい 数{かず}も 読{よ}めるんだ。数{かず}が 大{おお}きく なっても、しくみは 同{おな}じだよ。",
  ),
  "sansu2/nagai-nagasa": w(
    [
      { photo: "/manabi/photo/wake-sansu2-nagai-nagasa-1.webp", icon: "run", text: "50mを 走{はし}る かけっこ。" },
      { icon: "school", text: "ろうかや 教室{きょうしつ}の 長{なが}さを はかる。" },
      { icon: "tree", text: "木{き}の 高{たか}さは、何{なん}m くらい かな。" },
    ],
    "ほうほう、長{なが}い ものは mで はかると、数{かず}が 大{おお}きく なりすぎないんだ。はかる ものに あわせて、たんいを えらぶよ。",
  ),
  "sansu2/tape-zu": w(
    [
      { photo: "/manabi/photo/wake-sansu2-tape-zu-1.webp", icon: "candy", text: "あめを いくつか もらって 12こに なった。はじめは 何{なん}こ。" },
      { icon: "car", text: "バスから 何人{なんにん}か おりて 15人{にん}に なった。" },
      { icon: "book", text: "本{ほん}を 何{なん}ページか 読{よ}んで、のこりが 20ページ。" },
    ],
    "テープ図{ず}に すると、「ぜんぶ」と「ぶぶん」が 目{め}で 見{み}えるんだ。ことばに まどわされずに、たし算{ざん}か ひき算{ざん}か きめられるよ。",
    "noppy",
  ),
  "sansu2/bunsu-2": w(
    [
      { photo: "/manabi/photo/wake-sansu2-bunsu-2-1.webp", icon: "bread", text: "パンを 2人{ふたり}で 同{おな}じ 大{おお}きさに 分{わ}ける。" },
      { icon: "orange", text: "みかんを はんぶんこ する とき。" },
      { icon: "bento", text: "ケーキを 4人{にん}で 同{おな}じ 大{おお}きさに 切{き}る。" },
    ],
    "ほうほう、「同{おな}じ 大{おお}きさに」分{わ}ける から、みんなが なっとく できるんだ。分数{ぶんすう}は、1つの ものを 分{わ}ける ときの ことばだよ。",
  ),
  "sansu2/hako-no-katachi": w(
    [
      { photo: "/manabi/photo/wake-sansu2-hako-no-katachi-1.webp", icon: "bento", text: "おべんとうばこや ティッシュの はこ。" },
      { icon: "home", text: "ひっこしの だんボールを 組{く}み立{た}てる。" },
      { icon: "crayon", text: "はこを ひらいて、形{かたち}を 写{うつ}して つくる。" },
    ],
    "ほうほう、面{めん}・へん・ちょう点{てん}が わかると、はこを 自分{じぶん}で 作{つく}れるんだ。はこの 形{かたち}は、むだなく つめたり つんだり できるから、荷物{にもつ}を はこぶのに つかわれて いるよ。",
  ),
  /* ---------- 算数 3年 ---------- */
  "sansu3/kakezan-no-kimari": w(
    [
      { photo: "/manabi/photo/wake-sansu3-kakezan-no-kimari-1.webp", icon: "ball", text: "玉入{たまい}れで、3点{てん}の玉{たま}が0こなら、3×0で0点{てん}。" },
      { icon: "candy", text: "1ふくろ6こ入{い}りのあめが4ふくろ。6×4は、6×3に6をたせばいい。" },
      { icon: "school", text: "つくえが1れつ5台{だい}で8れつ。8×5と5×8は同{おな}じ。" },
    ],
    "ほうほう、きまりを知{し}っていると、九九{くく}をわすれても自分{じぶん}でつくり直{なお}せるんだ。0のかけ算{ざん}も、点数{てんすう}をつけるときにちゃんと役{やく}に立{た}つよ。",
  ),
  "sansu3/jikoku-to-jikan-3": w(
    [
      { photo: "/manabi/photo/wake-sansu3-jikoku-to-jikan-3-1.webp", icon: "run", text: "50m走{そう}のタイムは、秒{びょう}ではかる。" },
      { icon: "car", text: "9時{じ}40分{ぷん}に出{で}て、35分{ふん}かかると何時{なんじ}何分{なんぷん}に着{つ}くかな。" },
      { icon: "home", text: "カップめんの3分{ぷん}、ゆで卵{たまご}の10分{ぷん}を数{かぞ}える。" },
    ],
    "ほうほう、秒{びょう}まで考{かんが}えると、短{みじか}い時間{じかん}もくらべられるんだ。電車{でんしゃ}の時{じ}こく表{ひょう}も、何分{なんぷん}前{まえ}に家{いえ}を出{で}ればいいかを考{かんが}えるのに役立{やくだ}つよ。",
  ),
  "sansu3/warizan": w(
    [
      { photo: "/manabi/photo/wake-sansu3-warizan-1.webp", icon: "candy", text: "あめ12こを3人{にん}で同{おな}じ数{かず}ずつ分{わ}ける。" },
      { icon: "orange", text: "みかん15こを、1人{ひとり}5こずつ配{くば}ると何人{なんにん}に配{くば}れるかな。" },
      { icon: "school", text: "24人{にん}を4人{にん}ずつのグループに分{わ}ける。" },
    ],
    "ほうほう、わり算{ざん}は「同{おな}じ数{かず}ずつ分{わ}ける」ための計算{けいさん}なんだ。分{わ}けるとき、だれもそんをしないように考{かんが}えるのが大事{だいじ}だよ。",
  ),
  "sansu3/hissan-3keta": w(
    [
      { photo: "/manabi/photo/wake-sansu3-hissan-3keta-1.webp", icon: "bread", text: "まとめ買{が}いで、358円{えん}と275円{えん}をたす。" },
      { icon: "book", text: "432ページの本{ほん}。168ページまで読{よ}んだら、あと何{なん}ページかな。" },
      { icon: "school", text: "全校{ぜんこう}の人数{にんずう}を、学年{がくねん}ごとにたしていく。" },
    ],
    "ほうほう、けたがふえても、位{くらい}をそろえれば同{おな}じやり方{かた}でできるんだ。一度{いちど}おぼえたやり方{かた}が大{おお}きい数{かず}でも使{つか}えるのが、ひっ算{さん}のいいところだよ。",
  ),
  "sansu3/nagai-nagasa-km": w(
    [
      { photo: "/manabi/photo/wake-sansu3-nagai-nagasa-km-1.webp", icon: "car", text: "となりの町{まち}まで、道{みち}のりは何{なん}kmかな。" },
      { icon: "run", text: "マラソン大会{たいかい}のコースは2km。" },
      { icon: "school", text: "家{いえ}から学校{がっこう}までの道{みち}のりときょりをくらべる。" },
    ],
    "ほうほう、まちのような広{ひろ}い場所{ばしょ}は、kmで表{あらわ}すと数{かず}が大{おお}きくなりすぎないんだ。地図{ちず}や道{みち}しるべにもkmが書{か}いてあるよ。",
  ),
  "sansu3/amari-no-aru-warizan": w(
    [
      { photo: "/manabi/photo/wake-sansu3-amari-no-aru-warizan-1.webp", icon: "car", text: "23人{にん}が4人{にん}乗{の}りの車{くるま}に乗{の}る。車{くるま}は何台{なんだい}いるかな。" },
      { icon: "school", text: "29人{にん}で4人{にん}ずつの班{はん}を作{つく}ると、1人{ひとり}あまる。その1人{ひとり}はどこかの班{はん}に入{はい}る。" },
      { icon: "book", text: "本{ほん}を1日{にち}5ページずつ読{よ}むと、32ページは何日{なんにち}で読{よ}み終{お}わるかな。" },
    ],
    "あまりをどうするかは、場面{ばめん}によってちがうんだ。乗{の}りきれない人{ひと}がいたら、車{くるま}をもう1台{だい}ふやすよね。計算{けいさん}のあとに場面{ばめん}にもどって考{かんが}えるのが大切{たいせつ}だよ。",
    "noppy",
  ),
  "sansu3/ookii-kazu": w(
    [
      { photo: "/manabi/photo/wake-sansu3-ookii-kazu-1.webp", icon: "school", text: "日野原市{ひのはらし}の人口{じんこう}は、およそ35200人{にん}。" },
      { icon: "home", text: "テレビや新聞{しんぶん}に出{で}てくる、万{まん}のつく数{かず}。" },
      { icon: "bread", text: "1万{まん}円{えん}さつは、千{せん}円{えん}さつ10まい分{ぶん}。" },
    ],
    "ほうほう、4けたずつ区切{くぎ}ると、大{おお}きい数{かず}もすらすら読{よ}めるんだ。市{し}やまちのことを知{し}るには、大{おお}きい数{かず}を読{よ}める力{ちから}が役{やく}に立{た}つよ。",
  ),
  "sansu3/kakezan-hissan-1": w(
    [
      { photo: "/manabi/photo/wake-sansu3-kakezan-hissan-1-1.webp", icon: "bread", text: "1こ128円{えん}のパンを3こ買{か}う。" },
      { icon: "school", text: "1クラス32人{にん}が4クラス。学年{がくねん}で何人{なんにん}かな。" },
      { icon: "book", text: "1日{にち}24ページずつ読{よ}むと、6日{むいか}で何{なん}ページ読{よ}めるかな。" },
    ],
    "ほうほう、九九{くく}しか知{し}らなくても、ひっ算{さん}なら大{おお}きい数{かず}のかけ算{ざん}ができるんだ。位{くらい}ごとに分{わ}けて考{かんが}えると、むずかしく見{み}えることも一歩{いっぽ}ずつ進{すす}められるよ。",
  ),
  "sansu3/en-to-kyu": w(
    [
      { photo: "/manabi/photo/wake-sansu3-en-to-kyu-1.webp", icon: "ball", text: "ボールは、どこから見{み}ても円{えん}に見{み}える球{きゅう}の形{かたち}。" },
      { icon: "car", text: "車{くるま}のタイヤは円{えん}。だからなめらかに転{ころ}がる。" },
      { icon: "school", text: "玉入{たまい}れで、かごからの長{なが}さが同{おな}じ所{ところ}に立{た}つと円{えん}になる。" },
    ],
    "ほうほう、まん中{なか}から同{おな}じ長{なが}さの点{てん}を集{あつ}めると円{えん}になるんだ。だから、まるい車輪{しゃりん}は高{たか}さがかわらず、なめらかに進{すす}むよ。",
  ),
  "sansu3/shosu": w(
    [
      { photo: "/manabi/photo/wake-sansu3-shosu-1.webp", icon: "juice", text: "牛{ぎゅう}にゅうを0.2Lずつコップに入{い}れる。" },
      { icon: "run", text: "50m走{そう}のタイムは、9.5秒{びょう}のように小数{しょうすう}で表{あらわ}す。" },
      { icon: "sun", text: "体温計{たいおんけい}の36.5度{ど}。" },
    ],
    "ほうほう、1より小{ちい}さい部分{ぶぶん}も、小数{しょうすう}を使{つか}えば数{かず}で表{あらわ}せるんだ。体温{たいおん}やタイムのように、細{こま}かいちがいが大切{たいせつ}な場面{ばめん}で使{つか}われているよ。",
  ),
  "sansu3/omosa": w(
    [
      { photo: "/manabi/photo/wake-sansu3-omosa-1.webp", icon: "bag", text: "ランドセルの重{おも}さは、何{なん}kgくらいかな。" },
      { icon: "apple", text: "りんご1こは、およそ300g。" },
      { icon: "car", text: "トラックに積{つ}める重{おも}さは、tで表{あらわ}す。" },
    ],
    "ほうほう、重{おも}さのたんいがあるから、見{み}た目{め}では分{わ}からない重{おも}さを数{かず}でつたえられるんだ。お店{みせ}で野菜{やさい}を量{はか}り売{う}りできるのも、そのおかげだよ。",
  ),
  "sansu3/bunsu-3": w(
    [
      { photo: "/manabi/photo/wake-sansu3-bunsu-3-1.webp", icon: "bread", text: "ピザを5つに分{わ}けて、2切{き}れ食{た}べた。" },
      { icon: "juice", text: "1Lのジュースを3つに同{おな}じ量{りょう}ずつ分{わ}ける。" },
      { icon: "rope", text: "1mのテープを4つに分{わ}けた1つ分{ぶん}。" },
    ],
    "ほうほう、分数{ぶんすう}を使{つか}うと、1を同{おな}じ大{おお}きさに分{わ}けたいくつ分{ぶん}かを正{ただ}しくつたえられるんだ。料理{りょうり}の分量{ぶんりょう}にも分数{ぶんすう}が出{で}てくるよ。",
  ),
  "sansu3/shikaku-no-shiki": w(
    [
      { photo: "/manabi/photo/wake-sansu3-shikaku-no-shiki-1.webp", icon: "candy", text: "あめを何{なん}こかもらって、15こになった。" },
      { icon: "bread", text: "いくらかのパンと120円{えん}のジュースで、300円{えん}だった。" },
      { icon: "book", text: "本{ほん}を何{なん}ページか読{よ}んで、のこりは40ページ。" },
    ],
    "わからない数{かず}を□にすると、お話{はなし}のじゅんのまま式{しき}にできるんだ。分{わ}からないことを、分{わ}からないまま式{しき}に書{か}けるのがすごいところだよ。",
    "noppy",
  ),
  "sansu3/kakezan-hissan-2": w(
    [
      { photo: "/manabi/photo/wake-sansu3-kakezan-hissan-2-1.webp", icon: "school", text: "遠足{えんそく}のバス代{だい}、1人{ひとり}350円{えん}が28人{にん}分{ぶん}。" },
      { icon: "bread", text: "1こ45円{えん}のパンを24こ注文{ちゅうもん}する。" },
      { icon: "candy", text: "1ふくろ36こ入{い}りのあめが15ふくろ。" },
    ],
    "ほうほう、2けたをかける計算{けいさん}も、2だんに分{わ}けて書{か}けばまちがえにくいんだ。お店{みせ}や学校{がっこう}で、たくさんの物{もの}の代金{だいきん}を計算{けいさん}するときに使{つか}われているよ。",
  ),
  "sansu3/sankakkei-to-kado": w(
    [
      { photo: "/manabi/photo/wake-sansu3-sankakkei-to-kado-1.webp", icon: "home", text: "家{いえ}の屋根{やね}や、テントの形{かたち}。" },
      { icon: "school", text: "三角{さんかく}じょうぎの角{かく}をくらべる。" },
      { icon: "tree", text: "鉄{てっ}とうや橋{はし}の骨組{ほねぐ}みにも、三角形{さんかくけい}がならんでいる。" },
    ],
    "ほうほう、三角形{さんかくけい}は、形{かたち}がくずれにくい形{かたち}なんだ。だから橋{はし}や鉄{てっ}とうの骨組{ほねぐ}みに使{つか}われているよ。",
  ),
  "sansu3/bou-graph": w(
    [
      { photo: "/manabi/photo/wake-sansu3-bou-graph-1.webp", icon: "school", text: "クラスで好{す}きなきゅう食{しょく}を調{しら}べて、ぼうグラフにする。" },
      { icon: "car", text: "学校{がっこう}の前{まえ}を通{とお}る車{くるま}の数{かず}を、時間{じかん}ごとに数{かぞ}える。" },
      { icon: "book", text: "1か月{げつ}に借{か}りた本{ほん}を、しゅるいごとにくらべる。" },
    ],
    "ほうほう、表{ひょう}にすると数{かず}が、ぼうグラフにすると多{おお}い少{すく}ないが、ひと目{め}で分{わ}かるんだ。市{し}でも、調{しら}べたことをグラフにして、何{なに}をするかを決{き}めているよ。",
  ),
  "sansu3/soroban": w(
    [
      { photo: "/manabi/photo/wake-sansu3-soroban-1.webp", icon: "bread", text: "むかしのお店{みせ}では、そろばんで代金{だいきん}を計算{けいさん}していた。" },
      { icon: "school", text: "そろばんで、たし算{ざん}やひき算{ざん}をする。" },
      { icon: "home", text: "家{いえ}にあるそろばんで、おうちの人{ひと}と計算{けいさん}くらべ。" },
    ],
    "ほうほう、そろばんは、電気{でんき}がなくても使{つか}える計算{けいさん}の道具{どうぐ}なんだ。玉{たま}を動{うご}かすと、位{くらい}のしくみが目{め}で見{み}えるよ。",
  ),
  "sansu3/ookii-warizan": w(
    [
      { photo: "/manabi/photo/wake-sansu3-ookii-warizan-1.webp", icon: "crayon", text: "60まいの色紙{いろがみ}を3人{にん}で同{おな}じ数{かず}ずつ分{わ}ける。" },
      { icon: "school", text: "84人{にん}を4つのグループに分{わ}ける。" },
      { icon: "candy", text: "あめ48こを4ふくろに同{おな}じ数{かず}ずつ入{い}れる。" },
    ],
    "ほうほう、10のたばとばらに分{わ}けると、九九{くく}より大{おお}きい数{かず}でも分{わ}けられるんだ。大{おお}きい数{かず}も、分{わ}けて考{かんが}えればこわくないよ。",
  ),
  /* ---------- 算数 4年 ---------- */
  "sansu4/ookii-kazu-4": w(
    [
      { photo: "/manabi/photo/wake-sansu4-ookii-kazu-4-1.webp", icon: "home", text: "日本{にほん}の人口{じんこう}は、およそ1億2000万人{にん}。" },
      { icon: "school", text: "国{くに}や市{し}のお金{かね}は、億{おく}や兆{ちょう}で表{あらわ}される。" },
      { icon: "sun", text: "地球{ちきゅう}から太陽{たいよう}までは、およそ1億{おく}5000万{まん}km。" },
    ],
    "ほうほう、4けたごとに新{あたら}しい名前{なまえ}をつけるしくみのおかげで、とても大{おお}きい数{かず}もことばで言{い}えるんだ。国{くに}のことを考{かんが}えるときには、億{おく}や兆{ちょう}が出{で}てくるよ。",
  ),
  "sansu4/oresen-graph": w(
    [
      { photo: "/manabi/photo/wake-sansu4-oresen-graph-1.webp", icon: "sun", text: "1日{にち}の気温{きおん}のかわり方{かた}を、1時間{じかん}ごとに記録{きろく}する。" },
      { icon: "asagao", text: "育{そだ}てているへちまの、のびたようす。" },
      { icon: "school", text: "日野原市{ひのはらし}の人口{じんこう}が、年{ねん}ごとにどうかわってきたか。" },
    ],
    "ほうほう、おれ線{せん}グラフは、ふえたかへったかと、そのかわり方{かた}の大{おお}きさが線{せん}のかたむきで分{わ}かるんだ。天気{てんき}予{よ}ほうや市{し}の計画{けいかく}にも使{つか}われているよ。",
  ),
  "sansu4/warizan-hissan-1": w(
    [
      { photo: "/manabi/photo/wake-sansu4-warizan-hissan-1-1.webp", icon: "candy", text: "あめ76こを3人{にん}で分{わ}けると、1人{ひとり}何{なん}こで、何{なん}こあまるかな。" },
      { icon: "school", text: "96人{にん}を4つのチームに分{わ}ける。" },
      { icon: "bread", text: "パンを6こずつふくろにつめる。150こで何{なん}ふくろできるかな。" },
    ],
    "ほうほう、たしかめの式{しき}を使{つか}うと、答{こた}えが合{あ}っているか自分{じぶん}で調{しら}べられるんだ。自分{じぶん}で確{たし}かめられると、自信{じしん}をもって答{こた}えられるよ。",
  ),
  "sansu4/kaku-no-ookisa": w(
    [
      { photo: "/manabi/photo/wake-sansu4-kaku-no-ookisa-1.webp", icon: "home", text: "ドアがどれだけ開{ひら}いたかを、角度{かくど}で表{あらわ}す。" },
      { icon: "car", text: "坂道{さかみち}や、すべり台{だい}のかたむき。" },
      { icon: "run", text: "スケートやダンスの「1回転{かいてん}」は360°。" },
    ],
    "ほうほう、角{かく}の大{おお}きさを数{かず}で表{あらわ}すと、形{かたち}やかたむきをだれにでも正{ただ}しくつたえられるんだ。家{いえ}や橋{はし}をつくる人{ひと}も、角度{かくど}をはかって組{く}み立{た}てているよ。",
  ),
  "sansu4/shosu-no-shikumi": w(
    [
      { photo: "/manabi/photo/wake-sansu4-shosu-no-shikumi-1.webp", icon: "run", text: "陸上{りくじょう}の記録{きろく}は、0.01秒{びょう}まではかる。" },
      { icon: "juice", text: "ペットボトルの量{りょう}は1.5L。" },
      { icon: "school", text: "体重計{たいじゅうけい}の32.45kgを読{よ}む。" },
    ],
    "ほうほう、0.1をさらに10に分{わ}けていくと、いくらでも細{こま}かく表{あらわ}せるんだ。100分{ぶん}の1秒{びょう}の差{さ}で順位{じゅんい}が決{き}まることもあるよ。",
  ),
  "sansu4/suichoku-heikou": w(
    [
      { photo: "/manabi/photo/wake-sansu4-suichoku-heikou-1.webp", icon: "notebook", text: "ノートの線{せん}は、平行{へいこう}にならんでいる。" },
      { icon: "car", text: "線路{せんろ}の2本{ほん}のレールは平行{へいこう}。" },
      { icon: "home", text: "柱{はしら}とゆかは垂直{すいちょく}に交{まじ}わっている。" },
    ],
    "ほうほう、垂直{すいちょく}や平行{へいこう}がそろっていると、家{いえ}はかたむかず、電車{でんしゃ}はまっすぐ走{はし}れるんだ。身{み}の回{まわ}りの形{かたち}を見{み}ると、たくさん見{み}つかるよ。",
  ),
  "sansu4/gaisuu": w(
    [
      { photo: "/manabi/photo/wake-sansu4-gaisuu-1.webp", icon: "school", text: "日野原市{ひのはらし}の人口{じんこう}は、およそ3万5千人{にん}。" },
      { icon: "bread", text: "買{か}い物{もの}の前{まえ}に、だいたいいくらになるか見積{みつ}もる。" },
      { icon: "home", text: "ニュースの「約{やく}2万{まん}人{にん}が参加{さんか}」。" },
    ],
    "ほうほう、がい数{すう}を使{つか}うと、細{こま}かい数{かず}よりも大{おお}きさがすぐにつかめるんだ。お金{かね}が足{た}りるか、さっと考{かんが}えるときに役{やく}に立{た}つよ。",
  ),
  "sansu4/warizan-hissan-2": w(
    [
      { photo: "/manabi/photo/wake-sansu4-warizan-hissan-2-1.webp", icon: "school", text: "遠足{えんそく}で、168人{にん}を24人{にん}ずつのバスに分{わ}ける。" },
      { icon: "candy", text: "あめ250こを12人{にん}で分{わ}ける。" },
      { icon: "book", text: "345ページの本{ほん}を1日{にち}15ページずつ読{よ}むと、何日{なんにち}かかるかな。" },
    ],
    "見当{けんとう}をつけてからためし、大{おお}きすぎたら1つ小{ちい}さくする。このやり方{かた}は、算数{さんすう}だけでなく、いろいろな問題{もんだい}をとくときのコツなんだ。",
    "noppy",
  ),
  "sansu4/keisan-no-kimari": w(
    [
      { photo: "/manabi/photo/wake-sansu4-keisan-no-kimari-1.webp", icon: "bread", text: "120円{えん}のパンと80円{えん}のジュースを3組{くみ}買{か}う。(120+80)×3。" },
      { icon: "school", text: "1000円{えん}出{だ}して、350円{えん}と280円{えん}の物{もの}を買{か}ったおつり。" },
      { icon: "candy", text: "99×4を、100×4−4で計算{けいさん}するくふう。" },
    ],
    "ほうほう、( )を使{つか}うと、考{かんが}えたじゅんばんを1つの式{しき}で表{あらわ}せるんだ。式{しき}を見{み}れば、ほかの人{ひと}にも考{かんが}え方{かた}がつたわるよ。",
  ),
  "sansu4/menseki": w(
    [
      { photo: "/manabi/photo/wake-sansu4-menseki-1.webp", icon: "home", text: "部屋{へや}の広{ひろ}さは、たたみの数{かず}やm²で表{あらわ}す。" },
      { icon: "school", text: "学校{がっこう}の花{か}だんに、何{なん}m²の土{つち}をしくか考{かんが}える。" },
      { icon: "tree", text: "日野原市{ひのはらし}の広{ひろ}さは、およそ312km²。" },
    ],
    "ほうほう、1cm²のいくつ分{ぶん}かで表{あらわ}すと、形{かたち}がちがっても広{ひろ}さをくらべられるんだ。家{いえ}や土地{とち}の広{ひろ}さも、面積{めんせき}で表{あらわ}されているよ。",
  ),
  "sansu4/kawarikata": w(
    [
      { photo: "/manabi/photo/wake-sansu4-kawarikata-1.webp", icon: "candy", text: "1こ30円{えん}のあめを買{か}う数{かず}と、代金{だいきん}。" },
      { icon: "asagao", text: "水{すい}そうに水{みず}を入{い}れる時間{じかん}と、水{みず}の深{ふか}さ。" },
      { icon: "school", text: "まわりの長{なが}さが20cmの長方形{ちょうほうけい}の、たてとよこ。" },
    ],
    "ほうほう、表{ひょう}にならべると、2つの量{りょう}のきまりが見{み}つかるんだ。きまりが分{わ}かると、まだはかっていない先{さき}のことも予想{よそう}できるよ。",
  ),
  "sansu4/shosu-kake-wari": w(
    [
      { photo: "/manabi/photo/wake-sansu4-shosu-kake-wari-1.webp", icon: "juice", text: "1.2Lのお茶{ちゃ}を3本{ぼん}買{か}うと、全部{ぜんぶ}で何{なん}Lかな。" },
      { icon: "rope", text: "2.4mのリボンを4人{にん}で同{おな}じ長{なが}さに分{わ}ける。" },
      { icon: "run", text: "1しゅう0.4kmのコースを5しゅう走{はし}る。" },
    ],
    "ほうほう、0.1のいくつ分{ぶん}と考{かんが}えると、小数{しょうすう}の計算{けいさん}もこれまでの計算{けいさん}と同{おな}じようにできるんだ。新{あたら}しいことも、知{し}っていることにつなげればとけるよ。",
  ),
  "sansu4/bunsu-4": w(
    [
      { photo: "/manabi/photo/wake-sansu4-bunsu-4-1.webp", icon: "bread", text: "4つに切{き}ったピザを、1まいと1切{き}れ食{た}べたら、1と1/4まい。" },
      { icon: "juice", text: "1/3Lのジュースを、2はい飲{の}んだ。" },
      { icon: "home", text: "料理{りょうり}のレシピの「1と1/2カップ」。" },
    ],
    "ほうほう、1より大{おお}きい分数{ぶんすう}も、帯{たい}分数{ぶんすう}や仮分数{かぶんすう}で表{あらわ}せるんだ。料理{りょうり}やものづくりで、分数{ぶんすう}の量{りょう}がよく出{で}てくるよ。",
  ),
  "sansu4/chokuhoutai": w(
    [
      { photo: "/manabi/photo/wake-sansu4-chokuhoutai-1.webp", icon: "bento", text: "おべんとうばこや、ティッシュのはこ。" },
      { icon: "home", text: "ひっこしのだんボールを、どう積{つ}むか考{かんが}える。" },
      { icon: "school", text: "教室{きょうしつ}を、上{うえ}から見{み}た図{ず}や横{よこ}から見{み}た図{ず}にかく。" },
    ],
    "ほうほう、直方体{ちょくほうたい}は、すき間{ま}なく積{つ}んだりならべたりできる形{かたち}なんだ。だから、荷物{にもつ}のはこやたて物{もの}の多{おお}くがこの形{かたち}になっているよ。",
  ),
  "sansu4/kantan-na-wariai": w(
    [
      { photo: "/manabi/photo/wake-sansu4-kantan-na-wariai-1.webp", icon: "bread", text: "パンのねだんが、100円{えん}から200円{えん}になったら2倍{ばい}。" },
      { icon: "asagao", text: "へちまとあさがお、どちらがよくのびたか、何倍{なんばい}かでくらべる。" },
      { icon: "school", text: "ゴムののび方{かた}を、もとの長{なが}さの何倍{なんばい}かでくらべる。" },
    ],
    "ほうほう、もとの大{おお}きさがちがうときは、何倍{なんばい}かでくらべると公平{こうへい}なんだ。ニュースの「去年{きょねん}の2倍{ばい}」も、この考{かんが}え方{かた}だよ。",
  ),
  "sansu4/soroban-4": w(
    [
      { photo: "/manabi/photo/wake-sansu4-soroban-4-1.webp", icon: "bread", text: "お店{みせ}で、代金{だいきん}の合計{ごうけい}をそろばんで出{だ}す。" },
      { icon: "school", text: "そろばんで、大{おお}きい数{かず}や小数{しょうすう}をおく。" },
      { icon: "home", text: "おうちの人{ひと}に、そろばんの使{つか}い方{かた}を教{おし}える。" },
    ],
    "ほうほう、一{いち}の位{くらい}を決{き}めれば、そろばんは大{おお}きい数{かず}も小数{しょうすう}も同{おな}じしくみで表{あらわ}せるんだ。むかしの人{ひと}は、そろばんで町{まち}のお金{かね}の計算{けいさん}をしていたよ。",
  ),
  /* ---------- 算数 5年 ---------- */
  "sansu5/seisu-to-shosu": w(
    [
      { photo: "/manabi/photo/wake-sansu5-seisu-to-shosu-1.webp", icon: "bread", text: "1こ0.35kgのパンが100こで35kg。" },
      { icon: "school", text: "1mの1000分{ぶん}の1が1mm。" },
      { icon: "juice", text: "0.25Lのジュース10本{ぽん}で2.5L。" },
    ],
    "ほうほう、10倍{ばい}すると小数点{しょうすうてん}が右{みぎ}へうつる。このしくみのおかげで、たんいをかえる計算{けいさん}がかんたんになるんだ。世界中{せかいじゅう}で10ずつまとめる数{かぞ}え方{かた}が使{つか}われているよ。",
  ),
  "sansu5/taiseki": w(
    [
      { photo: "/manabi/photo/wake-sansu5-taiseki-1.webp", icon: "water", text: "おふろの水{みず}は、およそ何{なん}Lかな。" },
      { icon: "home", text: "冷{れい}ぞう庫{こ}や部屋{へや}の大{おお}きさを、体積{たいせき}でくらべる。" },
      { icon: "bento", text: "おべんとうばこに、どれだけ入{はい}るか。" },
    ],
    "ほうほう、1cm³のいくつ分{ぶん}かで表{あらわ}すと、形{かたち}がちがっても大{おお}きさをくらべられるんだ。水{すい}そうやトラックの荷台{にだい}の大{おお}きさも、体積{たいせき}で表{あらわ}されているよ。",
  ),
  "sansu5/hirei-5": w(
    [
      { photo: "/manabi/photo/wake-sansu5-hirei-5-1.webp", icon: "candy", text: "あめを買{か}う数{かず}と代金{だいきん}。2倍{ばい}買{か}えば代金{だいきん}も2倍{ばい}。" },
      { icon: "water", text: "水{みず}を入{い}れる時間{じかん}と、たまった水{みず}の量{りょう}。" },
      { icon: "rope", text: "針金{はりがね}の長{なが}さと重{おも}さ。" },
    ],
    "ほうほう、比例{ひれい}していると分{わ}かれば、全部{ぜんぶ}はからなくても予想{よそう}ができるんだ。紙{かみ}のたばのまい数{すう}を、重{おも}さで数{かぞ}えることもできるよ。",
  ),
  "sansu5/shosu-kakezan": w(
    [
      { photo: "/manabi/photo/wake-sansu5-shosu-kakezan-1.webp", icon: "rope", text: "1mが80円{えん}のリボンを2.5m買{か}う。" },
      { icon: "juice", text: "1dLで0.6m²ぬれるペンキを、2.3dL使{つか}う。" },
      { icon: "apple", text: "1kg 500円{えん}のりんごを1.2kg買{か}う。" },
    ],
    "ほうほう、量{はか}り売{う}りでは、1あたりのねだん×買{か}った量{りょう}で代金{だいきん}を出{だ}すんだ。かける数{かず}が小数{しょうすう}でも、考{かんが}え方{かた}は同{おな}じだよ。",
  ),
  "sansu5/shosu-warizan": w(
    [
      { photo: "/manabi/photo/wake-sansu5-shosu-warizan-1.webp", icon: "rope", text: "2.5mで200円{えん}のリボン。1mではいくら。" },
      { icon: "juice", text: "4.5Lのお茶{ちゃ}を0.3Lずつコップに分{わ}ける。" },
      { icon: "apple", text: "1.5kgで600円{えん}のりんご。1kgあたりは。" },
    ],
    "ほうほう、1あたりにそろえると、量{りょう}がちがう物{もの}どうしもくらべられるんだ。お店{みせ}の「100gあたり」の表示{ひょうじ}も、この計算{けいさん}だよ。",
  ),
  "sansu5/goudou": w(
    [
      { photo: "/manabi/photo/wake-sansu5-goudou-1.webp", icon: "home", text: "ゆかのタイルは、同{おな}じ形{かたち}がぴったりならんでいる。" },
      { icon: "school", text: "工場{こうじょう}では、同{おな}じ形{かたち}の部品{ぶひん}をたくさんつくる。" },
      { icon: "notebook", text: "形{かたち}を写{うつ}しとって、同{おな}じ形{かたち}をかく。" },
    ],
    "ほうほう、合同{ごうどう}な形{かたち}なら、どれを使{つか}ってもぴったり合{あ}うんだ。こわれた部品{ぶひん}を取{と}りかえられるのも、同{おな}じ形{かたち}につくってあるからだよ。",
  ),
  "sansu5/zukei-no-kaku": w(
    [
      { photo: "/manabi/photo/wake-sansu5-zukei-no-kaku-1.webp", icon: "home", text: "ゆかにしきつめたタイルの角{かく}が、1つの点{てん}に集{あつ}まる。" },
      { icon: "school", text: "三角{さんかく}じょうぎを組{く}み合{あ}わせて、いろいろな角{かく}をつくる。" },
      { icon: "tree", text: "橋{はし}の骨組{ほねぐ}みの三角形{さんかくけい}。" },
    ],
    "ほうほう、三角形{さんかくけい}の角{かく}の和{わ}はいつも180°。はからなくても、分{わ}かっている角{かく}から計算{けいさん}でもとめられるんだ。どんな三角形{さんかくけい}でも成{な}り立{た}つのが、図形{ずけい}のおもしろさだよ。",
  ),
  "sansu5/seisu-no-seishitsu": w(
    [
      { photo: "/manabi/photo/wake-sansu5-seisu-no-seishitsu-1.webp", icon: "school", text: "クラスを2チームに分{わ}けるとき、人数{にんずう}が偶数{ぐうすう}ならぴったり。" },
      { icon: "car", text: "6分{ぷん}おきと8分{ぷん}おきに出{で}るバスが、つぎに同時{どうじ}に出{で}るのは何分{なんぷん}後{ご}。" },
      { icon: "bread", text: "パン12こと8こを、同{おな}じ数{かず}ずつあまりなくふくろに入{い}れる。" },
    ],
    "ほうほう、倍数{ばいすう}や約数{やくすう}を使{つか}うと、ぴったり分{わ}けられるか、いつそろうかが分{わ}かるんだ。時{じ}こく表{ひょう}やカレンダーにもかくれているよ。",
  ),
  "sansu5/bunsu-to-shosu": w(
    [
      { photo: "/manabi/photo/wake-sansu5-bunsu-to-shosu-1.webp", icon: "bread", text: "2まいのピザを3人{にん}で分{わ}けると、1人{ひとり}2/3まい。" },
      { icon: "run", text: "1/4kmは0.25km。" },
      { icon: "juice", text: "3Lを4人{にん}で分{わ}けると、1人{ひとり}3/4L。" },
    ],
    "ほうほう、わり算{ざん}の答{こた}えは分数{ぶんすう}で表{あらわ}せるんだ。わりきれないときも、分数{ぶんすう}ならぴったり書{か}けるよ。",
  ),
  "sansu5/bunsu-tashi-hiki": w(
    [
      { photo: "/manabi/photo/wake-sansu5-bunsu-tashi-hiki-1.webp", icon: "juice", text: "1/2Lと1/3Lのジュースを合{あ}わせると何{なん}L。" },
      { icon: "home", text: "レシピの1/4カップと1/3カップを合{あ}わせる。" },
      { icon: "rope", text: "3/4mのひもから1/6m切{き}りとる。" },
    ],
    "ほうほう、分母{ぶんぼ}をそろえると、大{おお}きさのちがう分数{ぶんすう}どうしもたしたりひいたりできるんだ。そろえてから計算{けいさん}するのは、たんいをそろえるのと同{おな}じ考{かんが}え方{かた}だよ。",
  ),
  "sansu5/heikin": w(
    [
      { photo: "/manabi/photo/wake-sansu5-heikin-1.webp", icon: "orange", text: "みかん5この重{おも}さから、1こあたりのおよその重{おも}さを出{だ}す。" },
      { icon: "run", text: "歩{ほ}はばの平均{へいきん}から、家{いえ}から学校{がっこう}までの道{みち}のりを見積{みつ}もる。" },
      { icon: "school", text: "1日{にち}に読{よ}む本{ほん}のページ数{すう}の平均{へいきん}。" },
    ],
    "ほうほう、平均{へいきん}を使{つか}うと、でこぼこをならして全体{ぜんたい}のようすをつかめるんだ。歩{ほ}はばを知{し}っていれば、歩数{ほすう}で長{なが}さをはかることもできるよ。",
  ),
  "sansu5/tan-iryou": w(
    [
      { photo: "/manabi/photo/wake-sansu5-tan-iryou-1.webp", icon: "school", text: "日野原市{ひのはらし}の人口密度{じんこうみつど}。人口{じんこう}÷面積{めんせき}で1km²あたりの人数{にんずう}を出{だ}す。" },
      { icon: "home", text: "部屋{へや}のこみぐあいを、1m²あたりの人数{にんずう}でくらべる。" },
      { icon: "bread", text: "大{だい}ぶくろと小{こ}ぶくろ、1gあたりどちらが安{やす}いか。" },
    ],
    "ほうほう、どちらか一方{いっぽう}を1にそろえると、量{りょう}が2つともちがっても公平{こうへい}にくらべられるんだ。お店{みせ}の値札{ねふだ}にも「100gあたり」と書{か}いてあるよ。",
  ),
  "sansu5/hayasa": w(
    [
      { photo: "/manabi/photo/wake-sansu5-hayasa-1.webp", icon: "car", text: "自動車{じどうしゃ}の時速{じそく}40km。1時間{じかん}に40km進{すす}む速{はや}さ。" },
      { icon: "run", text: "かけっこの速{はや}さを、1秒{びょう}あたりに進{すす}む長{なが}さでくらべる。" },
      { icon: "school", text: "家{いえ}から駅{えき}まで、歩{ある}くと何分{なんぷん}かかるかを考{かんが}える。" },
    ],
    "ほうほう、速{はや}さが分{わ}かれば、着{つ}く時{じ}こくを前{まえ}もって計算{けいさん}できるんだ。電車{でんしゃ}やバスの時{じ}こく表{ひょう}も、速{はや}さと道{みち}のりから作{つく}られているよ。",
  ),
  "sansu5/menseki-5": w(
    [
      { photo: "/manabi/photo/wake-sansu5-menseki-5-1.webp", icon: "home", text: "三角形{さんかくけい}の屋根{やね}に、何{なん}m²の板{いた}をはるか。" },
      { icon: "school", text: "花{か}だんを平行四辺形{へいこうしへんけい}にしたときの広{ひろ}さ。" },
      { icon: "tree", text: "地図{ちず}の形{かたち}を三角形{さんかくけい}に分{わ}けて、土地{とち}の広{ひろ}さを見積{みつ}もる。" },
    ],
    "ほうほう、切{き}ってうつせば、知{し}っている長方形{ちょうほうけい}の面積{めんせき}から公式{こうしき}が生{う}まれるんだ。むかしの人{ひと}も、土地{とち}を三角形{さんかくけい}に分{わ}けて広{ひろ}さをはかったよ。",
  ),
  "sansu5/wariai": w(
    [
      { photo: "/manabi/photo/wake-sansu5-wariai-1.webp", icon: "bread", text: "お店{みせ}の「30%引{ひ}き」。" },
      { icon: "school", text: "シュートが10回{かい}中{ちゅう}7回{かい}入{はい}ると、成功{せいこう}の割合{わりあい}は70%。" },
      { icon: "juice", text: "ジュースの「果{か}じゅう100%」。" },
    ],
    "ほうほう、割合{わりあい}を使{つか}うと、もとの数{かず}がちがっても、くらべられるんだ。ニュースやお店{みせ}で見{み}る「%」が読{よ}めると、かしこく買{か}い物{もの}できるよ。",
  ),
  "sansu5/obi-en-graph": w(
    [
      { photo: "/manabi/photo/wake-sansu5-obi-en-graph-1.webp", icon: "school", text: "日野原市{ひのはらし}の人口{じんこう}の年{ねん}れい別{べつ}の割合{わりあい}。" },
      { icon: "bento", text: "給食{きゅうしょく}で残{のこ}した物{もの}のしゅるいの割合{わりあい}。" },
      { icon: "home", text: "家{いえ}の1日{にち}の時間{じかん}の使{つか}い方{かた}。" },
    ],
    "ほうほう、帯{おび}グラフや円{えん}グラフは、全体{ぜんたい}の中{なか}でどれが大{おお}きいかがひと目{め}で分{わ}かるんだ。市{し}のお金{かね}の使{つか}い道{みち}も、円{えん}グラフで市民{しみん}に知{し}らされているよ。",
  ),
  "sansu5/sei-takakkei": w(
    [
      { photo: "/manabi/photo/wake-sansu5-sei-takakkei-1.webp", icon: "home", text: "はちのすの正六角形{せいろっかっけい}。すき間{ま}なくならぶ。" },
      { icon: "car", text: "タイヤが1回転{かいてん}すると、円周{えんしゅう}の長{なが}さだけ進{すす}む。" },
      { icon: "tree", text: "木{き}のみきのまわりをはかって、直径{ちょっけい}を見積{みつ}もる。" },
    ],
    "ほうほう、どんな大{おお}きさの円{えん}でも、円周{えんしゅう}は直径{ちょっけい}のおよそ3.14倍{ばい}なんだ。むかしから世界中{せかいじゅう}の人{ひと}がこの数{かず}を調{しら}べてきたよ。",
  ),
  "sansu5/kakuchu-enchu": w(
    [
      { photo: "/manabi/photo/wake-sansu5-kakuchu-enchu-1.webp", icon: "juice", text: "かんジュースは円柱{えんちゅう}の形{かたち}。" },
      { icon: "pencil", text: "えんぴつは六角柱{ろっかくちゅう}。転{ころ}がりにくい。" },
      { icon: "crayon", text: "展開図{てんかいず}をかいて、つつやはこをつくる。" },
    ],
    "ほうほう、展開図{てんかいず}をかけば、平{たい}らな紙{かみ}から立体{りったい}をつくれるんだ。はこやかんの多{おお}くは、1まいの板{いた}から組{く}み立{た}てられているよ。",
  ),
  /* ---------- 算数 6年 ---------- */
  "sansu6/taishou": w(
    [
      { photo: "/manabi/photo/wake-sansu6-taishou-1.webp", icon: "bug", text: "ちょうのはねは、線対称{せんたいしょう}な形{かたち}。" },
      { icon: "car", text: "車{くるま}のマークや、町{まち}の標識{ひょうしき}のデザイン。" },
      { icon: "flower", text: "花{はな}びらや雪{ゆき}の結晶{けっしょう}の形{かたち}。" },
    ],
    "ほうほう、対称{たいしょう}な形{かたち}は、見{み}る人{ひと}にととのった感{かん}じをあたえるんだ。家紋{かもん}やマークをつくる人{ひと}は、対称{たいしょう}を生{い}かしてデザインしているよ。",
  ),
  "sansu6/moji-to-shiki": w(
    [
      { photo: "/manabi/photo/wake-sansu6-moji-to-shiki-1.webp", icon: "bread", text: "1こx円{えん}のパンを5こ買{か}うと、代金{だいきん}はx×5円{えん}。" },
      { icon: "school", text: "a人{にん}ずつ4つのはんに分{わ}かれると、全部{ぜんぶ}でa×4人{にん}。" },
      { icon: "run", text: "1しゅうxmのコースを3しゅう走{はし}る。" },
    ],
    "ほうほう、文字{もじ}を使{つか}うと、数{かず}がかわっても使{つか}える式{しき}が1つで書{か}けるんだ。中学校{ちゅうがっこう}の数学{すうがく}は、この文字{もじ}の式{しき}から始{はじ}まるよ。",
  ),
  "sansu6/bunsu-kakezan": w(
    [
      { photo: "/manabi/photo/wake-sansu6-bunsu-kakezan-1.webp", icon: "crayon", text: "1dLで4/5m²ぬれるペンキ。2/3dLでは何{なん}m²。" },
      { icon: "rope", text: "1mの重{おも}さが3/4kgのぼう。2/5mでは何{なん}kg。" },
      { icon: "home", text: "レシピの3/4倍{ばい}の量{りょう}でつくる。" },
    ],
    "ほうほう、分数{ぶんすう}どうしのかけ算{ざん}も、1あたり×いくつ分{ぶん}と同{おな}じ考{かんが}え方{かた}なんだ。分母{ぶんぼ}どうし、分子{ぶんし}どうしをかければ答{こた}えが出{で}るよ。",
  ),
  "sansu6/bunsu-warizan": w(
    [
      { photo: "/manabi/photo/wake-sansu6-bunsu-warizan-1.webp", icon: "rope", text: "3/4mで3/5kgのぼう。1mでは何{なん}kg。" },
      { icon: "juice", text: "2Lのジュースを1/4Lずつ分{わ}けると何{なん}ばい。" },
      { icon: "crayon", text: "2/3dLで4/5m²ぬれるペンキ。1dLでは何{なん}m²。" },
    ],
    "わる数{かず}の逆数{ぎゃくすう}をかけると、分数{ぶんすう}のわり算{ざん}もかけ算{ざん}にできるんだ。分数{ぶんすう}でわると答{こた}えが大{おお}きくなることもある、というのもおもしろいところだよ。",
    "noppy",
  ),
  "sansu6/hi": w(
    [
      { photo: "/manabi/photo/wake-sansu6-hi-1.webp", icon: "juice", text: "ジュースのもとと水{みず}を1:4でまぜる。" },
      { icon: "home", text: "ドレッシングのすとサラダ油{ゆ}を2:3でつくる。" },
      { icon: "school", text: "テレビやスマホの画面{がめん}のたてとよこ。" },
    ],
    "ほうほう、比{ひ}を使{つか}うと、量{りょう}をふやしてもへらしても、同{おな}じ味{あじ}や同{おな}じ形{かたち}をつくれるんだ。料理{りょうり}や写真{しゃしん}の大{おお}きさをかえるときに使{つか}われているよ。",
  ),
  "sansu6/kakudai-shukuzu": w(
    [
      { photo: "/manabi/photo/wake-sansu6-kakudai-shukuzu-1.webp", icon: "school", text: "日野原市{ひのはらし}の地図{ちず}は、実際{じっさい}の長{なが}さを縮{ちぢ}めてかいた縮図{しゅくず}。" },
      { icon: "home", text: "家{いえ}の間取{まど}り図{ず}。" },
      { icon: "tree", text: "影{かげ}の長{なが}さから、木{き}の高{たか}さを求{もと}める。" },
    ],
    "ほうほう、縮図{しゅくず}を使{つか}うと、はかれない高{たか}さやきょりも計算{けいさん}で求{もと}められるんだ。地図{ちず}や設計図{せっけいず}は、この考{かんが}え方{かた}でつくられているよ。",
  ),
  "sansu6/en-no-menseki": w(
    [
      { photo: "/manabi/photo/wake-sansu6-en-no-menseki-1.webp", icon: "bread", text: "ピザのMサイズとLサイズ、どれだけ広{ひろ}さがちがう。" },
      { icon: "flower", text: "円{まる}い花{か}だんに、何{なん}m²の土{つち}を入{い}れるか。" },
      { icon: "water", text: "スプリンクラーが水{みず}をまく円{えん}の広{ひろ}さ。" },
    ],
    "ほうほう、円{えん}を細{こま}かく分{わ}けて並{なら}べかえると、長方形{ちょうほうけい}に近{ちか}づくんだ。曲{ま}がった形{かたち}の広{ひろ}さも、計算{けいさん}で求{もと}められるよ。",
  ),
  "sansu6/kakuchu-taiseki": w(
    [
      { photo: "/manabi/photo/wake-sansu6-kakuchu-taiseki-1.webp", icon: "juice", text: "かんジュースに入{はい}る量{りょう}を、底{てい}面積{めんせき}×高{たか}さで求{もと}める。" },
      { icon: "water", text: "円柱{えんちゅう}の水{すい}そうに入{はい}る水{みず}の量{りょう}。" },
      { icon: "home", text: "三角柱{さんかくちゅう}の形{かたち}のテントの中{なか}の広{ひろ}さ。" },
    ],
    "ほうほう、底{てい}面積{めんせき}×高{たか}さで、いろいろな柱{はしら}の体積{たいせき}がまとめて求{もと}められるんだ。かんやタンクをつくる人{ひと}は、この計算{けいさん}で量{りょう}を決{き}めているよ。",
  ),
  "sansu6/hirei-hanpirei": w(
    [
      { photo: "/manabi/photo/wake-sansu6-hirei-hanpirei-1.webp", icon: "notebook", text: "紙{かみ}のたばの重{おも}さから、まい数{すう}を求{もと}める。" },
      { icon: "car", text: "同{おな}じ道{みち}のりを行{い}くとき、速{はや}さと時間{じかん}は反比例{はんぴれい}。" },
      { icon: "candy", text: "あめを分{わ}ける人数{にんずう}と、1人{ひとり}分{ぶん}の数{かず}。" },
    ],
    "ほうほう、比例{ひれい}か反比例{はんぴれい}かが分{わ}かると、はからなくても予想{よそう}できるんだ。くぎの本数{ほんすう}を重{おも}さで数{かぞ}えるお店{みせ}もあるよ。",
  ),
  "sansu6/narabekata": w(
    [
      { photo: "/manabi/photo/wake-sansu6-narabekata-1.webp", icon: "run", text: "リレーで4人{にん}の走{はし}るじゅん番{ばん}は、何通{なんとお}りあるかな。" },
      { icon: "bento", text: "給食{きゅうしょく}のおかず2品{ひん}の組{く}み合{あ}わせ。" },
      { icon: "school", text: "4チームで試合{しあい}をするとき、全部{ぜんぶ}で何{なん}試合{しあい}。" },
    ],
    "ほうほう、樹形図{じゅけいず}や表{ひょう}にすると、落{お}ちや重{かさ}なりなく数{かぞ}えられるんだ。かぎの番号{ばんごう}やパスワードが何通{なんとお}りあるかも、この考{かんが}え方{かた}で分{わ}かるよ。",
  ),
  "sansu6/data-no-shirabekata": w(
    [
      { photo: "/manabi/photo/wake-sansu6-data-no-shirabekata-1.webp", icon: "school", text: "クラスの通学{つうがく}時間{じかん}を調{しら}べて、ドットプロットにする。" },
      { icon: "run", text: "ソフトボール投{な}げの記録{きろく}を、平均値{へいきんち}・中央値{ちゅうおうち}でくらべる。" },
      { icon: "sun", text: "日野原市{ひのはらし}の気温{きおん}の記録{きろく}から、ふだんの気温{きおん}を考{かんが}える。" },
    ],
    "ほうほう、データを集{あつ}めてまとめると、思{おも}いこみではなく、たしかな理由{りゆう}をもって判断{はんだん}できるんだ。市{し}の計画{けいかく}も、データを調{しら}べてから決{き}めているよ。",
  ),
  "sansu6/oyoso-no-katachi": w(
    [
      { photo: "/manabi/photo/wake-sansu6-oyoso-no-katachi-1.webp", icon: "tree", text: "日野原市{ひのはらし}の形{かたち}を、およその図形{ずけい}とみて広{ひろ}さを見積{みつ}もる。" },
      { icon: "school", text: "校庭{こうてい}の広{ひろ}さを、長方形{ちょうほうけい}とみて求{もと}める。" },
      { icon: "bento", text: "おべんとうばこの容積{ようせき}を、直方体{ちょくほうたい}とみて見積{みつ}もる。" },
    ],
    "知{し}っている形{かたち}とみれば、きちんとした形{かたち}でないものも、およその大{おお}きさが分{わ}かるんだ。6年間{ねんかん}で学{まな}んだ形{かたち}の知識{ちしき}が、ここで役{やく}に立{た}つよ。",
    "hinopon",
  ),
  /* ---------- おんがく 1ねん ---------- */
  "seikatsu1/haku": w(
    [
      { photo: "/manabi/photo/wake-ongaku1-haku-1.webp", icon: "school", text: "うんどうかいの こうしんで、足{あし}を はくに あわせる。" },
      { photo: "/manabi/photo/wake-ongaku1-haku-2.webp", icon: "heart", text: "走{はし}った あとの しんぞうの ドキドキ。" },
      { photo: "/manabi/photo/wake-ongaku1-haku-3.webp", icon: "drum", text: "おまつりの たいこに あわせて 手{て}を たたく。" },
    ],
    "ほうほう、はくが あるから、たくさんの 人{ひと}が いっしょに うたったり おどったり できるんだ。むかしから、しごとの うたや おまつりで はくを あわせて きたよ。",
  ),
  "seikatsu1/rizumu": w(
    [
      { photo: "/manabi/photo/wake-ongaku1-rizumu-1.webp", icon: "rope", text: "大{だい}なわとびの「たん・たん」に あわせて とぶ。" },
      { photo: "/manabi/photo/wake-ongaku1-rizumu-2.webp", icon: "hands", text: "てあそびうたで、手{て}を たたく。" },
      { photo: "/manabi/photo/wake-ongaku1-rizumu-3.webp", icon: "run", text: "スキップの「たた・たた」。" },
    ],
    "ほうほう、リズムを 口{くち}で 言{い}えると、まねしたり つくったり できるんだ。ことばの 中{なか}にも リズムが かくれて いるよ。",
  ),
  "seikatsu1/koe": w(
    [
      { icon: "school", text: "朝{あさ}の 会{かい}で、みんなで うたう とき。" },
      { icon: "home", text: "おうちの 人{ひと}に、はっきりした 声{こえ}で つたえる とき。" },
      { icon: "play", text: "こうえんで、とおくの 友{とも}だちを よぶ とき。" },
    ],
    "ほうほう、どならずに ひびく 声{こえ}は、のどを いためずに 遠{とお}くまで とどくんだ。うたう 人{ひと}も、こうやって 声{こえ}を そだてて いるよ。",
  ),
  "seikatsu1/kenban": w(
    [
      { icon: "school", text: "音楽{おんがく}の 時間{じかん}に、けんばんハーモニカで ドレミを ふく。" },
      { icon: "home", text: "おうちで、しって いる うたを さがして ひく。" },
      { icon: "note", text: "うたの はじめの 音{おと}を、ドレミで 言{い}って みる。" },
    ],
    "ほうほう、音{おと}に 名前{なまえ}が あるから、ほかの 人{ひと}に「この 音{おと}だよ」と つたえられるんだ。ドレミで 書{か}いて おけば、ほかの 人{ひと}も 同{おな}じ うたを ひけるよ。",
  ),
  "seikatsu1/gakki-no-oto": w(
    [
      { photo: "/manabi/photo/wake-ongaku1-gakki-no-oto-1.webp", icon: "drum", text: "おまつりの たいこの ドーンと ひびく 音{おと}。" },
      { photo: "/manabi/photo/wake-ongaku1-gakki-no-oto-2.webp", icon: "school", text: "うんどうかいで ならす 大{だい}だいこ。" },
      { photo: "/manabi/photo/wake-ongaku1-gakki-no-oto-3.webp", icon: "note", text: "クリスマスの すずの シャンシャンと いう 音{おと}。" },
    ],
    "ほうほう、がっきごとに ちがう ねいろが あるから、音楽{おんがく}は ゆたかに なるんだ。みじかな ものでも、たたき方{かた}で いろいろな 音{おと}が 出{だ}せるよ。",
  ),
  "seikatsu1/oto-de-ohanashi": w(
    [
      { icon: "umbrella", text: "雨{あめ}の 日{ひ}の ポツポツ・ザーザーを 音{おと}で あらわす。" },
      { icon: "book", text: "えほんの ばめんに、音{おと}を つけて よむ。" },
      { icon: "tree", text: "かぜで はっぱが ゆれる 音{おと}を まねする。" },
    ],
    "ほうほう、音{おと}の 数{かず}や つよさを かえると、ことばを つかわなくても ようすが つたわるんだ。えいがや テレビの 音{おと}も、こうやって つくられて いるよ。",
  ),
  "seikatsu1/kiite-tanoshimou": w(
    [
      { photo: "/manabi/photo/wake-ongaku1-kansho-1.webp", icon: "home", text: "テレビや ラジオから ながれる 音楽{おんがく}を きく。" },
      { photo: "/manabi/photo/wake-ongaku1-kansho-2.webp", icon: "school", text: "うんどうかいの 音楽{おんがく}は、はやいかな おそいかな。" },
      { photo: "/manabi/photo/wake-ongaku1-kansho-3.webp", icon: "note", text: "コンサートで、強{つよ}い 音{おと}と 弱{よわ}い 音{おと}を きく。" },
    ],
    "ほうほう、はやさ・強{つよ}さ・高{たか}さに 耳{みみ}を すますと、同{おな}じ 音楽{おんがく}でも きこえかたが かわるんだ。音楽{おんがく}を つくる 人{ひと}は、この 3つを くふうして いるよ。",
  ),
  "seikatsu1/awaseyou": w(
    [
      { icon: "school", text: "がっそうで、みんなの 音{おと}を あわせる。" },
      { icon: "hands", text: "手{て}びょうしを そろえる とき。" },
      { icon: "play", text: "大{おお}なわで「せーの」と 声{こえ}を あわせる。" },
    ],
    "ほかの 人{ひと}の 音{おと}を よく きくと、1人{ひとり}では 出{だ}せない 大{おお}きな 音楽{おんがく}が できるんだ。あわせる ことは、なかまと 何{なに}かを する ときの 大事{だいじ}な ちからだよ。",
    "hinopon",
  ),
  /* ---------- たいいく 1ねん ---------- */
  "seikatsu1/karada-hogushi": w(
    [
      { icon: "school", text: "じゅぎょうの はじめに、からだを ほぐす。" },
      { icon: "home", text: "朝{あさ} おきた とき、のびを する。" },
      { icon: "sun", text: "さむい 日{ひ}に、からだを うごかして ぽかぽかに する。" },
    ],
    "ほうほう、からだを うごかすと、気{き}もちも すっきり するんだ。おとなも、しごとの あいまに からだを ほぐして いるよ。",
  ),
  "seikatsu1/iroiro-na-ugoki": w(
    [
      { icon: "play", text: "こうえんの へいの 上{うえ}を、バランスを とって あるく。" },
      { icon: "run", text: "けんけんぱで あそぶ。" },
      { icon: "home", text: "くつしたを はく とき、かたあしで 立{た}つ。" },
    ],
    "ほうほう、バランスが とれると、ころびにくく なるんだ。どんな スポーツも、この うごきが もとに なって いるよ。",
  ),
  "seikatsu1/oniasobi": w(
    [
      { icon: "play", text: "こうえんで、友{とも}だちと おにごっこ。" },
      { icon: "school", text: "やすみじかんの こおりおに。" },
      { icon: "run", text: "うんどうかいの しっぽとり。" },
    ],
    "ほうほう、まわりを 見{み}て うごく ちからは、みちを あるく ときにも 大切{たいせつ}なんだ。きまりを まもると、みんなが たのしく あそべるよ。",
  ),
  "seikatsu1/kakekko": w(
    [
      { icon: "school", text: "うんどうかいの かけっこや リレー。" },
      { icon: "run", text: "バトンを つないで、チームで 走{はし}る。" },
      { icon: "play", text: "こうえんで、木{き}まで きょうそう。" },
    ],
    "ほうほう、ゴールの さきを 見{み}ると、まっすぐ 走{はし}れるんだ。リレーは、みんなで ちからを あわせる たのしさが あるよ。",
  ),
  "seikatsu1/mizuasobi": w(
    [
      { icon: "water", text: "プールの じゅぎょう。" },
      { icon: "home", text: "おふろで、かおを 水{みず}に つける れんしゅう。" },
      { icon: "sun", text: "夏{なつ}の 川{かわ}や 海{うみ}で あそぶ とき。" },
    ],
    "ほうほう、水{みず}の きまりを まもると、じぶんの いのちを まもれるんだ。おとなと いっしょに 入{はい}るのも、大事{だいじ}な きまりだよ。",
    "harasensei",
  ),
  "seikatsu1/mat-tetsubou": w(
    [
      { icon: "play", text: "こうえんの てつぼうや すべりだい。" },
      { icon: "school", text: "体育館{たいいくかん}の マットで まえころがり。" },
      { icon: "home", text: "ふとんの 上{うえ}で、ゆりかご。" },
    ],
    "ほうほう、あごを ひいて まるく なると、ころんだ ときに あたまを まもれるんだ。あそびの 中{なか}で、じぶんの からだの つかい方{かた}を おぼえて いくよ。",
  ),
  "seikatsu1/ball": w(
    [
      { icon: "ball", text: "こうえんで、キャッチボール。" },
      { icon: "school", text: "やすみじかんの ドッジボール。" },
      { icon: "play", text: "ボールを まとに あてて あそぶ。" },
    ],
    "ほうほう、なげる 手{て}と はんたいの 足{あし}を 出{だ}すと、ボールが とおくまで とぶんだ。野球{やきゅう}の せんしゅも、同{おな}じ うごきを して いるよ。",
  ),
  "seikatsu1/hyougen": w(
    [
      { icon: "rabbit", text: "うんどうかいの ダンスで、どうぶつに なって おどる。" },
      { icon: "school", text: "がくしゅうはっぴょうかいの げき。" },
      { icon: "home", text: "おうちの 人{ひと}と、どうぶつ あてっこ あそび。" },
    ],
    "ほうほう、とくちょうを さがして からだで あらわすと、ことばが なくても つたわるんだ。ダンスや げきは、こうやって つくられて いるよ。",
  ),
  "seikatsu1/rhythm-asobi": w(
    [
      { icon: "note", text: "すきな 音楽{おんがく}に あわせて、からだを うごかす。" },
      { icon: "school", text: "うんどうかいの ダンス。" },
      { icon: "drum", text: "おまつりの おどりで、たいこに あわせる。" },
    ],
    "ほうほう、はくに あわせて うごくと、みんなと うごきが そろうんだ。むかしから、おまつりの おどりで 人{ひと}は いっしょに うごいて きたよ。",
  ),
  "seikatsu1/tobu": w(
    [
      { icon: "rope", text: "やすみじかんの なわとび。" },
      { icon: "play", text: "こうえんで、ケンパーあそび。" },
      { icon: "school", text: "体育{たいいく}の じゅぎょうの とびばこ。" },
    ],
    "ほうほう、リズムよく とぶと、つかれにくく、たくさん とべるんだ。とぶ ちからは、走{はし}る ときにも つかうよ。",
  ),
};
