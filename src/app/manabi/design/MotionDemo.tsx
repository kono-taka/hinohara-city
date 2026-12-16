"use client";

import { useState } from "react";
import Burst from "@/components/manabi/Burst";

/* うごきの見本。押すと、その動きをもう一度再生する */
const demos = [
  { name: "rise(ぽよんと あらわれる)", anim: "mx-rise var(--mx-dur-4) var(--mx-ease-out) both", use: "ページや要素が出るとき。着地で少しはずむ" },
  { name: "pop-in(ぽんっ)", anim: "mx-pop-in var(--mx-dur-4) var(--mx-ease-spring) both", use: "イラスト・ごほうび。ふくらんで ぷるんと止まる" },
  { name: "pop(ぷるん)", anim: "mx-pop var(--mx-dur-4) var(--mx-ease-spring)", use: "正解・全問正解。ゼリーのように ゆれて戻る" },
  { name: "hop(ぴょん)", anim: "mx-hop var(--mx-dur-4) var(--mx-ease-jelly)", use: "しるし・ロゴにさわったとき。しゃがんで とぶ" },
  { name: "drop(ぽとん)", anim: "mx-drop var(--mx-dur-4) var(--mx-ease-spring) both", use: "数のまる・わくに はいるもの。着地でつぶれる" },
  { name: "shake(いやいや)", anim: "mx-shake var(--mx-dur-4) var(--mx-ease-out)", use: "もういちど。首をふるように小さく(こわくない)" },
  { name: "wiggle(ふりふり)", anim: "mx-wiggle var(--mx-dur-4) var(--mx-ease-out)", use: "アイコンにさわったとき" },
  { name: "float(ふわふわ)", anim: "mx-float 5s var(--mx-ease-inout) infinite", use: "絵・なかま。いきをするように ゆっくり" },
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
          <div key={n[i]} className="mx-motion-demo" style={{ animation: d.anim, transformOrigin: "50% 100%" }} />
          <div style={{ fontWeight: 900, marginTop: 12 }}>{d.name}</div>
          <div className="mx-spec">{d.use}</div>
          <div className="mx-spec" style={{ marginTop: 4 }}>押すと再生</div>
        </button>
      ))}
      <button type="button" className="mx-card" style={{ border: "none", textAlign: "left", font: "inherit", cursor: "var(--mx-cur-pointer, pointer)" }} onClick={() => setBurst((b) => b + 1)}>
        <div style={{ height: 72, display: "grid", placeItems: "center" }}>
          <span key={burst} style={{ display: "inline-flex", alignItems: "center", fontWeight: 900, color: "var(--mx-good)", fontSize: 20, animation: burst > 0 ? "mx-pop var(--mx-dur-4) var(--mx-ease-spring)" : undefined }}>
            {burst > 0 && <Burst />}せいかい!
          </span>
        </div>
        <div style={{ fontWeight: 900, marginTop: 12 }}>burst(きらきら)</div>
        <div className="mx-spec">正解したとき、まる・ほし・かみふぶきが ぽんっと散る</div>
        <div className="mx-spec" style={{ marginTop: 4 }}>押すと再生</div>
      </button>
      <div className="mx-card">
        <div style={{ height: 72, display: "grid", placeItems: "center" }}>
          <button type="button" className="mn-choice">おして みて</button>
        </div>
        <div style={{ fontWeight: 900, marginTop: 12 }}>press(ぷにっ)</div>
        <div className="mx-spec">押すと横にふくらんで沈み、はなすと ぽよんと戻る</div>
        <div className="mx-spec" style={{ marginTop: 4 }}>ボタンを押しっぱなしにして見る</div>
      </div>
    </div>
  );
}
