"use client";

import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import "./michi-world.css";
import { AREAS, routeOf, type Area, type Item, type Sozai } from "./michi-world-sozai";

/*
 * みちの ワールドマップ(2026-12-19 たか「スーファミの ワールドマップを 現代風に」。設計メモ: https://claude.ai/artifact/KtEQBUTRaLmjva5PvQ84gK)
 * UnitPath(丸の ならび)は さわらず、うしろに 地図を しく。丸の 位置を はかって、
 * - ふりかえりの 丸 1つ ごとに 1つの 島。島の おわりに 大きな 木(ゴールの 目印)、島と 島は 橋で つなぐ
 * - 島は 8つの エリア(はらっぱ → もり → たんぼと かわ → やま → みずうみ → まち → ゆきやま → ほしの おか)に 分かれ、
 *   地面・小物・どうぶつが かわる(2026-12-19 たか「200こ くらい。テーマの エリアで 進んでる感、レアや キャラで 面白さ」。設計メモ 6)
 * - 丸の 外がわの あき地に ジオラマの 小物(public/manabi/map/area、Gemini の シートから 切り出し。一覧は michi-world-sozai.ts)
 * - どうぶつ と めずらしい もの は 押すと はねる だけ。決まった 島の 決まった 場所に 出る(くじ・ガチャに しない)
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
/** ふりかえりの 丸が まだ ない 先の ほうの 島の 大きさ(丸の 数) */
const ISL_ROWS = 18;
/**
 * 小物は ばらばらに 置かず、ジオラマを 作る 人の ように「まとまり」で 置く(2026-12-19 たか「デザイナーが 調整したかの ように」)。
 * [大きさ, はば, 足もとの ずれ x, y]。1つめが 中心。入らない なかまは 落とす(中心が 入らなければ まとまりごと 置かない)。
 * どの 小物を 使うかは エリアの 箱から きまった ばらつきで えらぶ
 */
/** 小物の 大きさの 倍率(2026-12-19 たか「建物とか もっと 大きくても いい」) */
const BIG = 1.4;
const KITS: ["L" | "S", number, number, number][][] = [
  [["L", 62, 0, 0], ["S", 38, -32, -12], ["S", 30, 28, 6]],
  [["L", 58, 0, 0], ["S", 34, 34, -20]],
  [["S", 44, 0, 0], ["S", 32, -28, 8]],
  [["L", 56, 0, 0]],
  [["S", 40, 0, 0], ["S", 30, 26, -8], ["S", 28, -24, 10]],
  [["L", 54, 0, 0], ["L", 42, 32, -20]],
  [["S", 46, 0, 0]],
];
/** 島の おわりの 大きな 木(ゴールの 目印)。どの エリアでも 同じ 目印に して、「ここで ひとくぎり」が わかる ように */
const MARK: Sozai = ["11", 0.992, 0.96];
const markSrc = "/manabi/map/diorama/11.webp";
const srcOf = (area: string, id: string) => `/manabi/map/area/${area}/${id}.webp`;
/** 0〜1 の きまった ばらつき(同じ 島は いつも 同じ 置き方) */
const rnd = (i: number) => (((i + 1) * 2654435761) >>> 0) / 4294967296;
type Box = { l: number; r: number; t: number; b: number };
const hit = (a: Box, b: Box) => a.l < b.r && b.l < a.r && a.t < b.b && b.t < a.b;
/** 小物の 場所(足もとの 中心 x,y と はば)→ ぶつかりを 見る 箱(影と 上の はしは 少し 重なって よい) */
const boxOf = (asp: number, x: number, y: number, w: number): Box => ({ l: x - w * 0.42, r: x + w * 0.42, t: y - w * asp * 0.8, b: y + 4 });

type Deco = { x: number; y: number; w: number; src: string; asp: number; foot: number; pet?: "rare" | "chara" };
type Sign = { x: number; y: number; name: string };
type Isl = { top: number; h: number; fog: 0 | 1 | 2; tex: string; deco: Deco[]; sign?: Sign };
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

