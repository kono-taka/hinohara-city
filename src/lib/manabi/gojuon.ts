import type { IllustName } from "@/components/manabi/Illust";
import type { ArtName } from "@/components/manabi/WordArt";

/*
 * 50おんひょう と ことばずかん のデータ。
 * もじを おすと、その おとで はじまる ことばが 絵と いっしょに でる。
 * 絵は WordArt(ことばずかん用)か Illust(まなび共通)。絵が ない ことばは 文字の カードで出す。
 */

export type Word = { w: string; art?: ArtName | IllustName };

/** 50おんの ならび(ひらがな)。"" は あきます */
export const ROWS: string[][] = [
  ["あ", "い", "う", "え", "お"],
  ["か", "き", "く", "け", "こ"],
  ["さ", "し", "す", "せ", "そ"],
  ["た", "ち", "つ", "て", "と"],
  ["な", "に", "ぬ", "ね", "の"],
  ["は", "ひ", "ふ", "へ", "ほ"],
  ["ま", "み", "む", "め", "も"],
  ["や", "", "ゆ", "", "よ"],
  ["ら", "り", "る", "れ", "ろ"],
  ["わ", "", "", "", "を"],
  ["ん", "", "", "", ""],
];

/** にごる おと・はねる おと */
export const ROWS_DAKU: string[][] = [
  ["が", "ぎ", "ぐ", "げ", "ご"],
  ["ざ", "じ", "ず", "ぜ", "ぞ"],
  ["だ", "ぢ", "づ", "で", "ど"],
  ["ば", "び", "ぶ", "べ", "ぼ"],
  ["ぱ", "ぴ", "ぷ", "ぺ", "ぽ"],
];

const W = (s: string): Word[] =>
  s
    .trim()
    .split(/\s+/)
    .map((x) => {
      const [w, art] = x.split(":");
      return art ? { w, art: art as ArtName | IllustName } : { w };
    });

