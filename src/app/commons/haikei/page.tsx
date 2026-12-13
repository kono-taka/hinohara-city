import type { Metadata } from "next";
import FaqJsonLd from "@/components/FaqJsonLd";
import { ToolHead, Faq, Credit, Related } from "@/components/commons/ToolParts";
import Basics from "@/components/commons/Basics";
import Talk from "@/components/commons/Talk";
import { commonsTool } from "@/lib/commons";
import Haikei from "./Haikei";

const tool = commonsTool("haikei");

export const metadata: Metadata = {
  title: "写真の背景を消す（背景透過・無料・登録不要）",
  description: "写真の背景を消して、人や物だけを残す無料ツール。白い紙に押したはんこやサインの白い部分も消せます。AIも写真の処理も端末の中で動き、写真はどこにも送りません。日野原市の無料ウェブツール「ひのはらコモンズ」。",
  keywords: tool.keywords,
  alternates: { canonical: "/commons/haikei" },
  openGraph: { title: "写真の背景を消す｜ひのはらコモンズ", description: "人や物だけを残し、背景を透明に。写真は端末の中で処理します。", url: "/commons/haikei" },
};

const faqs = [
  { q: "写真はどこかに送られますか？", a: "送られません。背景を見分けるAIも、お使いの端末のブラウザの中で動きます。写真が市のサーバーやほかの場所に送られることはありません。" },
  { q: "はじめて使うとき、時間がかかるのはなぜですか？", a: "はじめて「人や物（写真）」を選んだときだけ、背景を見分けるAI（約46MB）をこの端末に読み込みます。2回目からは端末に残したものを使うので、すぐに始まります。通信量が気になる方は、Wi-Fiにつないでお使いください。" },
  { q: "はんこやサインの画像をつくりたいです。", a: "白い紙にはっきり押した印やサインを、真上から明るい場所で撮ってください。「白い紙の上の字や印」を選ぶと、白い部分だけを消します。うすく残るときは「消す強さ」を強めにしてください。" },
  { q: "きれいに消えないところがあります。", a: "髪の毛のふちや、ガラスのように透けた物、背景と色が近い物は、うまく見分けられないことがあります。背景がすっきりした場所で撮ると、きれいに消えやすくなります。" },
  { q: "電子の書類に、はんこの画像を使ってもいいですか？", a: "画像のはんこを使えるかどうかは、書類の出し先によってちがいます。出し先の案内をご確認ください。市の手続きの多くは、押印が要らなくなっています。" },
];

export default function Page() {
  return (
    <main className="cm-container">
      <FaqJsonLd items={faqs} />
      <ToolHead tool={tool} lead={<>商品の写真を白い背景にしたい、チラシに人物だけを切り抜いて載せたい。そんなときに、写真の背景を消します。白い紙に押したはんこやサインの白い部分も消せます。写真は端末の中で処理し、どこにも送りません。</>} />
      <Haikei />
      <Related tool={tool} />
      <Basics
        eyebrow="写真のきほん"
        title="背景を「透明」にするとは"
        lead={<>背景を消した部分は、色のない「透明」になります。チラシや資料に貼ると、下の色や模様がそのまま見えます。</>}
        steps={[
          { icon: "photo", title: "透明が残る形式", body: "透明な部分を残せるのはPNGです。JPEGには透明がないため、消した部分を白にして保存します。" },
          { icon: "sparkle", title: "AIで見分ける", body: "写真の中の人や物と背景を、AIが見分けます。AIはこの端末の中で動くので、写真は外に出ません。" },
          { icon: "eye", title: "使う前に確かめる", body: "ふちが欠けていないか、拡大して確かめてから使ってください。" },
        ]}
      />
      <Talk id="haikei" />
      <Faq items={faqs} />
      <section className="cm-section" style={{ paddingTop: 56 }}>
        <div className="cm-callout" data-reveal>
          <div className="cm-callout__title">お使いになる前に</div>
          ほかの人が写った写真を使うときは、その人の了解を得てください。このツールは、HINOHARAHIRO の画像ツール「Image Toolbox」をもとに、ブラウザで使えるように市がつくりました。背景を見分けるAIには、IS-Net（DIS、Apache License 2.0）を軽くしたものを使っています。
        </div>
        <Credit tool={tool} updated="令和8年12月13日" />
      </section>
    </main>
  );
}
