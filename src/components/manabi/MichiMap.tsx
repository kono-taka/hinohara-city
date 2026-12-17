import Link from "next/link";
import { bun } from "./bun";
import type { Hashira } from "@/lib/manabi/michi";

/*
 * 3つの力の 道すじの 地図。学年で 区切らず、テーマごとに 単元を 矢印で つなぐ。
 * できた 単元は 押せる カード、まだの 単元は うすい カード(じゅんびちゅう)。
 * 「めやす ○ねん〜」は 鍵では なく 目安。どこからでも 始められる。
 */
/** toi: できあがった 単元の 問い(slug → 問い)。あれば 題の かわりに 出す(docs/manabi-hensan.md 4.10) */
export default function MichiMap({ h, course, toi }: { h: Hashira; course: string; toi?: Record<string, string> }) {
  return (
    <>
      {h.michi.map((m) => (
        <section key={m.key} className="mx-michi-sec">
          <h2 className="mx-sec-title mx-reveal" style={{ marginTop: 48, marginBottom: 6 }}>{bun(m.title)}</h2>
          <p className="mx-michi-lead">{bun(m.lead)}</p>
          <ol className="mx-michi">
            {m.units.map((x) => (
              <li key={x.code} className={x.slug ? "open" : "soon"}>
                {x.slug ? (
                  <Link href={`/manabi/${course}/${x.slug}`} className="mx-card mx-michi-card">
                    <span className="t">{toi?.[x.slug] ? bun(toi[x.slug]) : x.title}</span>
                    <span className="mx-chip subj">めやす {x.meyasu}ねん〜</span>
                  </Link>
                ) : (
                  <div className="mx-michi-card soon">
                    <span className="t">{x.title}</span>
                    <span className="mx-chip">じゅんびちゅう</span>
                  </div>
                )}
              </li>
            ))}
          </ol>
        </section>
      ))}
    </>
  );
}
