"use client";

import { useState, type ReactNode } from "react";

/*
 * えらぶ コマ(ばめん)。答えが 1つで ない 判断。
 * どれを えらんでも まちがいに しない。えらぶと、その あとの ようすが 下に 出る。ほかの えらび方も 見られる。
 */
export default function Erabu({ q, options }: { q: ReactNode; options: { label: string; after: ReactNode }[] }) {
  const [pick, setPick] = useState<number | null>(null);
  return (
    <div className="mn-erabu">
      <p className="mn-erabu-q">{q}</p>
      <div className="mn-erabu-opts" role="group" aria-label="えらぼう">
        {options.map((o, i) => (
          <button key={i} type="button" className={pick === i ? "on" : ""} aria-pressed={pick === i} onClick={() => setPick(i)}>
            {o.label}
          </button>
        ))}
      </div>
      {pick !== null && (
        <div className="mn-erabu-after" aria-live="polite">
          {options[pick].after}
          <p className="mn-erabu-more">ほかの えらび方も タッチして 見て みよう。</p>
        </div>
      )}
    </div>
  );
}
