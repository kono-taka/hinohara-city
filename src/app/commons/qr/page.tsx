import type { Metadata } from "next";
import FaqJsonLd from "@/components/FaqJsonLd";
import { ToolHead, Faq, Credit, Related } from "@/components/commons/ToolParts";
import Basics from "@/components/commons/Basics";
import Talk from "@/components/commons/Talk";
import { commonsTool } from "@/lib/commons";
import QrMaker from "./QrMaker";

const tool = commonsTool("qr");

export const metadata: Metadata = {
  title: "QRコードをつくる（無料・登録不要・商用利用も可）",
  description: "ホームページのアドレス、文章、Wi-Fiの接続、電話番号をQRコードにする無料ツール。PNGとSVGで保存でき、チラシや店頭の掲示に使えます。入力した内容は市に送られません。日野原市の無料ウェブツール「ひのはらコモンズ」。",
  keywords: tool.keywords,
  alternates: { canonical: "/commons/qr" },
  openGraph: { title: "QRコードをつくる｜ひのはらコモンズ", description: "アドレスやWi-Fiの接続をQRコードに。PNG・SVGで保存できます。", url: "/commons/qr" },
};

const faqs = [
  { q: "無料ですか？チラシやお店の掲示に使ってもいいですか？", a: "無料で、登録も要りません。できたQRコードは、チラシ・名刺・店頭の掲示・自治会の回覧など、仕事にも自由にお使いいただけます。市への届け出も要りません。" },
  { q: "QRコードに有効期限はありますか？", a: "ありません。このツールのQRコードは、入力した内容をそのまま図にしたもので、市のサーバーを経由しません。そのため、市のサイトが止まっても読み取れます。ただし、リンク先のページがなくなると開けなくなります。" },
  { q: "Wi-Fiのパスワードは市に送られますか？", a: "送られません。QRコードはお使いの端末の中で作ります。パスワードは端末にも保存せず、画面を閉じると消えます。" },
  { q: "PNGとSVGはどう使い分けますか？", a: "ふだんはPNGで十分です。印刷会社に出すチラシや、大きなポスターに使うときは、拡大しても線がにじまないSVGが向いています。" },
  { q: "読み取れないことがあります。", a: "小さく印刷しすぎると読み取りにくくなります。2センチ四方以上を目安にしてください。色の薄いQRコードや、写真の上に重ねたものも読み取りにくくなります。" },
];

export default function Page() {
  return (
    <main className="cm-container">
      <FaqJsonLd items={faqs} />
      <ToolHead tool={tool} lead={<>お店のホームページ、イベントの申込ページ、来客用のWi-Fiなどを、スマートフォンのカメラで読み取れるQRコードにします。チラシや店頭の掲示にお使いください。入力した内容は端末の中で扱い、市には送りません。</>} />
      <QrMaker />
      <Related tool={tool} />
      <Basics
        eyebrow="QRコードのきほん"
        title="QRコードに入っているもの"
        lead={<>QRコードは、文字を白と黒の点の並びに置きかえたものです。カメラで読み取ると、もとの文字に戻り、アドレスならそのページが開きます。</>}
        steps={[
          { icon: "external", title: "ウェブページ", body: "ホームページや申込ページのアドレスを入れます。アドレスを手で打ってもらう手間がなくなります。" },
          { icon: "device", title: "Wi-Fiの接続", body: "ネットワーク名とパスワードを入れておくと、読み取るだけでつながります。お店や集会所の来客用に便利です。" },
          { icon: "info", title: "長さと読み取りやすさ", body: "入れる文字が長いほど点が細かくなり、読み取りにくくなります。アドレスは短いものを選んでください。" },
        ]}
      />
      <Talk id="qr" />
      <Faq items={faqs} />
      <section className="cm-section" style={{ paddingTop: 56 }}>
        <div className="cm-callout" data-reveal>
          <div className="cm-callout__title">お使いになる前に</div>
          QRコードは、だれでも作れます。市民のみなさんがQRコードを読み取るときも、開いたページのアドレスが見覚えのあるものかを確かめてから、入力や支払いをしてください。QRコードは株式会社デンソーウェーブの登録商標です。
        </div>
        <Credit tool={tool} updated="令和8年12月13日" />
      </section>
    </main>
  );
}
