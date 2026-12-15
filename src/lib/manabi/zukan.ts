/*
 * みぢかな 草花と 虫の ずかん(/manabi/zukan)。
 * 2026-12-15 たか「校庭とか道端のよくある雑草の名前を覚えられたら、楽しそうじゃん」「虫の一覧も楽しそうだね」。
 *
 * のせるのは、日本の 校庭・道ばた・空き地で ふつうに 見つかる ものだけ(めずらしい ものは のせない)。
 * 実在の 生きものなので、名前・見分け方・豆ちしきは 図鑑で 確かめた ことだけを 書く。
 * 写真は Gemini で 作った 実写風(scripts/gazou/chumon-z.mjs)。足の 数・点の 数・花びらの 数は 入れる 前に 拡大して 数え直す。
 */

export type Kisetsu = "haru" | "natsu" | "aki" | "fuyu";
export const KISETSU: { key: Kisetsu; label: string }[] = [
  { key: "haru", label: "はる" },
  { key: "natsu", label: "なつ" },
  { key: "aki", label: "あき" },
  { key: "fuyu", label: "ふゆ" },
];

export type ZukanKind = "kusa" | "mushi";
export const KINDS: { key: ZukanKind; label: string }[] = [
  { key: "kusa", label: "草{くさ}花{ばな}" },
  { key: "mushi", label: "虫{むし}" },
];

export type ZukanItem = {
  id: string;
  kind: ZukanKind;
  /** よびな(カタカナ) */
  name: string;
  /** 見つかる きせつ */
  kisetsu: Kisetsu[];
  /** どこで 見つかるか */
  doko: string;
  /** 見分ける ところ(写真で 見て わかる こと) */
  miwake: string;
  /** へえ、と 思う こと */
  mame: string;
  /** 虫だけ: こん虫か(頭・むね・はら、あし 6本) */
  konchu?: boolean;
  /** こん虫だけ: さなぎに なるか */
  sanagi?: boolean;
  /** 写真のない ときは undefined */
  photo?: string;
  alt: string;
};

const p = (id: string) => `/manabi/zukan/zukan-${id}.webp`;

