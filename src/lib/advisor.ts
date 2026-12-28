// 公共SaaS推進顧問と、顧問が公開しているツールの情報。
// 顧問の名前・リンク・ツールの公開先は、市サイトのどのページもここだけを参照する（表記と行き先をずらさないため）。
//
// 役割の距離感: 市の無料ツールは市が主導して企画・制作・公開する。顧問は監修（公開前の品質の確認）を担う。
//
// 整合のきまり:
//   - 顧問のツールを市の無料ツールとして案内するのは、第一弾のファイナンシャルプラン試算（FPPJ）だけの扱い。
//     市サイトに複製は作らず、正本は顧問のサイトの1つだけにして、市サイトは入口（説明と案内）だけを持つ。
//     こうすると、計算・機能・見た目が市版と顧問版でずれることがない。
//   - これからのツールは市が主導して作り（請求書・見積書メーカーなど）、顧問の監修を経て公開する。
//     見た目は顧問のツールと同じ共通デザインシステム Generic Design を使う。

export const ADVISOR = {
  name: "HINOHARAHIRO",
  title: "日野原市 公共SaaS推進顧問",
  shortTitle: "公共SaaS推進顧問",
  role: "市の無料ツール（公共SaaS）の監修",
  url: "https://hinoharahiro.com/",
  appointed: "2026-12-13",
  appointedJa: "令和8年12月13日",
} as const;

export type AdvisorTool = {
  slug: string; // 特設サイト（ひのはらコモンズ）での入口 /commons/<slug>
  title: string;
  who: string;
  desc: string;
  url: string; // 正本（顧問のサイト）
};

export const ADVISOR_TOOLS: AdvisorTool[] = [
  {
    slug: "lifeplan",
    title: "ファイナンシャルプラン試算",
    who: "これからのお金の見通しを立てたいすべての方",
    desc: "収入・住まい・子育て・老後までのお金の流れを、年ごとの資産の推移で確かめられます。",
    url: "https://fppj.hinoharahiro.com/",
  },
];

export function advisorTool(slug: string): AdvisorTool {
  const t = ADVISOR_TOOLS.find((x) => x.slug === slug);
  if (!t) throw new Error(`unknown advisor tool: ${slug}`);
  return t;
}
