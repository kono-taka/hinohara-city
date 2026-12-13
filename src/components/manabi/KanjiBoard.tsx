"use client";

import { useState } from "react";
import { KANJI_GROUPS, ALL_KANJI } from "@/lib/manabi/kanji1";
import Diagram from "./Diagram";
import "./gojuon.css";

/*
 * 1ねんせいの かんじ 80じ。なかまごとに ならべ、おすと よみかた・かくすう・つかいかたが でる。
 * もののかたちから できた かんじは、えから じに かわる アニメーションも 見られる。
 */

const PICT = ["山", "川", "木", "日", "月", "人", "口", "火", "水", "田"] as const;
type Pict = (typeof PICT)[number];

export default function KanjiBoard() {
  const [cur, setCur] = useState("山");
  const k = ALL_KANJI.find((x) => x.c === cur)!;
  return (
    <div className="kj-wrap">
      <div>
        {KANJI_GROUPS.map((g) => (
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
        <div className="big" key={k.c}>{k.c}</div>
        <dl>
          {k.kun && (<><dt>くんよみ</dt><dd>{k.kun}</dd></>)}
          {k.on && (<><dt>おんよみ</dt><dd>{k.on}</dd></>)}
          <dt>かくすう</dt>
          <dd>{k.n}かく</dd>
          <dt>つかいかた</dt>
          <dd>{k.ex}</dd>
        </dl>
        {(PICT as readonly string[]).includes(k.c) && <Diagram key={`d${k.c}`} d={{ k: "kanji", chars: [k.c as Pict] }} caption="ものの かたちから できた かんじ" />}
      </aside>
    </div>
  );
}
