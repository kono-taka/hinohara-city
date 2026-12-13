// ひのはらコモンズ（日野原市の公共SaaS）のカテゴリーとツールの一覧。
// 入口・カテゴリーのページ・ヘッダー・フッター・サイトマップ・構造化データは、すべてここだけを参照する。
import type { IconName } from "@/components/commons/Icon";
import { ADVISOR, ADVISOR_TOOLS } from "@/lib/advisor";

export const COMMONS = {
  name: "ひのはらコモンズ",
  nameEn: "HINOHARA COMMONS",
  tagline: "日野原市の無料ウェブツール",
  description:
    "日野原市が提供している無料のウェブツールです。手取り・ふるさと納税・相続税の計算、ライフプラン、家計の見直し、請求書づくり、写真の整理やQRコードづくりに使えます。登録は要りません。入力した内容は市に送られず、お使いの端末の中だけに保存されます。市外の方もお使いいただけます。",
  base: "/commons",
  origin: "https://hinohara.city",
  department: "企画政策課",
} as const;

export type Tone = "money" | "work" | "life" | "safe";
export type Audience = "personal" | "business";

export const AUDIENCE_LABEL: Record<Audience, string> = { personal: "個人", business: "個人事業主" };

export type Category = {
  slug: string;
  title: string;
  short: string; // ナビ用の短い名前
  lead: string; // カテゴリーのページの説明（検索結果にも出る）
  icon: IconName;
  tone: Tone;
};

export const CATEGORIES: Category[] = [
  { slug: "mitoshi", title: "お金の見通し", short: "見通し", icon: "growth", tone: "life",
    lead: "これから先のお金が足りるかどうかを確かめるための、ライフプランと家計のツールです。" },
  { slug: "zeikin", title: "給料と税金", short: "税金", icon: "coin", tone: "money",
    lead: "手取りやふるさと納税の上限など、給料と税金にかかわる計算のツールです。年収などを入れると目安がわかります。" },
  { slug: "kazoku", title: "家族と相続", short: "相続", icon: "people", tone: "safe",
    lead: "相続税がかかるかどうか、だれがどれだけ相続するかを確かめるためのツールです。" },
  { slug: "sumai", title: "住まい", short: "住まい", icon: "home", tone: "life",
    lead: "住宅ローンの返済額や借りられる額など、住まいのお金を契約の前に確かめるためのツールです。" },
  { slug: "shisan", title: "資産づくり", short: "資産", icon: "sparkle", tone: "money",
    lead: "つみたて投資やNISA・iDeCoの増え方や節税額の目安を確かめるためのツールです。" },
  { slug: "shigoto", title: "仕事と事業", short: "事業", icon: "briefcase", tone: "work",
    lead: "個人事業主・フリーランス・小さなお店のための、書類づくりと税金のツールです。" },
  { slug: "shorui", title: "書類と写真", short: "書類", icon: "photo", tone: "work",
    lead: "オンライン申請や手続きに出す写真・書類をととのえたり、チラシや掲示に使うQRコードをつくったりするためのツールです。処理はすべてお使いの端末の中で行います。" },
  { slug: "anshin", title: "くらしの安心", short: "安心", icon: "shield", tone: "safe",
    lead: "詐欺やネットのトラブルを防ぎ、スマートフォンを安心して使うためのツールです。" },
];

export type CommonsTool = {
  slug: string;
  title: string;
  catch: string; // ひとことで
  desc: string;
  who: string;
  icon: IconName;
  tone: Tone;
  category: string;
  audience: Audience[];
  maker: "city" | "advisor";
  isNew?: boolean;
  keywords: string[]; // 検索で探されることば（ページの説明やメタデータに使う）
};

const lifeplan = ADVISOR_TOOLS.find((t) => t.slug === "lifeplan")!;

