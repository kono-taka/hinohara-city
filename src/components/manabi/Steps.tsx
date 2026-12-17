"use client";

import { bun, plain } from "./bun";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Exercise } from "@/lib/manabi/types";
import { markStep, useProgress, useShowAll } from "@/lib/manabi/progress";
import { gkBtn } from "@/lib/manabi/gakunen-ji";
import { StepChecks } from "./Practice";
import { useFlow } from "./UnitFlow";
import { StepPartCtx } from "./stepPart";
import { CheerAnim } from "./Cheer";

/* ステップの 中の 1まとまり。「やって みる」が おわったら Steps に しらせる */
function Part({ i, k, onDone, children }: { i: number; k: number; onDone: (i: number, k: number) => void; children: React.ReactNode }) {
  const tell = useCallback(() => onDone(i, k), [i, k, onDone]);
  return (
    <StepPartCtx.Provider value={tell}>
      <div className="mn-step-part" data-part={k}>{children}</div>
    </StepPartCtx.Provider>
  );
}

/*
 * すこしずつ やってみよう(ステップ)
 * 1ステップ = 1がめん。いまの ステップだけを 見せて、下の「つぎへ」で すすむ(1画面で 伝える ことは 1つ)。
 * おわりの 1もんが できたら まるが つき、「つぎへ」が 光る。まるは 端末に のこり、つぎに ひらいた ときも ついて いる。
 * 1つの ステップの 中も 上から じゅんに 出す(たか 12/15「上から順番にやってく導線になってない」):
 *   body を いくつかの まとまり(parts)で わたすと、さいしょの まとまりだけ 見せ、「つぎへ」で つぎの まとまり、
 *   さいごに「たしかめよう」を 下に 出す。こたえの 図が「やって みる」より さきに 見えない。
 *   wait[k] の まとまりは、中の「やって みる」が おわる(useStepPartDone)まで「つぎへ」を 光らせない。
 * 上の ばんごうで、もう 来た ステップに もどれる(まだの ステップへは とばない)。?all=1 では ぜんぶ ならべる。
 * lead は ステップ 1の 上にだけ 出す(2より あとで さいしょの 写真を もう 一度 見せない)。
 */
type StepItem = { title: string; /** まとまりの ならびで わたすと、上から 1つずつ 出す */ body: React.ReactNode | React.ReactNode[]; /** その まとまりの「やって みる」が おわるまで まつ */ wait?: boolean[]; check?: Exercise; more?: Exercise[] };

