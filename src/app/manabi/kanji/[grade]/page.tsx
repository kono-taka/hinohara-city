import type { Metadata } from "next";
import { manabiMeta } from "@/lib/manabi/seo";
import { notFound } from "next/navigation";
import KanjiPage, { type Grade } from "@/components/manabi/KanjiPage";
import { GRADE_COUNT } from "@/lib/manabi/kanji-grades";

export const dynamicParams = false;

export function generateStaticParams() {
  return ["2", "3", "4", "5", "6"].map((grade) => ({ grade }));
}

export async function generateMetadata({ params }: { params: Promise<{ grade: string }> }): Promise<Metadata> {
  const g = Number((await params).grade) as Grade;
  return manabiMeta({
    title: `小学${g}年で習う漢字${GRADE_COUNT[g]}字の一覧(読み方・書き順)`,
    description: `小学${g}年生で習う漢字${GRADE_COUNT[g]}字の一覧。読み方・画数・書き順・使い方(言葉の例と読み)。学年別漢字配当表にもとづきます。`,
    path: `/manabi/kanji/${g}`,
  });
}

export default async function Page({ params }: { params: Promise<{ grade: string }> }) {
  const g = Number((await params).grade);
  if (![2, 3, 4, 5, 6].includes(g)) notFound();
  return <KanjiPage grade={g as Grade} />;
}
