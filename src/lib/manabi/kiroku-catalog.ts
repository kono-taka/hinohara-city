/*
 * 見守りページ・きろくページで 単元の 名前を 出す ための 一覧(サーバーで 作って わたす)。
 * id は progress.ts の 単元の id(sansu1/kazu-10、bamen/x)。
 */
import { courses } from "./courses";
import { BAMEN } from "./bamen";

export type CatalogUnit = { t: string; g: number; s: string; key: string };
export type Catalog = Record<string, CatalogUnit>;

export function kirokuCatalog(): Catalog {
  const out: Catalog = {};
  for (const c of courses) {
    for (const u of c.units) out[`${c.slug}/${u.slug}`] = { t: u.title, g: c.extra ? 0 : c.grade, s: c.subject, key: c.key };
  }
  for (const b of BAMEN) out[`bamen/${b.slug}`] = { t: b.title, g: b.grade, s: "ばめん", key: "seikatsu" };
  return out;
}
