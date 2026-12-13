"use client";

import Link from "next/link";
import { useProgress } from "@/lib/manabi/progress";

/*
 * もくじ・トップに 出す、すすみぐあいの しるし(端末の 中の きろくから)。
 * きろくが ない ときは なにも 出さない(はじめての 子には いままでどおりに 見える)。
 */

/** もくじの 1たんげん: できた ら「できた」、つぎに やる 単元に「ここから」 */
export function UnitMark({ course, slug, order }: { course: string; slug: string; order: string[] }) {
  const { units } = useProgress();
  const done = (s: string) => !!units[`${course}/${s}`]?.done;
  if (done(slug)) return <span className="mx-chip mn-mark done">できた</span>;
  const started = order.some((s) => units[`${course}/${s}`]);
  if (started && order.find((s) => !done(s)) === slug) return <span className="mx-chip mn-mark here">ここから</span>;
  return null;
}

/** トップ・もくじの「つづきから」 */
export function Resume({ under }: { under?: string | string[] }) {
  const { last } = useProgress();
  if (!last || (under && ![under].flat().some((u) => last.path.startsWith(u + "/")))) return null;
  return (
    <Link href={last.path} className="mx-card mn-resume">
      <small>つづきから</small>
      <span className="t">{last.label}</span>
    </Link>
  );
}
