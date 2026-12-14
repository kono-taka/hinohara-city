import Link from "next/link";
import { AdultBlock, AdultZone } from "@/components/manabi/AdultZone";
import type { Metadata } from "next";
import { manabiMeta } from "@/lib/manabi/seo";
import Gojuon from "@/components/manabi/Gojuon";
import { SRC } from "@/lib/manabi/refs";

export const metadata: Metadata = manabiMeta({
  title: "50音表・ことば図鑑(ひらがな・カタカナ)",
  description: "文字をタッチすると、その音で始まる言葉が絵でたくさん出てくる50音表。ひらがな・カタカナ・濁音・半濁音も。小学1年生のひらがなの学習に。",
  path: "/manabi/kotoba",
});

export default function KotobaPage() {
  return (
    <main className="mx-s-kokugo">
      <section className="mx-hero">
        <div className="mx-hero-shape a" />
        <div className="mx-hero-shape b" />
        <div className="mx-wrap">
          <nav className="mx-crumb"><Link href="/manabi">まなび</Link><span>›</span><Link href="/manabi/nen/1">1ねんせい</Link><span>›</span><span>50おんひょう</span></nav>
          <h1 className="mx-in">50おんひょう・ことばずかん</h1>
          <p className="mx-in" style={{ ["--i" as string]: 1 }}>もじを タッチすると、その おとで はじまる ことばが でて くるよ。ことばを タッチすると よみあげるよ。</p>
        </div>
      </section>
      <div className="mx-wrap mx-kids" style={{ paddingTop: 32, paddingBottom: 64 }}>
        <Gojuon />
        <AdultZone>
          <AdultBlock title="この50音表について">
            <p>紙の50音表では1つの文字に1つの言葉しか載せられませんが、ここでは1つの文字からたくさんの言葉に広げられます。「ほかにも ないかな?」と一緒に探すと、語彙(ごい)がぐんと増えます。カタカナに切りかえると、同じ音のカタカナも確かめられます。</p>
            <p>「この音で始まる言葉」を探す遊びは、言葉のはじめの音を取り出す力(音韻意識)を育てます。この力は、ひらがな1文字を読めるようになることと強く関係していることが、研究で示されています(<a href={SRC.fukagawa2017.url} target="_blank" rel="noopener noreferrer">{SRC.fukagawa2017.by}「{SRC.fukagawa2017.title}」</a>)。</p>
          </AdultBlock>
        </AdultZone>
      </div>
    </main>
  );
}
