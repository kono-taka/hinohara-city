import type { Diagram, Motion } from "./diagram";
import type { IllustName } from "@/components/manabi/Illust";
import type { CharacterId, Face } from "@/lib/hinopon/art";

/*
 * まなびのはらっぱ(Web教科書)の共通の型
 * 単元の中身はデータとして書き、見た目は components/manabi の部品がそろえて描く。
 */

/** 図(すべてSVGで描く。写真は使わない) */
export type ColorName = "あか" | "あお" | "きいろ" | "みどり" | "むらさき" | "だいだい" | "しろ" | "くろ" | "ちゃいろ" | "ピンク";

export type Figure =
  /** ●を n こ並べる */
  | { k: "dots"; n: number; cols?: number }
  /** いくつかのまとまりを色分けして並べる(あわせて・ふえると) */
  | { k: "groups"; parts: number[]; /** なかまごとの 絵(題材が ある ときは ●ではなく 絵で 見せる) */ icons?: IllustName[]; /** なかまごとに おさらを しく */ plate?: boolean }
  /** n こから minus こを×で消す(のこりは) */
  | { k: "take"; n: number; minus: number; /** 題材の 絵(とった ものは うすく して ×) */ icon?: IllustName }
  /** 2つの列を1対1で線で結んで比べる(ちがいは) */
  | { k: "match"; top: number; bottom: number; topIcons?: IllustName[]; bottomIcons?: IllustName[] }
  /** 10のわく(n が10をこえると2つ) */
  /** focus: 数えて ほしい ところを めだたせる(empty=あいた ます、rest=1つめの わくの ほか) */
  | { k: "tenframe"; n: number; focus?: "empty" | "rest" }
  /** 10のたば(ぼう)と ばら */
  | { k: "tens"; tens: number; ones: number }
  /** とけい */
  | { k: "clock"; h: number; m: number }
  /** 長さくらべ(テープ) */
  | { k: "bars"; items: { label: string; len: number; /** はしの ずれ(ますの 数)。ずらすと そろえる 線が 消え、ますを しく */ x?: number }[]; unit?: boolean }
  /** かずの線 */
  | { k: "line"; from: number; to: number; marks?: number[]; blank?: number[] }
  /** 絵をならべる(なんばんめ・なかまづくり) */
  | { k: "row"; items: IllustName[]; mark?: number[]; /** 「まえ」の ある がわ(items[0] が まえ)。書くと やじるしの しるしが 出る。問題ごとに 左右を かえて よい */ front?: "left" | "right" }
  /** 絵グラフ */
  | { k: "graph"; cols: { icon: IllustName; n: number }[]; /** ○の かわりに 絵 そのものを つむ(1年) */ pic?: boolean }
  /** かさくらべ(入れもの) */
  | { k: "cups"; items: { label: string; level: number; cap?: number }[] }
  /** ひろさくらべ(ますの数) */
  | { k: "grid"; items: { label: string; w: number; h: number }[] }
  /** はこ・つつ・ボールの形 */
  | { k: "solids"; items: ("hako" | "saikoro" | "tsutsu" | "ball")[] }
  /** いろいた(三角)のならべ方 */
  | { k: "tiles"; cells: [number, number, number][] }
  /** もじを ならべる(ことばの 中の もじを タッチして こたえる) */
  | { k: "letters"; chars: string[]; mark?: number[] }
  /** いろの パレット(いろの なまえを タッチして こたえる) */
  | { k: "palette"; colors: ColorName[] }
  /** ぜんぶで n こ。show こ見えていて、のこりは からっぽの ○(かくれている ぶん。数えれば こたえ) */
  | { k: "parts"; n: number; show: number; /** true: かくれた ぶんは ふたを した はこ(いくつ あるか 見えない。もんだいの 図) */ cover?: boolean }
  /** くりあがり: a と b。b を 10のわくの すきまに うつして「10と いくつ」に する */
  | { k: "make10"; a: number; b: number }
  /** くりさがり: n(10と いくつ)から minus を 10の まとまりから とる */
  | { k: "break10"; n: number; minus: number }
  /* ---- 2年生から ---- */
  /** かけ算の アレイ(rows 行 × cols 列の ●)。mark した行は 色を かえる */
  | { k: "array"; rows: number; cols: number; mark?: number }
  /** 分数(d 等分の n こぶんに 色)。bar=テープ、circle=円 */
  | { k: "frac"; d: number; n: number; shape?: "bar" | "circle" }
  /** 位取りの表。cols=位の名前(大きい位から)、digits=数字(空なら□) */
  | { k: "place"; cols: string[]; digits: string[] }
  /** めもりの線(大きな数・小数・分数)。step ごとに めもり、every めもりごとに 数字 */
  | { k: "scale"; from: number; to: number; step: number; every?: number; marks?: number[]; blank?: number[]; unit?: string }
  /** 長方形(たて h × よこ w)。grid で 1めもりの ます を見せる */
  | { k: "rect"; w: number; h: number; unit?: string; grid?: boolean; label?: string }
  /** 角(deg 度)。arc で 角の しるし */
  | { k: "angle"; deg: number; showDeg?: boolean }
  /** テープ図。top の テープを ならべ、total で ぜんたいを しめす(? は もとめる ところ) */
  | { k: "tape"; rows: { label?: string; parts: { len: number; text: string; q?: boolean }[] }[]; total?: string }
  /** 図形を ならべる(タッチで えらべる) */
  | { k: "shapes"; items: ShapeKind[] }
  /** ぼうグラフ(タッチで えらべる) */
  | { k: "bargraph"; cols: { label: string; n: number }[]; unit?: string; max?: number; tick?: number }
  /* ---- 4年生から ---- */
  /** おれ線グラフ(from が 0 で ない ときは 〜で はぶく) */
  | { k: "linegraph"; points: { label: string; v: number }[]; unit?: string; from?: number; to?: number; tick?: number }
  /** 2本の 直線の かんけい */
  | { k: "lines"; kind: "suichoku" | "heikou" | "naname" }
  /* ---- 5年生から ---- */
  /** 円グラフ(百分率。合計 100) */
  | { k: "pie"; parts: { label: string; pct: number }[] }
  /** 帯グラフ(百分率。合計 100) */
  | { k: "band"; parts: { label: string; pct: number }[] }
  /* ---- 6年生から ---- */
  /** ドットプロット(同じ 値の ●を 積む。mean に 平均の ▲) */
  | { k: "dotplot"; values: number[]; from: number; to: number; step?: number; unit?: string; mean?: number }
  /** 表 */
  | { k: "table"; head: string[]; rows: string[][] }
  /* ---- 図形の 問題(Figure3.tsx) ---- */
  /** 長さ・角を 書きこんだ 平面の 図形。sides[i] は 頂点 i→i+1 の 辺(辺 0 が 底辺)、angles[i] は 頂点 i の 角、height は 高さ(点線)、
   *  diag は ひし形の 対角線[たて, よこ]、r/d/center は 円の 半径・直径・中心。cut は 頂点と 頂点を むすぶ 点線、label は 中に 書く 文字。pair で 左右を うらがえした 合同な 図形を 右に ならべる。「?」は もとめる ところ */
  | { k: "zu"; shape: ZuShape; sides?: string[]; angles?: string[]; height?: string; diag?: string[]; cut?: [number, number][]; label?: string; r?: string; d?: string; center?: string; right?: number[]; pair?: { sides?: string[]; angles?: string[] } }
  /** 立体の 見取図(見えない 辺は 点線)。w よこ・d おく・h 高さ・r 半径・dia 直径・area 底面の 面積(上の 面に 書く) */
  | { k: "rittai"; kind: RittaiKind; w?: string; d?: string; h?: string; r?: string; dia?: string; area?: string };

