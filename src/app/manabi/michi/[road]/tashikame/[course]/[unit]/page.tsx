import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { findCourseUnit } from "@/lib/manabi/courses";
import { roadCourse, roadCourses } from "@/lib/manabi/michi-units";
import { ROADS, findRoad, roadPath } from "@/lib/manabi/michi-road";
import { toiOf } from "@/lib/manabi/toi";
import { scaffoldList } from "@/lib/manabi/gen";
import { bun } from "@/components/manabi/bun";
import { Tashikame } from "@/components/manabi/Practice";
import TashikameEnd from "@/components/manabi/TashikameEnd";
import UnitFlow, { type Stage } from "@/components/manabi/UnitFlow";
import { manabiMeta } from "@/lib/manabi/seo";
import NazoZu from "@/components/manabi/NazoZu";
import "@/components/manabi/nazo.css";
import "@/components/manabi/michi-road.css";

/*
 * なぞの たしかめ(学年の ない みち)。「もう わかる」と 思った 子が、単元の さいごの ほうの 問題を 3つ とく。
 * どれも 1かいめで できたら とびこえ。まちがえたら「この なぞを ときに いこう」(とびこえは 鍵では ない)。
 * 文は すくなく(設計案 4.11)。単元の 写真は 問題と 中みが ずれる ことが あるので 出さない(子ども役レビュー 12/18)。なぞの ある 単元は 入口と 同じ なぞの 絵と 1行(12/19)。
 */
export const dynamicParams = false;

const N = 3;

export function generateStaticParams() {
  return ROADS.flatMap((r) => roadCourses(r).flatMap((c) => c.units.filter((u) => u.practice.some((x) => !x.open)).map((u) => ({ road: r.key, course: c.slug, unit: u.slug }))));
}

export async function generateMetadata({ params }: { params: Promise<{ road: string; course: string; unit: string }> }): Promise<Metadata> {
  const { road, course, unit } = await params;
  const hit = findCourseUnit(course, unit);
  if (!hit || !findRoad(road)) return {};
  return manabiMeta({ title: `たしかめ: ${hit.u.title}`, description: "もうわかる単元を、問題をといてとびこえます。", path: `/manabi/michi/${road}/tashikame/${course}/${unit}`, noindex: true });
}

export default async function TashikamePage({ params }: { params: Promise<{ road: string; course: string; unit: string }> }) {
  const { road, course, unit } = await params;
  const r = findRoad(road);
  const hit = findCourseUnit(course, unit);
  if (!r || !hit || !roadCourse(r, course)?.units.some((x) => x.slug === unit)) notFound();
  const { c, u } = hit;
  const pool = (c.key === "sansu" ? scaffoldList(u.practice) : u.practice).filter((x) => !x.open);
  const items = pool.slice(-N);
  const zu = !!u.nazo && !(u.nazo.zu.k === "fig" && u.nazo.zu.flash);
  const stages: Stage[] = [
    {
      id: "nazo",
      label: "たしかめ",
      node: (
        <section className="mx-sec mx-kids mr-nazo">
          <p className="mr-nazo-k">たしかめ</p>
          {/* 単元の 入口と 同じ なぞ(ぱっと見の 絵は えらぶ ところが ないので 出さない) */}
          {zu && <div className="nz-card"><NazoZu zu={u.nazo!.zu} imi={u.nazo!.imi} /></div>}
          <h1 className="mr-nazo-t">{bun(zu ? u.nazo!.line : toiOf(u))}</h1>
          <p className="mr-nazo-s">{bun(`${items.length}もん ぜんぶ できたら、ここは とばして いいよ`)}</p>
        </section>
      ),
    },
    {
      id: "tashikame",
      label: "たしかめ",
      own: true,
      node: (
        <section className="mx-sec mx-kids">
          <Tashikame items={items} id={`${c.slug}/${u.slug}`} />
        </section>
      ),
    },
    {
      id: "owari",
      label: "けっか",
      end: true,
      node: <TashikameEnd id={`${c.slug}/${u.slug}`} unit={`/manabi/${c.slug}/${u.slug}`} road={roadPath(r)} />,
    },
  ];
  return (
    <main className={`mx-s-${c.key}`} data-g={c.grade}>
      <div className="mx-wrap">
        <UnitFlow stages={stages} grade={c.grade} />
      </div>
    </main>
  );
}
