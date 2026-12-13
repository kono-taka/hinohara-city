import type { Metadata } from "next";
import FaqJsonLd from "@/components/FaqJsonLd";
import { ToolHead, Faq, Credit, Related } from "@/components/commons/ToolParts";
import Basics from "@/components/commons/Basics";
import Talk from "@/components/commons/Talk";
import { commonsTool } from "@/lib/commons";
import Kirinuki from "./Kirinuki";

const tool = commonsTool("kirinuki");

export const metadata: Metadata = {
  title: "写真を切り抜く・回す（証明写真の比率にも／無料・登録不要）",
  description: "写真の必要な部分だけを切り抜き、横向きの写真を回して保存する無料ツール。正方形や証明写真（縦4×横3cm）の比率にもできます。写真は端末の中で処理し、どこにも送りません。日野原市の無料ウェブツール「ひのはらコモンズ」。",
  keywords: tool.keywords,
  alternates: { canonical: "/commons/kirinuki" },
  openGraph: { title: "写真を切り抜く・回す｜ひのはらコモンズ", description: "必要な部分だけを切り抜き、向きを直します。写真は端末の中で処理します。", url: "/commons/kirinuki" },
};

const faqs = [
  { q: "マイナンバーカードやパスポートの申請写真に使えますか？", a: "比率をそろえるのには使えます。ただし、申請写真には顔の大きさや背景、撮影時期などの決まりがあります。切り抜く前に、申請先の案内で決まりを確かめてください。" },
  { q: "写真はどこかに送られますか？", a: "送られません。写真の読み込みと書き出しは、お使いの端末のブラウザの中で行います。" },
  { q: "スマートフォンでも使えますか？", a: "使えます。枠の中を指でなぞると枠が動き、右下の丸を引っぱると大きさが変わります。パソコンでは、枠を選んで矢印キーで動かし、Shiftキーと矢印キーで大きさを変えることもできます。" },
  { q: "画質は落ちますか？", a: "もとの写真の細かさのまま切り抜きます。容量を小さくしたいときは、切り抜いたあとに「写真の容量を小さくする」をお使いください。" },
];

export default function Page() {
  return (
    <main className="cm-container">
      <FaqJsonLd items={faqs} />
      <ToolHead tool={tool} lead={<>写真に余計なものが写り込んでいる、横向きのまま保存されてしまった。そんなときに、必要な部分だけを切り抜き、向きを直します。写真は端末の中で処理し、どこにも送りません。</>} />
      <Kirinuki />
      <Related tool={tool} />
      <Basics
        eyebrow="写真のきほん"
        title="切り抜く前に確かめること"
        lead={<>写真を提出するときは、写す範囲や縦横の比率が決まっていることがあります。決まりに合わせて切り抜くと、出し直しを減らせます。</>}
        steps={[
          { icon: "photo", title: "縦横の比率", body: "証明写真は縦4cm×横3cmが多く、比率は縦4：横3です。「枠の形」で選ぶと、その比率のまま枠を動かせます。" },
          { icon: "eye", title: "写り込み", body: "人に見せる写真では、ほかの人の顔や住所、車のナンバーなどが写っていないかを確かめ、切り抜いておきましょう。" },
          { icon: "lock", title: "位置情報", body: "書き出した写真には、撮影した場所などの付帯情報は含まれません。" },
        ]}
      />
      <Talk id="kirinuki" />
      <Faq items={faqs} />
      <section className="cm-section" style={{ paddingTop: 56 }}>
        <div className="cm-callout" data-reveal>
          <div className="cm-callout__title">お使いになる前に</div>
          申請写真には、顔の大きさや背景など、申請先ごとの決まりがあります。申請の案内をあわせてご確認ください。このツールは、HINOHARAHIRO の画像ツール「Image Toolbox」をもとに、ブラウザで使えるように市がつくりました。
        </div>
        <Credit tool={tool} updated="令和8年12月13日" />
      </section>
    </main>
  );
}
