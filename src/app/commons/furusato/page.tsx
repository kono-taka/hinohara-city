import type { Metadata } from "next";
import FaqJsonLd from "@/components/FaqJsonLd";
import { ToolHead, Faq, Credit, Related } from "@/components/commons/ToolParts";
import Basics, { StackBar } from "@/components/commons/Basics";
import Talk from "@/components/commons/Talk";
import { GuideLinks } from "@/components/commons/Guide";
import { commonsTool } from "@/lib/commons";
import Furusato from "./Furusato";

const tool = commonsTool("furusato");

export const metadata: Metadata = {
  title: "ふるさと納税の上限計算（いくらまでできる？・無料）",
  description: "年収（自営業の方は売上と経費）と家族を入れるだけで、自己負担2,000円で済むふるさと納税の上限額の目安がわかる無料ツール。会社員・自営業に対応。令和8年の税制に対応。登録不要。日野原市の「ひのはらコモンズ」。",
  keywords: tool.keywords,
  alternates: { canonical: "/commons/furusato" },
  openGraph: { title: "ふるさと納税の上限計算（いくらまでできる？・無料）｜ひのはらコモンズ", description: "年収と家族を入れるだけで、自己負担2,000円で済むふるさと納税の上限額の目安がわかる無料ツール。令和8年の税制に対応。登録不要。日野原市の「ひのはらコモンズ」。", url: "/commons/furusato" },
};

const faqs = [
  { q: "無料ですか？入力した内容はどこかに送られますか？", a: "無料で、登録も要りません。入力した内容はお使いの端末のブラウザの中だけに保存され、市のサーバーには送られません。" },
  { q: "ふるさと納税の上限とは何ですか？", a: "寄付した額のうち2,000円をこえる部分が、所得税と住民税から差し引かれる上限のことです。上限までなら自己負担は2,000円で済みます。上限をこえた分は、そのまま自己負担になります。" },
  { q: "ワンストップ特例とは何ですか？", a: "確定申告をしなくてよい会社員などが、1年の寄付先が5つまでなら、寄付先に申請書を出すだけで税金が差し引かれるしくみです。翌年1月10日までに届くように出します。" },
  { q: "自営業・フリーランスでも同じですか？", a: "上限の考え方は同じですが、計算のもとが「年収」ではなく「売上から経費と青色申告特別控除を引いた所得」になり、社会保険料も国民健康保険と国民年金になります。また、確定申告をするのでワンストップ特例は使えません。確定申告で寄附金控除を申告してください。このツールでは「働き方」で自営業を選ぶと計算できます。" },
  { q: "共働きの場合はどうなりますか？", a: "上限は一人ひとりの年収で決まります。夫婦それぞれで計算し、それぞれの名前で寄付してください。" },
  { q: "住宅ローン控除を使っていると変わりますか？", a: "住宅ローン控除で所得税がゼロになる方は、上限が少し下がることがあります。この計算には入っていないので、余裕をもった額にしてください。" },
];

export default function Page() {
  return (
    <main className="cm-container">
      <FaqJsonLd items={faqs} />
      <ToolHead tool={tool} lead={<>年収と家族のことを入れるだけで、自己負担2,000円で済むふるさと納税の上限の目安がわかります。会社員の方も、自営業・フリーランスの方も使えます。</>} />
      <Furusato />
      <Related tool={tool} />
      <Basics
        title="ふるさと納税のしくみ"
        lead={<>ふるさと納税は、応援したい市区町村に寄付をすると、寄付した額のうち2,000円をこえる分が、税金から差し引かれるしくみです。名前に「納税」とありますが、手続きとしては寄付です。</>}
        figure={
          <StackBar
            caption="3万円を寄付した場合（上限の範囲内のとき）"
            total="30,000円"
            parts={[
              { label: "自己負担", value: "2,000円", ratio: 2 / 30, color: "var(--cm-c-4)" },
              { label: "所得税と住民税から差し引かれる", value: "28,000円", ratio: 28 / 30, color: "var(--cm-c-1)" },
            ]}
          />
        }
        steps={[
          { icon: "gift", title: "寄付をする", body: "住んでいる所以外の市区町村を選んで寄付します。多くの市区町村が、寄付のお礼に地域の特産品などを送っています（お礼の品は寄付額の3割以下と決まっています）。" },
          { icon: "invoice", title: "手続きをする", body: <>税金を差し引いてもらうには、手続きが要ります。会社員の方は、寄付先が5つまでなら、寄付先に申請書を出すだけで済みます（ワンストップ特例）。自営業の方は、確定申告で申告します。</> },
          { icon: "coin", title: "税金が差し引かれる", body: "寄付した年の所得税が戻り、翌年6月からの住民税が少なくなります。ただし、差し引かれる額には上限があり、上限をこえた分は自己負担になります。この上限を計算するのが、上のツールです。" },
        ]}
        note={<>日野原市にお住まいの方が日野原市に寄付した場合も税金は差し引かれますが、お礼の品はお送りしていません。市外の方からの寄付は<a href="/furusato">日野原市のふるさと納税</a>のページでご案内しています。</>}
      />
      <GuideLinks tool="furusato" />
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