export type ShapeKind = "sankaku" | "shikaku" | "chokaku-sankaku" | "seihoukei" | "chouhoukei" | "nitouhen" | "seisankaku" | "heikou" | "daikei" | "hishigata" | "en" | "seigokaku" | "seirokkaku" | "seihakkaku";
export type ZuShape = ShapeKind | "gokaku" | "rokkaku" | "hakkaku" | "hanen" | "shibun";
export type RittaiKind = "chokuhoutai" | "rippoutai" | "sankakuchu" | "shikakuchu" | "gokakuchu" | "rokkakuchu" | "enchu" | "kyuu" | "tenkai";

/** x・y は 絵の 中の 名前の まん中(%)。w・h は わくの 大きさ(%)。ないときは 名前の 長さから 決める */
/** 写真で かぞえる なかま。spots は 1つずつの まん中(%) */
export type CountGroup = { name: string; unit: string; verb: "いる" | "ある"; spots: { x: number; y: number }[] };
/** 写真で さがす もの。x,y は まん中(%)、w,h は 当たりの 大きさ(%、なければ 12×14)。q は はら先生の 問い(なければ「〜は どこかな」)、a は 見つけた あとの ひとこと */
export type SagasuItem = { name: string; x: number; y: number; w?: number; h?: number; q?: string; a?: string };
export type Spot = { x: number; y: number; w?: number; h?: number; name: string; q?: string; a: string };

