import type { Metadata } from "next";
import FaqJsonLd from "@/components/FaqJsonLd";
import { ToolHead, Faq, Credit, Related } from "@/components/commons/ToolParts";
import Talk from "@/components/commons/Talk";
import Basics, { Flow } from "@/components/commons/Basics";
import { commonsTool } from "@/lib/commons";
import InvoiceMaker from "./InvoiceMaker";

const tool = commonsTool("invoice");

export const metadata: Metadata = {
  title: "請求書・見積書メーカー（無料・登録不要・インボイス対応）",
  description:
    "インボイス（適格請求書）の記載事項に対応した請求書・見積書を、無料・登録不要でつくれます。入力した内容はお使いの端末の中だけに保存されます。印刷やPDF保存ができます。日野原市の無料ウェブツール「ひのはらコモンズ」。",
  alternates: { canonical: "/commons/invoice" },
};

const faqs = [
  {
    q: "本当に無料ですか？登録は要りますか？",
    a: "無料で、登録も要りません。日野原市民・市内事業者でなくても使えます。",
  },
  {
    q: "入力した内容はどこに保存されますか？",
    a: "お使いの端末のブラウザの中だけに保存されます。市のサーバーには送られず、市が内容を見ることはありません。別の端末やブラウザでは引き継がれないので、作った書類はPDFで保存してください。",
  },
  {
    q: "インボイス（適格請求書）として使えますか？",
    a: "登録番号・取引の日付・税率ごとの合計と消費税額など、インボイスに必要な記載事項を入れられるようにしています。画面の「インボイスの記載事項」がすべて「入っています」になっていれば、記載事項はそろっています。",
  },
  {
    q: "インボイス登録をしていない（免税事業者）のですが使えますか？",
    a: "使えます。登録番号を空欄にすれば、ふつうの請求書として作れます。",
  },
  {
    q: "消費税の端数はどう計算していますか？",
    a: "税率（10%・8%）ごとに金額を合計してから、1回だけ端数を処理します。処理の方法は切り捨て・四捨五入・切り上げから選べます（初めは切り捨て）。",
  },
  {
    q: "PDFにするにはどうしますか？",
    a: "「印刷・PDFで保存」を押し、印刷の画面で送信先（プリンター）を「PDFに保存」にしてください。スマートフォンでは、印刷の画面から共有やファイルへの保存ができます。",
  },
];

export default function InvoicePage() {
  return (
    <main className="cm-container">
      <FaqJsonLd items={faqs} />
      <ToolHead
        tool={tool}
        lead={<>個人事業主・小さなお店・フリーランスの方が、請求書や見積書をつくれます。インボイスに必要な項目がそろっているかを確かめながら作り、そのまま印刷やPDFで保存できます。</>}
      />
      <InvoiceMaker />
      <Related tool={tool} />
      <Basics
        eyebrow="書類のきほん"
        title="見積書と請求書を出す順番"
        lead={<>見積書と請求書は、仕事の内容と金額を相手と書面で確かめあうための書類です。ふつうは、仕事の前に見積書を、仕事のあとに請求書を出します。</>}
        figure={
          <Flow items={[
            { label: "見積書を出す" },
            { label: "仕事をする" },
            { label: "請求書を出す" },
            { label: "代金が振り込まれる", strong: true },
          ]} />
        }
        steps={[
          { icon: "tag", title: "見積書", body: "仕事を受ける前に、内容と金額を相手に伝える書類です。相手の了承を得てから仕事を始めると、あとで金額の行き違いが起きにくくなります。" },
          { icon: "invoice", title: "請求書", body: "仕事を終えたあとに、代金の支払いをお願いする書類です。支払期限と振込先を書いておくと、相手が支払いの手続きをしやすくなります。" },
          { icon: "check", title: "インボイス（適格請求書）", body: "インボイスは、決められた項目のそろった請求書です。出せるのは、税務署に登録した事業者です。登録していない方も、ふつうの請求書は出せます。" },
        ]}
      />
      <Talk id="invoice" />
      <Faq items={faqs} />
      <section className="cm-section" style={{ paddingTop: 56 }}>
        <div className="cm-callout" data-reveal>
          <div className="cm-callout__title">日野原市内の事業者の方へ</div>
          請求書の出し方や、帳簿・税務の進め方は、日野原市 産業振興課（0100-88-1141）や、日野原市商工会の無料経営・税務相談（0100-88-1300）でも相談できます。インボイス制度そのものについては、<a href="https://www.nta.go.jp/" target="_blank" rel="noopener noreferrer">国税庁</a>の案内をご覧ください。計算の結果や書類の内容は、ご自身で確かめてからお使いください。
        </div>
        <Credit tool={tool} updated="令和8年12月13日" />
      </section>
    </main>
  );
}
