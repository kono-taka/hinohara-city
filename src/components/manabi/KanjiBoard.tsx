"use client";

import { useState } from "react";
import type { KanjiGroup } from "@/lib/manabi/kanji1";
import Diagram from "./Diagram";
import KanjiStrokes from "./KanjiStrokes";
import "./gojuon.css";

/*
 * がくねんの かんじ。なかま(1年)や おんよみの 行(2〜6年)ごとに ならべ、
 * タッチすると よみかた・かくすう・かきじゅん・つかいかたが でる。
 * 1年の もののかたちから できた かんじは、えから じに かわる アニメーションも 見られる。
 */

const PICT = ["山", "川", "木", "日", "月", "人", "口", "火", "水", "田"] as const;
type Pict = (typeof PICT)[number];

export default function KanjiBoard({ groups, grade }: { groups: KanjiGroup[]; grade: number }) {
  const all = groups.flatMap((g) => g.list);
  const [cur, setCur] = useState(all[0].c);
  const k = all.find((x) => x.c === cur) ?? all[0];
  return (
    <div className="kj-wrap">
      <div>
        {groups.map((g) => (
          <section key={g.name} className="kj-group">
            <h2>
              {g.name}
              <small>{g.lead}・{g.list.length}じ</small>
            </h2>
            <div className="kj-grid">
              {g.list.map((x) => (
                <button
                  key={x.c}
                  type="button"
                  className={`kj-c ${cur === x.c ? "on" : ""}`}
                  aria-label={`${x.c}(${[x.kun, x.on].filter(Boolean).join("、")})`}
                  aria-pressed={cur === x.c}
                  onClick={() => {
                    setCur(x.c);
                    requestAnimationFrame(() => document.getElementById("kj-detail")?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
                  }}
                >
                  {x.c}
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>
      <aside id="kj-detail" className="kj-detail" aria-live="polite">
        <div className="kj-top">
          <div className="big" key={k.c}>{k.c}</div>
          <KanjiStrokes c={k.c} grade={grade} />
        </div>
        <dl>
          {k.kun && (<><dt>くんよみ</dt><dd>{k.kun}</dd></>)}
          {k.on && (<><dt>おんよみ</dt><dd>{k.on}</dd></>)}
          <dt>かくすう</dt>
          <dd>{k.n}かく</dd>
          <dt>つかいかた</dt>
          <dd>
            {k.words ? (
              <ul className="kj-words">
                {k.words.map(([w, r]) => (
                  <li key={w}>
                    <ruby>
                      {w}
                      <rt>{r}</rt>
                    </ruby>
                  </li>
                ))}
              </ul>
            ) : (
              k.ex
            )}
          </dd>
        </dl>
        {(PICT as readonly string[]).includes(k.c) && <Diagram key={`d${k.c}`} d={{ k: "kanji", chars: [k.c as Pict] }} caption="ものの かたちから できた かんじ" />}
      </aside>
    </div>
  );
}
