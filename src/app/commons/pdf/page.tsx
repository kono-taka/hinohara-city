import type { Metadata } from "next";
import FaqJsonLd from "@/components/FaqJsonLd";
import { ToolHead, Faq, Credit, Related } from "@/components/commons/ToolParts";
import Basics from "@/components/commons/Basics";
import Talk from "@/components/commons/Talk";
import { commonsTool } from "@/lib/commons";
import PdfTool from "./PdfTool";

const tool = commonsTool("pdf");

export const metadata: Metadata = {
  title: "PDFをまとめる・分ける（結合・ページ抽出／無料・登録不要）",
  description: "いくつかのPDFを1つにまとめる、必要なページだけを取り出す、1ページずつに分ける無料ツール。PDFは端末の中で処理し、どこにも送りません。日野原市の無料ウェブツール「ひのはらコモンズ」。",
  keywords: tool.keywords,
  alternates: { canonical: "/commons/pdf" },
  openGraph: { title: "PDFをまとめる・分ける｜ひのはらコモンズ", description: "PDFの結合とページの取り出し。PDFは端末の中で処理します。", url: "/commons/pdf" },
};

const faqs = [
  { q: "PDFはどこかに送られますか？", a: "送られません。PDFの読み込みと書き出しは、お使いの端末のブラウザの中で行います。個人情報が書かれた書類も、端末の外には出ません。" },
  { q: "パスワードがかかったPDFは使えますか？", a: "使えません。パスワードを外してから、お使いください。" },
  { q: "ページの指定のしかたを教えてください。", a: "「1-3, 5」と入れると、1・2・3・5ページ目を取り出します。「8-」と入れると、8ページ目から最後までです。入れた順番どおりに並びます。" },
  { q: "もとのPDFは変わりますか？", a: "変わりません。できあがったPDFは、新しいファイルとして保存されます。" },
];

export default function Page() {
  return (
    <main className="cm-container">
      <FaqJsonLd items={faqs} />
      <ToolHead tool={tool} lead={<>申請書と添付書類を1つのPDFにまとめたい、届いたPDFから必要なページだけを出したい。そんなときに使えます。PDFは端末の中で処理し、どこにも送りません。</>} />
      <PdfTool />
      <Related tool={tool} />
      <Basics
        eyebrow="PDFのきほん"
        title="まとめる・取り出す・分ける"
        lead={<>オンライン申請では、「添付できるファイルは1つまで」「必要なページだけを添付」と決まっていることがあります。書類に合わせて、PDFを組みかえてください。</>}
        steps={[
          { icon: "layers", title: "まとめる", body: "いくつかのPDFを、えらんだ順に1つのファイルにします。申請書と証明書をまとめて出すときに。" },
          { icon: "check", title: "取り出す", body: "「1-3, 5」のように、必要なページだけを抜き出して新しいPDFにします。" },
          { icon: "pdf", title: "分ける", body: "1ページずつ、別々のPDFにします。書類ごとに分けて保存したいときに。" },
        ]}
      />
      <Talk id="pdf" />
      <Faq items={faqs} />
      <section className="cm-section" style={{ paddingTop: 56 }}>
        <div className="cm-callout" data-reveal>
          <div className="cm-callout__title">お使いになる前に</div>
          申請先によって、PDFの容量やページ数に決まりがあることがあります。申請の案内をあわせてご確認ください。このツールは、HINOHARAHIRO の画像ツール「Image Toolbox」をもとに、ブラウザで使えるように市がつくりました。
        </div>
        <Credit tool={tool} updated="令和8年12月13日" />
      </section>
    </main>
  );
}
