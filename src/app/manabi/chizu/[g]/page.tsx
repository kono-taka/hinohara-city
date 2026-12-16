import { redirect } from "next/navigation";
import { GRADES } from "@/lib/manabi/grades";

export const dynamicParams = false;

export function generateStaticParams() {
  return GRADES.map((g) => ({ g: String(g) }));
}

/*
 * むかしの「ちず」→「まち」。2026-12-16 たか「まちづくりが 面白いのではなく 勉強そのものが 面白い」で まちを やめた。
 * しおりや 共有で のこった リンクは、学年の カードの ページへ。
 */
export default async function ChizuPage({ params }: { params: Promise<{ g: string }> }) {
  redirect(`/manabi/card/${(await params).g}`);
}
