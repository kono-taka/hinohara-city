"use client";

import { useSyncExternalStore } from "react";
import { FROM, findRoad, roadPath } from "@/lib/manabi/michi-road";

const noop = () => () => {};
/**
 * 単元の おわりの「みちに もどる」の 行き先。みちから 来て いて、この 単元の 教科が その みちに あれば みちへ。
 * サーバーと さいしょの 描画では 学年の もくじ(あとから かわる)。
 */
export default function useRoadToc(toc: string): string {
  return useSyncExternalStore(
    noop,
    () => {
      try {
        const r = findRoad(window.sessionStorage.getItem(FROM) ?? "");
        const course = toc.replace(/^\/manabi\//, "").split(/[/?#]/)[0];
        return r && r.courses.includes(course) ? roadPath(r) : toc;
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