export default function Steps({ steps, id, after = "まとめへ", label = "ステップ", lead, base = 0 }: { steps: StepItem[]; id?: string; after?: string; /** こまに 分けた とき、この こまの はじめの ステップの ばんごう(0はじまり)。きろく・ばんごう・#step- は 単元の 中の 通し番号 */ base?: number; /** ばんごうの 前の ことば(ばめんでは「その」) */ label?: string; /** ステップ 1の 上にだけ 出す はじめの ことば */ lead?: React.ReactNode }) {
  const [now, setNow] = useState<boolean[]>(() => steps.map(() => false));
  const [cur, setCur] = useState(0);
  const [far, setFar] = useState(0);
  const [shown, setShown] = useState<number[]>(() => steps.map(() => 1));
  const [sig, setSig] = useState<Set<string>>(() => new Set());
  const onPartDone = useCallback((i: number, k: number) => setSig((s) => (s.has(`${i}-${k}`) ? s : new Set(s).add(`${i}-${k}`))), []);
  const all = useShowAll();
  const flow = useFlow();
  const saved = useProgress().units[id ?? ""]?.steps;
  const done = steps.map((_, i) => now[i] || !!saved?.includes(base + i));
  const n = done.filter(Boolean).length;
  const root = useRef<HTMLDivElement>(null);
  // たしかめの いまの もんだい(ステップごと)と、それが できたか
  const [chk, setChk] = useState<number[]>(() => steps.map(() => 0));
  const [chkOk, setChkOk] = useState<number[]>(() => steps.map(() => -1));

  const go = useCallback((i: number, scroll = true) => {
    setCur(i);
    setFar((f) => Math.max(f, i));
    if (!scroll) return;
    requestAnimationFrame(() => root.current?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }));
  }, []);

  // #step-3 の リンクで 来たときは その ステップを ひらく
  useEffect(() => {
    const onHash = () => {
      const m = /^#step-(\d+)$/.exec(window.location.hash);
      const i = m ? Number(m[1]) - 1 : -1;
      if (i >= base && i < base + steps.length) go(i - base, false);
    };
    window.addEventListener("hashchange", onHash);
    const t = window.setTimeout(onHash, 0);
    return () => {
      window.removeEventListener("hashchange", onHash);
      window.clearTimeout(t);
    };
  }, [go, steps.length, base]);

  const partsOf = (s: StepItem) => (Array.isArray(s.body) ? s.body : [s.body]);
  const unitsOf = (s: StepItem) => partsOf(s).length + (s.check ? 1 : 0);
  // いま 見えて いる まとまりの かず(できた ステップは ぜんぶ 見せる)
  const open = steps.map((s, i) => (all || done[i] ? unitsOf(s) : Math.min(shown[i], unitsOf(s))));
  // もう 来た ステップ と、できた ステップの つぎ までは ばんごうで とべる
  const reach = Math.max(far, cur, ...done.map((d, i) => (d ? i + 1 : 0)));
  const more = open[cur] < unitsOf(steps[cur]);
  const lastPart = open[cur] - 1;
  const last = cur === steps.length - 1;
  // たしかめの とちゅう(まだ つぎの もんだいが ある): 「つぎへ」は つぎの もんだいへ。中に べつの ボタンは 出さない
  const nChecks = steps[cur].check ? 1 + (steps[cur].more?.length ?? 0) : 0;
  // まえに できた ステップでも、もどって きたら もんだいは 1もんめから。答えたら つぎの もんだいへ(12/16 たか: つぎへ で つぎの ページに とんだ)
  const inChecks = !more && chk[cur] < nChecks - 1;
  const chkReady = chkOk[cur] === chk[cur];
  const ready = more ? !steps[cur].wait?.[lastPart] || sig.has(`${cur}-${lastPart}`) : inChecks ? chkReady : done[cur] || !steps[cur].check;
  // うごかす 図を おわりまで 見ずに「つぎへ」を おした ときは、1回だけ 声を かける(2回目は すすむ)
  const [nudge, setNudge] = useState<string | null>(null);
  const nextCheck = () => {
    const key = `${cur}-q${chk[cur]}`;
    if (!chkReady && !done[cur] && nudge !== key) {
      setNudge(key);
      return;
    }
    setNudge(null);
    // こたえて いない ときは さきへ(まえに できた ステップ、または 2回目)
    if (!chkReady) {
      // 2回目は これまでと 同じく さきへ(できていなくても すすめる)
      if (!last) go(cur + 1);
      else if (flow.inFlow) flow.next();
      else document.getElementById("learn")?.scrollIntoView({ block: "start" });
      return;
    }
    setChk((v) => v.map((x, j) => (j === cur ? x + 1 : x)));
    requestAnimationFrame(() => {
      const el = root.current?.querySelector(`#step-${base + cur + 1} .mn-step-try`);
      el?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    });
  };
  const reveal = () => {
    const key = `${cur}-${lastPart}`;
    if (!ready && nudge !== key) {
      setNudge(key);
      return;
    }
    setNudge(null);
    const k = open[cur];
    setShown((v) => v.map((x, j) => (j === cur ? k + 1 : x)));
    requestAnimationFrame(() => {
      const el = root.current?.querySelector(`#step-${base + cur + 1} [data-part="${k}"]`);
      el?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    });
  };
  // たしかめの ない ステップ(よむ・であう など)は、「つぎへ」で 通ったら できた(たか 12/16「たんげんに いかないと おわった ことに ならないの?」)
  const pass = () => {
    if (steps[cur].check || done[cur]) return;
    setNow((d) => d.map((v, k) => (k === cur ? true : v)));
    if (id) markStep(id, base + cur);
  };
  // 上の バーに いまの ステップを しらせる(1ステップめ = 1/n)
  const { setSub } = flow;
  useEffect(() => {
    setSub((cur + 1) / steps.length);
  }, [cur, steps.length, setSub]);
  const toAfter = () => document.getElementById("learn")?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });

  return (
    <div className={`mn-steps ${all ? "all" : "paged"}`} ref={root}>
      {lead && (all || cur === 0) && <div className="mn-steps-lead">{lead}</div>}
      <div className="mn-steps-bar">
        <ol>
          {steps.map((s, i) => (
            <li key={i} className={`${done[i] ? "done" : ""} ${!all && i === cur ? "cur" : ""}`}>
              <button type="button" disabled={!all && i > reach} onClick={() => (all ? document.getElementById(`step-${base + i + 1}`)?.scrollIntoView({ block: "start" }) : go(i))} aria-current={!all && i === cur ? "step" : undefined} aria-label={`${label} ${base + i + 1}: ${plain(s.title)}${done[i] ? "(できた)" : ""}`}>
                <span>{base + i + 1}</span>
              </button>
            </li>
          ))}
        </ol>
        {/* 「〜こ ちゅう 〜こ できた」の 文字は 出さない。丸の 色で わかる(たか 12/16「3こ ちゅう 2こ」と 5つの 丸が あわない) */}
        <span className="mx-sr" aria-live="polite">{`${steps.length}こ ちゅう ${n}こ できた`}</span>
      </div>
      {steps.map((s, i) => (
        <section key={i} id={`step-${base + i + 1}`} className={`mn-step ${done[i] ? "done" : ""}`} hidden={!all && i !== cur}>
          {/* 長い 単元は 4つごとに ひと息(12/16 子ども役レビュー「まだ おわらない…」) */}
          {!all && i === cur && steps.length >= 7 && i % 4 === 0 && i > 0 && (
            <p className="mn-step-milestone" role="status">
              <CheerAnim size={44} />
              <span>{`ここまで ${i}つ すすんだ! のこりは ${steps.length - i}つ。`}</span>
            </p>
          )}
          <header>
            <span className="mn-step-n">{label} {base + i + 1}</span>
            <h3>{bun(s.title)}</h3>
          </header>
          <div className="mn-step-body">
            {partsOf(s).slice(0, open[i]).map((b, k) => (
              <Part key={k} i={i} k={k} onDone={onPartDone}>{b}</Part>
            ))}
          </div>
          {s.check && open[i] > partsOf(s).length && (
            <div className="mn-step-try mn-step-part" data-part={partsOf(s).length}>
              <p className="mn-step-try-h">たしかめよう</p>
              <StepChecks
                exs={[s.check, ...(s.more ?? [])]}
                n={base + i + 1}
                k={all ? undefined : chk[i]}
                onOk={(q) => setChkOk((v) => v.map((x, j) => (j === i ? q : x)))}
                onDone={() => {
                  setNow((d) => d.map((v, k) => (k === i ? true : v)));
                  if (id) markStep(id, base + i);
                }}
              />
            </div>
          )}
        </section>
      ))}
      {!all && inChecks && nudge === `${cur}-q${chk[cur]}` && !chkReady && (
        <p className="mn-pager-nudge" role="status">{bun("うえの もんだいに こたえて みよう。")}</p>
      )}
      {!all && nudge === `${cur}-${lastPart}` && !ready && (
        <p className="mn-pager-nudge" role="status">{bun("うえの 図{ず}の ボタンを おして、さいごまで 見{み}て みよう。")}</p>
      )}
      {!all && (
        <div className="mn-pager">
          {cur > 0 || flow.inFlow ? (
            <button type="button" className="mx-btn ghost mn-pager-back" onClick={() => (cur > 0 ? go(cur - 1) : flow.back())}>
              もどる
            </button>
          ) : (
            <button type="button" className="mx-btn ghost mn-pager-back" disabled aria-hidden="true" tabIndex={-1}>もどる</button>
          )}
          <button type="button" className={`mx-btn mn-pager-next ${ready ? "ready" : "wait"}`} onClick={() => {
            if (more) return reveal();
            if (inChecks) return nextCheck();
            pass();
            if (last) return flow.inFlow ? flow.next() : toAfter();
            go(cur + 1);
          }}>
            {/* 押すと どう なるかを 文字で: もんだいが のこって いて、いまのが できたら「つぎの もんだい」 */}
            {bun(gkBtn(inChecks && chkReady ? "つぎの もんだい" : last && !more && !flow.inFlow ? after : "つぎへ", flow.g))}
            <svg viewBox="0 0 24 24" width={22} height={22} aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
      )}
    </div>
  );
}
