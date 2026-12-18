/*
 * まなびのはらっぱ の 写真・絵の 注文書(どこに・どんな 画像を・どう 確かめて 入れるか)。
 * きまりと 手順: docs/manabi-gazou.md。この 表を 見る・プロンプトを 出す・入れるのは `npm run gazou`。
 *
 * yuusen: A=すぐ 入れたい(導入・ばめんの はじめ・タッチで さがす)/B=あると 楽しい/C=どこで つかう? の 場面カード など
 * kata:   photo=写真を 見せる/photocount=写真で かぞえる/picquiz=絵を タッチして しらべる/wake=どこで つかう? の 場面カード(たて長)
 * style:  絵柄(下の MAEOKI)。shashin=実写風/ehon=絵本の水彩/iroenpitsu=色えんぴつ/kirie=切り絵/diorama=ミニチュア/nendo=ねんど/zukan=図鑑風
 * kazu:   入れる 前に 人が 数え直す こと。合わなければ 本文を 写真に 合わせるか、作り直す。
 */

/*
 * 共通の 前置き(絵柄)。基本は 実写風。ただ 毎回 同じ 絵柄だと あきるので(たか 12/14「遊びを持たせていい」)、
 * 単元・ばめんごとに 絵柄を かえる。決まり:
 *   - 1つの 単元・ばめんの 中は 同じ 絵柄に そろえる(場面カード 3まいも そろえる)
 *   - 数える・形を 見る・時計を 読む 画像は、数や 形が はっきり 見える 絵柄(shashin・diorama)だけ
 *   - となりあう 単元で 同じ 絵柄が 続きすぎないように(場面カードは 自動で まわす)
 */
const KYOUTSUU =
  "日本の小学1年生向けWeb教科書にのせる画像。明るく、やわらかい色。清潔で親しみやすい日本の日常(家・学校・公園・まち)。人物は日本人、子どもは6〜7さいで自然な表情、ふつうの服。画面の中に文字・数字・ロゴ・看板の字・すかしを入れない。ものの数は指定どおり正確にし、重ねずに1つずつはっきり見えるように置く。";
export const MAEOKI = {
  shashin: `${KYOUTSUU}絵柄: 実写風の写真。自然光、カメラは子どもの目の高さ。`,
  ehon: `${KYOUTSUU}絵柄: 絵本の水彩イラスト。にじみのあるやさしい色、紙の質感。`,
  iroenpitsu: `${KYOUTSUU}絵柄: 色えんぴつで描いたイラスト。線のタッチが見える、あたたかい色。`,
  kirie: `${KYOUTSUU}絵柄: 色紙を切って重ねた切り絵・ペーパークラフト風。紙のふちに少し影がある。`,
  diorama: `${KYOUTSUU}絵柄: 手作りのミニチュア・ジオラマを撮った写真風。ものの形がはっきりして、少し上から見下ろす。`,
  nendo: `${KYOUTSUU}絵柄: ねんど(クレイ)で作った人形と小物を撮った写真風。丸みのある形、指のあとが少し見える。`,
  /* 教科の 顔(K、12/17 たか「教科の画像はよく使う。安っぽいと印象に影響する」)。人は 入れない 静物 */
  seibutsu: "日本の小学生向けWeb教科書の、教科の入口にのせる画像。上質な文房具カタログのような静物写真。あたたかい生成り(オフホワイト)の紙の上に、その教科を表す物を2〜3こだけ、少し余白を大きくとって画面の中央にまとめて置く。真上から少しななめの角度。左上からのやわらかい自然光、うすくやさしい影。色は落ち着いたくすみ色で、原色や蛍光色は使わない。背景は無地の紙だけ。人・手・動物は入れない。画面の中に文字・数字・ロゴ・刻印・すかしを一つも入れない(紙やノートは白紙か、ます目だけ)。",
  zukan: `${KYOUTSUU}絵柄: 図鑑風のイラスト。色えんぴつと水彩、細かく描きこむ。人々がいきいきと動いている。名前のラベルも入れない(名前はサイトの側で出す)。さがしてほしいものは、はっきり見える大きさで描く。`,
};
/** 2年 いじょうの 注文(nen)は、前置きの 学年と 年れいを その 学年に かえる */
const NENREI = { 1: "6〜7", 2: "7〜8", 3: "8〜9", 4: "9〜10", 5: "10〜11", 6: "11〜12" };
export const nenOf = (maeoki, nen) =>
  !nen || nen === 1 ? maeoki : maeoki.replace("小学1年生向け", `小学${nen}年生向け`).replace("6〜7さい", `${NENREI[nen]}さい`);
/** 数や 形を 正しく 見せたい 画像に つかえる 絵柄 */
export const HAKKIRI = ["shashin", "diorama"];
/** 場面カード(C)で まわす 絵柄。実写風を 多めに */
export const WAKE_STYLES = ["shashin", "ehon", "shashin", "iroenpitsu", "shashin", "kirie", "diorama", "nendo"];

/** のっぴーが 写真の 中に 出る ときの 姿(ふつうの 子に へんしん。ばめん「いすが たりない」の 写真と そろえる) */
export const NOPPY = "緑のTシャツにジーンズ、短い黒髪の男の子(6さい)";
/** のっぴーは 男の子にも 女の子にも へんしんできる(たか 12/15)。女の子の ときの 姿 */
export const NOPPY_ONNA = "緑のTシャツにジーンズ、肩までの黒髪の女の子(6さい)";
/**
 * 子どもが 主役の 画像は、男の子と 女の子が ばらけるように する(たか 12/15「パッと見 男の子が 多い」)。
 * n 番目の 注文に、交互に 男の子・女の子を わりあてる 一文を 返す。
 */
export const shuyakuOf = (n) =>
  `人が写る場面なら、主役の子どもは${n % 2 ? "女の子" : "男の子"}にする。まわりの子どもも男の子と女の子をまぜる。`;

export const SIZE = {
  "4:3": "横長 4:3",
  "4:5": "たて長 4:5",
  "1:1": "正方形 1:1",
};

