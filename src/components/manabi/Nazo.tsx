"use client";

import { useSyncExternalStore, useState } from "react";
import type { Nazo as N } from "@/lib/manabi/types";
import NazoZu from "./NazoZu";
import Figure from "./Figure";
import { bun } from "./bun";
import { kazuNazo } from "@/lib/manabi/kazu-nazo";

/*
 * 単元の 入口の なぞ と、さいごの こたえ(設計案 4.6・4.11)。
 * - はじめ(mode="toi"): 絵+1行+よそう。あたり・はずれは 言わない(よそうは 当てる ためでなく、知りたく なる ため)
 * - さいご(mode="kotae"): 同じ 絵で もう一度 えらぶ。あたったら しきと 1行
 * よそうは タブを とじるまで のこし、さいごに 「きみの よそう」として 見せる。
 */
const key = (id: string) => `manabi:yosou:${id}`;
const noop = () => () => {};

export default function Nazo({ nazo, id, mode }: { nazo: N; id: string; mode: "toi" | "kotae" }) {
  const saved = useSyncExternalStore(
    noop,
    () => {
      try {
        return window.sessionStorage.getItem(key(id)) ?? "";
      } catch {
        return "";
      }
    },
    () => "",
  );
  const [pick, setPick] = useState("");
  const yosou = pick || saved;
  const choose = (c: string) => {
    setPick(c);
    // 匿名の 数: よそう と、さいごの こたえの 1回め(同じ タブで 1回だけ)
    kazuNazo(id, mode === "toi" ? "y" : "k", c === "わからない" ? 2 : c === nazo.seikai ? 1 : 0);
    if (mode === "toi") {
      try {
        window.sessionStorage.setItem(key(id), c);
      } catch {
        /* のこせなくても すすめる */
      }
    }
  };
  const solved = mode === "kotae" && pick === nazo.seikai;
  // ながい えらびが 1つでも あれば、ぜんぶ 1行ずつ(大きさを そろえる)
  const plain = (c: string) => c.replace(/\{[^{}]*\}/g, "");
  const long = nazo.choices.some((c) => c !== "わからない" && plain(c).length > 4);
  return (
    <section className="mx-sec mx-kids nz">
      {mode === "kotae" && <p className="nz-k">{bun("最初{さいしょ}の 問題{もんだい}")}</p>}
      <div className="nz-card">
        <NazoZu zu={nazo.zu} imi={nazo.imi} done={solved} />
        <p className="nz-q">{bun(nazo.line)}</p>
      </div>
      {mode === "toi" && <p className="nz-k sub">よそう</p>}
      <div className="nz-choices" role="group" aria-label={mode === "toi" ? "よそう" : "こたえ"}>
        {nazo.choices.filter((c) => mode === "toi" || c !== "わからない").map((c) => (
          <button key={c} type="button" className={`nz-ch${long || c === "わからない" ? " wide" : ""}${pick === c ? (mode === "kotae" ? (c === nazo.seikai ? " ok" : " ng") : " on") : ""}`} aria-pressed={pick === c} onClick={() => choose(c)} disabled={solved}>
            {bun(c)}
          </button>
        ))}
      </div>
      {mode === "kotae" && saved && !solved && <p className="nz-yosou">{bun(`きみの よそう: ${saved}`)}</p>}
      {mode === "kotae" && pick && !solved && <p className="nz-yosou">{bun("もう いちど")}</p>}
      {solved && (
        <div className="nz-ans" aria-live="polite">
          <p className="nz-ans-t">{bun("とけた!")}</p>
          {nazo.after && <div className="nz-after"><Figure fig={nazo.after} /></div>}
          {nazo.shiki && <p className="nz-shiki">{nazo.shiki}</p>}
          <p>{bun(nazo.kotae)}</p>
        </div>
      )}
      {mode === "toi" && yosou && <p className="nz-yosou">{bun("たしかめに いこう")}</p>}
    </section>
  );
}
