import type { Course, Unit } from "./types";

/*
 * まなびのはらっぱ 5年 外国語(英語)
 * 小学校学習指導要領(平成29年告示)第2章 第10節 外国語 〔第5学年及び第6学年〕(cs は 5・6年で共有し、gaikoku6 が import する)。年間の標準授業時数は70単位時間。
 * 5年から教科。聞く・読む・話す(やり取り・発表)・書くの5つの領域。読む・書くは、音声で十分に慣れ親しんだ語句や表現から。
 */
export const cs: Record<string, string> = {
  L1: "聞くこと: ゆっくりはっきりと話されれば、自分のことや身近で簡単な事柄について、簡単な語句や基本的な表現を聞き取ることができるようにする。日常生活に関する身近で簡単な事柄について、具体的な情報を聞き取ることができるようにする(2(1)ア・イ)",
  R1: "読むこと: 活字体で書かれた文字を識別し、その読み方を発音することができるようにする。音声で十分に慣れ親しんだ簡単な語句や基本的な表現の意味が分かるようにする(2(2)ア・イ)",
  S1: "話すこと[やり取り]: 基本的な表現を用いて指示、依頼をしたり、それらに応じたりすることができるようにする。日常生活に関する身近で簡単な事柄について、自分の考えや気持ちなどを、簡単な語句や基本的な表現を用いて伝え合うことができるようにする。その場で質問をしたり質問に答えたりして、伝え合うことができるようにする(2(3)ア・イ・ウ)",
  S2: "話すこと[発表]: 日常生活に関する身近で簡単な事柄について、簡単な語句や基本的な表現を用いて話すことができるようにする。自分のことについて、伝えようとする内容を整理した上で、簡単な語句や基本的な表現を用いて話すことができるようにする(2(4)ア・イ・ウ)",
  W1: "書くこと: 大文字、小文字を活字体で書くことができるようにする。語順を意識しながら音声で十分に慣れ親しんだ簡単な語句や基本的な表現を書き写すことができるようにする。自分のことや身近で簡単な事柄について、例文を参考に、音声で十分に慣れ親しんだ簡単な語句や基本的な表現を用いて書くことができるようにする(2(5)ア・イ)",
  K1: "英語の特徴やきまり: 音声(現代の標準的な発音、語と語の連結による音の変化、語や句、文における基本的な強勢、文における基本的なイントネーション、文における基本的な区切り)、文字及び符号、語(600〜700語程度)、文及び文構造(3(1)イ(ア)〜(オ))",
  K2: "言語の働き: 挨拶、自己紹介、買物、食事、道案内、旅行などの場面と、気持ちを伝える、事実・情報を伝える、考えや意図を伝える、相手の行動を促すなどの働き(3(2)ア・イ)",
};

