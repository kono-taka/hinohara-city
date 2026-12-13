// ひのはらコモンズ（日野原市の公共SaaS）のカテゴリーとツールの一覧。
// 入口・カテゴリーのページ・ヘッダー・フッター・サイトマップ・構造化データは、すべてここだけを参照する。
import type { IconName } from "@/components/commons/Icon";
import { ADVISOR, ADVISOR_TOOLS } from "@/lib/advisor";

export const COMMONS = {
  name: "ひのはらコモンズ",
  nameEn: "HINOHARA COMMONS",
  tagline: "暮らしの道具を、みんなのものに。",
  description:
    "ひのはらコモンズは、日野原市がつくって公開している無料のウェブツール集です。手取り・ふるさと納税・相続税の計算から、ライフプラン、家計の見直し、請求書づくりまで。登録不要で、入力した内容はお使いの端末の中だけに保存されます。どなたでも使えます。",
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
    lead: "これから先、お金は足りるのか。ライフプランや家計の見直しで、一生のお金の流れをつかむためのツールです。" },
  { slug: "zeikin", title: "給料と税金", short: "税金", icon: "coin", tone: "money",
    lead: "手取りはいくら？ふるさと納税はいくらまで？給料と税金の「よくわからない」を、年収を入れるだけで計算します。" },
  { slug: "kazoku", title: "家族と相続", short: "相続", icon: "people", tone: "safe",
    lead: "相続税はかかるのか、だれがどれだけ相続するのか。家族のお金のこれからを、落ち着いて確かめるためのツールです。" },
  { slug: "sumai", title: "住まい", short: "住まい", icon: "home", tone: "life",
    lead: "住宅ローンの返済額、借りられる額、繰上げ返済の効果。住まいのお金を、契約の前に確かめるためのツールです。" },
  { slug: "shisan", title: "資産づくり", short: "資産", icon: "sparkle", tone: "money",
    lead: "つみたて投資やNISA・iDeCoで、いくら増える見込みか。資産づくりの基本を確かめるためのツールです。" },
  { slug: "shigoto", title: "仕事と事業", short: "事業", icon: "briefcase", tone: "work",
    lead: "個人事業主・フリーランス・小さなお店のための、書類づくりと税金のツールです。" },
  { slug: "anshin", title: "くらしの安心", short: "安心", icon: "shield", tone: "safe",
    lead: "詐欺やネットのトラブルから身を守り、スマホを安心して使うためのツールです。" },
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
    slug: lifeplan.slug, title: "ライフプラン試算", catch: "これからのお金の流れを、一生分。",
    desc: lifeplan.desc, who: lifeplan.who, icon: "growth", tone: "life", category: "mitoshi",
    audience: ["personal"], maker: "advisor",
    keywords: ["ライフプラン", "シミュレーション", "老後資金", "教育費", "住宅ローン"],
  },
  {
    slug: "tedori", title: "手取り計算", catch: "年収を入れるだけで、手取りがわかる。",
    desc: "年収から、税金と社会保険料を引いた手取りの目安を計算します。月々の手取りや、何にいくら引かれているかもわかります。",
    who: "会社員・パート・アルバイトの方", icon: "coin", tone: "money", category: "zeikin",
    audience: ["personal"], maker: "city", isNew: true,
    keywords: ["手取り", "年収", "所得税", "住民税", "社会保険料"],
  },
  {
    slug: "furusato", title: "ふるさと納税の上限", catch: "いくらまでなら、実質2,000円？",
    desc: "年収と家族構成から、自己負担2,000円で済むふるさと納税の上限額の目安を計算します。",
    who: "ふるさと納税をしたい会社員の方", icon: "gift", tone: "money", category: "zeikin",
    audience: ["personal"], maker: "city", isNew: true,
    keywords: ["ふるさと納税", "上限額", "控除", "限度額", "シミュレーション"],
  },
  {
    slug: "souzoku", title: "相続税の目安", catch: "うちは相続税がかかる？を3分で。",
    desc: "財産の合計と家族を入れると、基礎控除と相続税の目安、だれがどれだけ受け取るかがわかります。",
    who: "相続を考えはじめた方・そのご家族", icon: "people", tone: "safe", category: "kazoku",
    audience: ["personal"], maker: "city", isNew: true,
    keywords: ["相続税", "基礎控除", "法定相続分", "計算", "シミュレーション"],
  },
  {
    slug: "kakei", title: "家計の見直しシート", catch: "毎月いくら残る？をかんたんに。",
    desc: "手取りと毎月の主な支出を入れると、残るお金と見直しどころがわかります。見直した場合の1年・10年の効果も計算します。",
    who: "家計を見直したいすべての方", icon: "wallet", tone: "money", category: "mitoshi",
    audience: ["personal"], maker: "city",
    keywords: ["家計", "家計簿", "固定費", "節約", "貯金"],
  },
  {
    slug: "invoice", title: "請求書・見積書メーカー", catch: "インボイス対応の請求書を、登録なしで。",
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
  { title: "個人事業主の手取り", desc: "売上と経費から、所得税・住民税・国保・年金を引いた手取り。", category: "shigoto", audience: ["business"] },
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
