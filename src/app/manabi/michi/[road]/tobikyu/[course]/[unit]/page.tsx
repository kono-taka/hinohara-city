import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { findCourseUnit } from "@/lib/manabi/courses";
import { ROADS, findRoad, roadPath, startKey } from "@/lib/manabi/michi-road";
import { TOBI_MISS, TOBI_N, tobiPool, tobiSkip, tobiTargets } from "@/lib/manabi/tobikyu";
import { toiOf } from "@/lib/manabi/toi";
import { bun, plain } from "@/components/manabi/bun";
import { TobiEnd, TobiRun } from "@/components/manabi/Furikaeri";
import UnitFlow, { type Stage } from "@/components/manabi/UnitFlow";
import { manabiMeta } from "@/lib/manabi/seo";
import "@/components/manabi/michi-road.css";
import "@/components/manabi/nazo.css";

/* みちの「ここへ とびこす?」(tobikyu.ts)。エリアの 頭の 単元まで、前を まとめて とびこす たしかめ */
export const dynamicParams = false;

export function generateStaticParams() {
  return ROADS.flatMap((r) => tobiTargets(r).filter((t) => tobiPool(r, t).length).map((t) => ({ road: r.key, course: t.split("/")[0], unit: t.split("/")[1] })));
}

export async function generateMetadata({ params }: { params: Promise<{ road: string; course: string; unit: string }> }): Promise<Metadata> {
  const { road, course, unit } = await params;
  if (!findRoad(road)) return {};
  return manabiMeta({ title: "ここへ とびこす", description: "前の単元をまとめてとびこえるたしかめです。", path: `/manabi/michi/${road}/tobikyu/${course}/${unit}`, noindex: true });
}

export default async function TobikyuPage({ params }: { params: Promise<{ road: string; course: string; unit: string }> }) {
  const { road, course, unit } = await params;
  const r = findRoad(road);
  const hit = findCourseUnit(course, unit);
  const target = `${course}/${unit}`;
  const pool = r ? tobiPool(r, target) : [];
  if (!r || !hit || !pool.length) notFound();
  const id = `michi-${r.key}/tobikyu-${course}-${unit}`;
  const n = Math.min(TOBI_N, pool.length);
  const miss = n >= TOBI_N ? TOBI_MISS : 0;
  const title = plain(toiOf(hit.u));
  const stages: Stage[] = [
    {
      id: "hajime",
      label: "とびこす",
      node: (
        <section className="mx-sec mx-kids mr-nazo">
          <p className="mr-nazo-k">ここへ とびこす?</p>
          <h1 className="mr-nazo-t">{bun(`「${title}」まで とびこす`)}</h1>
          <p className="mr-nazo-s">{bun(miss ? `${n}問{もん} とくよ。${n - miss}問{もん} できたら とびこせる` : `${n}問{もん} とくよ。ぜんぶ できたら とびこせる`)}</p>
        </section>
      ),
    },
    { id: "toku", label: "とく", own: true, node: <TobiRun pool={pool} n={n} id={id} tobi={{ skip: tobiSkip(r, target), startKey: startKey(r), target, miss }} /> },
    { id: "owari", label: "けっか", end: true, node: <TobiEnd id={id} miss={miss} road={roadPath(r)} title={title} /> },
  ];
  return (
    <main className={`mx-s-${hit.c.key}`} data-g={hit.c.grade}>
      <div className="mx-wrap">
        <UnitFlow stages={stages} grade={hit.c.grade} />
      </div>
    </main>
  );
}
