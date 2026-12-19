"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore, type ComponentProps } from "react";
import type { Exercise, Nazo } from "@/lib/manabi/types";
import { ExItem } from "./Practice";
import { markDone } from "@/lib/manabi/progress";
import NazoZu from "./NazoZu";
import Figure from "./Figure";
import { useFlow } from "./UnitFlow";
import { bun } from "./bun";
import { kazuNazo } from "@/lib/manabi/kazu-nazo";

/*
 * みちの ふりかえり(furikaeri.ts)。前の 単元を 3つ まぜて、なぞと 同じ 見方の 数の ちがう 問題を とく。
 * - 数えるのは 1回めの こたえだけ。なぞは えらんだら すぐ こたえと 図、れんしゅうの 問題は まちがえると いつもの ヒントと 図
 * - えらばずに すすむと「わからない」と 同じ(ほかの 練習と 同じく「つぎへ」は いつでも 押せる)
 * - まちがえた なぞは、おしまいで その なぞの 単元へ もどれる(学年・単元名は 言わない)
 */
const EV = "manabi:furikaeri";
const key = (id: string) => `manabi:furikaeri:${id}`;
const plain = (c: string) => c.replace(/\{[^{}]*\}/g, "");

export type FuriItem = { id: string; href: string; /** おしまいに 出す なぞの 1行 */ line: string; nazo?: Nazo; ex?: Exercise };

type St = ComponentProps<typeof ExItem>["s"];
const blank = (): St => ({ value: "", result: null, miss: 0, shown: false });

export function FuriRun({ items, id }: { items: FuriItem[]; /** ふりかえりの きろくの id */ id: string }) {
  const flow = useFlow();
  const [cur, setCur] = useState(0);
  // 1回めの こたえ(あたり・はずれ)。れんしゅうの 問題は そのあと ヒントを 見て やりなおせるが、数えるのは 1回めだけ
  const [first, setFirst] = useState<(boolean | undefined)[]>([]);
  const [picks, setPicks] = useState<string[]>([]);
  const [sts, setSts] = useState<St[]>(() => items.map(blank));
  const { setSub } = flow;
  useEffect(() => setSub(cur / items.length), [cur, items.length, setSub]);
  const it = items[cur];
  const answered = first[cur] !== undefined;
  const mark = (ok: boolean, wakaranai = false) => {
    if (first[cur] !== undefined) return;
    kazuNazo(it.id, "f", wakaranai ? 2 : ok ? 1 : 0);
    setFirst((f) => (f[cur] !== undefined ? f : Object.assign([...f], { [cur]: ok })));
  };
  const finish = () => {
    const missed = items.filter((_, i) => first[i] !== true).map((x) => ({ href: x.href, line: x.line }));
    try {
      window.sessionStorage.setItem(key(id), JSON.stringify(missed));
      window.dispatchEvent(new Event(EV));
    } catch {
      /* のこせなくても おしまいは 出る */
    }
    // ぜんぶ 1回めで できた ときだけ みちの 丸を「できた」に(まちがえたのに ✓ に しない。子ども役レビュー 12/19)
    if (!missed.length) markDone(id);
    flow.next();
  };
  const nz = it.nazo;
  const pick = picks[cur];
  const long = nz ? nz.choices.some((c) => c !== "わからない" && plain(c).length > 4) : false;
  return (
    <div className="nz-run">
      <p className="nz-k">{`ふりかえり ${cur + 1}/${items.length}`}</p>
      {nz ? (
        <>
          {/* いまの 1もんだけ 出す(ぱっと見の 時計が その もんだいを ひらいた ときから 動く ように) */}
          <section key={it.id} className="mx-sec mx-kids nz">
            <div className="nz-card">
              <NazoZu zu={nz.zu} imi={nz.imi} done={!!pick} />
              <p className="nz-q">{bun(nz.line)}</p>
            </div>
          </section>
          <div className="nz-choices" role="group" aria-label="こたえ">
            {nz.choices.map((c) => (
              <button
                key={c}
                type="button"
                className={`nz-ch${long || c === "わからない" ? " wide" : ""}${pick ? (c === nz.seikai ? " ok" : c === pick ? " ng" : "") : ""}`}
                aria-pressed={pick === c}
                disabled={!!pick}
                onClick={() => {
                  setPicks((p) => Object.assign([...p], { [cur]: c }));
                  mark(c === nz.seikai, c === "わからない");
                }}
              >
                {bun(c)}
              </button>
            ))}
          </div>
          {pick && (
            <div className={`nz-ans${pick === nz.seikai ? "" : " miss"}`} aria-live="polite">
              <p className="nz-ans-t">{bun(pick === nz.seikai ? "おぼえてた!" : `こたえは ${nz.seikai}`)}</p>
              {nz.after && <div className="nz-after"><Figure fig={nz.after} /></div>}
              {nz.shiki && <p className="nz-shiki">{nz.shiki}</p>}
              <p>{bun(nz.kotae)}</p>
            </div>
          )}
        </>
      ) : (
        <ol className="mn-practice paged" key={it.id}>
          <ExItem
            ex={it.ex!}
            fig={it.ex!.fig ? <Figure fig={it.ex!.fig} /> : null}
            s={sts[cur]}
            label={`ふりかえり ${cur + 1}`}
            onChange={(p) => {
              if (p.result === "ok" || p.result === "ng") mark(p.result === "ok");
              setSts((all) => all.map((x, i) => (i === cur ? { ...x, ...p } : x)));
            }}
          />
        </ol>
      )}
      <div className="mn-pager">
        <button type="button" className="mx-btn ghost mn-pager-back" onClick={() => (cur > 0 ? setCur(cur - 1) : flow.back())}>
          もどる
        </button>
        <button type="button" className={`mx-btn mn-pager-next ${answered ? "ready" : "wait"}`} onClick={() => (cur < items.length - 1 ? setCur(cur + 1) : finish())}>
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
