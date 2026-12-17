"use client";
/*
 * かぎを 入れる: 64まいの 絵から 4まい えらんで、すうじを 2つ おす。字は 打たない。
 */
import { useState } from "react";
import KagiPic from "./KagiPic";
import { KAGI_N, KAGI_ROWS, type Kagi } from "@/lib/manabi/kagi";

export default function KagiInput({ onDone, busy }: { onDone: (k: Kagi) => void; busy?: boolean }) {
  const [e, setE] = useState<number[]>([]);
  const [n, setN] = useState<number[]>([]);
  const eFull = e.length === KAGI_N;
  const back = () => (n.length ? setN(n.slice(0, -1)) : setE(e.slice(0, -1)));
  const ok = eFull && n.length === 2;
  return (
    <div className="kg-in">
      <div className="kg-slots" aria-live="polite">
        {Array.from({ length: KAGI_N }, (_, i) => (
          <span key={i} className={`kg-slot ${i === e.length ? "now" : ""}`}>
            {e[i] !== undefined ? <KagiPic i={e[i]} size={44} label /> : null}
          </span>
        ))}
        {[0, 1].map((i) => (
          <span key={`n${i}`} className={`kg-slot n ${eFull && n.length === i ? "now" : ""}`}>{n[i]}</span>
        ))}
        <button type="button" className="mx-btn ghost sm kg-back" onClick={back} disabled={!e.length || busy}>
          1つ けす
        </button>
      </div>
      {!eFull ? (
        <>
          <p className="kg-ask">かぎの 絵を ひだりから じゅんに えらんでね({e.length + 1}まいめ)</p>
          <div className="kg-grid">
            {KAGI_ROWS.map((r, ri) => {
              const b = ri * 8;
              return (
                <div key={r.name} className="kg-grow" role="group" aria-label={r.name}>
                  {r.e.map((x, j) => (
                    <button key={x.id} type="button" className="kg-pick" aria-label={x.yomi} onClick={() => setE([...e, b + j])}>
                      <KagiPic i={b + j} size={36} />
                    </button>
                  ))}
                </div>
              );
            })}
          </div>
        </>
      ) : n.length < 2 ? (
        <>
          <p className="kg-ask">さいごに すうじを ひだりから 1つずつ おしてね</p>
          <div className="kg-pad">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((d) => (
              <button key={d} type="button" className="kg-key" onClick={() => setN([...n, d])}>
                {d}
              </button>
            ))}
          </div>
        </>
      ) : (
        <button type="button" className="mx-btn kg-go" disabled={!ok || busy} onClick={() => onDone({ e, n: n[0] * 10 + n[1] })}>
          {busy ? "つないで いるよ…" : "この かぎで つなぐ"}
        </button>
      )}
    </div>
  );
}
