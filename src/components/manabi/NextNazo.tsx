"use client";

import Image from "next/image";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { EVENT, useProgress } from "@/lib/manabi/progress";
import { findRoad, roadPath, setFrom, startKey } from "@/lib/manabi/michi-road";
import { nextNazo, type RoadNazo } from "@/lib/manabi/michi-next";
import { NazoFace } from "./NazoSheet";
import { Resume } from "./Marks";
import { bun } from "./bun";

/*
 * トップの「つぎの なぞ」(2026-12-19 たか「オブジェクト指向UIで」)。
 * 何年生かを 聞く 前に、さわれる もの(なぞ)を 1つ 見せる。きろくが あれば つぎの なぞ、
 * はじめての 子には みちの 入口(なぞの 写真 3まい)。みちに 入ると、なぞで はじめの 位置が きまる。
 */
function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

export default function NextNazo({ road, name, list, starts }: { road: string; /** みちの 名前(トップは 全学年の 入口なので 漢字+ふりがな) */ name: string; list: RoadNazo[]; /** 学年ごとの 1つめの 単元(id) */ starts: string[] }) {
  const r = findRoad(road)!;
  const store = useProgress();
  const start = useSyncExternalStore(
    subscribe,
    () => {
      try {
        return window.localStorage.getItem(startKey(r)) ?? "";
      } catch {
        return "";
      }
    },
    () => "",
  );
  const x = nextNazo(list, store, start, starts);
  // はじめての 子に 見せる 写真(みちの はじめ・まん中・おわりの ほうから 1まいずつ)
  const peek = [0, 0.45, 0.85].map((p) => list[Math.floor(list.length * p)]).filter((n) => n?.photo);
  return (
    <div className="ob-next">
      <p className="ob-next-k">{x ? (x.word === "ふりかえり" ? "つぎは ふりかえり" : x.word) : bun(name)}</p>
      <div className="ob-next-card">
        {x?.word === "ふりかえり" ? (
          <>
            <p className="ob-q">{bun("まえに といた なぞを 3つ、もう いちど とくよ")}</p>
            <Link href={x.href} className="mx-btn ob-go" onClick={() => setFrom(r)}>はじめる</Link>
          </>
        ) : x ? (
          <>
            <NazoFace n={x.n} sizes="(max-width: 560px) 92vw, 500px" priority />
            <Link href={x.href} className="mx-btn ob-go" onClick={() => setFrom(r)}>{x.word === "つづきから" ? "つづきから" : "とく"}</Link>
          </>
        ) : (
          <>
            <div className="ob-peek">
              {peek.map((n) => <Image key={n.id} src={n.photo!} alt="" width={300} height={224} sizes="(max-width: 560px) 30vw, 160px" quality={75} priority />)}
            </div>
            <p className="ob-q">{bun(`なぞが ${list.length}こ。1年生{ねんせい}から 6年生{ねんせい}まで。`)}</p>
            <Link href={roadPath(r)} className="mx-btn ob-go">はじめる</Link>
          </>
        )}
      </div>
      {/* みちの ほかで とちゅうの ものが あれば、それも つづけられる */}
      {x?.word !== "つづきから" && <Resume />}
    </div>
  );
}
