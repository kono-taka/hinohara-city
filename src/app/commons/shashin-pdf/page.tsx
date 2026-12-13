import type { Metadata } from "next";
import FaqJsonLd from "@/components/FaqJsonLd";
import { ToolHead, Faq, Credit, Related } from "@/components/commons/ToolParts";
import Basics from "@/components/commons/Basics";
import Talk from "@/components/commons/Talk";
import { commonsTool } from "@/lib/commons";
import PhotoPdf from "./PhotoPdf";

const tool = commonsTool("shashin-pdf");

export const metadata: Metadata = {
  title: "写真をPDFにまとめる（無料・登録不要・オンライン申請に）",
  description: "書類を撮った写真を、1つのPDFファイルにまとめる無料ツール。A4に合わせて並べ、順番も入れかえられます。写真は端末の中で処理し、どこにも送りません。日野原市の無料ウェブツール「ひのはらコモンズ」。",
  keywords: tool.keywords,
  alternates: { canonical: "/commons/shashin-pdf" },
  openGraph: { title: "写真をPDFにまとめる｜ひのはらコモンズ", description: "書類の写真を1つのPDFに。写真は端末の中で処理します。", url: "/commons/shashin-pdf" },
};

const faqs = [
  { q: "どんなときに使いますか？", a: "オンライン申請で「PDFで添付してください」と言われたときや、領収書・書類の写真を1つのファイルにまとめて送りたいときにお使いください。スキャナーがなくても、スマートフォンで撮った写真からPDFをつくれます。" },
  { q: "写真はどこかに送られますか？", a: "送られません。写真の読み込みとPDFづくりは、お使いの端末のブラウザの中で行います。" },
  { q: "PDFの容量が大きすぎると言われました。", a: "「画質」で「軽く」を選んで、もう一度つくってください。それでも大きいときは、ページを分けて、いくつかのPDFにしてください。" },
  { q: "書類をきれいに撮るこつはありますか？", a: "明るい場所で、書類の真上から撮ってください。影が入らないよう、照明の真下を避けると読みやすくなります。書類の四すみがすべて写るようにします。" },
];

export default function Page() {
  return (
    <main className="cm-container">
      <FaqJsonLd items={faqs} />
      <ToolHead tool={tool} lead={<>申請書類や領収書をスマートフォンで撮り、1つのPDFにまとめます。スキャナーがなくても、オンライン申請にPDFで添付できます。</>} />
      <PhotoPdf />
      <Related tool={tool} />
      <Basics
        eyebrow="PDFのきほん"
        title="PDFで出すと、何がよいか"
        lead={<>PDFは、どの機器で開いても同じ見た目になるファイルの形式です。何枚もの写真を1つにまとめられるため、書類を添付する申請でよく使われます。</>}
        steps={[
          { icon: "pdf", title: "1つのファイルに", body: "何ページの書類でも1つのファイルになり、添付や送付の手間が減ります。並べる順番も決められます。" },
          { icon: "print", title: "A4で印刷できる", body: "「A4に合わせる」を選ぶと、受け取った人がそのままA4で印刷できます。" },
          { icon: "gauge", title: "枚数と容量", body: "写真の枚数が多いほど、PDFの容量は大きくなります。申請先に容量の上限があるときは、画質を「軽く」にしてまとめ直します。" },
        ]}
      />
      <Talk id="shashin-pdf" />
      <Faq items={faqs} />
      <section className="cm-section" style={{ paddingTop: 56 }}>
        <div className="cm-callout" data-reveal>
          <div className="cm-callout__title">お使いになる前に</div>
          申請先によって、PDFの容量や書類の写し方に決まりがあることがあります。申請の案内をあわせてご確認ください。このツールは、HINOHARAHIRO の画像ツール「Image Toolbox」をもとに、ブラウザで使えるように市がつくりました。
        </div>
        <Credit tool={tool} updated="令和8年12月13日" />
      </section>
    </main>
  );
}
