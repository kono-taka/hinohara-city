"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import "./michi-world.css";

/*
 * みちの ワールドマップ(2026-12-19 たか「スーファミの ワールドマップを 現代風に」。設計メモ: https://claude.ai/artifact/KtEQBUTRaLmjva5PvQ84gK)
 * UnitPath(丸の ならび)は さわらず、うしろに 地図を しく。丸の 位置を はかって、
 * - ふりかえりの 丸 2つ ごとに 1つの 島(丸 10こ ほど)。島の おわりに 大きな 木(ゴールの 目印)、島と 島は 橋で つなぐ
 * - 丸の 外がわの あき地に ジオラマの 小物(public/manabi/map/diorama、Gemini で 1まいの シートから 切り出し)
 * - いま やる 丸に のっぴーが 立つ。単元を おえて もどると、まえの 丸から 歩いて くる
 * - つぎの 島から 先は きりで うっすら(鍵では ない。丸は どれも 押せる)
 * 地図は 飾りで なく みちの 場所。学びの 成果は 変えない ので、ごほうびや 鍵には しない(設計メモ 2)。
 */

/** ふりかえりの 丸 1つ ごとに 島を 区切る(なぞ 4つ。こまの 丸を 入れて 15〜20こ) */
/**
 * みちの まがり方(丸の よこの ずれ px)。左右 かわりばんこの ジグザグは 単調(2026-12-19 たか)なので、
 * 大きく まがる・まっすぐ つづく・ゆるく もどる を まぜた 16この くりかえし。390px でも 丸と ふだが はみ出ない ±80 まで
 */
const MEANDER = [0, -40, -75, -80, -60, -20, 30, 70, 80, 80, 55, 10, -30, -30, 0, 45];
export const meander = (k: number) => MEANDER[k % MEANDER.length];

const FURI_PER_ISL = 1;
/** 小物(番号は シートの 並び): 01 木 02 もみの木 03 しげみ 05 花 06 おか 08 立てふだ 09 はたけ 10 いえ 11 大きな木(島の ゴール)。値は 高さ÷はば */
const ASPECT: Record<string, number> = { "01": 1.234, "02": 1.517, "03": 0.763, "05": 0.674, "06": 0.572, "08": 1.345, "09": 0.639, "10": 0.894, "11": 0.992 };
/** 画像の 下の はしから 足もとまで(写真の 影の ぶん) */
const FOOT = 0.96;
/**
 * 小物は ばらばらに 置かず、ジオラマを 作る 人の ように「まとまり」で 置く(2026-12-19 たか「デザイナーが 調整したかの ように」)。
 * [番号, はば, 足もとの ずれ x, y]。1つめが 中心。入らない なかまは 落とす(中心が 入らなければ まとまりごと 置かない)
 */
const KITS: [string, number, number, number][][] = [
  [["01", 60, 0, 0], ["02", 42, -28, -14], ["03", 30, 26, 6]], // 木立
  [["09", 64, 0, 0], ["10", 48, 34, -26]], // はたけと いえ
  [["06", 68, 0, 0], ["05", 30, -30, 10]], // おか
  [["02", 46, 0, 0], ["02", 32, 22, 10]], // もみの林
  [["05", 36, 0, 0], ["03", 28, 26, -4]], // 花と しげみ
  [["01", 48, 0, 0]], // 1本の 木
  [["10", 50, 0, 0], ["08", 26, -32, 4], ["03", 26, 28, 6]], // いえと 立てふだ
];
const MARK = "11";
const src = (n: string) => `/manabi/map/diorama/${n}.webp`;
/** 0〜1 の きまった ばらつき(同じ 島は いつも 同じ 置き方) */
const rnd = (i: number) => (((i + 1) * 2654435761) >>> 0) / 4294967296;
type Box = { l: number; r: number; t: number; b: number };
const hit = (a: Box, b: Box) => a.l < b.r && b.l < a.r && a.t < b.b && b.t < a.b;
/** 小物の 場所(足もとの 中心 x,y と はば)→ ぶつかりを 見る 箱(影と 上の はしは 少し 重なって よい) */
const boxOf = (n: string, x: number, y: number, w: number): Box => ({ l: x - w * 0.42, r: x + w * 0.42, t: y - w * ASPECT[n] * 0.8, b: y + 4 });

type Deco = { x: number; y: number; w: number; n: string };
type Isl = { top: number; h: number; fog: 0 | 1 | 2; deco: Deco[] };
type Bridge = { x: number; top: number; h: number };
type Pt = { x: number; y: number };
type Map = { w: number; h: number; isl: Isl[]; bridges: Bridge[]; noppy?: Pt; goalAt: number };

