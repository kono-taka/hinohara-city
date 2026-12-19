"use client";

import { useSyncExternalStore } from "react";
import { FROM, findRoad, roadOfCourse, roadPath } from "@/lib/manabi/michi-road";

const noop = () => () => {};
/**
 * 単元の おわりの「みちに もどる」の 行き先。みちから 来て いて、この 単元の 教科が その みちに あれば みちへ。
 * みちから 来て いなくても、教科が どこかの みちに 入って いれば その みちへ(入口は みち 1つ。12/19)。
 * サーバーと さいしょの 描画では 学年の もくじ(あとから かわる)。
 */
export default function useRoadToc(toc: string): string {
  return useSyncExternalStore(
    noop,
    () => {
      // サーバーで サイトマップの 1つ上(みち)を もう 決めて いる ときは それ(ヘッダーの × と そろえる。12/19)
      if (toc.startsWith("/manabi/michi/")) return toc;
      try {
        const r = findRoad(window.sessionStorage.getItem(FROM) ?? "");
        const course = toc.replace(/^\/manabi\//, "").split(/[/?#]/)[0];
        const to = r && r.courses.includes(course) ? r : roadOfCourse(course);
        return to ? roadPath(to) : toc;
      } catch {
        return toc;
      }
    },
    () => toc,
  );
}

/** みちから ひらいた 単元か(この 教科が その みちに ある とき) */
export function useFromRoad(course?: string): boolean {
  return useSyncExternalStore(
    noop,
    () => {
      try {
        const r = findRoad(window.sessionStorage.getItem(FROM) ?? "");
        return !!(r && course && r.courses.includes(course));
      } catch {
        return false;
      }
    },
    () => false,
  );
}
