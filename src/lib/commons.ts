// ひのはらコモンズ（日野原市の公共SaaS）のカテゴリーとツールの一覧。
// 入口・カテゴリーのページ・ヘッダー・フッター・サイトマップ・構造化データは、すべてここだけを参照する。
import type { IconName } from "@/components/commons/Icon";
import { ADVISOR, ADVISOR_TOOLS } from "@/lib/advisor";

export const COMMONS = {
  name: "ひのはらコモンズ",
  nameEn: "HINOHARA COMMONS",
  // 「ひのはら」を漢字で打って探す人のための別名（12/21 たか「日野原コモンズで検索に出ない」）。検索の説明・構造化データ・フッターに出す
  nameKanji: "日野原コモンズ",
  tagline: "日野原市の無料ウェブツール",
  description:
    "日野原市が提供している無料のウェブツールです。手取り・ふるさと納税・相続税・医療費控除・年収の壁・住宅ローン・老後資金・教育費の計算、ファイナンシャルプラン、家計の見直し、請求書づくり、写真の整理やQRコードづくりに使えます。登録は要りません。入力した内容は市に送られず、お使いの端末の中だけに保存されます。市外の方もお使いいただけます。",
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

// カテゴリーは少なく保つ（12/13 たか「カテゴリーおおすぎない？」）。ツールが1つもないカテゴリーは出さない（visibleCategories）
export const CATEGORIES: Category[] = [
  { slug: "okane", title: "お金と税金", short: "お金", icon: "coin", tone: "money",
    lead: "手取り・ふるさと納税・相続税・医療費控除・年収の壁・住宅ローン・つみたて・老後資金・教育費の計算や、ファイナンシャルプラン・家計の見直しなど、暮らしのお金を確かめるためのツールです。年収などを入れると目安がわかります。" },
  { slug: "shorui", title: "書類と写真", short: "書類", icon: "photo", tone: "work",
    lead: "申請に出す写真やPDFをととのえたり、請求書やQRコードをつくったりするためのツールです。写真やPDFの処理は、すべてお使いの端末の中で行います。" },
  { slug: "anshin", title: "くらしの安心", short: "安心", icon: "shield", tone: "safe",
    lead: "詐欺やネットのトラブルを防ぎ、スマートフォンを安心して使うためのツールです。" },
];

// 前のカテゴリー（12/13 まで）。古いURLは next.config.ts で新しいカテゴリーへ転送している
export const OLD_CATEGORY_TO: Record<string, string> = {
  mitoshi: "okane", zeikin: "okane", kazoku: "okane", sumai: "okane", shisan: "okane", shigoto: "shorui",
};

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
    slug: lifeplan.slug, title: "ファイナンシャルプラン試算", catch: "これから先のお金の流れを、年ごとに確かめられます。",
    desc: "収入・住まい・子育て・老後の出費を入れると、95歳までの資産の移り変わりをグラフと年表で見られます。", who: lifeplan.who, icon: "growth", tone: "life", category: "okane",
    audience: ["personal"], maker: "advisor",
    keywords: ["ファイナンシャルプラン", "ライフプラン", "シミュレーション", "老後資金", "教育費", "住宅ローン"],
  },
  {
    slug: "tedori", title: "手取り計算", catch: "収入から、手取りの目安を計算します。",
    desc: "年収（自営業の方は売上と経費）を入れると、所得税・住民税・社会保険料がそれぞれいくら引かれるかもわかります。",
    who: "会社員・パート・自営業の方", icon: "coin", tone: "money", category: "okane",
    audience: ["personal"], maker: "city", isNew: true,
    keywords: ["手取り", "年収", "所得税", "住民税", "社会保険料"],
  },
  {
    slug: "furusato", title: "ふるさと納税の上限", catch: "自己負担2,000円で済む寄付額の目安がわかります。",
    desc: "年収（自営業の方は売上と経費）と、扶養している家族を入れて計算します。会社員の方も自営業の方も使えます。",
    who: "ふるさと納税をしたい会社員・自営業の方", icon: "gift", tone: "money", category: "okane",
    audience: ["personal"], maker: "city", isNew: true,
    keywords: ["ふるさと納税", "上限額", "控除", "限度額", "シミュレーション"],
  },
  {
    slug: "souzoku", title: "相続税の目安", catch: "相続税がかかるかどうかを確かめられます。",
    desc: "財産の合計と家族を入れると、基礎控除と相続税の目安、だれがどれだけ受け取るかがわかります。",
    who: "相続を考えはじめた方・そのご家族", icon: "people", tone: "safe", category: "okane",
    audience: ["personal"], maker: "city", isNew: true,
    keywords: ["相続税", "基礎控除", "法定相続分", "計算", "シミュレーション"],
  },
  {
    slug: "kabe", title: "年収の壁チェック", catch: "パートの年収で、税金や扶養がどう変わるかわかります。",
    desc: "パート・アルバイトの時給と働く時間（月給・年収でも）から、住民税・扶養・配偶者控除・所得税の年収の壁と、壁をこえない働き方の目安がわかります。",
    who: "パート・アルバイトで働く方", icon: "gauge", tone: "money", category: "okane",
    audience: ["personal"], maker: "city", isNew: true,
    keywords: ["年収の壁", "扶養", "130万円", "178万円", "配偶者控除", "パート", "時給", "週何時間"],
  },
  {
    slug: "iryouhi", title: "医療費控除の計算", catch: "1年の医療費で、税金がいくら戻るかわかります。",
    desc: "年収と1年に払った医療費を入れると、医療費控除で戻る所得税と安くなる住民税の目安がわかります。市販薬の控除にも対応。",
    who: "通院や出産で医療費が多かった方", icon: "shield", tone: "money", category: "okane",
    audience: ["personal"], maker: "city", isNew: true,
    keywords: ["医療費控除", "10万円", "確定申告", "セルフメディケーション税制", "いくら戻る"],
  },
  {
    slug: "rougo", title: "老後資金の目安", catch: "年金で足りない分と、今から備える額がわかります。",
    desc: "ねんきん定期便に書いてある年金の見込みを入れて使います。生活費・年齢・いまの貯えも変えられます。毎月の額は、増え方0%・3%・5%の3つで並べます。",
    who: "老後のお金が気になりはじめた方", icon: "wallet", tone: "life", category: "okane",
    audience: ["personal"], maker: "city", isNew: true,
    keywords: ["老後資金", "年金", "いくら必要", "老後 生活費", "ねんきん定期便", "2000万円"],
  },
  {
    slug: "kyouikuhi", title: "教育費の目安", catch: "公立・私立の進路ごとに、子どもひとりにかかるお金がわかります。",
    desc: "子どもの年齢を入れて使います。高校までと大学を分けて並べ、児童手当で受け取れる額と、大学の入学までに毎月ためる額もわかります。",
    who: "子育て中の方・これから子どもを迎える方", icon: "book", tone: "life", category: "okane",
    audience: ["personal"], maker: "city", isNew: true,
    keywords: ["教育費", "学費", "公立 私立", "大学 費用", "子供の学習費調査", "児童手当", "いくら必要"],
  },
  {
    slug: "ideco", title: "iDeCoで安くなる税金", catch: "掛金で税金がいくら安くなるかわかります。",
    desc: "年収と毎月の掛金を入れると、iDeCoで所得税と住民税がいくら安くなるかの目安がわかります。令和8年12月からの上限に対応。",
    who: "老後のために積み立てを考えている方", icon: "layers", tone: "money", category: "okane",
    audience: ["personal", "business"], maker: "city", isNew: true,
    keywords: ["iDeCo", "節税", "掛金", "上限", "確定拠出年金"],
  },
  {
    slug: "tsumitate", title: "つみたて投資の計算", catch: "毎月の積み立てが、何年後にいくらになるかわかります。",
    desc: "毎月の積立額と年数、増える割合から、積み立ての結果を複利で計算します。ためたい額から毎月の積立額も逆算できます。",
    who: "NISAなどで積み立てを考えている方", icon: "growth", tone: "money", category: "okane",
    audience: ["personal"], maker: "city", isNew: true,
    keywords: ["つみたて", "複利", "NISA", "積立", "シミュレーション"],
  },
  {
    slug: "loan", title: "住宅ローンの返済額", catch: "毎月の返済額と、利息の合計がわかります。",
    desc: "借りる額・金利・年数から、住宅ローンの毎月の返済額と、返す額・利息の合計を計算します。",
    who: "家を買うことを考えている方", icon: "home", tone: "money", category: "okane",
    audience: ["personal"], maker: "city", isNew: true,
    keywords: ["住宅ローン", "返済額", "シミュレーション", "元利均等", "金利"],
  },
  {
    slug: "karireru", title: "住宅ローンで借りられる額", catch: "年収から、借りられる額の目安がわかります。",
    desc: "年収・金利・年数から、住宅ローンで借りられる額の目安を、返済にあてる割合ごとに計算します。",
    who: "家を買うことを考えている方", icon: "wallet", tone: "money", category: "okane",
    audience: ["personal"], maker: "city", isNew: true,
    keywords: ["住宅ローン", "借りられる額", "年収", "返済負担率", "いくらまで"],
  },
  {
    slug: "zouyo", title: "贈与税の目安", catch: "もらったお金に、贈与税がかかるかわかります。",
    desc: "1年にもらったお金の額から、贈与税がかかるかどうかと税額の目安を計算します。父母・祖父母からの特例税率に対応。",
    who: "親や祖父母からお金を受け取る方", icon: "gift", tone: "safe", category: "okane",
    audience: ["personal"], maker: "city", isNew: true,
    keywords: ["贈与税", "110万円", "暦年贈与", "特例税率", "計算"],
  },
  {
    slug: "shohizei", title: "個人事業者の消費税", catch: "インボイス登録後に納める消費税の目安がわかります。",
    desc: "1年の売上から、インボイス登録した個人事業者が納める消費税の目安を、2割特例・3割特例・簡易課税で比べます。",
    who: "インボイス登録をした個人事業主・フリーランスの方", icon: "invoice", tone: "work", category: "okane",
    audience: ["business"], maker: "city", isNew: true,
    keywords: ["消費税", "2割特例", "3割特例", "インボイス", "簡易課税", "個人事業主"],
  },
  {
    slug: "kakei", title: "家計の見直しシート", catch: "毎月の収支と、見直しどころがわかります。",
    desc: "手取りと、住まい・食費などの毎月の支出を入れて使います。見直した場合に、1年・10年でどれだけ変わるかも計算します。",
    who: "家計を見直したい方", icon: "wallet", tone: "money", category: "okane",
    audience: ["personal"], maker: "city",
    keywords: ["家計", "家計簿", "固定費", "節約", "貯金"],
  },
  {
    slug: "shashin", title: "写真の容量を小さくする", catch: "「1MB以下」など、指定した容量に収まるように写真を軽くします。",
    desc: "申請先やメールの容量の上限に合わせて、何枚でもまとめて小さくできます。撮影した場所などの位置情報も消えます。",
    who: "オンライン申請やメールで写真を送る方", icon: "photo", tone: "work", category: "shorui",
    audience: ["personal", "business"], maker: "city", isNew: true,
    keywords: ["写真", "画像", "容量", "圧縮", "リサイズ", "位置情報", "オンライン申請"],
  },
  {
    slug: "keishiki", title: "写真の形式を変える", catch: "HEIC・PNG・WebPの写真を、JPEGなどに変えます。",
    desc: "申請先から「JPEGで出してください」と言われたときに使えます。何枚でもまとめて変えられます。",
    who: "オンライン申請やメールで写真を送る方", icon: "convert", tone: "work", category: "shorui",
    audience: ["personal", "business"], maker: "city", isNew: true,
    keywords: ["HEIC", "JPEG 変換", "PNG JPG 変換", "WebP", "画像 形式", "拡張子"],
  },
  {
    slug: "haikei", title: "写真の背景を消す", catch: "人や物だけを残して、背景を透明にします。",
    desc: "白い紙に押したはんこやサインの、紙の白い部分も消せます。背景を見分けるAIは、お使いの端末の中で動きます。",
    who: "商品写真やチラシ、資料をつくる方", icon: "eraser", tone: "work", category: "shorui",
    audience: ["personal", "business"], maker: "city", isNew: true,
    keywords: ["背景 透過", "背景 削除", "切り抜き", "はんこ 画像", "透明 PNG"],
  },
  {
    slug: "kirinuki", title: "写真を切り抜く・回す", catch: "必要な部分だけを切り抜き、写真の向きを直します。",
    desc: "正方形や証明写真（縦4×横3cm）の比率でも切り抜けます。横向きのまま保存された写真も、回して直せます。",
    who: "申請や人に見せるために写真をととのえる方", icon: "crop", tone: "work", category: "shorui",
    audience: ["personal", "business"], maker: "city", isNew: true,
    keywords: ["写真 切り抜き", "トリミング", "画像 回転", "証明写真 サイズ", "正方形"],
  },
  {
    slug: "scan", title: "書類の写真をスキャンのように整える", catch: "斜めに撮った書類を、真上から読んだようにまっすぐにします。",
    desc: "紙の四すみを見つけてゆがみを直し、影や照明のムラを消して紙を白くそろえます。印やグラフの色は残します。A3・A4などの大きさに合わせ、JPEG・PNG・PDFで保存できます。",
    who: "スキャナーがなく、書類をスマートフォンで撮ってデータにする方", icon: "photo", tone: "work", category: "shorui",
    audience: ["personal", "business"], maker: "city", isNew: true,
    keywords: ["スキャン アプリ", "書類 撮影 補正", "台形補正", "影 消す", "A3 スキャン", "書類 データ化"],
  },
  {
    slug: "shashin-pdf", title: "写真をPDFにまとめる", catch: "書類を撮った写真を、1つのPDFにまとめます。",
    desc: "申請書類や領収書をスマートフォンで撮れば、スキャナーがなくてもA4のPDFにできます。ページの順番も入れかえられます。",
    who: "オンライン申請で書類をPDFで添付する方", icon: "pdf", tone: "work", category: "shorui",
    audience: ["personal", "business"], maker: "city", isNew: true,
    keywords: ["写真 PDF 変換", "画像 PDF", "PDF 作成", "スキャン", "オンライン申請"],
  },
  {
    slug: "pdf", title: "PDFをまとめる・分ける", catch: "PDFを1つにまとめたり、ページを取り出したりします。",
    desc: "申請書と添付書類を1つにまとめたり、届いたPDFから必要なページだけを取り出したりできます。1ページずつ分けることもできます。",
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
    desc: "インボイス（適格請求書）に必要な項目がそろっているかを確かめながら作れます。印刷やPDFでの保存もできます。",
    who: "個人事業主・小さなお店・フリーランスの方", icon: "invoice", tone: "work", category: "shorui",
    audience: ["business"], maker: "city",
    keywords: ["請求書", "見積書", "インボイス", "テンプレート", "無料"],
  },
];

// これからつくるもの（日付は決めていない）。カテゴリーごとに表示する
export const UPCOMING: { title: string; desc: string; category: string; audience: Audience[] }[] = [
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

/** 公開中のツールがあるカテゴリーだけ（準備中だけのカテゴリーは、入口やナビに出さない） */
export function visibleCategories(): Category[] {
  return CATEGORIES.filter((c) => toolsIn(c.slug).length > 0);
}

export function makerLabel(t: CommonsTool): string {
  return t.maker === "city" ? `制作：日野原市　監修：${ADVISOR.name}` : `制作・公開：${ADVISOR.name}（${ADVISOR.shortTitle}）`;
}

export const toolUrl = (slug: string) => `${COMMONS.origin}${COMMONS.base}/${slug}`;
export const categoryPath = (slug: string) => `${COMMONS.base}/category/${slug}`;
