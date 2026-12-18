import type { Unit } from "./types";
import { WAKES_KYOUIKU } from "./wakes-kyouiku";

/*
 * 「どこで つかう?」(まなぶ わけ)の 本文。Unit.wake が ない 単元は ここを 見る(国語・生活・図工・道徳 1年)。
 * 決まり: docs/manabi-hensan.md 4.4。場面3つ(くらし・社会、各1文)+ なかまの ひとこと(人が なぜ 大切に して きたか・わかると 何が できるか)。
 * その 単元で 出た ことばだけ つかい、新しい ことばを 足さない。決まった 文を くりかえさない。
 */
type W = NonNullable<Unit["wake"]>;
const w = (scenes: W["scenes"], wow: string, who?: W["who"]): W => ({ scenes, wow, who });

export const WAKES: Record<string, W> = {
  /* 算数 1〜6年・音楽・体育 1年は wakes-kyouiku.ts */
  ...WAKES_KYOUIKU,
  /* ---------- こくご 1ねん ---------- */
  "kokugo1/koe-ni-dashite": w(
    [
      { photo: "/manabi/photo/wake-kokugo1-koe-ni-dashite-1.webp", icon: "school", text: "朝{あさ}の 会{かい}で、みんなの 前{まえ}で 話{はな}す とき。" },
      { photo: "/manabi/photo/wake-kokugo1-koe-ni-dashite-2.webp", icon: "home", text: "おうちで「いただきます」「ごちそうさま」を 言{い}う とき。" },
      { photo: "/manabi/photo/wake-kokugo1-koe-ni-dashite-3.webp", icon: "book", text: "えほんを 小{ちい}さい 子{こ}に 読{よ}んで あげる とき。" },
    ],
    "ほうほう、声{こえ}は、とどいて はじめて つたわるんだ。口{くち}の 形{かたち}と 声{こえ}の 大{おお}きさを えらべると、言{い}いたい ことが ちゃんと 相手{あいて}に とどくよ。",
  ),
  "kokugo1/hiragana": w(
    [
      { photo: "/manabi/photo/wake-kokugo1-hiragana-1.webp", icon: "notebook", text: "ノートや もちものに、自分{じぶん}の 名前{なまえ}を 書{か}く とき。" },
      { photo: "/manabi/photo/wake-kokugo1-hiragana-2.webp", icon: "home", text: "おうちの 人{ひと}に、てがみを 書{か}く とき。" },
      { photo: "/manabi/photo/wake-kokugo1-hiragana-3.webp", icon: "school", text: "まちの かんばんや お店{みせ}の 名前{なまえ}を 読{よ}む とき。" },
    ],
    "ほうほう、文字{もじ}が 書{か}けると、その 場{ば}に いない 人{ひと}にも 思{おも}いが つたわるんだ。むかしの 人{ひと}が 書{か}いた ことを、いまの わたしたちが 読{よ}めるのも、文字{もじ}の おかげだよ。",
  ),
  "kokugo1/kotoba-atsume": w(
    [
      { photo: "/manabi/photo/wake-kokugo1-kotoba-atsume-1.webp", icon: "apple", text: "スーパーの うりばは、くだもの・やさいの ように 仲間{なかま}ごとに わかれて いる。" },
      { photo: "/manabi/photo/wake-kokugo1-kotoba-atsume-2.webp", icon: "book", text: "図書館{としょかん}の 本{ほん}も、仲間{なかま}ごとに ならんで いる。" },
      { photo: "/manabi/photo/wake-kokugo1-kotoba-atsume-3.webp", icon: "play", text: "しりとりで、友{とも}だちと 言葉{ことば}を つなげて あそぶ。" },
    ],
    "ほうほう、言葉{ことば}を 仲間{なかま}に わけると、さがしたい ものが すぐ 見{み}つかるんだ。知{し}って いる 言葉{ことば}が ふえるほど、気持{きも}ちも ぴったり 言{い}えるように なるよ。",
  ),
  "kokugo1/tokubetsu-na-oto": w(
    [
      { photo: "/manabi/photo/wake-kokugo1-tokubetsu-na-oto-1.webp", icon: "home", text: "「お母{かあ}さん」「お父{とう}さん」と 書{か}く とき。" },
      { photo: "/manabi/photo/wake-kokugo1-tokubetsu-na-oto-2.webp", icon: "school", text: "「きゅうしょく」「がっこう」の ように、毎日{まいにち} つかう 言葉{ことば}。" },
      { photo: "/manabi/photo/wake-kokugo1-tokubetsu-na-oto-3.webp", icon: "car", text: "「きっぷ」や「ちゅうしゃじょう」の かんばん。" },
    ],
    "ほうほう、小{ちい}さい 字{じ}が 1つ ちがうだけで、「きって」と「きて」の ように いみが かわるんだ。正{ただ}しく 書{か}けると、読{よ}む 人{ひと}が まよわないよ。",
  ),
  "kokugo1/ha-he-wo": w(
    [
      { photo: "/manabi/photo/wake-kokugo1-ha-he-wo-1.webp", icon: "notebook", text: "「ぼくは」「こうえんへ」「ボールを」と、にっきを 書{か}く とき。" },
      { photo: "/manabi/photo/wake-kokugo1-ha-he-wo-2.webp", icon: "home", text: "おうちの 人{ひと}への てがみ。" },
      { photo: "/manabi/photo/wake-kokugo1-ha-he-wo-3.webp", icon: "book", text: "えほんの 文{ぶん}にも、「は」「へ」「を」が たくさん 出{で}て くる。" },
    ],
    "ほうほう、「は」「へ」「を」は、言葉{ことば}と 言葉{ことば}を つなぐ 小{ちい}さな のりなんだ。これが あるから、だれが どこへ 何{なに}を したのかが わかるよ。",
  ),
  "kokugo1/bun-wo-tsukurou": w(
    [
      { photo: "/manabi/photo/wake-kokugo1-bun-wo-tsukurou-1.webp", icon: "home", text: "おうちの 人{ひと}に、今日{きょう} あった ことを 話{はな}す とき。" },
      { photo: "/manabi/photo/wake-kokugo1-bun-wo-tsukurou-2.webp", icon: "school", text: "先生{せんせい}に「ともだちが ころんで けがを しました」と しらせる とき。" },
      { photo: "/manabi/photo/wake-kokugo1-bun-wo-tsukurou-3.webp", icon: "notebook", text: "にっきや かんさつカードを 書{か}く とき。" },
    ],
    "ほうほう、「だれが」と「どうする」が そろうと、その 場{ば}に いなかった 人{ひと}にも ようすが つたわるんだ。こまった ときに 大人{おとな}に しらせるのにも、とても 大切{たいせつ}だよ。",
  ),
  "kokugo1/kuma-to-ame": w(
    [
      { photo: "/manabi/photo/wake-kokugo1-kuma-to-ame-1.webp", icon: "umbrella", text: "雨{あめ}の 日{ひ}、かさを わすれた 友{とも}だちを 見{み}た とき。" },
      { photo: "/manabi/photo/wake-kokugo1-kuma-to-ame-2.webp", icon: "book", text: "ほかの お話{はなし}を 読{よ}む とき、出{で}て くる 人{ひと}の 気持{きも}ちを そうぞうする。" },
      { photo: "/manabi/photo/wake-kokugo1-kuma-to-ame-3.webp", icon: "hands", text: "だれかに たすけて もらった ことを 思{おも}い出{だ}す とき。" },
    ],
    "ほうほう、お話{はなし}を 読{よ}むと、自分{じぶん}では ない だれかの 気持{きも}ちに なって みる ことが できるんだ。それが、本{ほん}を 読{よ}む おもしろさの 1つだよ。",
  ),
  "kokugo1/kuten-kagi": w(
    [
      { photo: "/manabi/photo/wake-kokugo1-kuten-kagi-1.webp", icon: "book", text: "えほんを 読{よ}む とき、「 」の ところは 話{はな}す 人{ひと}に なりきって 読{よ}む。" },
      { photo: "/manabi/photo/wake-kokugo1-kuten-kagi-2.webp", icon: "notebook", text: "てがみや にっきを、読{よ}みやすく 書{か}く とき。" },
      { photo: "/manabi/photo/wake-kokugo1-kuten-kagi-3.webp", icon: "school", text: "まんがの ふきだしも、「 」と 同{おな}じ やくめ。" },
    ],
    "ほうほう、「、」と「。」が ないと、どこで 区切{くぎ}って 読{よ}むのか わからなく なるんだ。読{よ}む 人{ひと}の ことを 考{かんが}えて つける しるしなんだよ。",
  ),
  "kokugo1/asagao-no-ichinen": w(
    [
      { photo: "/manabi/photo/wake-kokugo1-asagao-no-ichinen-1.webp", icon: "bento", text: "おべんとうの 作{つく}り方{かた}や、りょうりの レシピ。" },
      { photo: "/manabi/photo/wake-kokugo1-asagao-no-ichinen-2.webp", icon: "play", text: "あたらしい あそびの ルールを 友{とも}だちに 教{おし}える とき。" },
      { photo: "/manabi/photo/wake-kokugo1-asagao-no-ichinen-3.webp", icon: "asagao", text: "あさがおの かんさつカードに、そだつ じゅんばんを 書{か}く とき。" },
    ],
    "ほうほう、「まず」「つぎに」が あると、はじめて する 人{ひと}でも まよわずに できるんだ。せつめいの 文{ぶん}は、読{よ}む 人{ひと}を たすける 文{ぶん}なんだよ。",
  ),
  "kokugo1/kanji-no-hajimari": w(
    [
      { photo: "/manabi/photo/wake-kokugo1-kanji-no-hajimari-1.webp", icon: "car", text: "えきや 道{みち}の かんばんに、「山」「川」の 字{じ}が ある。" },
      { photo: "/manabi/photo/wake-kokugo1-kanji-no-hajimari-2.webp", icon: "tree", text: "「木」が 2つで「林」。こうえんの かんばんでも 見{み}つかるかも。" },
      { photo: "/manabi/photo/wake-kokugo1-kanji-no-hajimari-3.webp", icon: "home", text: "カレンダーの「日」「月」「火」「水」「木」。" },
    ],
    "ほうほう、漢字{かんじ}は、むかしの 人{ひと}が ものの 形{かたち}を 絵{え}に かいた ところから 生{う}まれたんだ。1字{じ}で いみが わかるから、かんばんでも すばやく 読{よ}めるよ。",
  ),
  "kokugo1/jungo-yoku-hanasou": w(
    [
      { photo: "/manabi/photo/wake-kokugo1-jungo-yoku-hanasou-1.webp", icon: "bento", text: "ゆうごはんの とき、今日{きょう}の ことを 家族{かぞく}に 話{はな}す。" },
      { photo: "/manabi/photo/wake-kokugo1-jungo-yoku-hanasou-2.webp", icon: "school", text: "朝{あさ}の 会{かい}の スピーチ。" },
      { photo: "/manabi/photo/wake-kokugo1-jungo-yoku-hanasou-3.webp", icon: "parent", text: "まいごに なった とき、「いつ」「どこで」を 大人{おとな}に つたえる。" },
    ],
    "ほうほう、話{はな}す じゅんばんが そろって いると、聞{き}く 人{ひと}の 頭{あたま}に ようすが すっと うかぶんだ。さいごまで 聞{き}いて もらえると、話{はな}す 人{ひと}も うれしいね。",
  ),
  "kokugo1/nikki": w(
    [
      { photo: "/manabi/photo/wake-kokugo1-nikki-1.webp", icon: "notebook", text: "夏{なつ}休{やす}みの えにっき。" },
      { photo: "/manabi/photo/wake-kokugo1-nikki-2.webp", icon: "home", text: "おじいさん・おばあさんへの てがみに、さいきん あった ことを 書{か}く。" },
      { photo: "/manabi/photo/wake-kokugo1-nikki-3.webp", icon: "book", text: "大人{おとな}も、しごとの きろくを 毎日{まいにち} 書{か}いて いる。" },
    ],
    "ほうほう、書{か}いて おくと、何{なん}年{ねん}たっても その 日{ひ}の ことを 思{おも}い出{だ}せるんだ。むかしの 人{ひと}の 日{にっ}記{き}から、むかしの くらしが わかる ことも あるよ。",
  ),
  "kokugo1/mukashibanashi": w(
    [
      { photo: "/manabi/photo/wake-kokugo1-mukashibanashi-1.webp", icon: "home", text: "おじいさん・おばあさんが 子{こ}どもの ころに 聞{き}いた お話{はなし}。" },
      { photo: "/manabi/photo/wake-kokugo1-mukashibanashi-2.webp", icon: "book", text: "図書館{としょかん}の むかしばなしの たな。" },
      { photo: "/manabi/photo/wake-kokugo1-mukashibanashi-3.webp", icon: "school", text: "おゆうぎ会{かい}の げきの お話{はなし}。" },
    ],
    "ほうほう、むかしばなしは、本{ほん}が なかった ころから、人{ひと}から 人{ひと}へ 話{はな}して つたえられて きたんだ。だから、くりかえしの 言葉{ことば}で おぼえやすく なって いるんだよ。",
  ),
  "kokugo1/teinei-na-kotoba": w(
    [
      { photo: "/manabi/photo/wake-kokugo1-teinei-na-kotoba-1.webp", icon: "apple", text: "お店{みせ}で「これを ください」と 言{い}う とき。" },
      { photo: "/manabi/photo/wake-kokugo1-teinei-na-kotoba-2.webp", icon: "school", text: "しょくいんしつで「しつれいします」と 言{い}う とき。" },
      { photo: "/manabi/photo/wake-kokugo1-teinei-na-kotoba-3.webp", icon: "home", text: "でんわで「もしもし、たなかです」と 名{な}のる とき。" },
    ],
    "ほうほう、ていねいな 言葉{ことば}は、はじめて 会{あ}う 人{ひと}にも「大切{たいせつ}に 思{おも}って いますよ」と つたえる 言葉{ことば}なんだ。つかいわけられると、大人{おとな}とも 気持{きも}ちよく 話{はな}せるよ。",
  ),
  "kokugo1/kanji-wo-tsukaou": w(
    [
      { photo: "/manabi/photo/wake-kokugo1-kanji-wo-tsukaou-1.webp", icon: "home", text: "カレンダーの「一日」「二日」「三日」。" },
      { photo: "/manabi/photo/wake-kokugo1-kanji-wo-tsukaou-2.webp", icon: "apple", text: "お店{みせ}の ねだんの「百円」「千円」。" },
      { photo: "/manabi/photo/wake-kokugo1-kanji-wo-tsukaou-3.webp", icon: "pencil", text: "えんぴつ「一本」、紙{かみ}「一まい」と かぞえる とき。" },
    ],
    "ほうほう、同{おな}じ「一」でも、何{なに}を かぞえるかで 読{よ}み方{かた}が かわるんだ。かぞえかたが わかると、かいものや 日{ひ}づけの 話{はなし}が ぐんと わかりやすく なるよ。",
  ),
  "kokugo1/yonde-tsutaeyou": w(
    [
      { photo: "/manabi/photo/wake-kokugo1-yonde-tsutaeyou-1.webp", icon: "book", text: "図書館{としょかん}の「おすすめの 本{ほん}」の コーナー。" },
      { photo: "/manabi/photo/wake-kokugo1-yonde-tsutaeyou-2.webp", icon: "school", text: "友{とも}だちに、すきな 本{ほん}を すすめる とき。" },
      { photo: "/manabi/photo/wake-kokugo1-yonde-tsutaeyou-3.webp", icon: "home", text: "おうちの 人{ひと}と、いっしょに 読{よ}む 本{ほん}を えらぶ とき。" },
    ],
    "ほうほう、すきな わけを 言葉{ことば}に すると、自分{じぶん}が 何{なに}に わくわくしたのかが はっきり するんだ。その 本{ほん}を、まだ 知{し}らない だれかに とどける ことも できるよ。",
  ),
  "kokugo1/kotoba-asobi": w(
    [
      { photo: "/manabi/photo/wake-kokugo1-kotoba-asobi-1.webp", icon: "car", text: "車{くるま}の 中{なか}で、家族{かぞく}と しりとりや なぞなぞ。" },
      { photo: "/manabi/photo/wake-kokugo1-kotoba-asobi-2.webp", icon: "home", text: "「たけやぶ やけた」の ような かいぶんを、家族{かぞく}に 出{だ}して みる。" },
      { photo: "/manabi/photo/wake-kokugo1-kotoba-asobi-3.webp", icon: "book", text: "テレビや ポスターの しゃれた 言葉{ことば}。" },
    ],
    "言葉{ことば}は、つたえる だけで なく、あそぶ ことも できるんだ。音{おと}や いみを 入{い}れかえて あそべるのは、言葉{ことば}を よく 知{し}って いる しょうこだよ。",
    "hinopon",
  ),

  /* ---------- せいかつ 1ねん ---------- */
  "seikatsu1/gakkou-tanken": w(
    [
      { photo: "/manabi/photo/wake-seikatsu1-gakkou-tanken-1.webp", icon: "heart", text: "けがを したら ほけんしつへ。" },
      { photo: "/manabi/photo/wake-seikatsu1-gakkou-tanken-2.webp", icon: "book", text: "本{ほん}を かりたい ときは としょしつへ。" },
      { photo: "/manabi/photo/wake-seikatsu1-gakkou-tanken-3.webp", icon: "bento", text: "毎日{まいにち}の 給食{きゅうしょく}を 作{つく}って くれる 人{ひと}が いる。" },
    ],
    "ほうほう、学校{がっこう}は、たくさんの 人{ひと}が 力{ちから}を 合{あ}わせて うごいて いるんだ。どこに だれが いるか 知{し}って いると、こまった ときに すぐ たすけを もとめられるよ。",
  ),
  "seikatsu1/tsuugakuro": w(
    [
      { photo: "/manabi/photo/wake-seikatsu1-tsuugakuro-1.webp", icon: "car", text: "車{くるま}が 多{おお}い 道{みち}を わたる とき。" },
      { photo: "/manabi/photo/wake-seikatsu1-tsuugakuro-2.webp", icon: "parent", text: "みまもりの 人{ひと}に「おはようございます」と あいさつする とき。" },
      { photo: "/manabi/photo/wake-seikatsu1-tsuugakuro-3.webp", icon: "ball", text: "こうえんから 道{みち}に 出{で}る とき、いちど 止{と}まる。" },
    ],
    "ほうほう、まちには、子{こ}どもを 守{まも}る ための しんごうや ほどうが あるんだ。でも、さいごに 自分{じぶん}を 守{まも}れるのは、止{と}まって 見{み}る 自分{じぶん}だよ。",
  ),
  "seikatsu1/asagao": w(
    [
      { photo: "/manabi/photo/wake-seikatsu1-asagao-1.webp", icon: "flower", text: "おうちの はちうえや 花{はな}だんの せわ。" },
      { photo: "/manabi/photo/wake-seikatsu1-asagao-2.webp", icon: "apple", text: "のうかの 人{ひと}も、水{みず}・光{ひかり}・土{つち}に 気{き}を つけて やさいを そだてて いる。" },
      { photo: "/manabi/photo/wake-seikatsu1-asagao-3.webp", icon: "notebook", text: "かんさつカードの 書{か}き方{かた}は、生{い}きものの きろくにも つかえる。" },
    ],
    "ほうほう、毎日{まいにち} 見{み}て いると、きのうとの ちがいに 気{き}づけるように なるんだ。それが、ものを しらべる 人{ひと}の 一{いち}ばん 大切{たいせつ}な 力{ちから}だよ。",
  ),
  "seikatsu1/natsu": w(
    [
      { photo: "/manabi/photo/wake-seikatsu1-natsu-1.webp", icon: "sun", text: "夏{なつ}まつりで、うちわで あおいで すずむ。" },
      { photo: "/manabi/photo/wake-seikatsu1-natsu-2.webp", icon: "water", text: "プールや 川{かわ}あそびで、水{みず}を かけあって あそぶ。" },
      { photo: "/manabi/photo/wake-seikatsu1-natsu-3.webp", icon: "bug", text: "せみの なき声{ごえ}を たよりに、木{き}に とまった せみを さがす。" },
    ],
    "ほうほう、きせつの しるしに 気{き}づけると、あつさに そなえたり、その きせつの あそびを たのしんだり できるんだ。むかしの 人{ひと}も、虫{むし}や 草{くさ}で きせつを 知{し}ったんだよ。",
  ),
  "seikatsu1/ikimono": w(
    [
      { photo: "/manabi/photo/wake-seikatsu1-ikimono-1.webp", icon: "dog", text: "おうちの ペットの せわ。" },
      { photo: "/manabi/photo/wake-seikatsu1-ikimono-2.webp", icon: "bug", text: "こうえんで 見{み}つけた 虫{むし}を、しゃしんに とって しらべる。" },
      { photo: "/manabi/photo/wake-seikatsu1-ikimono-3.webp", icon: "fish", text: "どうぶつえんや すいぞくかんの しいくいんさん。" },
    ],
    "生{い}きものに よって、すきな たべものや すみかが ちがうんだ。それを 知{し}ると、生{い}きものを 大切{たいせつ}に する ほうほうが わかるよ。",
  ),
  "seikatsu1/aki": w(
    [
      { photo: "/manabi/photo/wake-seikatsu1-aki-1.webp", icon: "donguri", text: "どんぐりで、こまや やじろべえを 作{つく}る。" },
      { photo: "/manabi/photo/wake-seikatsu1-aki-2.webp", icon: "leaf", text: "赤{あか}や きいろの 葉{は}っぱで、しおりを 作{つく}る。" },
      { photo: "/manabi/photo/wake-seikatsu1-aki-3.webp", icon: "bug", text: "夜{よる}、虫{むし}の 声{こえ}が きこえたら 秋{あき}の しるし。" },
    ],
    "ほうほう、自{し}然{ぜん}の 中{なか}には、おもちゃの もとが たくさん かくれて いるんだ。見{み}つける 目{め}が あれば、お金{かね}を つかわなくても あそびは つくれるよ。",
  ),
  "seikatsu1/ouchi-no-shigoto": w(
    [
      { photo: "/manabi/photo/wake-seikatsu1-ouchi-no-shigoto-1.webp", icon: "bento", text: "ごはんの あとの 食{しょっ}器{き}はこび。" },
      { photo: "/manabi/photo/wake-seikatsu1-ouchi-no-shigoto-2.webp", icon: "home", text: "せんたくものを たたむ。" },
      { photo: "/manabi/photo/wake-seikatsu1-ouchi-no-shigoto-3.webp", icon: "flower", text: "花{はな}や ペットへの 水{みず}やり。" },
    ],
    "ほうほう、おうちの 毎日{まいにち}は、だれかの しごとで ささえられて いるんだ。自分{じぶん}の しごとを 1つ もつと、家族{かぞく}の 一{ひと}りとして ささえる がわに なれるよ。",
  ),
  "seikatsu1/machi-tanken": w(
    [
      { photo: "/manabi/photo/wake-seikatsu1-machi-tanken-1.webp", icon: "tree", text: "こうえんの すなばや すべりだい。" },
      { photo: "/manabi/photo/wake-seikatsu1-machi-tanken-2.webp", icon: "book", text: "図書館{としょかん}で、本{ほん}を ただで かりられる。" },
      { photo: "/manabi/photo/wake-seikatsu1-machi-tanken-3.webp", icon: "car", text: "しょうぼうしょや こうばんで はたらく 人{ひと}。" },
    ],
    "ほうほう、図書館{としょかん}には、1人{ひとり}では 買{か}いきれない ほどの 本{ほん}が あるね。みんなの ものに すると、1人{ひとり}では もてない ものを、みんなで つかえるんだよ。",
  ),
  "seikatsu1/fuyu": w(
    [
      { photo: "/manabi/photo/wake-seikatsu1-fuyu-1.webp", icon: "snowman", text: "さむい 朝{あさ}、はく いきが 白{しろ}く なる。" },
      { photo: "/manabi/photo/wake-seikatsu1-fuyu-2.webp", icon: "home", text: "おしょうがつに、家族{かぞく}で たこあげや かるた。" },
      { photo: "/manabi/photo/wake-seikatsu1-fuyu-3.webp", icon: "parent", text: "おじいさん・おばあさんに、むかしあそびを おそわる。" },
    ],
    "ほうほう、むかしあそびは、何{なん}十{じゅう}年{ねん}も 子{こ}どもから 子{こ}どもへ つたえられて きたんだ。教{おし}えて もらうと、ちがう 年{とし}の 人{ひと}とも いっしょに あそべるよ。",
  ),
  "seikatsu1/dekiru-you-ni": w(
    [
      { photo: "/manabi/photo/wake-seikatsu1-dekiru-you-ni-1.webp", icon: "school", text: "ひとりで 学校{がっこう}へ 行{い}けるように なった。" },
      { photo: "/manabi/photo/wake-seikatsu1-dekiru-you-ni-2.webp", icon: "pencil", text: "ひらがなや かんたんな 漢字{かんじ}が 書{か}けるように なった。" },
      { photo: "/manabi/photo/wake-seikatsu1-dekiru-you-ni-3.webp", icon: "hands", text: "あたらしい 友{とも}だちが できた。" },
    ],
    "ふりかえると、自分{じぶん}が どれだけ のびたかが 見{み}えるんだ。そして、その そばには いつも ささえて くれた 人{ひと}が いた ことにも 気{き}づけるよ。",
    "hinopon",
  ),

  /* ---------- ずこう 1ねん ---------- */
  "seikatsu1/crayon": w(
    [
      { icon: "home", text: "家族{かぞく}への たんじょう日{び}カード。" },
      { icon: "leaf", text: "葉{は}っぱの こすりだしで、しおりを 作{つく}る。" },
      { icon: "school", text: "まちの ポスターや えほんの 絵{え}も、色{いろ}の かさね方{かた}を くふうして いる。" },
    ],
    "ほうほう、強{つよ}さや かさね方{かた}を かえるだけで、同{おな}じ クレヨンから いろいろな 色{いろ}が 生{う}まれるんだ。どう かくかを 自分{じぶん}で えらべるのが、絵{え}の おもしろさだよ。",
  ),
  "seikatsu1/iro-wo-mazeru": w(
    [
      { photo: "/manabi/photo/wake-zuko1-iro-wo-mazeru-1.webp", icon: "orange", text: "みかんの だいだい色{いろ}は、赤{あか}と きいろの あいだ。" },
      { photo: "/manabi/photo/wake-zuko1-iro-wo-mazeru-2.webp", icon: "leaf", text: "葉{は}っぱの みどりにも、こい みどりと うすい みどりが ある。" },
      { photo: "/manabi/photo/wake-zuko1-iro-wo-mazeru-3.webp", icon: "school", text: "かべの ペンキや ふくの 色{いろ}も、色{いろ}を まぜて 作{つく}られて いる。" },
    ],
    "ほうほう、3つの 色{いろ}が あれば、まぜ方{かた}しだいで たくさんの 色{いろ}が 作{つく}れるんだ。テレビや 本{ほん}の いんさつも、少{すく}ない 色{いろ}を まぜて いろいろな 色{いろ}を 出{だ}して いるよ。",
  ),
  "seikatsu1/narabete": w(
    [
      { photo: "/manabi/photo/wake-zuko1-narabete-1.webp", icon: "school", text: "きゅうしょくの トレーに、おさらを ならべる。" },
      { photo: "/manabi/photo/wake-zuko1-narabete-2.webp", icon: "flower", text: "花{はな}だんの 花{はな}も、くりかえして ならべると もように なる。" },
      { photo: "/manabi/photo/wake-zuko1-narabete-3.webp", icon: "school", text: "タイルや しきものの もよう。" },
    ],
    "ほうほう、同{おな}じ ものでも、ならべ方{かた}で ぜんぜん ちがう 見{み}え方{かた}に なるんだ。かざりや もようの おおくは、くりかえしで できて いるよ。",
  ),
  "seikatsu1/nendo": w(
    [
      { icon: "bread", text: "パンや クッキーの きじを、まるめたり のばしたり する。" },
      { icon: "onigiri", text: "おにぎりを にぎる ときも、ねんどと 同{おな}じ わざ。" },
      { icon: "home", text: "おさらや ちゃわんは、ねんどの ような 土{つち}から 作{つく}られて いる。" },
    ],
    "ほうほう、まるめる・のばす などの わざは、りょうりや ものづくりの きほんなんだ。ねんどは 何{なん}ども やりなおせるから、ためして 見{み}つける たのしさが あるよ。",
  ),
  "seikatsu1/hasami": w(
    [
      { icon: "home", text: "家族{かぞく}への カードや かざりを 作{つく}る。" },
      { icon: "star", text: "おりがみを 切{き}って、ほしや ゆきの もように。" },
      { icon: "school", text: "床{とこ}屋{や}さんや ようふくを 作{つく}る 人{ひと}も、はさみを つかいこなして いる。" },
    ],
    "ほうほう、はさみは、つかい方{かた}を 守{まも}れば、思{おも}った 形{かたち}を 作{つく}れる すごい どうぐなんだ。人{ひと}に わたす ときの やさしさも、どうぐの つかい方{かた}の 1つだよ。",
  ),
  "seikatsu1/chigiri-e": w(
    [
      { icon: "home", text: "ちらしや つかい終{お}わった 紙{かみ}で、かべかざりを 作{つく}る。" },
      { icon: "book", text: "えほんの 中{なか}にも、ちぎった 紙{かみ}を はって 作{つく}った 絵{え}が ある。" },
      { icon: "flower", text: "ちぎった ふちの ふわふわで、花{はな}や 雲{くも}を あらわす。" },
    ],
    "ほうほう、はさみで 切{き}った 形{かたち}と ちがって、ちぎった 形{かたち}は 2つと 同{おな}じに ならないんだ。すてる 紙{かみ}も、作{さく}品{ひん}の ざいりょうに かわるよ。",
  ),
  "seikatsu1/ohanashi-no-e": w(
    [
      { icon: "book", text: "えほんの 絵{え}は、お話{はなし}の 一{いち}ばん 大切{たいせつ}な ばめんを 大{おお}きく かいて いる。" },
      { icon: "school", text: "おゆうぎ会{かい}の ポスター。" },
      { icon: "home", text: "家族{かぞく}に、読{よ}んだ お話{はなし}を 絵{え}で しょうかいする。" },
    ],
    "ほうほう、1まいの 絵{え}で、お話{はなし}の ようすや 気持{きも}ちまで つたえられるんだ。空{そら}の 色{いろ}を かえるだけで、うれしい ばめんにも さびしい ばめんにも なるよ。",
  ),
  "seikatsu1/sakuhin-wo-miyou": w(
    [
      { photo: "/manabi/photo/wake-zuko1-kansho-1.webp", icon: "star", text: "びじゅつかんで 絵{え}を 見{み}る とき。" },
      { photo: "/manabi/photo/wake-zuko1-kansho-2.webp", icon: "school", text: "えきや まちの ポスターを 見{み}る とき。" },
      { photo: "/manabi/photo/wake-zuko1-kansho-3.webp", icon: "home", text: "家族{かぞく}が かいた 絵{え}や しゃしんを 見{み}る とき。" },
    ],
    "ほうほう、「どこを 見{み}て そう 思{おも}った?」を 言{い}えると、見{み}る 目{め}が どんどん こまかく なるんだ。人{ひと}の 作{さく}品{ひん}の いい ところを 見{み}つけられる 人{ひと}は、自分{じぶん}の 作{さく}品{ひん}も のびるよ。",
  ),

  /* ---------- どうとく 1ねん ---------- */
  "doutoku1/aisatsu": w(
    [
      { photo: "/manabi/photo/wake-doutoku1-aisatsu-1.webp", icon: "school", text: "朝{あさ}、こうもんで「おはようございます」。" },
      { photo: "/manabi/photo/wake-doutoku1-aisatsu-2.webp", icon: "parent", text: "みまもりの 人{ひと}や、きんじょの 人{ひと}への あいさつ。" },
      { photo: "/manabi/photo/wake-doutoku1-aisatsu-3.webp", icon: "home", text: "家{いえ}を 出{で}る ときの「いってきます」。" },
    ],
    "ほうほう、あいさつは、「あなたに 気{き}づいて いるよ」と つたえる いちばん みじかい 言葉{ことば}なんだ。まちの 人{ひと}どうしが あいさつを すると、こまった ときに 声{こえ}を かけあえる まちに なるよ。",
  ),
  "doutoku1/shoujiki": w(
    [
      { photo: "/manabi/photo/wake-doutoku1-shoujiki-1.webp", icon: "home", text: "おさらを わって しまった とき、家族{かぞく}に つたえる。" },
      { photo: "/manabi/photo/wake-doutoku1-shoujiki-2.webp", icon: "school", text: "まちがえて 友{とも}だちの ものを つかった とき。" },
      { photo: "/manabi/photo/wake-doutoku1-shoujiki-3.webp", icon: "ball", text: "あそびの とちゅうで、ルールを まちがえた と 気{き}づいた とき。" },
    ],
    "ほうほう、本当{ほんとう}の ことを 言{い}う 人{ひと}が いるから、みんなが あんしんして ことばを しんじられるんだ。しんじあえると、いっしょに できる ことが ふえるよ。",
  ),
  "doutoku1/nakayoku": w(
    [
      { photo: "/manabi/photo/wake-doutoku1-nakayoku-1.webp", icon: "ball", text: "やりたい あそびが ちがう とき、じゅんばんに する。" },
      { photo: "/manabi/photo/wake-doutoku1-nakayoku-2.webp", icon: "school", text: "はんで 何{なに}かを 作{つく}る とき。" },
      { photo: "/manabi/photo/wake-doutoku1-nakayoku-3.webp", icon: "home", text: "きょうだいと けんかを した とき。" },
    ],
    "考{かんが}えが ちがうのは あたりまえ。言葉{ことば}で つたえあえると、ちがう 人{ひと}どうしでも いっしょに たのしめる ほうほうが 見{み}つかるんだ。",
  ),
  "doutoku1/kimari": w(
    [
      { photo: "/manabi/photo/wake-doutoku1-kimari-1.webp", icon: "car", text: "しんごうの 決{き}まりが あるから、車{くるま}も 人{ひと}も ぶつからない。" },
      { photo: "/manabi/photo/wake-doutoku1-kimari-2.webp", icon: "school", text: "ろうかは 右{みぎ}がわを 歩{ある}く。" },
      { photo: "/manabi/photo/wake-doutoku1-kimari-3.webp", icon: "book", text: "図書館{としょかん}の「しずかに」と「かえす 日{ひ}」。" },
    ],
    "ほうほう、決{き}まりは、みんなが 気持{きも}ちよく すごす ために 人{ひと}が 考{かんが}えて 作{つく}った 約{やく}束{そく}なんだ。何{なん}の ための 決{き}まりかが わかると、みんなで 話{はな}しあって かえる ことも できるよ。",
  ),
  "doutoku1/arigatou": w(
    [
      { photo: "/manabi/photo/wake-doutoku1-arigatou-1.webp", icon: "bento", text: "給食{きゅうしょく}の「いただきます」は、作{つく}って くれた 人{ひと}への ありがとう。" },
      { photo: "/manabi/photo/wake-doutoku1-arigatou-2.webp", icon: "apple", text: "やさいや くだものを そだてて くれた のうかの 人{ひと}。" },
      { photo: "/manabi/photo/wake-doutoku1-arigatou-3.webp", icon: "car", text: "お店{みせ}まで はこんで くれる トラックの 人{ひと}。" },
    ],
    "ほうほう、1つの おべんとうの うしろにも、たくさんの 人{ひと}の しごとが つながって いるんだ。それに 気{き}づくと、「ありがとう」の いみが ぐんと ふかく なるよ。",
  ),
  "doutoku1/shinsetsu": w(
    [
      { photo: "/manabi/photo/wake-doutoku1-shinsetsu-1.webp", icon: "school", text: "ころんだ 友{とも}だちに「だいじょうぶ?」と 声{こえ}を かける。" },
      { photo: "/manabi/photo/wake-doutoku1-shinsetsu-2.webp", icon: "car", text: "バスで、こまって いる 人{ひと}に せきを ゆずる。" },
      { photo: "/manabi/photo/wake-doutoku1-shinsetsu-3.webp", icon: "parent", text: "自分{じぶん}だけで むずかしい ときは、大人{おとな}に しらせる。" },
    ],
    "ほうほう、しんせつは、大{おお}きな ことじゃ なくても いいんだ。相手{あいて}の 気持{きも}ちを そうぞうして、自分{じぶん}に できる ことを 1つ する。それが まちを あたたかく するよ。",
  ),
  "doutoku1/jibun-no-iitokoro": w(
    [
      { photo: "/manabi/photo/wake-doutoku1-jibun-no-iitokoro-1.webp", icon: "school", text: "はんで、とくいな ことを 生{い}かして やくわりを きめる。" },
      { photo: "/manabi/photo/wake-doutoku1-jibun-no-iitokoro-2.webp", icon: "home", text: "家族{かぞく}の いいところを 見{み}つけて つたえる。" },
      { photo: "/manabi/photo/wake-doutoku1-jibun-no-iitokoro-3.webp", icon: "star", text: "なわとびを、毎日{まいにち} すこしずつ つづける。" },
    ],
    "ほうほう、いいところが ひとりひとり ちがうから、みんなで 力{ちから}を 合{あ}わせると できる ことが ふえるんだ。自分{じぶん}の いいところを 知{し}ると、それを 人{ひと}の ために つかえるよ。",
  ),
  "doutoku1/minna-no-tame": w(
    [
      { photo: "/manabi/photo/wake-doutoku1-minna-no-tame-1.webp", icon: "school", text: "学校{がっこう}の かかりの しごと。" },
      { photo: "/manabi/photo/wake-doutoku1-minna-no-tame-2.webp", icon: "car", text: "ごみを あつめる 人{ひと}や、しょうぼうしの 人{ひと}。" },
      { photo: "/manabi/photo/wake-doutoku1-minna-no-tame-3.webp", icon: "tree", text: "こうえんの そうじを する ボランティアの 人{ひと}。" },
    ],
    "ほうほう、まちは、だれかが みんなの ために はたらいて くれるから まわって いるんだ。自分{じぶん}の かかりの しごとも、その 小{ちい}さな 一{ひと}つだよ。",
  ),
  "doutoku1/inochi": w(
    [
      { photo: "/manabi/photo/wake-doutoku1-inochi-1.webp", icon: "asagao", text: "あさがおの 種{たね}から、また 花{はな}が さく。" },
      { photo: "/manabi/photo/wake-doutoku1-inochi-2.webp", icon: "parent", text: "アルバムで、おうちの 人{ひと}の 小{ちい}さい ころを 見{み}る。" },
      { photo: "/manabi/photo/wake-doutoku1-inochi-3.webp", icon: "dog", text: "ペットや 生{い}きものの せわ。" },
    ],
    "ほうほう、命{いのち}は、ずっと むかしから つながって、いま ここに あるんだ。だから、1つ 1つの 命{いのち}は かわりの ない 大切{たいせつ}な ものなんだよ。",
  ),
  "doutoku1/kirei-dana": w(
    [
      { photo: "/manabi/photo/wake-doutoku1-kirei-dana-1.webp", icon: "sun", text: "ゆうやけの 空{そら}を 見{み}て、立{た}ち止{ど}まる。" },
      { photo: "/manabi/photo/wake-doutoku1-kirei-dana-2.webp", icon: "flower", text: "道{みち}ばたの 小{ちい}さな 花{はな}を、ふまないように よけて あるく。" },
      { photo: "/manabi/photo/wake-doutoku1-kirei-dana-3.webp", icon: "note", text: "すきな 歌{うた}を 聞{き}いて、心{こころ}が すっと する。" },
    ],
    "きれいな ものは、いつも まわりに あるのに、気{き}づく 人{ひと}だけが 見{み}られるんだ。気{き}づける 心{こころ}は、毎日{まいにち}を すこし ゆたかに するよ。",
    "hinopon",
  ),
  "doutoku1/machi-to-sekai": w(
    [
      { photo: "/manabi/photo/wake-doutoku1-machi-to-sekai-1.webp", icon: "home", text: "日野原{ひのはら}の おまつりや、むかしから つづく しごと。" },
      { photo: "/manabi/photo/wake-doutoku1-machi-to-sekai-2.webp", icon: "bread", text: "パンや カレーの ように、ほかの 国{くに}から きた たべもの。" },
      { photo: "/manabi/photo/wake-doutoku1-machi-to-sekai-3.webp", icon: "hands", text: "ほかの 国{くに}の「こんにちは」を おぼえて つかう。" },
    ],
    "ほうほう、まちの むかしを 知{し}ると、いまの くらしが どう できたかが わかるんだ。世{せ}界{かい}の ちがいを 知{し}ると、にて いる ところにも 気{き}づけるよ。",
  ),
  "doutoku1/yoi-koto": w(
    [
      { photo: "/manabi/photo/wake-doutoku1-yoi-koto-1.webp", icon: "school", text: "だれも 見{み}て いない ところで、ごみを ひろう。" },
      { photo: "/manabi/photo/wake-doutoku1-yoi-koto-2.webp", icon: "home", text: "家{いえ}の 約{やく}束{そく}を かえたい とき、りゆうを 言{い}って 話{はな}しあう。" },
      { photo: "/manabi/photo/wake-doutoku1-yoi-koto-3.webp", icon: "ball", text: "あそびの ルールを、みんなで 考{かんが}えて きめる。" },
    ],
    "ほうほう、よい か わるい かを、自分{じぶん}で 考{かんが}えて きめられる 人{ひと}は、どこに 行{い}っても しんじて もらえるんだ。まよったら、りゆうを 言{い}って 話{はな}しあえば いいんだよ。",
  ),
};