export type Block =
  | { t: "p"; text: string }
  /** 写真で かぞえる: はら先生が きき、写真の ものを タッチして 1、2、3 … と かぞえる。さいごに どちらが 多いか(PhotoCount.tsx) */
  | { t: "photocount"; src: string; w: number; h: number; alt: string; groups: CountGroup[]; compare?: boolean }
  /** 絵を しらべる: ばしょを タッチ → 「〜は なにを する ところ?」→「こたえ」で 答え。自分の ペースで すすむ(src/components/manabi/PicQuiz.tsx) */
  | { t: "picquiz"; img: string; w: number; h: number; alt: string; spots: Spot[]; noun?: string }
  /** 写真で さがそう(ミッケ風): はら先生が「〜は どこかな?」→ 写真を タッチ → 見つけたら つぎへ(src/components/manabi/Sagasu.tsx) */
  | { t: "sagasu"; src: string; w: number; h: number; alt: string; items: SagasuItem[] }
  | { t: "fig"; fig: Figure; caption?: string }
  /** たいせつなこと(まとめ) */
  | { t: "key"; text: string }
  /** 問いかけ(答えは 言わない)。道徳・生活など、子どもが 自分で 考える ことに 「ここが たいせつ」で 結論を わたさない(docs/manabi-hensan.md 4.12) */
  | { t: "toi"; text: string }
  /** しき(大きく見せる) */
  | { t: "eq"; text: string }
  /** ふきだし(だれかが はなす) */
  | { t: "say"; who: IllustName | CharacterId; name?: string; text: string; face?: Face }
  /** さわって ためす 図(Webだから できる。lib の PlayW を見る) */
  | { t: "play"; w: PlayW; caption?: string }
  /** おはなし・せつめいの ぶんしょう(よみあげ ボタンつき)。市が書き下ろしたもの */
  | { t: "story"; title?: string; by?: string; lines: string[] }
  /** 大きな もじの カード(おすと よみあげる) */
  | { t: "chars"; chars: string[]; caption?: string }
  /** やってみよう(からだや 手を うごかす かつどう。じゅんばんに) */
  | { t: "try"; steps: string[] }
  /** 図解・説明アニメーション(lib/manabi/diagram.ts) */
  | { t: "diagram"; d: Diagram; caption?: string }
  /**
   * 写真(public/manabi/photo/ に 置く)。数える 問題に 使う ときは、写って いる 数を 人が 数えて 確かめてから 載せる。
   * alt は 写って いる ものを そのまま 書く(答えの 数は 書かない)。w・h は 元の 画像の 大きさ(px)。
   * labels: 字の ない 絵に、サイトで 名前を 重ねる(x・y は ラベルの 中心の %。ふりがな 可。短く)。
   */
  | { t: "photo"; src: string; alt: string; w: number; h: number; caption?: string; labels?: { x: number; y: number; text: string }[] };

