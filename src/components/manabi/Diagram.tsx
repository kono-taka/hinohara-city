"use client";

import E from "./e";
import { bun, plain } from "./bun";
import { Fragment, useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import type { Diagram as D, DItem, Motion } from "@/lib/manabi/diagram";
import { Illust, IllustAt, type IllustName } from "./Illust";
import "./diagram.css";
import Mover, { MOVER_MOTIONS, type MoverMotion } from "./Mover";
import Runner from "./Runner";

/*
 * 図解と説明アニメーション。
 * どの図も「時間 t(秒)→ 絵」の関数で描き、1つの時計(useClock)で動かす。
 * - 画面に入ったときだけ動く(電池と目にやさしく)
 * - 「とめる / うごかす」ボタンで止められる
 * - 端末で「視差効果を減らす(動きを減らす)」にしていると、説明が分かる絵で止める
 * 絵文字は使わず、すべて SVG と まなびデザインシステムの色で描く。
 */

const INK = "#1e2246";
const SUN = "#ffd23f";
const GOOD = "#12a46b";
const SOFT = "#c9c4b8";

/* ---------- 時計 ---------- */
const RM = "(prefers-reduced-motion: reduce)";
const subRM = (cb: () => void) => {
  const mq = window.matchMedia(RM);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

/** 時計。画面に入っている あいだだけ すすむ */
function useClock(still: number) {
  const [el, setEl] = useState<HTMLElement | null>(null);
  const [t, setT] = useState(still);
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(true);
  const reduced = useSyncExternalStore(subRM, () => window.matchMedia(RM).matches, () => false);

  useEffect(() => {
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, [el]);

  const run = visible && playing && !reduced;
  useEffect(() => {
    if (!run) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setT((x) => x + dt);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run]);

  return { bind: setEl, t: reduced ? still : t, playing, reduced, toggle: () => setPlaying((p) => !p) };
}

/**
 * 低学年(1・2年)は 自動で ながさず、子どもが「つぎ」を おして 1つずつ ひらく(12/14 たか「この速さでは1年生は読めない。家で1人で学ぶ前提」)。
 * 学年は ページの main[data-g]。DS: /manabi/design#pace
 */
function usePace(n: number) {
  const [low, setLow] = useState(false);
  const [k, setK] = useState(0);
  useEffect(() => {
    const g = Number(document.querySelector("main[data-g]")?.getAttribute("data-g"));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- 端末だけで分かる値(日付・保存した設定・URL)を、読み込みのあとに反映する
    setLow(g > 0 && g <= 2);
  }, []);
  const last = k >= n - 1;
  return { low, k, manual: low ? { label: last ? "はじめから" : "うごかす ▶", onClick: () => setK(last ? 0 : k + 1) } : undefined };
}

/* ---------- 小さな道具 ---------- */
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = (x: number) => {
  const c = clamp(x);
  return c * c * (3 - 2 * c);
};
/** a〜b 秒の あいだの すすみ(0〜1) */
const span = (t: number, a: number, b: number) => ease((t - a) / (b - a));
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const rad = (d: number) => (d * Math.PI) / 180;

function Frame({
  clock: { bind, ...clock },
  label,
  caption,
  children,
  wide,
  manual,
}: {
  clock: ReturnType<typeof useClock>;
  label: string;
  caption?: string;
  children: ReactNode;
  wide?: boolean;
  /** 自分の ペースで すすめる(低学年)。うごかす/とめる の かわりに「つぎ」 */
  manual?: { label: string; onClick: () => void };
}) {
  return (
    <figure ref={bind} className={`dg mx-reveal ${wide ? "dg-wide" : ""}`} aria-label={label}>
      <div className="dg-stage">{children}</div>
      <figcaption className="dg-cap">
        {caption && <span>{bun(caption)}</span>}
        {manual ? (
          <button type="button" className="dg-btn dg-next" onClick={manual.onClick}>{bun(manual.label)}</button>
        ) : !clock.reduced && (
          <button type="button" className="dg-btn" onClick={clock.toggle} aria-pressed={!clock.playing}>
            <svg viewBox="0 0 16 16" width={14} height={14} aria-hidden>
              {clock.playing ? <path d="M4 3h3v10H4zM9 3h3v10H9z" fill="currentColor" /> : <path d="M4 2.5l9 5.5-9 5.5z" fill="currentColor" />}
            </svg>
            {clock.playing ? "とめる" : "うごかす"}
          </button>
        )}
      </figcaption>
    </figure>
  );
}

const svgBox = (w: number, h: number) => ({
  viewBox: `0 0 ${w} ${h}`,
  width: "100%",
  style: { maxWidth: w * 1.4, height: "auto", display: "block", margin: "0 auto" } as const,
  "aria-hidden": true,
});

/* =========================================================
   1. じゅんばん・めぐり・せいちょう・くらべる・えらぶ
   ========================================================= */
const STEP = 1.7;

/** ながれの 図(フロー図)。番号では なく 矢印で つなぐ。せまい 画面と 5つ いじょうは たてに ならべる。 */
function Steps({ items, caption }: { items: DItem[]; caption?: string }) {
  const clock = useClock(items.length * STEP);
  const pace = usePace(items.length);
  const total = items.length * STEP + 1.2;
  const now = pace.low ? pace.k : clock.reduced ? -1 : Math.floor((clock.t % total) / STEP);
  const seen = (i: number) => (pace.low ? i <= pace.k : clock.reduced || now < 0 || i <= now);
  return (
    <Frame clock={clock} label={plain(items.map((x) => x.text).join(" → "))} caption={caption} wide manual={pace.manual}>
      <ol className={`dg-chain ${items.length > 4 ? "tall" : ""}`}>
        {items.map((x, i) => (
          <Fragment key={i}>
            {i > 0 && (
              <li className={`dg-arrow ${seen(i) ? "seen" : ""} ${i === now ? "go" : ""}`} aria-hidden="true">
                <svg viewBox="0 0 48 48">
                  <path className="shaft" d="M8 24H36" />
                  <path className="head" d="M28 14l12 10-12 10" />
                </svg>
              </li>
            )}
            <li className={`dg-node ${i === now ? "on" : ""} ${seen(i) ? "seen" : ""}`}>
              {x.icon && (
                <span className="ic">
                  <Illust name={x.icon} size={52} />
                </span>
              )}
              <span className="tx">{bun(x.text)}</span>
            </li>
          </Fragment>
        ))}
      </ol>
    </Frame>
  );
}

function Flow({ items, arrows = [], caption }: { items: DItem[]; arrows?: { go?: string; back?: string }[]; caption?: string }) {
  const clock = useClock(items.length * STEP);
  const pace = usePace(items.length);
  const total = items.length * STEP + 1.2;
  const now = pace.low ? pace.k : clock.reduced ? -1 : Math.floor((clock.t % total) / STEP);
  const seen = (i: number) => (pace.low ? i <= pace.k : clock.reduced || now < 0 || i <= now);
  const label = items
    .map((x, i) => (i < items.length - 1 ? `${x.text} → ${[arrows[i]?.go, arrows[i]?.back && `(反対向きに ${arrows[i]?.back})`].filter(Boolean).join(" ")} → ` : x.text))
    .join("");
  return (
    <Frame clock={clock} label={plain(label)} caption={caption} wide manual={pace.manual}>
      <div className="dg-flow">
        {items.map((x, i) => (
          <Fragment key={i}>
            <div className={`dg-flow-node${i === now ? " on" : ""}${seen(i) ? " seen" : ""}`}>
              {x.icon && <span className="ic"><Illust name={x.icon} size={52} /></span>}
              <span className="tx">{bun(x.text)}</span>
            </div>
            {i < items.length - 1 && (
              <div className={`dg-flow-arrow${seen(i + 1) ? " seen" : ""}${i + 1 === now ? " on" : ""}`} aria-hidden="true">
                <span className="go">
                  {arrows[i]?.go && <small>{bun(arrows[i].go!)}</small>}
                  <i className="line"><b className="dot" /></i>
                </span>
                {arrows[i]?.back && (
                  <span className="back">
                    <i className="line" />
                    <small>{bun(arrows[i].back!)}</small>
                  </span>
                )}
              </div>
            )}
          </Fragment>
        ))}
      </div>
    </Frame>
  );
}

function Cycle({ items, center, caption }: { items: DItem[]; center?: string; caption?: string }) {
  const n = items.length;
  const per = 1.6;
  const clock = useClock(0);
  const pos = (clock.t / per) % n; // いまの いち(小数)
  const W = 340;
  const R = 112;
  const cx = W / 2;
  const cy = W / 2;
  const at = (k: number) => {
    const a = rad(-90 + (360 / n) * k);
    return [cx + R * Math.cos(a), cy + R * Math.sin(a)] as const;
  };
  // ことばは まるの 下に HTML で 出す(長い ことばも 文節で 折り返して、となりと かさならない)。
  // ことばの はば: まるを まんなかに して、左右 どちらか 近い 図の はしまで
  const half = (px: number) => Math.min(px, W - px, 105) - 2;
  // いちばん 下の ことばが はみ出ないよう、行の 数を みつもって 図の 高さを きめる(1行 15字ぶん・24)
  const H = Math.max(W, ...items.map((x, k) => {
    const [px, py] = at(k);
    const lines = Math.ceil(x.text.replace(/\{[^}]*\}/g, "").length / Math.max(1, Math.floor((half(px) * 2) / 15)));
    return py + 36 + lines * 24 + 8;
  }));
  const [dx, dy] = at(pos);
  const active = clock.reduced ? -1 : Math.round(pos) % n;
  // 円の まわりに 1行で おける のは 7字 くらいまで。長い ことばは 円に すると かさなったり、画面から はみ出したり する
  // (じゅんかんの 円図、2026-12-15 たか・npm run kodomo)ので、たての 流れに して「はじめに もどる」を そえる
  if (items.some((x) => plain(x.text).length > 7)) {
    return (
      <Frame clock={clock} label={plain(`${items.map((x) => x.text).join(" → ")} → ${items[0].text}(くりかえす)`)} caption={caption} wide>
        <div className="dg-flow dg-cycle-list">
          {items.map((x, i) => (
            <Fragment key={i}>
              <div className={`dg-flow-node seen${i === active ? " on" : ""}`}>
                {x.icon ? <span className="ic"><Illust name={x.icon} size={52} /></span> : <span className="dg-cycle-n">{i + 1}</span>}
                <span className="tx">{bun(x.text)}</span>
              </div>
              <div className="dg-flow-arrow seen" aria-hidden="true">
                <span className="go">
                  {i === n - 1 && <small>1に もどって くりかえす</small>}
                  <i className="line"><b className="dot" /></i>
                </span>
              </div>
            </Fragment>
          ))}
          {center && <p className="dg-cycle-center">{bun(center)}</p>}
        </div>
      </Frame>
    );
  }
  return (
    <Frame clock={clock} label={plain(`${items.map((x) => x.text).join(" → ")} → ${items[0].text}(くりかえす)`)} caption={caption}>
      <div className="dg-cyc" style={{ maxWidth: W * 1.4, aspectRatio: `${W} / ${H}` }}>
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" aria-hidden style={{ display: "block" }}>
          <circle cx={cx} cy={cy} r={R} fill="none" stroke={SOFT} strokeWidth={3} strokeDasharray="2 9" strokeLinecap="round" />
          {items.map((_, k) => {
            // やじるし(つぎへ)
            const a = rad(-90 + (360 / n) * (k + 0.5));
            const x = cx + R * Math.cos(a);
            const y = cy + R * Math.sin(a);
            const deg = -90 + (360 / n) * (k + 0.5) + 90;
            return <path key={`a${k}`} d="M-6 -6L4 0L-6 6" transform={`translate(${x},${y}) rotate(${deg})`} fill="none" stroke={SOFT} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />;
          })}
          {!clock.reduced && <circle cx={dx} cy={dy} r={9} className="dg-fill-subj" />}
          {items.map((x, k) => {
            const [px, py] = at(k);
            const on = k === active;
            return (
              <g key={k} transform={`translate(${px},${py}) scale(${on ? 1.12 : 1})`} style={{ transition: "transform .3s" }}>
                <circle r={30} fill="#fff" stroke={on ? "var(--mx-subj)" : "#e8e4da"} strokeWidth={on ? 4 : 2.5} />
                {x.icon ? <IllustAt name={x.icon} x={-20} y={-20} size={40} /> : <text textAnchor="middle" dy={7} fontSize={20} fontWeight={900} fill={INK}>{k + 1}</text>}
              </g>
            );
          })}
          {center && (
            <text x={cx} y={cy + 6} textAnchor="middle" fontSize={17} fontWeight={900} fill="var(--mx-subj-deep)">{plain(center)}</text>
          )}
        </svg>
        {items.map((x, k) => {
          const [px, py] = at(k);
          return (
            <span
              key={k}
              className="dg-cyc-tx"
              // かなの 分かち書きは、空白の ところでだけ 折る(文節わけに まかせると ひらがなの 語の 中で 折れる)。
              // 漢字まじりの 文は サイト共通の 文節わけ(PhraseWrap)に まかせる。
              data-nophrase={/ /.test(x.text) && !/[\u4e00-\u9fff]/.test(x.text) ? "" : undefined}
              style={{ left: `${(px / W) * 100}%`, top: `${((py + 36) / H) * 100}%`, width: `${((half(px) * 2) / W) * 100}%` }}
            >
              {bun(x.text)}
            </span>
          );
        })}
      </div>
    </Frame>
  );
}

function Timeline({ items, caption }: { items: DItem[]; caption?: string }) {
  const n = items.length;
  const clock = useClock(n * 0.9 + 1);
  const total = n * 0.9 + 2.2;
  const tt = clock.t % total;
  return (
    <Frame clock={clock} label={plain(items.map((x) => x.text).join(" → "))} caption={caption} wide>
      <ol className="dg-time">
        {items.map((x, i) => {
          const p = span(tt, i * 0.9, i * 0.9 + 0.7);
          return (
            <li key={i} style={{ ["--h" as string]: `${30 + (70 * (i + 1)) / n}%`, opacity: 0.25 + 0.75 * p, transform: `translateY(${(1 - p) * 10}px)` }}>
              <span className="bar">{x.icon && <Illust name={x.icon} size={44} />}</span>
              <span className="tx">{bun(x.text)}</span>
            </li>
          );
        })}
      </ol>
    </Frame>
  );
}

function Check({ p }: { p: number }) {
  // まるを かく(○)
  return (
    <svg viewBox="0 0 40 40" width={34} height={34} className="dg-ok" aria-hidden>
      <circle cx={20} cy={20} r={15} fill="none" stroke={GOOD} strokeWidth={4.5} strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - p} transform="rotate(-90 20 20)" />
    </svg>
  );
}

function Compare({ a, b, good, caption }: { a: DItem & { title: string }; b: DItem & { title: string }; good?: "a" | "b"; caption?: string }) {
  const clock = useClock(3);
  const tt = clock.t % 5;
  const pa = span(tt, 0, 0.6);
  const pb = span(tt, 0.7, 1.3);
  const pc = span(tt, 1.6, 2.3);
  const card = (x: DItem & { title: string }, p: number, ok: boolean, side: string) => (
    <div className={`dg-cmp-card ${ok ? "good" : ""}`} style={{ opacity: 0.2 + 0.8 * p, transform: `translateY(${(1 - p) * 12}px)` }}>
      <div className="hd">
        <b>{bun(x.title)}</b>
        {ok && <Check p={pc} />}
      </div>
      {x.icon && <Illust name={x.icon} size={64} label={side} />}
      <p>{bun(x.text)}</p>
    </div>
  );
  return (
    <Frame clock={clock} label={plain(`${a.title}: ${a.text}。${b.title}: ${b.text}`)} caption={caption} wide>
      <div className="dg-cmp">
        {card(a, pa, good === "a", a.title)}
        <span className="vs" aria-hidden>
          <svg viewBox="0 0 24 24" width={22} height={22}>
            <path d="M4 12h16M14 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        {card(b, pb, good === "b", b.title)}
      </div>
    </Frame>
  );
}

function List({ items, caption }: { items: DItem[]; caption?: string }) {
  const clock = useClock(items.length * 0.5 + 1);
  const tt = clock.t % (items.length * 0.5 + 3);
  return (
    <Frame clock={clock} label={plain(items.map((x) => x.text).join("。"))} caption={caption} wide>
      <ul className="dg-list">
        {items.map((x, i) => {
          const p = span(tt, i * 0.5, i * 0.5 + 0.5);
          return (
            <li key={i} style={{ opacity: 0.2 + 0.8 * p, transform: `translateY(${(1 - p) * 10}px)` }}>
              {x.icon && <span className="ic"><Illust name={x.icon} size={44} /></span>}
              <span className="tx">{bun(x.text)}</span>
            </li>
          );
        })}
      </ul>
    </Frame>
  );
}

function Kinds({ groups, caption }: { groups: { title: string; icon?: IllustName; items: string[] }[]; caption?: string }) {
  const clock = useClock(groups.length * 0.7 + 1);
  const tt = clock.t % (groups.length * 0.7 + 3);
  return (
    <Frame clock={clock} label={plain(groups.map((g) => `${g.title}: ${g.items.join("、")}`).join("。"))} caption={caption} wide>
      <div className="dg-kinds" style={{ ["--n" as string]: groups.length }}>
        {groups.map((g, i) => {
          const p = span(tt, i * 0.7, i * 0.7 + 0.6);
          return (
            <div key={i} className="dg-cmp-card" style={{ opacity: 0.2 + 0.8 * p, transform: `translateY(${(1 - p) * 12}px)` }}>
              <div className="hd"><b>{bun(g.title)}</b></div>
              {g.icon && <Illust name={g.icon} size={56} />}
              <ul>{g.items.map((x, j) => <li key={j}>{bun(x)}</li>)}</ul>
            </div>
          );
        })}
      </div>
    </Frame>
  );
}

function Branch({ scene, options, caption }: { scene: string; options: { text: string; then: string }[]; caption?: string }) {
  const clock = useClock(10);
  const tt = clock.t % (2 + options.length * 1.6 + 2);
  return (
    <Frame clock={clock} label={plain(`${scene}。${options.map((o) => `${o.text}と、${o.then}`).join("。")}`)} caption={caption} wide>
      <div className="dg-br">
        <div className="scene">
          <Illust name="think" size={40} />
          <p>{bun(scene)}</p>
        </div>
        <ul>
          {options.map((o, i) => {
            const p1 = span(tt, 0.8 + i * 1.6, 1.4 + i * 1.6);
            const p2 = span(tt, 1.4 + i * 1.6, 2.1 + i * 1.6);
            return (
              <li key={i}>
                <span className="line" style={{ transform: `scaleX(${p1})` }} />
                <span className="opt" style={{ opacity: 0.2 + 0.8 * p1 }}>{bun(o.text)}</span>
                <span className="then" style={{ opacity: p2, transform: `translateX(${(1 - p2) * -8}px)` }}>{bun(o.then)}</span>
              </li>
            );
          })}
        </ul>
        <p className="note">どれを えらぶ? どうして? こたえは 1つ では ないよ。</p>
      </div>
    </Frame>
  );
}

/* =========================================================
   2. こくご
   ========================================================= */
/** 短歌・俳句(たて書き)。右から 1句ずつ、1音ずつ ますが 光る。小さい「ゃゅょ」は まえの 字と 1音 */
const SMALL = /[ゃゅょぁぃぅぇぉャュョァィゥェォ]/;
const moras = (s: string) => [...s].reduce<string[]>((o, c) => (SMALL.test(c) && o.length ? [...o.slice(0, -1), o[o.length - 1] + c] : [...o, c]), []);
const KANSUJI = ["", "一", "二", "三", "四", "五", "六", "七", "八", "九"];
function Uta({ ku, caption }: { ku: string[]; caption?: string }) {
  const M = 0.3; // 1音の 時間(秒)
  const ms = ku.map(moras);
  const starts = ms.reduce<number[]>((o, m, i) => [...o, i ? o[i - 1] + ms[i - 1].length * M + 0.45 : 0.3], []);
  const total = starts[starts.length - 1] + ms[ms.length - 1].length * M;
  const clock = useClock(total + 0.6);
  const tt = clock.t % (total + 3);
  const sum = ms.reduce((a, m) => a + m.length, 0);
  return (
    <Frame clock={clock} label={plain(`${ku.join("、")}(${ms.map((m) => m.length).join("・")}、${sum}音{おん})`)} caption={caption} wide>
      <div className="dg-uta">
        {ms.map((m, i) => {
          const lit = tt >= starts[i];
          const done = tt >= starts[i] + m.length * M;
          return (
            <div key={i} className={`uta-ku${lit && !done ? " on" : ""}${done ? " done" : ""}`}>
              <ol className="uta-cells">
                {m.map((c, j) => (
                  <li key={j} className={tt >= starts[i] + j * M ? "lit" : ""}><span>{c}</span></li>
                ))}
              </ol>
              <span className="uta-n" style={{ opacity: done ? 1 : 0.25 }}>{KANSUJI[m.length] ?? m.length}</span>
            </div>
          );
        })}
      </div>
    </Frame>
  );
}

function Chips({ parts, caption }: { parts: { text: string; label?: string; read?: string; hi?: boolean }[]; caption?: string }) {
  const clock = useClock(parts.length * 0.5 + 1);
  const tt = clock.t % (parts.length * 0.5 + 3.5);
  return (
    <Frame clock={clock} label={plain(parts.map((p) => p.text + (p.read ? `(${p.read}と よむ)` : "") + (p.label ? `(${p.label})` : "")).join(" "))} caption={caption} wide>
      <div className="dg-chips">
        {parts.map((x, i) => {
          const p = span(tt, i * 0.5, i * 0.5 + 0.45);
          const q = span(tt, parts.length * 0.5 + 0.2, parts.length * 0.5 + 0.8);
          return (
            <span key={i} className={`chip ${x.hi ? "hi" : ""}`} style={{ opacity: p, transform: `translateY(${(1 - p) * 14}px) scale(${0.85 + 0.15 * p})` }}>
              {x.read && <span className="rd" style={{ opacity: q }}>「{x.read}」と よむ</span>}
              <span className="t">{bun(x.text)}</span>
              {x.label && <span className="lb" style={{ opacity: q }}>{x.label}</span>}
            </span>
          );
        })}
      </div>
    </Frame>
  );
}

const VOWELS = [
  { k: "あ", rx: 15, ry: 14 },
  { k: "い", rx: 19, ry: 4 },
  { k: "う", rx: 7, ry: 7 },
  { k: "え", rx: 16, ry: 8 },
  { k: "お", rx: 11, ry: 13 },
];
function Mouth({ caption }: { caption?: string }) {
  const clock = useClock(0.6);
  const per = 1.3;
  const x = (clock.t / per) % VOWELS.length;
  const i = Math.floor(x);
  const f = span(x - i, 0.65, 1);
  const a = VOWELS[i];
  const b = VOWELS[(i + 1) % VOWELS.length];
  const rx = lerp(a.rx, b.rx, f);
  const ry = lerp(a.ry, b.ry, f);
  return (
    <Frame clock={clock} label="あ は おおきく あける。い は よこに ひく。う は まるく つきだす。え は よこに すこし あける。お は たてに まるく。" caption={caption}>
      <svg {...svgBox(320, 190)}>
        <circle cx={100} cy={95} r={70} fill="#ffe7c9" stroke={INK} strokeWidth={2.5} />
        <circle cx={76} cy={78} r={6} fill={INK} />
        <circle cx={124} cy={78} r={6} fill={INK} />
        <ellipse cx={64} cy={102} rx={9} ry={5} fill="#ffb3a8" opacity={0.7} />
        <ellipse cx={136} cy={102} rx={9} ry={5} fill="#ffb3a8" opacity={0.7} />
        <ellipse cx={100} cy={124} rx={rx} ry={ry} fill="#9c2f3a" stroke={INK} strokeWidth={2.5} />
        <ellipse cx={100} cy={124 + ry * 0.45} rx={rx * 0.55} ry={ry * 0.35} fill="#ff7a85" />
        <text x={245} y={118} textAnchor="middle" fontSize={74} fontWeight={900} className="dg-fill-subj">{a.k}</text>
        {VOWELS.map((v, k) => (
          <text key={v.k} x={196 + k * 24} y={176} textAnchor="middle" fontSize={18} fontWeight={900} fill={k === i ? INK : SOFT}>{v.k}</text>
        ))}
      </svg>
    </Frame>
  );
}

/** かんじの もとに なった え(線でかく) */
const PICT: Record<string, string> = {
  山: "M10 80 L30 40 L42 62 L50 18 L58 62 L70 40 L90 80 Z",
  川: "M28 15 C22 40 32 60 22 88 M50 12 C44 40 56 62 48 90 M72 15 C66 40 76 60 70 88",
  木: "M50 10 L50 92 M50 35 C40 28 28 26 18 30 M50 35 C60 28 72 26 82 30 M50 60 L26 88 M50 60 L74 88 M30 30 C30 10 70 10 70 30",
  日: "M50 50 m-36 0 a36 36 0 1 0 72 0 a36 36 0 1 0 -72 0 M50 50 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M50 4 L50 10 M50 90 L50 96 M4 50 L10 50 M90 50 L96 50",
  月: "M64 10 C30 18 22 70 56 92 C36 70 38 34 64 10 Z",
  人: "M50 14 m-8 0 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0 M50 24 L44 56 L30 90 M44 56 L62 90 M48 34 L70 48",
  口: "M18 40 C30 26 70 26 82 40 C76 70 24 70 18 40 Z M30 46 C42 54 58 54 70 46",
  火: "M50 90 C20 90 18 60 34 42 C34 56 42 58 44 50 C40 34 50 20 56 10 C60 30 82 40 78 64 C76 82 64 90 50 90 Z",
  水: "M50 10 C34 34 26 50 26 64 C26 80 38 90 50 90 C62 90 74 80 74 64 C74 50 66 34 50 10 Z M40 66 C40 74 44 78 50 80",
  田: "M14 20 H86 V84 H14 Z M50 20 V84 M14 52 H86",
};
function Kanji({ chars, caption }: { chars: string[]; caption?: string }) {
  const clock = useClock(3.2);
  const per = 3.6;
  const tt = clock.t % per;
  const draw = span(tt, 0, 1.4);
  const morph = span(tt, 1.7, 2.4);
  return (
    <Frame clock={clock} label={chars.map((c) => `${c}は ものの かたちから できた かんじ`).join("。")} caption={caption} wide>
      <div className="dg-kanji">
        {chars.map((c) => (
          <svg key={c} viewBox="0 0 100 100" width={110} height={110} aria-hidden>
            <rect x={2} y={2} width={96} height={96} rx={18} fill="#fff" stroke="#e8e4da" strokeWidth={2} />
            <path d={PICT[c]} fill="none" className="dg-stroke-subj" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - draw} opacity={1 - morph * 0.85} />
            <text x={50} y={72} textAnchor="middle" fontSize={64} fontWeight={900} fill={INK} opacity={morph} style={{ fontFamily: "serif" }}>{c}</text>
          </svg>
        ))}
      </div>
    </Frame>
  );
}

