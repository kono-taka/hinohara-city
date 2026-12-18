"use client";
/* まなびの どの ページでも、進みぐあいを サーバーと そろえる(lib/manabi/kiroku.ts)。画面には 何も 出さない */
import { useEffect } from "react";
import { startKiroku } from "@/lib/manabi/kiroku";

export default function KirokuSync() {
  useEffect(() => startKiroku(), []);
  return null;
}
