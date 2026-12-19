"use client";

import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import "./michi-world.css";
import { CHIKEI, type Zone } from "./michi-world-chikei";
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
export { meander } from "./michi-world-chikei";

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
/** エリアの 境目の 見せ方(2026-12-19 たか「切り替わりは いろんな パターン」): なだらかに かわる・川・段(崖と 階段)・波うつ へり・石がき(門) */
type Edge = { k: "blend" | "river" | "cliff" | "wave" | "wall"; x: number; seed: number };
/** 地形(たか「地形が ワンパターン」): 川(道に 橋)・池・丘(一段 高い)・ちがう 地面 */
type Feat = { k: "river"; y: number; x: number; seed: number } | { k: "patch"; x: number; y: number; w: number; h: number; seed: number; tex?: string } | { k: Zone["kind"]; x: number; y: number; w: number; h: number; seed: number; side: -1 | 1 };
type Sec = { y0: number; y1: number; fog: 0 | 1 | 2; tex: string; deco: Deco[]; sign?: Sign; edge?: Edge; feats: Feat[] };
type Pt = { x: number; y: number };
type Map = { w: number; h: number; secs: Sec[]; noppy?: Pt; goalAt: number };

const KEY = "mw-noppy";
const EDGES: Edge["k"][] = ["river", "blend", "cliff", "wave", "wall"];
/** 水の 色(エリアの 地面に あわせる) */
const WATER: Record<string, string> = { yuki: "#cfe6f0", dokutsu: "#6f8aa3", uchu: "#7c7bb8", yoru: "#8597c9", denshi: "#8fdde6", kaitei: "#86c3d3", sabaku: "#8fcfd3" };
const water = (tex: string) => WATER[tex] ?? "#9ccfe0";
/** 地面の 中の ちがう 所(はたけの 土・すな など) */
const ACCENT: Record<string, string> = { kusa: "tsuchi", koke: "kusa", shiba: "michi", jungle: "koke", iwa: "kusa", suna: "kusa", yuki: "iwa", yoru: "uchu", tsuchi: "kusa", michi: "shiba", dokutsu: "iwa", sabaku: "tsuchi", kaitei: "suna", uchu: "yoru", ishi: "kusa", minato: "michi", mirai: "shiba", denshi: "uchu" };

