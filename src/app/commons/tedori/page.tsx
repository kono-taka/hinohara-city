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
  description: "年収を入れるだけで、所得税・住民税・社会保険料を差し引いた手取りの目安が1年と月あたりでわかる無料ツール。会社員と自営業（売上・経費から計算）に対応。扶養家族にも対応。登録不要。日野原市の「ひのはらコモンズ」。",
  keywords: tool.keywords,
  alternates: { canonical: "/commons/tedori" },
  openGraph: { title: "手取り計算（年収から手取りがすぐわかる・無料）｜ひのはらコモンズ", description: "年収を入れるだけで、所得税・住民税・社会保険料を差し引いた手取りの目安が1年と月あたりでわかる無料ツール。会社員と自営業（売上・経費から計算）に対応。扶養家族にも対応。登録不要。日野原市の「ひのはらコモンズ」。", url: "/commons/tedori" },
};

const faqs = [
  { q: "無料ですか？入力した内容はどこかに送られますか？", a: "無料で、登録も要りません。入力した内容はお使いの端末のブラウザの中だけに保存され、市のサーバーには送られません。" },
  { q: "年収と手取りの違いは何ですか？", a: "年収（額面）は会社が払う給料の合計で、手取りはそこから所得税・住民税・社会保険料（健康保険・厚生年金・雇用保険）を引いたあとに、実際に口座に入る金額です。" },
  { q: "手取りは年収のどれくらいですか？", a: "年収や家族構成で変わりますが、多くの人で年収の75〜80%くらいです。年収が高いほど税率が上がるので、割合は下がります。" },
  { q: "住民税はいつの年収で決まりますか？", a: "住民税は前の年の所得をもとに、6月から翌年5月まで払います。この計算は、入れた年収の翌年度の住民税の目安を出しています。" },
  { q: "自営業・フリーランスの場合はどう計算しますか？", a: "「働き方」で自営業を選び、1年の売上と経費を入れてください。売上から経費を引いた「もうけ」から、国民健康保険料・国民年金保険料・所得税・住民税・個人事業税を引いた残りを手取りとして出します。青色申告をしている方は、控除の額も選べます。" },
  { q: "40歳から手取りが減るのはなぜですか？", a: "40歳から64歳までの人は、健康保険料に介護保険料が加わるためです。年齢で「40〜64歳」を選ぶと反映されます。" },
];

export default function Page() {
  return (
    <main className="cm-container">
      <FaqJsonLd items={faqs} />
      <ToolHead tool={tool} lead={<>年収を入れるだけで、税金と社会保険料を引いたあとに残る「手取り」の目安がわかります。会社員・パートの方も、自営業・フリーランスの方も使えます。</>} />
      <Tedori />
      <Basics
        title="収入から引かれるもの"
        lead={<>会社員の給料からは、社会保険料・所得税・住民税の3つが毎月引かれます。自営業の方は、売上から経費を引いた「もうけ」から、同じ3つを自分で納めます。働き方によって、保険の種類と、税金の計算のもとがちがいます。</>}
        figure={
          <Flow items={[
            { label: "年収" },
            { label: "給与所得控除・経費を引く", sub: "会社員と自営業でちがう" },
            { label: "社会保険料・基礎控除などを引く" },
            { label: "課税所得", sub: "税金がかかる部分", strong: true },
            { label: "税率をかける", sub: "所得税5〜45%・住民税10%" },
          ]} />
        }
        steps={[
          { icon: "shield", title: "社会保険料", body: "会社員は健康保険・厚生年金・雇用保険で、会社と半分ずつ負担し、給料から引かれます。自営業は国民健康保険と国民年金で、全額を自分で納めます。どちらも40歳からは介護保険料が加わります。" },
          { icon: "coin", title: "所得税", body: "会社員は年収から給与所得控除を、自営業は売上から経費と青色申告特別控除を引いて「所得」を出します。そこから社会保険料や基礎控除などを引いた「課税所得」に、5〜45%の税率をかけます。会社員は年末調整、自営業は確定申告で精算します。" },
          { icon: "hall", title: "住民税", body: "住んでいる市区町村と都道府県に納める税金です。前の年の所得をもとに、おおむね10%で計算します。会社員は6月から翌年5月まで毎月の給料から引かれ、自営業は年4回に分けて納めます。自営業で所得が290万円をこえる方は、個人事業税もかかります。" },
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