const units: Unit[] = [
  {
    slug: "my-name",
    no: 1,
    title: "Hello, everyone. 自こしょうかい",
    toi: "自分の 名前、英語で どう つたえる?",
    term: 1,
    hours: 8,
    cs: ["S2", "W1", "K2"],
    aim: "名前のつづりや好きなもの・ほしいものを伝える自己紹介をし、名前を大文字で書き写す。",
    intro: [
      { t: "photo", src: "/manabi/photo/gaikoku5-my-name.webp", w: 1200, h: 896, alt: "5年生が、みんなの前で自こしょうかいをしている" },
      { t: "say", who: "hinopon", text: "5年生{ねんせい}から、英語{えいご}は教科{きょうか}になるぽん。まずは自分{じぶん}のことを伝{つた}えよう!" },
      { t: "say", who: "harasensei", text: "ほうほう、名前{なまえ}と、好{す}きなものを英語{えいご}で言{い}ってみよう。" },
    ],
    learn: [
      { t: "diagram", d: { k: "flow", items: [{ icon: "noppy", text: "Hello. My name is Noppy." }, { icon: "noppy", text: "N-O-P-P-Y. Noppy." }, { icon: "noppy", text: "I like soccer." }, { icon: "noppy", text: "Thank you." }] }, caption: "自己{じこ}紹介{しょうかい}の流{なが}れ" },
      { t: "p", text: "How do you spell your name? と聞{き}かれたら、アルファベットを1文字{もじ}ずつ言{い}う。" },
      { t: "key", text: "My name is 〇〇. I like 〇〇. で、自分{じぶん}のことを伝{つた}える。" },
    ],
    practice: [
      { q: "名前{なまえ}のつづりを聞{き}く言{い}い方{かた}は?", a: "How do you spell your name?", choices: ["How do you spell your name?", "How are you?", "What's this?"] },
      { q: "「サッカーが好{す}き」は?", a: "I like soccer.", choices: ["I like soccer.", "I am soccer.", "I play like."] },
    ],
    think: ["自己{じこ}紹介{しょうかい}で、相手{あいて}に覚{おぼ}えてもらうための工夫{くふう}は?"],
    kurashi: "家族{かぞく}に、英語{えいご}で自己{じこ}紹介{しょうかい}をしてみよう。",
    home: "子どもの英語の自己紹介を聞いて、好きなものについて質問してみてください。",
    teach: {
      flow: [
        "大人が先に Hello. My name is 〇〇. I like 〇〇. と自己紹介をして見せ、何を言ったかを推測させます。",
        "My name is 〇〇. を言う練習をし、次に How do you spell your name? と聞いて、名前をアルファベットで1文字ずつ言わせます。",
        "I like 〇〇. で好きなものを加え、ペアで自己紹介し合います。",
        "言えるようになった自分の名前を、大文字で4線に書き写します。",
      ],
      stuck: [
        ["アルファベットの名前の読み方(エイ・ビー・シー)があやふや", "名前に使う文字だけを、音声を聞いてまねる練習を先にします。"],
        ["ローマ字のつづりで迷う(し=shi か si か)", "パスポートなどで使われるヘボン式(shi, chi, tsu など)を示し、1つに決めて書かせます。"],
        ["I am soccer. のように言ってしまう", "好きなものを言うときは I like から始める、と型を声に出してくり返します。"],
      ],
    },
    wake: {
      scenes: [
        { photo: "/manabi/photo/wake-gaikoku5-my-name-1.webp", icon: "school", text: "新{あたら}しいALTの先生{せんせい}に自己{じこ}紹介{しょうかい}する。" },
        { icon: "star", text: "外国{がいこく}の友{とも}だちと、名前{なまえ}のつづりを教{おし}え合{あ}う。" },
        { icon: "home", text: "外国{がいこく}から来{き}た人{ひと}に、名前{なまえ}を伝{つた}える。" },
      ],
      wow: "名前{なまえ}を伝{つた}えることは、友{とも}だちになる第一歩{だいいっぽ}なんだ。つづりまで言{い}えると、相手{あいて}にしっかり覚{おぼ}えてもらえるよ。",
    },
  },
  {
    slug: "birthday",
    no: 2,
    title: "When is your birthday? 月と 日にち",
    toi: "たん生日は、英語で どう 言う?",
    term: 1,
    hours: 8,
    cs: ["S1", "L1", "K1"],
    aim: "月の名前と日にち(first, second, third…)を使い、たんじょう日を聞いたり答えたりする。",
    intro: [
      { t: "photo", src: "/manabi/photo/gaikoku5-birthday.webp", w: 1200, h: 896, alt: "たんじょう日のケーキをかこむ5年生" },
      { t: "say", who: "noppy", face: "think", text: "たんじょう日{ひ}を英語{えいご}で言{い}うと、「何月{なんがつ}何日{なんにち}」はどうなるの?" },
      { t: "say", who: "harasensei", text: "ほうほう、月{つき}の言{い}い方{かた}と、日{ひ}にちの言{い}い方{かた}があるよ。まず自分{じぶん}のたんじょう日{ひ}を言{い}ってみよう。" },
    ],
    learn: [
      { t: "diagram", d: { k: "steps", items: [{ text: "1月{がつ} January / 2月{がつ} February / 3月{がつ} March …" }, { text: "4月1日{しがつついたち} April 1st(first) / 4月{がつ}2日{ふつか} April 2nd(second) / 4月{がつ}3日{みっか} April 3rd(third) …" }, { text: "My birthday is April 5th(fifth)." }] }, caption: "月{つき}と日{ひ}にちの言{い}い方{かた}" },
      { t: "key", text: "When is your birthday? と聞{き}き、My birthday is April 5th. のように答{こた}える。" },
    ],
    game: {
      title: "月の じゅんばん",
      game: { kind: "order", rounds: [{ prompt: "1がつから じゅんに ならべよう", items: ["January", "February", "March", "April"] }] },
    },
    practice: [
      { q: "4月{がつ}は?", a: "April", choices: ["April", "August", "March"] },
      { q: "「3日{みっか}」は?", a: "third", choices: ["third", "three", "first"] },
      { q: "たんじょう日{ひ}を聞{き}く言{い}い方{かた}は?", a: "When is your birthday?", choices: ["When is your birthday?", "How old are you?", "What day is it?"] },
    ],
    think: ["友{とも}だちのたんじょう日{ひ}を聞{き}いて、カレンダーを作{つく}ろう。"],
    kurashi: "家族{かぞく}のたんじょう日{ひ}を英語{えいご}で言{い}ってみよう。",
    home: "家族の誕生日を英語で言い合うと、月と日付の言い方が自然に身につきます。",
    teach: {
      flow: [
        "大人が My birthday is 〇〇. と言い、何月何日かを当てさせます。",
        "月の名前を、歌やチャンツで聞いてまねて言います。",
        "first・second・third など日にちの言い方を、1〜3から順に聞いて言います。",
        "When is your birthday? と聞き合い、友だちのたんじょう日を聞き取って表にします。",
      ],
      stuck: [
        ["three と third、five と fifth を混同する", "数(いくつ)と順番(何番目)のちがいを、カレンダーを指しながら確かめます。"],
        ["月の名前が多くて覚えられない", "まず自分と家族のたんじょう月だけを言えるようにし、少しずつ増やします。"],
      ],
    },
    wake: {
      scenes: [
        { photo: "/manabi/photo/wake-gaikoku5-birthday-1.webp", icon: "star", text: "外国{がいこく}の友{とも}だちに、たんじょう日{にち}カードを書{か}く。" },
        { icon: "school", text: "学級{がっきゅう}のたんじょう日{にち}カレンダーを作{つく}る。" },
        { icon: "home", text: "家族{かぞく}のお祝{いわ}いの日{ひ}を英語{えいご}で言{い}う。" },
      ],
      wow: "英語{えいご}の月{つき}の名前{なまえ}には、むかしのローマの神{かみ}さまや皇帝{こうてい}の名前{なまえ}が入{はい}っているものもあるんだ。",
    },
  },
  {
    slug: "i-can",
    no: 3,
    title: "I can swim. できる こと",
    toi: "「できる」は、英語で どう 言う?",
    term: 1,
    hours: 8,
    cs: ["S2", "S1", "K2"],
    aim: "I can 〜. / Can you 〜? を使い、自分や友だちのできることを伝え合い、He / She can 〜. で人をしょうかいする。",
    intro: [
      { t: "photo", src: "/manabi/photo/gaikoku5-i-can.webp", w: 1200, h: 896, alt: "校庭で、5年生がそれぞれ得意なことをしている" },
      { t: "say", who: "noppy", face: "think", text: "「ぼくは速{はや}く走{はし}れるよ」って、英語{えいご}でどう言{い}うの?" },
      { t: "say", who: "harasensei", text: "ほうほう、「できること」を伝{つた}える言{い}い方{かた}があるよ。自分{じぶん}ができることを考{かんが}えてみよう。" },
    ],
    learn: [
      { t: "diagram", d: { k: "flow", items: [{ icon: "noppy", text: "Can you swim?" }, { icon: "hinopon", text: "Yes, I can. I can swim fast." }, { icon: "noppy", text: "Can you cook?" }, { icon: "hinopon", text: "No, I can't." }] }, caption: "できることを聞{き}く・答{こた}える" },
      { t: "p", text: "友{とも}だちをしょうかいするときは、She can play the piano. のように He / She を使{つか}う。" },
      { t: "diagram", d: { k: "kinds", groups: [{ title: "自分{じぶん}のこと", icon: "boy", items: ["I can swim."] }, { title: "男{おとこ}の子{こ}のこと", icon: "boy", items: ["He can swim."] }, { title: "女{おんな}の子{こ}のこと", icon: "girl", items: ["She can play the piano."] }] }, caption: "だれのことかで、はじめの言葉{ことば}が変{か}わる" },
      { t: "key", text: "I can 〇〇. でできること、Can you 〇〇? で相手{あいて}に聞{き}く。" },
    ],
    practice: [
      { q: "「泳{およ}げる?」と聞{き}くのは?", a: "Can you swim?", choices: ["Can you swim?", "Do you swim?", "Are you swim?"] },
      { q: "「できないよ」の答{こた}えは?", a: "No, I can't.", choices: ["No, I can't.", "No, I don't.", "Yes, I can."] },
      { q: "女{おんな}の子{こ}をしょうかいするときに使{つか}うのは?", a: "She", choices: ["She", "He", "I"] },
    ],
    think: ["友{とも}だちの「すてきなできること」を、He / She can で伝{つた}えよう。"],
    kurashi: "家族{かぞく}ができることを3つ、英語{えいご}で言{い}ってみよう。",
    home: "家族のできることを英語で紹介し合うと、お互いのよさに気づくきっかけにもなります。",
    teach: {
      flow: [
        "大人が I can swim. などと動作をつけて言い、意味を推測させます。",
        "I can 〇〇. で自分のできることを言い、次に Can you 〇〇? と聞く言い方を聞いてまねます。",
        "Yes, I can. / No, I can't. で答える練習をし、ペアで聞き合います。",
        "聞き取った友だちのできることを、He / She can 〇〇. で紹介します。",
      ],
      stuck: [
        ["Do you swim? や Are you swim? と言ってしまう", "「できるかを聞くときは Can you」と1つにしぼり、動作のカードでくり返し練習します。"],
        ["He と She を取りちがえる", "紹介する人の写真や絵を指しながら言わせます。"],
        ["できないことを言うのをいやがる", "No, I can't. でも大丈夫だと伝え、大人ができないことを先に言って見せます。"],
      ],
    },
    wake: {
      scenes: [
        { photo: "/manabi/photo/wake-gaikoku5-i-can-1.webp", icon: "run", text: "クラブで、得意{とくい}なことを伝{つた}える。" },
        { icon: "star", text: "友{とも}だちのよいところを、みんなにしょうかいする。" },
        { icon: "school", text: "外国{がいこく}の学校{がっこう}の子{こ}と、できることを伝{つた}え合{あ}う。" },
      ],
      wow: "I can は、自分{じぶん}のよさを伝{つた}える言葉{ことば}。He / She can は、友{とも}だちのよさを伝{つた}える言葉{ことば}なんだ。",
    },
  },
  {
    slug: "where-is",
    no: 4,
    title: "Where is the station? 道あんない",
    toi: "駅は どこ? と 聞かれたら?",
    term: 2,
    hours: 8,
    cs: ["S1", "L1", "K2"],
    aim: "Go straight. / Turn right (left). / It's on your right. などを使って、地図を見ながら道を聞いたり案内したりする。",
    intro: [
      { t: "photo", src: "/manabi/photo/gaikoku5-where-is.webp", w: 1200, h: 896, alt: "外国の旅行者に、5年生が道を聞かれている" },
      { t: "say", who: "noppy", face: "think", text: "外国{がいこく}の人{ひと}に駅{えき}の場所{ばしょ}を聞{き}かれたら、どうしよう?" },
      { t: "say", who: "harasensei", text: "ほうほう、場所{ばしょ}の聞{き}き方{かた}と、案内{あんない}の言{い}い方{かた}を言{い}ってみよう。" },
    ],
    learn: [
      { t: "diagram", d: { k: "flow", items: [{ text: "Go straight.(まっすぐ進{すす}む)" }, { text: "Turn right at the second corner.(2つ目{め}の角{かど}を右{みぎ}に曲{ま}がる)" }, { text: "It's on your left.(左手{ひだりて}にある)" }] }, caption: "道案内{みちあんない}の言{い}い方{かた}" },
      { t: "key", text: "Where is 〇〇? で聞{き}き、Go straight. / Turn right. で案内{あんない}する。" },
    ],
    game: {
      title: "道あんないの じゅんばん",
      game: { kind: "order", rounds: [{ prompt: "あんないの じゅんに ならべよう", items: ["Go straight.", "Turn right.", "It's on your left."] }] },
    },
    practice: [
      { q: "「まっすぐ進{すす}んで」は?", a: "Go straight.", choices: ["Go straight.", "Turn left.", "Stop here."] },
      { q: "「右{みぎ}に曲{ま}がって」は?", a: "Turn right.", choices: ["Turn right.", "Turn left.", "Go back."] },
      { q: "場所{ばしょ}を聞{き}く言{い}い方{かた}は?", a: "Where is the station?", choices: ["Where is the station?", "What is the station?", "Who is the station?"] },
    ],
    think: ["学校{がっこう}から駅{えき}までの道{みち}を、英語{えいご}で案内{あんない}できるかな?"],
    kurashi: "家{いえ}から近{ちか}くのお店{みせ}までの道{みち}を、英語{えいご}で言{い}ってみよう。",
    home: "近所の地図を見ながら英語で道案内ごっこをすると、実際に使える力がつきます。",
    teach: {
      flow: [
        "「外国の人に駅の場所を聞かれたら?」と聞き、地図を用意します。",
        "Go straight. / Turn right. / Turn left. を、体を動かしながら聞いてまねます。",
        "Where is 〇〇? と聞く言い方と、It's on your right. のように答える言い方を加えます。",
        "地図を使い、ペアで道を聞いたり案内したりします。",
      ],
      stuck: [
        ["right と left を取りちがえる", "地図の上で、案内される人の向きに合わせて体を回してから言わせます。"],
        ["文が長くなると言えない", "Turn right. だけ、次に at the second corner を加える、と少しずつのばします。"],
      ],
    },
    wake: {
      scenes: [
        { photo: "/manabi/photo/wake-gaikoku5-where-is-1.webp", icon: "car", text: "日野原{ひのはら}に来{き}た観光客{かんこうきゃく}に道{みち}を教{おし}える。" },
        { icon: "star", text: "外国旅行{がいこくりょこう}で、地図{ちず}を見{み}ながら道{みち}を聞{き}く。" },
        { icon: "school", text: "校内{こうない}を、英語{えいご}で案内{あんない}する。" },
      ],
      wow: "道案内{みちあんない}ができると、こまっている人{ひと}を英語{えいご}で助{たす}けられるんだ。英語{えいご}は、人{ひと}の役{やく}に立{た}つ道具{どうぐ}だよ。",
    },
  },
  {
    slug: "order",
    no: 5,
    title: "What would you like? 注文",
    toi: "お店で、英語で 注文できる?",
    term: 2,
    hours: 8,
    cs: ["S1", "K2", "L1"],
    aim: "What would you like? / I'd like 〜. / How much? を使い、レストランやお店で注文したり値段を聞いたりする。",
    intro: [
      { t: "photo", src: "/manabi/photo/gaikoku5-order.webp", w: 1200, h: 896, alt: "レストランで、5年生がメニューを指さして注文している" },
      { t: "say", who: "noppy", face: "think", text: "外国{がいこく}のレストランで、ていねいに注文{ちゅうもん}するには?" },
      { t: "say", who: "harasensei", text: "ほうほう、ていねいな頼{たの}み方{かた}があるよ。食{た}べたいものを英語{えいご}で言{い}ってみよう。" },
    ],
    learn: [
      { t: "diagram", d: { k: "flow", items: [{ icon: "harasensei", text: "What would you like?" }, { icon: "noppy", text: "I'd like pizza and orange juice." }, { icon: "noppy", text: "How much?" }, { icon: "harasensei", text: "It's 800 yen." }] }, caption: "レストランでの注文{ちゅうもん}" },
      { t: "p", text: "I want pizza. より I'd like pizza. の方{ほう}が、ていねいな言{い}い方{かた}になる。" },
      { t: "diagram", d: { k: "compare", a: { title: "I want pizza.", icon: "think", text: "ピザがほしい。(ふつうの言{い}い方{かた})" }, b: { title: "I'd like pizza.", icon: "heart", text: "ピザをお願{ねが}いします。(ていねい)" }, good: "b" }, caption: "お店{みせ}では、ていねいな言{い}い方{かた}で" },
      { t: "key", text: "What would you like? と聞{き}かれたら、I'd like 〇〇. でていねいに答{こた}える。" },
    ],
    practice: [
      { q: "ていねいに注文{ちゅうもん}する言{い}い方{かた}は?", a: "I'd like pizza.", choices: ["I'd like pizza.", "Give pizza.", "Pizza, now."] },
      { q: "値段{ねだん}を聞{き}く言{い}い方{かた}は?", a: "How much?", choices: ["How much?", "How many?", "How old?"] },
    ],
    think: ["自分{じぶん}のお店{みせ}を開{ひら}くなら、どんなメニューにする?"],
    kurashi: "家{いえ}の夕{ゆう}ごはんを、英語{えいご}で注文{ちゅうもん}するあそびをしよう。",
    home: "お店屋さんごっこで、注文する側とされる側を交代すると、表現が身につきます。",
    teach: {
      flow: [
        "メニューを見せ、「外国のレストランで、ていねいに注文するには?」と聞きます。",
        "What would you like? / I'd like 〇〇. のやりとりを聞き、店員とお客になってまねます。",
        "I want と I'd like を聞き比べ、I'd like のほうがていねいなことを確かめます。",
        "How much? と値段を聞くやりとりを加え、お店ごっこで注文と会計をします。",
      ],
      stuck: [
        ["I'd の発音が聞き取れない・言えない", "I would をゆっくり言ってから、つなげて I'd にする順で練習します。"],
        ["How much と How many を混同する", "値段は How much と、お金のカードを指しながら決めます。"],
      ],
    },
    wake: {
      scenes: [
        { photo: "/manabi/photo/wake-gaikoku5-order-1.webp", icon: "bento", text: "外国{がいこく}のレストランで注文{ちゅうもん}する。" },
        { icon: "juice", text: "カフェで、飲{の}み物{もの}をたのむ。" },
        { icon: "coin10", text: "お店{みせ}で、値段{ねだん}を聞{き}いて買{か}い物{もの}をする。" },
      ],
      wow: "ていねいな言{い}い方{かた}を知{し}っていると、相手{あいて}も気持{きも}ちよく応{こた}えてくれるんだ。英語{えいご}にも、思{おも}いやりの言葉{ことば}があるよ。",
    },
  },
  {
    slug: "daily-routine",
    no: 6,
    title: "What time do you get up? 1日の 生活",
    toi: "何時に 起きる? 英語で 話すと?",
    term: 3,
    hours: 8,
    cs: ["S2", "L1", "R1"],
    aim: "I usually get up at 6:30. のように、1日の生活を時こくとともに伝え、always / usually / sometimes の使い分けに気づく。",
    intro: [
      { t: "photo", src: "/manabi/photo/gaikoku5-daily-routine.webp", w: 1200, h: 896, alt: "朝、5年生が歯みがきをしている" },
      { t: "say", who: "noppy", face: "think", text: "外国{がいこく}の子{こ}は、朝{あさ}何時{なんじ}に起{お}きているのかな?" },
      { t: "say", who: "harasensei", text: "ほうほう、自分{じぶん}の1日{にち}を思{おも}い出{だ}してみよう。何時{なんじ}に起{お}きているかな。" },
    ],
    learn: [
      { t: "diagram", d: { k: "timeline", items: [{ text: "6:30 get up(起{お}きる)" }, { text: "7:00 eat breakfast(朝{あさ}ごはん)" }, { text: "7:40 go to school(学校{がっこう}へ行{い}く)" }, { text: "9:00 go to bed(ねる)" }] }, caption: "1日{にち}の生活{せいかつ}" },
      { t: "diagram", d: { k: "steps", items: [{ text: "always: いつも" }, { text: "usually: たいてい" }, { text: "sometimes: ときどき" }] }, caption: "どのくらいするか" },
      { t: "key", text: "What time do you 〇〇? で聞{き}き、I usually 〇〇 at 時{じ}こく. で答{こた}える。" },
    ],
    practice: [
      { q: "「たいてい」は?", a: "usually", choices: ["usually", "always", "sometimes"] },
      { q: "「起{お}きる」は?", a: "get up", choices: ["get up", "go to bed", "go home"] },
    ],
    think: ["外国{がいこく}の子{こ}と自分{じぶん}の1日{にち}をくらべて、ちがう所{ところ}はあるかな?"],
    kurashi: "自分{じぶん}の1日{にち}を英語{えいご}で書{か}き、家族{かぞく}に読{よ}んで聞{き}かせよう。",
    home: "時計を見ながら「What time is it?」と聞き合うと、時刻の言い方に慣れます。",
    teach: {
      flow: [
        "「外国の子は、朝何時に起きているのかな?」と聞き、自分の1日を思い出させます。",
        "get up・eat breakfast・go to school・go to bed を、絵カードと時計で聞いてまねます。",
        "What time do you get up? と聞き、I usually get up at 6:30. で答えるやりとりをします。",
        "always・usually・sometimes のちがいを、するたびに丸をつける表で確かめます。",
        "自分の1日を、時刻と一緒に話して紹介します。",
      ],
      stuck: [
        ["時刻の言い方(six thirty)で止まる", "時と分を区切って言う練習を、時計の針を動かしながら先にします。"],
        ["usually と sometimes の使い分けがわからない", "1週間で何日するかを数え、7日なら always、5日くらいなら usually、2日くらいなら sometimes と目安を示します。"],
      ],
    },
    wake: {
      scenes: [
        { photo: "/manabi/photo/wake-gaikoku5-daily-routine-1.webp", icon: "sun", text: "朝{あさ}の生活{せいかつ}を英語{えいご}でしょうかいする。" },
        { icon: "school", text: "外国{がいこく}の学校{がっこう}の1日{にち}と、くらべる。" },
        { icon: "home", text: "家族{かぞく}の1日{にち}の予定{よてい}を英語{えいご}で言{い}う。" },
      ],
      wow: "世界{せかい}には、昼休{ひるやす}みに家{いえ}に帰{かえ}る国{くに}や、夕方{ゆうがた}まで学校{がっこう}がある国{くに}など、いろいろな1日{にち}があるんだ。",
    },
  },
  {
    slug: "writing-5",
    no: 7,
    title: "4本の 線に 書こう",
    toi: "英語の 文字は、なぜ 4本の 線に 書く?",
    term: 3,
    hours: 6,
    cs: ["W1", "R1", "K1"],
    aim: "大文字と小文字を4線に正しく書き、音声で慣れ親しんだ語句(自分の名前や好きなもの)を書き写す。",
    intro: [
      { t: "photo", src: "/manabi/photo/gaikoku5-writing-5.webp", w: 1200, h: 896, alt: "4本線のノートに、書きはじめようとしている手もと" },
      { t: "say", who: "noppy", face: "think", text: "小文字{こもじ}の「p」と「q」、どっちが下{した}にはみ出{だ}すんだっけ?" },
      { t: "say", who: "harasensei", text: "ほうほう、4本{ほん}の線{せん}のどこに書{か}くかを見{み}れば、わかるよ。たしかめてみよう。" },
    ],
    learn: [
      { t: "diagram", d: { k: "list", items: [{ text: "1階{かい}: a c e m n o r s u v w x z(まん中{なか}だけ)" }, { text: "2階{かい}まで: b d f h k l t(上{うえ}にのびる)" }, { text: "地下{ちか}まで: g j p q y(下{した}にのびる)" }] }, caption: "小文字{こもじ}の高{たか}さ(4本{ほん}の線{せん}で)" },
      { t: "p", text: "単語{たんご}と単語{たんご}の間{あいだ}は、小文字{こもじ}1つ分{ぶん}あける。文{ぶん}の始{はじ}めは大文字{おおもじ}、終{お}わりにはピリオド(.)を打{う}つ。" },
      { t: "key", text: "4本{ほん}の線{せん}を使{つか}うと、文字{もじ}の高{たか}さがそろって読{よ}みやすくなる。" },
    ],
    practice: [
      { q: "下{した}にのびる文字{もじ}は?", a: "p", choices: ["p", "b", "a"] },
      { q: "文{ぶん}の始{はじ}めは?", a: "おおもじ", choices: ["おおもじ", "こもじ", "すうじ"] },
      { q: "文{ぶん}の終{お}わりに打{う}つのは?", a: "ピリオド", choices: ["ピリオド", "てん", "コンマ"] },
    ],
    think: ["読{よ}みやすい字{じ}を書{か}くコツを、友{とも}だちと見{み}つけよう。"],
    kurashi: "自分{じぶん}の名前{なまえ}と好{す}きなものを、英語{えいご}で4本{ほん}の線{せん}に書{か}こう。",
    home: "英語の文字を書く時は、四線のノートを使うと形が整いやすくなります。",
    teach: {
      flow: [
        "「p と q はどっちが下にはみ出す?」と聞き、4本の線を見せます。",
        "小文字を、まん中だけ・上にのびる・下にのびるの3つに分けて確かめます。",
        "1つのなかまずつ、4線に書き写す練習をします。",
        "自分の名前や好きなものなど、音声で慣れた語句を書き写します。単語の間を小文字1つ分あけ、文の始めは大文字、終わりにピリオドを打ちます。",
      ],
      stuck: [
        ["b と d、p と q を取りちがえる", "声に出して音を言いながら書かせ、まちがえやすい組を並べて比べます。"],
        ["文字の高さがそろわない", "4本の線のうち、まん中の2本の間を色でぬり、その中に書く文字から練習します。"],
      ],
    },
    wake: {
      scenes: [
        { photo: "/manabi/photo/wake-gaikoku5-writing-5-1.webp", icon: "notebook", text: "ノートに、英語{えいご}の名前{なまえ}を書{か}く。" },
        { icon: "star", text: "外国{がいこく}の友{とも}だちに、カードを書{か}く。" },
        { icon: "book", text: "絵本{えほん}の英語{えいご}を書{か}き写{うつ}す。" },
      ],
      wow: "英語{えいご}の小文字{こもじ}は、高{たか}さで形{かたち}を見分{みわ}けているんだ。4本{ほん}の線{せん}は、読{よ}みやすさのための工夫{くふう}だよ。",
    },
  },
  {
    slug: "my-town",
    no: 8,
    title: "This is my town. わたしの まち",
    toi: "自分の まちの よさ、英語で 言える?",
    term: 3,
    hours: 8,
    cs: ["S2", "W1", "K2"],
    aim: "We have 〜. / We can 〜. を使い、日野原のよいところを英語で発表し、短い文を書き写してポスターにする。",
    intro: [
      { t: "photo", src: "/manabi/photo/gaikoku5-my-town-yama.webp", w: 1200, h: 896, alt: "山と川の見えるおかで、5年生がまちのポスターをかかげている" },
      { t: "say", who: "hinopon", text: "日野原{ひのはら}のいいところを、世界{せかい}の人{ひと}に伝{つた}えたいぽん!" },
      { t: "say", who: "harasensei", text: "ほうほう、日野原{ひのはら}のいいところを、まず3つ考{かんが}えてみよう。" },
    ],
    learn: [
      { t: "diagram", d: { k: "flow", items: [{ text: "This is Hinohara." }, { text: "We have a beautiful river." }, { text: "We can eat loquats.(びわ)" }, { text: "Please come to Hinohara!" }] }, caption: "まちのしょうかい" },
      { t: "key", text: "We have 〇〇. / We can 〇〇. で、まちのよさを伝{つた}える。" },
    ],
    practice: [
      { q: "「まちには かわが あります」は?", a: "We have a river.", choices: ["We have a river.", "We are a river.", "We like a river."] },
      { q: "「びわを たべる ことが できます」は?", a: "We can eat loquats.", choices: ["We can eat loquats.", "We have eat loquats.", "We go eat loquats."] },
    ],
    think: ["日野原{ひのはら}で、外国{がいこく}の人{ひと}に一番{いちばん}見{み}てほしい所{ところ}はどこ?"],
    kurashi: "家族{かぞく}と、日野原{ひのはら}のよいところを英語{えいご}で3つ考{かんが}えよう。",
    home: "地域の自慢を英語で考える時間は、ふるさとを見直す機会にもなります。",
    teach: {
      flow: [
        "「日野原のいいところを、世界の人に伝えたい」から、日本語でよいところを3つ考えます。",
        "This is Hinohara. / We have 〇〇. / We can 〇〇. を聞いてまねます。",
        "3つのよいところを、We have と We can のどちらで言うか決めて、話す練習をします。",
        "発表し合い、言えるようになった文を書き写してポスターにします。",
      ],
      stuck: [
        ["We have と We can の使い分けで迷う", "「ある物」は We have、「できること」は We can と、日本語のメモを2列に分けてから英語にします。"],
        ["言いたい英語の単語がわからない", "絵や写真を示して大人が英語を言い、それをまねて使う形にします。辞書で調べることより、伝えることを大切にします。"],
      ],
    },
    wake: {
      scenes: [
        { photo: "/manabi/photo/wake-gaikoku5-my-town-1.webp", icon: "star", text: "外国{がいこく}の観光客{かんこうきゃく}に、まちのよさを伝{つた}える。" },
        { icon: "school", text: "姉妹{しまい}校{こう}に、まちのしょうかいビデオを送{おく}る。" },
        { icon: "tree", text: "日野原{ひのはら}の自然{しぜん}を英語{えいご}で発信{はっしん}する。" },
      ],
      wow: "自分{じぶん}のまちを英語{えいご}でしょうかいできると、世界中{せかいじゅう}の人{ひと}と日野原{ひのはら}がつながるんだ。",
    },
  },
];

export const gaikoku5: Course = {
  slug: "gaikoku5",
  key: "gaikoku",
  lead: "自己紹介・たんじょう日・できること・道案内・注文・1日の生活・4本の線・わたしのまち。英語で伝え合おう。",
  csTitle: "外国語 第5学年及び第6学年(第5学年)",
  grade: 5,
  subject: "外国語",
  subjectKana: "えいご",
  standardHours: 70,
  cs,
  units,
  labels: { intro: "Let's try!", learn: "まなぼう", practice: "たしかめよう" },
};
