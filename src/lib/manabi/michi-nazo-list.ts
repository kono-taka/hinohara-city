/*
 * みちの なぞの ならび(サーバーで 組み立てる)。みちの ページと トップの「つぎの なぞ」が 同じ ならびを 使う。
 * 形は michi-next.ts の RoadNazo(子どもに 見せる ぶんだけ)。
 */
import { findCourse } from "./courses";
import { FURI_KANKAKU, furiBlocks, furiId, furiPath } from "./furikaeri";
import { komaOf, usesKoma } from "./koma";
import { SANSU_MAE } from "./michi-mae";
import { tashikamePath, type Road } from "./michi-road";
import type { RoadNazo } from "./michi-next";
import { toiOf } from "./toi";
import { unitPhoto } from "./unit-card";

const MAE: Partial<Record<Road["key"], Record<string, string>>> = { sansu: SANSU_MAE };

export function roadNazoList(r: Road): RoadNazo[] {
  // なぞを 4つ とく ごとの ふりかえりの 丸(みちの ページと 同じ 数え方)
  const nFuri = furiBlocks(r).length;
  let nz = 0;
  return r.courses.flatMap((s) => {
    const c = findCourse(s)!;
    return c.units.map((u) => {
      const id = `${c.slug}/${u.slug}`;
      const koma = usesKoma(c.slug, u) ? komaOf(u) : undefined;
      const fk = u.nazo ? ++nz / FURI_KANKAKU : 0;
      const renshu = koma?.findIndex((k) => k.kind === "renshu") ?? -1;
      return {
        id,
        href: `/manabi/${id}`,
        title: toiOf(u),
        photo: unitPhoto(c.slug, u),
        nazo: u.nazo ? { zu: u.nazo.zu, imi: u.nazo.imi, line: u.nazo.line } : undefined,
        koma: koma?.length,
        renshu: renshu >= 0 ? renshu : undefined,
        // たしかめの 問題が ある 単元だけ「もう わかる」が 出せる(みちの ページと 同じ きまり)
        tobi: u.practice.some((x) => !x.open) ? tashikamePath(r, c.slug, u.slug) : undefined,
        mae: MAE[r.key]?.[id],
        furi: u.nazo && Number.isInteger(fk) && fk <= nFuri ? { id: furiId(r, fk), href: furiPath(r, fk) } : undefined,
      };
    });
  });
}

/** 学年ごとの 1つめの 単元(前の 版で 学年を こたえた 子の ため) */
export const roadStarts = (r: Road) => r.courses.map((s) => `${s}/${findCourse(s)!.units[0].slug}`);
