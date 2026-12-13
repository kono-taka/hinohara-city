import Link from "next/link";
import type { Metadata } from "next";
import KanjiBoard from "@/components/manabi/KanjiBoard";

export const metadata: Metadata = {
  title: "1ねんせいの かんじ 80じ",
  description: "小学1年生で習う漢字80字を、なかまごとに一覧に。読み方・画数・使い方と、ものの形からできた漢字のなりたちアニメーション。",
};

export default function KanjiPage() {
  return (
    <main className="mx-s-kokugo">
      <section className="mx-hero">
        <div className="mx-hero-shape a" />
        <div className="mx-hero-shape b" />
        <div className="mx-wrap">
          <nav className="mx-crumb"><Link href="/manabi">まなび</Link><span>›</span><Link href="/manabi/kokugo1">1ねん こくご</Link><span>›</span><span>1ねんせいの かんじ</span></nav>
          <h1 className="mx-in">1ねんせいの かんじ 80じ</h1>
          <p className="mx-in" style={{ ["--i" as string]: 1 }}>なかまごとに ならべたよ。かんじを タッチすると、よみかたや つかいかたが わかるよ。</p>
        </div>
      </section>
      <div className="mx-wrap mx-kids" style={{ paddingTop: 32, paddingBottom: 64 }}>
        <KanjiBoard />
        <section className="mx-sec">
          <div className="mx-adult">
            <p>学年別漢字配当表(小学校学習指導要領 平成29年告示)の第1学年の80字です。読みは小学校で習うものを中心に載せています(おんよみはカタカナ、くんよみはひらがな)。1年生は80字を「読み、少しずつ書く」ことが目標です。</p>
          </div>
        </section>
      </div>
    </main>
  );
}
