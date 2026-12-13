import type { Metadata } from "next";
import FaqJsonLd from "@/components/FaqJsonLd";
import { ToolHead, Faq, Credit } from "@/components/commons/ToolParts";
import Basics, { Flow } from "@/components/commons/Basics";
import Talk from "@/components/commons/Talk";
import { commonsTool } from "@/lib/commons";
import Tedori from "./Tedori";

const tool = commonsTool("tedori");

export const metadata: Metadata = {
  title: "手取り計算（年収から手取りがすぐわかる・無料）",
  description: "年収を入れるだけで、所得税・住民税・社会保険料を差し引いた手取りの目安が1年と月あたりでわかる無料ツール。扶養家族にも対応。登録不要。日野原市の「ひのはらコモンズ」。",
  keywords: tool.keywords,
  alternates: { canonical: "/commons/tedori" },
  openGraph: { title: "手取り計算（年収から手取りがすぐわかる・無料）｜ひのはらコモンズ", description: "年収を入れるだけで、所得税・住民税・社会保険料を差し引いた手取りの目安が1年と月あたりでわかる無料ツール。扶養家族にも対応。登録不要。日野原市の「ひのはらコモンズ」。", url: "/commons/tedori" },
};

const faqs = [
  { q: "無料ですか？入力した内容はどこかに送られますか？", a: "無料で、登録も要りません。入力した内容はお使いの端末のブラウザの中だけに保存され、市のサーバーには送られません。" },
  { q: "年収と手取りの違いは何ですか？", a: "年収（額面）は会社が払う給料の合計で、手取りはそこから所得税・住民税・社会保険料（健康保険・厚生年金・雇用保険）を引いたあとに、実際に口座に入る金額です。" },
  { q: "手取りは年収のどれくらいですか？", a: "年収や家族構成で変わりますが、多くの人で年収の75〜80%くらいです。年収が高いほど税率が上がるので、割合は下がります。" },
  { q: "住民税はいつの年収で決まりますか？", a: "住民税は前の年の所得をもとに、6月から翌年5月まで払います。この計算は、入れた年収の翌年度の住民税の目安を出しています。" },
  { q: "40歳から手取りが減るのはなぜですか？", a: "40歳から64歳までの人は、健康保険料に介護保険料が加わるためです。年齢で「40〜64歳」を選ぶと反映されます。" },
];

export default function Page() {
  return (
    <main className="cm-container">
      <FaqJsonLd items={faqs} />
      <ToolHead tool={tool} lead={<>年収を入れるだけで、税金と社会保険料を引いたあとに残る「手取り」の目安がわかります。会社員・パートの方向けです。</>} />
      <Tedori />
      <Basics
        title="給料から引かれるもの"
        lead={<>会社員の給料からは、社会保険料・所得税・住民税の3つが引かれます。年収（額面）からこの3つを引いた残りが、口座に入る「手取り」です。</>}
        figure={
          <Flow items={[
            { label: "年収" },
            { label: "給与所得控除を引く", sub: "会社員の経費にあたる分" },
            { label: "社会保険料・基礎控除などを引く" },
            { label: "課税所得", sub: "税金がかかる部分", strong: true },
            { label: "税率をかける", sub: "所得税5〜45%・住民税10%" },
          ]} />
        }
        steps={[
          { icon: "shield", title: "社会保険料", body: "健康保険・厚生年金・雇用保険の保険料です。病気やけが、老後、失業にそなえるお金で、会社と半分ずつ負担します。40歳からは介護保険料が加わります。" },
          { icon: "coin", title: "所得税", body: "年収から給与所得控除や社会保険料、基礎控除などを引いた「課税所得」に、5〜45%の税率をかけて計算します。所得が多いほど税率が上がるしくみです。" },
          { icon: "hall", title: "住民税", body: "住んでいる市区町村と都道府県に納める税金です。前の年の所得をもとに、おおむね10%で計算し、その年の6月から翌年5月まで、毎月の給料から引かれます。" },
        ]}
      />
      <Talk id="tedori" />
      <Faq items={faqs} />
      <section className="cm-section" style={{ paddingTop: 56 }}>
        <div className="cm-callout" data-reveal>
          <div className="cm-callout__title">結果について</div>
          令和8年分の税制（基礎控除・給与所得控除の見直し後）で計算した目安です。転職や家計の見通しを立てるときの手がかりとして使ってください。正確な額は給与明細や源泉徴収票でご確認ください。
        </div>
        <Credit tool={tool} updated="令和8年12月13日" />
      </section>
    </main>
  );
}
