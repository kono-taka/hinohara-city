import Link from "next/link";
import type { Metadata } from "next";
import { manabiMeta } from "@/lib/manabi/seo";
import { bun } from "@/components/manabi/bun";
import { existsSync } from "node:fs";
import { join } from "node:path";
import Zukan from "@/components/manabi/Zukan";
import { ZUKAN, ZUKAN_UNITS } from "@/lib/manabi/zukan";
import { findCourseUnit } from "@/lib/manabi/courses";
import "@/components/manabi/chizu.css";
import "@/components/manabi/zukan.css";

export const metadata: Metadata = manabiMeta({
  title: "みぢかな 草花と 虫の ずかん",
  description: "校庭や道ばたで見つかる、よくある草花と虫の図鑑。写真と見分けるところで名前を覚え、見つけたものにしるしをつけられます。",
  path: "/manabi/zukan",
});

/*
 * みぢかな 草花と 虫の ずかん(2026-12-15 たか「校庭とか道端のよくある雑草の名前を覚えられたら、楽しそう」)。
 * データは src/lib/manabi/zukan.ts。単元からの 入口は ZUKAN_UNITS。
 */
/** 写真が まだ ない ものは 絵の しるしで 出す */
const items = ZUKAN.map((x) => (x.photo && existsSync(join(process.cwd(), "public", x.photo)) ? x : { ...x, photo: undefined }));

/** 単元から 来たときの「もどる」(ZUKAN_UNITS の 単元の 名前) */
const units = Object.fromEntries(
  Object.keys(ZUKAN_UNITS).flatMap((k) => {
    const [c, u] = k.split("/");
    const f = findCourseUnit(c, u);
    return f ? [[k, f.u.title]] : [];
  }),
);

export default function ZukanPage() {
  return (
    <main className="mx-s-rika">
      <div className="mx-wrap cz-wrap">
        <nav className="mx-crumb cz-crumb"><Link href="/manabi">まなび</Link><span>›</span><span>ずかん</span></nav>
        <h1 className="cz-h1">{bun("みぢかな 草{くさ}花{ばな}と 虫{むし}の ずかん")}</h1>
        <Zukan items={items} units={units} />
      </div>
    </main>
  );
}