/** ふちを ゆらした まるい かたち(池・丘・ちがう 地面) */
function blob(x: number, y: number, w: number, h: number, seed: number) {
  const pts: string[] = [];
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2;
    const r = 1 + 0.08 * Math.sin(a * 3 + seed) + 0.05 * Math.sin(a * 5 + seed * 1.7);
    pts.push(`${(x + w / 2 + (w / 2) * r * Math.cos(a)).toFixed(1)} ${(y + h / 2 + (h / 2) * r * Math.sin(a)).toFixed(1)}`);
  }
  return `M${pts.join(" L")}Z`;
}
/** よこに 波うつ 線(y の まわりを ゆれる)。左から 右 */
function waveLine(W: number, y: number, amp: number, seed: number, rev = false) {
  const xs: number[] = [];
  for (let x = -10; x <= W + 10; x += 12) xs.push(x);
  if (rev) xs.reverse();
  return xs.map((x) => `${x} ${(y + amp * Math.sin(x / 37 + seed) + (amp / 2) * Math.sin(x / 13 + seed * 2.1)).toFixed(1)}`).join(" L");
}
/** 川の 帯(y を 中心に はば 2*hw) */
const riverPath = (W: number, y: number, hw: number, seed: number) => `M${waveLine(W, y - hw, 4, seed)} L${waveLine(W, y + hw, 4, seed + 1.3, true)}Z`;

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
  const secs: Sec[] = [];
  let k = 0;
  // 区切りの 線: まえの 区切りの さいごの 丸と、この 区切りの はじめの 丸の あいだ(道は まえの 丸から まっすぐ 下りて いる 所)
  const bnd = groups.map((g, gi) => (gi === 0 ? 0 : (() => { const pl = groups[gi - 1][groups[gi - 1].length - 1]; return pl.cy + (g[0].cy - pl.cy) * 0.45; })()));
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
    const rnd2 = (n: number) => rnd(gi * 977 + n * 131);
    // エリアが かわる 所の 見せ方。となりあう 境目が 同じに ならない ように 順に かえる
    let edge: Edge | undefined;
    if (gi > 0 && areaOf[gi] !== areaOf[gi - 1]) {
      const pl = groups[gi - 1][groups[gi - 1].length - 1];
      edge = { k: EDGES[(areaOf[gi] + Math.floor(rnd2(1) * 2)) % EDGES.length], x: pl.cx, seed: gi * 1.9 };
      if (edge.k !== "blend") obs.push({ l: 0, r: W, t: bnd[gi] - 30, b: bnd[gi] + 30 });
    }
    const feats: Feat[] = [];
    // 地形(先に 決めて ある。道は これを よけて いる): 川は 道が まっすぐ わたる 所、湖・丘・森・岩は 道の よこ
    const g0 = rows.indexOf(first);
    const core: Box[] = [];
    g.forEach((q) => q.li.querySelectorAll(".up-node, .up-tag, .up-card, .up-bamen-card").forEach((e) => core.push(pad(e.getBoundingClientRect(), 4))));
    for (const rv of CHIKEI.rivers) {
      const r = rows[rv];
      const nx = rows[rv + 1];
      if (rv < g0 || rv + 1 >= g0 + g.length || !nx) continue;
      const y = r.cy + (nx.cy - r.cy) * 0.47;
      const band = { l: 0, r: W, t: y - 24, b: y + 24 };
      if (core.some((o) => hit(o, band))) continue;
      feats.push({ k: "river", y, x: r.cx, seed: rv * 0.7 });
      obs.push(band);
    }
    for (const z of CHIKEI.zones) {
      if (z.k0 < g0 || z.k0 >= g0 + g.length) continue;
      const zr = rows.slice(z.k0, Math.min(z.k1 + 1, g0 + g.length));
      if (zr.length < 2) continue;
      const t0 = zr[0].cy - 40;
      const t1 = zr[zr.length - 1].cy + 40;
      const l = z.side < 0 ? -30 : Math.max(...zr.map((q) => q.nr)) + 22;
      const r = z.side < 0 ? Math.min(...zr.map((q) => q.nl)) - 22 : W + 30;
      if (r - l < 110) continue;
      // 丘・岩場は 長すぎると 崖の ふちだけが 線に 見えるので、まるい 小山の 大きさに おさえる
      const hh = z.kind === "hill" || z.kind === "iwa" ? Math.min(t1 - t0, 230) : t1 - t0;
      feats.push({ k: z.kind, x: l, y: t0 + (t1 - t0 - hh) / 2, w: r - l, h: hh, seed: z.seed, side: z.side });
      // 湖には 小物を 置かない。森は あとで 木を つめる。丘・岩の 上には のって よい
      if (z.kind === "lake") obs.push({ l, r, t: t0, b: t1 });
    }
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
    // 森: 地形の 中に 大きい 小物を つめて 置く(木立・家なみ)
    for (const f of feats) {
      if (f.k !== "mori") continue;
      const Ls = area.items.filter((it) => it[3] === "L");
      // 同じ 物が ならばない ように 順に 回す
      const s0 = Math.floor(rnd(gi * 31) * Ls.length);
      let n = 0;
      for (let y = f.y + 50; y < f.y + f.h - 6; y += 34)
        for (let x = f.x + 30 + ((y / 34) % 2) * 22; x < f.x + f.w - 20; x += 44) {
          const it = Ls[(s0 + n) % Ls.length];
          const ww = (46 + rnd(n * 5 + gi) * 14) * BIG * 0.8;
          if (it && x > 18 && x < W - 18 && free(boxOf(it[1], x, y, ww * 0.6))) {
            put(it, srcOf(area.key, it[0]), x, y, ww);
            n++;
          }
        }
    }
    for (let j = 0; j < 2; j++) {
      const w = 120 + rnd2(10 + j) * 110;
      const h = 60 + rnd2(12 + j) * 60;
      const y = top + rnd2(14 + j) * Math.max(10, bottom - top - h);
      const x = rnd2(16 + j) < 0.5 ? -20 + rnd2(18 + j) * 60 : W - w + 20 - rnd2(18 + j) * 60;
      feats.push({ k: "patch", x, y, w, h, seed: gi * 3.7 + j, tex: ACCENT[area.tex] ?? "tsuchi" });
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
    // 丘・ちがう 地面は 奥に、川・池は その 上に
    const ord = (f: Feat) => (f.k === "patch" ? 0 : f.k === "river" ? 2 : 1);
    feats.sort((p, q) => ord(p) - ord(q));
    secs.push({ y0: bnd[gi], y1: bnd[gi + 1] ?? root.scrollHeight, fog: goalIsl < 0 || gi <= goalIsl ? 0 : gi === goalIsl + 1 ? 1 : 2, tex: area.tex, deco, sign, edge, feats });
  });
  const g = rows.find((r) => r.goal);
  const goalAt = g ? rows.indexOf(g) : -1;
  // のっぴーは いまの 丸の 外がわ(ふだの 反対)に 立つ
  const noppy = g ? { x: g.cx < W / 2 ? Math.max(30, g.nl - 22) : Math.min(W - 30, g.nr + 22), y: g.cy + 6 } : undefined;
  return { w: W, h: root.scrollHeight, secs, noppy, goalAt };
}

