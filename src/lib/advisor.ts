// 公共SaaS推進顧問と、顧問が公開しているツールの情報。
// 顧問の名前・リンク・ツールの公開先は、市サイトのどのページもここだけを参照する（表記と行き先をずらさないため）。
//
// 整合のきまり:
//   - 顧問が自分のサイトで公開しているツールは、市サイトに複製を作らない。
//     「正本」は顧問のサイトの1つだけにし、市サイトは入口（説明と案内）だけを持つ。
//     こうすると、計算・機能・見た目が市版と顧問版でずれることがない。
//   - 市が自分で作るツール（請求書・見積書メーカーなど）は、顧問が品質を監修する。
//     見た目は顧問のツールと同じ共通デザインシステム Generic Design を使う。

export const ADVISOR = {
  name: "HINOHARAHIRO",
  title: "日野原市 公共SaaS推進顧問",
  shortTitle: "公共SaaS推進顧問",
  role: "市の無料ツール（公共SaaS）の企画と品質の監修",
  url: "https://hinoharahiro.com/",
  appointed: "2026-12-13",
  appointedJa: "令和8年12月13日",
} as const;

export type AdvisorTool = {
  slug: string; // 市サイトでの入口 /tools/<slug>
  title: string;
  who: string;
  desc: string;
  url: string; // 正本（顧問のサイト）
};

export const ADVISOR_TOOLS: AdvisorTool[] = [
  {
    slug: "lifeplan",
    title: "ライフプラン試算",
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