const KEY = "mw-noppy";
const CLIFF = 24;

/** 島の ふち: 角は まるく、へりは すこし ゆらす(手で つくった ジオラマの 板の ように) */
function shape(w: number, h: number, seed: number) {
  const pts: string[] = [];
  const wob = (t: number, a: number) => a * Math.sin(t / 70 + seed) + (a / 2) * Math.sin(t / 29 + seed * 2.3);
  const R = 44;
  const arc = (cx: number, cy: number, a0: number) => {
    for (let i = 0; i <= 6; i++) {
      const a = a0 + (i / 6) * (Math.PI / 2);
      pts.push(`${(cx + R * Math.cos(a)).toFixed(1)} ${(cy + R * Math.sin(a)).toFixed(1)}`);
    }
  };
  arc(R, R, Math.PI);
  for (let x = R + 14; x < w - R; x += 14) pts.push(`${x} ${wob(x, 2.5).toFixed(1)}`);
  arc(w - R, R, -Math.PI / 2);
  for (let y = R + 14; y < h - R; y += 14) pts.push(`${(w + wob(y, 5) - 5).toFixed(1)} ${y}`);
  arc(w - R, h - R, 0);
  for (let x = w - R - 14; x > R; x -= 14) pts.push(`${x} ${(h + wob(x + 99, 2.5)).toFixed(1)}`);
  arc(R, h - R, Math.PI / 2);
  for (let y = h - R - 14; y > R; y -= 14) pts.push(`${(5 + wob(y + 51, 5)).toFixed(1)} ${y}`);
  return `M${pts.join(" L")}Z`;
}

