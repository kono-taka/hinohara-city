// ひのはらコモンズ「制度のしくみ」（制度を説明する読みもの）の一覧。
// ツールのページは計算が主役。こちらは「そもそもどういう決まりか」を順を追って説明する。
// 入口・ツールのページからのリンク・サイトマップ・構造化データは、ここだけを参照する。
import type { IconName } from "@/components/commons/Icon";
import type { Tone } from "@/lib/commons";

export type Guide = {
  slug: string;
  title: string; // 見出し（h1）
  short: string; // 一覧やリンクに出す短い名前
  desc: string; // 検索結果に出る説明
  tool: string; // つながるツールの slug
  icon: IconName;
  tone: Tone;
  keywords: string[];
  updated: string; // 表示用（和暦）
  updatedIso: string;
};

export const GUIDES: Guide[] = [
  {
    slug: "tedori", title: "給料から引かれるお金のしくみ", short: "手取りのしくみ",
    desc: "給料の額面と手取りの違い、社会保険料・所得税・住民税がどう決まるかを、令和8年の税制にそって順に説明します。年収ごとの手取りの目安の表もあります。",
    tool: "tedori", icon: "coin", tone: "money",
    keywords: ["手取り", "額面", "年収 手取り", "社会保険料", "所得税", "住民税", "178万円の壁", "令和8年"],
    updated: "令和8年12月13日", updatedIso: "2026-12-13",
  },
  {
    slug: "furusato", title: "ふるさと納税のしくみ", short: "ふるさと納税のしくみ",
    desc: "ふるさと納税で税金が差し引かれるしくみ、上限額の決まり方、ワンストップ特例と確定申告の手続きを、順に説明します。年収ごとの上限の目安の表もあります。",
    tool: "furusato", icon: "gift", tone: "money",
    keywords: ["ふるさと納税", "しくみ", "上限", "ワンストップ特例", "確定申告", "いつまで"],
    updated: "令和8年12月13日", updatedIso: "2026-12-13",
  },
  {
    slug: "souzoku", title: "相続税のしくみ", short: "相続税のしくみ",
    desc: "相続税がかかるかどうかの分かれ目（基礎控除）、だれが相続人になるか、税額の出し方、配偶者の特例、申告の期限を、順に説明します。遺産額ごとの税額の目安の表もあります。",
    tool: "souzoku", icon: "people", tone: "safe",
    keywords: ["相続税", "しくみ", "基礎控除", "法定相続人", "法定相続分", "配偶者の税額軽減", "申告期限"],
    updated: "令和8年12月13日", updatedIso: "2026-12-13",
  },
  {
    slug: "rougo", title: "老後のお金と年金のしくみ", short: "老後のお金のしくみ",
    desc: "国の年金のしくみ、令和8年度の年金額の例、65歳以上の世帯の生活費、受け取りはじめる年齢による違いを、順に説明します。老後に備える額の考え方もまとめました。",
    tool: "rougo", icon: "wallet", tone: "life",
    keywords: ["老後資金", "年金", "国民年金", "厚生年金", "繰下げ", "老後 生活費", "令和8年度"],
    updated: "令和8年12月14日", updatedIso: "2026-12-14",
  },
  {
    slug: "kyouikuhi", title: "子どもの教育費と支援のしくみ", short: "教育費のしくみ",
    desc: "公立・私立の学習費、大学の学費、児童手当、高校の授業料の支援、大学の修学支援新制度を、公的な統計と令和8年度の制度にそって順に説明します。",
    tool: "kyouikuhi", icon: "book", tone: "life",
    keywords: ["教育費", "子供の学習費調査", "大学 学費", "児童手当", "高校無償化", "修学支援新制度", "多子世帯"],
    updated: "令和8年12月14日", updatedIso: "2026-12-14",
  },
];

export const guidePath = (slug: string) => `/commons/shikumi/${slug}`;

export function commonsGuide(slug: string): Guide {
  const g = GUIDES.find((x) => x.slug === slug);
  if (!g) throw new Error(`unknown commons guide: ${slug}`);
  return g;
}

/** ツールにつながる読みもの（ツールのページから案内する） */
export function guidesForTool(toolSlug: string): Guide[] {
  return GUIDES.filter((g) => g.tool === toolSlug);
}

/** 円 → 「12.3万円」。表に出す */
export function man(yen: number, digits = 1): string {
  if (yen === 0) return "0円";
  const v = yen / 10_000;
  return `${v.toLocaleString("ja-JP", { maximumFractionDigits: digits, minimumFractionDigits: 0 })}万円`;
}
