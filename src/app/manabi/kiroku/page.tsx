import Link from "next/link";
import type { Metadata } from "next";
import { manabiMeta } from "@/lib/manabi/seo";
import Kiroku from "@/components/manabi/Kiroku";
import { kirokuCatalog } from "@/lib/manabi/kiroku-catalog";
import "../kiroku.css";

export const metadata: Metadata = manabiMeta({
  title: "きろくの かぎ",
  description: "まなびのはらっぱ の進みぐあいを、ほかの端末に引き継ぐための「かぎ」と、おうちのかたの見守りURL。名前などの登録はいりません。",
  path: "/manabi/kiroku",
  noindex: true,
});

export default function KirokuPage() {
  return (
    <main>
      <section className="mx-hero mx-s-seikatsu">
        <div className="mx-wrap">
          <nav className="mx-crumb"><Link href="/manabi">まなび</Link><span>›</span><span>きろくの かぎ</span></nav>
          <h1 className="mx-in">きろくの かぎ</h1>
        </div>
      </section>
      <div className="mx-wrap" style={{ maxWidth: 720 }}>
        <Kiroku catalog={kirokuCatalog()} />
      </div>
    </main>
  );
}