const TEX = [...new Set(["iwa", "koke", ...AREAS.flatMap((a) => [a.tex, ACCENT[a.tex] ?? "tsuchi"])])];
/** 上に のばす ぶん(前の エリアに かさねて 境目を 見せる) */
const OVER = 140;

/** 道が 川を わたる 所の 橋(板) */
function Bridge({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 25} y={y - 30} width={50} height={60} rx={5} fill="#8c6440" opacity={0.35} transform="translate(3 5)" />
      <rect x={x - 25} y={y - 30} width={50} height={60} rx={5} fill="#b48a5c" />
      {[...Array(7)].map((_, j) => (
        <rect key={j} x={x - 25} y={y - 30 + j * 8.6 + 6.5} width={50} height={2} fill="#8c6440" />
      ))}
      <rect x={x - 28} y={y - 32} width={5} height={64} rx={2} fill="#7a5534" />
      <rect x={x + 23} y={y - 32} width={5} height={64} rx={2} fill="#7a5534" />
    </g>
  );
}

/** 一段 高い 地面(丘・岩場): 影 → 崖の 面 → 上の 地面 */
function Raised({ d, fill }: { d: string; fill: string }) {
  return (
    <g>
      <path d={d} fill="rgba(40, 30, 20, 0.2)" transform="translate(3 22)" />
      <path d={d} fill="#a87d52" transform="translate(0 16)" />
      <path d={d} fill="url(#mw-gake)" transform="translate(0 16)" opacity={0.9} />
      <path d={d} fill={fill} />
      {/* 白い ふちの 線は 道に 見えるので 引かない(子ども役レビュー) */}
      <path d={d} fill="rgba(255,255,255,0.2)" />
    </g>
  );
}

