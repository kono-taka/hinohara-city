import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { roadCourses } from "@/lib/manabi/michi-units";
import { ROADS, findRoad } from "@/lib/manabi/michi-road";
import { toiOf } from "@/lib/manabi/toi";
import { titleYomi } from "@/lib/manabi/title-yomi";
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

/** エリアの 区切り: 学年の 学期ごとの まとまり(教科書の 学期の 並び)。かんばんには その 単元の 名前を 書く(たか 12/19「ここで 何を 学ぶかを 書いて」) */
/** かんばんは 1行に おさめる: 英語の 文・おしまいの 「作品名」・(そえ書き)を はずし、学ぶ ことの 名前だけに する */
const shortName = (t: string) => t.replace(/^[A-Za-z][^\u3040-\u30ff\u4e00-\u9fff]*?[.?!]\s+/, "").replace(/\s*(「[^」]*」|\([^)]*\))$/, "").trim() || t;

function kukiriOf(cs: ReturnType<typeof roadCourses>) {
  const out: { k: string; n: number; names: string[]; nen?: number; nenHead: boolean }[] = [];
  for (const c of cs)
    for (const u of c.units) {
      const k = `${c.slug}-${u.term ?? 0}`;
      const last = out[out.length - 1];
      // 学年の 範囲(12/20 たかカード「学年の切れ目に小さな印」)。まとめた 教科(seikatsu1・jitsugi3)も 末の 数字が 学年
      const nen = Number(/(\d)$/.exec(c.slug)?.[1]) || undefined;
      if (last?.k === k) {
        last.n++;
        last.names.push(shortName(titleYomi(u.title)));
      } else out.push({ k, n: 1, names: [shortName(titleYomi(u.title))], nen, nenHead: !!nen && last?.nen !== nen });
    }
  return out.map(({ n, names, nen, nenHead }) => ({ n, names, nen, nenHead }));
}

export function generateStaticParams() {
  return ROADS.map((r) => ({ road: r.key }));
}

export async function generateMetadata({ params }: { params: Promise<{ road: string }> }): Promise<Metadata> {
  const { road } = await params;
  const r = findRoad(road);
  if (!r) return {};
  const gs = roadCourses(r).map((c) => c.grade);
  const nen = `${gs[0]}〜${gs[gs.length - 1]}年`;
  return manabiMeta({ title: `${plain(r.name)}(${nen}を1本の道で)`, description: `小学${nen}の単元を、学年で区切らず1本の道に並べました。どこからでも進めて、つまずいたら前にもどれます。`, path: `/manabi/michi/${r.key}` });
}


export default async function MichiPage({ params }: { params: Promise<{ road: string }> }) {
  const { road } = await params;
  const r = findRoad(road);
  if (!r) notFound();
  const cs = roadCourses(r);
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
  // はじめの 位置を 決める 問い: なぞの ある 単元だけ(れんしゅうの 問題は 単元の 外で 1つだけ 出すと 何を なぜ 聞くのか わからない。たか 12/19「意味不明」)
  const all = cs.flatMap((c) => c.units.map((u) => ({ id: `${c.slug}/${u.slug}`, title: toiOf(u), nazo: u.nazo })));
  const toi: Toi[] = all.flatMap((u, i) => (u.nazo ? [{ id: u.id, title: u.title, nazo: u.nazo, next: all[i + 1] && { id: all[i + 1].id, title: all[i + 1].title } }] : []));
  return (
    <main className={`mx-s-${cs[0].key} mr`}>
      <section className="mx-hero">
        <div className="mx-wrap">
          <h1 className="mx-in">{bun(r.name)}</h1>
        </div>
      </section>
      <div className="mx-wrap">
        {/* みちの うしろに ワールドマップ(島・小物・のっぴー)を しく。丸を おすと なぞの 面が 出る(とく・もう わかる・れんしゅう・もとの なぞ) */}
        <MichiWorld road={r.key} kukiri={kukiriOf(cs)} tobi>
          <NazoPick road={r.key} list={roadNazoList(r)}>
            <MichiRoad road={r.key} terms={terms} toi={toi} starts={cs.map((c) => `${c.slug}/${c.units[0].slug}`)} canTobi={cs.flatMap((c) => c.units.filter((u) => u.practice.some((x) => !x.open)).map((u) => `${c.slug}/${u.slug}`))} />
          </NazoPick>
        </MichiWorld>
      </div>
    </main>
  );
}
