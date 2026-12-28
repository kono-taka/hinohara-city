// 「お子さんの年齢・時期から さがす」(/kosodate/nenrei) のデータは、ここ1か所に置く。
// 書くのは、各詳細ページ(href の先)に書いてあることだけ。詳細ページを直したら、ここも見直す。
// 見直す時期: 年度が替わる3月末と、制度が変わったとき。日付は年から書く。

export type Item = {
  label: string;
  href: string;
  /** 一言の中身（期限や条件はここに） */
  note: string;
  /** 期限・受付期間。出来事から数えるものと、受付期間のものがある */
  when?: { kind: "event" | "window"; text: string };
  /** どこへ（場所・部署） */
  where?: string;
};

export type Period = {
  id: string;
  title: string;
  /** 年齢の言い方（満年齢か、年度か） */
  age: string;
  apply: Item[]; // 申請・申込が必要なもの
  receive: Item[]; // 届く・受けられるもの
};

export const PERIODS: Period[] = [
  {
    id: "ninshin",
    title: "妊娠中",
    age: "妊娠がわかったときから出産まで",
    apply: [
      { label: "妊娠届・母子健康手帳", href: "/kenko/kosodate/kenshin", note: "妊娠がわかったら、最初に手続きします。くわしい手順は、健康推進課へお問い合わせください。", where: "健康推進課（市役所3階）" },
      { label: "出産育児一時金", href: "/kenko/kokuho", note: "国民健康保険に入っている方に、原則50万円が支給されます。", where: "国保係（市役所3階）" },
    ],
    receive: [
      { label: "育児相談", href: "/kenko/kosodate/kenshin", note: "妊娠・出産・育児の相談は、健康推進課（市役所3階）で随時受け付けています。" },
    ],
  },
  {
    id: "umareta",
    title: "0歳（生まれてすぐ）",
    age: "満0歳。生まれた日から1歳の誕生日の前日まで",
    apply: [
      { label: "児童手当の申請", href: "/kenko/kosodate/jidoteate", note: "遅れると、受給が翌月からになる場合があります。マイナポータルからも申請できます。", when: { kind: "event", text: "出生の翌日から15日以内" }, where: "子育て支援課（市役所3階）" },
      { label: "子ども医療費の「医療費助成受給券」", href: "/kenko/kokuho/joshi", note: "出生後に申請します。高校3年生（18歳になった日以後の最初の3月31日）まで、自己負担分が助成されます。", where: "市民課または子育て支援課" },
      { label: "保育所・認定こども園の入所申込", href: "/kenko/kosodate/nyusho", note: "令和9年4月入所分の一次申込は終わっています。二次申込は次の期間です。", when: { kind: "window", text: "令和9年1月6日〜1月31日（令和9年4月入所分）" }, where: "子育て支援課 保育係（市役所3階）" },
    ],
    receive: [
      { label: "3〜4か月健診・9〜10か月健診", href: "/kenko/kosodate/kenshin", note: "市保健センターで受けられます（無料）。個別に通知が届きます。" },
    ],
  },
  {
    id: "ichi-ni",
    title: "1〜2歳",
    age: "満1歳から、3歳の誕生日の前日まで",
    apply: [
      { label: "保育所・認定こども園の入所申込", href: "/kenko/kosodate/nyusho", note: "0〜2歳は、世帯の所得に応じた保育料です。二次申込は次の期間です。", when: { kind: "window", text: "令和9年1月6日〜1月31日（令和9年4月入所分）" }, where: "子育て支援課 保育係（市役所3階）" },
    ],
    receive: [
      { label: "1歳6か月健診・2歳児歯科健診", href: "/kenko/kosodate/kenshin", note: "市保健センターで受けられます（無料）。個別に通知が届きます。" },
      { label: "子育て支援センター「ひのはらキッズひろば」", href: "/kenko/kosodate/center", note: "市内に住む就学前のお子さんと保護者が、無料・予約なしで使えます。", where: "市民文化センター1階" },
    ],
  },
  {
    id: "san-go",
    title: "3〜5歳",
    age: "満3歳から、小学校に入る前まで",
    apply: [
      { label: "保育所・認定こども園の入所申込", href: "/kenko/kosodate/nyusho", note: "3〜5歳は、幼児教育・保育の無償化の対象です。二次申込は次の期間です。", when: { kind: "window", text: "令和9年1月6日〜1月31日（令和9年4月入所分）" }, where: "子育て支援課 保育係（市役所3階）" },
    ],
    receive: [
      { label: "3歳児健診", href: "/kenko/kosodate/kenshin", note: "市保健センターで受けられます（無料）。個別に通知が届きます。" },
      { label: "就学前健診", href: "/kenko/kosodate/kenshin", note: "小学校に入る年の10〜11月に、市立小学校で受けます。通知書が個別に郵送されます。" },
    ],
  },
  {
    id: "shogakusei",
    title: "小学生",
    age: "小学校に通う1〜6年生",
    apply: [
      { label: "放課後児童クラブ（学童保育）", href: "/kenko/kosodate/gakudo", note: "保護者が就労などで昼間家庭にいない方が対象です。4月入所の受付は次の期間です。随時入所は、空き状況を確かめてから申し込みます。", when: { kind: "window", text: "2月1日〜3月15日（4月入所分）" }, where: "子育て支援課（市役所3階）" },
      { label: "就学援助", href: "/kyoiku/gakko", note: "学用品費など、経済的な支援です。条件と申請は、このページにあります。" },
    ],
    receive: [
      { label: "不登校・教育相談", href: "/kyoiku/gakko", note: "教育支援センターを利用できます。" },
    ],
  },
  {
    id: "chukosei",
    title: "中学生・高校生年代",
    age: "中学生から、18歳になった日以後の最初の3月31日まで",
    apply: [
      { label: "就学援助（中学生）", href: "/kyoiku/gakko", note: "学用品費など、経済的な支援です。条件と申請は、このページにあります。" },
    ],
    receive: [
      { label: "児童手当", href: "/kenko/kosodate/jidoteate", note: "高校生年代まで支給されます。受給中の方は、住所や口座が変わったときに届け出ます。" },
      { label: "子ども医療費助成", href: "/kenko/kokuho/joshi", note: "高校3年生（18歳になった日以後の最初の3月31日）まで、自己負担分が助成されます。" },
    ],
  },
];

// 出来事から始まる手続き。年齢より、出来事のほうが分かりやすい人のための入口
export const EVENTS: { label: string; to: string; note: string }[] = [
  { label: "子どもが生まれた", to: "#umareta", note: "児童手当は、出生の翌日から15日以内に申請します。" },
  { label: "日野原市に引っ越してきた", to: "#tennyu", note: "児童手当は転入の翌日から15日以内。医療費助成の受給券も申請します。" },
  { label: "保育所に預けたい", to: "/kenko/kosodate/nyusho", note: "令和9年4月入所分の二次申込は、1月6日から1月31日です。" },
  { label: "小学校に上がる", to: "#shogakusei", note: "就学前健診は10〜11月。学童は2月1日から受け付けます。" },
];
