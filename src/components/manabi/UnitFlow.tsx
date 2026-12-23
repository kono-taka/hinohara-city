"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { komaOfPath, useShowAll } from "@/lib/manabi/progress";
import { gkBtn } from "@/lib/manabi/gakunen-ji";
import { useSlide } from "@/lib/manabi/kirikae";
import { bun } from "./bun";

/*
 * 単元の 1本道。
 * 単元の なかみ(かんがえよう → ステップ → まとめ → … → おしまい)を 1ばめんずつ 見せる。
 * - いま 押す ものは 1つ: 右下の「つぎへ」。左は「もどる」。ほかに 進む ボタンは 出さない
 * - ステップと れんしゅうは 中に じぶんの「つぎへ」を 持つので、その ばめんでは 道の「つぎへ」を 出さず、
 *   中の さいごの「つぎへ」が つぎの ばめんへ つなぐ(FlowCtx)
 * - 上の みちしるべで、いま どこか・あと いくつかが わかる。押すと その ばめんへ とべる
 * ?all=1 では ぜんぶ ならべる(下見・点検用)。
 */
export type Stage = { id: string; label: string; node: ReactNode; /** 中に「つぎへ」を 持つ ばめん(ステップ・れんしゅう) */ own?: boolean; /** おしまいの ばめん */ end?: boolean };

type Ctx = {
  inFlow: boolean; next: () => void; back: () => void; first: boolean;
  /** この ばめんの 中の 進みぐあい(0〜1)を 上の バーに しらせる(ステップ・れんしゅう) */
  setSub: (f: number) => void;
  /** 学年(ボタンの ことばを 学年の 漢字に する。0 は かなの まま) */
  g: number;
};
const FlowCtx = createContext<Ctx>({ inFlow: false, next: () => {}, back: () => {}, first: true, setSub: () => {}, g: 0 });
export const useFlow = () => useContext(FlowCtx);

const Arrow = () => (
  <svg viewBox="0 0 24 24" width={22} height={22} aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" /></svg>
);

const noop = () => () => {};
/** ?k=2 の こま(0はじまり)。サーバーと さいしょの 描画では -1(まだ わからない) */
function useKoma(): number {
  return useSyncExternalStore(noop, () => komaOfPath(window.location.search), () => -1);
}

/*
 * komas を わたすと、単元を こま(数分の まとまり、koma.ts)に 分けて、?k= の こま だけを 1本道に する。
 * こまの さいごは KomaEnd(みちに もどる)、さいごの こまの さいごは ゴール。
 */
