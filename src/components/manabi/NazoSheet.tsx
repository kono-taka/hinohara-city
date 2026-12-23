"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { useProgress } from "@/lib/manabi/progress";
import { nazoHref, nazoState, STATE_WORD, type RoadNazo } from "@/lib/manabi/michi-next";
import NazoZu from "./NazoZu";
import { findRoad, setFrom } from "@/lib/manabi/michi-road";
import { closeSoft } from "@/lib/manabi/kirikae";
import { bun } from "./bun";

/*
 * なぞを 1つ えらんだ ときの 面(2026-12-19 たか「オブジェクト指向UIで」「設計はOK」)。
 * 先に なぞ(もの)を えらび、あとで する ことを えらぶ。主な ボタンは 1つ(とく・つづきから・もう いちど)、
 * その 下に 小さく「もう わかる」「れんしゅう」「もとの なぞ」。同じ なぞへの 入口を ここに あつめる。
 * 学びの 中(単元の ページ)は いままでどおり「つぎへ」1つの 1本道。
 */

/** 絵と 1行が セットで 出せる なぞか(ぱっと見の 絵は 数える ひまが できるので ここでは 出さない。UnitPath と 同じ きまり) */
export const hasZu = (n: RoadNazo) => !!n.nazo && !(n.nazo.zu.k === "fig" && n.nazo.zu.flash);

/** なぞの 顔: 絵と 1行。絵の ない なぞは 写真と 題 */
export function NazoFace({ n, sizes = "(max-width: 560px) 100vw, 520px", priority }: { n: RoadNazo; sizes?: string; priority?: boolean }) {
  return (
    <>
      {hasZu(n) ? (
        <div className="ob-zu"><NazoZu zu={n.nazo!.zu} imi={n.nazo!.imi} /></div>
      ) : n.photo ? (
        <Image src={n.photo} alt="" width={1200} height={896} sizes={sizes} quality={75} className="ob-ph" priority={priority} />
      ) : null}
      <p className="ob-q">{bun(hasZu(n) ? n.nazo!.line : n.title)}</p>
    </>
  );
}

export default function NazoSheet({ road, n, mae, back, onBack, onClose, onPick }: { /** 「さきに こっち」で うつって きた とき、前の なぞ */ back?: RoadNazo; onBack: () => void; /** みちの key。ここから ひらいた 単元は、おわりの「みちに もどる」で みちに もどる */ road: string; /** えらんだ なぞ(なければ とじて いる) */ n?: RoadNazo; /** もとの なぞ */ mae?: RoadNazo; onClose: () => void; /** もとの なぞに かえる */ onPick: (id: string) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const store = useProgress();
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (n && !d.open) d.showModal();
    if (!n && d.open) d.close();
  }, [n]);
  const st = n ? nazoState(n, store) : "mada";
  const go = st === "tochuu" ? "つづきから" : st === "mada" ? "とく" : "もう いちど";
  return (
    <dialog
      ref={ref}
      className="ob-sheet"
      aria-label="えらんだ ところ"
      onClose={onClose}
      onCancel={(e) => {
        e.preventDefault();
        closeSoft(e.currentTarget);
      }}
      onClick={(e) => {
        // そとの くらい ところを おしたら とじる
        if (e.target === e.currentTarget) closeSoft(ref.current);
        const r = findRoad(road);
        if (r && (e.target as HTMLElement).closest("a")) setFrom(r);
      }}
    >
      {n && (
        <div className="ob-sheet-in" key={n.id}>
          <button type="button" className="ob-close" onClick={() => closeSoft(ref.current)}>
            <svg viewBox="0 0 24 24" width={18} height={18} aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" /></svg>
            とじる
          </button>
          {/* さきに とく なぞへ うつった ときは、前の なぞへ もどれる(12/19 子ども役レビュー「もどる 道が ない」) */}
          {back && <button type="button" className="ob-back" onClick={onBack}>{bun(`「${hasZu(back) ? back.nazo!.line : back.title}」に もどる`)}</button>}
          <NazoFace n={n} />
          <p className={`ob-st ${st}`}>{STATE_WORD[st]}</p>
          <Link href={st === "tochuu" ? nazoHref(n, store) : n.koma ? `${n.href}?k=1` : n.href} className="mx-btn ob-go" autoFocus>{go}</Link>
          {/* する ことは 少なく: はじめる 前は「もう わかる? 3もんで とばす」、といた あとは「れんしゅう」(12/19 子ども役レビュー「とく と れんしゅうの ちがいが わからない」) */}
          {st === "mada" && n.tobi && <Link href={n.tobi} className="ob-act"><span>{bun("もう わかる? 3問{もん}で とばす")}</span></Link>}
          {(st === "toketa" || st === "tobikoeta") && n.renshu !== undefined && <Link href={`${n.href}?k=${n.renshu + 1}`} className="ob-act">れんしゅう</Link>}
          {mae && st !== "toketa" && (
            <button type="button" className="ob-mae" onClick={() => onPick(mae.id)}>
              {mae.photo && <Image src={mae.photo} alt="" width={96} height={96} sizes="48px" quality={75} />}
              <span>
                <small>{bun("むずかしい ときは、先{さき}に こっち")}</small>
                <b>{bun(mae.title)}</b>
              </span>
            </button>
          )}
        </div>
      )}
    </dialog>
  );
}
