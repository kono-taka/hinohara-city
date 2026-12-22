"use client";

import { useState, type ComponentProps } from "react";
import type { Exercise, Nazo } from "@/lib/manabi/types";
import { ExItem } from "./Practice";
import NazoZu from "./NazoZu";
import Figure from "./Figure";
import { bun } from "./bun";

/*
 * はじめの 位置を なぞで 決める(設計案「はじめの位置を なぞで決める」12/19)。学年は 聞かない。
 * - 問いは みちの じゅん(もと→つぎ)の なぞだけ。なぞの ない 単元は 聞かない(れんしゅうの 問題は 単元の 中の 前の 画面が ないと
 *   何を なぜ 聞くのか わからない。たか 12/19「意味不明」)。できた なぞの つぎの 単元から はじめる
 * - やさしい 所から: 0 → 3 → 7 → 15 → 31 → 63ばん と とび、まちがえたら その間を 半分ずつ つめる(ALEKS・Duolingo と 同じ 考え)
 * - 1回めの こたえだけ 数える。「わからない」は まちがいと 同じ。あたり・はずれは 見せない(10もんで おわる)
 * - 決まった 所より 前は「できた」に しない(高すぎたら もどれる ように)
 */
export type Toi = { id: string; /** 単元の 問いの 題(おわりに「ここから」と 言う) */ title: string; nazo?: Nazo; ex?: Exercise;
  /** みちで この 単元の すぐ つぎの 単元(なぞが できたら ここから) */ next?: { id: string; title: string } };

const MAX = 10;
const JUMP = [0, 3, 7, 15, 31, 63];

type St = ComponentProps<typeof ExItem>["s"];

/** つぎに 出す 番号。null なら おわり */
function nextAt(lo: number, hi: number, n: number, asked: number): number | null {
  if (asked >= MAX) return null;
  if (hi === n) {
    const j = JUMP.find((x) => x > lo && x < n);
    if (j !== undefined) return j;
    return lo < n - 1 ? n - 1 : null;
  }
  if (hi - lo <= 1) return null;
  return Math.floor((lo + hi) / 2);
}

export default function MichiKimeru({ toi, first = toi[0]?.id, onDone }: { toi: Toi[]; /** みちの いちばん はじめの 単元 */ first?: string; /** はじめる 単元の id */ onDone: (id: string) => void }) {
  const n = toi.length;
  const [mode, setMode] = useState<"ask" | "run" | "end">("ask");
  const [lo, setLo] = useState(-1);
  const [hi, setHi] = useState(n);
  const [at, setAt] = useState(0);
  const [asked, setAsked] = useState(0);
  const [s, setS] = useState<St>({ value: "", result: null, miss: 0, shown: false });
  const answer = (ok: boolean) => {
    const nl = ok ? at : lo;
    const nh = ok ? hi : at;
    setLo(nl);
    setHi(nh);
    setAsked(asked + 1);
    const nx = nextAt(nl, nh, n, asked + 1);
    if (nx === null) setMode("end");
    else {
      setAt(nx);
      setS({ value: "", result: null, miss: 0, shown: false });
    }
  };
  if (mode === "ask") {
    return (
      <section className="mx-sec mx-kids mr-ask" aria-labelledby="mr-ask-h">
        <h2 id="mr-ask-h">{bun("どこから 始{はじ}める?")}</h2>
        <p>{bun("問題{もんだい}に 答{こた}えると、きみに 合{あ}う 所{ところ}が わかるよ。まちがえても だいじょうぶ")}</p>
        <div className="mr-kime">
          <button type="button" className="mx-btn" onClick={() => setMode("run")}>{bun("問題{もんだい}で さがす")}</button>
          <button type="button" className="mx-btn ghost" onClick={() => onDone(first)}>{bun("いちばん 最初{さいしょ}から")}</button>
        </div>
      </section>
    );
  }
  if (mode === "end") {
    // できた いちばん 先の なぞの、つぎの 単元から(なぞの ない 単元も とばさない)
    const start = lo < 0 ? { id: first, title: "" } : (toi[lo].next ?? toi[lo]);
    return (
      <section className="mx-sec mx-kids mr-ask" aria-live="polite">
        <h2>{bun(lo < 0 ? "いちばん 最初{さいしょ}から 進{すす}もう" : `「${start.title}」から 始{はじ}めよう`)}</h2>
        <p>{bun("むずかしかったら、みちを 前{まえ}に もどって いいよ")}</p>
        <div className="mr-kime">
          <button type="button" className="mx-btn" onClick={() => onDone(start.id)}>{bun("みちへ")}</button>
        </div>
      </section>
    );
  }
  const t = toi[at];
  const plain = (c: string) => c.replace(/\{[^{}]*\}/g, "");
  return (
    <section className="mx-sec mx-kids mr-kimeru" key={at}>
      <p className="nz-k">{bun(`問題{もんだい} ${asked + 1}`)}<span className="mr-kime-dots" aria-hidden="true">{Array.from({ length: MAX }, (_, i) => <i key={i} className={i < asked ? "on" : i === asked ? "cur" : ""} />)}</span></p>
      {t.nazo ? (
        <>
          <div className="nz-card">
            <NazoZu zu={t.nazo.zu} imi={t.nazo.imi} />
            <p className="nz-q">{bun(t.nazo.line)}</p>
          </div>
          <div className="nz-choices" role="group" aria-label="こたえ">
            {t.nazo.choices.map((c) => (
              <button key={c} type="button" className={`nz-ch${c === "わからない" || t.nazo!.choices.some((x) => x !== "わからない" && plain(x).length > 4) ? " wide" : ""}`} onClick={() => answer(c === t.nazo!.seikai)}>
                {bun(c)}
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <ol className="mn-practice paged">
          <ExItem
            ex={t.ex!}
            fig={t.ex!.fig ? <Figure fig={t.ex!.fig} /> : null}
            s={s}
            label={`もんだい ${asked + 1}`}
            onChange={(p) => {
              const r = p.result;
              if (r === "ok" || r === "ng" || r === "open") return answer(r !== "ng");
              setS({ ...s, ...p });
            }}
          />
          </ol>
          <div className="nz-choices">
            <button type="button" className="nz-ch wide" onClick={() => answer(false)}>わからない</button>
          </div>
        </>
      )}
    </section>
  );
}
