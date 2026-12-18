"use client";

import { MICHI_NAME } from "@/lib/manabi/koma";
import Link from "next/link";
import useRoadToc from "./useRoadToc";
import { useEffect, useRef, type ReactNode } from "react";
import { markKoma, setLast, useShowAll } from "@/lib/manabi/progress";
import Burst from "./Burst";
import { bun } from "./bun";
import { gkBtn } from "@/lib/manabi/gakunen-ji";
import { CheerAnim } from "./Cheer";

/*
 * こま(単元を 数分ずつに 分けた まとまり、koma.ts)の おわり。
 * 2026-12-17 たか「道の ◯1つが 結構 長い」→ 丸1つ = 1こま。おえたら みちに もどって、つぎの 丸を 押す。
 * - 見えたら この こまを「できた」に する(端末の 中だけ)
 * - 下の 点で、この 単元の 中の どこまで 来たかを 見せる(のこりの かずを ことばでも)
 * - 行き先は「みちに もどる」1つ(ほかの 入口は 出さない。1本道)
 * ゴールの こま(さいご)は UnitEnd。
 */
export default function KomaEnd({ id, k, n, path, label, toc: tocIn, title, next, grade = 0 }: { /** つぎの こまの 名前(ふりがなの 書き方) */ next?: string; /** 学年(ことばを 学年の 漢字に) */ grade?: number; /** 単元の 題(ふりがな つき) */ title: ReactNode; id: string; /** この こま(0はじまり) */ k: number; /** こまの かず */ n: number; /** この こまの パス(?k= つき。つづきからに つかう) */ path: string; label: string; toc: string }) {
  // みちから 来た ときは「みちに もどる」を 学年の ない みちへ(michi-road.ts)
  const toc = useRoadToc(tocIn);
  const all = useShowAll();
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!all) setLast(path, label);
  }, [all, path, label]);
  useEffect(() => {
    const el = ref.current;
    if (all || !el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) {
        markKoma(id, k);
        io.disconnect();
      }
    });
    io.observe(el);
    return () => io.disconnect();
  }, [all, id, k]);
  const left = n - 1 - k;
  return (
    <section ref={ref} className="mn-end mn-koma-end done" aria-label="この まとまりの おわり">
      <div className="mn-end-top">
        <span className="mn-end-who"><Burst /><CheerAnim size={88} /></span>
        <div>
          <h2>できた!</h2>
          <p className="mn-koma-t">{title}</p>
          <p>{bun(gkBtn(`あと ${left}つで この たんげんの ゴール。`, grade))}</p>
        </div>
      </div>
      <ol className="mn-koma-dots" aria-label={`${n}つの うち ${k + 1}つ できた`}>
        {Array.from({ length: n }, (_, i) => (
          <li key={i} className={i < k ? "done" : i === k ? "done now" : ""} />
        ))}
      </ol>
      <Link className="mx-btn mn-end-next" href={toc}>
        {/* 12/17 たか「つぎは こみちから って よく わかんない」→ つぎに やる こまの 名前を 出す */}
        {next && <small>{bun(gkBtn("つぎは", grade))}「{bun(next)}」</small>}
        <span className="t">{MICHI_NAME}に もどる</span>
      </Link>
    </section>
  );
}