export const CHUMON = [
  /* ================= A: ばめん(1年)の はじめの 1枚 ================= */
  {
    id: "bamen-tsuugakuro", yuusen: "A", page: "/manabi/bamen/tsuugakuro", basho: "ばめんの はじめ(みちを わたる)", kata: "photo", style: "shashin", size: "4:3",
    prompt: `朝の通学路。手前にびわの畑(濃い緑の葉の低い木がならぶ)、その先に信号のある横断歩道。${NOPPY}がランドセルをせおって信号の前で立ち止まり、右と左を見ている。横断歩道のむこうに黄色い旗をもった見守りのおじさん。車が1台、停止線の手前でとまっている。信号は歩行者用が青。`,
    kazu: ["信号が 歩行者用で 青か", "車は とまって いるか", "のっぴー役の 子の 服(緑Tシャツ)"],
    alt: "あさの つうがくろ。びわの はたけの さきに しんごうが あり、男の子が みぎと ひだりを 見て いる",
  },
  {
    id: "bamen-mizuyari", yuusen: "A", page: "/manabi/bamen/mizuyari", basho: "ばめんの はじめ(あさの みずやり)", kata: "photo", style: "shashin", size: "4:3",
    prompt: `夏の朝の小学校の花だん。あさがおの植木ばちが横1列に6こならび、つるが支柱にまきついて青とむらさきの花がさいている。${NOPPY}が青いじょうろで1つのはちに水をやっている。となりのはち1つだけ、葉がぐったりしおれている。`,
    kazu: ["はちが 6こ", "しおれて いる はちは 1つだけ"],
    alt: "なつの あさ。あさがおの うえきばちが ならび、男の子が じょうろで みずを やって いる",
  },
  {
    id: "bamen-tamaire", yuusen: "A", page: "/manabi/bamen/tamaire", basho: "ばめんの はじめ(たまを なげる)", kata: "photo", style: "ehon", size: "4:3",
    prompt: "秋の小学校の運動会。校庭で1年生が玉入れをしている。高い棒の先に赤いかごと白いかごが2つ。赤い帽子の子と白い帽子の子が、かごを見上げて赤い玉・白い玉を投げている。青空、万国旗。",
    kazu: ["かごが 赤と 白の 2つ"],
    alt: "うんどうかいの たまいれ。あかい かごと しろい かごに むかって、子どもたちが たまを なげて いる",
  },
  {
    id: "bamen-omise", yuusen: "A", page: "/manabi/bamen/omise", basho: "ばめんの はじめ(あきを あつめる)", kata: "photo", style: "nendo", size: "4:3",
    prompt: `秋の公園。落ち葉のじゅうたんの上で、子ども3人がおみせやさんごっこをしている。木の切りかぶがテーブルがわり。その上に、どろで作った丸いケーキ(どんぐりと落ち葉でかざってある)が3こ。${NOPPY}がお店の人。どんぐりを入れた小さな紙のはこがある。`,
    kazu: ["どろの ケーキが 3こ", "子どもが 3人"],
    alt: "あきの こうえんで おみせやさんごっこ。きりかぶの 上に どろの ケーキが ならんで いる",
  },
  {
    id: "bamen-ongakukai", yuusen: "A", page: "/manabi/bamen/ongakukai", basho: "ばめんの はじめ(どの がっきに する?)", kata: "photo", style: "shashin", size: "4:3",
    prompt: `小学校の音楽室。机の上に、カスタネット、トライアングル、すず、タンバリン、小だいこが1つずつならんでいる。${NOPPY}がカスタネットを手にとって見ている。うしろにピアノ。`,
    kazu: ["がっきが 5しゅるい 1つずつ", "トライアングルと カスタネットが はっきり 見える"],
    alt: "おんがくしつの つくえに、カスタネット・トライアングル・すず・タンバリン・小だいこが ならんで いる",
  },
  {
    id: "bamen-karuta", yuusen: "A", page: "/manabi/bamen/karuta", basho: "ばめんの はじめ(かるたを しよう)", kata: "photo", style: "iroenpitsu", size: "4:3",
    prompt: `お正月の和室。たたみの上にかるたのふだがならび、おばあちゃんと${NOPPY}(ここでは長そでの緑のトレーナー)が、身を乗り出してふだをねらっている。床の間に鏡もち。ふだの絵は見えてよいが、字は読めないくらいの大きさにする。`,
    kazu: ["かるたの 字が 読めない(にせの 字が 目立たない)か"],
    alt: "おしょうがつの わしつで、おばあちゃんと 男の子が かるたを して いる",
  },
  {
    id: "bamen-otsuri", yuusen: "A", page: "/manabi/bamen/otsuri", basho: "ばめんの はじめ(おみせに はいる)", kata: "photo", style: "shashin", size: "4:3",
    prompt: `冬の昼。昔ながらの小さな駄菓子屋さん。木のたなに色とりどりのお菓子、店先にびんのラムネ。お菓子の袋や箱は色ともようだけで、字は1つも書かない。${NOPPY}(ここではダウンジャケットを着ている)が入口に立ち、店のおばさんがやさしく見ている。値札の字は入れない。`,
    kazu: ["値札・かんばんに 字が 出て いないか"],
    alt: "ふゆの だがしやさん。男の子が いりぐちに たち、おみせの ひとが 見て いる",
  },
  {
    id: "otsuri-10en4", yuusen: "A", page: "/manabi/bamen/otsuri", basho: "あれ?(おつりが 10えん おおい)", kata: "photo", style: "shashin", size: "4:3",
    prompt: "子どもの手のひらの上に、日本の10円玉が4まい。重ねずにならんでいる。上から見た写真。背景は木のカウンター。",
    kazu: ["10円玉が 4まい ちょうど", "10円玉に 見えるか(色・もよう)"],
    alt: "手の ひらに 10えんだまが 4まい",
  },
  {
    id: "bamen-kazari", yuusen: "A", page: "/manabi/bamen/kazari", basho: "ばめんの はじめ(かみを きる)", kata: "photo", style: "kirie", size: "4:3",
    prompt: `3月の小学校の教室。1年生がつくえで、おりがみを細く切ったわっかをつないで、くさりのかざりを作っている。${NOPPY}と友達が、のりでわっかをつないでいる。つくえの上に、できかけのくさりと、細く切ったおりがみ。はさみは画面に入れない(この場面のあとの問いの答えになるため)。赤と黄色のわっかのくさり。`,
    kazu: ["はさみが 写って いないか(あとの 問いの 答えに なる)"],
    alt: "きょうしつで、1ねんせいが おりがみの わっかを つないで かざりを つくって いる",
  },

  /* ================= A: 1年の 導入・タッチで さがす ================= */
  {
    id: "seikatsu-ikimono-mikke", yuusen: "A", page: "/manabi/seikatsu1/ikimono", basho: "かんがえよう(公園の 生きもの さがし)", kata: "picquiz", style: "shashin", size: "4:3",
    prompt: "春の終わりの公園のはらっぱ。手前に草と石とたおれた木、花だん。その中に、ダンゴムシ、テントウムシ、モンシロチョウ、アリの行列、カタツムリ、バッタが1ぴき(1行列)ずつ、さがすと見つかるくらいの大きさでいる。人はいない。",
    kazu: ["6しゅるいが それぞれ 1つずつ 写って いる", "生きものの 形が 正しいか(足の 数、はねの もよう)"],
    alt: "こうえんの はらっぱ。くさや いしの あいだに、いろいろな 生きものが かくれて いる",
  },
  {
    id: "seikatsu-aki-mikke", yuusen: "A", page: "/manabi/seikatsu1/aki", basho: "かんがえよう(秋の 公園で みつけよう)", kata: "picquiz", style: "diorama", size: "4:3",
    prompt: "秋の公園の地面を少し上から見た写真。落ち葉の上に、どんぐり、まつぼっくり、黄色いいちょうの葉、赤いもみじの葉、くりのいが、きのこが1つずつ、見つけられるくらいの大きさでまざっている。",
    kazu: ["6しゅるいが 1つずつ"],
    alt: "あきの こうえんの じめん。おちばの 上に、どんぐりや まつぼっくりなどが ある",
  },
  {
    id: "seikatsu-machi", yuusen: "A", page: "/manabi/seikatsu1/machi-tanken", basho: "かんがえよう(まちの こうきょうの ばしょ)", kata: "picquiz", style: "zukan", size: "4:3",
    prompt: "日本の小さなまちを少し上から見下ろした図鑑風の絵(山と川があるいなかのまち。びわの畑がある)。図書館、公園、消防署(消防車)、交番、郵便局(ポスト)、駅、市役所、病院が1つずつあり、人々がそれぞれ利用している。建物は形と色で見分けがつくように。",
    kazu: ["8つの たてものが 1つずつ", "消防署・交番・郵便局が 見分けられるか"],
    alt: "まちを 上から 見た え。としょかん、こうえん、しょうぼうしょ、こうばん、ゆうびんきょく、えきなどが ある",
  },
  {
    id: "seikatsu-tsuugakuro", yuusen: "A", page: "/manabi/seikatsu1/tsuugakuro", basho: "かんがえよう(気を つける ところ)", kata: "picquiz", style: "zukan", size: "4:3",
    prompt: "家から小学校までの通学路を上から見た図鑑風の絵。信号のある横断歩道、信号のない横断歩道、見通しの悪い曲がり角(へいが高い)、車の出入りする駐車場の出口、こども110番の家(門のところに黄色いステッカー、字なし)、工事中の場所が1つずつある。ランドセルの子どもたちが歩いている。",
    kazu: ["6つの 場所が 1つずつ", "ステッカーに 字が ないか"],
    alt: "いえから がっこうまでの みちを 上から 見た え",
  },
  {
    id: "kokugo-kyoushitsu", yuusen: "A", page: "/manabi/kokugo1/kotoba-atsume", basho: "かんがえよう(教室に ある もの)", kata: "picquiz", style: "shashin", size: "4:3",
    prompt: "だれもいない日本の小学1年生の教室。黒板、時計、つくえ、いす、ランドセル(ロッカーの中)、本だな、ごみばこ、まど、カーテン、こくばんけしが、はっきり見える。黒板には何も書いていない。",
    kazu: ["10の ものが 見分けられるか", "黒板が まっさらか"],
    alt: "だれも いない きょうしつ。こくばん、とけい、つくえ、いす、ランドセルなどが ある",
  },
  {
    id: "kokugo-asagao-4", yuusen: "A", page: "/manabi/kokugo1/asagao-no-ichinen", basho: "かんがえよう(育つ じゅんばん)。生活「あさがお」でも つかう", kata: "photo", style: "shashin", size: "4:3",
    prompt: "あさがおが育つようすを、同じ青い植木ばちで写した写真。人は写さない。4まいとも植木ばち・背景(小学校のろうかの外の白いかべ)・カメラの位置(正面、少し上から)をそろえる。",
    parts: ["土の上に、あさがおの黒いたねが3つぶ(まだ土をかぶせる前)", "土からふた葉が出たところ", "つるがのびて支柱にまきついている", "青い花がさいている"],
    kazu: ["4まいとも 同じ はち・同じ 背景", "①は たねが 3つぶ"],
    alt: "あさがおが そだつ じゅんばん。たね、ふたば、つる、はな",
  },
  {
    id: "kokugo-kanji-hajimari", yuusen: "A", page: "/manabi/kokugo1/kanji-no-hajimari", basho: "かんがえよう(山・川・木・日の 形)", kata: "photo", style: "shashin", size: "4:3",
    prompt: "日本のいなかの風景写真。形が漢字の形とつながるように、形をはっきり見せる。",
    parts: ["3つのみねがならぶ山(まん中のみねがいちばん高い)", "高いところから見た川。たてに流れて3本の流れに分かれている", "1本の大きな木。根もと・みき・左右にのびる枝がはっきり", "青空にのぼる丸い太陽"],
    kazu: ["山の みねが 3つ・まん中が 高い(「山」の字と 形が つながる)"],
    alt: "やま、かわ、き、たいようの しゃしん",
  },
  {
    id: "sansu-nagasa", yuusen: "A", page: "/manabi/sansu1/nagasa", basho: "かんがえよう(えんぴつと クレヨン)", kata: "photo", style: "shashin", size: "4:3",
    prompt: "木のつくえの上に、えんぴつ1本とクレヨン1本。2本ははしをそろえずに、ななめにずらしておいてある(ぱっと見でどちらが長いかわからない)。上から見た写真。実際はえんぴつの方が少し長い。",
    kazu: ["えんぴつの 方が 長い", "はしが そろって いない"],
    alt: "つくえの 上に えんぴつと クレヨンが ずらして おいて ある",
  },
  {
    id: "sansu-kasa", yuusen: "A", page: "/manabi/sansu1/kasa", basho: "かんがえよう(ペットボトルと すいとう)", kata: "photo", style: "shashin", size: "4:3",
    prompt: "台所のテーブルに、細長い透明なペットボトル(ラベルなし)と、太くて背の低い子ども用すいとうが1つずつ。となりに同じ形のコップが5こ。",
    kazu: ["コップが 5こ", "ラベルや 字が ない"],
    alt: "テーブルに ペットボトルと すいとう、おなじ コップが ならんで いる",
  },
  {
    id: "sansu-katachi", yuusen: "A", page: "/manabi/sansu1/katachi-asobi", basho: "かんがえよう(はこや つつを あつめて)", kata: "picquiz", style: "shashin", size: "4:3",
    prompt: "ゆかにあつめた、身の回りの立体: ティッシュのはこ、さいころ、ラップのしん(つつ)、かんづめ、ボール、オレンジ、牛乳パック、トイレットペーパーのしん。重ねずにならべて、少し上から見た写真。文字・ロゴなし。",
    kazu: ["8つ", "ロゴ・字が ない"],
    alt: "ゆかに はこ・つつ・ボールなど いろいろな かたちの ものが ならんで いる",
  },
  {
    id: "sansu-nanbanme", yuusen: "A", page: "/manabi/sansu1/nanbanme", basho: "かんがえよう(どうぶつの れつ)", kata: "picquiz", style: "diorama", size: "4:3",
    prompt: "白いたなの上に、ぬいぐるみが左から右へ横1列に5つならんでいる: 左から、うさぎ、いぬ、ねこ、くま、ぶた。みんな左を向いている(左が前)。正面から見た写真。",
    kazu: ["左から うさぎ・いぬ・ねこ・くま・ぶたの じゅん", "みんな 左を 向いて いる"],
    alt: "たなに ぬいぐるみが 5つ ならんで いる。ひだりから うさぎ、いぬ、ねこ、くま、ぶた",
  },
  {
    id: "sansu-kingyo", yuusen: "A", page: "/manabi/sansu1/tashizan-1", basho: "かんがえよう(きんぎょ あわせて いくつ)", kata: "photocount", style: "shashin", size: "4:3",
    prompt: "まるい金魚ばちを横から見た写真。赤い金魚が3びき、黒いでめきんが2ひき、重ならずにはっきり見える。水草とじゃり。",
    kazu: ["赤 3びき・黒 2ひき ちょうど"],
    alt: "きんぎょばちに あかい きんぎょが 3びき、くろい きんぎょが 2ひき",
  },
  {
    id: "sansu-seiri", yuusen: "A", page: "/manabi/sansu1/seiri", basho: "かんがえよう(くだものが ばらばら)", kata: "photocount", style: "shashin", size: "4:3",
    prompt: "テーブルの上に、くだものがばらばらにおいてある: みかん5こ、りんご3こ、もも2こ。重ならず、まざっておいてある。上から見た写真。",
    kazu: ["みかん 5・りんご 3・もも 2 ちょうど"],
    alt: "テーブルに みかん、りんご、ももが ばらばらに おいて ある",
  },
  {
    id: "sansu-donguri", yuusen: "A", page: "/manabi/sansu1/kazu-20", basho: "かんがえよう(どんぐりを ひろった)", kata: "photocount", style: "shashin", size: "4:3",
    prompt: "木のテーブルの上に、ひろってきたどんぐりが12こ、ばらばらにおいてある。重ならず、1つずつはっきり見える。となりに小さな紙のはこ。",
    kazu: ["どんぐりが 12こ ちょうど(AIは 多い 数を まちがえやすい。必ず 数える)"],
    alt: "テーブルに どんぐりが ばらばらに おいて ある",
  },

  /* ================= B: あると 楽しい ================= */
  {
    id: "sansu-tokei-asa", yuusen: "B", page: "/manabi/sansu1/tokei-1", basho: "かんがえよう(朝 おきるのは なんじ)", kata: "photo", style: "shashin", size: "4:3",
    prompt: "朝の子ども部屋。まくらもとに、アナログのめざまし時計(数字1〜12がある丸い時計)が大きく写っている。時計はちょうど7時(短い針が7、長い針が12)。カーテンから朝日。",
    kazu: ["7時ちょうど(短い 針が 7、長い 針が 12)。AIは 10時10分に しがち。必ず 見る"],
    alt: "あさの へや。めざましどけいが 7じを さして いる",
  },
  {
    id: "sansu-bus", yuusen: "B", page: "/manabi/sansu1/mittsu-no-kazu", basho: "かんがえよう(バスに のる)", kata: "photo", style: "diorama", size: "4:3",
    prompt: "いなかのまちの小さなコミュニティバス(緑の車体、字なし)がバス停にとまり、大人や子どもが乗りこんでいる。山とびわ畑が背景。",
    kazu: ["バスや バス停に 字が ないか"],
    alt: "まちの バスが バスていに とまって、ひとが のりこんで いる",
  },
  {
    id: "sansu-straw", yuusen: "B", page: "/manabi/sansu1/kazu-100", basho: "かんがえよう(ストローの たば)", kata: "photo", style: "shashin", size: "4:3",
    prompt: "つくえの上に、ストローを10本ずつ輪ゴムでたばねた束が3つと、ばらのストローが4本。上から見た写真。束の本数がわかりやすいように少し広げておく。",
    kazu: ["束が 3つ、ばらが 4本", "束は 10本ずつ(数えられる 範囲で)"],
    alt: "10ぽんずつ たばねた ストローが 3たばと、ばらの ストローが 4ほん",
  },
  {
    id: "sansu-hirosa", yuusen: "B", page: "/manabi/sansu1/hirosa", basho: "かんがえよう(どちらが ひろい)", kata: "photo", style: "shashin", size: "4:3",
    prompt: "公園のしばふに、レジャーシートが2まい。青いシートは細長く、黄色いシートは正方形に近い。どちらが広いかぱっと見でわからない。上から見た写真。",
    kazu: ["ぱっと 見で どちらが 広いか わからない"],
    alt: "しばふに あおい シートと きいろい シートが しいて ある",
  },
  {
    id: "seikatsu-fuyu-asobi", yuusen: "B", page: "/manabi/seikatsu1/fuyu", basho: "かんがえよう(むかしあそび)", kata: "picquiz", style: "iroenpitsu", size: "4:3",
    prompt: "たたみの上に、むかしのおもちゃがならんでいる: こま、けん玉、おはじき、あやとりのひも、たこ、お手玉、ふくわらい(顔の部品)。少し上から見た写真。",
    kazu: ["7しゅるい"],
    alt: "たたみの 上に こま、けんだま、おはじき などの むかしの おもちゃ",
  },
  {
    id: "seikatsu-ouchi", yuusen: "B", page: "/manabi/seikatsu1/ouchi-no-shigoto", basho: "かんがえよう(おうちの しごと)", kata: "picquiz", style: "zukan", size: "4:3",
    prompt: "日本の家の中を横から切って見せた図鑑風の絵。家族が、料理、せんたくものほし、そうじき、ごみ出し、食器あらい、ふとんほし、植木の水やりをそれぞれしている。子どももおはしをならべている。",
    kazu: ["しごとが 8つ 見分けられる"],
    alt: "いえの なかを 見た え。かぞくが いろいろな しごとを して いる",
  },
  {
    id: "seikatsu-natsu-iromizu", yuusen: "B", page: "/manabi/seikatsu1/natsu", basho: "かんがえよう(なつの あそび)", kata: "photo", style: "shashin", size: "4:3",
    prompt: "夏の校庭のかげ。透明なペットボトル(ラベルなし)に入った色水が5本ならび、日の光で色が地面にうつっている。赤・黄・青・むらさき・みどり。あさがおの花で作った色水。",
    kazu: ["5本・5色"],
    alt: "いろみずの ペットボトルが ならび、ひかりで いろが じめんに うつって いる",
  },
  {
    id: "zuko-iromizu", yuusen: "B", page: "/manabi/seikatsu1/iro-wo-mazeru", basho: "かんがえよう(赤と きいろを まぜると)", kata: "photo", style: "shashin", size: "4:3",
    prompt: "白いテーブルに透明なコップが3つ。左に赤い色水、まん中に黄色い色水、右は空のコップ。子どもの手が赤い色水を空のコップにそそごうとしている。",
    kazu: ["コップ 3つ・右は 空"],
    alt: "あかい いろみずと きいろい いろみず、からの コップ",
  },
  {
    id: "zuko-cup", yuusen: "B", page: "/manabi/seikatsu1/narabete", basho: "かんがえよう(かみコップを つむと)", kata: "photo", style: "ehon", size: "4:3",
    prompt: "体育館のゆかで、1年生たちが白い紙コップをたくさん積んで、子どもの背の高さくらいのお城を作っている。楽しそうな表情。",
    kazu: [],
    alt: "たいいくかんで かみコップを つみかさねて おしろを つくる 子どもたち",
  },
  {
    id: "doutoku-kirei", yuusen: "B", page: "/manabi/doutoku1/kirei-dana", basho: "かんがえよう(きれいだな)", kata: "photo", style: "ehon", size: "4:3",
    prompt: "日本のいなかの夕方。田んぼの水に夕やけがうつり、山の上ににじがかかっている。あぜ道に子ども2人が立って空を見上げている(後ろすがた)。",
    kazu: [],
    alt: "ゆうやけの たんぼと にじ。子どもが そらを 見あげて いる",
  },
  {
    id: "kokugo-toshoshitsu", yuusen: "B", page: "/manabi/kokugo1/yonde-tsutaeyou", basho: "かんがえよう(としょしつ)", kata: "photo", style: "iroenpitsu", size: "4:3",
    prompt: "小学校の図書室。低い本だなに、えほん、図かん、うたの本が表紙を見せてならぶ。表紙と背表紙は絵と色だけで、字は1つも書かない。じゅうたんの上で1年生が本を読んでいる。",
    kazu: ["表紙の 字が 目立たないか"],
    alt: "としょしつ。本だなに えほんや ずかんが ならび、1ねんせいが 本を よんで いる",
  },

  /* ================= C: どこで つかう? の 場面カード(たて長 4:5、1単元 3枚) ================= */
  {
    id: "wake-<教科><学年>-<単元>-<1〜3>", yuusen: "C", page: "/manabi/<教科>/<単元>", basho: "どこで つかう? の 場面カード(Unit.wake.scenes[].photo)", kata: "wake", style: "shashin", size: "4:5",
    prompt: "場面の 文(wakes.ts / wakes-kyouiku.ts の text)を そのまま 写真に する。例: 「朝の会で、みんなの前で話すとき」→ 日本の小学校の朝の会で、1人の子が前に立って話し、みんなが聞いている。たて長 4:5。",
    kazu: ["場面の 文と 写真が 合って いるか"],
    alt: "(場面の 文から)",
    note: "1年の 国語・算数から。10までの かず(wake-ohashi/isutori/ame)が 見本。1単元 3枚 × 約60単元なので、API で まとめて 作る ときに 回す。",
  },
];

