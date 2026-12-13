import type { Metadata } from "next";
import FaqJsonLd from "@/components/FaqJsonLd";
import { ToolHead, Faq, Credit, Related } from "@/components/commons/ToolParts";
import Talk from "@/components/commons/Talk";
import { commonsTool } from "@/lib/commons";
import KakeiSheet from "./KakeiSheet";

const tool = commonsTool("kakei");

export const metadata: Metadata = {
  title: "家計の見直しシート（無料・登録不要）",
  description:
    "毎月の手取りと支出を入れるだけで、残るお金・見直しどころ・見直した場合の1年と10年の効果がわかる無料の家計ツール。登録不要で、入力した内容はお使いの端末の中だけに保存されます。日野原市の無料ウェブツール「ひのはらコモンズ」。",
  alternates: { canonical: "/commons/kakei" },
};

const faqs = [
  { q: "本当に無料ですか？登録は要りますか？", a: "無料で、登録も要りません。日野原市民でなくても、どなたでも使えます。" },
  { q: "入力した金額はどこに保存されますか？", a: "お使いの端末のブラウザの中だけに保存されます。市のサーバーには送られず、市が内容を見ることはありません。別の端末やブラウザには引き継がれません。" },
  { q: "毎月の金額がわからない費目はどうすればいいですか？", a: "通帳やカードの明細を1か月分見て、だいたいの金額で大丈夫です。年に1回だけ払うもの（保険料・税金・車検など）は、1年分を12で割って入れてください。" },
  { q: "「目安」はどうやって決めていますか？", a: "家計相談でよく使われる、手取りに対する割合の一例です（住まい25%、食費15% など）。家族の人数・住む地域・持ち家か賃貸かで大きく変わるので、決まりではなく、見直す場所を探す手がかりとして使ってください。" },
  { q: "どこから見直すのがいいですか？", a: "毎月かならずかかる固定費（住まい・通信・保険・車・サブスク）からがおすすめです。一度見直すと、その後は何もしなくても毎月効き続けます。" },
  { q: "見直した結果は保存できますか？", a: "「印刷・PDFで保存」から、入れた金額と結果を1枚にまとめて印刷やPDF保存ができます。家計の相談に行くときに持っていくと、話が早く進みます。" },
];

export default function KakeiPage() {
  return (
    <main className="cm-container">
      <FaqJsonLd items={faqs} />
      <ToolHead
        tool={tool}
        lead={<>手取りと、住まい・食費などの大きな支出を入れるだけで、毎月いくら残るか、どこを見直せばいいかがわかります。「見直しを試す」を押すと、1年・10年でどれだけ変わるかも計算します。</>}
      />
      <KakeiSheet />
      <Related tool={tool} />
      <Talk id="kakei" />
      <Faq items={faqs} />
      <section className="cm-section" style={{ paddingTop: 56 }}>
        <div className="cm-callout" data-reveal>
          <div className="cm-callout__title">日野原市にお住まいの方へ</div>
          家計やくらしのお金の困りごとは、日野原市役所（0100-88-1111）でも相談先をご案内しています。シートを印刷して持っていくと、話が早く進みます。このシートの結果は目安です。保険・ローン・税金などの判断は、それぞれの専門家にもご相談ください。
        </div>
        <Credit tool={tool} updated="令和8年12月13日" />
      </section>
    </main>
  );
}