/* =========================================================
   3. せいかつ: よこだんほどう
   ========================================================= */
function Crossing({ caption }: { caption?: string }) {
  const clock = useClock(3.9);
  const T = 10;
  const tt = clock.t % T;
  // こども(上から みた ず): したの ほどう → うえの ほどう
  const walk1 = span(tt, 0, 1);
  const cross = span(tt, 4.6, 7.4);
  const kidX = 150;
  const kidY = lerp(lerp(206, 176, walk1), 34, cross);
  // くるま: みぎから きて、よこだんほどうの てまえで とまる
  const carIn = span(tt, 0, 2.6);
  const carOut = span(tt, 7.8, 9.6);
  const carX = lerp(lerp(360, 214, carIn), -80, carOut);
  // みる ほうこう
  const look = tt < 1.4 ? 0 : tt < 2.2 ? 1 : tt < 3.0 ? -1 : tt < 3.8 ? 1 : 0;
  const hand = span(tt, 3.8, 4.3) * (1 - span(tt, 7.4, 7.8));
  const say = tt >= 1.4 && tt < 2.2 ? "みぎ" : tt >= 2.2 && tt < 3.0 ? "ひだり" : tt >= 3.0 && tt < 3.8 ? "みぎ" : tt >= 3.8 && tt < 7.4 ? "てを あげて わたる" : tt < 1.4 ? "とまる" : "";
  return (
    <Frame clock={clock} label="よこだんほどうの まえで とまる。みぎ・ひだり・みぎを みる。くるまが とまったのを たしかめて、てを あげて わたる。" caption={caption} wide>
      <svg {...svgBox(360, 240)}>
        <rect x={0} y={0} width={360} height={240} fill="#eef3e6" />
        <rect x={0} y={60} width={360} height={110} fill="#5b6075" />
        <path d="M0 115 H360" stroke="#fff" strokeWidth={3} strokeDasharray="18 14" />
        {Array.from({ length: 6 }, (_, i) => (
          <rect key={i} x={124} y={66 + i * 17.5} width={52} height={10} rx={2} fill="#fff" />
        ))}
        {/* くるま */}
        <g transform={`translate(${carX},${78})`}>
          <rect x={0} y={0} width={66} height={34} rx={10} fill="#ff5a4e" stroke={INK} strokeWidth={2.5} />
          <rect x={10} y={6} width={18} height={22} rx={4} fill="#cfe6ff" stroke={INK} strokeWidth={2} />
          <circle cx={4} cy={9} r={3} fill={SUN} />
          <circle cx={4} cy={25} r={3} fill={SUN} />
        </g>
        {/* こども */}
        <g transform={`translate(${kidX},${kidY})`}>
          {look !== 0 && (
            <path d={look > 0 ? "M14 0 L46 -14 L46 14 Z" : "M-14 0 L-46 -14 L-46 14 Z"} fill={SUN} opacity={0.55} />
          )}
          <circle r={14} fill="#ffe7c9" stroke={INK} strokeWidth={2.5} />
          <path d="M-14 -2 C-12 -14 12 -14 14 -2" fill="#3a2b22" />
          <circle cx={look * 5 - 4} cy={2} r={2} fill={INK} />
          <circle cx={look * 5 + 4} cy={2} r={2} fill={INK} />
          <path d={`M10 6 L${10 + 6 * hand} ${6 - 22 * hand}`} stroke={INK} strokeWidth={4} strokeLinecap="round" />
          {hand > 0.5 && <circle cx={10 + 6 * hand} cy={6 - 22 * hand} r={4} fill="#ffe7c9" stroke={INK} strokeWidth={2} />}
        </g>
        {say && (
          <g transform="translate(250 214)">
            <rect x={-96} y={-18} width={192} height={32} rx={16} fill="#fff" stroke="#e8e4da" strokeWidth={2} />
            <text textAnchor="middle" y={5} fontSize={16} fontWeight={900} fill={INK}>{say}</text>
          </g>
        )}
      </svg>
    </Frame>
  );
}