/** さわって ためす 図の しゅるい */
export type PlayW =
  /** かけ算: 1つぶんの 数(a)と いくつぶん(b)を ふやしたり へらしたり */
  | { k: "array"; a: number; b: number; max?: number }
  /** 位の ブロック: 100・10・1 を ふやす。1が 10こで 10に まとまる */
  | { k: "place"; start?: number; max?: number }
  /** 分数: いくつに わけるかを えらび、ピースを タッチして 色を ぬる */
  | { k: "frac"; d?: number; shape?: "bar" | "circle" }
  /** ひっ算を 1つずつ すすめて 見る(たし算・ひき算。けたは いくつでも) */
  | { k: "hissan"; a: number; b: number; op: "+" | "-" }
  /** ものさしで 長さを はかる(テープの 長さを かえる) */
  | { k: "measure"; mm?: number }
  /** いくつと いくつ: おなじ 色の n この あいだを タッチして 2つに わける */
  | { k: "split"; n: number }
  /** かくれた 数: n この うち show こ 見えて、のこりは はこの 下。はこを タッチすると 見える */
  | { k: "hide"; n: number; show: number }
  /** あと いくつで 10: 10の わくに ●が n こ。あいた ますを タッチして うめる */
  | { k: "fill"; n: number }
  /** かけ算の ひっ算を 1つずつ(b は 1けた か 2けた) */
  | { k: "mul"; a: number; b: number }
  /** わり算: n こを d 人に 1こずつ くばる(あまりも 見える) */
  | { k: "share"; n: number; d: number; /** くばる ものの 絵(題材が ある とき) */ icon?: IllustName }
  /** 1つずつ くばって くらべる: who に item を 1こずつ。たりない/あまるで 多い・少ないが 分かる(線で むすばない) */
  | { k: "kubaru"; who: IllustName[]; item: IllustName; n: number }
  /** 小数: 0.1Lを ふやして、1Lの ますに ためる */
  | { k: "deci"; max?: number }
  /** 分度器: 角を ひらいて、分度器の めもりで 何度かを よむ */
  | { k: "protractor"; deg?: number }
  /** 円: コンパスの 開きを かえて かく。半径・直径を 見る */
  | { k: "circle" }
  /** くりあがり: a と b → b を わける → うつして 10 → 10と のこり(1つずつ ボタンで) */
  | { k: "make10"; a: number; b: number }
  /** くりさがり: n は 10と ばら → ばらから とれない → 10から とる → のこりを あわせる */
  | { k: "break10"; n: number; minus: number }
  /** なかまに わけて ならべる: ばらばら → ならべる →(dots)○に かえる →(table)ひょうに する。who=1人1まいの こたえカード */
  | { k: "graph"; items: IllustName[]; who?: boolean; dots?: boolean; table?: boolean }
  /** 対称な 図形(6年): sen=2つに おる、ten=180° まわす、jiku=対称の 軸を 1本ずつ かく。shapes は えらべる 形(Taishou.tsx) */
  | { k: "taishou"; mode: "sen" | "ten" | "jiku"; shapes?: ("nitouhen" | "heikou")[] }
  /** ものの 燃え方(6年 理科): kuuki=びんの すき間と 空気の 入れかわり、kitai=燃やす はたらきの ある 気体、sekkai=石灰水、kenchi=気体検知管(Nenshou.tsx) */
  | { k: "nenshou"; mode: "kuuki" | "kitai" | "sekkai" | "kenchi" }
  /** 人の 体(6年 理科): kokyu=息と はい、shouka=食べ物の 通り道、junkan=血液の じゅんかん、zouki=臓器の 場所と はたらき(Karada.tsx) */
  | { k: "karada"; mode: "kokyu" | "shouka" | "junkan" | "zouki" }
  /* ---- 3つの力: お金 ---- */
  /**
   * お店の 図。shiire=しいれて うる 流れを 1つずつ 見る(品物と お金の 向き)、
   * mouke=しいれた ねだんと 売る ねだんを かえると、もうけが 見える
   */
  | { k: "shop"; mode: "shiire" | "mouke"; buy: number; sell: number; item?: string }
  /** かいもの: さいふの お金(money)で、品物を かごに 入れる。のこりが へり、たりない ものは 買えない */
  | { k: "kaimono"; money: number; items: { name: string; icon: IllustName; price: number }[] }
  /** ちょきん: ボタン 1回で per 円 たまる。goal の 品物に とどくと 買える */
  | { k: "chokin"; per: number; goal: { name: string; icon: IllustName; price: number } }
  /** ぎんこうに あずける: start 円を あずけ、1年ごとに 100円に つき rate 円 ふえる(たとえばの 数) */
  | { k: "ginko"; start: number; rate: number; years?: number }
  /** かかる お金: もうけ(gain)から、costs を 1つずつ はらうと のこりが へる */
  | { k: "hiyou"; gain: number; costs: { name: string; yen: number }[] }
  /** ねだんの きまり方: とれた 量と 買いたい 人の 多さを かえると、ねだんが 動く(たとえばの 数) */
  | { k: "nedan"; item: string; icon: IllustName; base: number }
  /** りんごしか ない → とりかえっこを くりかえして パン。お金なら 1かい(おかね・しゃかい) */
  | { k: "koukan" }
  /** 1まいの 100円玉が 店 → はたらく 人 → 店 と まわる */
  | { k: "mawaru" }
  /** 市の 税金を 使い道に 分ける(かぎりが ある) */
  | { k: "yosan"; total?: number }
  /** わりびきと ポイントを 今日 はらう お金で くらべる */
  | { k: "otoku"; price?: number }
  /* ---- 3つの力: じょうほう ---- */
  /**
   * れんしゅうの けんさく画面(JohoPlay.tsx)。words の ことばを タッチして まどに 入れ、「けんさく」で pages から 出す。
   * 出るのは、入れた ことば ぜんぶが tags に ある ページ(広告は 上)。notes は 入れた ことば(words の じゅんに 空白で つなぐ)ごとの はら先生の ひとこと。
   * 本物の インターネットには つながない。ページは 教材の ために 市が 書いた たとえ。
   */
  | { k: "kensaku"; words: string[]; pages: KPage[]; notes?: Record<string, string>; start?: string[] }
  /** あやしい ところ さがし: とどいた メッセージの 文を タッチ。mark が ある 文は あやしい(mark が その わけ) */
  | { k: "ayashii"; from: string; lines: { text: string; mark?: string }[]; /** さがす ものの 名前(ふつうは「あやしいところ」) */ noun?: string; /** ぜんぶ 見つけた ときの ひとこと */ done?: string }
  /** 切りとられた 写真: items の うち from〜to-1 だけを 見せる。「まわりも 見る」で ぜんぶ。cut/full は その ときの ぽこ先生の ひとこと */
  | { k: "kiritori"; items: IllustName[]; from: number; to: number; cut: string; full: string }
  /** 文字だけの ことば: 送る 人の 顔を かえても、受け取る 人に 見えるのは text だけ。more で 言葉を 足せる */
  | { k: "kimochi"; text: string; more?: string }
  /** 消しても のこる: 送る → 画面の 写真 → 広がる → 自分の 画面から 消す */
  | { k: "kopii"; text: string }
  /** 課金: ボタンを おすたびに 1回の ねだんが たまって、合計が 見える */
  | { k: "kakin"; price: number; max: number }
  /** おすすめの しくみ: 見た 動画の なかまが おすすめに ふえる */
  | { k: "osusume" };

