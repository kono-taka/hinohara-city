/*
 * ひのはら まなび デザインシステム(Manabi DS)
 * 市サイトのデザインとは切り離した、子ども向けWeb教材のためのデザインの決まり。
 * 色・形・文字の「値」はここと manabi.css の :root 相当(.mx)に置き、部品はこの値だけを使う。
 *
 * 3つの考え方
 *  1. はっきり: 太いふち線と濃い文字で、小さな子にも境目と押せる場所が分かる
 *  2. たのしく: あざやかな教科の色と、少しずらした影で、さわりたくなる見た目にする
 *  3. すっきり: 色は1画面で教科色+アクセント1色まで。かざりより余白で見せる
 */

export const principles = [
  { title: "シンプルに", body: "1画面で伝えることは1つ。色は教科色とおひさま色だけ。かざりより余白で見せる。" },
  { title: "うごきで、かわいく", body: "ばねのような弾み、正解のきらきら、さわると揺れるアイコン。短く、意味のある動きだけ。" },
  { title: "だれにでも", body: "大きな文字と押しやすいボタン。動きを減らす設定を守り、色だけに頼らず文字でも伝える。" },
] as const;

export const colors = {
  ink: { value: "#1e2246", name: "インク", use: "文字・イラストの線" },
  bg: { value: "#faf8f4", name: "かみ", use: "ページの地" },
  surface: { value: "#ffffff", name: "めん", use: "カード・問題" },
  sunken: { value: "#f2efe8", name: "くぼみ", use: "押せないまとまり" },
  sun: { value: "#ffd23f", name: "おひさま", use: "アクセント・たいせつ・ほめる" },
  good: { value: "#12a46b", name: "せいかい", use: "正解" },
  retry: { value: "#e0582b", name: "もういちど", use: "やり直し(責めない)" },
} as const;

/** 教科の色。1つの教科のページは、この色と おひさま色だけを使う */
export const subjectColors = {
  sansu: { value: "#3a5bff", deep: "#2440d4", soft: "#edf0ff", name: "さんすう" },
  kokugo: { value: "#ff5a4e", deep: "#d93a2f", soft: "#ffecea", name: "こくご" },
  seikatsu: { value: "#14b8a6", deep: "#0b8f81", soft: "#e2f8f5", name: "せいかつ" },
  ongaku: { value: "#8b5cf6", deep: "#6a3be0", soft: "#f1ebff", name: "おんがく" },
  zuko: { value: "#ff9f1c", deep: "#d97f00", soft: "#fff3e0", name: "ずがこうさく" },
  taiiku: { value: "#16a34a", deep: "#0f7f38", soft: "#e5f6eb", name: "たいいく" },
  doutoku: { value: "#ec4899", deep: "#c72a79", soft: "#fdebf4", name: "どうとく" },
} as const;

export type SubjectKey = keyof typeof subjectColors;

export const radius = { s: 12, m: 20, l: 28, xl: 40, pill: 999 } as const;
export const space = [4, 8, 12, 16, 24, 32, 48, 64, 96] as const;

export const type = {
  family: "Zen Maru Gothic(丸ゴシック。太さ500・700・900)",
  scale: [
    { name: "ディスプレイ", size: 72, lh: 1.12, weight: 900, ls: "-0.01em", palt: true, sample: "まなびは、どこでも ひらける。" },
    { name: "見出し1", size: 48, lh: 1.2, weight: 900, ls: "0.01em", palt: true, sample: "いくつと いくつ" },
    { name: "見出し2", size: 30, lh: 1.35, weight: 900, ls: "0.01em", palt: true, sample: "かんがえよう" },
    { name: "見出し3", size: 20, lh: 1.4, weight: 900, ls: "0.01em", palt: true, sample: "1がっき" },
    { name: "子ども本文", size: 21, lh: 1.95, weight: 500, ls: "0.04em", palt: false, sample: "5この ●を 2つの おさらに わけると、どんな わけかたが あるかな。" },
    { name: "大人本文", size: 16, lh: 1.85, weight: 500, ls: "0", palt: false, sample: "10の組み合わせをすぐ言えるようになることが、この単元の目標です。" },
    { name: "注記", size: 13, lh: 1.6, weight: 700, ls: "0.04em", palt: false, sample: "授業時数のめやす: 7単位時間" },
  ],
} as const;

export const motion = [
  { name: "dur-1 / 2", value: "120ms / 200ms", use: "押す・さわる(すぐ返す)" },
  { name: "dur-3", value: "320ms", use: "カードが持ち上がる・答えの表示" },
  { name: "dur-4", value: "560ms", use: "あらわれる・正解のはずみ・きらきら" },
  { name: "dur-5", value: "900ms", use: "ヒーローの大きな形" },
  { name: "ease-out", value: "cubic-bezier(.22,1,.36,1)", use: "あらわれる・持ち上がる(すっと止まる)" },
  { name: "ease-spring", value: "cubic-bezier(.34,1.56,.64,1)", use: "押す・ぽんっ・はずむ(少し行きすぎて戻る)" },
  { name: "stagger", value: "60ms", use: "並んだものを順番に出す" },
  { name: "scroll reveal", value: "animation-timeline: view()", use: "スクロールで見えたら出る(対応ブラウザのみ)" },
  { name: "reduced motion", value: "prefers-reduced-motion", use: "設定があればすべて止める" },
] as const;