/* =========================================================
   4. おんがく
   ========================================================= */
function NoteGlyph({ kind, x, y, s }: { kind: string; x: number; y: number; s: number }) {
  const st = { stroke: INK, strokeWidth: 3, strokeLinecap: "round" as const };
  if (kind === "ta")
    return (
      <g transform={`translate(${x},${y}) scale(${s})`}>
        <ellipse cx={-4} cy={18} rx={9} ry={6.5} fill={INK} transform="rotate(-20 -4 18)" />
        <path d="M4 16 V-22" {...st} />
      </g>
    );
  if (kind === "tt")
    return (
      <g transform={`translate(${x},${y}) scale(${s})`}>
        <ellipse cx={-16} cy={18} rx={8} ry={6} fill={INK} transform="rotate(-20 -16 18)" />
        <ellipse cx={12} cy={18} rx={8} ry={6} fill={INK} transform="rotate(-20 12 18)" />
        <path d="M-9 16 V-22 M19 16 V-22" {...st} />
        <path d="M-9 -22 H19" stroke={INK} strokeWidth={7} />
      </g>
    );
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-4 -22 L6 -10 L-4 0 L6 12 C-2 8 -8 14 0 22" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}
const NOTE_NAME: Record<string, string> = { ta: "たん", tt: "たた", un: "うん" };
function Beat({ pattern, bpm = 92, caption }: { pattern: string; bpm?: number; caption?: string }) {
  const toks = pattern.trim().split(/\s+/);
  const n = toks.length;
  const clock = useClock(0);
  const sec = 60 / bpm;
  const total = (n + 1) * sec;
  const tt = clock.t % total;
  const pos = tt / sec; // なんはくめ(小数)
  const cw = 76;
  const W = n * cw + 40;
  const cur = clock.reduced ? -1 : Math.floor(pos);
  return (
    <Frame clock={clock} label={`${toks.map((t) => NOTE_NAME[t] ?? t).join("・")}。1つの ますが 1はく。`} caption={caption}>
      <svg {...svgBox(W, 170)}>
        {toks.map((tk, i) => {
          const on = i === cur;
          const kick = on ? 1 - clamp((pos - i) * 3) : 0;
          return (
            <g key={i}>
              <rect x={20 + i * cw + 4} y={34} width={cw - 8} height={96} rx={14} fill={on ? "var(--mx-subj-soft)" : "#fff"} stroke={on ? "var(--mx-subj)" : "#e8e4da"} strokeWidth={on ? 3 : 2} />
              <circle cx={20 + i * cw + cw / 2} cy={18} r={6 + kick * 4} fill={on ? "var(--mx-subj)" : SOFT} />
              <NoteGlyph kind={tk} x={20 + i * cw + cw / 2} y={78} s={1 + kick * 0.15} />
              <text x={20 + i * cw + cw / 2} y={156} textAnchor="middle" fontSize={17} fontWeight={900} fill={on ? INK : "#8a8ea8"}>{NOTE_NAME[tk] ?? tk}</text>
            </g>
          );
        })}
        {!clock.reduced && pos < n && <rect x={20 + pos * cw - 1.5} y={30} width={3} height={104} rx={1.5} fill="var(--mx-subj)" />}
      </svg>
    </Frame>
  );
}

const KEY_NAMES = ["ド", "レ", "ミ", "ファ", "ソ", "ラ", "シ", "ド2"];
function Keys({ seq, fingers, caption }: { seq: string; fingers?: boolean; caption?: string }) {
  const notes = seq.trim().split(/\s+/).map((s) => KEY_NAMES.indexOf(s));
  const per = 0.62;
  const clock = useClock(0);
  const total = (notes.length + 2) * per;
  const k = Math.floor((clock.t % total) / per);
  const cur = clock.reduced ? -1 : notes[k] ?? -1;
  const kw = 40;
  const W = kw * 8 + 20;
  return (
    <Frame clock={clock} label={`${seq.replace(/ド2/g, "たかい ド")}。${fingers ? "ドに おやゆび(1)、レに ひとさしゆび(2)…ソに こゆび(5)。" : ""}`} caption={caption}>
      <svg {...svgBox(W, 190)}>
        {KEY_NAMES.map((nm, i) => (
          <g key={nm}>
            <rect x={10 + i * kw} y={50} width={kw - 2} height={120} rx={6} fill={i === cur ? "var(--mx-subj)" : "#fff"} stroke={INK} strokeWidth={2} />
            <text x={10 + i * kw + kw / 2 - 1} y={158} textAnchor="middle" fontSize={nm.length > 1 && nm !== "ド2" ? 12 : 15} fontWeight={900} fill={i === cur ? "#fff" : INK}>{nm === "ド2" ? "ド" : nm}</text>
          </g>
        ))}
        {[0, 1, 3, 4, 5].map((i) => (
          <rect key={`b${i}`} x={10 + (i + 1) * kw - 12} y={50} width={22} height={72} rx={4} fill={INK} />
        ))}
        {fingers &&
          [0, 1, 2, 3, 4].map((i) => (
            <g key={`f${i}`}>
              <circle cx={10 + i * kw + kw / 2 - 1} cy={26} r={13} fill={i === cur ? SUN : "#fff"} stroke={INK} strokeWidth={2} />
              <text x={10 + i * kw + kw / 2 - 1} y={32} textAnchor="middle" fontSize={15} fontWeight={900} fill={INK}>{i + 1}</text>
            </g>
          ))}
      </svg>
    </Frame>
  );
}

function Volume({ items, caption }: { items: { label: string; level: number }[]; caption?: string }) {
  const clock = useClock(0.4);
  const cw = 120;
  const W = items.length * cw;
  return (
    <Frame clock={clock} label={items.map((x) => `${x.label}`).join("、")} caption={caption}>
      <svg {...svgBox(W, 170)}>
        {items.map((x, i) => {
          const cx = i * cw + 34;
          const cy = 76;
          return (
            <g key={i}>
              <circle cx={cx} cy={cy} r={6 + x.level * 2} className="dg-fill-subj" />
              {Array.from({ length: x.level }, (_, j) => {
                const ph = (clock.t * 1.4 - j * 0.22) % 1;
                const r = 16 + j * 13 + ph * 6;
                return (
                  <path key={j} d={`M${cx + r * Math.cos(rad(-40))} ${cy + r * Math.sin(rad(-40))} A${r} ${r} 0 0 1 ${cx + r * Math.cos(rad(40))} ${cy + r * Math.sin(rad(40))}`} fill="none" className="dg-stroke-subj" strokeWidth={2 + x.level * 0.8} strokeLinecap="round" opacity={clock.reduced ? 0.8 : 1 - ph * 0.7} />
                );
              })}
              <text x={i * cw + cw / 2} y={156} textAnchor="middle" fontSize={16} fontWeight={900} fill={INK}>{x.label}</text>
            </g>
          );
        })}
      </svg>
    </Frame>
  );
}

/* =========================================================
   5. ずがこうさく
   ========================================================= */
function Mix({ a, b, out, names, caption }: { a: string; b: string; out: string; names: [string, string, string]; caption?: string }) {
  const clock = useClock(3.2);
  const tt = clock.t % 5;
  const m = span(tt, 0.3, 1.6);
  const r = span(tt, 1.6, 2.6);
  // 「あかい セロハン + あおい セロハン = …」のように 長いと 1行に 入らない(npm run kodomo)ので 2行に する
  const long = `${names[0]} + ${names[1]} = ${names[2]}`.length > 16;
  return (
    <Frame clock={clock} label={`${names[0]} と ${names[1]} を まぜると ${names[2]}`} caption={caption}>
      <svg {...svgBox(340, long ? 196 : 170)}>
        <circle cx={lerp(70, 140, m)} cy={76} r={46} fill={a} opacity={0.92} />
        <circle cx={lerp(270, 200, m)} cy={76} r={46} fill={b} opacity={0.92} />
        <circle cx={170} cy={76} r={44 * r} fill={out} stroke="#fff" strokeWidth={4 * r} />
        <text x={lerp(70, 120, m)} y={152} textAnchor="middle" fontSize={16} fontWeight={900} fill={INK} opacity={1 - r}>{names[0]}</text>
        <text x={lerp(270, 220, m)} y={152} textAnchor="middle" fontSize={16} fontWeight={900} fill={INK} opacity={1 - r}>{names[1]}</text>
        {long ? (
          <text x={170} y={150} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK} opacity={r}>
            <tspan x={170}>{`${names[0]} + ${names[1]}`}</tspan>
            <tspan x={170} dy={28}>{`= ${names[2]}`}</tspan>
          </text>
        ) : (
          <text x={170} y={152} textAnchor="middle" fontSize={18} fontWeight={900} fill={INK} opacity={r}>{`${names[0]} + ${names[1]} = ${names[2]}`}</text>
        )}
      </svg>
    </Frame>
  );
}

