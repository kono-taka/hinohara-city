"use client";

import { useSyncExternalStore } from "react";
import UnitPath, { type PathTerm, type PathUnit } from "./UnitPath";
import { useProgress, EVENT } from "@/lib/manabi/progress";
import { findRoad, setFrom, startKey, tashikamePath } from "@/lib/manabi/michi-road";
import { bun } from "./bun";
import { meander } from "./MichiWorld";

/*
 * 学年の ない みち(michi-road.ts)。学年の 教科の 単元を 1本の UnitPath に つなぎ、
 * はじめて ひらいた ときだけ「なんねんせい?」を 1回 聞いて、その 学年の はじめを「つぎ」に する(鍵では ない。前にも 後にも 行ける)。
 */
function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

export default function MichiRoad({ road, terms, starts, canTobi }: { road: string; terms: PathTerm[]; /** 学年ごとの 1つめの 単元(id) */ starts: string[]; /** たしかめの 問題が ある 単元(id) */ canTobi: string[] }) {
  const r = findRoad(road)!;
  const { units } = useProgress();
  const start = useSyncExternalStore(
    subscribe,
    () => {
      try {
        return window.localStorage.getItem(startKey(r)) ?? "";
      } catch {
        return "";
      }
    },
    () => "x",
  );
  const ids = new Set(terms.flatMap((t) => t.units.map((u) => `${u.course}/${u.slug}`)));
  const started = Object.keys(units).some((id) => ids.has(id));
  const choose = (g: number) => {
    try {
      window.localStorage.setItem(startKey(r), String(g));
      window.dispatchEvent(new Event(EVENT));
    } catch {
      /* のこせなくても はじめから 進める */
    }
  };
  if (!start && !started) {
    return (
      <section className="mr-ask" aria-labelledby="mr-ask-h">
        <h2 id="mr-ask-h">{bun("なんねんせい?")}</h2>
        <p>{bun("その ねんせいの はじめから すすむよ。")}</p>
        <div className="mr-ask-grid">
          {[1, 2, 3, 4, 5, 6].map((g) => (
            <button key={g} type="button" className="mr-ask-btn" onClick={() => choose(g)}>
              {g}
            </button>
          ))}
        </div>
      </section>
    );
  }
  const g = Number(start) || 1;
  return (
    // みちから ひらいた 単元は、おわりの「みちに もどる」で ここに もどる
    <div onClickCapture={(e) => (e.target as HTMLElement).closest("a") && setFrom(r)}>
      <UnitPath name={null} sway={meander} course={r.courses[0]} terms={terms} grade={0} startAt={started ? undefined : starts[g - 1]} tobi={(u: PathUnit) => (canTobi.includes(`${u.course}/${u.slug}`) ? tashikamePath(r, u.course!, u.slug) : undefined)} />
    </div>
  );
}
