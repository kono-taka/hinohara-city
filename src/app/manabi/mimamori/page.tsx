import Link from "next/link";
import type { Metadata } from "next";
import { manabiMeta } from "@/lib/manabi/seo";
import Mimamori from "@/components/manabi/Mimamori";
import { kirokuCatalog } from "@/lib/manabi/kiroku-catalog";
import "../kiroku.css";

export const metadata: Metadata = {
  ...manabiMeta({
    title: "見守りページ",
    description: "まなびのはらっぱ で、子どもがどこまで進んだかを見るページです。",
    path: "/manabi/mimamori",
    noindex: true,
  }),
  // URL の うしろ(#m=…)は サーバーに 送られないが、念のため ほかの サイトへ リンク元を 渡さない
  referrer: "no-referrer",
};

export default function MimamoriPage() {
  return (
    <main className="mx-otona">
      <section className="mx-hero mx-s-seikatsu">
        <div className="mx-wrap">
          <nav className="mx-crumb"><Link href="/manabi">まなび</Link><span>›</span><span>見守りページ</span></nav>
          <h1 className="mx-in">見守りページ</h1>
          <p>子どもがどこまで進んだかを、離れた場所から見られるページです。</p>
        </div>
      </section>
      <div className="mx-wrap" style={{ maxWidth: 820 }}>
        <Mimamori catalog={kirokuCatalog()} />
      </div>
    </main>
  );
}