function measure(root: HTMLElement, route: readonly Area[]): Map | null {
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
  // ふりかえりの 丸は 進んだ 所の 近くにしか ないので、さいごの ふりかえりより 先は 丸 ISL_ROWS こ ごとに 区切る
  const lastFuri = rows.map((r) => r.furi).lastIndexOf(true);
  rows.forEach((r, i) => {
    groups[groups.length - 1].push(r);
    if ((r.furi && ++nf % FURI_PER_ISL === 0) || (i > lastFuri && groups[groups.length - 1].length >= ISL_ROWS)) groups.push([]);
  });
  if (groups[groups.length - 1].length === 0) groups.pop();
  // さいごの 島が 小さすぎたら 前の 島に まぜる
  if (groups.length > 1 && groups[groups.length - 1].length < 8) groups[groups.length - 2].push(...(groups.pop() ?? []));
  // 島を エリアに 分ける: みちの 長さに あわせて、はらっぱ から ほしの おか まで ぜんぶ 通る ように
  const areaOf = groups.map((_, gi) => Math.min(route.length - 1, Math.floor((gi * route.length) / groups.length)));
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
      // いまの カードの まわりは 飾らない(カードより 先に 飾りを 押して 遊ばない ように)
      if (r.goal) r.li.querySelectorAll(".up-card").forEach((e) => obs.push(pad(e.getBoundingClientRect(), 44)));
      if (r.goal) obs.push({ l: r.cx < W / 2 ? r.nl - 70 : r.nr, r: r.cx < W / 2 ? r.nl : r.nr + 70, t: r.cy - 60, b: r.cy + 40 });
    });
    const inside = (bx: Box) => bx.l > 14 && bx.r < W - 14 && bx.t > top + 12 && bx.b < bottom - 8;
    const free = (bx: Box, room = 0) => inside(bx) && !obs.some((o) => hit(o, { l: bx.l - room, r: bx.r + room, t: bx.t - room, b: bx.b + room }));
    const area = route[areaOf[gi]];
    const ia = gi - areaOf.indexOf(areaOf[gi]);
    const deco: Deco[] = [];
    const put = (z: Sozai | Item, src: string, x: number, y: number, w: number, pet?: Deco["pet"]) => {
      deco.push({ x, y, w, src, asp: z[1], foot: z[2], pet });
      obs.push(boxOf(z[1], x, y, w));
    };
    // エリアの はじめの 島に、エリアの 名前の 木の かんばん(島の 上の はし。丸・ふだから はなして、単元の 題に 見えない ように)
    let sign: Sign | undefined;
    if (ia === 0) {
      const sw = area.name.length * 15 + 30;
      search: for (let y = top + 14; y < top + 260; y += 8)
        for (const x of [36 + sw / 2, W - 36 - sw / 2, W / 2]) {
          const bx = { l: x - sw / 2, r: x + sw / 2, t: y, b: y + 46 };
          if (!free(bx, 28)) continue;
          sign = { x, y, name: area.name };
          obs.push(bx);
          break search;
        }
    }
    // 島の おわりに ゴールの 大きな 木(島の 下の ほうの あき地で、さいごの 丸に いちばん 近い 所)
    if (gi < groups.length - 1) {
      let best: [number, number, number, number] | null = null;
      for (const w of [100, 88, 76]) {
        for (let y = bottom - 14; y > bottom - 300; y -= 8)
          for (let x = 14 + w / 2; x < W - 14 - w / 2; x += 8) {
            if (!free(boxOf(MARK[1], x, y, w), 6)) continue;
            const dd = Math.hypot(x - last.cx, (y - last.cy) * 1.4) - w;
            if (!best || dd < best[0]) best = [dd, x, y, w];
          }
        if (best) break;
      }
      if (best) put(MARK, markSrc, best[1], best[2], best[3]);
    }
    // あき地(14px の 目で しらべ、きまった ばらつきの 順に)
    const cand: [number, number, number][] = [];
    for (let y = top + 40; y < bottom - 10; y += 14) for (let x = 20; x < W - 20; x += 14) cand.push([rnd(gi * 7919 + x * 31 + y) * 0.7 + (1 - Math.abs(x - W / 2) / (W / 2)) * 0.3, x, y]);
    cand.sort((p, q) => p[0] - q[0]);
    // どうぶつ 2ひき と めずらしい もの(エリアの 2つめ・3つめの 島に 1つ)。いつも 同じ 島の 同じ 場所(くじに しない。2026-12-14 の きまり)
    const pets: [Sozai, number, "rare" | "chara"][] = [0, 1].map((j) => [area.chara[(ia * 2 + j) % area.chara.length], 40 * BIG, "chara"]);
    if (ia > 0) pets.unshift([area.rare[(ia - 1) % area.rare.length], 42 * BIG, "rare"]);
    for (const [z, w, pet] of pets) {
      const at = cand.find(([, x, y]) => free(boxOf(z[1], x, y, w), 12));
      if (at) put(z, srcOf(area.key, z[0]), at[1], at[2], w, pet);
    }
    // まとまりを 置く。あき地を 残す(つめこむと 落ち着かない)。島の はしに 寄せて、道の まわりは あける
    const want = Math.round(((bottom - top) * W) / 26000);
    const near = (it: Item, y: number) => deco.some((d) => d.src === srcOf(area.key, it[0]) && Math.abs(d.y - y) < 700);
    const pick = (size: "L" | "S", seed: number, y: number) => {
      // 同じ 小物が 1画面に 2つ 出ると 型押しに 見えるので、上下 700px に ない ものを えらぶ。
      // その 大きさが 出つくしたら もう 一方の 大きさから、それでも なければ 島で いちばん 少ない ものを
      const same = area.items.filter((it) => it[3] === size);
      const other = area.items.filter((it) => it[3] !== size);
      for (const list of [same, other]) {
        const s0 = Math.floor(rnd(seed) * list.length);
        for (let t = 0; t < list.length; t++) {
          const it = list[(s0 + t) % list.length];
          if (!near(it, y)) return it;
        }
      }
      const used = (it: Item) => deco.filter((d) => d.src === srcOf(area.key, it[0])).length;
      return [...area.items].sort((p, q) => used(p) - used(q))[0];
    };
    let placed = 0;
    for (const [, x0, y0] of cand) {
      if (placed >= want) break;
      const kit = KITS[k % KITS.length];
      // なかまは 島の 内がわへ ひろげる(外へ はみ出て 落ちない ように)
      const flip = x0 < W / 2 ? 1 : -1;
      const sc = (0.8 + rnd(k * 3 + 1) * 0.35) * BIG;
      const c0 = pick(kit[0][0], k * 13 + gi, y0);
      const w0 = kit[0][1] * sc;
      if (!free(boxOf(c0[1], x0, y0, w0), 20)) continue;
      put(c0, srcOf(area.key, c0[0]), x0, y0, w0);
      kit.slice(1).forEach(([size, w, dx, dy], j) => {
        const x = x0 + dx * flip * sc;
        const y = y0 + dy * sc;
        const c = pick(size, k * 13 + gi + j * 101 + 7, y);
        if (free(boxOf(c[1], x, y, w * sc))) put(c, srcOf(area.key, c[0]), x, y, w * sc);
      });
      k++;
      placed++;
    }
    // 奥(上)から 手前(下)へ 重ねる
    deco.sort((p, q) => p.y - q.y);
    isl.push({ top, h: bottom - top, fog: goalIsl < 0 || gi <= goalIsl ? 0 : gi === goalIsl + 1 ? 1 : 2, tex: area.tex, deco, sign });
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

