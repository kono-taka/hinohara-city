/*
 * 体験で 学ぶ 単元を、このサイトでは 閉じる(2026-12-14 たか決定)。
 *
 * 歌う・ふく・ひく・合わせる・つくる・体を動かす は、画面の 上では 学びが うすく なり、
 * サイト全体の 質も 下げてしまう。そこで まなびのはらっぱは、国語・算数・理科・社会(哲学をふくむ)に 力を あつめ、
 * 音楽・図工・体育は 画面で 学ぶ ほうが こい ところだけ 残す。
 *   - 音楽: リズムゲーム、聞いて比べる鑑賞、楽ふの読み方
 *   - 図工: 名画を見て話す鑑賞、色や形のしくみ
 *   - 体育: 保健(からだ・けが・こころ)と、命を守る水泳の知識。運動は 公的機関が 紹介する 動画へ
 *   - 国語の 毛筆の書写
 * 閉じた 単元の データは 消さずに 残す(また 開く ときは ここから 外すだけ)。
 * 閉じた 単元の URL は、教科の ページへ 転送する(next.config.ts)。
 * 教科の 入口には「これは 学校や おうちで」の ひとことを 出す(TAIKEN_NOTE)。
 *
 * この ファイルは next.config.ts からも 読むので、ほかの ファイルを import しない。
 */

/** 閉じる 単元(教科の slug → 単元の slug) */
export const CLOSED: Record<string, string[]> = {
  // 音楽
  ongaku1: ["koe", "kenban", "oto-de-ohanashi", "awaseyou"],
  ongaku2: ["kenban-2", "kyoutsuu-2", "ongaku-zukuri-2", "gassou-2"],
  ongaku3: ["recorder", "fureezu", "nihon-no-uta", "gassou-3"],
  ongaku4: ["recorder-4", "kasanari", "senritsu-tsukuri"],
  ongaku5: ["gassou-5", "senritsu-dukuri", "fuyugeshiki"],
  ongaku6: ["oborozukiyo", "gasshou-6", "bansou", "sotsugyou-ongaku"],
  // 図工
  zuko1: ["crayon", "nendo", "hasami", "chigiri-e", "ohanashi-no-e"],
  zuko2: ["hako-kousaku", "hanga-asobi", "katachi-kara"],
  zuko3: ["kugi", "nokogiri", "hikari-kage", "nendo-ikimono"],
  zuko4: ["kogatana", "hanga", "ugoku-omocha", "himo-kuukan", "fushigi-norimono"],
  zuko5: ["itonoko", "harigane", "kurashi-design"],
  zuko6: ["kuukan-zoukei", "mokuhanga", "ugoku-shikumi", "mirai-jibun", "sotsugyou-seisaku"],
  // 体育(1・2年は 保健が ないので、運動の 動画の しょうかいだけ)
  taiiku1: ["karada-hogushi", "iroiro-na-ugoki", "oniasobi", "kakekko", "mizuasobi", "mat-tetsubou", "ball", "hyougen", "rhythm-asobi", "tobu"],
  taiiku2: ["chikara-dameshi", "koteishisetsu", "ushiro-korogari", "tetsubou-2", "hurdle-asobi", "moguru-uku", "jintori", "ball-keri", "hyougen-2"],
  taiiku3: ["karada-hogushi-3", "mat-3", "tetsubou-3", "tobibako-3", "relay", "habatobi", "suiei-3", "goal-game", "rhythm-dance"],
  taiiku4: ["tayou-ugoki", "kabetouritsu", "kakaekomi", "daijou-zenten", "hurdle-4", "takatobi", "suiei-4", "net-game", "hyougen-4"],
  taiiku5: ["karada-takameru", "sokuten", "kouhou-shiji", "kakaekomi", "relay-5", "habatobi-5", "suiei-5", "goal-5", "folk-dance"],
  taiiku6: ["jizoku", "mat-renzoku", "kubihane", "hurdle-6", "takatobi-6", "net-6", "base-6", "hyougen-6"],
  // 国語の 毛筆の 書写
  kokugo3: ["shuji"],
  kokugo4: ["shuji-4"],
  kokugo5: ["shosha-5"],
  kokugo6: ["shosha-6"],
};

export const isClosed = (course: string, unit: string) => !!CLOSED[course]?.includes(unit);

type Link = { href: string; title: string; by: string; text: string };

/** 運動の お手本(公的機関が まとめて 紹介して いる ところ。1本ずつの 動画は 市が 中身を 確かめてから 足す) */
export const UNDOU_LINKS: Link[] = [
  {
    href: "https://www.mext.go.jp/sports/b_menu/sports/mcatetop03/list/detail/jsa_00012.html",
    title: "子供の運動あそび応援サイト",
    by: "スポーツ庁",
    text: "家や少ない人数でもできる運動あそびの動画を、団体ごとにまとめて紹介しています。",
  },
  {
    href: "https://www.japan-sports.or.jp/Portals/0/acp/hogosyakodomo.html",
    title: "アクティブ・チャイルド・プログラム",
    by: "日本スポーツ協会",
    text: "おにごっこやケンパーなど、子どもが楽しく体を動かせる遊びを紹介しています。",
  },
];

type Note = {
  /** 子ども向けの ひとこと(1・2年は 分かち書き) */
  low: string;
  high: string;
  /** 大人向けの 説明(おうちのかた・先生へ) */
  adult: string;
  links?: Link[];
};

