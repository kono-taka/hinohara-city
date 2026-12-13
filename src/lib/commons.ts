// ひのはらコモンズ（日野原市の公共SaaS）に並ぶツールの一覧。入口・ヘッダー・サイトマップはここだけを参照する。
import type { IconName } from "@/components/commons/Icon";
import { ADVISOR, ADVISOR_TOOLS } from "@/lib/advisor";

export const COMMONS = {
  name: "ひのはらコモンズ",
  nameEn: "HINOHARA COMMONS",
  tagline: "暮らしの道具を、みんなのものに。",
  description:
    "ひのはらコモンズは、日野原市がつくって公開している無料のウェブツール集です。登録不要で、入力した内容はお使いの端末の中だけに保存されます。市民でなくても、どなたでも使えます。",
  base: "/commons",
  department: "企画政策課",
} as const;

export type Tone = "money" | "work" | "life" | "safe";

export type CommonsTool = {
  slug: string;
  title: string;
  catch: string; // ひとことで
  desc: string;
  who: string;
  icon: IconName;
  tone: Tone;
  maker: "city" | "advisor";
  isNew?: boolean;
};

export const TOOLS: CommonsTool[] = [
  {
    slug: "kakei",
    title: "家計の見直しシート",
    catch: "毎月どこにお金が消えているか、5分で見える。",
    desc: "手取りと毎月の支出を入れると、残るお金と見直しどころがわかります。見直した場合に1年・10年でいくら変わるかも計算します。",
    who: "家計を見直したいすべての方",
    icon: "wallet",
    tone: "money",
    maker: "city",
    isNew: true,
  },
  {
    slug: "invoice",
    title: "請求書・見積書メーカー",
    catch: "インボイス対応の請求書を、登録なしで。",
    desc: "インボイス（適格請求書）の記載事項に対応した請求書・見積書をつくり、印刷やPDF保存ができます。",
    who: "個人事業主・小さなお店・フリーランス",
    icon: "invoice",
    tone: "work",
    maker: "city",
  },
  ...ADVISOR_TOOLS.map((t): CommonsTool => ({
    slug: t.slug,
    title: t.title,
    catch: "これからのお金の流れを、一生分。",
    desc: t.desc,
    who: t.who,
    icon: "growth",
    tone: "life",
    maker: "advisor",
  })),
];

// これから加える予定のもの（日付は約束しない）
export const UPCOMING: { title: string; desc: string; icon: IconName; tone: Tone }[] = [
  { title: "あやしい連絡チェッカー", desc: "届いたメールやSMSが詐欺の手口に似ていないか、落ち着いて確かめるためのツール。", icon: "shield", tone: "safe" },
  { title: "スマホ安心ガイド", desc: "設定・パスワード・家族の見守りなど、スマホを安心して使うための基本を一つずつ。", icon: "device", tone: "safe" },
];

export function commonsTool(slug: string): CommonsTool {
  const t = TOOLS.find((x) => x.slug === slug);
  if (!t) throw new Error(`unknown commons tool: ${slug}`);
  return t;
}

export function makerLabel(t: CommonsTool): string {
  return t.maker === "city" ? `制作：日野原市　監修：${ADVISOR.name}` : `制作・公開：${ADVISOR.name}（${ADVISOR.shortTitle}）`;
}
