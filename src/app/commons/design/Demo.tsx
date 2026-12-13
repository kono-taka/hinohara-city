"use client";
// デザインシステムの見本で、実際にさわれる部品
import { useState } from "react";
import Icon from "@/components/commons/Icon";

export function ChoiceDemo() {
  const [v, setV] = useState("a");
  return (
    <div className="cm-choice" role="radiogroup" aria-label="見本の選択">
      {[["a", "毎月"], ["b", "年に1回"], ["c", "ときどき"]].map(([k, label]) => (
        <button key={k} type="button" role="radio" aria-checked={v === k} className="cm-choice__opt" onClick={() => setV(k)}>{label}</button>
      ))}
    </div>
  );
}

export function TickDemo() {
  const [n, setN] = useState(128000);
  return (
    <div className="cm-actions">
      <div className="cm-stat cm-stat--accent" style={{ minWidth: 220 }}>
        <span className="cm-stat__label">毎月の残り</span>
        <span key={n} className="cm-stat__value cm-tick">{n.toLocaleString("ja-JP")}円</span>
      </div>
      <button type="button" className="cm-btn" onClick={() => setN((x) => x + 5000)}><Icon name="plus" />5,000円ふやす</button>
    </div>
  );
}

export function RevealDemo() {
  const [k, setK] = useState(0);
  return (
    <div>
      <button type="button" className="cm-btn cm-btn--sm" onClick={() => setK((x) => x + 1)}><Icon name="reset" />もう一度</button>
      <div key={k} style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 10, marginTop: 16 }}>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} style={{ height: 64, borderRadius: 16, background: "var(--cm-forest-100)", animation: `cm-rise var(--cm-dur-enter) var(--cm-ease-out) both`, animationDelay: `calc(${i} * var(--cm-stagger))` }} />
        ))}
      </div>
    </div>
  );
}