/** 区切り 1つ ぶんの 地面: 地面 → 境目 → 地形(湖・丘・森・岩・川) → 小物 → きり */
function Section({ s, w, i }: { s: Sec; w: number; i: number }) {
  const e = s.edge;
  const up = e ? OVER : 0;
  const h = s.y1 - s.y0 + up + 40;
  const Y = (y: number) => y - s.y0 + up;
  const fill = `url(#mw-tex-${s.tex})`;
  const wa = water(s.tex);
  return (
    <div className={`mw-sec fog${s.fog}`} style={{ top: s.y0 - up, height: h }}>
      <svg className="mw-land" width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
        {e?.k === "blend" && (
          <>
            <mask id={`mw-m-${i}`}>
              <rect x={0} y={0} width={w} height={OVER + 40} fill="url(#mw-fade)" />
              <rect x={0} y={OVER + 40} width={w} height={h} fill="#fff" />
            </mask>
            <rect x={0} y={0} width={w} height={h} fill={fill} mask={`url(#mw-m-${i})`} />
          </>
        )}
        {e?.k === "wave" && (
          <>
            <path d={`M${waveLine(w, up, 14, e.seed)} L${w + 10} ${h} L-10 ${h}Z`} fill="rgba(60, 50, 30, 0.18)" transform="translate(0 5)" />
            <path d={`M${waveLine(w, up, 14, e.seed)} L${w + 10} ${h} L-10 ${h}Z`} fill={fill} />
          </>
        )}
        {e?.k === "cliff" && (
          <>
            {/* まえの エリアが 一段 高い。崖の 面と、道の 所に 階段 */}
            <rect x={0} y={up} width={w} height={h - up} fill={fill} />
            <path d={`M${waveLine(w, up - 8, 3, e.seed)} L${waveLine(w, up + 18, 5, e.seed + 2, true)}Z`} fill="#a87d52" />
            <path d={`M${waveLine(w, up - 8, 3, e.seed)} L${waveLine(w, up + 18, 5, e.seed + 2, true)}Z`} fill="url(#mw-gake)" />
            <path d={`M${waveLine(w, up + 18, 5, e.seed + 2)} L${waveLine(w, up + 30, 5, e.seed + 2, true)}Z`} fill="rgba(40, 30, 20, 0.16)" />
            {[0, 1, 2, 3].map((j) => (
              <rect key={j} x={e.x - 24} y={up - 10 + j * 8} width={48} height={8} rx={2} fill={j % 2 ? "#cdbb97" : "#ddcca8"} />
            ))}
          </>
        )}
        {e?.k === "river" && (
          <>
            <rect x={0} y={up} width={w} height={h - up} fill={fill} />
            <path d={riverPath(w, up, 24, e.seed)} fill="rgba(255,255,255,0.5)" transform="translate(0 -3)" />
            <path d={riverPath(w, up, 22, e.seed)} fill={wa} />
            <path d={riverPath(w, up + 6, 4, e.seed + 3)} fill="rgba(255,255,255,0.35)" />
            <Bridge x={e.x} y={up} />
          </>
        )}
        {e?.k === "wall" && (
          <>
            <rect x={0} y={up} width={w} height={h - up} fill={fill} />
            {/* 石がき: 道の 所だけ あけて 門の はしら */}
            {[
              [-10, e.x - 30],
              [e.x + 30, w + 10],
            ].map(([l, r], j) => (
              <g key={j}>
                <rect x={l} y={up - 6} width={r - l} height={20} fill="rgba(40,30,20,0.18)" transform="translate(2 6)" />
                <rect x={l} y={up - 6} width={r - l} height={20} rx={4} fill="#b9b2a2" />
                <rect x={l} y={up - 6} width={r - l} height={20} rx={4} fill="url(#mw-tex-iwa)" opacity={0.7} />
                <rect x={l} y={up - 6} width={r - l} height={5} rx={2} fill="rgba(255,255,255,0.45)" />
              </g>
            ))}
            {[e.x - 36, e.x + 26].map((x) => (
              <rect key={x} x={x} y={up - 22} width={10} height={36} rx={3} fill="#9c917c" stroke="rgba(60,50,30,0.3)" />
            ))}
          </>
        )}
        {!e && <rect x={0} y={0} width={w} height={h} fill={fill} />}
        {s.feats.map((f, j) => {
          if (f.k === "river")
            return (
              <g key={j}>
                <path d={riverPath(w, Y(f.y), 20, f.seed)} fill="rgba(255,255,255,0.5)" transform="translate(0 -3)" />
                <path d={riverPath(w, Y(f.y), 18, f.seed)} fill={wa} />
                <path d={riverPath(w, Y(f.y) + 5, 3, f.seed + 3)} fill="rgba(255,255,255,0.35)" />
                <Bridge x={f.x} y={Y(f.y)} />
              </g>
            );
          const d = blob(f.x, Y(f.y), f.w, f.h, f.seed);
          if (f.k === "patch") return <path key={j} d={d} fill={`url(#mw-tex-${f.tex})`} opacity={0.75} />;
          if (f.k === "hill") return <Raised key={j} d={d} fill={fill} />;
          if (f.k === "iwa") return <Raised key={j} d={d} fill="url(#mw-tex-iwa)" />;
          if (f.k === "mori") return <path key={j} d={d} fill="url(#mw-tex-koke)" opacity={0.85} />;
          return (
            <g key={j}>
              <path d={blob(f.x - 6, Y(f.y) - 5, f.w + 12, f.h + 12, f.seed)} fill="rgba(255,255,255,0.5)" />
              <path d={d} fill={wa} />
              <path d={blob(f.x + f.w * 0.25, Y(f.y) + f.h * 0.25, f.w * 0.3, f.h * 0.16, f.seed + 1)} fill="rgba(255,255,255,0.35)" />
            </g>
          );
        })}
      </svg>
      {s.deco.map(
        (d, j) =>
          !d.pet && (
            // eslint-disable-next-line @next/next/no-img-element -- 小さな 飾りを たくさん 置く。next/image の 包みは 位置計算の じゃま
            <img key={j} className="mw-deco" src={d.src} alt="" loading="lazy" decoding="async" style={{ left: d.x - d.w / 2, top: Y(d.y) - d.w * d.asp * d.foot, width: d.w, height: d.w * d.asp }} />
          ),
      )}
      {s.fog > 0 && <span className="mw-fog" style={{ top: up }} />}
      {s.sign && (
        <span className="mw-sign" style={{ left: s.sign.x, top: Y(s.sign.y) }}>
          {s.sign.name}
        </span>
      )}
    </div>
  );
}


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
              <pattern id="mw-gake" patternUnits="userSpaceOnUse" width="249" height="64">
                <image href="/manabi/map/diorama/gake.webp" width="249" height="64" preserveAspectRatio="none" />
              </pattern>
              <linearGradient id="mw-fade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#fff" stopOpacity="0" />
                <stop offset="1" stopColor="#fff" stopOpacity="1" />
              </linearGradient>
            </defs>
          </svg>
          {map.secs.map((s, i) => (
            <Section key={i} s={s} w={map.w} i={i} />
          ))}
        </div>
      )}
      <div ref={body} className="mw-body">
        {children}
      </div>
      {map && (
        // どうぶつ と めずらしい もの は 丸・ふだを よけて 置いて あるので、押せる ように みちの 上に 重ねる(押すと ぴょんと 動く だけ)
        <div className="mw-pets" aria-hidden="true">
          {map.secs.flatMap((s, i) =>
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