const TEX = [...new Set(AREAS.map((a) => a.tex))];

/** 押すと ぴょんと はねる(もう一度 押しても はじめから) */
function hop(e: MouseEvent<HTMLButtonElement>) {
  const el = e.currentTarget;
  el.classList.remove("hop");
  void el.offsetWidth;
  el.classList.add("hop");
}

export default function MichiWorld({ road, children }: { road: string; children: ReactNode }) {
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
      raf = requestAnimationFrame(() => setMap(measure(el, routeOf(road))));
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
  }, [road]);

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
              {TEX.map((t) => (
                <pattern key={t} id={`mw-tex-${t}`} patternUnits="userSpaceOnUse" width="300" height="300">
                  <image href={t === "kusa" ? "/manabi/map/diorama/kusa.webp" : `/manabi/map/area/tex-${t}.webp`} width="300" height="300" />
                </pattern>
              ))}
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
                  <path d={d} fill={`url(#mw-tex-${s.tex})`} stroke="rgba(255,255,255,0.45)" strokeWidth={2} />
                </svg>
                {s.deco.map(
                  (d, j) =>
                    !d.pet && (
                      // eslint-disable-next-line @next/next/no-img-element -- 小さな 飾りを たくさん 置く。next/image の 包みは 位置計算の じゃま
                      <img key={j} className="mw-deco" src={d.src} alt="" loading="lazy" decoding="async" style={{ left: d.x - d.w / 2, top: d.y - s.top - d.w * d.asp * d.foot, width: d.w, height: d.w * d.asp }} />
                    ),
                )}
                {s.fog > 0 && <span className="mw-fog" />}
                {s.sign && (
                  <span className="mw-sign" style={{ left: s.sign.x, top: s.sign.y - s.top }}>
                    {s.sign.name}
                  </span>
                )}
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
      {map && (
        // どうぶつ と めずらしい もの は 丸・ふだを よけて 置いて あるので、押せる ように みちの 上に 重ねる(押すと ぴょんと 動く だけ)
        <div className="mw-pets" aria-hidden="true">
          {map.isl.flatMap((s, i) =>
            s.deco.map(
              (d, j) =>
                d.pet && (
                  <button key={`${i}-${j}`} type="button" tabIndex={-1} className={`mw-pet ${d.pet} fog${s.fog}`} onClick={hop} style={{ left: d.x - d.w / 2, top: d.y - d.w * d.asp * d.foot, width: d.w, height: d.w * d.asp }}>
                    {/* eslint-disable-next-line @next/next/no-img-element -- 小さな 飾り */}
                    <img src={d.src} alt="" loading="lazy" decoding="async" />
                  </button>
                ),
            ),
          )}
        </div>
      )}
      {np && (
        // eslint-disable-next-line @next/next/no-img-element -- 位置を 動かす ので ふつうの img
        <img className={`mw-noppy${walk ? " from" : ""}`} src="/manabi/nakama/noppy-e.webp" alt="" aria-hidden="true" style={{ left: np.x - 24, top: np.y + 30 }} />
      )}
    </div>
  );
}
