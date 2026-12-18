"use client";

import Link from "next/link";
import { useProgress } from "@/lib/manabi/progress";
import { bun } from "./bun";

/** なぞの たしかめの けっか。とびこえたら みちへ、まだなら その なぞを ときに いく */
export default function TashikameEnd({ id, unit, road }: { id: string; unit: string; road: string }) {
  const rec = useProgress().units[id];
  if (rec?.tobi) {
    return (
      <section className="mx-sec mx-kids mr-end">
        <p className="mr-end-t">{bun("3もん ぜんぶ できた!")}</p>
        <p className="mr-end-s">{bun("ここは とばして、つぎへ すすめるよ")}</p>
        <Link className="mx-btn mn-end-next" href={road}>みちに もどる</Link>
      </section>
    );
  }
  return (
    <section className="mx-sec mx-kids mr-end">
      <p className="mr-end-t">{bun("あと すこし!")}</p>
      <p className="mr-end-s">{bun("まちがえた もんだいが あったね。この なぞを まなびに いこう")}</p>
      <Link className="mx-btn mn-end-next" href={unit}>まなびに いく</Link>
      <Link className="mx-btn ghost sm" href={road}>みちに もどる</Link>
    </section>
  );
}
