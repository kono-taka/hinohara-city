import type { Metadata } from "next";
import FaqJsonLd from "@/components/FaqJsonLd";
import { ToolHead, Faq, Credit, Related } from "@/components/commons/ToolParts";
import Basics from "@/components/commons/Basics";
import Talk from "@/components/commons/Talk";
import { commonsTool } from "@/lib/commons";
import Scan from "./Scan";

const tool = commonsTool("scan");

export const metadata: Metadata = {
  title: "書類の写真をスキャンのように整える（台形補正・影消し／無料・登録不要）",
  description: "スマートフォンで撮った書類の写真を、スキャナーで読んだようにまっすぐ・白くする無料ツール。紙の四すみを見つけてゆがみを直し、影を消して紙を白くそろえ、色は残します。A3・A4に対応し、JPEG・PNG・PDFで保存できます。写真は端末の中で処理し、どこにも送りません。日野原市の無料ウェブツール「ひのはらコモンズ」。",
  keywords: tool.keywords,
  alternates: { canonical: "/commons/scan" },
  openGraph: { title: "書類の写真をスキャンのように整える｜ひのはらコモンズ", description: "斜めに撮った書類を、まっすぐ・白く。写真は端末の中で処理します。", url: "/commons/scan" },
};

const faqs = [
  { q: "写真はどこかに送られますか？", a: "送られません。紙のふちを見つける処理も、色を整える処理も、お使いの端末のブラウザの中で行います。" },
  { q: "A3の書類を撮るときのこつは？", a: "床や机に広げ、紙が写真いっぱいに写るよう、真上から撮ります。スマートフォンを横向きにすると、A3の横長の書類を大きく写せます。紙より暗い色の机や床の上に置くと、四すみを見つけやすくなります。" },
  { q: "スキャナーと同じ細かさになりますか？", a: "写真の細かさによります。1200万画素のスマートフォンでA3を写真いっぱいに撮ると、約200〜230dpiになります。読んだり提出したりするには足りますが、300dpiのスキャナーほど細かくはなりません。2400万画素ほどの一眼カメラなら、A3で約330dpiになります。整える前の画面に、選んだ紙の大きさで何dpiになるかを表示しています。" },
  { q: "一眼カメラで撮った大きな写真も使えますか？", a: "使えます。パソコンでは、4500万画素ほどの写真までそのままの細かさで整えます。iPhoneやiPadのブラウザでは扱える大きさに限りがあるため、1600万画素ほどに縮めてから整えます。細かく残したいときは、パソコンでお使いください。" },
  { q: "「影を消して白く」と「白黒」は、どう違いますか？", a: "「影を消して白く」は、紙の色を白にそろえ、印やグラフなどの色はそのまま残します。「白黒」は、同じように影を消したうえで、灰色の濃淡にします。ファイルを軽くしたいときや、白黒で印刷するときに向いています。" },
  { q: "iPhoneの「写真」やGoogleフォトに保存できますか？", a: "できます。スマートフォンでJPEGかPNGにして整えると、「写真に保存」のボタンが出ます。押したあとの画面で、iPhoneは「画像を保存」、Androidは「フォト」を選びます。PDFは写真アプリに入らないため、これまでどおりファイルとして保存します。" },
  { q: "何枚もの書類を1つのPDFにしたいときは？", a: "1枚ずつ整えてJPEGで保存し、「写真をPDFにまとめる」で1つのPDFにします。" },
];

export default function Page() {
  return (
    <main className="cm-container">
      <FaqJsonLd items={faqs} />
      <ToolHead tool={tool} lead={<>A3の書類がスキャナーに入らない、手元にスキャナーがない。そんなときに、スマートフォンで撮った書類の写真を、真上から読み取ったように整えます。</>} />
      <Scan />
      <Related tool={tool} />
      <Basics
        eyebrow="撮りかたのきほん"
        title="きれいに整えるための撮りかた"
        lead={<>整える前の写真がよいほど、仕上がりもよくなります。撮るときに、次の3つを気をつけてください。</>}
        steps={[
          { icon: "photo", title: "写真いっぱいに", body: "紙が写真いっぱいに写るよう近づくと、小さな文字までつぶれずに残ります。紙の四すみは、写真の中に入れてください。" },
          { icon: "eye", title: "明るい場所で", body: "窓ぎわなど、明るい場所で撮ります。真上の照明の下では、スマートフォンや手の影が紙に落ちやすくなります。うすい影は、このツールで消せます。" },
          { icon: "layers", title: "紙とちがう色の上に", body: "白い紙は、暗い色の机や床の上に置くと、紙のふちがはっきりして、四すみを見つけやすくなります。" },
        ]}
      />
      <Talk id="scan" />
      <Faq items={faqs} />
      <section className="cm-section" style={{ paddingTop: 56 }}>
        <div className="cm-callout" data-reveal>
          <div className="cm-callout__title">お使いになる前に</div>
          提出先によっては、読み取りの細かさ（dpi）や色が決められていることがあります。提出先の案内をあわせてご確認ください。紙の四すみを見つける処理には、公開されている「scanic」（MITライセンス）を使っています。
        </div>
        <Credit tool={tool} updated="令和8年12月21日" />
      </section>
    </main>
  );
}