const HALF_HEART = "M100 46 C90 22 56 20 50 48 C44 76 78 100 100 124";
/** HALF_HEART の上の点(0〜1)。はさみを線に そわせる */
function heartPoint(u: number) {
  const seg = u < 0.4 ? [[100, 46], [90, 22], [56, 20], [50, 48]] : [[50, 48], [44, 76], [78, 100], [100, 124]];
  const k = u < 0.4 ? u / 0.4 : (u - 0.4) / 0.6;
  const m = 1 - k;
  const c = [m * m * m, 3 * m * m * k, 3 * m * k * k, k * k * k];
  return [0, 1].map((d) => seg.reduce((acc, pt, i) => acc + pt[d] * c[i], 0)) as [number, number];
}
function Fold({ caption }: { caption?: string }) {
  const clock = useClock(5.4);
  const tt = clock.t % 6.8;
  const fold = span(tt, 0.3, 1.2);
  const cut = span(tt, 1.4, 2.8);
  const drop = span(tt, 2.9, 3.4);
  const open = span(tt, 3.6, 4.6);
  const mirror = (k: number) => `translate(100 0) scale(${-Math.max(0.001, k)} 1) translate(-100 0)`;
  return (
    <Frame clock={clock} label="おりがみを はんぶんに おって、はんぶんの かたちを きる。ひらくと、おなじ かたちが みぎと ひだりに できる。" caption={caption}>
      <svg {...svgBox(200, 150)}>
        <path d="M100 6 V144" stroke="#e8e4da" strokeWidth={2} strokeDasharray="4 5" />
        {tt < 2.9 ? (
          <>
            <rect x={40} y={14} width={60} height={122} fill={fold > 0.98 ? "#ff8d80" : "#ffb3a8"} stroke={INK} strokeWidth={2} />
            {fold < 0.98 && <rect x={40} y={14} width={60} height={122} fill="#ff9d91" stroke={INK} strokeWidth={2} transform={mirror(1 - 2 * fold)} />}
            <path d={HALF_HEART} fill="none" stroke={INK} strokeWidth={3} strokeDasharray="1" pathLength={1} strokeDashoffset={1 - cut} />
            {cut > 0 && cut < 1 && (() => {
              const [sx, sy] = heartPoint(cut);
              return <IllustAt name="scissors" x={sx - 15} y={sy - 15} size={30} />;
            })()}
          </>
        ) : (
          <>
            <rect x={40} y={14} width={60} height={122} fill="#ffb3a8" opacity={0.5 * (1 - drop)} />
            <path d={`${HALF_HEART} Z`} fill="#ff5a4e" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
            {open > 0 && <path d={`${HALF_HEART} Z`} fill="#ff7a6e" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" transform={mirror(open)} />}
          </>
        )}
      </svg>
    </Frame>
  );
}

/* =========================================================
   6. たいいく: ぼうにんげん
   ========================================================= */
type Pose = { x: number; y: number; rot: number; tor: number; ua1: number; la1: number; ua2: number; la2: number; th1: number; sh1: number; th2: number; sh2: number };
const STAND: Pose = { x: 0, y: 0, rot: 0, tor: 0, ua1: 8, la1: 10, ua2: -6, la2: 10, th1: 4, sh1: 0, th2: -4, sh2: 0 };
const P = (o: Partial<Pose>): Pose => ({ ...STAND, ...o });
const mirror = (p: Pose): Pose => ({ ...p, ua1: p.ua2, la1: p.la2, ua2: p.ua1, la2: p.la1, th1: p.th2, sh1: p.sh2, th2: p.th1, sh2: p.sh1 });

type MotionDef = { dur: number; base: number; keys: [number, Pose][]; ground?: "scroll" | "mat" | "water" | "kenpa"; fade?: boolean; still?: number };

const RUN_A = P({ tor: 14, ua1: -50, la1: 85, ua2: 45, la2: 75, th1: 42, sh1: -35, th2: -30, sh2: -65, y: -3 });
const RUN_B = P({ tor: 14, ua1: 0, la1: 85, ua2: 0, la2: 85, th1: 5, sh1: -95, th2: 12, sh2: -12, y: 2 });
const SKIP_A = P({ th1: 75, sh1: -85, th2: -5, sh2: 0, ua1: -40, la1: 60, ua2: 50, la2: 60, y: -12 });
const SKIP_B = P({ th1: 20, sh1: -15, th2: -2, sh2: 0, ua1: -10, la1: 40, ua2: 10, la2: 40, y: 0 });
const CROUCH = P({ y: 18, tor: 38, ua1: -60, la1: 10, ua2: -55, la2: 10, th1: 68, sh1: -115, th2: 62, sh2: -110 });
const KEN = (x: number, y = 0) => P({ x, y, th1: 2, sh1: 0, th2: 30, sh2: -100, ua1: 25, la1: 30, ua2: -25, la2: 30 });
const PA = (x: number) => P({ x, th1: 18, sh1: 0, th2: -18, sh2: 0, ua1: 30, la1: 20, ua2: -30, la2: 20 });
const CURL = (x: number, rot: number) => P({ x, y: 12, rot, tor: 62, ua1: 60, la1: 70, ua2: 55, la2: 70, th1: 115, sh1: -155, th2: 108, sh2: -150 });

const MOTIONS: Record<Motion, MotionDef> = {
  run: { dur: 0.84, base: 150, ground: "scroll", keys: [[0, RUN_A], [0.25, RUN_B], [0.5, mirror(RUN_A)], [0.75, mirror(RUN_B)], [1, RUN_A]], still: 0 },
  skip: { dur: 1.1, base: 150, ground: "scroll", keys: [[0, SKIP_A], [0.25, SKIP_B], [0.5, mirror(SKIP_A)], [0.75, mirror(SKIP_B)], [1, SKIP_A]], still: 0 },
  jump: {
    dur: 2.6,
    base: 80,
    fade: true,
    still: 0.55,
    keys: [
      [0, STAND],
      [0.2, CROUCH],
      [0.34, P({ y: -6, x: 10, tor: 20, ua1: 150, la1: 0, ua2: 145, la2: 0, th1: -10, sh1: -5, th2: -12, sh2: -5 })],
      [0.52, P({ y: -36, x: 55, tor: 20, ua1: 110, la1: 10, ua2: 105, la2: 10, th1: 55, sh1: -75, th2: 50, sh2: -75 })],
      [0.7, P({ ...CROUCH, x: 100, ua1: 70, la1: 20, ua2: 65, la2: 20 })],
      [0.86, P({ x: 100 })],
      [1, P({ x: 100 })],
    ],
  },
  kenpa: {
    dur: 3.2,
    base: 60,
    ground: "kenpa",
    fade: true,
    still: 0.78,
    keys: [
      [0, KEN(0)],
      [0.12, KEN(25, -16)],
      [0.24, KEN(50)],
      [0.36, KEN(75, -16)],
      [0.48, KEN(100)],
      [0.6, P({ ...PA(125), y: -16, th1: 10, th2: -10 })],
      [0.72, PA(150)],
      [0.9, PA(150)],
      [1, PA(150)],
    ],
  },
  balance: {
    dur: 3,
    base: 150,
    still: 0,
    keys: [
      [0, P({ rot: -2, tor: 80, ua1: 95, la1: 0, ua2: 85, la2: 0, th1: 0, sh1: 0, th2: -85, sh2: 0 })],
      [0.5, P({ rot: 2, tor: 78, ua1: 92, la1: 0, ua2: 82, la2: 0, th1: 0, sh1: 0, th2: -82, sh2: 0 })],
      [1, P({ rot: -2, tor: 80, ua1: 95, la1: 0, ua2: 85, la2: 0, th1: 0, sh1: 0, th2: -85, sh2: 0 })],
    ],
  },
  throw: {
    dur: 2.2,
    base: 90,
    still: 0.5,
    keys: [
      [0, P({ tor: -5, ua1: -30, la1: 40, ua2: 40, la2: 30, th1: -5, th2: 10 })],
      [0.35, P({ x: -4, tor: -20, ua1: -140, la1: -40, ua2: 80, la2: 0, th1: -15, sh1: -10, th2: 30, sh2: 0 })],
      [0.5, P({ x: 8, tor: 25, ua1: 120, la1: 10, ua2: -20, la2: 40, th1: -30, sh1: -40, th2: 30, sh2: -5 })],
      [0.7, P({ x: 10, tor: 30, ua1: 60, la1: 20, ua2: -40, la2: 40, th1: -35, sh1: -60, th2: 25, sh2: 0 })],
      [1, P({ tor: -5, ua1: -30, la1: 40, ua2: 40, la2: 30, th1: -5, th2: 10 })],
    ],
  },
  catch: {
    dur: 2.4,
    base: 110,
    still: 0.75,
    keys: [
      [0, P({ tor: 8, y: 4, ua1: 78, la1: 15, ua2: 72, la2: 15, th1: 18, sh1: -25, th2: -12, sh2: -15 })],
      [0.5, P({ tor: 8, y: 4, ua1: 82, la1: 10, ua2: 76, la2: 10, th1: 18, sh1: -25, th2: -12, sh2: -15 })],
      [0.66, P({ tor: -4, y: 6, ua1: 35, la1: 115, ua2: 30, la2: 115, th1: 18, sh1: -30, th2: -12, sh2: -20 })],
      [0.95, P({ tor: -4, y: 6, ua1: 35, la1: 115, ua2: 30, la2: 115, th1: 18, sh1: -30, th2: -12, sh2: -20 })],
      [1, P({ tor: 8, y: 4, ua1: 78, la1: 15, ua2: 72, la2: 15, th1: 18, sh1: -25, th2: -12, sh2: -15 })],
    ],
  },
  roll: {
    dur: 3.4,
    base: 70,
    ground: "mat",
    fade: true,
    still: 0.42,
    keys: [
      [0, STAND],
      [0.14, P({ y: 20, tor: 75, ua1: 18, la1: 0, ua2: 14, la2: 0, th1: 80, sh1: -140, th2: 75, sh2: -135 })],
      [0.26, CURL(14, 30)],
      [0.58, CURL(90, 330)],
      [0.72, P({ x: 104, rot: 360, y: 18, tor: 40, ua1: 90, la1: 0, ua2: 85, la2: 0, th1: 80, sh1: -140, th2: 75, sh2: -135 })],
      [0.88, P({ x: 110, rot: 360 })],
      [1, P({ x: 110, rot: 360 })],
    ],
  },
  bounce: {
    dur: 0.9,
    base: 150,
    still: 0,
    keys: [
      [0, P({ ua1: 160, la1: 0, ua2: -20, la2: 20 })],
      [0.5, P({ y: 10, ua1: -20, la1: 20, ua2: 160, la2: 0, th1: 28, sh1: -55, th2: 22, sh2: -50, tor: 6 })],
      [1, P({ ua1: 160, la1: 0, ua2: -20, la2: 20 })],
    ],
  },
  bear: {
    dur: 1.2,
    base: 130,
    ground: "scroll",
    still: 0,
    keys: [
      [0, P({ tor: 84, y: 6, ua1: 12, la1: 0, ua2: -12, la2: 0, th1: 16, sh1: -5, th2: -16, sh2: -5 })],
      [0.5, P({ tor: 84, y: 6, ua1: -12, la1: 0, ua2: 12, la2: 0, th1: -16, sh1: -5, th2: 16, sh2: -5 })],
      [1, P({ tor: 84, y: 6, ua1: 12, la1: 0, ua2: -12, la2: 0, th1: 16, sh1: -5, th2: -16, sh2: -5 })],
    ],
  },
  rope: {
    dur: 0.9,
    base: 150,
    still: 0.5,
    keys: [
      [0, P({ ua1: 28, la1: 40, ua2: 22, la2: 40, th1: 10, sh1: -20, th2: 6, sh2: -18, y: 2 })],
      [0.5, P({ ua1: 28, la1: 40, ua2: 22, la2: 40, th1: 4, sh1: -6, th2: 0, sh2: -4, y: -18 })],
      [1, P({ ua1: 28, la1: 40, ua2: 22, la2: 40, th1: 10, sh1: -20, th2: 6, sh2: -18, y: 2 })],
    ],
  },
  float: {
    dur: 3.4,
    base: 110,
    ground: "water",
    fade: true,
    still: 0.4,
    keys: [
      [0, P({ rot: 90, y: -2, ua1: 176, la1: 0, ua2: 178, la2: 0, th1: 0, th2: 2 })],
      [0.5, P({ x: 30, rot: 90, y: 3, ua1: 176, la1: 0, ua2: 178, la2: 0, th1: 0, th2: 2 })],
      [1, P({ x: 60, rot: 90, y: -2, ua1: 176, la1: 0, ua2: 178, la2: 0, th1: 0, th2: 2 })],
    ],
  },
  sing: {
    dur: 3,
    base: 150,
    still: 0.3,
    keys: [
      [0, P({ rot: -1.5, ua1: 25, la1: 70, ua2: 20, la2: 70 })],
      [0.5, P({ rot: 1.5, ua1: 25, la1: 70, ua2: 20, la2: 70 })],
      [1, P({ rot: -1.5, ua1: 25, la1: 70, ua2: 20, la2: 70 })],
    ],
  },
};

function poseAt(def: MotionDef, ph: number): Pose {
  const ks = def.keys;
  let i = 0;
  while (i < ks.length - 2 && ph > ks[i + 1][0]) i++;
  const [a0, A] = ks[i];
  const [b0, B] = ks[i + 1];
  const f = ease((ph - a0) / (b0 - a0 || 1));
  const out = {} as Pose;
  (Object.keys(A) as (keyof Pose)[]).forEach((k) => (out[k] = lerp(A[k], B[k], f)));
  return out;
}

const GY = 162;
function Stick({ p, base, ground }: { p: Pose; base: number; ground?: boolean }) {
  const hx = base + p.x;
  const hy = GY - 44 + p.y;
  const v = (a: number, l: number, x: number, y: number) => [x + l * Math.sin(rad(a)), y + l * Math.cos(rad(a))] as const;
  const S = v(180 - p.tor, 34, hx, hy);
  const Hd = v(180 - p.tor, 47, hx, hy);
  const limb = (a: number, b: number, l1: number, l2: number, o: readonly [number, number]) => {
    const e = v(a, l1, o[0], o[1]);
    return [o, e, v(a + b, l2, e[0], e[1])] as const;
  };
  const parts = {
    a2: limb(p.ua2, p.la2, 18, 17, S),
    l2: limb(p.th2, p.sh2, 22, 22, [hx, hy]),
    l1: limb(p.th1, p.sh1, 22, 22, [hx, hy]),
    a1: limb(p.ua1, p.la1, 18, 17, S),
  };
  // 体の まんなかを じくに まわす(まえころがり・うく など)
  const [cx, cy] = v(180 - p.tor, 17, hx, hy);
  const c = Math.cos(rad(p.rot));
  const sn = Math.sin(rad(p.rot));
  const R = (q: readonly [number, number]) => [cx + (q[0] - cx) * c - (q[1] - cy) * sn, cy + (q[0] - cx) * sn + (q[1] - cy) * c] as const;
  const all = [...parts.a2, ...parts.l2, ...parts.l1, ...parts.a1].map(R);
  const head = R(Hd);
  // ground: いちばん したの ところを ゆかに つける
  const low = Math.max(...all.map((q) => q[1]), head[1] + 11);
  const dy = ground ? GY - 3 - low : 0;
  const path = (pts: readonly (readonly [number, number])[]) => "M" + pts.map((q) => { const r = R(q); return `${r[0]} ${r[1] + dy}`; }).join(" L");
  const hip = R([hx, hy]);
  const sh = R(S);
  const face = rad(p.tor + p.rot);
  return (
    <g>
      <path d={path(parts.a2)} className="dg-limb far" />
      <path d={path(parts.l2)} className="dg-limb far" />
      <path d={`M${hip[0]} ${hip[1] + dy} L${sh[0]} ${sh[1] + dy}`} className="dg-limb body" />
      <path d={path(parts.l1)} className="dg-limb" />
      <path d={path(parts.a1)} className="dg-limb" />
      <circle cx={head[0]} cy={head[1] + dy} r={11} fill="#ffe7c9" stroke={INK} strokeWidth={2.5} />
      <circle cx={head[0] + 5 * Math.cos(face)} cy={head[1] + dy - 1 + 5 * Math.sin(face)} r={1.8} fill={INK} />
    </g>
  );
}

/** 手の いち(ボールや なわを かくため) */
function handOf(p: Pose, base: number, side: 1 | 2) {
  const hx = base + p.x;
  const hy = GY - 44 + p.y;
  const sx = hx + 34 * Math.sin(rad(p.tor));
  const sy = hy - 34 * Math.cos(rad(p.tor));
  const ua = side === 1 ? p.ua1 : p.ua2;
  const la = side === 1 ? p.la1 : p.la2;
  const ex = sx + 18 * Math.sin(rad(ua));
  const ey = sy + 18 * Math.cos(rad(ua));
  return [ex + 17 * Math.sin(rad(ua + la)), ey + 17 * Math.cos(rad(ua + la))] as const;
}

const MOTION_LABEL: Record<Motion, string> = {
  run: "うでを まえと うしろに ふって、ももを あげて はしる",
  skip: "かたあしで 2かいずつ はずんで すすむ スキップ",
  jump: "ひざを まげて、うでを ふりあげて、りょうあしで ふみきって とぶ。ひざを まげて ちゃくち",
  kenpa: "かたあしで ケン、ケン、りょうあしで パー",
  balance: "かたあしで たって、からだを まえに たおす ひこうきバランス",
  throw: "うでを うしろに ひいて、はんたいの あしを まえに ふみだして なげる",
  catch: "りょうてを まえに だして ボールを むかえ、むねに だきこむ",
  roll: "あごを ひいて おへそを みながら、まるく なって まえに ころがる",
  bounce: "はくに あわせて ひざで はずむ",
  bear: "てと あしを ゆかに ついて、くまの ように あるく",
  rope: "てくびで なわを まわし、つまさきで かるく とぶ",
  float: "ちからを ぬいて、からだを まっすぐ のばすと うく",
  sing: "せなかを のばして、かおを あげて うたう",
};

function Move({ motion, points, caption }: { motion: Motion; points?: string[]; caption?: string }) {
  const def = MOTIONS[motion];
  const clock = useClock((def.still ?? 0) * def.dur);
  const ph = (clock.t % def.dur) / def.dur;
  const p = poseAt(def, ph);
  const fade = def.fade ? clamp(ph / 0.06) * clamp((1 - ph) / 0.06) : 1;
  const scroll = def.ground === "scroll" ? (clock.t * 90) % 40 : 0;
  // ボール・なわ
  let prop: ReactNode = null;
  if (motion === "throw") {
    const [bx, by] = handOf(p, def.base, 1);
    if (ph < 0.5) prop = <circle cx={bx} cy={by} r={7} fill="#ff5a4e" stroke={INK} strokeWidth={2} />;
    else {
      const q = (ph - 0.5) / 0.5;
      prop = <circle cx={bx + q * 200} cy={by - 60 * Math.sin(q * Math.PI) + q * 40} r={7} fill="#ff5a4e" stroke={INK} strokeWidth={2} />;
    }
  } else if (motion === "catch") {
    const [hx, hy] = handOf(p, def.base, 1);
    const q = clamp(ph / 0.6);
    const bx = ph < 0.6 ? lerp(330, hx + 4, q) : hx + 4;
    const by = ph < 0.6 ? lerp(70, hy, q) - 50 * Math.sin(q * Math.PI) : hy;
    prop = ph > 0.97 ? null : <circle cx={bx} cy={by} r={8} fill="#ff5a4e" stroke={INK} strokeWidth={2} />;
  } else if (motion === "rope") {
    const [hx, hy] = handOf(p, def.base, 1);
    const a = ph * Math.PI * 2; // 0: あたまの うえ、π: あしの した
    const cx = def.base + 8;
    const cy = GY - 58 + p.y * 0.5;
    const at = (k: number, s2 = 1) => [cx + 40 * s2 * Math.sin(k), cy - 62 * s2 * Math.cos(k)] as const;
    const [px, py] = at(a);
    const [qx, qy] = at(a - 0.7, 1.12);
    prop = (
      <g>
        <ellipse cx={cx} cy={cy} rx={40} ry={62} fill="none" stroke="#a8641f" strokeWidth={1.5} strokeDasharray="3 6" opacity={0.35} />
        <path d={`M${hx} ${hy} Q${qx} ${qy} ${px} ${py}`} fill="none" stroke="#a8641f" strokeWidth={3.5} strokeLinecap="round" />
      </g>
    );
  } else if (motion === "sing") {
    const k = (clock.t * 0.6) % 1;
    prop = (
      <g opacity={1 - k}>
        <IllustAt name="note" x={def.base + 30 + k * 30} y={40 - k * 30} size={28} />
      </g>
    );
  } else if (motion === "balance") {
    prop = <circle cx={def.base + 110} cy={GY - 2} r={5} fill={SUN} stroke={INK} strokeWidth={2} />;
  }
  const W = 300;
  return (
    <Frame clock={clock} label={plain(MOTION_LABEL[motion] + (points ? "。" + points.join("。") : ""))} caption={caption} wide={!!points}>
      <div className={points ? "dg-move" : undefined}>
        <svg {...svgBox(W, 200)}>
          {def.ground === "water" ? (
            <>
              <rect x={0} y={100} width={W} height={100} fill="#cfe9ff" />
              <path d={`M0 ${100} ${Array.from({ length: 16 }, (_, i) => `Q${i * 20 + 10 - ((clock.t * 20) % 20)} ${95} ${i * 20 + 20 - ((clock.t * 20) % 20)} 100`).join(" ")}`} fill="none" stroke="#5c8dff" strokeWidth={2.5} />
            </>
          ) : (
            <path d={`M0 ${GY + 0.5} H${W}`} stroke={INK} strokeWidth={2.5} />
          )}
          {def.ground === "scroll" && Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${i * 40 - scroll} ${GY + 10} h16`} stroke={SOFT} strokeWidth={3} strokeLinecap="round" />)}
          {def.ground === "mat" && <rect x={40} y={GY - 8} width={220} height={8} rx={3} fill="#9db8ff" />}
          {def.ground === "kenpa" && (
            <g>
              {[0, 50, 100].map((x, i) => (
                <g key={i}>
                  <circle cx={def.base + x + 2} cy={GY + 2} rx={16} r={14} fill="none" stroke="#ff5a4e" strokeWidth={2.5} />
                  <text x={def.base + x + 2} y={GY + 30} textAnchor="middle" fontSize={13} fontWeight={900} fill={INK}>ケン</text>
                </g>
              ))}
              {[138, 166].map((x) => (
                <circle key={x} cx={def.base + x} cy={GY + 2} r={13} fill="none" stroke="#ff5a4e" strokeWidth={2.5} />
              ))}
              <text x={def.base + 152} y={GY + 30} textAnchor="middle" fontSize={13} fontWeight={900} fill={INK}>パー</text>
            </g>
          )}
          {motion === "float" && <circle cx={def.base + p.x + 54} cy={92 - ((clock.t * 30) % 30)} r={3} fill="#fff" stroke="#5c8dff" strokeWidth={1.5} />}
          <g opacity={fade}>
            <Stick p={p} base={def.base} ground={def.ground === "mat"} />
            {prop}
          </g>
        </svg>
        {points && (
          <ul className="dg-points">
            {points.map((x, i) => (
              <li key={i} className={!clock.reduced && Math.floor(clock.t / 2) % points.length === i ? "on" : ""}>
                {bun(x)}
              </li>
            ))}
          </ul>
        )}
      </div>
    </Frame>
  );
}

/* =========================================================
   7. どうとく: こころの おもさ
   ========================================================= */
function HeartShape({ x, y, s, fill }: { x: number; y: number; s: number; fill: string }) {
  return <path d="M0 10 C-14 -6 -34 6 -22 22 L0 44 L22 22 C34 6 14 -6 0 10 Z" transform={`translate(${x},${y}) scale(${s})`} fill={fill} stroke={INK} strokeWidth={2.5 / s} strokeLinejoin="round" />;
}
/** 図の 下の ことば。左右の はばに 入らない ときは ことばの 切れ目(空白)で 2〜3行に する(npm run kodomo で はみ出しを 見つけた) */
function WrapText({ x, y, text, max = 8, size = 14 }: { x: number; y: number; text: string; max?: number; size?: number }) {
  const rows: string[] = [];
  for (const w of text.split(" ")) {
    const last = rows[rows.length - 1];
    if (last !== undefined && (last + " " + w).length <= max) rows[rows.length - 1] = last + " " + w;
    else rows.push(w);
  }
  const lh = size + 4;
  return (
    <text x={x} y={y - (lh * (rows.length - 1)) / 2} textAnchor="middle" fontSize={size} fontWeight={900} fill={INK}>
      {rows.map((r, i) => (
        <tspan key={i} x={x} dy={i ? lh : 0}>{r}</tspan>
      ))}
    </text>
  );
}

function Heart({ before, act, after, caption }: { before: string; act: string; after: string; caption?: string }) {
  const clock = useClock(4.2);
  const tt = clock.t % 6;
  const arrow = span(tt, 1.4, 2.4);
  const up = span(tt, 2.4, 3.4);
  const bob = Math.sin(clock.t * 2.4) * 3;
  return (
    <Frame clock={clock} label={plain(`${before}。${act}と、${after}`)} caption={caption} wide>
      <svg {...svgBox(360, 214)}>
        <g>
          <HeartShape x={66} y={86 + Math.abs(bob)} s={1.25} fill="#9aa0bd" />
          <path d="M46 156 h40 M52 150 h28" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          <WrapText x={66} y={188} text={before} />
        </g>
        <g opacity={0.25 + 0.75 * arrow}>
          <path d={`M120 110 H${120 + 110 * arrow}`} stroke="var(--mx-subj)" strokeWidth={5} strokeLinecap="round" />
          {arrow > 0.9 && <path d="M222 100 L232 110 L222 120" fill="none" stroke="var(--mx-subj)" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />}
          <text x={176} y={92} textAnchor="middle" fontSize={15} fontWeight={900} className="dg-fill-subj-deep">{act}</text>
        </g>
        <g opacity={0.2 + 0.8 * up}>
          <HeartShape x={292} y={86 - 22 * up + bob} s={1.25} fill={SUN} />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M${270 + i * 22} ${66 - 22 * up} l0 -8`} stroke={SUN} strokeWidth={3} strokeLinecap="round" opacity={up} transform={`rotate(${(i - 1) * 25} ${270 + i * 22} ${80 - 22 * up})`} />
          ))}
          <WrapText x={292} y={188} text={after} />
        </g>
      </svg>
    </Frame>
  );
}