function measure(root: HTMLElement): Map | null {
  const lis = [...root.querySelectorAll<HTMLLIElement>(".up-path > li")];
  // 「とけた」「まだ」の 一覧に 切りかえて みちが かくれて いる ときは 地図も 出さない
  if (lis.length === 0 || !lis[0].offsetParent) return null;
  const base = root.getBoundingClientRect();
  const W = root.clientWidth;
  const rel = (r: DOMRect) => ({ l: r.left - base.left, r: r.right - base.left, t: r.top - base.top, b: r.bottom - base.top });
  type Row = { li: HTMLLIElement; furi: boolean; goal: boolean; tag: boolean; cx: number; cy: number; nl: number; nr: number; top: number; bottom: number };
  const rows: Row[] = lis.map((li) => {
    const n = li.querySelector(".up-node, .up-bamen-card");
    const nr = rel((n ?? li).getBoundingClientRect());
    const lr = rel(li.getBoundingClientRect());
    return { li, furi: li.classList.contains("up-furi"), goal: li.classList.contains("goal"), tag: !!li.querySelector(".up-tag, .up-card"), cx: (nr.l + nr.r) / 2, cy: (nr.t + nr.b) / 2, nl: nr.l, nr: nr.r, top: lr.t, bottom: lr.b };
  });
  // 島に 分ける
  const groups: Row[][] = [[]];
  let nf = 0;
  for (const r of rows) {
    groups[groups.length - 1].push(r);
    if (r.furi && ++nf % FURI_PER_ISL === 0) groups.push([]);
  }
  if (groups[groups.length - 1].length === 0) groups.pop();
  const goalIsl = groups.findIndex((g) => g.some((r) => r.goal));
  const isl: Isl[] = [];
  const bridges: Bridge[] = [];
  let k = 0;
  groups.forEach((g, gi) => {
    const first = g[0];
    const last = g[g.length - 1];
    const top = gi === 0 ? Math.max(0, first.top - 8) : first.cy - 52;
    // 島の おわりが いまの 丸なら、その 下の カードまで 島に のせる
    const bottom = gi === groups.length - 1 || last.goal ? last.bottom + 10 : last.cy + 46;
    // よけるもの: 丸・ふだ・カード・道(丸と 丸を つなぐ 線)・のっぴー・島の そと
    const obs: Box[] = [];
    const pad = (r: DOMRect, p: number): Box => { const q = rel(r); return { l: q.l - p, r: q.r + p, t: q.t - p, b: q.b + p }; };
    g.forEach((r, ri) => {
      r.li.querySelectorAll(".up-node, .up-tag, .up-card, .up-bamen-card").forEach((e) => obs.push(pad(e.getBoundingClientRect(), 10)));
      const nx = g[ri + 1] ?? groups[gi + 1]?.[0];
      // 道: 丸から まっすぐ 下 → つぎの 丸の 上で よこへ まがる
      obs.push({ l: r.cx - 22, r: r.cx + 22, t: r.cy, b: nx ? nx.top + 20 : r.bottom });
      if (nx) obs.push({ l: Math.min(r.cx, nx.cx) - 22, r: Math.max(r.cx, nx.cx) + 22, t: nx.top, b: nx.top + 44 });
      if (r.goal) obs.push({ l: r.cx < W / 2 ? r.nl - 70 : r.nr, r: r.cx < W / 2 ? r.nl : r.nr + 70, t: r.cy - 60, b: r.cy + 40 });
    });
    const inside = (bx: Box) => bx.l > 14 && bx.r < W - 14 && bx.t > top + 12 && bx.b < bottom - 8;
    const free = (bx: Box, room = 0) => inside(bx) && !obs.some((o) => hit(o, { l: bx.l - room, r: bx.r + room, t: bx.t - room, b: bx.b + room }));
    const deco: Deco[] = [];
    const put = (n: string, x: number, y: number, w: number) => {
      deco.push({ n, x, y, w });
      obs.push(boxOf(n, x, y, w));
    };
    // 島の おわりに ゴールの 大きな 木(島の 下の ほうの あき地で、さいごの 丸に いちばん 近い 所)
    if (gi < groups.length - 1) {
      let best: [number, number, number, number] | null = null;
      for (const w of [100, 88, 76]) {
        for (let y = bottom - 14; y > bottom - 300; y -= 8)
          for (let x = 14 + w / 2; x < W - 14 - w / 2; x += 8) {
            if (!free(boxOf(MARK, x, y, w), 6)) continue;
            const dd = Math.hypot(x - last.cx, (y - last.cy) * 1.4) - w;
            if (!best || dd < best[0]) best = [dd, x, y, w];
          }
        if (best) break;
      }
      if (best) put(MARK, best[1], best[2], best[3]);
    }
    // あき地を さがして まとまりを 置く(14px の 目で しらべ、きまった ばらつきの 順に)
    const cand: [number, number, number][] = [];
    for (let y = top + 40; y < bottom - 10; y += 14) for (let x = 20; x < W - 20; x += 14) cand.push([rnd(gi * 7919 + x * 31 + y) * 0.7 + (1 - Math.abs(x - W / 2) / (W / 2)) * 0.3, x, y]);
    cand.sort((p, q) => p[0] - q[0]);
    // あき地を 残す(つめこむと 落ち着かない)。島の はしに 寄せて、道の まわりは あける
    const want = Math.round(((bottom - top) * W) / 26000);
    let placed = 0;
    for (const [, x0, y0] of cand) {
      if (placed >= want) break;
      const kit = KITS[k % KITS.length];
      // なかまは 島の 内がわへ ひろげる(外へ はみ出て 落ちない ように)
      const flip = x0 < W / 2 ? 1 : -1;
      const [n0, w0] = kit[0];
      const sc = 0.8 + rnd(k * 3 + 1) * 0.35;
      if (!free(boxOf(n0, x0, y0, w0 * sc), 20)) continue;
      // 同じ 小物が 近くに ならぶと 型押しに 見えるので、上下 240px に 同じ 中心が あれば つぎの まとまりへ
      if (deco.some((d) => d.n === n0 && Math.abs(d.y - y0) < 240)) { k++; continue; }
      put(n0, x0, y0, w0 * sc);
      for (const [n, w, dx, dy] of kit.slice(1)) {
        const x = x0 + dx * flip * sc;
        const y = y0 + dy * sc;
        if (free(boxOf(n, x, y, w * sc))) put(n, x, y, w * sc);
      }
      k++;
      placed++;
    }
    // 奥(上)から 手前(下)へ 重ねる
    deco.sort((p, q) => p.y - q.y);
    isl.push({ top, h: bottom - top, fog: goalIsl < 0 || gi <= goalIsl ? 0 : gi === goalIsl + 1 ? 1 : 2, deco });
    if (gi > 0) {
      const prev = groups[gi - 1][groups[gi - 1].length - 1];
      const pb = isl[gi - 1].top + isl[gi - 1].h;
      bridges.push({ x: prev.cx, top: pb - 14, h: top - pb + 28 });
    }
  });
  const g = rows.find((r) => r.goal);
  const goalAt = g ? rows.indexOf(g) : -1;
  // のっぴーは いまの 丸の 外がわ(ふだの 反対)に 立つ
  const noppy = g ? { x: g.cx < W / 2 ? Math.max(30, g.nl - 22) : Math.min(W - 30, g.nr + 22), y: g.cy + 6 } : undefined;
  return { w: W, h: root.scrollHeight, isl, bridges, noppy, goalAt };
}