/** れんしゅうの けんさく画面の ページ。who=だれの ページか、date=いつ 書いたか、body=ひらくと 読める 文 */
export type KPage = { title: string; site: string; text: string; tags: string[]; ad?: boolean; who?: string; date?: string; body?: string };

export type Exercise = {
  q: string;
  /** 図の かわりに 見せる 写真(fig は まちがえた ときの たすけに 出る) */
  photo?: { src: string; w: number; h: number; alt: string };
  /** こたえ(数字は半角。choices があるときは choices の中の1つ) */
  a: string;
  fig?: Figure;
  choices?: string[];
  /** こたえが 1つで ない とい(どれを えらんでも よい。どうとく など) */
  open?: boolean;
  /** だんかい。1=図を見れば わかる、2=図が すこし、3=かずだけ(まちがえたら 図が出る) */
  lv?: 1 | 2 | 3;
  /** まちがえた ときの ヒント(なければ 図に あわせた ヒントを出す) */
  hint?: string;
  /** まちがえた ときに 出す たすけの図(なければ しきから つくる) */
  help?: Figure;
  /** こたえを 見た ときの かんがえかた */
  why?: string;
  /**
   * ぱっと見: 図を すこしの あいだ(約1.5秒)だけ 見せて かくす。まとまり(5・10・たば)で 見る 力を はかる 問いで、
   * 1つずつ 数える ひまを あたえない。「もういちど みる」で また 見られる(つまずいた 子は 数えて よい)。
   */
  flash?: boolean;
  /** せいかいの あとに 出す 図(こたえを 図で 見せる。くばった あと・そろえた あと・かくれた ●が 出た あと など) */
  after?: Figure;
  /** せいかいの あとの 1行(やって みた あとに ことばに する)。open の 問いでは、えらんだ あとに 見せる「ほかの 見方」 */
  then?: string;
};

