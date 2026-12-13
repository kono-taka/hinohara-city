import type { Metadata } from "next";
import FaqJsonLd from "@/components/FaqJsonLd";
import { ToolHead, Faq, Credit, Related } from "@/components/commons/ToolParts";
import Basics from "@/components/commons/Basics";
import Talk from "@/components/commons/Talk";
import { commonsTool } from "@/lib/commons";
import Keishiki from "./Keishiki";

const tool = commonsTool("keishiki");

export const metadata: Metadata = {
  title: "写真の形式を変える（HEIC・PNG・WebPをJPEGに／無料・登録不要）",
  description: "iPhoneのHEIC写真やPNG・WebPの画像を、JPEG・PNG・WebPに変える無料ツール。「JPEGで提出してください」と言われたときに。写真は端末の中で処理し、どこにも送りません。日野原市の無料ウェブツール「ひのはらコモンズ」。",
  keywords: tool.keywords,
  alternates: { canonical: "/commons/keishiki" },
  openGraph: { title: "写真の形式を変える｜ひのはらコモンズ", description: "HEIC・PNG・WebPをJPEGなどに。写真は端末の中で処理します。", url: "/commons/keishiki" },
};

const faqs = [
  { q: "申請先から「JPEGで出してください」と言われました。", a: "「JPEG（.jpg）」を選んでから、写真を入れてください。できあがった写真の名前の最後が「.jpg」になっていれば、JPEGです。容量の上限も決まっているときは、「写真の容量を小さくする」をお使いください。" },
  { q: "iPhoneの写真（HEIC形式）は変えられますか？", a: "Safari では変えられます。ほかのブラウザでは読み込めないことがあります。そのときは、iPhoneの「設定」→「カメラ」→「フォーマット」で「互換性優先」を選ぶと、はじめからJPEGで撮影できます。" },
  { q: "写真はどこかに送られますか？", a: "送られません。写真の読み込みと書き出しは、お使いの端末のブラウザの中で行います。" },
  { q: "画質は落ちますか？", a: "JPEGとWebPでは、見た目にはほとんどわからない程度の画質で書き出します。PNGは画質が落ちませんが、写真では容量が大きくなります。" },
];

export default function Page() {
  return (
    <main className="cm-container">
      <FaqJsonLd items={faqs} />
      <ToolHead tool={tool} lead={<>申請先から「JPEGで」と言われたのに、手もとの写真がHEICやPNGだった。そんなときに、写真の形式を変えます。何枚でもまとめて変えられます。写真は端末の中で処理し、どこにも送りません。</>} />
      <Keishiki />
      <Related tool={tool} />
      <Basics
        eyebrow="写真のきほん"
        title="写真の「形式」とは"
        lead={<>同じ写真でも、記録のしかたにいくつかの種類があり、これを形式といいます。ファイル名の最後の「.jpg」「.png」などで見分けられます。申請先によっては、受け付ける形式が決まっています。</>}
        steps={[
          { icon: "photo", title: "JPEG（.jpg）", body: "写真に向いた形式で、ほとんどの申請や機器で使えます。迷ったらJPEGを選んでください。" },
          { icon: "layers", title: "PNG（.png）", body: "文字や図、画面の写し（スクリーンショット）をくっきり残せます。写真では容量が大きくなります。" },
          { icon: "device", title: "HEIC（.heic）", body: "iPhoneが標準で使う形式です。軽くてきれいですが、受け付けない申請先やパソコンがあります。" },
        ]}
      />
      <Talk id="keishiki" />
      <Faq items={faqs} />
      <section className="cm-section" style={{ paddingTop: 56 }}>
        <div className="cm-callout" data-reveal>
          <div className="cm-callout__title">お使いになる前に</div>
          申請先によって、写真の形式や大きさ、写し方に決まりがあることがあります。申請の案内をあわせてご確認ください。このツールは、HINOHARAHIRO の画像ツール「Image Toolbox」をもとに、ブラウザで使えるように市がつくりました。
        </div>
        <Credit tool={tool} updated="令和8年12月13日" />
      </section>
    </main>
  );
}
