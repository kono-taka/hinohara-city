"use client";

import Image from "next/image";
import { useMemo, useState, type ReactNode } from "react";
import { useProgress } from "@/lib/manabi/progress";
import { nazoState, STATE_WORD, type RoadNazo } from "@/lib/manabi/michi-next";
import NazoSheet from "./NazoSheet";
import { bun } from "./bun";

/*
 * みちの 上で なぞを えらぶ(2026-12-19 たか「オブジェクト指向UIで」)。
 * - みちの 丸・名前の ふだを おすと、単元へ とばずに なぞの 面(NazoSheet)を 出す。
 *   つぎの カードの「はじめる」と ふりかえりの 丸は いままでどおり そのまま 行く(いちばん よく 使う 道は 1回の タッチの まま)
 * - 「みち・とけた・まだ」の 切りかえ。とけた なぞを あつめた ページを 別に 作らず、同じ なぞの ならべ方を かえる
 * みち(UnitPath)は children で うけとり、中は さわらない。
 */
type View = "michi" | "toketa" | "mada";

export default function NazoPick({ road, list, children }: { /** みちの key(michi-road.ts) */ road: string; list: RoadNazo[]; children: ReactNode }) {
  const store = useProgress();
  const [open, setOpen] = useState("");
  /** 「さきに こっち」で うつる 前の なぞ */
  const [back, setBack] = useState("");
  const pick = (id: string) => {
    setBack("");
    setOpen(id);
  };
  const [view, setView] = useState<View>("michi");
  const byId = useMemo(() => new Map(list.map((n) => [n.id, n])), [list]);
  // とびこえた ところは「とけた」の 数に 入れない(12/19 子ども役レビュー「といたのか わからない」)。とけたの 下に 分けて ならべる
  const toketa = list.filter((n) => nazoState(n, store) === "toketa");
  const tobi = list.filter((n) => nazoState(n, store) === "tobikoeta");
  const mada = list.filter((n) => !store.units[n.id]?.done);
  const n = byId.get(open);
  const grid = (xs: RoadNazo[]) => (
    <ul className="ob-list">
      {xs.map((x) => {
        const st = nazoState(x, store);
        return (
          <li key={x.id}>
            <button type="button" className={`ob-item ${st}`} onClick={() => pick(x.id)}>
              {x.photo && <Image src={x.photo} alt="" width={300} height={224} sizes="(max-width: 560px) 46vw, 180px" quality={75} />}
              <span className="t">{bun(x.title)}</span>
              {st === "tochuu" && <small>{STATE_WORD[st]}</small>}
            </button>
          </li>
        );
      })}
    </ul>
  );
  return (
    <div
      className="ob-pick"
      onClickCapture={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a.up-node, a.up-tag");
        if (!a || a.closest(".up-furi")) return;
        const id = new URL(a.href).pathname.replace(/^\/manabi\//, "").replace(/\/+$/, "");
        if (!byId.has(id)) return;
        e.preventDefault();
        pick(id);
      }}
    >
      {/* きろくが ない うちは 切りかえを 出さない(はじめての 子には みちだけ) */}
      {toketa.length + tobi.length > 0 && (
        <div className="ob-tabs" role="group" aria-label="ならべかた">
          <button type="button" aria-pressed={view === "michi"} onClick={() => setView("michi")}>みち</button>
          <button type="button" aria-pressed={view === "toketa"} onClick={() => setView("toketa")}>できた {toketa.length}</button>
          <button type="button" aria-pressed={view === "mada"} onClick={() => setView("mada")}>まだ {mada.length}</button>
        </div>
      )}
      <div hidden={view !== "michi"}>{children}</div>
      {view === "toketa" && (
        <>
          {grid(toketa)}
          {tobi.length > 0 && <h2 className="ob-list-h">とびこえた ところ</h2>}
          {grid(tobi)}
        </>
      )}
      {view === "mada" && grid(mada)}
      <NazoSheet road={road} n={n} mae={n?.mae ? byId.get(n.mae) : undefined} back={byId.get(back)}
        onBack={() => pick(back)}
        onClose={() => pick("")}
        onPick={(id) => {
          setBack(open);
          setOpen(id);
        }}
      />
    </div>
  );
}
