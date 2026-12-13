import type { Metadata } from "next";
import FaqJsonLd from "@/components/FaqJsonLd";
import { ToolHead, Faq, Credit, Related } from "@/components/commons/ToolParts";
import Basics, { StackBar } from "@/components/commons/Basics";
import Talk from "@/components/commons/Talk";
import { GuideLinks } from "@/components/commons/Guide";
import { commonsTool } from "@/lib/commons";
import Souzoku from "./Souzoku";

const tool = commonsTool("souzoku");

export const metadata: Metadata = {
  title: "相続税の計算（かかるかどうか・いくらか・無料）",
  description: "財産の合計と家族を入れるだけで、相続税がかかるかどうか、かかるならいくらかの目安と、ひとりずつの取り分がわかる無料ツール。登録不要。日野原市の「ひのはらコモンズ」。",
  keywords: tool.keywords,
  alternates: { canonical: "/commons/souzoku" },
  openGraph: { title: "相続税の計算（かかるかどうか・いくらか・無料）｜ひのはらコモンズ", description: "財産の合計と家族を入れるだけで、相続税がかかるかどうか、かかるならいくらかの目安と、ひとりずつの取り分がわかる無料ツール。登録不要。日野原市の「ひのはらコモンズ」。", url: "/commons/souzoku" },
};

const faqs = [
  { q: "無料ですか？入力した内容はどこかに送られますか？", a: "無料で、登録も要りません。入力した内容はお使いの端末のブラウザの中だけに保存され、市のサーバーには送られません。" },
  { q: "相続税はどれくらいの財産からかかりますか？", a: "「3,000万円＋600万円×相続する人の数」の基礎控除をこえるとかかります。たとえば配偶者と子ども2人なら、4,800万円までは相続税がかかりません。" },
  { q: "生命保険金にも相続税はかかりますか？", a: "亡くなった方が保険料を払っていた生命保険金は相続税の対象ですが、「500万円×相続する人の数」までは非課税です。" },
  { q: "配偶者には相続税がかからないのですか？", a: "「配偶者の税額軽減」で、法定相続分または1億6,000万円までは相続税がかかりません。ただし、使うには申告が必要です。" },
  { q: "自宅の土地はどう計算すればいいですか？", a: "土地はふつう路線価や固定資産税評価額で評価します。家族が住み続ける自宅の土地は「小規模宅地等の特例」で評価が最大8割下がることがあり、この計算には入っていません。" },
];

export default function Page() {
  return (
    <main className="cm-container">
      <FaqJsonLd items={faqs} />
      <ToolHead tool={tool} lead={<>財産のだいたいの合計と家族を入れるだけで、相続税がかかるかどうか、かかるならいくらかの目安がわかります。</>} />
      <Souzoku />
      <Related tool={tool} />
      <Basics
        title="相続税のしくみ"
        lead={<>相続税は、亡くなった方の財産を受け継いだときにかかる税金です。ただし、財産が「基礎控除」の額までなら、相続税はかからず、申告も要りません。</>}
        figure={
          <StackBar
            caption="配偶者と子ども2人が相続する場合の基礎控除"
            total="4,800万円"
            parts={[
              { label: "どなたにもある分", value: "3,000万円", ratio: 30 / 48, color: "var(--cm-c-1)" },
              { label: "600万円×相続する人の数（3人）", value: "1,800万円", ratio: 18 / 48, color: "var(--cm-c-2)" },
            ]}
          />
        }
        steps={[
          { icon: "people", title: "だれが相続するかを確かめる", body: "配偶者はいつも相続人になります。そのほかは、子ども、子どもがいなければ親、親もいなければ兄弟姉妹の順です。この人たちを「法定相続人」といいます。" },
          { icon: "wallet", title: "財産の合計と基礎控除をくらべる", body: "預貯金・土地や家・株などの合計から、借金やお葬式の費用を引きます。それが基礎控除（3,000万円＋600万円×法定相続人の数）以下なら、相続税はかかりません。" },
          { icon: "invoice", title: "こえたら申告する", body: "基礎控除をこえたときは、申告して相続税を納めます。期限は、亡くなったことを知った日の翌日から10か月以内です。" },
        ]}
        note={<>相続税の税率（10〜55%）や、配偶者の税を軽くする特例は、上の計算に入っています。実際の申告は、税務署や税理士にご相談ください。</>}
      />
      <GuideLinks tool="souzoku" />
      <Talk id="souzoku" />
      <Faq items={faqs} />
      <section className="cm-section" style={{ paddingTop: 56 }}>
        <div className="cm-callout" data-reveal>
          <div className="cm-callout__title">結果について</div>
          相続税は、多くの家族ではかかりません（亡くなった方のうち、相続税がかかるのは1割ほどです）。かかりそうな場合や、土地・家の分け方に迷う場合は、早めに税務署や税理士にご相談ください。
        </div>
        <Credit tool={tool} updated="令和8年12月13日" />
      </section>
    </main>
  );
}
