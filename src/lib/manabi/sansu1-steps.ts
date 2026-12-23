import type { Exercise, Step, Teach } from "./types";

/*
 * 1ねん さんすう: ステップと 教える人へ
 *
 * ねらい
 *   1. 「かんたんに わかる」を 1つずつ つみあげる。1ステップ = 1つの ことだけ。
 *      まだ ならって いない ことば(たとえば ひきざん)を つかわないと とけない もんだいは 出さない。
 *   2. 図 → かずの せん → かずだけ の じゅんに、図を すこしずつ へらす。
 *   3. 教える人の うでに よらない。すすめかた(声かけの台本)と、つまずき → 手だて を 単元ごとに 書く。
 *      画面の ヒントと たすけの図も 同じ考えで 出る(src/lib/manabi/scaffold.ts)。
 */

const q = (q: string, a: string | number, more: Partial<Exercise> = {}): Exercise => ({ q, a: String(a), ...more });
const ch = (question: string, a: string, choices: string[], more: Partial<Exercise> = {}): Exercise => ({ q: question, a, choices, ...more });

export const STEPS: Record<string, { steps: Step[]; teach: Teach }> = {
  "kazu-10": {
    steps: [
      {
        title: "1つずつ くばって くらべる",
        body: [
          { t: "photo", src: "/manabi/photo/inu-ringo.webp", alt: "しばふに 子いぬが 4ひき。ぬのの 上に りんごが 3こ", w: 1400, h: 1050 },
          { t: "say", who: "harasensei", text: "いぬに りんごを 1こずつ くばって みよう。" },
          { t: "play", w: { k: "kubaru", who: ["dog", "dog", "dog", "dog"], item: "apple", n: 3 } },
        ],
        check: ch("多{おお}い ほうを タッチしよう", "さかな", ["ねこ", "さかな"], { fig: { k: "match", top: 3, bottom: 5, topIcons: ["cat"], bottomIcons: ["fish"] }, hint: "くみに なれない ものが いる ほうが 多{おお}いよ。", then: "くみに なれない さかなが いた。だから さかなが 多{おお}い。かぞえなくても わかるね。" }),
        more: [
          ch("多{おお}い ほうを タッチしよう", "うさぎ", ["うさぎ", "はっぱ"], { fig: { k: "match", top: 4, bottom: 2, topIcons: ["rabbit"], bottomIcons: ["leaf"] }, hint: "くみに なれない ものが いる ほうが 多{おお}いよ。" }),
          ch("多{おお}い ほうを タッチしよう", "どんぐり", ["くま", "どんぐり"], { fig: { k: "match", top: 1, bottom: 4, topIcons: ["bear"], bottomIcons: ["donguri"] }, hint: "くみに なれない ものが いる ほうが 多{おお}いよ。" }),
          ch("多{おお}い ほうを タッチしよう", "いぬ", ["いぬ", "ボール"], { fig: { k: "match", top: 6, bottom: 5, topIcons: ["dog"], bottomIcons: ["ball"] }, hint: "くみに なれない ものが いる ほうが 多{おお}いよ。" }),
        ],
      },
      {
        title: "タッチして かぞえる",
        body: [
          { t: "say", who: "harasensei", text: "1つずつ タッチしながら かぞえよう。" },
          { t: "photocount", src: "/manabi/photo/ball.webp", w: 1400, h: 1050, alt: "ゆかに あか・あお・きいろの ボールが ころがって いる", groups: [
            { name: "あかい ボール", unit: "こ", verb: "ある", spots: [{ x: 17.4, y: 34 }, { x: 29.3, y: 49 }, { x: 18.6, y: 71 }, { x: 83.5, y: 68.3 }] },
            { name: "あおい ボール", unit: "こ", verb: "ある", spots: [{ x: 40.9, y: 27.9 }, { x: 86.1, y: 41.9 }, { x: 42.5, y: 64.5 }] },
            { name: "きいろい ボール", unit: "こ", verb: "ある", spots: [{ x: 77.3, y: 22.9 }, { x: 62.5, y: 32 }, { x: 50.9, y: 44.2 }, { x: 68.5, y: 52.5 }, { x: 62.4, y: 77.5 }] },
          ] },
        ],
        check: q("りんごは いくつ?", 6, { fig: { k: "groups", parts: [6], icons: ["apple"] }, hint: "1、2、3…と 1つずつ かぞえよう。" }),
        more: [
          q("どんぐりは いくつ?", 8, { fig: { k: "groups", parts: [8], icons: ["donguri"] } }),
          q("●は いくつ?", 9, { fig: { k: "dots", n: 9 } }),
          q("さかなは いくつ?", 7, { fig: { k: "groups", parts: [7], icons: ["fish"] } }),
        ],
      },
      {
        title: "5の まとまりで ぱっと みる",
        body: [
          { t: "photo", src: "/manabi/photo/waku-ringo6.webp", w: 1094, h: 539, alt: "ますが 10こ ある はこに、りんごが 上{うえ}の だんに 5こ、下{した}の だんに 1こ" },
          { t: "say", who: "harasensei", text: "上{うえ}の だんは、5こで いっぱい。" },
          { t: "fig", fig: { k: "tenframe", n: 5 } },
        ],
        check: q("ぱっと 見{み}て、ぜんぶで いくつ?", 7, { fig: { k: "tenframe", n: 7 }, flash: true, hint: "上{うえ}の だんは 5こ。下{した}の だんは いくつかな。", then: "上{うえ}が 5、下{した}が 2。5と 2で 7。かぞえなくても わかったね。" }),
        more: [
          q("ぱっと 見{み}て、ぜんぶで いくつ?", 6, { fig: { k: "tenframe", n: 6 }, flash: true, hint: "上{うえ}の だんは 5こ。下{した}の だんは いくつかな。" }),
          q("ぱっと 見{み}て、ぜんぶで いくつ?", 9, { fig: { k: "tenframe", n: 9 }, flash: true, hint: "上{うえ}の だんは 5こ。下{した}の だんは いくつかな。" }),
          q("ぱっと 見{み}て、ぜんぶで いくつ?", 4, { fig: { k: "tenframe", n: 4 }, flash: true, hint: "上{うえ}の だんの 5こから、1つ たりないね。" }),
          q("ぱっと 見{み}て、ぜんぶで いくつ?", 8, { fig: { k: "tenframe", n: 8 }, flash: true, hint: "上{うえ}の だんは 5こ。下{した}の だんは いくつかな。" }),
        ],
      },
      {
        title: "いっぱいの 10、からっぽの 0",
        body: [
          { t: "say", who: "harasensei", text: "わくが いっぱいの ときと、からっぽの ときも かずで いえるよ。" },
        ],
        check: q("ぱっと 見{み}て、ぜんぶで いくつ?", 10, { fig: { k: "tenframe", n: 10 }, flash: true, then: "わくが いっぱいで 10(じゅう)。" }),
        more: [
          q("●は いくつ?", 0, { fig: { k: "tenframe", n: 0 }, hint: "1こも ない ことを あらわす 数{かず}が あるよ。", then: "1こも ない ときは 0(れい)。" }),
        ],
      },
    ],
    teach: {
      flow: [
        "数字はまだ使わず、ものを1つずつくばらせます。「もらえないものがいるね」と子ども自身に気づかせます。",
        "数えるときは、指で1つずつ触りながら声に出させます(指と声をそろえる)。",
        "最後に言った数が「ぜんぶでいくつ」になることを、「ぜんぶでいくつだった?」ともう一度聞いて確かめます。",
        "10のわくで「5と2で7」のように、5のまとまりで見る経験をさせます。数えずに分かる気持ちよさが大切です。",
      ],
      stuck: [
        ["同じものを2回数える・飛ばす", "数えたおはじきを横へずらしながら数えさせます。"],
        ["最後の数が「いくつ」なのか分からない", "数え終わったら「ぜんぶでいくつ?」と聞き、最後の数をもう一度言わせます。"],
        ["数字を鏡文字で書く", "この時期にはよくあります。責めずに、見本を横に置いて書かせます。"],
      ],
    },
  },

  nanbanme: {
    steps: [
      {
        title: "まえは どっち?",
        body: [
          { t: "say", who: "harasensei", text: "「まえ」の やじるしを 見{み}て みよう。やじるしが ある ほうが 前{まえ}だよ。" },
          { t: "fig", fig: { k: "row", items: ["dog", "cat", "rabbit", "bear", "panda"], front: "left" }, caption: "いぬが 一番{いちばん} 前{まえ}" },
          { t: "say", who: "harasensei", text: "れつに よって、前{まえ}は 右{みぎ}に なる ことも あるよ。" },
          { t: "fig", fig: { k: "row", items: ["dog", "cat", "rabbit", "bear", "panda"], front: "right" }, caption: "こんどは 右{みぎ}が 前{まえ}。いぬが 一番{いちばん} 前{まえ}" },
        ],
        check: ch("一番{いちばん} 前{まえ}を タッチしよう", "パンダ", ["いぬ", "パンダ"], { fig: { k: "row", items: ["panda", "bear", "rabbit", "cat", "dog"], front: "right" }, hint: "「まえ」の やじるしの すぐ となりが 一番{いちばん} 前{まえ}だよ。" }),
        more: [
          ch("一番{いちばん} 前{まえ}を タッチしよう", "くま", ["くま", "うさぎ"], { fig: { k: "row", items: ["bear", "cat", "dog", "rabbit"], front: "left" }, hint: "「まえ」の やじるしの すぐ となりが 一番{いちばん} 前{まえ}だよ。" }),
          ch("一番{いちばん} 後{うし}ろを タッチしよう", "ねこ", ["ねこ", "いぬ"], { fig: { k: "row", items: ["dog", "rabbit", "panda", "cat"], front: "right" }, hint: "「まえ」の やじるしから 一番{いちばん} とおいのが 後{うし}ろだよ。" }),
          ch("一番{いちばん} 前{まえ}を タッチしよう", "うさぎ", ["うさぎ", "パンダ"], { fig: { k: "row", items: ["rabbit", "dog", "bear", "panda"], front: "right" } }),
        ],
      },
      {
        title: "「なんばんめ」は 1つだけ",
        body: [
          { t: "say", who: "harasensei", text: "前{まえ}から 3ばんめの どうぶつを 見{み}て みよう。" },
          { t: "fig", fig: { k: "row", items: ["dog", "cat", "rabbit", "bear", "panda"], mark: [2], front: "left" }, caption: "前{まえ}から 3ばんめ" },
          { t: "key", text: "「3ばんめ」は、3つめの 1ぴきだけ。" },
        ],
        check: ch("前{まえ}から 2ばんめを タッチしよう", "ねこ", ["いぬ", "ねこ", "うさぎ"], { fig: { k: "row", items: ["dog", "cat", "rabbit", "bear", "panda"], front: "left" } }),
        more: [
          ch("前{まえ}から 3ばんめを タッチしよう", "うさぎ", ["ねこ", "うさぎ", "くま"], { fig: { k: "row", items: ["dog", "cat", "rabbit", "bear", "panda"], front: "right" } }),
          ch("前{まえ}から 4ばんめを タッチしよう", "パンダ", ["くま", "パンダ", "ぶた"], { fig: { k: "row", items: ["cat", "bear", "dog", "panda", "pig"], front: "left" } }),
          ch("前{まえ}から 1ばんめを タッチしよう", "ぶた", ["ぶた", "いぬ"], { fig: { k: "row", items: ["pig", "rabbit", "cat", "dog"], front: "right" } }),
        ],
      },
      {
        title: "「いくつ」は ぜんぶ",
        body: [
          { t: "say", who: "harasensei", text: "こんどは「3だい」。くるまは「1だい、2だい」と かぞえるよ。" },
          { t: "fig", fig: { k: "row", items: ["car", "car", "car", "car", "car"], mark: [0, 1, 2], front: "left" }, caption: "前{まえ}から 3だい" },
        ],
        check: q("色{いろ}の ついた くるまは なんだい?", 2, { fig: { k: "row", items: ["car", "car", "car", "car", "car"], mark: [0, 1], front: "left" } }),
        more: [
          // 「3だい」と「3ばんめ」: 同じ 3でも さす ものが ちがう。色を ぬった 絵を 見て 数で こたえる(ことばを えらばせない)
          q("色{いろ}の ついた くるまは なんだい?", 3, { fig: { k: "row", items: ["car", "car", "car", "car", "car"], mark: [0, 1, 2], front: "left" }, then: "前{まえ}から 3だい。ぜんぶで 3だい。" }),
          q("色{いろ}の ついた くるまは、前{まえ}から なんばんめ?", 3, { fig: { k: "row", items: ["car", "car", "car", "car", "car"], mark: [2], front: "left" }, then: "前{まえ}から 3ばんめ。色{いろ}は 1だいだけ。おなじ 3でも、さす ものが ちがうね。" }),
          q("色{いろ}の ついた くるまは なんだい?", 4, { fig: { k: "row", items: ["car", "car", "car", "car", "car"], mark: [0, 1, 2, 3], front: "right" } }),
          q("色{いろ}の ついた くるまは、前{まえ}から なんばんめ?", 2, { fig: { k: "row", items: ["car", "car", "car", "car", "car"], mark: [1], front: "right" } }),
        ],
      },
      {
        title: "うしろから かぞえる",
        body: [
          { t: "say", who: "harasensei", text: "後{うし}ろから かぞえる ときは、「まえ」の やじるしと はんたいの はしから 1、2、3。" },
          { t: "fig", fig: { k: "row", items: ["dog", "cat", "rabbit", "bear", "panda"], mark: [3], front: "left" }, caption: "後{うし}ろから 2ばんめは くま" },
        ],
        check: ch("後{うし}ろから 3ばんめを タッチしよう", "ねこ", ["ねこ", "くま", "うさぎ"], { fig: { k: "row", items: ["pig", "dog", "cat", "rabbit", "bear"], front: "left" }, hint: "「まえ」と はんたいの はしが 後{うし}ろの 1ばんめ。1、2、3 と かぞえよう。" }),
        more: [
          ch("後{うし}ろから 1ばんめを タッチしよう", "いぬ", ["いぬ", "パンダ"], { fig: { k: "row", items: ["panda", "bear", "rabbit", "cat", "dog"], front: "right" }, hint: "「まえ」と はんたいの はしが 後{うし}ろの 1ばんめ。" }),
          ch("後{うし}ろから 2ばんめを タッチしよう", "くま", ["くま", "ねこ", "パンダ"], { fig: { k: "row", items: ["dog", "cat", "rabbit", "bear", "panda"], front: "right" }, hint: "「まえ」と はんたいの はしが 後{うし}ろの 1ばんめ。" }),
          ch("後{うし}ろから 2ばんめを タッチしよう", "ねこ", ["ねこ", "いぬ", "ぶた"], { fig: { k: "row", items: ["pig", "dog", "cat", "rabbit"], front: "left" } }),
        ],
      },
      {
        title: "すぐ まえ・すぐ うしろ",
        body: [
          { t: "say", who: "harasensei", text: "となりに いる なかまは、「すぐ 前{まえ}」「すぐ 後{うし}ろ」で 言{い}えるよ。「まえ」の やじるしの ほうに いるのが すぐ 前{まえ}。" },
          { t: "fig", fig: { k: "row", items: ["dog", "cat", "rabbit", "bear", "panda"], mark: [2], front: "left" }, caption: "くまの すぐ 前{まえ}は うさぎ" },
        ],
        check: ch("ねこの すぐ 前{まえ}を タッチしよう", "いぬ", ["いぬ", "うさぎ", "くま"], { fig: { k: "row", items: ["dog", "cat", "rabbit", "bear", "panda"], front: "left" }, hint: "「まえ」の やじるしの ほうへ 1つ すすんだ ところ。" }),
        more: [
          ch("くまの すぐ 前{まえ}を タッチしよう", "うさぎ", ["うさぎ", "パンダ", "ねこ"], { fig: { k: "row", items: ["dog", "cat", "rabbit", "bear", "panda"], front: "right" }, hint: "「まえ」の やじるしの ほうへ 1つ すすんだ ところ。" }),
          ch("くまの すぐ 後{うし}ろを タッチしよう", "パンダ", ["パンダ", "うさぎ", "いぬ"], { fig: { k: "row", items: ["dog", "cat", "rabbit", "bear", "panda"], front: "left" } }),
          ch("ねこの すぐ 前{まえ}を タッチしよう", "うさぎ", ["うさぎ", "いぬ", "ぶた"], { fig: { k: "row", items: ["pig", "rabbit", "cat", "dog"], front: "right" } }),
          ch("いぬの すぐ 後{うし}ろを タッチしよう", "ぶた", ["ぶた", "ねこ", "くま"], { fig: { k: "row", items: ["cat", "dog", "pig", "bear"], front: "left" } }),
        ],
      },
      {
        title: "きみから 見て 右・左",
        body: [
          { t: "say", who: "harasensei", text: "まず、きみの 右手{みぎて}を あげて みよう。" },
          { t: "say", who: "harasensei", text: "つぎは、ともだちや おうちの 人{ひと}と かおを 見{み}あって、ふたりで 右手{みぎて}を あげて みよう。" },
          { t: "diagram", d: { k: "e", id: "s1-nanbanme-mukai" }, caption: "ともだちの 右手{みぎて}は、きみから 見{み}ると 左{ひだり}がわ" },
          { t: "say", who: "harasensei", text: "むかいあうと、あいての 右手{みぎて}は、きみの 左{ひだり}がわに 見{み}えるよ。だから ここでは、いつも「きみから 見{み}て」で きくよ。" },
          { t: "fig", fig: { k: "row", items: ["dog", "cat", "rabbit", "bear", "panda"], mark: [0] }, caption: "きみから 見{み}て 一番{いちばん} 左{ひだり}は いぬ" },
        ],
        check: ch("きみから 見{み}て 一番{いちばん} 右{みぎ}を タッチしよう", "パンダ", ["パンダ", "いぬ", "うさぎ"], { fig: { k: "row", items: ["dog", "cat", "rabbit", "bear", "panda"] }, hint: "きみの 右手{みぎて}の ほうだよ。" }),
        more: [
          ch("きみから 見{み}て 一番{いちばん} 左{ひだり}を タッチしよう", "ぶた", ["ぶた", "くま", "ねこ"], { fig: { k: "row", items: ["pig", "cat", "bear"] } }),
          ch("きみから 見{み}て 一番{いちばん} 右{みぎ}を タッチしよう", "うさぎ", ["うさぎ", "いぬ", "パンダ"], { fig: { k: "row", items: ["panda", "dog", "rabbit"] } }),
          ch("きみから 見{み}て 一番{いちばん} 左{ひだり}を タッチしよう", "ねこ", ["ねこ", "いぬ", "くま"], { fig: { k: "row", items: ["cat", "bear", "dog", "pig"] } }),
        ],
      },
    ],
    teach: {
      flow: [
        "最初に「どちらが前か」を、絵の「まえ」の矢印で確かめます。前は左とは限りません。問題ごとに左右を変え、並びの向きを読み取ること自体を練習します(実際の行列も、向きで前が変わります)。",
        "「3ばんめ」は1つだけ、「3ひき」はぜんぶ、を色の付き方で見比べさせます。",
        "実際に家族や人形を並べて「前から2番目は?」「前から2人は?」とクイズにします。",
        "「うしろから」で、向きを変えると番号が変わることを確かめます。",
        "となりは「すぐ前・すぐ後ろ」で問います。「くまのすぐ左」は、見る人から見た左か、くまから見た左かで答えが変わるので使いません。",
        "左右は最後に別の段で、「きみから見て」と視点をはっきりさせて扱います。",
      ],
      stuck: [
        ["「なんばんめ」と「いくつ」が混ざる", "「〜ばんめ」は1つだけ指さす、「〜こ」は手で囲む、と動作を分けます。"],
        ["左右が分からない", "お箸を持つ手など、本人の目印を1つ決めます。この時期は迷って当然です。"],
      ],
    },
  },

  "ikutsu-to-ikutsu": {
    steps: [
      {
        title: "はこの 中は いくつ?",
        body: [
          { t: "say", who: "noppy", face: "think", text: "ぜんぶで 6こ。でも 4こしか 見{み}えないよ。" },
          { t: "say", who: "harasensei", text: "のこりは はこの 中{なか}。はこを あけて みよう。" },
          { t: "play", w: { k: "hide", n: 6, show: 4 } },
        ],
        check: q("ぜんぶで 5こ。はこの 中{なか}は いくつ?", 2, { fig: { k: "parts", n: 5, show: 3, cover: true }, hint: "3の つぎから、5まで ゆびを おって かぞえよう。", after: { k: "groups", parts: [3, 2] }, then: "5は 3と 2。" }),
        more: [
          q("ぜんぶで 6こ。はこの 中{なか}は いくつ?", 4, { fig: { k: "parts", n: 6, show: 2, cover: true }, hint: "2の つぎから、6まで ゆびを おって かぞえよう。", after: { k: "groups", parts: [2, 4] }, then: "6は 2と 4。" }),
          q("ぜんぶで 7こ。はこの 中{なか}は いくつ?", 3, { fig: { k: "parts", n: 7, show: 4, cover: true }, hint: "4の つぎから、7まで ゆびを おって かぞえよう。", after: { k: "groups", parts: [4, 3] }, then: "7は 4と 3。" }),
          q("ぜんぶで 8こ。はこの 中{なか}は いくつ?", 1, { fig: { k: "parts", n: 8, show: 7, cover: true }, hint: "7の つぎから、8まで ゆびを おって かぞえよう。", after: { k: "groups", parts: [7, 1] }, then: "8は 7と 1。" }),
          q("ぜんぶで 9こ。はこの 中{なか}は いくつ?", 5, { fig: { k: "parts", n: 9, show: 4, cover: true }, hint: "4の つぎから、9まで ゆびを おって かぞえよう。", after: { k: "groups", parts: [4, 5] }, then: "9は 4と 5。" }),
        ],
      },
      {
        title: "あと いくつで 10?",
        body: [
          { t: "say", who: "harasensei", text: "あいて いる ますを おして、わくを いっぱいに しよう。" },
          { t: "play", w: { k: "fill", n: 7 } },
        ],
        check: q("ぱっと 見{み}て。あと いくつで 10?", 4, { fig: { k: "tenframe", n: 6 }, flash: true, hint: "あいて いる ますを かぞえよう。", then: "6と 4で 10。" }),
        more: [
          q("ぱっと 見{み}て。あと いくつで 10?", 2, { fig: { k: "tenframe", n: 8 }, flash: true, hint: "あいて いる ますを かぞえよう。", then: "8と 2で 10。" }),
          q("ぱっと 見{み}て。あと いくつで 10?", 5, { fig: { k: "tenframe", n: 5 }, flash: true, hint: "上{うえ}の だんが いっぱい。下{した}の だんは ぜんぶ あいて いるね。", then: "5と 5で 10。" }),
          q("ぱっと 見{み}て。あと いくつで 10?", 1, { fig: { k: "tenframe", n: 9 }, flash: true, hint: "あいて いる ますを かぞえよう。", then: "9と 1で 10。" }),
          q("ぱっと 見{み}て。あと いくつで 10?", 3, { fig: { k: "tenframe", n: 7 }, flash: true, hint: "あいて いる ますを かぞえよう。", then: "7と 3で 10。" }),
        ],
      },
      {
        title: "ずを みないで",
        body: [
          { t: "say", who: "harasensei", text: "こんどは ずなし。こまったら ゆびを つかって いいよ。" },
        ],
        check: q("●が 3こ。あと いくつで 10こ?", 7, { hint: "10の わくを あたまに うかべて、あいて いる ますを 数{かぞ}えよう。", help: { k: "tenframe", n: 3, focus: "empty" } }),
        more: [
          q("●が 6こ。あと いくつで 10こ?", 4, { help: { k: "tenframe", n: 6, focus: "empty" } }),
          q("●が 2こ。あと いくつで 10こ?", 8, { help: { k: "tenframe", n: 2, focus: "empty" } }),
          q("●が 4こ。あと いくつで 10こ?", 6, { help: { k: "tenframe", n: 4, focus: "empty" } }),
        ],
      },
    ],
    teach: {
      flow: [
        "「わける」より先に「あわせる」から始めます。おはじき5こを2色で並べ、「2と3で5」と言わせます。",
        "次に5こを手で隠し、片手だけ開いて「こっちは3こ。かくれているのは?」と当てっこをします。ひき算の言葉(のこり・ひく)はまだ使いません。",
        "画面では、かくれている分を、箱で囲んだ赤い●で表します。指でさして数えれば答えが出ることを確かめます。",
        "10のわくは「8と2で10」(あわせる)を先に、次に「8こあるよ。あと何こで10こ?」(あいているますを数える)の順で扱います。「10は8といくつ」という言い方は使いません。暗記を急がず、わくを見れば分かる状態をつくります。",
        "最後に図なしで。止まったら図かおはじきに戻ってよい、と伝えてください(戻ることは失敗ではありません)。",
      ],
      stuck: [
        ["「ぜんぶで5こ。見えているのは4こ」で9と答える(たしてしまう)", "「ぜんぶで5こ」を先に一緒に数え、片方を手で隠して見せます。"],
        ["数字だけになると止まる", "画面のヒントの図か、おはじきに戻ります。図 → 指 → 頭の中、の順に戻ってよいことを伝えます。"],
        ["10の組み合わせが覚えられない", "「10をつくろう」ゲームを1日1分。覚えさせるより、遊ぶほうが早く身につきます。"],
      ],
    },
  },

  "tashizan-1": {
    steps: [
      {
        title: "あわせると いくつ",
        body: [
          { t: "say", who: "harasensei", text: "2つの おさらの あめを、1つに あわせるよ。" },
        ],
        check: q("あわせて いくつ?", 6, { fig: { k: "groups", parts: [4, 2], icons: ["candy"], plate: true }, hint: "4の つぎから、5、6と かぞえよう。", then: "4と 2で 6。" }),
        more: [
          q("あわせて いくつ?", 5, { fig: { k: "groups", parts: [3, 2], icons: ["apple"], plate: true }, then: "3と 2で 5。" }),
          q("あわせて いくつ?", 8, { fig: { k: "groups", parts: [5, 3], icons: ["donguri"], plate: true }, then: "5と 3で 8。" }),
        ],
      },
      {
        title: "ふえると いくつ",
        body: [
          { t: "say", who: "harasensei", text: "ねこが 4ひき。そこへ 2ひき きたよ。" },
          { t: "fig", fig: { k: "groups", parts: [4], icons: ["cat"] }, caption: "はじめ" },
        ],
        check: q("ぜんぶで なんびき?", 6, { fig: { k: "groups", parts: [4, 2], icons: ["cat"] }, hint: "4の つぎから、5、6と かぞえよう。", then: "ふえる ときも、あわせる ときと おなじ。4と 2で 6。" }),
        more: [
          q("ぜんぶで なんびき?", 7, { fig: { k: "groups", parts: [5, 2], icons: ["kingyo"] }, then: "5と 2で 7。" }),
        ],
      },
      {
        title: "しきに かく",
        body: [
          { t: "say", who: "harasensei", text: "あわせる ことは、「+」の しるしで かけるよ。" },
          { t: "fig", fig: { k: "groups", parts: [3, 2], icons: ["candy"] } },
          { t: "eq", text: "3 + 2 = 5" },
          { t: "key", text: "「3 たす 2 は 5」と よむ。" },
        ],
        check: ch("この えの しきは?", "4 + 1", ["4 + 1", "4 + 5", "5 + 1"], { fig: { k: "groups", parts: [4, 1], icons: ["candy"] }, hint: "しきに 出{で}て くる 数{かず}は、あめの 数{かず}。4こと 1こ だね。" }),
        more: [
          ch("この えの しきは?", "2 + 5", ["2 + 5", "2 + 7", "5 - 2"], { fig: { k: "groups", parts: [2, 5], icons: ["apple"] } }),
          ch("この えの しきは?", "6 + 3", ["6 + 3", "6 + 9", "3 + 3"], { fig: { k: "groups", parts: [6, 3], icons: ["fish"] } }),
        ],
      },
      {
        title: "0を たす",
        body: [
          { t: "say", who: "harasensei", text: "ボールいれ。1かいめは 5こ はいった。2かいめは 1こも はいらなかった。" },
          { t: "fig", fig: { k: "tenframe", n: 5 }, caption: "1かいめ" },
          { t: "fig", fig: { k: "tenframe", n: 0 }, caption: "2かいめ" },
        ],
        check: q("5 + 0 =", 5, { fig: { k: "groups", parts: [5] }, then: "0を たしても、かずは そのまま。" }),
        more: [
          q("0 + 3 =", 3),
        ],
      },
      {
        title: "かずだけで",
        body: [
          { t: "say", who: "harasensei", text: "こんどは かずだけ。こまったら ゆびを つかって いいよ。" },
        ],
        check: q("3 + 4 =", 7, { help: { k: "groups", parts: [3, 4] } }),
        more: [
          q("6 + 2 =", 8, { help: { k: "groups", parts: [6, 2] } }),
          q("5 + 4 =", 9, { help: { k: "groups", parts: [5, 4] } }),
          q("2 + 8 =", 10, { help: { k: "groups", parts: [2, 8] } }),
        ],
      },
    ],
    teach: {
      flow: [
        "おはじきを2か所に置き、「あわせると?」で両手で寄せる動作をさせます。",
        "「ふえると」は、あとから1つずつ置き足す動作。動きは違っても、どちらもたし算になることを確かめます。",
        "式は「動作のあと」に書きます。「+」「=」の意味を子どもの言葉で言わせます。",
        "数の線では、指で1つずつ「ぴょん、ぴょん」と跳ばせます。数え足しの準備になります。",
      ],
      stuck: [
        ["最初の数から数え直さないと分からない", "この時期は全部数えて大丈夫です。慣れたら「4、のつぎから」と数え足しを見せます。"],
        ["文章題で何をするか分からない", "お話をおはじきで再現させます。「あわせて」「ふえると」に指で印を付けると見通しが立ちます。"],
      ],
    },
  },

  "hikizan-1": {
    steps: [
      {
        title: "のこりは いくつ",
        body: [
          { t: "say", who: "harasensei", text: "あめを たべたら、×を つけるよ。" },
          { t: "fig", fig: { k: "take", n: 5, minus: 2, icon: "candy" } },
        ],
        check: q("のこりは いくつ?", 4, { fig: { k: "take", n: 6, minus: 2, icon: "candy" }, hint: "×の ついて いない あめを かぞえよう。", then: "6こから 2こ たべて、のこりは 4こ。" }),
        more: [
          q("のこりは いくつ?", 3, { fig: { k: "take", n: 4, minus: 1, icon: "candy" } }),
          q("のこりは いくつ?", 4, { fig: { k: "take", n: 7, minus: 3 } }),
          q("のこりは いくつ?", 1, { fig: { k: "take", n: 5, minus: 4 } }),
        ],
      },
      {
        title: "しきに かく",
        body: [
          { t: "say", who: "harasensei", text: "とる ことは、「-」の しるしで かけるよ。" },
          { t: "fig", fig: { k: "take", n: 5, minus: 2 } },
          { t: "eq", text: "5 - 2 = 3" },
          { t: "key", text: "「5 ひく 2 は 3」と よむ。" },
        ],
        check: q("7 - 3 =", 4, { help: { k: "take", n: 7, minus: 3 }, after: { k: "take", n: 7, minus: 3 } }),
        more: [
          q("9 - 6 =", 3, { help: { k: "take", n: 9, minus: 6 } }),
          q("4 - 4 =", 0, { help: { k: "take", n: 4, minus: 4 }, then: "ぜんぶ とると 0。" }),
        ],
      },
      {
        title: "ちがいは いくつ",
        body: [
          { t: "say", who: "harasensei", text: "りんごと みかんを 1つずつ くみに したよ。" },
          { t: "fig", fig: { k: "match", top: 6, bottom: 4, topIcons: ["apple"], bottomIcons: ["orange"] } },
        ],
        check: q("ちがいは いくつ?", 3, { fig: { k: "match", top: 7, bottom: 4, topIcons: ["apple"], bottomIcons: ["orange"] }, hint: "くみに なれなかった りんごを かぞえよう。", then: "くみに なれない 3こが ちがい。7 - 4 = 3。" }),
        more: [
          q("ちがいは いくつ?", 2, { fig: { k: "match", top: 3, bottom: 5, topIcons: ["dog"], bottomIcons: ["ball"] } }),
          q("ちがいは いくつ?", 4, { fig: { k: "match", top: 8, bottom: 4, topIcons: ["cat"], bottomIcons: ["fish"] } }),
        ],
      },
      {
        title: "たす? ひく?",
        body: [
          { t: "say", who: "harasensei", text: "ふえたら たしざん。へったら ひきざん。" },
        ],
        check: ch("この えの しきは?", "6 - 2", ["6 + 2", "6 - 2"], { fig: { k: "take", n: 6, minus: 2, icon: "candy" }, hint: "×が ついて、へって いるね。", then: "へったから ひきざん。" }),
        more: [
          ch("この えの しきは?", "4 + 3", ["4 + 3", "4 - 3"], { fig: { k: "groups", parts: [4, 3], icons: ["cat"] }, hint: "あわせて ふえて いるね。" }),
          ch("この えの しきは?", "7 - 4", ["7 + 4", "7 - 4"], { fig: { k: "match", top: 7, bottom: 4, topIcons: ["apple"], bottomIcons: ["orange"] }, hint: "ちがいを くらべる ときも ひきざん。" }),
          ch("この えの しきは?", "8 - 5", ["8 + 5", "8 - 5"], { fig: { k: "take", n: 8, minus: 5 } }),
        ],
      },
      {
        title: "かずだけで",
        body: [
          { t: "say", who: "harasensei", text: "こんどは かずだけ。こまったら ゆびを つかって いいよ。" },
        ],
        check: q("8 - 3 =", 5, { help: { k: "take", n: 8, minus: 3 } }),
        more: [
          q("10 - 6 =", 4, { help: { k: "take", n: 10, minus: 6 } }),
          q("6 - 0 =", 6, { help: { k: "take", n: 6, minus: 0 } }),
          q("9 - 5 =", 4, { help: { k: "take", n: 9, minus: 5 } }),
        ],
      },
    ],
    teach: {
      flow: [
        "おはじきを実際に取る(手で隠す・横へどける)動作から始めます。画面では×が「取ったもの」です。",
        "式は動作のあと。「-」は「とる」しるしだと子どもの言葉で言わせます。",
        "取る数が大きくなっても、×をつけて残りを数える同じやり方で解けることを確かめます。「いくつといくつ」とのつながりは、ひき算に慣れてから大人が話題にする程度にします。",
        "「ちがい」は、取るのではなく線で結んで余りを見ます。「のこり」との違いを動作で比べさせます。",
      ],
      stuck: [
        ["たしてしまう", "お話をおはじきで再現させ、「ふえた?へった?」と聞きます。"],
        ["「ちがい」が分からない", "2列に並べて1対1で線を引かせます。余った分を指で囲ませます。"],
      ],
    },
  },

  nagasa: {
    steps: [
      {
        title: "はしを そろえる",
        body: [
          { t: "say", who: "harasensei", text: "えんぴつと くれよんを ずらして おいたよ。" },
          { t: "diagram", d: { k: "e", id: "s1-nagasa-zure" } },
          { t: "key", text: "はしを そろえると、ほんとうの ながさが わかる。" },
        ],
      },
      {
        title: "ますで かぞえる",
        body: [
          { t: "say", who: "harasensei", text: "おなじ 大{おお}きさの しかく(ます)が、いくつ ならぶかな。" },
        ],
        check: q("ますは いくつ?", 6, { fig: { k: "bars", items: [{ label: "あか", len: 6 }], unit: true }, hint: "1つずつ ゆびを おいて かぞえよう。", then: "ます 6こぶんの ながさ。" }),
        more: [
          q("ますは いくつ?", 9, { fig: { k: "bars", items: [{ label: "あお", len: 9 }], unit: true } }),
        ],
      },
      {
        title: "ずれて いても くらべられる",
        body: [
          { t: "say", who: "harasensei", text: "はしが ずれて いても、ますを かぞえれば くらべられるよ。" },
        ],
        check: ch("ながい ほうを タッチしよう", "あか", ["あか", "あお"], { fig: { k: "bars", items: [{ label: "あか", len: 7 }, { label: "あお", len: 5, x: 3 }], unit: true }, hint: "あかと あお、ますを それぞれ かぞえよう。", after: { k: "bars", items: [{ label: "あか", len: 7 }, { label: "あお", len: 5 }], unit: true }, then: "はしを そろえると、あかが 7、あおが 5。あかが ながい。" }),
        more: [
          ch("ながい ほうを タッチしよう", "あお", ["あか", "あお"], { fig: { k: "bars", items: [{ label: "あか", len: 4, x: 4 }, { label: "あお", len: 6 }], unit: true }, hint: "あかと あお、ますを それぞれ かぞえよう。", after: { k: "bars", items: [{ label: "あか", len: 4 }, { label: "あお", len: 6 }], unit: true } }),
          ch("ながい ほうを タッチしよう", "きいろ", ["きいろ", "みどり"], { fig: { k: "bars", items: [{ label: "きいろ", len: 8 }, { label: "みどり", len: 6, x: 3 }], unit: true }, hint: "きいろと みどり、ますを それぞれ かぞえよう。", after: { k: "bars", items: [{ label: "きいろ", len: 8 }, { label: "みどり", len: 6 }], unit: true } }),
        ],
      },
      {
        title: "ちがいは いくつ",
        body: [
          { t: "say", who: "harasensei", text: "ながい ほうの、はみだした ますが ちがいだよ。" },
          { t: "diagram", d: { k: "e", id: "s1-nagasa-hamidashi" } },
        ],
        check: q("ますが いくつ ちがう?", 3, { fig: { k: "bars", items: [{ label: "あか", len: 8 }, { label: "あお", len: 5 }], unit: true }, hint: "あかの はみだして いる ますを かぞえよう。" }),
        more: [
          q("ますが いくつ ちがう?", 2, { fig: { k: "bars", items: [{ label: "あか", len: 4 }, { label: "あお", len: 6 }], unit: true } }),
        ],
      },
      {
        title: "おなじ もので はかろう",
        body: [
          { t: "say", who: "harasensei", text: "おとなと こどもが、おなじ つくえを じぶんの 手{て}で はかったよ。" },
          { t: "diagram", d: { k: "e", id: "s1-nagasa-te" }, caption: "手{て}の 大{おお}きさが ちがうと、かずも ちがう" },
          { t: "key", text: "おなじ ものの いくつぶんで はかれば、だれが はかっても おなじ かずに なる。" },
        ],
      },
    ],
    teach: {
      flow: [
        "鉛筆や紐で、端をそろえて比べる動作から始めます。",
        "消しゴムやクリップなど「同じもの」をいくつ並べたかで長さを表させます。",
        "手のひらで測ると人によって数が違うことを体験させ、「同じものさし」の必要に気づかせます。",
      ],
      stuck: [
        ["端をそろえずに比べる", "机の端に当てて並べさせます。"],
        ["ますの数え間違い", "数えたますに指を置いたまま次へ進ませます。"],
      ],
    },
  },

  seiri: {
    steps: [
      {
        title: "なかまに わけて ならべる",
        body: [
          { t: "say", who: "harasensei", text: "くだものを、なかまごとに 下{した}から ならべて みよう。" },
          { t: "play", w: { k: "graph", items: ["orange", "apple", "orange", "banana", "orange", "apple", "orange", "banana", "orange", "apple"] } },
        ],
        check: ch("いちばん 多{おお}いのを タッチしよう", "みかん", ["りんご", "バナナ", "みかん"], { fig: { k: "graph", pic: true, cols: [{ icon: "orange", n: 5 }, { icon: "apple", n: 3 }, { icon: "banana", n: 2 }] }, hint: "いちばん 高{たか}く つんだ なかまを さがそう。", then: "下{した}を そろえて ならべると、高{たか}さで くらべられる。" }),
        more: [
          ch("いちばん すくないのを タッチしよう", "おにぎり", ["さかな", "はな", "おにぎり"], { fig: { k: "graph", pic: true, cols: [{ icon: "fish", n: 4 }, { icon: "flower", n: 6 }, { icon: "onigiri", n: 2 }] } }),
        ],
      },
      {
        title: "かずを よむ",
        body: [
          { t: "say", who: "harasensei", text: "下{した}から 1つずつ かぞえよう。" },
        ],
        check: q("みかんは いくつ?", 5, { fig: { k: "graph", pic: true, cols: [{ icon: "orange", n: 5 }, { icon: "apple", n: 3 }, { icon: "banana", n: 2 }] }, hint: "みかんの 絵{え}を 下{した}から 1つずつ かぞえよう。" }),
        more: [
          q("はなは いくつ?", 6, { fig: { k: "graph", pic: true, cols: [{ icon: "fish", n: 4 }, { icon: "flower", n: 6 }, { icon: "onigiri", n: 2 }] } }),
        ],
      },
      {
        title: "いくつ おおい?",
        body: [
          { t: "say", who: "harasensei", text: "高{たか}い ほうの、はみだした ぶんを かぞえよう。" },
          { t: "diagram", d: { k: "e", id: "s1-seiri-hamidashi" } },
        ],
        check: q("みかんは りんごより いくつ 多{おお}い?", 2, { fig: { k: "graph", pic: true, cols: [{ icon: "orange", n: 5 }, { icon: "apple", n: 3 }, { icon: "banana", n: 2 }] }, hint: "りんごの 高{たか}さから はみだして いる みかんを かぞえよう。" }),
        more: [
          q("はなは さかなより いくつ 多{おお}い?", 2, { fig: { k: "graph", pic: true, cols: [{ icon: "fish", n: 4 }, { icon: "flower", n: 6 }, { icon: "onigiri", n: 2 }] } }),
        ],
      },
      {
        title: "なぜ 下{した}を そろえるの?",
        body: [
          { t: "say", who: "harasensei", text: "下{した}が そろって いないと、どうなるかな。" },
          { t: "diagram", d: { k: "e", id: "s1-seiri-sorosu" }, caption: "下{した}を そろえて、おなじ 大{おお}きさで ならべると まちがえない" },
        ],
      },
    ],
    teach: {
      flow: [
        "カードや積み木を仲間ごとに分け、1つずつ縦に並べさせます(高さをそろえる)。",
        "「一番多いのは?」「いくつ多い?」を、高さを見て答えさせます。",
        "好きな果物など、身近な調べものにつなげます。",
      ],
      stuck: [["並べ方がばらばら", "1マスに1つずつ置く台紙を用意すると高さがそろいます。"]],
    },
  },

  "kazu-20": {
    steps: [
      {
        title: "10の まとまりを つくる",
        body: [
          { t: "say", who: "harasensei", text: "さっきの どんぐり 12こ。10こを ひとまとまりに すると、10と 2だね。" },
          { t: "fig", fig: { k: "groups", parts: [10, 2], icons: ["donguri"], plate: true }, caption: "10こを おさらに のせて ひとまとまり。10こと 2こで 12こ" },
        ],
        check: q("ぱっと 見{み}て、どんぐりは なんこ?", 13, { fig: { k: "groups", parts: [10, 3], icons: ["donguri"], plate: true }, flash: true, hint: "おさらの 上{うえ}は 10こ。のこりを 11、12、…と かぞえよう。", then: "10と 3で 13。" }),
      },
      {
        title: "10と いくつ",
        body: [
          { t: "say", who: "harasensei", text: "ストローも おなじ。10ぽんの ストローを わごむで まとめて「10の たば」に できるよ。たばは かぞえなくても 10。" },
          { t: "say", who: "harasensei", text: "たばは 10、ばらは 6。あわせて なんぼん あるかな。" },
          { t: "fig", fig: { k: "tens", tens: 1, ones: 6 }, caption: "たばが 1つと ばらが 6ぽん。10と 6で 16" },
        ],
        check: q("ぱっと 見{み}て、なんぼん?", 16, { fig: { k: "tens", tens: 1, ones: 6 }, flash: true, hint: "たばは 10。ばらを 11、12、…と かぞえよう。", then: "10と 6で 16。" }),
        more: [q("ぱっと 見{み}て、なんぼん?", 17, { fig: { k: "tens", tens: 1, ones: 7 }, flash: true }), q("ぱっと 見{み}て、なんぼん?", 12, { fig: { k: "tens", tens: 1, ones: 2 }, flash: true })],
      },
      {
        title: "かずの せんで みる",
        body: [
          { t: "say", who: "harasensei", text: "かずの せんは、かずを じゅんばんに 1れつに ならべた せん。右{みぎ}へ いくほど 大{おお}きいよ。" },
          { t: "fig", fig: { k: "line", from: 10, to: 20 }, caption: "10から 20までの かずの せん" },
          { t: "say", who: "harasensei", text: "13より 3 大{おお}きい 数{かず}は、13から 右{みぎ}へ 3つ。" },
          { t: "diagram", d: { k: "e", id: "s1-line-kazu20" }, caption: "13から 右{みぎ}へ 1、2、3 と 3つ すすむと 16" },
        ],
        check: q("□に 入{はい}る 数{かず}は?", 13, { fig: { k: "line", from: 10, to: 20, blank: [13] } }),
      },
      {
        title: "どっちが おおきい?",
        body: [
          { t: "say", who: "harasensei", text: "数{かず}の せんで 右{みぎ}に ある 方{ほう}が 大{おお}きい。11と 14では 14が 右{みぎ}に あるから、14の 方{ほう}が 大{おお}きいよ。" },
          { t: "fig", fig: { k: "line", from: 10, to: 20, marks: [11, 14] }, caption: "右{みぎ}に ある 14が 大{おお}きい" },
        ],
        check: ch("大{おお}きい かずを えらぼう", "18", ["13", "18"], { fig: { k: "line", from: 10, to: 20, marks: [13, 18] }, hint: "かずの せんで、右{みぎ}に ある ほうが 大{おお}きいよ。" }),
      },
    ],
    teach: {
      flow: [
        "ストローやおはじきを10ずつまとめる作業から。「10のたば」を作る体験が、くり上がりの土台です。",
        "「10と6で16」「16は10と6」を両方向で言わせます。",
        "数の線では、右へ行くほど大きいことを指でたどって確かめます。",
      ],
      stuck: [
        ["「16」を「106」と書く", "10のたばと6本のばらを並べ、「じゅうろく」は2けたで書くことを、たばとばらの位置で見せます。"],
        ["数の線の目盛りを飛ばす", "1目盛りずつ指で押さえながら進ませます。"],
      ],
    },
  },

  "tokei-1": {
    steps: [
      {
        title: "みじかい はりで「なんじ」",
        body: [
          { t: "say", who: "harasensei", text: "とけいには はりが 2本{ほん} あるよ。みじかい はりが さして いる すうじが「なんじ」。" },
          { t: "diagram", d: { k: "e", id: "s1-tokei-hari" }, caption: "みじかい はりが 3を さして いるから 3じ" },
        ],
        check: ch("何{なん}じ?", "5じ", ["5じ", "12じ"], { fig: { k: "clock", h: 5, m: 0 }, hint: "みじかい はり(ふとい はり)の さきに ある すうじを よもう。" }),
      },
      {
        title: "ながい はりが 12で「ちょうど」",
        body: [
          { t: "say", who: "harasensei", text: "長{なが}い はりが 12を さして いる ときは「ちょうど 何{なん}じ」。" },
          { t: "diagram", d: { k: "e", id: "s1-tokei-choudo" }, caption: "ながい はりが 12。ちょうど 3じと ちょうど 10じ" },
        ],
        check: ch("何{なん}じ?", "7じ", ["6じ", "7じ", "12じ"], { fig: { k: "clock", h: 7, m: 0 }, hint: "ながい はりが 12だから ちょうど。みじかい はりが さして いる すうじを よもう。" }),
      },
      {
        title: "ながい はりが 6で「はん」",
        body: [
          { t: "say", who: "harasensei", text: "長{なが}い はりが 6の ときは「はん」。みじかい はりは 2つの すうじの あいだに すすむよ。4じから 4じはんで、みじかい はりが 4から 5へ すこし うごいたね。" },
          { t: "diagram", d: { k: "e", id: "s1-tokei-han" }, caption: "4と 5の あいだ。小{ちい}さい ほうの 4を 読{よ}んで 4じはん" },
          { t: "say", who: "harasensei", text: "12の ときも おなじ。12と 1の あいだ。小{ちい}さい ほうの 12を 読{よ}むよ。" },
          { t: "diagram", d: { k: "e", id: "s1-tokei-han12" }, caption: "12と 1の あいだ。小{ちい}さい ほうの 12を 読{よ}んで 12じはん" },
        ],
        check: ch("何{なん}じ?", "8じはん", ["8じはん", "9じはん"], { fig: { k: "clock", h: 8, m: 30 }, hint: "ながい はりが 6だから「はん」。みじかい はりは 8と 9の あいだ。小{ちい}さい ほうの すうじを よもう。" }),
      },
    ],
    teach: {
      flow: [
        "最初は短い針だけに注目させます(長い針は12のときだけ)。",
        "家の時計で「何時になったら〇〇しよう」と、生活の時刻と結びつけます。",
        "「はん」は長い針が6。短い針が2つの数字の間にあることを、実物の時計を回して見せます。",
      ],
      stuck: [["「はん」のとき、大きい方の数字を読む", "短い針が「さっき通りすぎた数字」を読むことを、針を少しずつ動かして見せます。12時半(12と1の間)も必ず見せます。"]],
    },
  },

  "mittsu-no-kazu": {
    steps: [
      {
        title: "まえから じゅんばんに",
        body: [
          { t: "say", who: "harasensei", text: "3つの 数{かず}も、前{まえ}から 1つずつ。まず 2 + 3 は いくつ? その こたえに 1を たすと?" },
          { t: "fig", fig: { k: "groups", parts: [2, 3, 1] }, caption: "2と 3と 1。3つの いろに わけて あるよ" },
          { t: "eq", text: "2 + 3 + 1 = 6" },
        ],
        check: q("3 + 2 + 4 =", 9, { fig: { k: "groups", parts: [3, 2, 4] }, hint: "まず 3 + 2。その こたえに 4を たそう。" }),
      },
      {
        title: "へって、また へる",
        body: [
          { t: "say", who: "harasensei", text: "8こから 2こ とって、つぎに 3こ とるよ。1かいめ、2かいめと じゅんばんに 見{み}よう。" },
          { t: "fig", fig: { k: "take", n: 8, minus: 2 }, caption: "1かいめ: 8 - 2 = 6" },
          { t: "fig", fig: { k: "take", n: 6, minus: 3 }, caption: "2かいめ: 6 - 3 = 3" },
        ],
        check: q("7 - 2 - 3 =", 2, { fig: { k: "groups", parts: [7] }, hint: "まず 7 - 2。その こたえから 3を とろう。" }),
      },
      {
        title: "へって、ふえる",
        body: [
          { t: "say", who: "harasensei", text: "バスに 6にん。ふたり おりて、3にん のったよ。お話{はなし}の じゅんに、前{まえ}から けいさんしよう。" },
          { t: "fig", fig: { k: "take", n: 6, minus: 2 }, caption: "ふたり おりた: 6 - 2 = 4" },
          { t: "fig", fig: { k: "groups", parts: [4, 3] }, caption: "3にん のった: 4 + 3 = 7" },
        ],
        check: q("5 - 1 + 3 =", 7, { fig: { k: "groups", parts: [5] }, hint: "5 - 1 の こたえに、ふえた 3を たそう。" }),
      },
      {
        title: "かずの せんで もどる",
        body: [
          { t: "say", who: "harasensei", text: "かずの せんでも 前{まえ}から じゅんに できるよ。10 - 5 - 1 は、10から 左{ひだり}へ 5つ もどって、さらに 1つ もどる。" },
          { t: "diagram", d: { k: "e", id: "s1-line-modoru2" }, caption: "10から 5つ もどって 5。もう 1つ もどって 4。10 - 5 - 1 = 4" },
        ],
        check: q("9 - 2 - 1 =", 6, { fig: { k: "line", from: 0, to: 10, marks: [9] }, hint: "9から 左{ひだり}へ 1、2。そこから もう 1つ。" }),
      },
    ],
    teach: {
      flow: [
        "お話(バスの乗り降りなど)をおはじきで再現しながら、1つの式に書けることを見せます。",
        "計算は「前から順に」。途中の答えを小さく書いてよいことを伝えます。",
      ],
      stuck: [["途中で何を計算していたか分からなくなる", "最初の2つの答えを式の上に小さく書かせます。"]],
    },
  },

  kasa: {
    steps: [
      {
        title: "おなじ いれものなら たかさで",
        body: [
          { t: "say", who: "harasensei", text: "おなじ いれものに 水{みず}を 入{い}れたよ。どちらが 多{おお}いかな。" },
          { t: "fig", fig: { k: "cups", items: [{ label: "あ", level: 7 }, { label: "い", level: 4 }] }, caption: "同{おな}じ いれものなら、高{たか}い 方{ほう}が 多{おお}い" },
        ],
        check: ch("水{みず}が 多{おお}い 方{ほう}を タッチしよう", "い", ["あ", "い"], { fig: { k: "cups", items: [{ label: "あ", level: 3 }, { label: "い", level: 8 }] } }),
      },
      {
        title: "コップ なんばいに なるかな",
        body: [
          { t: "say", who: "harasensei", text: "いれものが ちがう ときは、水{みず}を 同{おな}じ コップに うつして、コップが なんばいに なるか 数{かぞ}えるよ。" },
          { t: "diagram", d: { k: "e", id: "s1-kasa-utsusu" }, caption: "ペットボトルは 4はい、すいとうは 5はい。せが ひくい すいとうの 方{ほう}が 多{おお}い" },
          { t: "say", who: "noppy", face: "surprise", text: "せが 高{たか}い 方{ほう}が 多{おお}いとは かぎらないんだね。" },
          { t: "say", who: "harasensei", text: "こんどは やかんと なべ。やかんは コップ 7はい、なべは コップ 4はいだったよ。" },
        ],
        check: q("ちがいは コップ なんばい?", 3, { fig: { k: "match", top: 7, bottom: 4, topIcons: ["water"], bottomIcons: ["water"] }, hint: "くみに なれない コップを かぞえよう。", then: "やかんの ほうが コップ 3ばい 多{おお}い。" }),
      },
      {
        title: "おなじ コップで はかる",
        body: [
          { t: "say", who: "harasensei", text: "大{おお}きさの ちがう コップで 数{かぞ}えると、くらべられないよ。" },
          { t: "diagram", d: { k: "e", id: "s1-kasa-onaji" }, caption: "おなじ 5はいでも、水{みず}の 多{おお}さが ちがうね" },
          { t: "key", text: "くらべる ときは、おなじ コップで はかる。" },
        ],
        // 「同じと 言える?」の ことばの 問いは やめた(1年算数の作り直し 12/18)。体験と 1行で おわる
      },
    ],
    teach: {
      flow: [
        "水遊びのように、実際にコップへ移しかえる体験をさせます。",
        "「同じコップで何杯分」で数に置きかえられることに気づかせます。",
      ],
      stuck: [["高さだけで比べてしまう(入れものが違うのに)", "細い入れものと太い入れものに同じ量を入れて見せます。"]],
    },
  },

  "tashizan-2": {
    steps: [
      {
        title: "「10と いくつ」は すぐ わかる",
        body: [
          { t: "fig", fig: { k: "tenframe", n: 13 }, caption: "10と 3で 13" },
          { t: "say", who: "harasensei", text: "わくが 1つ いっぱいなら 10。あとは のこりを 数{かぞ}える だけ。" },
        ],
        check: q("ぱっと 見{み}て、ぜんぶで いくつ?", 14, { fig: { k: "tenframe", n: 14 }, flash: true, hint: "いっぱいの わくは 10。のこりを 11、12、…と かぞえよう。", then: "10と 4で 14。" }),
      },
      {
        title: "あと いくつで 10?",
        body: [
          { t: "fig", fig: { k: "tenframe", n: 9, focus: "empty" }, caption: "9は あと 1で 10" },
          { t: "say", who: "harasensei", text: "あいて いる ますを 数{かぞ}えると、あと いくつで 10か わかる。" },
        ],
        check: q("ぱっと 見{み}て。あと いくつで 10?", 2, { fig: { k: "tenframe", n: 8 }, flash: true, hint: "あいて いる ますを かぞえよう。", then: "8は あと 2で 10。" }),
        more: [q("ぱっと 見{み}て。あと いくつで 10?", 3, { fig: { k: "tenframe", n: 7 }, flash: true }), q("ぱっと 見{み}て。あと いくつで 10?", 1, { fig: { k: "tenframe", n: 9 }, flash: true })],
      },
      {
        title: "わけて 10を つくる",
        body: [
          { t: "say", who: "harasensei", text: "9 + 3。「3を 1と 2に わける」を おして、1つずつ すすめて みよう。" },
          { t: "play", w: { k: "make10", a: 9, b: 3 } },
          { t: "eq", text: "9 + 3 = 12" },
        ],
        check: q("9 + 4 =", 13, { fig: { k: "make10", a: 9, b: 4 } }),
      },
      {
        title: "8でも おなじ",
        body: [
          { t: "say", who: "harasensei", text: "8 + 5 でも、同{おな}じ ように すすめて みよう。" },
          { t: "play", w: { k: "make10", a: 8, b: 5 } },
        ],
        check: q("8 + 4 =", 12, { fig: { k: "make10", a: 8, b: 4 } }),
      },
      {
        title: "7でも おなじ",
        body: [
          { t: "say", who: "harasensei", text: "7 + 4 も、10を つくって みよう。7は あと 3で 10。4を 3と 1に わけるよ。" },
          { t: "play", w: { k: "make10", a: 7, b: 4 } },
        ],
        check: q("7 + 8 =", 15, { fig: { k: "make10", a: 7, b: 8 } }),
      },
      {
        title: "6でも おなじ",
        body: [
          { t: "say", who: "harasensei", text: "6 + 5 も、10を つくって みよう。6は あと 4で 10。5を 4と 1に わけるよ。" },
          { t: "play", w: { k: "make10", a: 6, b: 5 } },
        ],
        check: q("6 + 7 =", 13, { fig: { k: "make10", a: 7, b: 6 }, hint: "大{おお}きい 7を 10に する。7は あと 3で 10。" }),
      },
      {
        title: "ちいさい 数{かず}が さきでも",
        body: [
          { t: "say", who: "harasensei", text: "3 + 9 は、9 + 3 と おなじ 答{こた}え。まず 3 + 9 の まま ならべて みよう。" },
          { t: "fig", fig: { k: "groups", parts: [3, 9] }, caption: "3 + 9。3こと 9こ" },
          { t: "say", who: "harasensei", text: "大{おお}きい 9を さきに すると、9 + 1 = 10、10 + 2 = 12 で できるよ。9に 1を うつして 10。" },
          { t: "fig", fig: { k: "tenframe", n: 12 }, caption: "9に 1を うつすと 10と 2。3 + 9 も 12" },
        ],
        check: q("5 + 9 =", 14, { fig: { k: "make10", a: 9, b: 5 }, hint: "大{おお}きい 9を さきに して、9 + 5 と おなじに しよう。9は あと 1で 10。" }),
      },
      {
        title: "ずを みないで",
        body: [{ t: "say", who: "harasensei", text: "あたまの 中{なか}で わくを かんがえよう。まちがえると ずが でるよ。" }],
        check: q("6 + 8 =", 14, { help: { k: "make10", a: 8, b: 6 } }),
        more: [q("9 + 6 =", 15, { help: { k: "make10", a: 9, b: 6 } }), q("7 + 5 =", 12, { help: { k: "make10", a: 7, b: 5 } })],
      },
    ],
    teach: {
      flow: [
        "まず「10といくつ」がすぐ言えるかを確かめます(ここが曖昧だと先へ進めません)。",
        "「9はあといくつで10?」をおはじきと10のわくで練習します(単元3の復習)。",
        "9+3では、たす数(3)を1と2に分け、1を9のわくへ移す動作をおはじきで必ずさせます。画面の図も同じ動きです。",
        "8+5、7+6と、たされる数を変えても同じ手順でできることを確かめます。",
        "図なしで止まったら、図に戻ってよいと伝えます。",
      ],
      stuck: [
        ["10の組み合わせがすぐ出ない", "単元3の「10をつくろう」ゲームに戻ります。ここが土台です。"],
        ["どちらを分けるか迷う", "「大きい方を10にする」と決めておくと迷いません。"],
        ["指で全部数えてしまう", "最初はそれで大丈夫です。わくの図を見せて「10とあといくつ?」と聞き、まとまりで見る経験を増やします。"],
      ],
    },
  },

  "katachi-asobi": {
    steps: [
      {
        title: "ころがる かたち",
        body: [
          { t: "diagram", d: { k: "e", id: "s1-katachi-korogaru" }, caption: "ボールは どの むきでも ころがる。つつは よこに すると ころがる。はこは ころがらない" },
          { t: "say", who: "harasensei", text: "まるい ところを 下{した}に すると ころがるよ。つつは むきで ちがうね。" },
        ],
        check: ch("どの むきでも ころがるのは?", "ボールの かたち", ["はこの かたち", "つつの かたち", "ボールの かたち"], { hint: "まるい ところしか ない かたちだよ。" }),
      },
      {
        title: "つみやすい かたち",
        body: [
          { t: "say", who: "harasensei", text: "たいらな ところが ある 形{かたち}は、上{うえ}に つみやすい。たいらな めんが 上{うえ}に あるからだよ。" },
          { t: "diagram", d: { k: "e", id: "s1-katachi-tsumu" } },
          { t: "say", who: "harasensei", text: "はこの なかまに、どの めんも おなじ 大{おお}きさの しかくの「さいころの 形{かたち}」も あるよ。さいころの 形{かたち}も、はこの 形{かたち}と おなじで つみやすい。" },
          { t: "fig", fig: { k: "solids", items: ["hako", "saikoro"] }, caption: "はこの 形{かたち}と さいころの 形{かたち}" },
        ],
        check: ch("たかく つめるのは?", "はこの かたち", ["はこの かたち", "ボールの かたち"], { hint: "たいらな めんが ある かたちは、上{うえ}に のせられるよ。" }),
      },
      {
        title: "かたちを うつす",
        body: [
          { t: "say", who: "harasensei", text: "はこや つつを 紙{かみ}に おいて、まわりを なぞって みよう。どけると、下{した}の めんの 形{かたち}が 紙{かみ}に のこるよ。" },
          { t: "diagram", d: { k: "e", id: "s1-katachi-nazoru" }, caption: "はこの 下{した}の めんは しかく。つつの 下{した}の めんは まる" },
        ],
        check: ch("なぞると ◯に なるのは?", "つつの かたち", ["はこの かたち", "つつの かたち"], { hint: "下{した}の めんが まるい かたちだよ。", then: "つつの かたちの 下{した}の めんは まる。" }),
      },
    ],
    teach: {
      flow: [
        "家にある箱・缶・ボールを実際に転がしたり積んだりさせます。",
        "「転がる・積める・うつせる」の3つで仲間分けさせます。",
      ],
      stuck: [["名前と形が結びつかない", "名前より「転がる?積める?」の性質で話すと分かりやすくなります。"]],
    },
  },

  "hikizan-2": {
    steps: [
      {
        title: "13は 10と 3",
        body: [
          { t: "say", who: "harasensei", text: "13こを 10の わくに 入{い}れたよ。いっぱいの わくは 1つ。いっぱいの わくに 入{はい}りきらない 赤{あか}い ●を「ばら」と いうよ。" },
          { t: "fig", fig: { k: "tenframe", n: 13, focus: "rest" }, caption: "13は 10と ばらの 3" },
        ],
        check: q("ぱっと 見{み}て、ぜんぶで いくつ?", 14, { fig: { k: "tenframe", n: 14 }, flash: true, hint: "いっぱいの わくは 10。のこりを 11、12、…と かぞえよう。", then: "10と 4で 14。" }),
      },
      {
        title: "10から とる",
        body: [
          { t: "say", who: "harasensei", text: "10 - 7 は、10の わくから 7こ とった のこり。×の ついて いない ●を 数{かぞ}えよう。" },
          { t: "fig", fig: { k: "take", n: 10, minus: 7 } },
        ],
        check: q("10 - 8 =", 2, { fig: { k: "take", n: 10, minus: 8 } }),
      },
      {
        title: "10から とって、のこりを あわせる",
        body: [
          { t: "say", who: "harasensei", text: "13 - 9。ばらの 3から 9は ひけないね。「ばらから とれる?」を おして、1つずつ すすめて みよう。" },
          { t: "play", w: { k: "break10", n: 13, minus: 9 } },
          { t: "eq", text: "13 - 9 = 4" },
          { t: "key", text: "10の まとまりから ひく この やりかたを「くりさがり」と いうよ。" },
        ],
        check: q("12 - 9 =", 3, { fig: { k: "break10", n: 12, minus: 9 } }),
      },
      {
        title: "ひく 数{かず}が 8でも おなじ",
        body: [
          { t: "say", who: "harasensei", text: "15 - 8 でも、同{おな}じ ように すすめて みよう。" },
          { t: "play", w: { k: "break10", n: 15, minus: 8 } },
        ],
        check: q("14 - 8 =", 6, { fig: { k: "break10", n: 14, minus: 8 } }),
      },
      {
        title: "ずを みないで",
        body: [{ t: "say", who: "harasensei", text: "あたまの 中{なか}で 10の わくを かんがえよう。まちがえると ずが でるよ。" }],
        check: q("13 - 7 =", 6, { help: { k: "break10", n: 13, minus: 7 } }),
        more: [q("11 - 8 =", 3, { help: { k: "break10", n: 11, minus: 8 } }), q("16 - 9 =", 7, { help: { k: "break10", n: 16, minus: 9 } })],
      },
    ],
    teach: {
      flow: [
        "「13は10と3」がすぐ言えるかを確かめます。",
        "「10から〇をとるといくつ?」を練習します(単元3の10の組み合わせそのものです)。",
        "13-9では、10のまとまりから9を取り、残りとばらを合わせる動作をおはじきで必ずさせます(減加法)。画面の図も同じ動きです。",
        "ひく数を変えても同じ手順でできることを確かめ、最後に図なしで。",
      ],
      stuck: [
        ["ばらからひこうとして止まる", "「ばらの3から9はとれないね。じゃあ10からとろう」と、手順を声に出して一緒に言います。"],
        ["10から引いた残りを足し忘れる", "図の右のわく(ばら)を指さし、「こっちも忘れずにね」と声をかけます。"],
      ],
    },
  },

  hirosa: {
    steps: [
      {
        title: "かさねて くらべる",
        body: [
          { t: "say", who: "harasensei", text: "2まいの シートを かさねて、はみだした 方{ほう}が 広{ひろ}い。きいろい シートの 上{うえ}に、あおい シートを かさねて みるよ。" },
          { t: "diagram", d: { k: "e", id: "s1-hirosa-kasane" }, caption: "きいろい シートが はみだした。きいろの 方{ほう}が 広{ひろ}い" },
        ],
        check: ch("ひろい ほうを タッチしよう", "あ", ["あ", "い"], { fig: { k: "grid", items: [{ label: "あ", w: 4, h: 3 }, { label: "い", w: 3, h: 3 }] }, hint: "かさねたら、どちらが はみだすかな。" }),
      },
      {
        title: "ますの かずで くらべる",
        body: [
          { t: "say", who: "harasensei", text: "はなれた ところに ある 花{はな}だんと 花{はな}だんは、かさねられないね。そんな ときは、同{おな}じ 大{おお}きさの しかくの 数{かず}を くらべるよ。この 小{ちい}さい しかくを「ます」と いうよ。ますを かぞえて くらべよう。" },
          { t: "fig", fig: { k: "grid", items: [{ label: "あ", w: 3, h: 2 }, { label: "い", w: 4, h: 2 }] }, caption: "「あ」と「い」の ます" },
          { t: "say", who: "harasensei", text: "かぞえて みると、「あ」は 6こ、「い」は 8こ。8こと 6こでは 8この 方{ほう}が 多{おお}いから、「い」の 方{ほう}が 広{ひろ}いよ。ますの 数{かず}が おなじなら、広{ひろ}さも おなじ。" },
        ],
        check: q("ますは いくつ?", 10, { fig: { k: "grid", items: [{ label: "う", w: 5, h: 2 }] }, hint: "1つずつ ゆびを おいて、ますを かぞえよう。" }),
        more: [ch("ひろい ほうを タッチしよう", "あ", ["あ", "い"], { fig: { k: "grid", items: [{ label: "あ", w: 3, h: 4 }, { label: "い", w: 5, h: 2 }] }, hint: "ますを それぞれ かぞえよう。", then: "あは 12こ、いは 10こ。ますの かずで くらべられる。" })],
      },
    ],
    teach: {
      flow: ["折り紙やハンカチを重ねて比べる体験から始めます。", "重ねられないときは、同じ大きさのますがいくつ分かで比べられることに気づかせます。"],
      stuck: [["長い方が広いと思う", "細長い紙と正方形の紙を重ねて見せます。"]],
    },
  },

  "kazu-100": {
    steps: [
      {
        title: "10の たばで かぞえる",
        body: [
          { t: "say", who: "harasensei", text: "たばは 1つで 10。10、20、30 と 数{かぞ}える。" },
          { t: "fig", fig: { k: "tens", tens: 3, ones: 0 }, caption: "30" },
        ],
        check: q("ぱっと 見{み}て、なんぼん?", 40, { fig: { k: "tens", tens: 4, ones: 0 }, flash: true, hint: "たばを 10、20、30…と かぞえよう。" }),
      },
      {
        title: "たばと ばら",
        body: [
          { t: "say", who: "harasensei", text: "10ぽんずつ たばに したよ。たばと ばらで いくつかな。" },
          { t: "fig", fig: { k: "tens", tens: 4, ones: 6 }, caption: "10が 4つで 40、ばらが 6で 46" },
        ],
        check: q("ぱっと 見{み}て、なんぼん?", 27, { fig: { k: "tens", tens: 2, ones: 7 }, flash: true, hint: "たばを 10、20 と かぞえて、ばらを たそう。", then: "たば 2つで 20、ばら 7で 27。" }),
        more: [q("ぱっと 見{み}て、なんぼん?", 53, { fig: { k: "tens", tens: 5, ones: 3 }, flash: true })],
      },
      {
        title: "十{じゅう}のくらいと 一{いち}のくらい",
        body: [
          { t: "say", who: "harasensei", text: "46を、たばと ばらの 絵{え}と くらべて みよう。" },
          { t: "fig", fig: { k: "tens", tens: 4, ones: 6 }, caption: "たばが 4つ、ばらが 6ぽん" },
          { t: "fig", fig: { k: "place", cols: ["じゅう", "いち"], digits: ["4", "6"] }, caption: "4は たばの 数{かず}、6は ばらの 数{かず}" },
          { t: "key", text: "46の 4は たばの 数{かず}。たばの ところを「十{じゅう}のくらい」と いうよ。6は ばらの 数{かず}。ばらの ところを「一{いち}のくらい」と いうよ。" },
        ],
        check: q("58の 十{じゅう}のくらいの すうじは?", 5, { fig: { k: "tens", tens: 5, ones: 8 }, hint: "たばは いくつ あるかな。" }),
      },
      {
        title: "100",
        body: [
          { t: "say", who: "harasensei", text: "たばが 9つと ばらが 9で 99。あと 1つ ふやすと、ばらが 10こに なって 新{あたら}しい たばに なるよ。" },
          { t: "fig", fig: { k: "tens", tens: 9, ones: 9 }, caption: "99" },
          { t: "fig", fig: { k: "tens", tens: 10, ones: 0 }, caption: "たばが 10こで 100(ひゃく)" },
          { t: "say", who: "harasensei", text: "かずの せんは、かずを じゅんばんに ならべた せん。右{みぎ}へ いくほど 大{おお}きいよ。100の つぎは 101、102、…と つづくよ。" },
          { t: "fig", fig: { k: "line", from: 96, to: 106, marks: [100] }, caption: "99の つぎが 100。100の つぎは 101" },
        ],
        check: q("99より 1 大{おお}きい 数{かず}は?", 100, { fig: { k: "line", from: 90, to: 100, blank: [100] } }),
      },
      {
        title: "たばで たしざん",
        body: [
          { t: "say", who: "harasensei", text: "10の たばが 3つと、10の たばが 2つ。あわせて たばが いくつかな。" },
          { t: "fig", fig: { k: "tens", tens: 3, ones: 0 }, caption: "30" },
          { t: "fig", fig: { k: "tens", tens: 2, ones: 0 }, caption: "20" },
          { t: "fig", fig: { k: "tens", tens: 5, ones: 0 }, caption: "たばが 5つで 50" },
          { t: "eq", text: "30 + 20 = 50" },
        ],
        check: q("20 + 40 =", 60, { fig: { k: "tens", tens: 6, ones: 0 }, hint: "たばで かんがえよう。10の たばが 2つと 4つで 6つだね。" }),
        more: [
          q("30 + 60 =", 90, { fig: { k: "tens", tens: 9, ones: 0 }, hint: "10の たばが 3つと 6つで いくつかな。" }),
        ],
      },
      {
        title: "ばらを たす",
        body: [
          { t: "say", who: "harasensei", text: "34は たばが 3つと ばらが 4。ばらに 3を たすと、ばらは 7。" },
          { t: "fig", fig: { k: "tens", tens: 3, ones: 4 }, caption: "34" },
          { t: "fig", fig: { k: "tens", tens: 3, ones: 7 }, caption: "ばらが 3つ ふえて 37" },
          { t: "eq", text: "34 + 3 = 37" },
        ],
        check: q("42 + 5 =", 47, { fig: { k: "tens", tens: 4, ones: 2 }, hint: "たばは そのまま。ばらの 2に 5を たそう。" }),
        more: [q("61 + 4 =", 65, { fig: { k: "tens", tens: 6, ones: 1 }, hint: "たばは そのまま。ばらの 1に 4を たそう。" })],
      },
      {
        title: "たばを とる",
        body: [
          { t: "say", who: "harasensei", text: "90から 50を ひくよ。10の たばが 9つから 5つ とると、4つ のこるね。" },
          { t: "fig", fig: { k: "take", n: 9, minus: 5 }, caption: "●1つが 10の たば。×の ついた 5つを とると、のこりは 4つ。だから 40" },
          { t: "eq", text: "90 - 50 = 40" },
          { t: "say", who: "harasensei", text: "100 - 10 は、たばが 10こから 1つ とるよ。のこりは 9つで 90。" },
          { t: "fig", fig: { k: "take", n: 10, minus: 1 }, caption: "●1つが 10の たば。×の ついた 1つを とると、のこりは 9つ。だから 90" },
        ],
        check: q("80 - 30 =", 50, { fig: { k: "tens", tens: 8, ones: 0 }, hint: "10の たばが 8つから 3つ とると いくつ のこるかな。" }),
      },
      {
        title: "ばらを ひく",
        body: [
          { t: "say", who: "harasensei", text: "48 - 6 は、ばらから 6 ひくよ。ばらの 8から 6 ひくと 2。たばは そのまま 4つ。" },
          { t: "fig", fig: { k: "tens", tens: 4, ones: 8 }, caption: "48" },
          { t: "fig", fig: { k: "tens", tens: 4, ones: 2 }, caption: "ばらを 6 ひいて 42。48 - 6 = 42" },
        ],
        check: q("57 - 4 =", 53, { fig: { k: "tens", tens: 5, ones: 7 }, hint: "たばは そのまま。ばらの 7から 4を ひこう。" }),
      },
    ],
    teach: {
      flow: [
        "ストローやおはじきを実際に10ずつまとめさせます。",
        "「10が4つと1が6つで46」を、たばとばらを指さしながら言わせます。",
        "何十どうしのたし算・ひき算は「たばが何つ」で、2けた+1けたは「ばらだけ」を計算します。たばの絵を見ながら言わせます。",
        "数字の左が十のくらい、右が一のくらい、を図と対応させます。",
      ],
      stuck: [["「46」を「406」と書く", "たば4つ・ばら6本を位置で示し、2けたで書くことを確かめます。"]],
    },
  },

  "tokei-2": {
    steps: [
      {
        title: "ながい はりは 1めもり 1ぷん",
        body: [
          { t: "say", who: "harasensei", text: "ながい はりが 12から 1まで すすむと、小{ちい}さい せんと せんの あいだが 5つ あるね。この あいだ 1つぶんを「めもり」と いうよ。" },
          { t: "diagram", d: { k: "e", id: "s1-tokei-memori" }, caption: "ながい はりが 1めもり すすむと 1ぷん。12から 1まで めもり 5つで 5ふん" },
        ],
        check: q("なんぷん?", 5, { fig: { k: "clock", h: 4, m: 5 }, hint: "12から 1まで めもりは 5つ。1めもりが 1ぷんだよ。" }),
      },
      {
        title: "5、10、15…と かぞえる",
        body: [
          { t: "say", who: "harasensei", text: "すうじの ところを 5ずつ 数{かぞ}えると はやいよ。とけいの 外{そと}がわに 5、10、15… と 書{か}いて みたよ。" },
          { t: "diagram", d: { k: "e", id: "s1-tokei-5zutsu" }, caption: "ながい はりが 3の ところは 15ふん" },
        ],
        check: q("なんぷん?", 10, { fig: { k: "clock", h: 4, m: 10 }, hint: "1で 5ふん。2は 5、10 と 5ずつ 数{かぞ}えよう。" }),
        more: [
          ch("何{なん}じ なんぷん?", "4じ15ふん", ["4じ15ふん", "4じ3ぷん"], { fig: { k: "clock", h: 4, m: 15 }, hint: "ながい はりは 3。3は 5、10、15 と 5ずつ 数{かぞ}えて 15ふん。" }),
        ],
      },
      {
        title: "みじかい はりが あいだに ある とき",
        body: [
          { t: "say", who: "harasensei", text: "みじかい はりは すうじの あいだに あることが 多{おお}いよ。さっき とおりすぎた すうじを 読{よ}むよ。" },
          { t: "diagram", d: { k: "e", id: "s1-tokei-aida" }, caption: "8を とおりすぎて 9の 前{まえ}。ながい はりは 4で 20ぷん。8じ20ぷん" },
        ],
        check: ch("何{なん}じ なんぷん?", "6じ20ぷん", ["6じ20ぷん", "7じ20ぷん"], { fig: { k: "clock", h: 6, m: 20 }, hint: "みじかい はりは 6を とおりすぎて、7の 前{まえ}。まだ 7じに なって いないよ。" }),
      },
      {
        title: "めもりを 1つずつ かぞえる",
        body: [
          { t: "say", who: "harasensei", text: "すうじの ところから、めもりを 1つずつ かぞえる ときも あるよ。みじかい はりは 2を すぎて 3の 前{まえ}だから、2じだね。" },
          { t: "diagram", d: { k: "e", id: "s1-tokei-48" }, caption: "6で 30ぷん。1、2、3 と かぞえて 33ぷん。2じ33ぷん" },
        ],
        check: ch("何{なん}じ なんぷん?", "6じ52ふん", ["6じ52ふん", "7じ52ふん"], { fig: { k: "clock", h: 6, m: 52 }, hint: "ながい はりは 10の ところから めもり 2つ。50から 1、2 と かぞえて 52ふん。みじかい はりは 7の 前{まえ}。" }),
      },
    ],
    teach: {
      flow: ["実物の時計で、長い針を1目盛りずつ動かして見せます。", "数字のところは5ずつ数えると速いことに気づかせます。"],
      stuck: [["短い針を次の数字で読む", "長い針をゆっくり一周させ、短い針が次の数字に着くのは「ちょうど」のときだけだと見せます。"]],
    },
  },

  "zu-de-kangaeru": {
    steps: [
      {
        title: "ぼくの まえに 4人",
        body: [
          { t: "say", who: "harasensei", text: "お話{はなし}を 絵{え}に かいて ならべると、数{かぞ}えて とけるよ。「ぼくの 前{まえ}に 4人{にん}、うしろに 3人{にん}」を 絵{え}に して みよう。" },
          { t: "diagram", d: { k: "e", id: "s1-zu-boku" }, caption: "ぼくの 前{まえ}に 4人{にん}、うしろに 3人{にん}。ぼくも いれて 8人{にん}" },
        ],
        check: q("ぼくの まえに 3人{にん}、うしろに 2人{ふたり}。ぜんぶで なん人{にん}?", 6, { hint: "ぼくを わすれないでね。3 + 1 + 2 だよ。", help: { k: "row", items: ["boy", "girl", "boy", "girl", "boy", "girl"], mark: [3], front: "left" } }),
      },
      {
        title: "「前{まえ}から 4ばんめ」は ちがうよ",
        body: [
          { t: "say", who: "harasensei", text: "「前{まえ}から 4ばんめ」と「ぼくの 前{まえ}に 4人{にん}」は ちがうよ。ならべて くらべて みよう。" },
          { t: "diagram", d: { k: "e", id: "s1-zu-mae" }, caption: "「前{まえ}から 4ばんめ」は ゆいさんを いれて 4人{にん}。「ぼくの 前{まえ}に 4人{にん}」は ぼくは べつ" },
        ],
        check: q("3ばんめの 人{ひと}の うしろに 5人{にん}。ぜんぶで なん人{にん}?", 8, { help: { k: "row", items: ["boy", "girl", "boy", "girl", "boy", "girl", "boy", "girl"], mark: [2], front: "left" }, hint: "前{まえ}から 3ばんめまでで 3人{にん}。その 後{うし}ろに 5人{にん}を たそう。" }),
      },
      {
        title: "のこりの 数{かず}を みる",
        body: [
          { t: "say", who: "harasensei", text: "ぜんぶで 8人{にん}。前{まえ}から 5ばんめの 人{ひと}の 後{うし}ろには、なん人{にん}かな。前{まえ}から 5ばんめまでを かこむと、のこりが 後{うし}ろだよ。" },
          { t: "fig", fig: { k: "row", items: ["boy", "girl", "boy", "girl", "boy", "girl", "boy", "girl"], mark: [0, 1, 2, 3, 4], front: "left" }, caption: "色{いろ}の ついた 5人{にん}の 後{うし}ろが のこり。8 - 5 = 3人{にん}" },
        ],
        check: q("7人{にん}の れつ。4ばんめの うしろは なん人{にん}?", 3, { fig: { k: "row", items: ["boy", "girl", "boy", "girl", "boy", "girl", "boy"], mark: [0, 1, 2, 3], front: "left" }, hint: "ぜんぶの 数{かず}から、前{まえ}から 4ばんめまでの 数{かず}を ひこう。" }),
      },
      {
        title: "すわって あまりを みる",
        body: [
          { t: "say", who: "harasensei", text: "いすが 6こ、子{こ}どもが 4人{にん}。子{こ}どもが 1人{ひとり}ずつ いすに すわるよ。だれも すわらない いすが あまり。" },
          { t: "fig", fig: { k: "match", top: 6, bottom: 4, topIcons: ["isu"], bottomIcons: ["boy", "girl"] }, caption: "上{うえ}は いす 6こ、下{した}は 子{こ}ども 4人{にん}。すわらない いすが 2こ。あまりは 2。6 - 4 = 2" },
        ],
        check: q("いすは いくつ あまる?", 3, { fig: { k: "match", top: 8, bottom: 5, topIcons: ["isu"], bottomIcons: ["boy", "girl"] }, hint: "子{こ}どもが 1人{ひとり}ずつ すわって、すわらない いすを 数{かぞ}えよう。" }),
      },
      {
        title: "「〜より おおい」を テープで",
        body: [
          { t: "say", who: "harasensei", text: "白{しろ}い 花{はな}は、赤{あか}い 花{はな}より 2ほん 多{おお}いよ。テープに すると どちらが いくつ 多{おお}いか 見{み}える。" },
          { t: "fig", fig: { k: "tape", rows: [{ label: "あか", parts: [{ len: 4, text: "4" }] }, { label: "しろ", parts: [{ len: 4, text: "4" }, { len: 2, text: "2 おおい" }] }] }, caption: "しろは、あかの 4ほんと おなじ ぶんと、あと 2ほん。4 + 2 = 6" },
        ],
        check: q("しろは あかより 3ぼん 多{おお}い。しろは なんぼん?", 9, { fig: { k: "tape", rows: [{ label: "あか", parts: [{ len: 6, text: "6" }] }, { label: "しろ", parts: [{ len: 6, text: "6" }, { len: 3, text: "?", q: true }] }] }, hint: "しろは あかの 6ぽんに、3ぼん たした 数{かず}だよ。" }),
      },
    ],
    teach: {
      flow: ["お話を読んだら、まず●や絵で図にかかせます。式はそのあと。", "「何番目」と「何人」が混ざる問題は、図に番号を書き込ませます。"],
      stuck: [["式から考えようとして止まる", "「まず絵にしてみよう」と声をかけ、●で並べさせます。"]],
    },
  },

  "katachi-zukuri": {
    steps: [
      {
        title: "さんかく 2まいを くっつける",
        body: [
          { t: "say", who: "harasensei", text: "さんかくの いろいたが 1まい あるね。もう 1まい くっつけると、どんな 形{かたち}に なるかな。" },
          { t: "fig", fig: { k: "tiles", cells: [[0, 0, 0]] }, caption: "1まい" },
          { t: "say", who: "harasensei", text: "ながい へんどうしを くっつけて みたよ。" },
          { t: "fig", fig: { k: "tiles", cells: [[0, 0, 0], [0, 0, 2]] }, caption: "しかくに なった!" },
        ],
        check: q("さんかくは なんまい?", 2, { fig: { k: "tiles", cells: [[0, 0, 0], [0, 0, 2]] }, hint: "いろいたの さかいめの せんを たどって かぞえよう。" }),
      },
      {
        title: "しかくを ならべて おおきく",
        body: [
          { t: "say", who: "harasensei", text: "しかく 1つを 2つ ならべると、ながい しかくに なるよ。4つ ならべると 大{おお}きな しかくに なるよ。" },
          { t: "fig", fig: { k: "tiles", cells: [[0, 0, 0], [0, 0, 2]] }, caption: "しかく 1つ" },
          { t: "fig", fig: { k: "tiles", cells: [[0, 0, 0], [0, 0, 2], [1, 0, 0], [1, 0, 2]] }, caption: "しかくを 2つ ならべた ながい しかく" },
          { t: "fig", fig: { k: "tiles", cells: [[0, 0, 0], [0, 0, 2], [1, 0, 0], [1, 0, 2], [0, 1, 0], [0, 1, 2], [1, 1, 0], [1, 1, 2]] }, caption: "しかくを 4つ ならべた 大{おお}きな しかく" },
        ],
        check: q("さんかくは なんまい?", 3, { fig: { k: "tiles", cells: [[0, 0, 0], [0, 0, 2], [1, 0, 0]] }, hint: "いろいたの さかいめの せんを たどって かぞえよう。" }),
      },
      {
        title: "むきを かえて ならべる",
        body: [
          { t: "say", who: "harasensei", text: "おなじ いろいたでも、むきを かえて ならべると、ちがう 形{かたち}に なるよ。1まいずつ まわして おいて みよう。" },
          { t: "fig", fig: { k: "tiles", cells: [[0, 0, 1], [1, 0, 2], [0, 1, 0], [1, 1, 3]] }, caption: "ななめの しかく" },
          { t: "fig", fig: { k: "tiles", cells: [[0, 0, 2], [0, 1, 0], [0, 1, 2], [1, 1, 2]] }, caption: "大{おお}きな さんかく" },
        ],
        check: q("さんかくは なんまい?", 4, { fig: { k: "tiles", cells: [[0, 0, 2], [0, 1, 0], [0, 1, 2], [1, 1, 2]] }, hint: "いろいたの さかいめの せんを たどって かぞえよう。", then: "4まいで 大{おお}きな さんかく。ななめの しかくと おなじ 4まいだよ。" }),
      },
    ],
    teach: {
      flow: ["色板を実際に並べ、作った形に名前を付けさせます。", "「何枚でできた?」と数を問い、形と数をつなげます。"],
      stuck: [["向きを変えられない", "1枚ずつ回して置いてみせ、向きを変えると別の形に使えることを見せます。"]],
    },
  },

  matome: {
    steps: [],
    teach: {
      flow: [
        "1年間の単元から、つまずいたところだけを選んでやり直します。全部をやり直す必要はありません。",
        "答えが合っていても、「どうやって考えた?」と聞き、図や言葉で説明させます。",
      ],
      stuck: [["くり上がり・くり下がりで止まる", "単元3(いくつといくつ)の10の組み合わせに戻るのが近道です。"]],
    },
  },
};
