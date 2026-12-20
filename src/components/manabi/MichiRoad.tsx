"use client";

import { useSyncExternalStore } from "react";
import UnitPath, { type PathTerm, type PathUnit } from "./UnitPath";
import { useProgress, EVENT } from "@/lib/manabi/progress";
import { findRoad, setFrom, startKey, tashikamePath } from "@/lib/manabi/michi-road";
import MichiKimeru, { type Toi } from "./MichiKimeru";
import { useMeander } from "./MichiWorld";

/*
 * 学年の ない みち(michi-road.ts)。学年の 教科の 単元を 1本の UnitPath に つなぎ、
 * はじめて ひらいた ときだけ なぞを 10もんまで といて、はじめの 位置を 決める(MichiKimeru。学年は 聞かない。鍵では ない)。
 * - 学年の ページの 教科から 来た とき(?kara=kokugo3)は、その 学年の ところから(12/19 たか カード「学年ページから来た所から」)
 * - なぞの ない みちは、いちばん はじめから(わかる 所は「もう わかる?」で とばせる)
 */
function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

export default function MichiRoad({ road, terms, starts, canTobi, toi }: { road: string; terms: PathTerm[]; /** 学年ごとの 1つめの 単元(id)。前に「なんねんせい?」で こたえた 子の ため */ starts: string[]; /** たしかめの 問題が ある 単元(id) */ canTobi: string[]; /** はじめの 位置を 決める 問い(みちの じゅん) */ toi: Toi[] }) {
  const r = findRoad(road)!;
  const karaStart = () => {
    const kara = new URLSearchParams(window.location.search).get("kara");
    return (kara && starts.find((x) => x.startsWith(`${kara}/`))) || "";
  };
  const { units } = useProgress();
  // 道の 線に そって 丸を 置く(地図の 中なら 線の 高さの 所、外なら 丸の 番号で ゆれる)
  const sway = useMeander();
  const start = useSyncExternalStore(
    subscribe,
    () => {
      try {
        const saved = window.localStorage.getItem(startKey(r));
        if (saved) return saved;
        return karaStart() || (toi.length ? "" : starts[0]);
      } catch {
        return "";
      }
    },
    () => "x",
  );
  // 学年を えらんで 来た とき(?kara=sansu3)は、進みぐあいが あっても その 学年の ところへ とぶ(12/20 たか「学年を選択したら、繋がった道のその学年相当の場所にとべばいい」)
  const jump = useSyncExternalStore(subscribe, karaStart, () => "");
  const ids = new Set(terms.flatMap((t) => t.units.map((u) => `${u.course}/${u.slug}`)));
  const started = Object.keys(units).some((id) => ids.has(id));
  const choose = (id: string) => {
    try {
      window.localStorage.setItem(startKey(r), id);
      window.dispatchEvent(new Event(EVENT));
      window.scrollTo({ top: 0 });
    } catch {
      /* のこせなくても はじめから 進める */
    }
  };
  // はじめての 子は、学年を 聞かずに なぞで はじめの 位置を 決める(MichiKimeru)
  if (!start && !started) return <MichiKimeru toi={toi} first={starts[0]} onDone={choose} />;
  // 前の 版で こたえた 学年(数字)も そのまま 読む
  const at = start.includes("/") ? start : starts[(Number(start) || 1) - 1];
  return (
    // みちから ひらいた 単元は、おわりの「みちに もどる」で ここに もどる
    <div onClickCapture={(e) => (e.target as HTMLElement).closest("a") && setFrom(r)}>
      <UnitPath name={null} sway={sway} course={r.courses[0]} terms={terms} grade={0} startAt={started ? undefined : at} jump={jump || undefined} tobi={(u: PathUnit) => (canTobi.includes(`${u.course}/${u.slug}`) ? tashikamePath(r, u.course!, u.slug) : undefined)} />
    </div>
  );
}