/** ステップ: 1つの ことだけを まなび、すぐ 1もん たしかめる */
export type Step = {
  title: string;
  body: Block[];
  check?: Exercise;
  /** check の あとに 1もんずつ 出す 例題(1もんだけで 終わらせない。4〜5もんが めやす) */
  more?: Exercise[];
};

/** 教える人へ(先生・おうちのかた)。だれが教えても 同じ順で すすめられるように */
export type Teach = {
  /** すすめかた(声かけの台本)。じゅんばんに */
  flow: string[];
  /** つまずき → 手だて */
  stuck: [string, string][];
};

/** よりどころ(教材づくりで参考にした研究・公的資料)。大人向けに出典を示す */
export type Ref = {
  /** 著者・発行者 */
  by: string;
  /** 資料名(年) */
  title: string;
  url?: string;
  /** この単元の どこに どう生かしたか */
  use: string;
};

/** あそんで まなぶ(ミニゲーム) */
export type Game =
  | { kind: "make10" }
  /** かずの すごろく(1年。数が まっすぐ ならぶ ばんを、いまの ますから かぞえて すすむ) */
  | { kind: "sugoroku"; max: 10 | 20 }
  /** つみき ぴったん(1年。はたに とどく つみきを えらぶ = いくつと いくつ) */
  | { kind: "tsumiki" }
  /** のっぴー バス(1年。のる・おりるを 見て いま なんにん = たしざん・ひきざん・3つの かず) */
  | { kind: "bus"; mode: "tasu" | "hiku" | "mix" }
  /** 10 そろえ(1年。あわせて 10の 2まいを えらぶ = くりあがり・くりさがりの もと) */
  | { kind: "juu" }
  /** ぱっと カード(1年。10の たばと ばらを ぱっと 見て いくつ) */
  | { kind: "patto"; max: 20 | 100 }
  /** ながさ くらべ(1年。はしを そろえて いちばん ながい テープ) */
  | { kind: "nagasa" }
  /** かたち パズル(1年。さんかくの いろいたで かげを うめる) */
  | { kind: "katachi" }
  /** とけい あわせ(1年。ながい はりを まわすと みじかい はりも すすむ) */
  | { kind: "tokei"; minutes: boolean }
  /** 1年の ミニゲーム その4(なんばんめ・せいり・かさ・ひろさ・かたちあそび・ずを つかって) */
  | { kind: "narabu" }
  | { kind: "wake" }
  | { kind: "mizu" }
  | { kind: "hirosa" }
  | { kind: "tower" }
  | { kind: "narande" }
  /** 1年の まとめ(いままでの ゲームを まぜて 1かいずつ) */
  | { kind: "kazumix" }
  /** ことばで あそぼう の 1つ(1年こくご。src/components/manabi/Yomu.tsx) */
  | { kind: "yomu"; id: "pun" | "kakure" | "shiri" | "oto" | "mimi" | "kugiru" }
  | { kind: "clock"; minutes: boolean }
  | { kind: "shop"; max: number }
  /** じゅんばんに ならべる(もじで ことばを つくる・そだつ じゅんばん など) */
  | { kind: "order"; rounds: { prompt: string; items: string[]; icon?: IllustName; /** まぎらわしい カード(わ・お など)。えらぶと まちがい */ extra?: string[] }[] }
  /** なかまわけ */
  | { kind: "sort"; prompt: string; groups: string[]; items: { label: string; icon?: IllustName; g: number }[] }
  /** リズムを きいて たたく */
  | { kind: "rhythm"; patterns: string[] }
  /** けんばんで ドレミ */
  | { kind: "keys"; tunes: { title: string; notes: string }[] }
  /** いろを まぜる */
  | { kind: "mix" }
  /** もようを つくる(こたえは ない) */
  | { kind: "pattern" }
  /** うごきカード(タイマーつき) */
  | { kind: "moves"; cards: { icon: IllustName; text: string; sec: number }[] }
  /** ながれて くる おんぷを たたく リズムゲーム(1しょうせつ = "ta tt ta un" のように 4つ) */
  | { kind: "beatgame"; songs: { title: string; bpm: number; bars: string[] }[] }
  /** うごきの コーチ(みる → コツ → やってみよう → ふりかえり) */
  | { kind: "coach"; motion: Motion; title: string; tips: { text: string; why?: string; focus?: "eyes" | "arms" | "knee" | "foot" | "goal"; hi?: ("arms" | "legs" | "head" | "body" | "eyes")[] }[]; sec: number; safety?: string };

