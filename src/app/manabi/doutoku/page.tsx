import Link from "next/link";
import type { Metadata } from "next";
import { bun } from "@/components/manabi/bun";
import { gk } from "@/lib/manabi/gakunen-ji";
import { Illust } from "@/components/manabi/Illust";
import { findCourse } from "@/lib/manabi/courses";
import { toiOf } from "@/lib/manabi/toi";
import { manabiMeta } from "@/lib/manabi/seo";

/*
 * どうとくを 学年で 分けずに 1まいで(12/18 たか「いまを生きる力は学年で分けなくていい」)。
 * 単元の 中身と URL は 学年の 教科(doutoku1〜6)の まま。ここは 入口だけ。
 */
export const metadata: Metadata = manabiMeta({
  title: "どうとく(学年で分けない一覧)",
  description: "小学1〜6年の道徳の単元を、学年で分けずに1ページにならべました。どこからでも考えられます。",
  path: "/manabi/doutoku",
});

const GRADES = [1, 2, 3, 4, 5, 6] as const;

export default function DoutokuAll() {
  const list = GRADES.map((g) => ({ g, c: findCourse(`doutoku${g}`) })).filter((x) => x.c && x.c.units.length);
  return (
    <main className="mx-s-doutoku">
      <section className="mx-hero">
        <div className="mx-wrap">
          <nav className="mx-crumb"><Link href="/manabi">まなび</Link><span>›</span><span>どうとく</span></nav>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <Illust name="s-doutoku" size={56} />
            <h1 className="mx-in">どうとく</h1>
          </div>
          <p className="mx-in" style={{ ["--i" as string]: 1 }}>{bun("学年{がくねん}で 分{わ}けずに、ぜんぶの 問{と}いを ならべたよ。気{き}に なる ところから 考{かんが}えて みよう。")}</p>
        </div>
      </section>
      <div className="mx-wrap">
        {list.map(({ g, c }) => (
          <section key={g}>
            <h2 className="mx-sec-title mx-reveal" style={{ marginTop: 32 }}>{bun(`めやす ${gk(`${g}ねん`, g)}〜`)}</h2>
            <ul className="mx-units">
              {c!.units.map((u, i) => (
                <li key={u.slug} className="mx-in" style={{ ["--i" as string]: i }}>
                  <Link href={`/manabi/${c!.slug}/${u.slug}`} className="mx-card mx-unit-card">
                    <span className="mx-unit-no">{i + 1}</span>
                    <span><span className="t">{bun(toiOf(u))}</span></span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