/**
 * C(場面カード)の 注文に 足す ひとこと。1まい目で まちがいが 出た 場面だけ、数・時こく・安全を はっきり 書く。
 * (2026-12-14 1年の 198まいを 見て 足した)
 */
export const WAKE_HOSOKU = {
  /* 12/16 おかね・しゃかい の作り直し(説明の字・2まいならび) */
  "wake-okane-katachi-no-nai-shigoto-1": "上下2コマにしない。画面全体で1つの場面。画像の中に説明の文章や見出しを1文字も書かない。バスの乗り口で、子どもが運賃箱にお金を入れている場面の絵だけ。",
  "wake-okane-mouke-1": "1まいの写真だけ。机の上の紙は白紙にし、字・数字・文字のような線を書かない。黒板にも何も書かない。",
  "wake-okane-nedan-no-chigai-1": "同じ場面を上下に2回ならべない。1まいの写真だけ。チラシは野菜の写真だけで、字・数字なし。",
  "wake-okane-tsukutte-uru-1": "同じ場面を上下に2回ならべない。1まいの写真だけ。",
  "wake-okane-otoku-1": "チラシは品物の絵だけにし、字・数字・%の記号を描かない。",
  /* 12/15 2〜6年の作り直し(字・2まいならび・ふしぎな物) */
  "wake-doutoku3-omoiyari-3-1": "画面の下に説明の字を入れない。",
  "wake-gaikoku6-best-memory-1": "1まいの絵だけ。コマわり・2まいならべ・説明の字は入れない。",
  "wake-katei5-eiyou-5-1": "ポスターや表は写さない。給食の食べ物そのものを主役にし、字は一つも描かない。",
  "wake-katei6-kondate-1": "1まいの絵だけ。コマわり・2まいならべ・説明の字は入れない。ホワイトボードやポスターは写さない。",
  "wake-kokugo2-katakana-2-1": "1まいの絵だけ。コマわり・2まいならべ・説明の字は入れない。ふくろは色ともようだけで字なし。",
  "wake-kokugo2-nakama-no-kotoba-1": "1まいの絵だけ。コマわり・2まいならべ・説明の字は入れない。",
  "wake-kokugo4-shinbun-1": "新聞の紙面は写真と色のかたまりだけにし、字は読めないほど小さくぼかす。見出しの字も描かない。",
  "wake-kokugo5-kanji-naritachi-1": "本のページは絵だけにし、字・矢印の説明を描かない。",
  "wake-ongaku2-youso-wo-kiku-1": "1まいの絵だけ。コマわり・2まいならべ・説明の字は入れない。",
  "wake-rika4-denryuu-1": "電池や部品をむき出しに描かない。ふつうの家の中の場面にする。",
  "wake-rika5-denjishaku-1": "1まいの絵だけ。コマわり・2まいならべ・説明の字は入れない。",
  "wake-sansu5-wariai-1": "ねふだ・ポスターの字や数字・%の記号は描かない。",
  "wake-sansu6-data-no-shirabekata-1": "1まいの絵だけ。コマわり・2まいならべ・説明の字は入れない。",
  "wake-zuko5-iro-kumiawase-1": "紙には色と形だけで、字は一つも描かない。",
  "wake-shakai5-kougyou-1": "工場や看板の字は描かない。",
  "wake-shakai5-suisangyou-1": "売り場の看板・ねふだの字は描かない。",
  "wake-shakai5-shokuryou-1": "けいじ物やポスターの字は描かない。",
  "wake-gaikoku3-hinohara-intro-3-1": "看板やのぼりには字を描かない。",
  "wake-kokugo1-kuten-kagi-3": "まんがの ふきだしの 中は、字の かわりに 小さな 絵(ボールや 花)だけ。",
  "wake-sansu1-kazu-20-1": "どんぐりを 10こずつ 2つの まとまりに ならべる(どちらも ちょうど 10こ。ぜんぶで 20こ)。",
  "wake-sansu1-kazu-20-2": "子ども 20人が、10人ずつ 2つの わに なって すわって いる。",
  "wake-sansu1-tokei-1-1": "学校の とけいは 8じはん(みじかい はりは 8と 9の まん中、ながい はりは 6)。",
  "wake-sansu1-tashizan-2-1": "おさらに あめが ちょうど 9こ、おとなの 手のひらに あめが ちょうど 4こ。",
  "wake-sansu1-tashizan-2-3": "トレーに メロンパンが ちょうど 7こ、もう 1つの トレーに コッペパンが ちょうど 6こ。",
  "wake-sansu1-hikizan-2-1": "おさらに あめが ちょうど 13こ。",
  "wake-sansu1-tokei-2-1": "教室の とけいは 8じ45ふん(ながい はりは 9、みじかい はりは 9の すこし 手前)。",
  "wake-sansu1-zu-de-kangaeru-1": "子どもが よこむきに 1れつに ならぶ。赤い ぼうしの 子が 主役で、その 前に 4人、うしろに 3人(ぜんぶで 8人)。",
  "wake-sansu1-zu-de-kangaeru-3": "赤い 花の はちうえが ちょうど 7こ、白い 花の はちうえが ちょうど 4こ。それぞれ よこ 1れつ。",
  "wake-seikatsu1-natsu-2": "川で あそぶ 子どもは みんな ライフジャケットを きて いる。おとなが すぐ そばで 見まもる。",
};