export const WORDS: Record<string, Word[]> = {
  あ: W("あめ:candy あり:ari あさがお:asagao あひる:ahiru あし:ashi あき:leaf"),
  い: W("いぬ:dog いちご:ichigo いす:isu いか:ika いえ:home いけ"),
  う: W("うさぎ:rabbit うし:ushi うみ:umi うま:uma うちわ:uchiwa うた:note"),
  え: W("えんぴつ:pencil えび:ebi えほん:book えき:eki えだまめ:edamame え:crayon"),
  お: W("おにぎり:onigiri おに:oni おばけ:obake おちゃ:ocha おりがみ:origami おべんとう:bento"),
  か: W("かさ:umbrella かに:kani かめ:kame かき:kaki かぎ:kagi かばん:bag"),
  き: W("きりん:kirin きのこ:kinoko き:tree きつね:kitsune きって:kitte きゅうり"),
  く: W("くま:bear くつ:kutsu くも:kumo くり:kuri くるま:car くすり"),
  け: W("けいと:keito けむし:kemushi けしごむ:keshigomu けんだま:kendama けが"),
  こ: W("こま:koma こあら:koara こい:koi こおり:koori こども:boy ことり:tori"),
  さ: W("さかな:fish さる:saru さくら:sakura さら:sara さつまいも:satsumaimo さとう"),
  し: W("しか:shika しんごう:shingou しまうま:shimauma しろ:shiro しお しっぽ"),
  す: W("すいか:suika すずめ:suzume すべりだい:suberidai すし:sushi すな"),
  せ: W("せみ:semi せんぷうき:senpuuki せっけん:sekken せんせい:harasensei せなか"),
  そ: W("そら:sora そり:sori そうじき:soujiki そば:soba そで"),
  た: W("たまご:tamago たこ:tako たいこ:drum たいよう:sun たけのこ:takenoko たね"),
  ち: W("ちょう:chou ちず:chizu ちくわ:chikuwa ちりとり:chiritori ちから"),
  つ: W("つき:tsuki つくえ:tsukue つみき:tsumiki つばめ:tsubame つち"),
  て: W("て:hands てがみ:tegami てんとうむし:bug てぶくろ:tebukuro てつぼう"),
  と: W("とけい:tokei とり:tori とまと:tomato とら:tora とんぼ:tonbo としょかん:book"),
  な: W("なす:nasu なし:nashi なべ:nabe なわとび:rope なつ:sun なみだ"),
  に: W("にんじん:ninjin にわとり:niwatori にじ:niji にもつ:bag にく"),
  ぬ: W("ぬいぐるみ:nuigurumi ぬりえ:crayon ぬの"),
  ね: W("ねこ:cat ねずみ:nezumi ねぎ:negi ねんど:clay ねっこ"),
  の: W("のり:nori のこぎり:nokogiri のーと:notebook のはら:flower のみもの:juice"),
  は: W("はな:flower はさみ:scissors はっぱ:leaf はと:hato はし:hashi はこ"),
  ひ: W("ひこうき:hikouki ひよこ:hiyoko ひまわり:himawari ひつじ:hitsuji ひかり:sun"),
  ふ: W("ふね:fune ふうせん:fuusen ふくろう:fukurou ふえ:fue ふゆ:snowman ふく"),
  へ: W("へび:hebi へちま:hechima へや:home へそ"),
  ほ: W("ほし:star ほん:book ほたる:hotaru ほうき:houki ほね"),
  ま: W("まど:mado まめ:mame まくら:makura まつ:matsu まち:school まり:ball"),
  み: W("みかん:orange みみ:mimi みず:water みのむし:minomushi みち"),
  む: W("むし:bug むぎ:mugi むしめがね:mushimegane むら"),
  め: W("めがね:megane めだか:medaka めろん:meron め:leaf めいろ"),
  も: W("もも:momo もち:mochi もぐら:mogura もみじ:momiji もり:tree"),
  や: W("やま:yama やぎ:yagi やかん:yakan やさい:yasai やね:home"),
  ゆ: W("ゆき:snowman ゆびわ:yubiwa ゆうびん:yuubin ゆめ ゆび:hands"),
  よ: W("よる:yoru よっと:yotto ようかん:youkan よてい"),
  ら: W("らっぱ:rappa らいおん:raion らくだ:rakuda らんどせる:bag"),
  り: W("りんご:apple りす:risu りゅっく:ryukku りぼん"),
  る: W("るすばん:home るーる"),
  れ: W("れもん:remon れいぞうこ:reizouko れんこん:renkon れんしゅう:practice"),
  ろ: W("ろうそく:rousoku ろけっと:roketto ろば:roba ろうか"),
  わ: W("わに:wani わたあめ:wataame わなげ:wanage わらい"),
  が: W("がっこう:school がちょう:gachou がようし:notebook"),
  ぎ: W("ぎゅうにゅう:gyuunyuu ぎんなん"),
  ぐ: W("ぐんて:gunte ぐみ:candy"),
  げ: W("げた:geta げーむ:play げんかん:home"),
  ご: W("ごりら:gorira ごはん:gohan ごま"),
  ざ: W("ざりがに:zarigani ざる"),
  じ: W("じてんしゃ:jitensha じしょ:book じかん:tokei"),
  ず: W("ずかん:book ずこう:crayon"),
  ぜ: W("ぜんまい:zenmai ぜりー"),
  ぞ: W("ぞう:zou ぞうきん"),
  だ: W("だんご:dango だいこん だるま"),
  で: W("でんしゃ:densha でんわ"),
  ど: W("どんぐり:donguri どうぶつ:dog どろ"),
  ば: W("ばなな:banana ばった:batta ばけつ"),
  び: W("びん:bin びよういん"),
  ぶ: W("ぶた:pig ぶどう:budou ぶらんこ"),
  べ: W("べんとう:bento べっど"),
  ぼ: W("ぼうし:boushi ぼーる:ball ぼたん"),
  ぱ: W("ぱん:bread ぱんだ:panda ぱじゃま"),
  ぴ: W("ぴあの:piano ぴーまん"),
  ぷ: W("ぷりん:purin ぷーる:water"),
  ぺ: W("ぺんぎん:pengin ぺん:pencil"),
  ぽ: W("ぽすと:posuto ぽけっと"),
};

/** ことばが ない もじの せつめい */
export const NOTE: Record<string, string> = {
  を: "「を」で はじまる ことばは ほとんど ないよ。「ほん を よむ」の ように、ことばと ことばを つなぐ ときに つかう。",
  ん: "「ん」で はじまる ことばは ほとんど ないよ。だから しりとりは「ん」で おわったら まけ。みかん、ぱん、きりん。",
  ぢ: "「ぢ」は あまり つかわない。「はなぢ」「ちぢむ」の ように、「ち」が にごる ときに つかう。",
  づ: "「づ」は あまり つかわない。「みかづき」「つづく」の ように、「つ」が にごる ときに つかう。",
  "": "",
};

/** ひらがな → カタカナ */
export const toKata = (s: string) => s.replace(/[ぁ-ゖ]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60));
