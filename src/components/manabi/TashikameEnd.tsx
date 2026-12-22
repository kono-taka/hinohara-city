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
        <p className="mr-end-t">{bun("3問{もん} ぜんぶ できた!")}</p>
        <p className="mr-end-s">{bun("ここは とばして、次{つぎ}へ 進{すす}めるよ")}</p>
        <Link className="mx-btn mn-end-next" href={road}>みちに もどる</Link>
      </section>
    );
  }
  return (
    <section className="mx-sec mx-kids mr-end">
      <p className="mr-end-t">{bun("あと すこし!")}</p>
      <p className="mr-end-s">{bun("まちがえた 問題{もんだい}が あったね。ここから 学{まな}ぼう")}</p>
      <Link className="mx-btn mn-end-next" href={unit}><span>{bun("学{まな}びに いく")}</span></Link>
      <Link className="mx-btn ghost sm" href={road}>みちに もどる</Link>
    </section>
  );
}