/** なぞの 絵(NazoZu.tsx)。sara = 同じ数ずつ のった おさら n まいと、ふえた 1まい */
export type NazoZu = { k: "sara"; per: number; n: number; /** n まいの ときの ぜんぶ(絵の 下に 出す) */ total: number }
  /** れんしゅうと 同じ 図(Figure)を そのまま なぞの 絵に つかう */
  | { k: "fig"; fig: Figure; /** 絵だけでは 決まらない 手がかり(「ぜんぶで 5」など)を 絵の 下に 出す */ note?: string;
      /** ぱっと見(Flash.tsx)。まとまりで 見る 力を はかる なぞは、数える ひまを 与えない */ flash?: boolean }
  /** 図を ならべる(時こく 2つ など) */
  | { k: "figs"; figs: Figure[]; note?: string }
  /** しきだけ(計算の くふう など、図より しきが 主役の なぞ) */
  | { k: "shiki"; text: string };
export type Nazo = {
  zu: NazoZu;
  /** 裏の 定義: この 絵が 何を 説明して いるか(画面には 出さない) */
  imi: string;
  /** なぞの 1行(15字ほどまで) */
  line: string;
  /** よそうの えらびもの(数や 短い ことば) */
  choices: string[];
  /** こたえ(choices の 1つ) */
  seikai: string;
  /** こたえの あとに 出す 図(単元で 身に つけた 見方で 答えが 見える 図。1対1に ならべる など) */
  after?: Figure;
  /** こたえの しき(大きく 出す) */
  shiki?: string;
  /** こたえの 1行 */
  kotae: string;
};

export type Unit = {
  slug: string;
  /** まとめた 教科(matome.ts)の 単元の、元の 教科の key(ongaku など)。みちを 教科ごとに 分ける ときに 使う */
  kara?: string;
  /** 3つの力: 何年生ごろから(目安。文の書き方=分かち書きや ふりがなの 出し方も これに 合わせる) */
  meyasu?: number;
  no: number;
  /** 教科の 名前としての 題(検索・パンくず・大人向け)。例: 「面積」 */
  title: string;
  /**
   * 子どもに 見せる 問い。「なんでかな」と 思える 形で、答えを 先に 言わない(道徳は 答えを 決めつけない)。
   * 道・単元の 見出し・つぎへ・カードに 出す。title が もう 問いなら いらない。docs/manabi-hensan.md 4.10
   */
  toi?: string;
  /** 1学期・2学期・3学期 */
  term: 1 | 2 | 3;
  /** 授業時数のめやす(単位時間) */
  hours: number;
  /** 学習指導要領の内容(コード) */
  cs: string[];
  /** ねらい(大人向け) */
  aim: string;
  /** かんがえよう(導入) */
  intro: Block[];
  /** まなぶ・しらべる(説明)。見出しは Course.labels.learn */
  learn: Block[];
  /** れんしゅう */
  practice: Exercise[];
  /** おうちのかたへ */
  home: string;
  /** くらしとつながる(家で やって みる こと) */
  kurashi?: string;
  /**
   * まなぶ わけ(まとめの すぐ後)。この 単元で わかった ことが、くらしや 社会の どこで つかわれて いるか(場面 3つ)と、
   * 人が なぜ それを 大切に して きたか・どこが おもしろいか(なかまの ひとこと 1つ)。新しい ことばは 出さない。
   */
  wake?: { scenes: { icon: IllustName; text: string; photo?: string }[]; wow: string; who?: "harasensei" | "hinopon" | "noppy" | "pokosensei"; photo?: { src: string; w: number; h: number; alt: string } };
  /** なぜ?を かんがえよう(答えが一つでない問い。丸暗記にしないため) */
  think?: string[];
  /**
   * 単元の 入口の なぞ(学年の ない みちの 設計案 4.6・4.11)。はじめに 絵と 1行で 出して よそうさせ、さいごに もう一度 こたえる。
   * 文は すくなく: 絵が 言って いる ことを 文で くり返さない。imi は 裏の 定義(読み上げ・点検・作り手用で、画面には 出さない)。
   */
  nazo?: Nazo;
  /** あそんで まなぶ */
  /** main: ゲームが 単元の なかみ(なぞ → あそぶ → まとめ・たしかめ。koma.ts gameMainOf) */
  game?: { title: string; game: Game; main?: true };
  /** すこしずつ やってみよう(ステップ) */
  steps?: Step[];
  /** ステップの はじめに 出す 絵・ひとこと(なかまが 案内する) */
  stepsLead?: Block[];
  /** 教える人へ */
  teach?: Teach;
  /** よりどころ(参考にした研究・資料) */
  refs?: Ref[];
};