export default function MichiWorld({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<Map | null>(null);
  const [walk, setWalk] = useState<Pt | null>(null);

  useLayoutEffect(() => {
    const el = root.current;
    const b = body.current;
    if (!el || !b) return;
    let raf = 0;
    const run = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setMap(measure(el)));
    };
    run();
    const ro = new ResizeObserver(run);
    ro.observe(b);
    // 進みぐあい(丸の class)が かわったら はかり直す。地図の 層は 見ない(じぶんの 変化で ループしない)
    const mo = new MutationObserver(run);
    mo.observe(b, { subtree: true, childList: true, attributes: true, attributeFilter: ["class", "hidden"] });
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      mo.disconnect();
    };
  }, []);

  // のっぴーが 歩く: まえに 見た ときの 丸より 先に 進んで いたら、そこから 歩いて くる
  const goalAt = map?.goalAt ?? -1;
  useEffect(() => {
    if (goalAt < 0 || !root.current) return;
    let prev: { at: number; x: number; y: number } | null = null;
    try {
      prev = JSON.parse(sessionStorage.getItem(KEY) ?? "null");
    } catch {
      /* なくても 立つだけ */
    }
    const now = map?.noppy;
    if (now) {
      try {
        sessionStorage.setItem(KEY, JSON.stringify({ at: goalAt, ...now }));
      } catch {
        /* のこせなくても よい */
      }
    }
    if (!prev || prev.at >= goalAt || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setWalk({ x: prev.x, y: prev.y });
    const t = window.setTimeout(() => setWalk(null), 450);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- 丸が かわった ときだけ 歩く
  }, [goalAt]);

  const np = walk ?? map?.noppy;
  return (
    <div ref={root} className={`mw${map ? " on" : ""}`}>
      {map && (
        <div className="mw-bg" aria-hidden="true">
          <svg className="mw-defs" width="0" height="0">
            <defs>
              <pattern id="mw-kusa" patternUnits="userSpaceOnUse" width="300" height="300">
                <image href="/manabi/map/diorama/kusa.webp" width="300" height="300" />
              </pattern>
            </defs>
          </svg>
          {map.isl.map((s, i) => {
            const w = map.w - 12;
            const d = shape(w, s.h, i * 1.7 + 0.4);
            return (
              <div key={i} className={`mw-isl fog${s.fog}`} style={{ top: s.top, height: s.h }}>
                <svg className="mw-land" width={w} height={s.h + CLIFF + 14} viewBox={`0 0 ${w} ${s.h + CLIFF + 14}`}>
                  {/* 崖の 生地は 島の 下の はしで 1だん ぶんが そろう ように、島ごとに ずらす */}
                  <defs>
                    <pattern id={`mw-gake-${i}`} patternUnits="userSpaceOnUse" y={s.h % 64} width="249" height="64">
                      <image href="/manabi/map/diorama/gake.webp" width="249" height="64" preserveAspectRatio="none" />
                    </pattern>
                  </defs>
                  <path d={d} transform={`translate(0 ${CLIFF + 12})`} fill="rgba(30, 60, 80, 0.16)" />
                  <g transform={`translate(0 ${CLIFF})`}>
                    <path d={d} fill="#a87d52" />
                    <path d={d} fill={`url(#mw-gake-${i})`} />
                  </g>
                  <path d={d} fill="#c3d9a0" />
                  <path d={d} fill="url(#mw-kusa)" stroke="rgba(255,255,255,0.45)" strokeWidth={2} />
                </svg>
                {s.deco.map((d, j) => (
                  // eslint-disable-next-line @next/next/no-img-element -- 小さな 飾りを たくさん 置く。next/image の 包みは 位置計算の じゃま
                  <img key={j} className="mw-deco" src={src(d.n)} alt="" loading="lazy" decoding="async" style={{ left: d.x - d.w / 2, top: d.y - s.top - d.w * ASPECT[d.n] * FOOT, width: d.w, height: d.w * ASPECT[d.n] }} />
                ))}
                {s.fog > 0 && <span className="mw-fog" />}
              </div>
            );
          })}
          {map.bridges.map((b, i) => (
            <span key={`b${i}`} className="mw-bridge" style={{ left: b.x - 17, top: b.top, height: b.h }} />
          ))}
        </div>
      )}
      <div ref={body} className="mw-body">
        {children}
      </div>
      {np && (
        // eslint-disable-next-line @next/next/no-img-element -- 位置を 動かす ので ふつうの img
        <img className={`mw-noppy${walk ? " from" : ""}`} src="/manabi/nakama/noppy-e.webp" alt="" aria-hidden="true" style={{ left: np.x - 24, top: np.y + 30 }} />
      )}
    </div>
  );
}
