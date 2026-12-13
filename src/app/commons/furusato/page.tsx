import type { Metadata } from "next";
import FaqJsonLd from "@/components/FaqJsonLd";
import { ToolHead, Faq, Credit } from "@/components/commons/ToolParts";
import Talk from "@/components/commons/Talk";
import { commonsTool } from "@/lib/commons";
import Furusato from "./Furusato";

const tool = commonsTool("furusato");

export const metadata: Metadata = {
  title: "ふるさと納税の上限計算（いくらまでできる？・無料）",
  description: "年収と家族を入れるだけで、自己負担2,000円で済むふるさと納税の上限額の目安がわかる無料ツール。令和8年の税制に対応。登録不要。日野原市の「ひのはらコモンズ」。",
  keywords: tool.keywords,
  alternates: { canonical: "/commons/furusato" },
  openGraph: { title: "ふるさと納税の上限計算（いくらまでできる？・無料）｜ひのはらコモンズ", description: "年収と家族を入れるだけで、自己負担2,000円で済むふるさと納税の上限額の目安がわかる無料ツール。令和8年の税制に対応。登録不要。日野原市の「ひのはらコモンズ」。", url: "/commons/furusato" },
};

const faqs = [
  { q: "無料ですか？入力した内容はどこかに送られますか？", a: "無料で、登録も要りません。入力した内容はお使いの端末のブラウザの中だけに保存され、市のサーバーには送られません。" },
  { q: "ふるさと納税の上限とは何ですか？", a: "寄付した額のうち2,000円をこえる部分が、所得税と住民税から差し引かれる上限のことです。上限までなら自己負担は2,000円で済みます。上限をこえた分は、そのまま自己負担になります。" },
  { q: "ワンストップ特例とは何ですか？", a: "確定申告をしなくてよい会社員などが、1年の寄付先が5つまでなら、寄付先に申請書を出すだけで税金が差し引かれるしくみです。翌年1月10日までに届くように出します。" },
  { q: "共働きの場合はどうなりますか？", a: "上限は一人ひとりの年収で決まります。夫婦それぞれで計算し、それぞれの名前で寄付してください。" },
  { q: "住宅ローン控除を使っていると変わりますか？", a: "住宅ローン控除で所得税がゼロになる方は、上限が少し下がることがあります。この計算には入っていないので、余裕をもった額にしてください。" },
];

export default function Page() {
  return (
    <main className="cm-container">
      <FaqJsonLd items={faqs} />
      <ToolHead tool={tool} lead={<>年収と家族のことを入れるだけで、自己負担2,000円で済むふるさと納税の上限の目安がわかります。会社員の方向けです。</>} />
      <Furusato />
      <Talk id="furusato" />
      <Faq items={faqs} />
      <section className="cm-section" style={{ paddingTop: 56 }}>
        <div className="cm-callout" data-reveal>
          <div className="cm-callout__title">結果について</div>
          上限はあくまで目安です。上限を超えて寄付した分は自己負担になるので、余裕をもった額にしておくと安心です。住宅ローン控除・医療費控除・iDeCoなどを使う方は、上限が変わることがあります。
        </div>
        <Credit tool={tool} updated="令和8年12月13日" />
      </section>
    </main>
  );
}
