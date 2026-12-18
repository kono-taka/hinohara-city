import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { findCourse } from "@/lib/manabi/courses";
import { ROADS, findRoad } from "@/lib/manabi/michi-road";
import { toiOf } from "@/lib/manabi/toi";
import { unitPhoto } from "@/lib/manabi/unit-card";
import { komaLabel, komaOf, usesKoma } from "@/lib/manabi/koma";
import { bun, plain } from "@/components/manabi/bun";
import MichiRoad from "@/components/manabi/MichiRoad";
import type { PathTerm } from "@/components/manabi/UnitPath";
import { manabiMeta } from "@/lib/manabi/seo";
import "@/components/manabi/unit-path.css";
import "@/components/manabi/michi-road.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return ROADS.map((r) => ({ road: r.key }));
}

export async function generateMetadata({ params }: { params: Promise<{ road: string }> }): Promise<Metadata> {
  const { road } = await params;
  const r = findRoad(road);
  if (!r) return {};
  return manabiMeta({ title: `${r.name}(1〜6年を1本の道で)`, description: "小学1〜6年の単元を、学年で区切らず1本の道に並べました。どこからでも進めて、つまずいたら前にもどれます。", path: `/manabi/michi/${r.key}` });
}

const KANA = ["", "1ねんせい", "2ねんせい", "3年生{ねんせい}", "4年生{ねんせい}", "5年生{ねんせい}", "6年生{ねんせい}"];

export default async function MichiPage({ params }: { params: Promise<{ road: string }> }) {
  const { road } = await params;
  const r = findRoad(road);
  if (!r) notFound();
  const cs = r.courses.map((s) => findCourse(s)!);
  // 学年は みちの 上の 看板だけ(「ここから 2ねんせい」。390px で 1行に おさめる)
  const terms: PathTerm[] = cs.map((c) => ({
    name: `ここから ${KANA[c.grade]}`,
    units: c.units.map((u) => ({
      course: c.slug,
      slug: u.slug,
      no: u.no,
      title: toiOf(u),
      label: plain(toiOf(u)),
      photo: unitPhoto(c.slug, u),
      koma: usesKoma(c.slug, u) ? komaOf(u).map((k) => ({ kind: k.kind, label: komaLabel(k, u) })) : undefined,
      tags: [],
    })),
  }));
  return (
    <main className={`mx-s-${cs[0].key} mr`}>
      <section className="mx-hero">
        <div className="mx-wrap">
          <h1 className="mx-in">{bun(r.name)}</h1>
          <p className="mx-in" style={{ ["--i" as string]: 1 }}>{bun("1ねんせいから 6ねんせいまで、1本{ぽん}の みち。なぞを といて すすもう。")}</p>
        </div>
      </section>
      <div className="mx-wrap">
        <MichiRoad road={r.key} terms={terms} starts={cs.map((c) => `${c.slug}/${c.units[0].slug}`)} canTobi={cs.flatMap((c) => c.units.filter((u) => u.practice.some((x) => !x.open)).map((u) => `${c.slug}/${u.slug}`))} />
      </div>
    </main>
  );
}
