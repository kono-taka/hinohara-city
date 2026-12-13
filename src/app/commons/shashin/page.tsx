import type { Metadata } from "next";
import FaqJsonLd from "@/components/FaqJsonLd";
import { ToolHead, Faq, Credit, Related } from "@/components/commons/ToolParts";
import Basics, { StackBar } from "@/components/commons/Basics";
import Talk from "@/components/commons/Talk";
import { commonsTool } from "@/lib/commons";
import Shashin from "./Shashin";

const tool = commonsTool("shashin");

export const metadata: Metadata = {
  title: "写真の容量を小さくする（無料・登録不要・オンライン申請に）",
  description: "スマートフォンの写真を、オンライン申請やメールに出せる大きさ・容量（1MB以下など）にする無料ツール。位置情報も消えます。写真は端末の中で処理し、どこにも送りません。日野原市の無料ウェブツール「ひのはらコモンズ」。",
  keywords: tool.keywords,
  alternates: { canonical: "/commons/shashin" },
  openGraph: { title: "写真の容量を小さくする｜ひのはらコモンズ", description: "オンライン申請やメールに出せる容量に。写真は端末の中で処理します。", url: "/commons/shashin" },
};

const faqs = [
  { q: "無料ですか？写真はどこかに送られますか？", a: "無料で、登録も要りません。写真の読み込みと書き出しは、お使いの端末のブラウザの中で行います。市のサーバーやほかの場所には送りません。" },
  { q: "申請先から「1MB以下」と言われました。どうすればいいですか？", a: "「何KB以下にしますか」で「1MB」を選んでから、写真を入れてください。150KBなど一覧にない値のときは「数字を入れる」を選んで、その数字を入れてください。写真を入れたあとで容量を変えても、作り直します。" },
  { q: "位置情報は本当に消えますか？", a: "書き出した写真には、撮影した場所（位置情報）や機種、撮影日時などの付帯情報は含まれません。もとの写真はそのまま残ります。" },
  { q: "iPhoneの写真（HEIC形式）は使えますか？", a: "Safari では使えます。ほかのブラウザでは読み込めないことがあります。そのときは、iPhoneの「設定」→「カメラ」→「フォーマット」で「互換性優先」を選ぶと、JPEGで撮影できます。" },
  { q: "画質はどのくらい落ちますか？", a: "画面で見るぶんにはほとんど変わらない程度から、上限に収まるまで少しずつ画質を下げます。小さな文字が写った書類は、容量を大きめにするか、「大きさと形式を変える」で長い辺を大きくすると読みやすく残ります。" },
];

export default function Page() {
  return (
    <main className="cm-container">
      <FaqJsonLd items={faqs} />
      <ToolHead tool={tool} lead={<>スマートフォンで撮った写真を、「1MB以下」「200KB以下」など、指定した容量に収まるように小さくします。撮影した場所などの位置情報も消えます。写真は端末の中で処理し、どこにも送りません。</>} />
      <Shashin />
      <Related tool={tool} />
      <Basics
        eyebrow="写真のきほん"
        title="写真の「大きさ」と「容量」"
        lead={<>スマートフォンの写真は、画面で見るよりずっと細かく記録されていて、1枚で数MBになることがあります。オンライン申請では、容量の上限（1MBまで、など）が決まっていることが多いため、出す前に小さくする必要があります。</>}
        figure={
          <>
            <StackBar caption="スマートフォンの写真（4032×3024ピクセルの例）" total="約3MB" parts={[{ label: "そのまま", value: "約3MB", ratio: 1, color: "var(--cm-c-2)" }]} />
            <StackBar caption="長い辺を1600ピクセルにしたとき" total="約0.4MB" parts={[{ label: "小さくしたあと", value: "約0.4MB", ratio: 0.13, color: "var(--cm-c-1)" }]} />
          </>
        }
        steps={[
          { icon: "photo", title: "大きさ（ピクセル）", body: "写真を形づくる点の数です。長い辺が1600ピクセルあれば、パソコンの画面いっぱいに表示しても十分にきれいです。" },
          { icon: "layers", title: "容量（MB・KB）", body: "ファイルの重さです。大きさを小さくしたり、画質を少し下げたりすると軽くなります。1MBは1024KBです。" },
          { icon: "lock", title: "位置情報", body: "スマートフォンの写真には、撮影した場所が記録されていることがあります。人に送る前に消しておくと安心です。このツールで書き出した写真には残りません。" },
        ]}
      />
      <Talk id="shashin" />
      <Faq items={faqs} />
      <section className="cm-section" style={{ paddingTop: 56 }}>
        <div className="cm-callout" data-reveal>
          <div className="cm-callout__title">お使いになる前に</div>
          申請先によって、写真の大きさや形式、写し方に決まりがあることがあります。申請の案内をあわせてご確認ください。このツールは、HINOHARAHIRO の画像ツール「Image Toolbox」をもとに、ブラウザで使えるように市がつくりました。
        </div>
        <Credit tool={tool} updated="令和8年12月13日" />
      </section>
    </main>
  );
}