export default function UnitFlow({ stages: flat, komas, grade = 0 }: { stages?: Stage[]; komas?: Stage[][]; /** 学年(ボタンの ことば) */ grade?: number }) {
  const all = useShowAll();
  const k = useKoma();
  const stages = useMemo(() => (komas ? (all ? komas.flat() : komas[Math.min(Math.max(k, 0), komas.length - 1)]) : flat ?? []), [komas, flat, all, k]);
  const [cur, setCur] = useState(0);
  const [seen, setSeen] = useState(0);
  // ばめんの 中の 進みぐあい(上の バーの いまの こまを その ぶんだけ ぬる。12/16 たか「上のインジケーターが固定されてないと わけが わからなくなる」)
  const [subs, setSubs] = useState<Record<number, number>>({});
  const root = useRef<HTMLDivElement>(null);
  const trail = useRef<HTMLOListElement>(null);
  useSlide(root, cur);

  const go = useCallback(
    (i: number, scroll = true) => {
      if (i < 0 || i >= stages.length) return;
      setCur(i);
      setSeen((s) => Math.max(s, i));
      try {
        window.history.replaceState(null, "", i === 0 ? window.location.pathname + window.location.search : `#${stages[i].id}`);
      } catch {
        /* 場所を おぼえられなくても 進める */
      }
      if (scroll) requestAnimationFrame(() => root.current?.scrollIntoView({ block: "start", behavior: "auto" }));
    },
    [stages],
  );

  // #practice や #step-3 で 来たときは、その ばめんを ひらく
  useEffect(() => {
    const onHash = () => {
      const h = window.location.hash.slice(1);
      if (!h) return;
      const i = /^step-\d+$/.test(h) ? stages.findIndex((s) => s.id === "steps") : stages.findIndex((s) => s.id === h);
      if (i >= 0) {
        setCur(i);
        setSeen((s) => Math.max(s, i));
      }
    };
    window.addEventListener("hashchange", onHash);
    const t = window.setTimeout(onHash, 0);
    return () => {
      window.removeEventListener("hashchange", onHash);
      window.clearTimeout(t);
    };
  }, [stages]);

  // みちしるべは いまの ばめんが 見える ところまで 横に うごかす
  useEffect(() => {
    const ol = trail.current;
    const li = ol?.children[cur] as HTMLElement | undefined;
    if (ol && li) ol.scrollLeft = Math.max(0, li.offsetLeft - ol.clientWidth / 2 + li.offsetWidth / 2);
  }, [cur]);

  // 最初の ばめんで「もどる」を 押したら、来た ところ(道・もくじ)へ もどる。
  // 12/17 たか「はじめてすぐ戻りたいとき、押せない もどるは UX が悪い」→ 最初から 押せる、×と 同じ 行き先
  const leave = useCallback(() => {
    const close = document.querySelector<HTMLAnchorElement>(".mx-close");
    try {
      const ref = document.referrer ? new URL(document.referrer) : null;
      if (ref && ref.origin === window.location.origin && ref.pathname !== window.location.pathname && window.history.length > 1) {
        window.history.back();
        return;
      }
    } catch {
      /* 来た ところが わからなければ ×と 同じ ところへ */
    }
    if (close) close.click();
    else window.history.back();
  }, []);
  const ctx = useMemo<Ctx>(() => ({ inFlow: !all, next: () => go(cur + 1), back: () => (cur === 0 ? leave() : go(cur - 1)), first: cur === 0, setSub: () => {}, g: grade }), [all, cur, go, leave, grade]);
  // ばめんごとに setSub を むすびつけた ctx
  const stageCtx = useMemo(
    () => stages.map((_, i) => ({ ...ctx, setSub: (f: number) => setSubs((s) => (s[i] === f ? s : { ...s, [i]: f })) })),
    [ctx, stages],
  );

  if (all) {
    return (
      <FlowCtx.Provider value={ctx}>
        <div className="mn-flow all">{stages.map((s) => <div key={s.id} id={s.id} className="mn-stage">{s.node}</div>)}</div>
      </FlowCtx.Provider>
    );
  }

  // こまが まだ わからない あいだ(サーバー・さいしょの 描画)は 中みを 出さない(1こめが 一瞬 見えて きりかわる のを ふせぐ)
  if (komas && k < 0) return <div className="mn-flow mn-flow-wait" ref={root} aria-busy="true" />;
  const st = stages[cur];
  const nextSt = stages[cur + 1];
  return (
    <FlowCtx.Provider value={ctx}>
      <div className="mn-flow" ref={root}>
        <nav className="mn-trail" aria-label="この たんげんの みち">
          <ol ref={trail}>
            {stages.map((s, i) => (
              <li key={s.id} className={`${i === cur ? "cur" : ""} ${i < cur || i <= seen ? "seen" : ""}`} style={subs[i] !== undefined ? { ["--sub" as string]: subs[i] } : undefined}>
                <button type="button" onClick={() => go(i)} aria-current={i === cur ? "step" : undefined} aria-label={`${s.label}${i === cur ? "(いま ここ)" : ""}`}>
                  <i aria-hidden="true" />
                  <span>{s.label}</span>
                </button>
              </li>
            ))}
          </ol>
        </nav>
        {stages.map((s, i) => (
          <div key={s.id} id={s.id} className="mn-stage" hidden={i !== cur}>
            <FlowCtx.Provider value={stageCtx[i]}>{s.node}</FlowCtx.Provider>
          </div>
        ))}
        {!st.own && !st.end && (
          <div className="mn-pager mn-flow-pager">
            <button type="button" className="mx-btn ghost mn-pager-back" onClick={ctx.back}>
              もどる
            </button>
            {nextSt && (
              <button type="button" className="mx-btn mn-pager-next ready" onClick={() => go(cur + 1)}>
                {bun(gkBtn("つぎへ", grade))}
                <Arrow />
              </button>
            )}
          </div>
        )}
        {st.end && cur > 0 && (
          <div className="mn-pager mn-flow-pager end">
            <button type="button" className="mx-btn ghost mn-pager-back" onClick={() => go(cur - 1)}>
              もどる
            </button>
          </div>
        )}
      </div>
    </FlowCtx.Provider>
  );
}