export const ZUKAN: ZukanItem[] = [
  /* ===== 草花 ===== */
  {
    id: "tanpopo", kind: "kusa", name: "タンポポ", kisetsu: ["haru"],
    doko: "道{みち}ばた・校庭{こうてい}の すみ",
    miwake: "黄色{きいろ}い 花{はな}。葉{は}は ギザギザで、地面{じめん}に 広{ひろ}がる。",
    mame: "花{はな}の あとに 白{しろ}い わた毛{げ}が でき、風{かぜ}で とんで いく。",
    photo: p("tanpopo"), alt: "黄色い タンポポの 花と、ギザギザの 葉",
  },
  {
    id: "shirotsumekusa", kind: "kusa", name: "シロツメクサ", kisetsu: ["haru", "natsu"],
    doko: "校庭{こうてい}・公園{こうえん}の しばふ・空{あ}き地{ち}",
    miwake: "白{しろ}い まるい 花{はな}。葉{は}は 3まいで 1くみ。",
    mame: "「クローバー」とも いう。4まいの 葉{は}が まじって いる ことも ある。",
    photo: p("shirotsumekusa"), alt: "白い まるい シロツメクサの 花と、3まい 1くみの 葉",
  },
  {
    id: "nazuna", kind: "kusa", name: "ナズナ", kisetsu: ["haru"],
    doko: "畑{はたけ}の まわり・道{みち}ばた",
    miwake: "白{しろ}い 小{ちい}さな 花{はな}。くきに、三角{さんかく}の 実{み}が たくさん つく。",
    mame: "実{み}の 形{かたち}が 三味線{しゃみせん}の ばちに にて いるので、「ペンペングサ」とも いう。",
    photo: p("nazuna"), alt: "白い 小さな 花と、三角の 実が ならぶ ナズナ",
  },
  {
    id: "hotokenoza", kind: "kusa", name: "ホトケノザ", kisetsu: ["haru"],
    doko: "畑{はたけ}・道{みち}ばた・花{はな}だんの すみ",
    miwake: "赤{あか}むらさきの 細長{ほそなが}い 花{はな}。まるい 葉{は}が、くきを ぐるりと かこむ。",
    mame: "葉{は}の 形{かたち}が、ほとけさまの すわる 台{だい}に にて いるので この 名前{なまえ}。",
    photo: p("hotokenoza"), alt: "赤むらさきの 細長い 花と、くきを かこむ まるい 葉の ホトケノザ",
  },
  {
    id: "ooinunofuguri", kind: "kusa", name: "オオイヌノフグリ", kisetsu: ["haru"],
    doko: "道{みち}ばた・畑{はたけ}・日{ひ}あたりの よい 土手{どて}",
    miwake: "青{あお}い 小{ちい}さな 花{はな}。花{はな}びらは 4まいに 見{み}える。",
    mame: "日{ひ}が あたると ひらく。1つの 花{はな}は、1日{にち}で おちて しまう。",
    photo: p("ooinunofuguri"), alt: "青い 小さな オオイヌノフグリの 花",
  },
  {
    id: "harujion", kind: "kusa", name: "ハルジオン", kisetsu: ["haru"],
    doko: "道{みち}ばた・空{あ}き地{ち}",
    miwake: "白{しろ}や うすい ピンクの、糸{いと}のように 細{ほそ}い 花{はな}びら。つぼみは 下{した}を むく。",
    mame: "くきを 切{き}ると、中{なか}が ストローのように からっぽ。",
    photo: p("harujion"), alt: "糸のように 細い 花びらの ハルジオンと、下を むいた つぼみ",
  },
  {
    id: "karasunoendou", kind: "kusa", name: "カラスノエンドウ", kisetsu: ["haru"],
    doko: "道{みち}ばた・土手{どて}・空{あ}き地{ち}",
    miwake: "赤{あか}むらさきの 小{ちい}さな 花{はな}。豆{まめ}の さやのような 実{み}が なる。",
    mame: "葉{は}の 先{さき}の くるくるした ひげで、ほかの 草{くさ}に からまって のびる。",
    photo: p("karasunoendou"), alt: "赤むらさきの 花と、豆の さやのような 実の カラスノエンドウ",
  },
  {
    id: "katabami", kind: "kusa", name: "カタバミ", kisetsu: ["haru", "natsu", "aki"],
    doko: "道{みち}ばた・花{はな}だん・石{いし}だんの すきま",
    miwake: "黄色{きいろ}い 小{ちい}さな 花{はな}。ハートの 形{かたち}の 葉{は}が 3まい。",
    mame: "実{み}に さわると、たねが ぴょんと とびだす。",
    photo: p("katabami"), alt: "黄色い 小さな 花と、ハートの 形の 葉の カタバミ",
  },
  {
    id: "oobako", kind: "kusa", name: "オオバコ", kisetsu: ["haru", "natsu", "aki"],
    doko: "人{ひと}が よく 歩{ある}く 道{みち}・校庭{こうてい}",
    miwake: "広{ひろ}い 葉{は}が 地面{じめん}に 広{ひろ}がり、まん中{なか}から 細長{ほそなが}い 穂{ほ}が のびる。",
    mame: "ふまれても へいき。だから、人{ひと}が よく 歩{ある}く 道{みち}に 多{おお}い。",
    photo: p("oobako"), alt: "地面に 広がる 広い 葉と、細長い 穂の オオバコ",
  },
  {
    id: "dokudami", kind: "kusa", name: "ドクダミ", kisetsu: ["natsu"],
    doko: "日{ひ}かげの しめった ところ",
    miwake: "白{しろ}い 花{はな}びらのような ものが 4まい。葉{は}は ハートの 形{かたち}。",
    mame: "葉{は}を さわると、つよい においが する。",
    photo: p("dokudami"), alt: "白い 4まいの 花びらのような ものと、ハートの 形の 葉の ドクダミ",
  },
  {
    id: "tsuyukusa", kind: "kusa", name: "ツユクサ", kisetsu: ["natsu"],
    doko: "道{みち}ばた・草{くさ}むら",
    miwake: "青{あお}い 2まいの 大{おお}きな 花{はな}びら。",
    mame: "朝{あさ} さいて、昼{ひる}には しぼんで しまう。",
    photo: p("tsuyukusa"), alt: "青い 2まいの 花びらの ツユクサ",
  },
  {
    id: "enokorogusa", kind: "kusa", name: "エノコログサ", kisetsu: ["natsu", "aki"],
    doko: "道{みち}ばた・空{あ}き地{ち}",
    miwake: "ふさふさの 穂{ほ}が、先{さき}の ほうで ふわっと たれる。",
    mame: "「ねこじゃらし」とも いう。ねこの 前{まえ}で ゆらすと、じゃれて くる。",
    photo: p("enokorogusa"), alt: "ふさふさの 穂の エノコログサ",
  },
  {
    id: "yomogi", kind: "kusa", name: "ヨモギ", kisetsu: ["haru", "natsu", "aki"],
    doko: "道{みち}ばた・土手{どて}",
    miwake: "葉{は}に 切{き}れこみが あり、うらが 白{しろ}っぽい。",
    mame: "葉{は}を もむと、よい においが する。草{くさ}もちに つかう。",
    photo: p("yomogi"), alt: "切れこみの ある 葉の ヨモギ。うらが 白っぽい",
  },
  {
    id: "inutade", kind: "kusa", name: "イヌタデ", kisetsu: ["natsu", "aki"],
    doko: "道{みち}ばた・畑{はたけ}の まわり",
    miwake: "赤{あか}い つぶつぶの 小{ちい}さな 花{はな}が、穂{ほ}に なって つく。",
    mame: "「アカマンマ」とも いう。むかしの 子{こ}どもは、ままごとの お赤飯{せきはん}に した。",
    photo: p("inutade"), alt: "赤い つぶつぶの 花が 穂に なった イヌタデ",
  },
  {
    id: "seitakaawadachisou", kind: "kusa", name: "セイタカアワダチソウ", kisetsu: ["aki"],
    doko: "空{あ}き地{ち}・川{かわ}原{ら}・線路{せんろ}ぎわ",
    miwake: "背{せ}が 高{たか}く、黄色{きいろ}い 小{ちい}さな 花{はな}が ふさに なって さく。",
    mame: "北{きた}アメリカから 来{き}た 草{くさ}。おとなより 高{たか}く なる ことも ある。",
    photo: p("seitakaawadachisou"), alt: "黄色い 小さな 花が ふさに なった、背の 高い セイタカアワダチソウ",
  },
  {
    id: "susuki", kind: "kusa", name: "ススキ", kisetsu: ["aki"],
    doko: "空{あ}き地{ち}・土手{どて}・山{やま}の 道{みち}",
    miwake: "銀色{ぎんいろ}に ひかる、ふさふさの 穂{ほ}。葉{は}は 細長{ほそなが}い。",
    mame: "葉{は}の ふちは ざらざらで、手{て}を 切{き}る ことが ある。さわる ときは 気{き}を つけて。",
    photo: p("susuki"), alt: "銀色に ひかる ススキの 穂",
  },

  /* ===== 虫 ===== */
  {
    id: "monshirochou", kind: "mushi", name: "モンシロチョウ", kisetsu: ["haru", "natsu", "aki"], konchu: true, sanagi: true,
    doko: "キャベツの 畑{はたけ}・花{はな}だん",
    miwake: "白{しろ}い はねに、黒{くろ}い 点{てん}。",
    mame: "よう虫{ちゅう}は 青虫{あおむし}。キャベツの 葉{は}を 食{た}べて 育{そだ}つ。",
    photo: p("monshirochou"), alt: "白い はねに 黒い 点の ある モンシロチョウが 花に とまって いる",
  },
  {
    id: "ageha", kind: "mushi", name: "アゲハ", kisetsu: ["haru", "natsu", "aki"], konchu: true, sanagi: true,
    doko: "ミカンの 木{き}の まわり・花{はな}だん",
    miwake: "黄色{きいろ}と 黒{くろ}の もよう。うしろの はねに、しっぽのような 出{で}っぱり。",
    mame: "よう虫{ちゅう}は、ミカンや サンショウの 葉{は}を 食{た}べて 育{そだ}つ。",
    photo: p("ageha"), alt: "黄色と 黒の もようの アゲハが 花に とまって いる",
  },
  {
    id: "nanahoshitentou", kind: "mushi", name: "ナナホシテントウ", kisetsu: ["haru", "natsu", "aki"], konchu: true, sanagi: true,
    doko: "草{くさ}の 葉{は}の 上{うえ}・花{はな}だん",
    miwake: "赤{あか}い せなかに、黒{くろ}い 点{てん}が 7つ。",
    mame: "野菜{やさい}の しるを すう アブラムシを 食{た}べて くれる。",
    photo: p("nanahoshitentou"), alt: "赤い せなかに 黒い 点が 7つ ある ナナホシテントウが 葉に とまって いる",
  },
  {
    id: "ari", kind: "mushi", name: "アリ", kisetsu: ["haru", "natsu", "aki"], konchu: true, sanagi: true,
    doko: "校庭{こうてい}・道{みち}ばた・花{はな}だんの 土{つち}",
    miwake: "黒{くろ}い 体{からだ}。頭{あたま}・むね・はらが はっきり 分{わ}かれて いる。",
    mame: "えさを 見{み}つけると、なかまと 行列{ぎょうれつ}を つくって はこぶ。",
    photo: p("ari"), alt: "地面を 歩く 黒い アリ",
  },
  {
    id: "shouryoubatta", kind: "mushi", name: "ショウリョウバッタ", kisetsu: ["natsu", "aki"], konchu: true, sanagi: false,
    doko: "草{くさ}むら・校庭{こうてい}の すみ",
    miwake: "細長{ほそなが}い みどりの 体{からだ}。頭{あたま}が とがって いる。",
    mame: "メスは、オスより ずっと 大{おお}きい。",
    photo: p("shouryoubatta"), alt: "細長い みどりの 体で、頭が とがった ショウリョウバッタ",
  },
  {
    id: "tonosamabatta", kind: "mushi", name: "トノサマバッタ", kisetsu: ["natsu", "aki"], konchu: true, sanagi: false,
    doko: "広{ひろ}い 草{くさ}はら・河{か}川{せん}じき",
    miwake: "大{おお}きな バッタ。体{からだ}は みどりや 茶色{ちゃいろ}。",
    mame: "うしろあしで 大{おお}きく はねて、そのまま 遠{とお}くまで とぶ。",
    photo: p("tonosamabatta"), alt: "草の 上に いる 大きな トノサマバッタ",
  },
  {
    id: "koorogi", kind: "mushi", name: "エンマコオロギ", kisetsu: ["aki"], konchu: true, sanagi: false,
    doko: "草{くさ}むら・石{いし}の 下{した}",
    miwake: "黒{くろ}っぽい 茶色{ちゃいろ}の 体{からだ}。長{なが}い しょっ角{かく}。",
    mame: "オスは はねを こすりあわせて、「コロコロリー」と 鳴{な}く。",
    photo: p("koorogi"), alt: "黒っぽい 茶色の 体に 長い しょっ角の エンマコオロギ",
  },
  {
    id: "kamakiri", kind: "mushi", name: "カマキリ", kisetsu: ["natsu", "aki"], konchu: true, sanagi: false,
    doko: "草{くさ}むら・花{はな}だん・木{き}の えだ",
    miwake: "前{まえ}あしが かまの 形{かたち}。三角{さんかく}の 頭{あたま}。",
    mame: "かまのような 前{まえ}あしで、ほかの 虫{むし}を つかまえて 食{た}べる。",
    photo: p("kamakiri"), alt: "かまの 形の 前あしを もつ みどりの カマキリ",
  },
  {
    id: "shiokaratonbo", kind: "mushi", name: "シオカラトンボ", kisetsu: ["natsu"], konchu: true, sanagi: false,
    doko: "池{いけ}・田{た}んぼ・プールの まわり",
    miwake: "オスは 水色{みずいろ}っぽい 灰色{はいいろ}の 体{からだ}で、しっぽの 先{さき}が 黒{くろ}い。",
    mame: "よう虫{ちゅう}は 「ヤゴ」と いい、水{みず}の 中{なか}で 育{そだ}つ。",
    photo: p("shiokaratonbo"), alt: "水色っぽい 灰色の 体で しっぽの 先が 黒い シオカラトンボ",
  },
  {
    id: "akiakane", kind: "mushi", name: "アキアカネ", kisetsu: ["aki"], konchu: true, sanagi: false,
    doko: "田{た}んぼ・校庭{こうてい}の 上{うえ}の 空{そら}",
    miwake: "秋{あき}に 体{からだ}が 赤{あか}く なる トンボ。「赤{あか}とんぼ」の なかま。",
    mame: "夏{なつ}の あいだは すずしい 山{やま}で すごし、秋{あき}に 町{まち}へ おりて くる。",
    photo: p("akiakane"), alt: "赤い 体の アキアカネが 草の 先に とまって いる",
  },
  {
    id: "aburazemi", kind: "mushi", name: "アブラゼミ", kisetsu: ["natsu"], konchu: true, sanagi: false,
    doko: "公園{こうえん}や 校庭{こうてい}の 木{き}の みき",
    miwake: "茶色{ちゃいろ}の はね。はねは すきとおって いない。",
    mame: "「ジージリジリ」と 鳴{な}く。よう虫{ちゅう}は 土{つち}の 中{なか}で 何{なん}年{ねん}も くらす。",
    photo: p("aburazemi"), alt: "木の みきに とまる、茶色の はねの アブラゼミ",
  },
  {
    id: "minminzemi", kind: "mushi", name: "ミンミンゼミ", kisetsu: ["natsu"], konchu: true, sanagi: false,
    doko: "公園{こうえん}や 校庭{こうてい}の 木{き}の みき",
    miwake: "すきとおった はね。体{からだ}は みどりと 黒{くろ}の もよう。",
    mame: "「ミーンミンミン」と 鳴{な}く。",
    photo: p("minminzemi"), alt: "木の みきに とまる、すきとおった はねの ミンミンゼミ",
  },
  {
    id: "mitsubachi", kind: "mushi", name: "ミツバチ", kisetsu: ["haru", "natsu", "aki"], konchu: true, sanagi: true,
    doko: "花{はな}だん・畑{はたけ}の 花{はな}",
    miwake: "茶色{ちゃいろ}と 黒{くろ}の しまの はら。体{からだ}に 毛{け}が ふさふさ。",
    mame: "花{はな}の みつと 花粉{かふん}を 集{あつ}めて、すに はこぶ。さされる ことが あるので、見{み}るだけに しよう。",
    photo: p("mitsubachi"), alt: "花に とまって みつを すう ミツバチ",
  },
  {
    id: "dangomushi", kind: "mushi", name: "ダンゴムシ", kisetsu: ["haru", "natsu", "aki"], konchu: false,
    doko: "石{いし}や 植{う}木{き}ばちの 下{した}・おち葉{ば}の 下{した}",
    miwake: "さわると、くるっと まるく なる。",
    mame: "こん虫{ちゅう}は あしが 6本{ぽん}。ダンゴムシは 14本{ほん}なので、こん虫{ちゅう}では ない。エビや カニの なかま。",
    photo: p("dangomushi"), alt: "土の 上の ダンゴムシ。1ぴきは まるく なって いる",
  },
  {
    id: "jorougumo", kind: "mushi", name: "ジョロウグモ", kisetsu: ["aki"], konchu: false,
    doko: "木{き}と 木{き}の あいだ・家{いえ}の のき下{した}",
    miwake: "黄色{きいろ}と 黒{くろ}の しまの 大{おお}きな クモ。大{おお}きな あみを はる。",
    mame: "こん虫{ちゅう}は あしが 6本{ぽん}で、体{からだ}が 3つに 分{わ}かれる。クモは あしが 8本{ほん}で、体{からだ}は 2つなので、こん虫{ちゅう}では ない。",
    photo: p("jorougumo"), alt: "あみの まん中に いる、黄色と 黒の しまの ジョロウグモ",
  },
  {
    id: "katatsumuri", kind: "mushi", name: "カタツムリ", kisetsu: ["haru", "natsu"], konchu: false,
    doko: "雨{あめ}の 日{ひ}の 葉{は}の 上{うえ}・ブロックべい",
    miwake: "うずまきの からを せおう。長{なが}い しょっ角{かく}の 先{さき}に 目{め}が ある。",
    mame: "こん虫{ちゅう}では ない。あしが なく、貝{かい}の なかま。雨{あめ}の 日{ひ}に よく 出{で}て くる。",
    photo: p("katatsumuri"), alt: "葉の 上を はう、うずまきの からの カタツムリ",
  },
];

/** 単元から ずかんへ。単元の おしまいの 近くに 入口を 出す(どちらを ひらくか) */
export const ZUKAN_UNITS: Record<string, ZukanKind> = {
  "seikatsu1/natsu": "mushi",
  "seikatsu1/ikimono": "mushi",
  "seikatsu1/aki": "kusa",
  "seikatsu2/ikimono-kau": "mushi",
  "rika3/shizen-kansatsu": "kusa",
  "rika3/shokubutsu": "kusa",
  "rika3/konchu": "mushi",
  "rika4/kisetsu-seibutsu": "mushi",
};
