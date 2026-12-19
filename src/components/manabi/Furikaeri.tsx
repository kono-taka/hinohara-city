"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import type { Nazo } from "@/lib/manabi/types";
import { markDone } from "@/lib/manabi/progress";
import NazoZu from "./NazoZu";
import Figure from "./Figure";
import { useFlow } from "./UnitFlow";
import { bun } from "./bun";

/*
 * みちの ふりかえり(furikaeri.ts)。前に といた なぞを 3つ、もう一度 とく。
 * - えらべるのは 1回(思い出す 練習。あたるまで 押させない)。えらんだら すぐ こたえと 図を 見せる
 * - えらばずに すすむと「わからない」と 同じ(ほかの 練習と 同じく「つぎへ」は いつでも 押せる)
 * - まちがえた なぞは、おしまいで その なぞの 単元へ もどれる(学年・単元名は 言わない)
 */
export type FuriItem = { id: string; href: string; nazo: Nazo };

const EV = "manabi:furikaeri";
const key = (id: string) => `manabi:furikaeri:${id}`;
const plain = (c: string) => c.replace(/\{[^{}]*\}/g, "");

export function FuriRun({ items, id }: { items: FuriItem[]; /** ふりかえりの きろくの id */ id: string }) {
  const flow = useFlow();
  const [cur, setCur] = useState(0);
  const [picks, setPicks] = useState<string[]>([]);
  const { setSub } = flow;
  useEffect(() => setSub(cur / items.length), [cur, items.length, setSub]);
  const it = items[cur];
  const pick = picks[cur];
  const ok = pick === it.nazo.seikai;
  const long = it.nazo.choices.some((c) => c !== "わからない" && plain(c).length > 4);
  const finish = () => {
    const missed = items.filter((x, i) => picks[i] !== x.nazo.seikai).map((x) => ({ href: x.href, line: x.nazo.line }));
    try {
      window.sessionStorage.setItem(key(id), JSON.stringify(missed));
      window.dispatchEvent(new Event(EV));
    } catch {
      /* のこせなくても おしまいは 出る */
    }
    // ぜんぶ おぼえて いた ときだけ みちの 丸を「できた」に(まちがえたのに ✓ に しない。子ども役レビュー 12/19)
    if (!missed.length) markDone(id);
    flow.next();
  };
  return (
    <div className="nz-run">
      {/* いまの 1もんだけ 出す(ぱっと見の 時計が その もんだいを ひらいた ときから 動く ように) */}
      <section key={it.id} className="mx-sec mx-kids nz">
        <p className="nz-k">{`ふりかえり ${cur + 1}/${items.length}`}</p>
        <div className="nz-card">
          <NazoZu zu={it.nazo.zu} imi={it.nazo.imi} done={!!pick} />
          <p className="nz-q">{bun(it.nazo.line)}</p>
        </div>
      </section>
      <div className="nz-choices" role="group" aria-label="こたえ">
        {it.nazo.choices.map((c) => (
          <button
            key={c}
            type="button"
            className={`nz-ch${long || c === "わからない" ? " wide" : ""}${pick ? (c === it.nazo.seikai ? " ok" : c === pick ? " ng" : "") : ""}`}
            aria-pressed={pick === c}
            disabled={!!pick}
            onClick={() => setPicks((p) => Object.assign([...p], { [cur]: c }))}
          >
            {bun(c)}
          </button>
        ))}
      </div>
      {pick && (
        <div className={`nz-ans${ok ? "" : " miss"}`} aria-live="polite">
          <p className="nz-ans-t">{bun(ok ? "おぼえてた!" : `こたえは ${it.nazo.seikai}`)}</p>
          {it.nazo.after && <div className="nz-after"><Figure fig={it.nazo.after} /></div>}
          {it.nazo.shiki && <p className="nz-shiki">{it.nazo.shiki}</p>}
          <p>{bun(it.nazo.kotae)}</p>
        </div>
      )}
      <div className="mn-pager">
        <button type="button" className="mx-btn ghost mn-pager-back" onClick={() => (cur > 0 ? setCur(cur - 1) : flow.back())}>
          もどる
        </button>
        <button type="button" className={`mx-btn mn-pager-next ${pick ? "ready" : "wait"}`} onClick={() => (cur < items.length - 1 ? setCur(cur + 1) : finish())}>
          {bun(cur < items.length - 1 ? "つぎの もんだい" : "つぎへ")}
          <svg viewBox="0 0 24 24" width={22} height={22} aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </div>
    </div>
  );
}

function sub(cb: () => void) {
  window.addEventListener(EV, cb);
  return () => window.removeEventListener(EV, cb);
}

/** おしまい。ぜんぶ おぼえて いたら みちへ。わすれて いた なぞが あれば、その なぞの 単元へ */
export function FuriEnd({ id, road }: { id: string; road: string }) {
  const raw = useSyncExternalStore(
    sub,
    () => {
      try {
        return window.sessionStorage.getItem(key(id)) ?? "[]";
      } catch {
        return "[]";
      }
    },
    () => "[]",
  );
  let missed: { href: string; line: string }[] = [];
  try {
    missed = JSON.parse(raw) as typeof missed;
  } catch {
    /* よめなければ ぜんぶ できた あつかい */
  }
  if (!missed.length) {
    return (
      <section className="mx-sec mx-kids mr-end">
        <p className="mr-end-t">{bun("ぜんぶ おぼえてた!")}</p>
        <p className="mr-end-s">{bun("この ちょうしで すすもう")}</p>
        <Link className="mx-btn mn-end-next" href={road}>みちに もどる</Link>
      </section>
    );
  }
  return (
    <section className="mx-sec mx-kids mr-end">
      <p className="mr-end-t">{bun(`${missed.length}つ もう 1かい やって みよう`)}</p>
      <p className="mr-end-s">{bun("もう 1かい とくと、おぼえられるよ。おわったら みちの ふりかえりを もう いちど")}</p>
      {/* どの なぞか わかるように、なぞの 1行を ボタンに */}
      {missed.map((m, i) => (
        <Link key={m.href} className={`mr-miss${i === 0 ? " first" : ""}`} href={m.href}>
          <span className="q">{bun(m.line)}</span>
          <span className="go">もう 1かい とく</span>
        </Link>
      ))}
      <Link className="mx-btn ghost sm" href={road}>みちに もどる</Link>
    </section>
  );
}
