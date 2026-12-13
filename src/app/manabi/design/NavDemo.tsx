"use client";

import { useState } from "react";
import StepNav from "@/components/manabi/StepNav";

const LIST = ["あ", "い", "う", "え", "お"];

/* まえ・つぎ の 見本 */
export default function NavDemo() {
  const [c, setC] = useState("い");
  return (
    <div className="mx-card" style={{ maxWidth: 420 }}>
      <div style={{ fontSize: 64, fontWeight: 900, textAlign: "center", lineHeight: 1.2 }}>{c}</div>
      <StepNav list={LIST} cur={c} onGo={setC} />
    </div>
  );
}
