import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ROADS, findRoad, roadPath } from "@/lib/manabi/michi-road";
import { furiBlocks, furiId, furiPick, furiToi } from "@/lib/manabi/furikaeri";
import { bun } from "@/components/manabi/bun";
import { FuriEnd, FuriRun } from "@/components/manabi/Furikaeri";
import UnitFlow, { type Stage } from "@/components/manabi/UnitFlow";
import { manabiMeta } from "@/lib/manabi/seo";
import "@/components/manabi/michi-road.css";
import "@/components/manabi/nazo.css";

/* みちの ふりかえり(furikaeri.ts)。前に といた なぞを まぜて 3つ */
export const dynamicParams = false;

export function generateStaticParams() {
  return ROADS.flatMap((r) => furiBlocks(r).map((_, i) => ({ road: r.key, n: String(i + 1) })));
}

export async function generateMetadata({ params }: { params: Promise<{ road: string; n: string }> }): Promise<Metadata> {
  const { road, n } = await params;
  if (!findRoad(road)) return {};
  return manabiMeta({ title: "ふりかえり", description: "前にといたなぞを、まぜてもう一度ときます。", path: `/manabi/michi/${road}/furikaeri/${n}`, noindex: true });
}

export default async function FurikaeriPage({ params }: { params: Promise<{ road: string; n: string }> }) {
  const { road, n } = await params;
  const r = findRoad(road);
  const blocks = r ? furiBlocks(r) : [];
  const k = Number(n);
  if (!r || !(k >= 1 && k <= blocks.length)) notFound();
  const items = furiToi(furiPick(blocks, k), k);
  const id = furiId(r, k);
  const stages: Stage[] = [
    {
      id: "hajime",
      label: "ふりかえり",
      node: (
        <section className="mx-sec mx-kids mr-nazo">
          <p className="mr-nazo-k">ふりかえり</p>
          <h1 className="mr-nazo-t">{bun("まえの なぞ、おぼえてる?")}</h1>
          <p className="mr-nazo-s">{bun(`まえに まなんだ ことの もんだいが ${items.length}つ でるよ`)}</p>
        </section>
      ),
    },
    { id: "toku", label: "とく", own: true, node: <FuriRun items={items} id={id} /> },
    { id: "owari", label: "けっか", end: true, node: <FuriEnd id={id} road={roadPath(r)} /> },
  ];
  return (
    <main className="mx-s-sansu" data-g={1}>
      <div className="mx-wrap">
        <UnitFlow stages={stages} grade={1} />
      </div>
    </main>
  );
}
