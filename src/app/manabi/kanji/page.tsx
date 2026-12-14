import type { Metadata } from "next";
import { manabiMeta } from "@/lib/manabi/seo";
import KanjiPage from "@/components/manabi/KanjiPage";

export const metadata: Metadata = manabiMeta({
  title: "小学1年で習う漢字80字の一覧(読み方・書き順・なりたち)",
  description: "小学1年生で習う漢字80字を、なかまごとに一覧に。読み方・画数・書き順・使い方と、ものの形からできた漢字のなりたちアニメーション。2〜6年生の漢字(あわせて1026字)にも切りかえられます。",
  path: "/manabi/kanji",
});

export default function Page() {
  return <KanjiPage grade={1} />;
}
