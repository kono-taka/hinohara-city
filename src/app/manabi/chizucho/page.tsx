import type { Metadata } from "next";
import { manabiMeta } from "@/lib/manabi/seo";
import { findCourseUnit } from "@/lib/manabi/courses";
import { CHIZUCHO_UNITS } from "@/lib/manabi/chizucho";
import Chizucho from "@/components/manabi/Chizucho";
import "@/components/manabi/chizucho.css";

export const metadata: Metadata = manabiMeta({
  title: "地図帳(日本の 47都道府県)",
  description: "日本の47都道府県を、指で動かせる地図で調べる地図帳。県を押すと、県庁のある市・土地と天気・よく知られているものが出ます。おぼえるテストはなく、問いから県をさがすこともできます。",
  path: "/manabi/chizucho",
});

/*
 * まなびの 地図帳(2026-12-17 たか「丸暗記は嫌。でも地図帳的な機能は持たせたい」「チープにしすぎない」)。
 * 中みは src/lib/manabi/chizucho.ts、形は scripts/chizucho-tsukuru.mjs。単元からの 入口は CHIZUCHO_UNITS。
 */

/** 単元から 来たときの「もどる」 */
const units = Object.fromEntries(
  Object.keys(CHIZUCHO_UNITS).flatMap((k) => {
    const [c, u] = k.split("/");
    const f = findCourseUnit(c, u);
    return f ? [[k, f.u.title]] : [];
  }),
);

export default function ChizuchoPage() {
  return (
    <main className="mx-s-shakai czc-main">
      <h1 className="czc-sr">地図帳(日本の 47都道府県)</h1>
      <Chizucho units={units} />
    </main>
  );
}
