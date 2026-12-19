import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { findCourse } from "@/lib/manabi/courses";
import { ROADS, findRoad } from "@/lib/manabi/michi-road";
import { toiOf } from "@/lib/manabi/toi";
import { scaffoldList } from "@/lib/manabi/gen";
import type { Toi } from "@/components/manabi/MichiKimeru";
import { unitPhoto } from "@/lib/manabi/unit-card";
import { komaLabel, komaOf, usesKoma } from "@/lib/manabi/koma";
import { bun, plain } from "@/components/manabi/bun";
import MichiRoad from "@/components/manabi/MichiRoad";
import MichiWorld from "@/components/manabi/MichiWorld";
import NazoPick from "@/components/manabi/NazoPick";
import { roadNazoList } from "@/lib/manabi/michi-nazo-list";
import type { PathTerm } from "@/components/manabi/UnitPath";
import { manabiMeta } from "@/lib/manabi/seo";
import { FURI_KANKAKU, furiBlocks, furiId, furiPath } from "@/lib/manabi/furikaeri";
import "@/components/manabi/unit-path.css";
import "@/components/manabi/michi-road.css";
import "@/components/manabi/nazo.css";
import "@/components/manabi/ooui.css";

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


export default async function MichiPage({ params }: { params: Promise<{ road: string }> }) {
  const { road } = await params;
  const r = findRoad(road);
  if (!r) notFound();
  const cs = r.courses.map((s) => findCourse(s)!);
  // 学年の 看板は 出さない(学年は 大人の 区切り。おうちの方の 一覧で 見る)。みちは 1本
  // なぞを 4つ とく ごとに、前の なぞを まぜる ふりかえりの 丸(furikaeri.ts)
  const nFuri = furiBlocks(r).length;
  let nz = 0;
  let no = 0;
  const terms: PathTerm[] = [
    {
      name: "",
      units: cs.flatMap((c) =>
        c.units.map((u) => {
          const k = u.nazo ? ++nz / FURI_KANKAKU : 0;
          const furi = u.nazo && Number.isInteger(k) && k <= nFuri ? { id: furiId(r, k), href: furiPath(r, k) } : undefined;
          return {
            course: c.slug,
            slug: u.slug,
            // 番号は みちの 通し番号(学年ごとの 番号だと 16→1 と もどって「道を まちがえた?」と 迷う。子ども役レビュー 12/19)
            no: ++no,
            title: toiOf(u),
            label: plain(toiOf(u)),
            photo: unitPhoto(c.slug, u),
            koma: usesKoma(c.slug, u) ? komaOf(u).map((k) => ({ kind: k.kind, label: komaLabel(k, u) })) : undefined,
            nazo: u.nazo ? { zu: u.nazo.zu, imi: u.nazo.imi, line: u.nazo.line } : undefined,
            furi,
            tags: [],
          };
        }),
      ),
    },
  ];
  // はじめの 位置を 決める 問い: なぞが あれば なぞ、なければ たしかめと 同じ さいごの 問題
  const toi: Toi[] = cs.flatMap((c) =>
    c.units.flatMap((u): Toi[] => {
      const id = `${c.slug}/${u.slug}`;
      const title = toiOf(u);
      if (u.nazo) return [{ id, title, nazo: u.nazo }];
      // なぞの ない 単元は、こたえが 数の 問題だけ(ことばの えらびは 問いの ことばあわせで 当たる。子ども役レビュー 12/19)
      const ex = (c.key === "sansu" ? scaffoldList(u.practice) : u.practice).filter((x) => !x.open && /^[0-9.\/]+$/.test(x.a)).at(-1);
      return ex ? [{ id, title, ex }] : [];
    }),
  );
  return (
    <main className={`mx-s-${cs[0].key} mr`}>
      <section className="mx-hero">
        <div className="mx-wrap">
          <h1 className="mx-in">{bun(r.name)}</h1>
        </div>
      </section>
      <div className="mx-wrap">
        {/* みちの うしろに ワールドマップ(島・小物・のっぴー)を しく。丸を おすと なぞの 面が 出る(とく・もう わかる・れんしゅう・もとの なぞ) */}
        <MichiWorld road={r.key}>
          <NazoPick road={r.key} list={roadNazoList(r)}>
            <MichiRoad road={r.key} terms={terms} toi={toi} starts={cs.map((c) => `${c.slug}/${c.units[0].slug}`)} canTobi={cs.flatMap((c) => c.units.filter((u) => u.practice.some((x) => !x.open)).map((u) => `${c.slug}/${u.slug}`))} />
          </NazoPick>
        </MichiWorld>
      </div>
    </main>
  );
}