/** 教科の 入口に そえる ひとこと(閉じた 単元が ある 教科だけ 出す) */
export const TAIKEN_NOTE: Record<string, Note> = {
  ongaku: {
    low: "うたう・ひく・みんなで あわせるは、学校{がっこう}や おうちで やろう。ここでは、聞{き}いて くらべる ことと、リズムあそびを するよ。",
    high: "歌{うた}う・ふく・合{あ}わせるは、学校{がっこう}やおうちでやろう。ここでは、聞{き}いてくらべること、リズム、楽{がく}ふの読{よ}み方{かた}を学{まな}ぶよ。",
    adult:
      "歌う・楽器を演奏する・音楽をつくる・合わせるといった学習は、実際に声や楽器を使ってこそ身につくため、このサイトでは扱わず、学校やご家庭での活動にお任せしています。ここでは、画面で学ぶほうが深まる「リズム」「聞いて比べる鑑賞」「楽ふの読み方」にしぼっています。",
  },
  zuko: {
    low: "かく・つくるは、学校{がっこう}や おうちで、ほんものの どうぐで やろう。ここでは、いろや かたちの しくみと、絵{え}を 見{み}て はなす ことを まなぶよ。",
    high: "かく・つくるは、学校{がっこう}やおうちで、本物{ほんもの}の道具{どうぐ}を使{つか}ってやろう。ここでは、作品{さくひん}の見方{みかた}と、色{いろ}や形{かたち}のしくみを学{まな}ぶよ。",
    adult:
      "絵をかく・工作をする・道具を使うといった学習は、実際に手を動かしてこそ身につくため、このサイトでは扱わず、学校やご家庭での活動にお任せしています。ここでは、作品を見て話し合う鑑賞と、色や形のしくみにしぼっています。",
  },
  taiiku: {
    low: "からだを うごかす ことは、学校{がっこう}や 外{そと}で やろう。うごきの おてほんは、おうちの 人{ひと}と どうがで 見{み}よう。",
    high: "運動{うんどう}は、学校{がっこう}や外{そと}で体{からだ}を動{うご}かして身{み}につけよう。ここでは、ほけん(体{からだ}・けが・心{こころ})を学{まな}ぶよ。動{うご}きのお手本{てほん}は、おうちの人{ひと}と動画{どうが}で見{み}よう。",
    adult:
      "運動は、実際に体を動かしてこそ身につくため、このサイトでは扱わず、学校や外遊びにお任せしています。このサイトでは、3年生から保健(体・けが・心・病気の予防)と、命を守る水泳の知識を学べます。運動のお手本は、国が紹介している次のサイトから、子どもと一緒に選んでください。",
    links: UNDOU_LINKS,
  },
  // 単元の 少ない 教科を まとめた もの(matome.ts)。教科の slug から 数字を とった 名前で 引く
  seikatsu: {
    low: "うたう・かく・つくる・からだを うごかす ことは、学校{がっこう}や おうちで やろう。ここでは、きせつや くらしの 中{なか}で、おとや いろを 聞{き}いたり 見{み}たり して くらべるよ。",
    high: "歌{うた}う・かく・つくる・体{からだ}を動{うご}かすことは、学校{がっこう}やおうちでやろう。",
    adult:
      "1・2年生は、生活・音楽・図画工作・体育を「せいかつ」1つにまとめ、季節やくらしの流れにそって並べています。歌う・楽器を演奏する・絵をかく・工作をする・体を動かすといった学習は、実際に声や手や体を使ってこそ身につくため、このサイトでは扱わず、学校やご家庭での活動にお任せしています。ここでは、リズムや聞いて比べる鑑賞、色や形のしくみ、作品を見て話すことにしぼっています。運動のお手本は、国が紹介している次のサイトから、子どもと一緒に選んでください。",
    links: UNDOU_LINKS,
  },
  jitsugi: {
    low: "うたう・かく・つくる・からだを うごかす ことは、学校{がっこう}や おうちで やろう。",
    high: "歌{うた}う・ふく・かく・つくる・体{からだ}を動{うご}かすことは、学校{がっこう}やおうちでやろう。ここでは、音楽{おんがく}を聞{き}いてくらべること、作品{さくひん}の見方{みかた}と色{いろ}や形{かたち}のしくみ、ほけん(体{からだ}・けが・心{こころ})を学{まな}ぶよ。",
    adult:
      "3年生からは、音楽・図画工作・体育を1つにまとめ、学期の順に並べています。歌う・楽器を演奏する・絵をかく・工作をする・運動するといった学習は、実際に声や手や体を使ってこそ身につくため、このサイトでは扱わず、学校やご家庭での活動にお任せしています。ここでは、画面で学ぶほうが深まる「リズムや聞いて比べる鑑賞」「楽ふの読み方」「作品の見方と色や形のしくみ」「保健(体・けが・心・病気の予防)と命を守る水泳の知識」にしぼっています。運動のお手本は、国が紹介している次のサイトから、子どもと一緒に選んでください。",
    links: UNDOU_LINKS,
  },
  kokugo: {
    low: "ふでで 書{か}く しょしゃは、学校{がっこう}で やろう。",
    high: "毛{け}ふでで書{か}く書写{しょしゃ}は、学校{がっこう}でやろう。",
    adult: "毛筆の書写は、実際に筆を持って書いてこそ身につくため、このサイトでは扱わず、学校での学習にお任せしています。",
  },
};
