import type { Metadata } from "next";
import KanjiPage from "@/components/manabi/KanjiPage";

export const metadata: Metadata = {
  title: "1ねんせいの かんじ 80じ",
  description: "小学1年生で習う漢字80字を、なかまごとに一覧に。読み方・画数・書き順・使い方と、ものの形からできた漢字のなりたちアニメーション。2〜6年生の漢字(あわせて1026字)にも切りかえられます。",
};

export default function Page() {
  return <KanjiPage grade={1} />;
}
