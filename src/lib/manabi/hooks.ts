/*
 * 単元の はじめの ひとこと(かんがえよう の 前)。
 * 決まった 文(「〜」だって。どんな ことかな?)を くりかえさず、単元ごとに その場面や 身近な 疑問から 入る(12/13 たか)。
 * のっぴー = 疑問・思いちがい、ひのぽん = たずねる・さそう(〜ぽん)。下の「かんがえよう」の 問いと 同じ ことは 言わない。
 * 単元の intro が say / story で はじまる ときは 出さない。
 */
import type { Face } from "@/lib/hinopon/art";

export type Hook = { who: "hinopon" | "noppy"; face?: Face; text: string };

const N = (text: string, face: Hook["face"] = "think"): Hook => ({ who: "noppy", face, text });
const H = (text: string, face: Hook["face"] = "happy"): Hook => ({ who: "hinopon", face, text });

export const HOOKS: Record<string, Hook> = {
  /* こくご 1ねん */
  "kokugo1/hiragana": N("「め」と「ぬ」、いつも まちがえちゃう。どこが ちがうんだろう?"),
  "kokugo1/kotoba-atsume": N("しりとりを して いたら、つぎの ことばが 出{で}て こなく なっちゃった。", "worried"),
  "kokugo1/tokubetsu-na-oto": N("「きって」を 書{か}いたら「きて」に なっちゃった。小{ちい}さい 字{じ}って、どこに 書{か}くの?", "surprise"),
  "kokugo1/bun-wo-tsukurou": N("「いぬ」だけだと、いぬが 何{なに}を したのか わからないね。どう 言{い}えば つたわるかな。"),
  "kokugo1/kuma-to-ame": H("かさを わすれて、ぬれて かえった ことが あるぽん。", "worried"),
  "kokugo1/asagao-no-ichinen": N("あさがおって、いきなり 花{はな}が さくのかと 思{おも}ってた。ちがうの?"),
  "kokugo1/katakana": N("「ぱん」と「パン」、どっちで 書{か}いても 同{おな}じじゃ ないのかな?"),
  "kokugo1/kanji-no-hajimari": N("「山{やま}」って いう 字{じ}、なんだか 本当{ほんとう}の 山{やま}みたいな 形{かたち}だね。", "surprise"),
  "kokugo1/nikki": H("きのうの ばんごはん、なんだったか わすれちゃったぽん。", "worried"),
  "kokugo1/mukashibanashi": N("むかしばなしって、だれが さいしょに 考{かんが}えたんだろう。"),
  "kokugo1/kanji-wo-tsukaou": N("「一」は「いち」って 読{よ}むんでしょ? ほかの 読{よ}み方{かた}も あるの?", "surprise"),
  "kokugo1/yonde-tsutaeyou": H("この 本{ほん}、おもしろかったぽん! 友{とも}だちにも おしえたいな。"),

  /* さんすう 1ねん */
  "sansu1/kazu-10": N("おはしも みかんも、1つずつ かぞえて たしかめたいな。あれ、どこまで かぞえたっけ?", "surprise"),
  "sansu1/nanbanme": N("「3ばんめ」と「3にん」って、同{おな}じ ことかな?"),
  "sansu1/tashizan-1": N("「あわせて」と「ふえると」、ことばは ちがうけど、どっちも ぜんぶ かぞえれば いいのかな?"),
  "sansu1/hikizan-1": N("みかんも おせんべいも、たべたら へるね。たべた 分{ぶん}と のこった 分{ぶん}、どっちを かぞえれば いいのかな?", "surprise"),
  "sansu1/nagasa": N("ぼくの えんぴつと この くれよん、どっちが 長{なが}いかな? 見{み}ただけだと わからないや。"),
  "sansu1/seiri": N("くだものが ごちゃごちゃで、かぞえて いるうちに わからなく なっちゃった。", "worried"),
  "sansu1/kazu-20": N("10より 大{おお}きい かずって、ゆびが たりないよ。どう かぞえるの?", "surprise"),
  "sansu1/tokei-1": H("とけいが よめたら、ひとりで おきる じかんが わかるぽん!"),
  "sansu1/mittsu-no-kazu": N("人{ひと}が ふえて、そのあと へったら、しきは 2つ 書{か}かないと いけないのかな?"),
  "sansu1/kasa": N("ジュースを わける ときも、せが 高{たか}い 入{い}れものの ほうが、たくさん 入{はい}るよね? …ほんとかな。"),
  "sansu1/tashizan-2": N("9こと 4こ、あわせて いくつ? ゆびが たりなく なっちゃった。", "surprise"),
  "sansu1/katachi-asobi": H("はこや つつで、なにが つくれるかな。さわって しらべるぽん!"),
  "sansu1/hikizan-2": N("ゆびは 10本{ぽん}しか ないのに、13から とる ときは どう するの?", "worried"),
  "sansu1/hirosa": N("ぬのも シートも、どっちが 広{ひろ}いか、見{み}ただけだと わからないや。"),
  "sansu1/kazu-100": N("100って、どのくらい 大{おお}きいんだろう。かぞえきれるかな。", "surprise"),
  "sansu1/tokei-2": N("みじかい はりと 長{なが}い はり、どっちを 見{み}れば いいのか まよっちゃう。"),
  "sansu1/zu-de-kangaeru": N("おはなしの 問題{もんだい}は、あたまの 中{なか}が ごちゃごちゃに なるんだ。", "worried"),
  "sansu1/katachi-zukuri": H("さんかくを ならべると、ほかの 形{かたち}に へんしんするぽん!"),
  "sansu1/matome": H("1年{ねん}で ならった こと、いっしょに おもいだして みるぽん!"),

  /* せいかつ 1ねん */
  "seikatsu1/gakkou-tanken": N("学校{がっこう}って、教室{きょうしつ}の ほかにも へやが あるの? まだ 入{はい}った ことが ないや。"),
  "seikatsu1/tsuugakuro": H("学校{がっこう}に くる とちゅうで、ねこを 見{み}つけたぽん!"),
  "seikatsu1/asagao": N("あさがおの 種{たね}って、こんなに 小{ちい}さいのに 本当{ほんとう}に 花{はな}が さくの?", "surprise"),
  "seikatsu1/natsu": H("あつい 日{ひ}は、水{みず}で あそぶと 気持{きも}ちいいぽん!"),
  "seikatsu1/ikimono": N("だんごむしって、なにを たべて いるのかな。"),
  "seikatsu1/aki": N("どんぐりって、ひろって かえったら 何{なに}かに つかえるのかな?"),
  "seikatsu1/ouchi-no-shigoto": N("ごはんって、まほうみたいに できるんだと 思{おも}ってた …。", "surprise"),
  "seikatsu1/machi-tanken": H("としょかんって、だれでも 本{ほん}を かりられるって 本当{ほんとう}ぽん?", "surprise"),
  "seikatsu1/fuyu": N("さむいと、外{そと}で あそびたく なく なっちゃう。", "worried"),
  "seikatsu1/dekiru-you-ni": H("入学{にゅうがく}した ころの 自分{じぶん}を おぼえて いるぽん?"),

  /* おんがく 1ねん */
  "seikatsu1/haku": N("しんぞうも「ドクン ドクン」って いって いるよ。これも おんがくかな?"),
  "seikatsu1/rizumu": H("手{て}を たたくだけで、おんがくが できるぽん!"),
  "seikatsu1/koe": N("歌{うた}う ときの 声{こえ}と、話{はな}す ときの 声{こえ}って、ちがうのかな。"),
  "seikatsu1/kenban": N("けんばんが たくさん ならんで いて、どこを おせば いいか わからないよ。", "surprise"),
  "seikatsu1/gakki-no-oto": H("たいこは、たたきかた しだいで いろんな 音{おと}に なるぽん。"),
  "seikatsu1/oto-de-ohanashi": N("ことばを 使{つか}わないで、お話{はなし}って できるのかな。"),
  "seikatsu1/kiite-tanoshimou": H("目{め}を とじて 聞{き}くと、なにかが 見{み}えて くるかも しれないぽん。"),
  "seikatsu1/awaseyou": N("ひとりで ひくのは できたけど、みんなと だと ずれちゃいそう。", "worried"),

  /* ずこう 1ねん */
  "seikatsu1/crayon": H("クレヨンを よこに ねかせて ぬったら、どう なるぽん?"),
  "seikatsu1/iro-wo-mazeru": N("えのぐの はこに、みどりが 入{はい}って いないよ。どう しよう。", "worried"),
  "seikatsu1/narabete": N("おなじ ものを たくさん ならべたら、なにかに 見{み}えて くるかな。"),
  "seikatsu1/nendo": H("ねんどは、まちがえても まるめれば やりなおせるぽん!"),
  "seikatsu1/hasami": N("はさみ、ちょっと こわいな …。じょうずに つかえるかな。", "worried"),
  "seikatsu1/chigiri-e": N("紙{かみ}を やぶっても いいの? おこられない?", "surprise"),
  "seikatsu1/ohanashi-no-e": H("お話{はなし}の つづきを、絵{え}で かいても いいぽん。"),
  "seikatsu1/sakuhin-wo-miyou": N("ぼくの 絵{え}、みんなは どう 思{おも}うかな。ちょっと ドキドキ。"),

  /* たいいく 1ねん */
  "seikatsu1/karada-hogushi": H("うごく 前{まえ}に、体{からだ}を ゆらゆら ほぐすぽん。"),
  "seikatsu1/iroiro-na-ugoki": N("かた足{あし}で 立{た}つと、ぐらぐら しちゃうんだ。", "worried"),
  "seikatsu1/oniasobi": H("どう にげたら つかまらないか、ためして みるぽん!"),
  "seikatsu1/kakekko": N("足{あし}を はやく うごかせば、はやく 走{はし}れるのかな?"),
  "seikatsu1/mizuasobi": N("水{みず}に かおを つけるの、ちょっと こわいな。", "worried"),
  "seikatsu1/mat-tetsubou": N("まえころがり、目{め}が まわらないかな。", "surprise"),
  "seikatsu1/ball": N("ボールを なげると、すぐ 下{した}に おちちゃうんだ。", "worried"),
  "seikatsu1/hyougen": H("どうぶつに なりきって うごくと、たのしいぽん!"),
  "seikatsu1/rhythm-asobi": H("音{おと}に あわせて 体{からだ}を うごかすと、気持{きも}ちが はずむぽん。"),
  "seikatsu1/tobu": N("なわとび、すぐ 足{あし}に ひっかかっちゃう。", "worried"),
};