// 並び順 = 入口ページでの並び順（いちばん上に置きたいものから）
export const TOOLS: CommonsTool[] = [
  {
    slug: lifeplan.slug, title: "ライフプラン試算", catch: "これから先のお金の流れを、年ごとに確かめられます。",
    desc: lifeplan.desc, who: lifeplan.who, icon: "growth", tone: "life", category: "mitoshi",
    audience: ["personal"], maker: "advisor",
    keywords: ["ライフプラン", "シミュレーション", "老後資金", "教育費", "住宅ローン"],
  },
  {
    slug: "tedori", title: "手取り計算", catch: "収入から、手取りの目安を計算します。",
    desc: "年収（自営業の方は売上と経費）から、税金と社会保険料を引いた手取りの目安を計算します。何にいくら引かれているかもわかります。",
    who: "会社員・パート・自営業の方", icon: "coin", tone: "money", category: "zeikin",
    audience: ["personal"], maker: "city", isNew: true,
    keywords: ["手取り", "年収", "所得税", "住民税", "社会保険料"],
  },
  {
    slug: "furusato", title: "ふるさと納税の上限", catch: "自己負担2,000円で済む寄付額の目安がわかります。",
    desc: "年収（自営業の方は売上と経費）と家族構成から、自己負担2,000円で済むふるさと納税の上限額の目安を計算します。",
    who: "ふるさと納税をしたい会社員・自営業の方", icon: "gift", tone: "money", category: "zeikin",
    audience: ["personal"], maker: "city", isNew: true,
    keywords: ["ふるさと納税", "上限額", "控除", "限度額", "シミュレーション"],
  },
  {
    slug: "souzoku", title: "相続税の目安", catch: "相続税がかかるかどうかを確かめられます。",
    desc: "財産の合計と家族を入れると、基礎控除と相続税の目安、だれがどれだけ受け取るかがわかります。",
    who: "相続を考えはじめた方・そのご家族", icon: "people", tone: "safe", category: "kazoku",
    audience: ["personal"], maker: "city", isNew: true,
    keywords: ["相続税", "基礎控除", "法定相続分", "計算", "シミュレーション"],
  },
  {
    slug: "kakei", title: "家計の見直しシート", catch: "毎月の収支と、見直しどころがわかります。",
    desc: "手取りと毎月の主な支出を入れると、残るお金と見直しどころがわかります。見直した場合の1年・10年の効果も計算します。",
    who: "家計を見直したい方", icon: "wallet", tone: "money", category: "mitoshi",
    audience: ["personal"], maker: "city",
    keywords: ["家計", "家計簿", "固定費", "節約", "貯金"],
  },
  {
    slug: "shashin", title: "写真の容量を小さくする", catch: "「1MB以下」など、指定した容量に収まるように写真を軽くします。",
    desc: "スマートフォンの写真を、オンライン申請やメールに出せる大きさ・容量にします。撮影した場所などの位置情報も消えます。",
    who: "オンライン申請やメールで写真を送る方", icon: "photo", tone: "work", category: "shorui",
    audience: ["personal", "business"], maker: "city", isNew: true,
    keywords: ["写真", "画像", "容量", "圧縮", "リサイズ", "位置情報", "オンライン申請"],
  },
  {
    slug: "keishiki", title: "写真の形式を変える", catch: "HEIC・PNG・WebPの写真を、JPEGなどに変えます。",
    desc: "「JPEGで出してください」と言われたときに。iPhoneのHEIC写真やPNG・WebPの画像を、JPEG・PNG・WebPに変えます。何枚でもまとめて変えられます。",
    who: "オンライン申請やメールで写真を送る方", icon: "convert", tone: "work", category: "shorui",
    audience: ["personal", "business"], maker: "city", isNew: true,
    keywords: ["HEIC", "JPEG 変換", "PNG JPG 変換", "WebP", "画像 形式", "拡張子"],
  },
  {
    slug: "haikei", title: "写真の背景を消す", catch: "人や物だけを残して、背景を透明にします。",
    desc: "写真の背景を消して、人や物だけを残します。白い紙に押したはんこやサインの白い部分も消せます。AIも端末の中で動きます。",
    who: "商品写真やチラシ、資料をつくる方", icon: "eraser", tone: "work", category: "shorui",
    audience: ["personal", "business"], maker: "city", isNew: true,
    keywords: ["背景 透過", "背景 削除", "切り抜き", "はんこ 画像", "透明 PNG"],
  },
  {
    slug: "kirinuki", title: "写真を切り抜く・回す", catch: "必要な部分だけを切り抜き、写真の向きを直します。",
    desc: "写真の必要な部分だけを切り抜き、横向きの写真を回して保存します。正方形や証明写真（縦4×横3cm）の比率にもできます。",
    who: "申請や人に見せるために写真をととのえる方", icon: "crop", tone: "work", category: "shorui",
    audience: ["personal", "business"], maker: "city", isNew: true,
    keywords: ["写真 切り抜き", "トリミング", "画像 回転", "証明写真 サイズ", "正方形"],
  },
  {
    slug: "shashin-pdf", title: "写真をPDFにまとめる", catch: "書類を撮った写真を、1つのPDFにまとめます。",
    desc: "申請書類や領収書をスマートフォンで撮った写真を、A4に合わせて1つのPDFにまとめます。ページの順番も入れかえられます。",
    who: "オンライン申請で書類をPDFで添付する方", icon: "pdf", tone: "work", category: "shorui",
    audience: ["personal", "business"], maker: "city", isNew: true,
    keywords: ["写真 PDF 変換", "画像 PDF", "PDF 作成", "スキャン", "オンライン申請"],
  },
  {
    slug: "pdf", title: "PDFをまとめる・分ける", catch: "PDFを1つにまとめたり、ページを取り出したりします。",
    desc: "いくつかのPDFを1つにまとめる、必要なページだけを取り出す、1ページずつに分ける、ができます。",
    who: "申請や仕事でPDFを扱う方", icon: "layers", tone: "work", category: "shorui",
    audience: ["personal", "business"], maker: "city", isNew: true,
    keywords: ["PDF 結合", "PDF 分割", "PDF ページ 抽出", "PDF まとめる", "無料"],
  },
  {
    slug: "qr", title: "QRコードをつくる", catch: "アドレスやWi-Fiの接続を、QRコードにします。",
    desc: "ホームページのアドレス、文章、Wi-Fiの接続、電話番号をQRコードにします。PNGとSVGで保存でき、チラシや店頭の掲示に使えます。",
    who: "お店・自治会・イベントでチラシや掲示物をつくる方", icon: "qr", tone: "work", category: "shorui",
    audience: ["personal", "business"], maker: "city", isNew: true,
    keywords: ["QRコード", "作成", "無料", "Wi-Fi", "チラシ"],
  },
  {
    slug: "invoice", title: "請求書・見積書メーカー", catch: "インボイス対応の請求書・見積書をつくれます。",
    desc: "インボイス（適格請求書）の記載事項に対応した請求書・見積書をつくり、印刷やPDF保存ができます。",
    who: "個人事業主・小さなお店・フリーランス", icon: "invoice", tone: "work", category: "shigoto",
    audience: ["business"], maker: "city",
    keywords: ["請求書", "見積書", "インボイス", "テンプレート", "無料"],
  },
];