export type Course = {
  slug: string;
  /** 教科の色・アイコンの名前(sansu, kokugo …) */
  key: "sansu" | "kokugo" | "seikatsu" | "ongaku" | "zuko" | "taiiku" | "doutoku" | "shakai" | "rika" | "gaikoku" | "katei" | "okane" | "joho";
  /**
   * 市独自の 上乗せ(3つの力)の 教科。学年ページでは 教科の 下の「3つの ちから」に 出す。
   * cs には 指導要領の 内容ではなく「単元表の 概念」と「土台の 教科の 内容」を 書く(docs/manabi-3chikara.md)。
   */
  extra?: true;
  /** トップの ひとこと(子ども向け) */
  lead: string;
  /** 指導要領の どこに対応するか(大人向け。例: 算数 第1学年) */
  csTitle: string;
  /** 単元ページの見出しを 教科に あわせて かえる(なければ さんすうと おなじ) */
  labels?: { intro?: string; learn?: string; practice?: string };
  grade: number;
  subject: string;
  /** ひらがなの教科名 */
  subjectKana: string;
  /** 年間の標準授業時数 */
  standardHours: number;
  /** 学習指導要領のコード → 内容 */
  cs: Record<string, string>;
  units: Unit[];
  /** 体験で 学ぶので このサイトでは 閉じた 単元(taiken.ts)。指導要領との 対応表と ばめんの タグだけに 使う */
  closedUnits?: Unit[];
};

/* ---- ばめん(生活の 場面。docs/manabi-hensan.md 4.7) ---- */

/** コマの 役: であう=まだ 習って いない(単元へ 行く)/つかう=習った ことを 使う/えらぶ=答えが 1つで ない 判断 */
export type Yaku = "deau" | "tsukau" | "erabu";

/** えらぶ コマ。どれを えらんでも 先へ 進める。えらぶと、その あとの ようすが 出る */
export type Erabu = { q: string; options: { label: string; after: Block[] }[] };

export type Koma = {
  title: string;
  body: Block[];
  yaku: Yaku;
  /** 教科タグ。「教科の slug:指導要領コード」(例: sansu1:A2a) */
  tags: string[];
  /** 力の タグ(lib/manabi/bamen.ts の CHIKARA) */
  chikara?: string[];
  /** 深める 先の 単元(例: sansu1/hikizan-1)。つかう=その 単元で 習った、であう=ここから その 単元へ 行く */
  units: string[];
  /** たしかめ(つかう コマ) */
  check?: Exercise;
  /** えらぶ コマの 問い */
  erabu?: Erabu;
};

export type Bamen = {
  slug: string;
  /** 題(ふりがなを 出せない 所にも 出すので ひらがな) */
  title: string;
  grade: number;
  /** 物語の 中の 時期 */
  term: 1 | 2 | 3;
  /** きせつの ひとこと(カードに 出す) */
  kisetsu: string;
  /** この 場面の「どう する?」 */
  toi: string;
  icon: IllustName;
  koma: Koma[];
  /** ふりかえり(さいごに 1〜2文) */
  matome: Block[];
  /** おうちの かた・先生へ */
  home: string;
  aim: string;
  refs?: Ref[];
};