/** D: 1年の「かんがえよう」で まだ 絵の ない 単元(2026-12-14 たか: はじめの 画面に 絵が ない) */
export const CHUMON_D = [
  { id: "kokugo-ondoku", yuusen: "D", page: "/manabi/kokugo1/koe-ni-dashite", basho: "かんがえよう", kata: "photo", style: "shashin", size: "4:3", prompt: "朝の教室。1年生が教科書を両手で持って、みんなの前で元気に声を出して読んでいる。友だちが顔を上げて聞いている。", kazu: ["場面と 合って いるか", "字が ないか"], alt: "きょうしつで 1ねんせいが きょうかしょを もって こえに だして よんで いる" },
  { id: "kokugo-hiragana", yuusen: "D", page: "/manabi/kokugo1/hiragana", basho: "かんがえよう", kata: "photo", style: "iroenpitsu", size: "4:3", prompt: "1年生が、つくえで太いえんぴつをにぎって、ます目のノートにていねいに字を書こうとしている手もと。ノートのます目は空で、字はまだ書いていない。", kazu: ["場面と 合って いるか", "字が ないか"], alt: "ますめの ノートに えんぴつで 字を かこうと して いる 手もと" },
  { id: "kokugo-tokubetsu", yuusen: "D", page: "/manabi/kokugo1/tokubetsu-na-oto", basho: "かんがえよう", kata: "photo", style: "ehon", size: "4:3", prompt: "公園で子どもが、遠くの友だちに口を大きくあけて長くよびかけている。もう1人は小さくジャンプして止まった瞬間。", kazu: ["場面と 合って いるか", "字が ないか"], alt: "こうえんで こどもが ともだちを よんで いる" },
  { id: "kokugo-hahewo", yuusen: "D", page: "/manabi/kokugo1/ha-he-wo", basho: "かんがえよう", kata: "photo", style: "kirie", size: "4:3", prompt: "ランドセルの子どもが、学校の門へ向かって歩いている朝の道。", kazu: ["場面と 合って いるか", "字が ないか"], alt: "ランドセルの こどもが がっこうへ むかって あるいて いる" },
  { id: "kokugo-bun", yuusen: "D", page: "/manabi/kokugo1/bun-wo-tsukurou", basho: "かんがえよう", kata: "photo", style: "diorama", size: "4:3", prompt: "野原で、犬が走り、ねこが丸くなってねて、うさぎがはねている。3ひきがはっきり分かれて見える。", kazu: ["場面と 合って いるか", "字が ないか"], alt: "のはらで いぬが はしり、ねこが ねて、うさぎが はねて いる" },
  { id: "kokugo-kumaame", yuusen: "D", page: "/manabi/kokugo1/kuma-to-ame", basho: "かんがえよう", kata: "photo", style: "ehon", size: "4:3", prompt: "雨の日の森。小さなこぐまが、大きなはっぱをかさのようにさして、雨やどりしているりすに声をかけようとしている。人はいない。", kazu: ["場面と 合って いるか", "字が ないか"], alt: "あめの もりで、こぐまが はっぱの かさを もって いる" },
  { id: "kokugo-jungo", yuusen: "D", page: "/manabi/kokugo1/jungo-yoku-hanasou", basho: "かんがえよう", kata: "photo", style: "shashin", size: "4:3", prompt: "教室で、1年生が休みの日に行った動物園のことを、身ぶりをつけて友だち2人に話している。聞いている子はうなずいている。", kazu: ["場面と 合って いるか", "字が ないか"], alt: "1ねんせいが ともだちに やすみの ひの ことを はなして いる" },
  { id: "kokugo-nikki", yuusen: "D", page: "/manabi/kokugo1/nikki", basho: "かんがえよう", kata: "photo", style: "iroenpitsu", size: "4:3", prompt: "夕方の家。子どもがつくえで、その日の出来事を思い出しながら日記帳に絵をかいている。窓の外は夕やけ。ノートには絵だけで字はない。", kazu: ["場面と 合って いるか", "字が ないか"], alt: "ゆうがた、こどもが にっきちょうに えを かいて いる" },
  { id: "kokugo-mukashi", yuusen: "D", page: "/manabi/kokugo1/mukashibanashi", basho: "かんがえよう", kata: "photo", style: "nendo", size: "4:3", prompt: "たたみの部屋で、おばあさんが2人の子どもに絵本を読み聞かせている。子どもは目をかがやかせている。絵本の表紙は絵だけ。", kazu: ["場面と 合って いるか", "字が ないか"], alt: "おばあさんが こどもに えほんを よみきかせて いる" },
  { id: "kokugo-teinei", yuusen: "D", page: "/manabi/kokugo1/teinei-na-kotoba", basho: "かんがえよう", kata: "photo", style: "shashin", size: "4:3", prompt: "教室で、1年生がとなりの子に、両手でえんぴつを借りるときにていねいに頭を少し下げてたのんでいる。", kazu: ["場面と 合って いるか", "字が ないか"], alt: "となりの こに ていねいに たのんで いる 1ねんせい" },
  { id: "kokugo-hayakuchi", yuusen: "D", page: "/manabi/kokugo1/kotoba-asobi", basho: "かんがえよう", kata: "photo", style: "ehon", size: "4:3", prompt: "教室で、子どもたちがはやくちことばに挑戦して、言いまちがえて大わらいしている。", kazu: ["場面と 合って いるか", "字が ないか"], alt: "はやくちことばで わらって いる こどもたち" },
  { id: "sansu-tashizan2", yuusen: "D", page: "/manabi/sansu1/tashizan-2", basho: "かんがえよう", kata: "photo", style: "shashin", size: "4:3", prompt: "テーブルの上に、白いおさらにあめがちょうど9こ、となりの小さなおさらにあめがちょうど4こ。上から見た写真。あめは重ならずに1つずつ見える。", kazu: ["場面と 合って いるか", "字が ないか"], alt: "おさらに あめが 9こ、ちいさな おさらに あめが 4こ" },
  { id: "sansu-hikizan2", yuusen: "D", page: "/manabi/sansu1/hikizan-2", basho: "かんがえよう", kata: "photo", style: "diorama", size: "4:3", prompt: "おみせのたなに、10こ入りのたまごパック1つと、ばらのたまごが3こ。上から見た様子。", kazu: ["場面と 合って いるか", "字が ないか"], alt: "10こいりの たまごパックと、ばらの たまごが 3こ" },
  { id: "sansu-tokei2", yuusen: "D", page: "/manabi/sansu1/tokei-2", basho: "かんがえよう", kata: "photo", style: "shashin", size: "4:3", prompt: "朝の小学校の門。ランドセルの1年生たちが、門を通って学校に入っていく。時計は写さない。", kazu: ["場面と 合って いるか", "字が ないか"], alt: "あさ、こどもたちが がっこうの もんを とおって いる" },
  { id: "sansu-zu", yuusen: "D", page: "/manabi/sansu1/zu-de-kangaeru", basho: "かんがえよう", kata: "photo", style: "iroenpitsu", size: "4:3", prompt: "校庭で、1年生たちが横に1れつに並んでいる。先頭の子が手を上げている。人数は数えられないくらい少しぼかして。", kazu: ["場面と 合って いるか", "字が ないか"], alt: "こうていで 1れつに ならぶ 1ねんせい" },
  { id: "sansu-katachi-zukuri", yuusen: "D", page: "/manabi/sansu1/katachi-zukuri", basho: "かんがえよう", kata: "photo", style: "shashin", size: "4:3", prompt: "つくえの上で、子どもの手が、さんかくの色板を2まい合わせてしかくを作っている。まわりに色板が何まいかある。", kazu: ["場面と 合って いるか", "字が ないか"], alt: "さんかくの いろいたを 2まい あわせて しかくを つくって いる 手" },
  { id: "sansu-matome", yuusen: "D", page: "/manabi/sansu1/matome", basho: "かんがえよう", kata: "photo", style: "ehon", size: "4:3", prompt: "1年生のおわりの春の教室。黒板の前で、子どもたちが1年間で作ったものや絵を見て、なつかしそうにわらっている。", kazu: ["場面と 合って いるか", "字が ないか"], alt: "1ねんかんの さくひんを みて わらう こどもたち" },
  { id: "seikatsu-tanken", yuusen: "D", page: "/manabi/seikatsu1/gakkou-tanken", basho: "かんがえよう", kata: "photo", style: "shashin", size: "4:3", prompt: "1年生が先生といっしょに、学校のろうかを歩いて、ほけんしつのドアをそっとのぞいている。札の字は写さない。", kazu: ["場面と 合って いるか", "字が ないか"], alt: "1ねんせいが がっこうの へやを のぞいて いる" },
  { id: "seikatsu-fuyu", yuusen: "D", page: "/manabi/seikatsu1/fuyu", basho: "かんがえよう", kata: "photo", style: "shashin", size: "4:3", prompt: "冬の朝の校庭。しもがおりて白い地面、水たまりにうすい氷。手ぶくろの子どもが息を白くはいている。", kazu: ["場面と 合って いるか", "字が ないか"], alt: "ふゆの あさ。しもと こおり、いきが しろい こども" },
  { id: "seikatsu-dekiru", yuusen: "D", page: "/manabi/seikatsu1/dekiru-you-ni", basho: "かんがえよう", kata: "photo", style: "iroenpitsu", size: "4:3", prompt: "1年生の春(大きなランドセルで不安そう)と、1年後(なれた様子でにこにこ)の同じ子が、左右にならんでいる1まいの絵。", kazu: ["場面と 合って いるか", "字が ないか"], alt: "1ねんまえの じぶんと いまの じぶん" },
  { id: "ongaku-haku", yuusen: "D", page: "/manabi/seikatsu1/haku", basho: "かんがえよう", kata: "photo", style: "shashin", size: "4:3", prompt: "木の上でキツツキが木をつついている。", kazu: ["場面と 合って いるか", "字が ないか"], alt: "きを つつく キツツキ" },
  { id: "ongaku-rizumu", yuusen: "D", page: "/manabi/seikatsu1/rizumu", basho: "かんがえよう", kata: "photo", style: "ehon", size: "4:3", prompt: "教室で、1年生たちが輪になって、手びょうしをたたいてリズムあそびをしている。", kazu: ["場面と 合って いるか", "字が ないか"], alt: "わに なって てびょうしを する 1ねんせい" },
  { id: "ongaku-gakki", yuusen: "D", page: "/manabi/seikatsu1/gakki-no-oto", basho: "かんがえよう", kata: "photo", style: "shashin", size: "4:3", prompt: "つくえの上に、タンブリン、カスタネット、トライアングル、すず、小だいこがならんでいる。", kazu: ["場面と 合って いるか", "字が ないか"], alt: "タンブリン、カスタネット、トライアングル、すず、こだいこ" },
  { id: "ongaku-kansho", yuusen: "D", page: "/manabi/seikatsu1/kiite-tanoshimou", basho: "かんがえよう", kata: "photo", style: "iroenpitsu", size: "4:3", prompt: "目をとじて音楽を聞いている子どもの頭の上に、空を飛ぶ鳥や、走る馬など、うかんだ様子が夢のようにえがかれている。", kazu: ["場面と 合って いるか", "字が ないか"], alt: "めを とじて おんがくを きく こども" },
  { id: "zuko-kansho", yuusen: "D", page: "/manabi/seikatsu1/sakuhin-wo-miyou", basho: "かんがえよう", kata: "photo", style: "shashin", size: "4:3", prompt: "教室のかべに1年生の絵がならび、子どもたちが友だちの絵を指さして話している。", kazu: ["場面と 合って いるか", "字が ないか"], alt: "かべの えを みて はなす こどもたち" },
  { id: "doutoku-aisatsu", yuusen: "D", page: "/manabi/doutoku1/aisatsu", basho: "かんがえよう", kata: "photo", style: "ehon", size: "4:3", prompt: "朝の通学路。小さな白いねこの子(ランドセル)が、黄色いベストのみまもりのおじいさんに、どきどきしながらあいさつしている。", kazu: ["場面と 合って いるか", "字が ないか"], alt: "ねこの みいが みまもりの おじいさんに あいさつ" },
  { id: "doutoku-shoujiki", yuusen: "D", page: "/manabi/doutoku1/shoujiki", basho: "かんがえよう", kata: "photo", style: "ehon", size: "4:3", prompt: "よるのふとんの中で、うさぎの子がねむれずに天井を見ている。まくらもとにおれた青いクレヨン。", kazu: ["場面と 合って いるか", "字が ないか"], alt: "ねむれない うさぎの ぴょん" },
  { id: "doutoku-nakayoku", yuusen: "D", page: "/manabi/doutoku1/nakayoku", basho: "かんがえよう", kata: "photo", style: "ehon", size: "4:3", prompt: "公園のすなばのすみで、ぶたの子が1人で、じょうずなすなのおしろを作っている。遠くで犬の子とさるの子がおにごっこ。", kazu: ["場面と 合って いるか", "字が ないか"], alt: "すなばで おしろを つくる ぶたの ぶう" },
  { id: "doutoku-kimari", yuusen: "D", page: "/manabi/doutoku1/kimari", basho: "かんがえよう", kata: "photo", style: "ehon", size: "4:3", prompt: "公園のブランコで、きつねの子がこぎつづけ、まわりで待っている動物の子たちが悲しい顔をしている。かんばんは絵だけ。", kazu: ["場面と 合って いるか", "字が ないか"], alt: "ブランコの まえで まつ こどもたち" },
  { id: "doutoku-arigatou", yuusen: "D", page: "/manabi/doutoku1/arigatou", basho: "かんがえよう", kata: "photo", style: "ehon", size: "4:3", prompt: "お昼、たぬきの子がおべんとうばこを開けて、たまごやきとうさぎの形のりんごを見て、うれしそうにしている。", kazu: ["場面と 合って いるか", "字が ないか"], alt: "おべんとうを あける たぬきの ぽこ" },
  { id: "doutoku-shinsetsu", yuusen: "D", page: "/manabi/doutoku1/shinsetsu", basho: "かんがえよう", kata: "photo", style: "ehon", size: "4:3", prompt: "冬の道。パンダの子が小さな赤いてぶくろをひろって、前を泣きながら歩く小さな子を見て、まよっている。", kazu: ["場面と 合って いるか", "字が ないか"], alt: "てぶくろを ひろって まよう パンダの ぱんぱん" },
  { id: "doutoku-iitokoro", yuusen: "D", page: "/manabi/doutoku1/jibun-no-iitokoro", basho: "かんがえよう", kata: "photo", style: "ehon", size: "4:3", prompt: "朝、カメの子(人間の子どもではなく、服を着た小さなカメ)が、あさがおのはちにじょうろで水をあげている。", kazu: ["場面と 合って いるか", "字が ないか"], alt: "あさがおに みずを あげる カメの のろ" },
  { id: "doutoku-minna", yuusen: "D", page: "/manabi/doutoku1/minna-no-tame", basho: "かんがえよう", kata: "photo", style: "ehon", size: "4:3", prompt: "学校の花だんで、ぶたの子がだれも見ていない朝に、そっと水やりをしている。", kazu: ["場面と 合って いるか", "字が ないか"], alt: "はなだんに みずを やる ぶたの ぶう" },
  { id: "doutoku-inochi", yuusen: "D", page: "/manabi/doutoku1/inochi", basho: "かんがえよう", kata: "photo", style: "ehon", size: "4:3", prompt: "秋、かれたあさがおのつるの前で、うさぎの子が小さな黒い種をてのひらにのせて見つめている。", kazu: ["場面と 合って いるか", "字が ないか"], alt: "あさがおの たねを てのひらに のせる うさぎ" },
  { id: "doutoku-machi", yuusen: "D", page: "/manabi/doutoku1/machi-to-sekai", basho: "かんがえよう", kata: "photo", style: "ehon", size: "4:3", prompt: "夏まつりのやぐらの下で、犬の子とおじいさんがたいこをたたき、ちがう国の服の動物の子がたのしそうにくわわっている。", kazu: ["場面と 合って いるか", "字が ないか"], alt: "まつりで たいこを たたく こどもたち" },
  { id: "doutoku-yoikoto", yuusen: "D", page: "/manabi/doutoku1/yoi-koto", basho: "かんがえよう", kata: "photo", style: "ehon", size: "4:3", prompt: "夕方の部屋で、子どもが手にゲーム機を持ったまま、かべの時計をちらっと見てまよっている。画面は見えない。", kazu: ["場面と 合って いるか", "字が ないか"], alt: "ゲームを もったまま まよう こども" },
];