// これからつくるもの（日付は決めていない）。カテゴリーごとに表示する
export const UPCOMING: { title: string; desc: string; category: string; audience: Audience[] }[] = [
  { title: "老後資金の目安", desc: "年金の見込みと、今から毎月いくら備えればいいか。", category: "mitoshi", audience: ["personal"] },
  { title: "教育費の目安", desc: "公立・私立の進路ごとに、子どもひとりにかかるお金。", category: "mitoshi", audience: ["personal"] },
  { title: "年収の壁チェック", desc: "パート・アルバイトで、どこまで働くと税金や社会保険がかかるか。", category: "zeikin", audience: ["personal"] },
  { title: "医療費控除の計算", desc: "1年の医療費で、税金がいくら戻るかの目安。", category: "zeikin", audience: ["personal"] },
  { title: "贈与税の目安", desc: "子や孫にお金を渡すとき、贈与税がかかるかどうか。", category: "kazoku", audience: ["personal"] },
  { title: "住宅ローンの返済額", desc: "借入額・金利・年数から、毎月の返済額と総額。", category: "sumai", audience: ["personal"] },
  { title: "借りられる額の目安", desc: "年収から、無理なく返せる住宅ローンの額。", category: "sumai", audience: ["personal"] },
  { title: "つみたて投資の計算", desc: "毎月の積立額と年数から、増え方の目安（複利）。", category: "shisan", audience: ["personal"] },
  { title: "iDeCoの節税額", desc: "掛金でいくら税金が安くなるかの目安。", category: "shisan", audience: ["personal"] },
  { title: "消費税の計算（2割特例）", desc: "インボイス登録した小さな事業者の消費税の目安。", category: "shigoto", audience: ["business"] },
  { title: "あやしい連絡チェッカー", desc: "届いたメールやSMSが詐欺の手口に似ていないか、落ち着いて確かめる。", category: "anshin", audience: ["personal"] },
  { title: "スマホ安心ガイド", desc: "設定・パスワード・家族の見守りなど、スマホを安心して使う基本。", category: "anshin", audience: ["personal"] },
];

export function commonsTool(slug: string): CommonsTool {
  const t = TOOLS.find((x) => x.slug === slug);
  if (!t) throw new Error(`unknown commons tool: ${slug}`);
  return t;
}

export function commonsCategory(slug: string): Category {
  const c = CATEGORIES.find((x) => x.slug === slug);
  if (!c) throw new Error(`unknown commons category: ${slug}`);
  return c;
}

export function toolsIn(category: string): CommonsTool[] {
  return TOOLS.filter((t) => t.category === category);
}

export function makerLabel(t: CommonsTool): string {
  return t.maker === "city" ? `制作：日野原市　監修：${ADVISOR.name}` : `制作・公開：${ADVISOR.name}（${ADVISOR.shortTitle}）`;
}

export const toolUrl = (slug: string) => `${COMMONS.origin}${COMMONS.base}/${slug}`;
export const categoryPath = (slug: string) => `${COMMONS.base}/category/${slug}`;
