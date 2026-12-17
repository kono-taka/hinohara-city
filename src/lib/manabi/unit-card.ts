/*
 * 単元カード。ゴールまで おえた 単元ごとに 1まい もらえる。
 * 絵は その 単元の 写真(はじめの 絵 か「どこで つかう?」の 写真)、ことばは「どこで つかう?」の なかまの ひとこと。
 * 2026-12-16 たか「まちづくりが 面白いのではなく、勉強そのものが 面白い。単元の 勉強を 軸に」
 *   →「まち」と「なかまカード(かくの だんかい)」を やめて、これに した。
 * もらった かどうかは 進みぐあい(progress.ts)の done だけで きまる。べつの きろくは もたない。
 */
import { toiOf } from "@/lib/manabi/toi";
import type { CharacterId } from "@/lib/hinopon/art";
import { bamenOf } from "./bamen";
import { gradeCourses, type Grade } from "./grades";
import type { Unit } from "./types";
import { WAKES } from "./wakes";

export type UnitCardData = {
  /** 進みぐあいの id(sansu1/kazu-10、bamen/isu) */
  id: string;
  href: string;
  no: number;
  title: string;
  /** 教科の key(色) */
  subj: string;
  photo?: string;
  who: CharacterId;
  line?: string;
};

const PHOTO = /\/manabi\/photo\/[^"]+?\.webp/;

/** 単元の 写真。はじめの 絵 →「どこで つかう?」の 写真の じゅんで、さいしょに 見つかった 1まい */
export function unitPhoto(course: string, u: Unit): string | undefined {
  return (JSON.stringify({ ...u, wake: undefined }).match(PHOTO) ?? JSON.stringify(u.wake ?? WAKES[`${course}/${u.slug}`] ?? {}).match(PHOTO))?.[0];
}

export function unitCard(course: string, subj: string, u: Unit): UnitCardData {
  const w = u.wake ?? WAKES[`${course}/${u.slug}`];
  return { id: `${course}/${u.slug}`, href: `/manabi/${course}/${u.slug}`, no: u.no, title: toiOf(u), subj, photo: unitPhoto(course, u), who: w?.who ?? "harasensei", line: w?.wow };
}

export type CardShelf = { key: string; name: string; cards: UnitCardData[] };

/** 学年の カード ぜんぶ(教科ごと、ものがたりは さいご) */
export function gradeCards(g: Grade): CardShelf[] {
  const out: CardShelf[] = gradeCourses(g)
    .filter((c) => c.units.length > 0)
    .map((c) => ({ key: c.key, name: c.subjectKana, cards: c.units.map((u) => unitCard(c.slug, c.key, u)) }));
  const scenes = bamenOf(g);
  if (scenes.length)
    out.push({
      key: "bamen",
      name: "ものがたり",
      cards: scenes.map((b, i) => ({ id: `bamen/${b.slug}`, href: `/manabi/bamen/${b.slug}`, no: i + 1, title: b.title, subj: "okane", photo: JSON.stringify(b).match(PHOTO)?.[0], who: "noppy" as CharacterId })),
    });
  return out;
}