/* ========================================================= */
function Frame0({ caption, points, children }: { caption?: string; points?: string[]; children: ReactNode }) {
  return (
    <figure className="dg-frame0">
      {children}
      {points && (
        <ul className="dg-frame0-pts">
          {points.map((x) => <li key={x}>{bun(x)}</li>)}
        </ul>
      )}
      {caption && <figcaption className="mn-cap">{bun(caption)}</figcaption>}
    </figure>
  );
}

export default function Diagram({ d, caption }: { d: D; caption?: string }) {
  switch (d.k) {
    case "steps": return <Steps items={d.items} caption={caption} />;
    case "flow": return <Flow items={d.items} arrows={d.arrows} caption={caption} />;
    case "cycle": return <Cycle items={d.items} center={d.center} caption={caption} />;
    // 絵の ない timeline は 中が からの ぼうに なる(12/16 子ども役レビュー「ピンクの はこだけ」)。順番の 図(steps)で 出す
    case "timeline": return d.items.some((x) => x.icon) ? <Timeline items={d.items} caption={caption} /> : <Steps items={d.items} caption={caption} />;
    case "list": return <List items={d.items} caption={caption} />;
    case "kinds": return <Kinds groups={d.groups} caption={caption} />;
    case "compare": return <Compare a={d.a} b={d.b} good={d.good} caption={caption} />;
    case "e": return <E id={d.id} caption={caption} />;
    case "branch": return <Branch scene={d.scene} options={d.options} caption={caption} />;
    case "uta": return <Uta ku={d.ku} caption={caption} />;
    case "chips": return <Chips parts={d.parts} caption={caption} />;
    case "mouth": return <Mouth caption={caption} />;
    case "kanji": return <Kanji chars={d.chars} caption={caption} />;
    case "crossing": return <Crossing caption={caption} />;
    case "beat": return <Beat pattern={d.pattern} bpm={d.bpm} caption={caption} />;
    case "keys": return <Keys seq={d.seq} fingers={d.fingers} caption={caption} />;
    case "volume": return <Volume items={d.items} caption={caption} />;
    case "mix": return <Mix a={d.a} b={d.b} out={d.out} names={d.names} caption={caption} />;
    case "fold": return <Fold caption={caption} />;
    case "move":
      // きほんの うごきは 指導資料に あわせた Mover / Runner で 描く(体育スレッド)
      if (d.motion === "run") return <Frame0 caption={caption} points={d.points}><Runner label={d.points ? plain(d.points.join("。")) : "はしる"} /></Frame0>;
      if (MOVER_MOTIONS.includes(d.motion)) return <Frame0 caption={caption} points={d.points}><Mover motion={d.motion as MoverMotion} /></Frame0>;
      return <Move motion={d.motion} points={d.points} caption={caption} />;
    case "heart": return <Heart before={d.before} act={d.act} after={d.after} caption={caption} />;
  }
}
