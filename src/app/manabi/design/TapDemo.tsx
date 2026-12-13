"use client";

import { useState } from "react";
import Figure from "@/components/manabi/Figure";

/* タッチで こたえる 見本。正解は「した」 */
export default function TapDemo() {
  const [v, setV] = useState<string | null>(null);
  const result = v ? (v === "した" ? "ok" : "ng") : null;
  return (
    <div className="mx-card">
      <p style={{ margin: 0, fontSize: 21, fontWeight: 900 }}>おおい ほうを タッチしよう</p>
      <div className="mn-fig mn-tap" style={{ marginTop: 12 }}>
        <Figure fig={{ k: "match", top: 3, bottom: 5 }} pick={{ value: v, on: setV, result }} />
      </div>
      <p className="mx-spec" style={{ marginTop: 12 }}>
        {result === "ok" ? "正解: みどりの枠" : result === "ng" ? "ちがう: さんご色の枠" : "さわれる所は点線の枠。指をのせると色がつく"}
      </p>
    </div>
  );
}
