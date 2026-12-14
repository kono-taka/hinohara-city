"use client";

import { useState } from "react";
import Burst from "@/components/manabi/Burst";

/* うごきの見本。押すと、その動きをもう一度再生する */
const demos = [
  { name: "rise(あらわれる)", anim: "mx-rise var(--mx-dur-4) var(--mx-ease-out) both", use: "ページや要素が出るとき" },
  { name: "pop-in(ぽんっ)", anim: "mx-pop-in var(--mx-dur-4) var(--mx-ease-spring) both", use: "イラスト・ごほうび" },
  { name: "pop(はずむ)", anim: "mx-pop var(--mx-dur-4) var(--mx-ease-spring)", use: "正解・全問正解" },
  { name: "shake(ふるえる)", anim: "mx-shake var(--mx-dur-4) var(--mx-ease-out)", use: "もういちど(こわくない小ささで)" },
  { name: "wiggle(ゆれる)", anim: "mx-wiggle var(--mx-dur-4) var(--mx-ease-out)", use: "アイコンにさわったとき" },
];

export default function MotionDemo() {
  const [n, setN] = useState<number[]>(demos.map(() => 0));
  const [burst, setBurst] = useState(0);
  return (
    <div className="mx-grid">
      {demos.map((d, i) => (
        <button
          key={d.name}
          type="button"
          className="mx-card"
          style={{ border: "none", textAlign: "left", font: "inherit", cursor: "var(--mx-cur-pointer, pointer)" }}
          onClick={() => setN((v) => v.map((x, k) => (k === i ? x + 1 : x)))}
        >
          <div key={n[i]} className="mx-motion-demo" style={{ animation: d.anim }} />
          <div style={{ fontWeight: 900, marginTop: 12 }}>{d.name}</div>
          <div className="mx-spec">{d.use}</div>
          <div className="mx-spec" style={{ marginTop: 4 }}>押すと再生</div>
        </button>
      ))}
      <button type="button" className="mx-card" style={{ border: "none", textAlign: "left", font: "inherit", cursor: "var(--mx-cur-pointer, pointer)" }} onClick={() => setBurst((b) => b + 1)}>
        <div style={{ height: 72, display: "grid", placeItems: "center" }}>
          <span key={burst} style={{ display: "inline-flex", alignItems: "center", fontWeight: 900, color: "var(--mx-good)", fontSize: 20 }}>
            {burst > 0 && <Burst />}せいかい!
          </span>
        </div>
        <div style={{ fontWeight: 900, marginTop: 12 }}>burst(きらきら)</div>
        <div className="mx-spec">正解したとき、8つのかけらが散る</div>
        <div className="mx-spec" style={{ marginTop: 4 }}>押すと再生</div>
      </button>
    </div>
  );
}
