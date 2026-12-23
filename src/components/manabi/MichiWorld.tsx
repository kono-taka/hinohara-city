"use client";

import { useLeave } from "@/lib/manabi/kirikae";
import { bun, plain, ruby } from "./bun";
import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { flushSync } from "react-dom";
import "./michi-world.css";
import { CHIKEI, meander, roadX, type Zone } from "./michi-world-chikei";
import { AREAS, commonItems, DOUGU, douguSrc, routeOf, termRouteOf, type Area, type Item, type Sozai } from "./michi-world-sozai";
import { FUSEN, GATES, UGOKU, type Shirushi, type Ugoki } from "./michi-world-shikake";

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

/** 丸の よこの ずれ(k 番目の 丸)。地図が 丸の 高さを はかった あとは、道の 線(roadX)の その 高さの 所 */
const SwayCtx = createContext<(k: number) => number>(meander);
export const useMeander = () => useContext(SwayCtx);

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
/** 1画面の 量(設計メモ 12/20): たて WIN px の 窓に WIN_MAX こ まで、まとまりは たて STEP px ごと。
 * 小物は 丸(80px)より 大きく して、丸と ちがう 層の 物と 見せる(たか 12/20「デュオリンゴは ◯より 大きい ことで 差別化。小さいと 不具合っぽい」) */
const WIN = 700;
const WIN_MAX = 3;
const STEP = 260;
const srcOf = (area: string, id: string) => `/manabi/map/area/${area}/${id}.webp`;
/** 0〜1 の きまった ばらつき(同じ 島は いつも 同じ 置き方) */
const rnd = (i: number) => (((i + 1) * 2654435761) >>> 0) / 4294967296;
type Box = { l: number; r: number; t: number; b: number };
const hit = (a: Box, b: Box) => a.l < b.r && b.l < a.r && a.t < b.b && b.t < a.b;
/** 小物の 場所(足もとの 中心 x,y と はば)→ ぶつかりを 見る 箱(影と 上の はしは 少し 重なって よい) */
const boxOf = (asp: number, x: number, y: number, w: number): Box => ({ l: x - w * 0.42, r: x + w * 0.42, t: y - w * asp * 0.8, b: y + 4 });

/** pet: 押すと はねる どうぶつ・めずらしい 物。peek: 物の かげから 半分だけ 顔を 出す(-1 左 / 1 右)。ugoki: 押すと 意外な 動き */
type Deco = { x: number; y: number; w: number; src: string; asp: number; foot: number; pet?: "rare" | "chara"; peek?: -1 | 1; ugoki?: Ugoki };
type Sign = { x: number; y: number; name: string };
/** エリアの 境目の 見せ方(2026-12-19 たか「切り替わりは いろんな パターン」): なだらかに かわる・川・段(崖と 階段)・波うつ へり・石がき(門) */
type Edge = { k: "blend" | "river" | "cliff" | "wave" | "wall"; x: number; seed: number };
/** 地形(たか「地形が ワンパターン」): 川(道に 橋)・池・丘(一段 高い)・ちがう 地面 */
type Feat = { k: "river"; y: number; x: number; seed: number } | { k: "patch"; x: number; y: number; w: number; h: number; seed: number; tex?: string } | { k: Zone["kind"]; x: number; y: number; w: number; h: number; seed: number; side: -1 | 1 };
/** 入口の 地面の しるし(x は 道、gx は 入口の 物) */
type Fx = { k: Shirushi; x: number; gx: number; gy: number; seed: number };
/** 風船(はじめは くいに むすんで ある。あとの エリアでは ふわふわ) */
type Fusen = { x: number; y: number; tied: boolean };
type Sec = { y0: number; y1: number; fog: 0 | 1 | 2; tex: string; deco: Deco[]; sign?: Sign; edge?: Edge; feats: Feat[]; fx?: Fx; fusen?: Fusen; area?: string; nazo?: Pt & { r: number } };
type Pt = { x: number; y: number };
/**
 * エリアの かんばん(docs/manabi-chizu.md): その エリアで 学ぶ 単元の 名前だけを 書く(たか 12/19「何を 学習するかを 書いて、デザインの 説明は いらない」)。
 * 高さは 行の 数で きまる(1行 30px、上下 16px)。何にも 重ならない よう、前後の 丸・ふだから SIGN_GAP あける。
 */
type Obi = { n: number; names: readonly string[]; /** 学年(学校の 何年生 相当か) */ nen?: number; /** ここから 学年が かわる(帯に「3年生」を 出す) */ nenHead?: boolean; /** こみちの 題(ふりがな つき) */ html?: string; /** エリアの 頭の 単元(course/unit)。飛び級の 先 */ head?: string; tobi: boolean; y: number; h: number; done: number; all: number; here: boolean; mada: boolean; term: boolean };
/** 帯の ぶん あける すき間(前の 丸の 線を のばす ので 道は つながった まま) */
type Pad = { el: HTMLElement; k: "paddingBottom" | "marginTop"; px: number };
type Map = { w: number; h: number; secs: Sec[]; noppy?: Pt; goalAt: number; obis: Obi[]; pads: Pad[]; road: Road; /** k 番目の 丸の 中心の 高さ(道の 線に のせる ため) */ ky: number[] };
/** 道: まず 1本の なめらかな 線が あり、丸は その 上に のる(たか 12/20「丸と丸を 道で つなぐのでなく、なめらかな 道に 丸を 置く」) */
type Road = { all: string; lit: string[] };

/** 道の 線を y0 から y1 まで(よこは 中心 c + roadX)。細かく 区切った 折れ線(8px ごと)で 曲線に 見える */
function roadD(c: number, y0: number, y1: number) {
  const f = (n: number) => n.toFixed(1);
  const pts: string[] = [];
  for (let y = y0; ; y = Math.min(y1, y + 8)) {
    pts.push(`${f(c + roadX(y))} ${f(y)}`);
    if (y >= y1) break;
  }
  return `M${pts.join(" L")}`;
}
/** エリアの 区切り: 単元の 数と 名前(みちの 順) */
export type Kukiri = { n: number; names: string[]; /** 学年(学校の 何年生 相当か) */ nen?: number; /** この まとまりから 学年が かわる */ nenHead?: boolean };
const SIGN_PAD = 16;
const SIGN_LINE = 30;
const SIGN_TOBI = 56;
const SIGN_GAP = 24;
/** はりつく 帯の 高さ */
const BAR_H = 52;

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

function measure(root: HTMLElement, roadKey: string, route0: readonly Area[], termRoute?: readonly Area[], kukiri?: readonly Kukiri[], tobiOk = false): Map | null {
  const dougu = DOUGU[roadKey] ?? [];
  const lis = [...root.querySelectorAll<HTMLLIElement>(".up-path > li")];
  // こみちの ある 道(おかね・じょうほう): こみち 1つ = 島 1つ = エリア 1つ。こみちの 見出しが エリアの 名前の かわり
  const terms = [...root.querySelectorAll<HTMLElement>(".up-term")];
  const byTerm = !!termRoute?.length && terms.length > 1;
  const route = byTerm && termRoute ? termRoute : route0;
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
  const termOf = (li: HTMLElement) => terms.indexOf(li.closest<HTMLElement>(".up-term")!);
  const isUnit = (r: Row) => !r.furi && r.li.classList.contains("up-u") && !r.li.classList.contains("sub");
  // 学期の まとまり(kukiri)が ある みちは、そこで 区切る(区切りの 意味 = 学ぶ 中身の まとまり)
  const starts = new Set<number>();
  if (kukiri && !byTerm) kukiri.reduce((a, q) => (starts.add(a), a + q.n), 0);
  let ui = -1;
  rows.forEach((r, i) => {
    if (isUnit(r)) ui++;
    if (byTerm && i > 0 && termOf(r.li) !== termOf(rows[i - 1].li)) groups.push([]);
    else if (starts.size && isUnit(r) && ui > 0 && starts.has(ui) && groups[groups.length - 1].length) groups.push([]);
    groups[groups.length - 1].push(r);
    if (!byTerm && !starts.size && ((r.furi && ++nf % FURI_PER_ISL === 0) || (i > lastFuri && groups[groups.length - 1].length >= ISL_ROWS))) groups.push([]);
  });
  if (groups[groups.length - 1].length === 0) groups.pop();
  // さいごの 島が 小さすぎたら 前の 島に まぜる
  if (!byTerm && !starts.size && groups.length > 1 && groups[groups.length - 1].length < 8) groups[groups.length - 2].push(...(groups.pop() ?? []));
  // 島を エリアに 分ける: みちの 長さに あわせて、はらっぱ から ほしの おか まで ぜんぶ 通る ように
  const areaOf = groups.map((_, gi) => (byTerm ? gi % route.length : Math.min(route.length - 1, Math.floor((gi * route.length) / groups.length))));
  // こみちの 見出しの 上の はし(島の はじまり)
  const headTop = groups.map((g) => (byTerm ? rel(g[0].li.closest<HTMLElement>(".up-term")!.getBoundingClientRect()).t : 0));
  // エリアの かんばんと、その ぶんの すき間(丸・ふだの 実際の はこで はかる)
  const obis: Obi[] = [];
  const pads: Pad[] = [];
  // 見えない物(地図では 出さない ふだ・いまの カード)は 箱が 0 で ページの 上の はしを さし、すき間が ふくらみ つづける ので のぞく
  const boxes = (r: Row) => [...r.li.querySelectorAll(".up-node, .up-tag, .up-card, .up-bamen-card")].map((e) => e.getBoundingClientRect()).filter((b) => b.width > 0 && b.height > 0).map(rel);
  const units = rows.filter(isUnit);
  const hereG = groups.findIndex((g) => g.some((r) => r.goal));
  groups.forEach((g, gi) => {
    const us = g.filter(isUnit);
    const kIdx = kukiri && !byTerm ? (() => { let a = 0; const at = units.indexOf(us[0]); for (let q = 0; q < kukiri.length; q++) { if (a === at) return q; a += kukiri[q].n; } return -1; })() : -1;
    const names = kIdx >= 0 ? kukiri![kIdx].names : [];
    const nen = kIdx >= 0 ? kukiri![kIdx].nen : undefined;
    const nenHead = kIdx >= 0 && !!kukiri![kIdx].nenHead;
    const h2 = byTerm ? g[0].li.closest(".up-term")?.querySelector<HTMLElement>(".up-band h2") : undefined;
    const hm = /^\/manabi\/([^/?#]+)\/([^/?#]+)/.exec(us[0]?.li.querySelector<HTMLAnchorElement>("a.up-node")?.getAttribute("href") ?? "");
    const mada = hereG >= 0 && gi > hereG;
    const tobi = tobiOk && !byTerm && gi === hereG + 1 && hereG >= 0 && !!hm;
    // はじめの 区切りの 帯は 出さない: 上に はりつく 題と 同じ 字に なる(たか 12/20「整理して」。Duolingo も ユニットの 題は はりつく 帯 1つ)
    const h = byTerm || !names.length || (gi === 0 && !mada && !tobi) ? 0 : SIGN_PAD * 2 + (1 + (nenHead ? 1 : 0)) * SIGN_LINE + (tobi ? SIGN_TOBI : 0);
    let y = 0;
    if (byTerm) y = rel(g[0].li.closest<HTMLElement>(".up-term")!.getBoundingClientRect()).t;
    else if (h) {
      const need = h + SIGN_GAP * 2;
      const nextTop = Math.min(...boxes(g[0]).map((b) => b.t), g[0].top);
      if (gi === 0) {
        const ol = g[0].li.parentElement!;
        const prevBottom = rel(ol.getBoundingClientRect()).t;
        const cur = parseFloat(g[0].li.style.marginTop) || 0;
        const raw = nextTop - prevBottom - cur;
        pads.push({ el: g[0].li, k: "marginTop", px: Math.max(0, Math.ceil(need - raw)) });
        y = prevBottom + (nextTop - prevBottom - h) / 2;
      } else {
        const pl = groups[gi - 1][groups[gi - 1].length - 1];
        const prevBottom = Math.max(...boxes(pl).map((b) => b.b), pl.cy);
        const cur = parseFloat(pl.li.style.paddingBottom) || 0;
        const raw = nextTop - prevBottom - cur;
        pads.push({ el: pl.li, k: "paddingBottom", px: Math.max(0, Math.ceil(need - raw)) });
        y = prevBottom + (nextTop - prevBottom - h) / 2;
      }
    }
    obis.push({ n: gi + 1, names, nen, nenHead, html: h2?.innerHTML, head: hm ? `${hm[1]}/${hm[2]}` : undefined, tobi, y, h, done: us.filter((r) => r.li.classList.contains("done")).length, all: us.length, here: gi === hereG, mada, term: byTerm });
  });
  // 小物は 丸にも ふきだしにも かかって よい(奥の 層で パララックス。たか 12/20「◯と 小物が 多少 かぶっても いい」「吹き出しは 避けなくて いい、レイヤー 違う わけだし」)。
  // よけるのは 地図の 上の 見出し・数・タブ(地図の 外の 物)と、いまの カードの まわり だけ
  const allBoxes: Box[] = [...root.querySelectorAll(".up-sum, .up-note, .up-all, .up-tabs, .up-term > .up-band, .up-term > .up-lead")].map((e) => {
    const q = rel(e.getBoundingClientRect());
    // ふきだしの 下は すこし 多めに あける(絵の 上の はしは 透明な ことが 多く、はかる 箱より 上まで 見える)
    const pb = e.classList.contains("up-tag") ? 16 : 10;
    return { l: q.l - 10, r: q.r + 10, t: q.t - 10, b: q.b + pb };
  });
  const goalIsl = groups.findIndex((g) => g.some((r) => r.goal));
  const secs: Sec[] = [];
  let k = 0;
  // 区切りの 線: まえの 区切りの さいごの 丸と、この 区切りの はじめの 丸の あいだ(道は まえの 丸から まっすぐ 下りて いる 所)
  const bnd = groups.map((g, gi) => (gi === 0 ? 0 : byTerm ? headTop[gi] - 6 : obis[gi].h ? obis[gi].y + obis[gi].h / 2 : (() => { const pl = groups[gi - 1][groups[gi - 1].length - 1]; return pl.cy + (g[0].cy - pl.cy) * 0.45; })()));
  // 置いた 小物(島を またいで 見る。1画面に 同じ 物を 2つ 出さない。たか 12/19「1画面に 同じ ものが 何度も 出ると 変」)
  const placedAll: { src: string; y: number; big?: boolean }[] = [];
  // まとまりの たての 間は 区切りを またいで 続ける(区切りごとに 数え直すと 短い 区切りで 間が つまる)
  let nextY = 0;
  // 道の 線の まん中(丸の 列の まん中)
  const ol0 = rows[0].li.parentElement!;
  const cx0 = rel(ol0.getBoundingClientRect()).l + ol0.clientWidth / 2;
  groups.forEach((g, gi) => {
    const first = g[0];
    const last = g[g.length - 1];
    const top = byTerm ? Math.max(0, headTop[gi] - (gi === 0 ? 8 : 30)) : gi === 0 ? Math.max(0, first.top - 8) : first.cy - 52;
    // 島の おわりが いまの 丸なら、その 下の カードまで 島に のせる
    const bottom = byTerm && gi < groups.length - 1 ? headTop[gi + 1] + 24 : gi === groups.length - 1 || last.goal ? last.bottom + 10 : last.cy + 46;
    // よけるもの: 丸・ふだ・カード・道(丸と 丸を つなぐ 線)・のっぴー・島の そと
    const obs: Box[] = [];
    const pad = (r: DOMRect, p: number): Box => { const q = rel(r); return { l: q.l - p, r: q.r + p, t: q.t - p, b: q.b + p }; };
    // かんばんの まわりには 何も 置かない
    obis.forEach((o) => { if (o.h) obs.push({ l: 0, r: W, t: o.y - SIGN_GAP, b: o.y + o.h + SIGN_GAP }); });
    // こみちの 見出し・説明、丸・ふだ・カードの 上には 飾らない(となりの 島の ぶんも。絵が 島を はみ出す ことが ある)
    obs.push(...allBoxes);
    g.forEach((r) => {
      // 道の 線の 上には 小物が かかっても よい(奥の 層。たか 12/20「道と アイテムが 多少 かぶっても いい」)。丸・ふだ・カードは よける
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
    }
    let gateAt: { z: Sozai | Item; x: number; y: number; w: number } | undefined;
    // エリアの 入口: そこへ 入る ための 物を、境目を こえて すぐの 道の よこに(洞くつの 口・城門・発射台…)
    const area = route[areaOf[gi]];
    const ia = gi - areaOf.indexOf(areaOf[gi]);
    const sozai = (id: string) => [...area.items, ...area.rare, ...area.chara].find((z) => z[0] === id);
    let fx: Fx | undefined;
    const gate = edge && GATES[area.key];
    const gz = gate && sozai(gate.id);
    if (edge && gate && gz) {
      const w = gate.w * BIG * 0.75;
      const px = edge.x;
      let best: [number, number, number] | null = null;
      for (let y = bnd[gi] + 100; y < bnd[gi] + 300; y += 8)
        for (let x = 14 + w / 2; x < W - 14 - w / 2; x += 8) {
          const bx = boxOf(gz[1], x, y, w);
          if (bx.t < bnd[gi] - 20 || obs.some((o) => hit(o, bx))) continue;
          const dd = Math.abs(Math.abs(x - px) - w / 2 - 56) + (y - bnd[gi]) * 0.6;
          if (!best || dd < best[0]) best = [dd, x, y];
        }
      if (best) {
        gateAt = { z: gz, x: best[1], y: best[2], w };
        obs.push(boxOf(gz[1], best[1], best[2], w));
        if (gate.fx) fx = { k: gate.fx, x: px, gx: best[1], gy: best[2], seed: gi * 2.3 };
      }
    }
    if (edge && edge.k !== "blend") obs.push({ l: 0, r: W, t: bnd[gi] - 30, b: bnd[gi] + 30 });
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
    // 小物を 置いて よい 高さ: 区切りの 帯と 帯の あいだ いっぱい(単元 1つ ぶんの 短い 区切りでも 置ける ように)
    const dTop = gi > 0 && obis[gi].h ? obis[gi].y + obis[gi].h + SIGN_GAP - 12 : top;
    const dBot = gi < groups.length - 1 && obis[gi + 1].h ? obis[gi + 1].y - SIGN_GAP + 8 : bottom;
    const inside = (bx: Box) => bx.l > 14 && bx.r < W - 14 && bx.t > dTop + 12 && bx.b < dBot - 8;
    const free = (bx: Box, room = 0) => inside(bx) && !obs.some((o) => hit(o, { l: bx.l - room, r: bx.r + room, t: bx.t - room, b: bx.b + room }));
    const deco: Deco[] = [];
    if (gateAt && !placedAll.some((d) => d.src === srcOf(area.key, gateAt!.z[0]))) {
      deco.push({ x: gateAt.x, y: gateAt.y, w: gateAt.w, src: srcOf(area.key, gateAt.z[0]), asp: gateAt.z[1], foot: gateAt.z[2] });
      placedAll.push({ src: srcOf(area.key, gateAt.z[0]), y: gateAt.y });
    }
    // エリアの はじめの 島に、エリアの 名前の 木の かんばん(島の 上の はし。丸・ふだから はなして、単元の 題に 見えない ように)
    // エリアの 名前は 区切りの 帯(Obi)に 書く(木の かんばんは やめた)
    const sign: Sign | undefined = undefined;
    // 島の おわりの 大きな 木(どの 道も 同じ 絵)は やめた(たか 12/20「道ごとに 被りが ない 内容に」)
    // 森に 木を つめる のは やめた(白地で 地形を 描かないので、かたまりが ごちゃごちゃ して 見える。たか 12/20)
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
    // 風船は やめた(どの 道にも 同じ 物が 出て、それ だけの 画面は 絵が 出て いない ように 見える。子ども役レビュー 12/20)
    const fusen: Fusen | undefined = undefined;
    // 置き方(設計メモ「みちの小物: 道ごとのアイテムと置き方」12/20。たか「各道・各エリアの 配置ルール、画面占有度を 設計してから 配置」「固まってる 所と 閑散と して いる 所が バラバラ」):
    // ・まとまり(大1+小1〜2)を、たて STEP ごとに 道の 左右 交互に 置き、あいだは 何も 置かない(やすみ)。Frozenbyte「描きこむ 所と ほとんど 何も ない 所」
    // ・WIN px の 窓に WIN_MAX こ まで(Fisher ほか 2014 飾りが 多いと 子どもの 目が それる)。主役は 丸の 1.5〜2倍、わき役も 丸ぐらい
    // ・まとまりの 中は 間を とって 散らす(ポアソンディスク: 主役から 110px 以上)
    // ・中身は 道の 道具(その 道だけ)→ 場所の 物 → 共通(木・草・石)を まぜる
    const roadAt = (y: number) => cx0 + roadX(y);
    // 丸の まん中だけ よける(はしが 少し かかるのは よい)
    const nodes = g.flatMap((q) => [...q.li.querySelectorAll(".up-node, .up-bamen-card")].map((e) => pad(e.getBoundingClientRect(), -16)));
    // ふきだしとは かぶって よいが、絵の 大半が ふきだしの 下に かくれると ごちゃついて 見えるので 4割まで
    const tags = g.flatMap((q) => [...q.li.querySelectorAll(".up-tag")].map((e) => rel(e.getBoundingClientRect())));
    const hidden = (bx: Box) => tags.reduce((a, t) => a + Math.max(0, Math.min(bx.r, t.r) - Math.max(bx.l, t.l)) * Math.max(0, Math.min(bx.b, t.b) - Math.max(bx.t, t.t)), 0) / ((bx.r - bx.l) * (bx.b - bx.t));
    // y を ふくむ たて WIN の 窓(上よせ・まん中・下よせ)の うち、いちばん 多い 数
    const cnt = (y: number) => Math.max(...[0, 0.5, 1].map((f) => placedAll.filter((d) => d.y >= y - WIN * f && d.y < y - WIN * f + WIN).length));
    const used = (src: string, y: number, common: boolean) => {
      const same = placedAll.filter((d) => d.src === src);
      return common ? same.length >= 2 || same.some((d) => Math.abs(d.y - y) < 2000) : same.length > 0;
    };
    type Pick = { z: Item | Sozai; src: string; big: boolean; common: boolean };
    const fromArea = (size: "L" | "S"): Pick[] => [
      ...area.items.filter((it) => it[3] === size).map((z) => ({ z, src: srcOf(area.key, z[0]), big: size === "L", common: false })),
      ...(size === "S" ? area.chara.map((z) => ({ z, src: srcOf(area.key, z[0]), big: false, common: false })) : []),
    ];
    const fromDougu: Pick[] = dougu.map((z) => ({ z, src: douguSrc(roadKey, z[0]), big: z[3] === "L", common: false }));
    const fromCommon: Pick[] = commonItems.map(([ak, z]) => ({ z, src: srcOf(ak, z[0]), big: false, common: true }));
    const choose = (want: "main" | "sub", seed: number, y: number, skip?: string[], first = false): Pick | undefined => {
      // まとまりの 主役は 道の 道具か 場所の 大きい 物、わき役は 場所の 小さい 物・どうぶつ・共通
      const lists =
        want === "main"
          ? first || rnd(seed) < 0.6 ? [fromDougu, fromArea("L"), fromArea("S")] : [fromArea("L"), fromDougu, fromArea("S")]
          : rnd(seed) < 0.3 ? [fromCommon, fromArea("S"), fromDougu] : [fromArea("S"), fromDougu, fromCommon];
      for (const list of lists) {
        // 道の はじめは、その 道の いちばん わかりやすい 道具(シート 1 の 順)から 出す
        const s0 = first && list === fromDougu ? 0 : Math.floor(rnd(seed * 7 + 3) * list.length);
        for (let t = 0; t < list.length; t++) {
          const c = list[(s0 + t) % list.length];
          if (!used(c.src, y, c.common) && !skip?.includes(c.src)) return c;
        }
      }
      return undefined;
    };
    const putP = (c: Pick, x: number, y: number, w: number) => {
      deco.push({ x, y, w, src: c.src, asp: c.z[1], foot: c.z[2] });
      placedAll.push({ src: c.src, y, big: c.big });
      obs.push(boxOf(c.z[1], x, y, w));
    };
    let y = Math.max(dTop + 40, nextY || dTop + 150);
    // 区切りが 短く、まとまりの 間が 区切りを とびこえて しまう ときは、前に 置いた 物から 十分 はなれて いれば この 区切りにも 置く
    if (y > dBot - 60 && !placedAll.some((d) => d.y > dTop - STEP * 0.6)) y = dTop + 40;
    for (let n = 0; y < dBot - 40; y += STEP - 40 + rnd2(41 + n) * 80, n++) {
      const kk = k++;
      if (cnt(y) >= WIN_MAX) continue;
      const mw = 120 + rnd2(44 + n) * 40;
      // 道の はじめの 2つの まとまりは かならず 道の 道具(開いて すぐ 教科が わかる ように)。ふきだしに ほぼ かくれない 所、わき役なし
      const hero = placedAll.filter((d) => d.src.includes("/map/michi/")).length < 2;
      // 主役: 背の 高い 物は 高さ 190px まで(はばを へらす)。細く なりすぎる 物は べつの 物に する
      let main: Pick | undefined;
      let w0 = 0;
      for (let t = 0; t < 4; t++) {
        const c = choose("main", kk * 13 + gi + t * 1009, y, main && [main.src], hero);
        if (!c) break;
        main = c;
        // 短い 区切り(単元 1つ ぶん)は 入る 高さまで。丸より 小さく なる ときは 奥の 層(中くらい)に して 置く
        w0 = Math.min(mw, 190 / c.z[1], (dBot - dTop - 40) / (c.z[1] * c.z[2]));
        if (w0 >= 96) break;
      }
      if (!main) break;
      if (w0 < 64) continue;
      const mz = main;
      // 左右は 交互(区切りを またいで 続く)。その がわに 置けなければ 反対がわ、少し 上下に ずらして さがす
      const pref = kk % 2 ? -1 : 1;
      let at: [number, number, number, number] | undefined;
      for (const side of [pref, -pref])
        for (const dy of [0, 70, -50, 140]) {
          if (at) break;
          // 絵の 上の はしが 区切りの 帯に かくれない 所まで 下げる(切れて 見えると 不具合っぽい)
          const y0 = Math.max(y + dy, dTop + 24 + w0 * mz.z[1] * mz.z[2]);
          if (y0 > dBot - 10 || cnt(y0) >= WIN_MAX) continue;
          const rx = roadAt(y0);
          const room = side < 0 ? rx - 60 - 14 : W - 14 - (rx + 60);
          if (room < 70) continue;
          // 主役の 中心は あき地の まん中あたり。画面の はしから はみ出さない(道には かかって よい)
          const f = 0.4 + rnd2(43 + n) * 0.2;
          const ax = side < 0 ? Math.max(18 + w0 * 0.42, 14 + room * f) : Math.min(W - 18 - w0 * 0.42, rx + 60 + room * f);
          const bx = boxOf(mz.z[1], ax, y0, w0);
          // 主役は 押せる 丸には かからない(かざりと 押せる 物の さかいめが わかる ように。子ども役レビュー 12/20)
          if (free(bx, 2) && hidden(bx) <= (hero ? 0.08 : 0.4) && !nodes.some((o) => hit(o, bx))) at = [ax, y0, side, rx];
        }
      if (!at) continue;
      const [ax, y0, side, rx] = at;
      putP(mz, ax, y0, w0);
      if (hero) continue;
      // わき役 1こ(主役の となり、道から はなれる がわ)。窓の 上限を こえるなら 置かない
      if (cnt(y) >= WIN_MAX) continue;
      const c = choose("sub", kk * 17 + gi, y);
      if (!c) continue;
      // わき役は 奥の 層(中くらい 64〜90px、ゆっくり 動く・すこし うすい)。たか 12/20「層に よっては 大きいの だけで なくて いい。小さすぎると 不具合っぽい」
      const sw = 64 + rnd2(50 + n) * 26;
      for (let t = 0; t < 14; t++) {
        const ang = rnd2(60 + n * 7 + t) * Math.PI * 2;
        const rr = 100 + rnd2(70 + n * 5 + t) * 60;
        const x = ax + Math.cos(ang) * rr;
        const yy = y0 + Math.sin(ang) * rr * 0.7;
        if (side < 0 ? x > rx - 50 : x < rx + 50) continue;
        if (cnt(yy) >= WIN_MAX || !free(boxOf(c.z[1], x, yy, sw), 2) || nodes.some((o) => hit(o, boxOf(c.z[1], x, yy, sw))) || hidden(boxOf(c.z[1], x, yy, sw)) > 0.4) continue;
        putP(c, x, yy, sw);
        break;
      }
    }
    nextY = y;
    const nazo: (Pt & { r: number }) | undefined = undefined;
    // かくれんぼ(かげから 顔を 出す どうぶつ)は やめた(たか 12/19「いらない」)
    // 押すと 意外な 動きを する 物
    for (const d of deco) {
      const m = /\/area\/(\w+)\/([\d-]+)\.webp$/.exec(d.src);
      if (!d.pet && m) d.ugoki = UGOKU[`${m[1]}/${m[2]}`];
    }
    // 奥(上)から 手前(下)へ 重ねる
    deco.sort((p, q) => p.y - q.y);
    // 丘・ちがう 地面は 奥に、川・池は その 上に
    const ord = (f: Feat) => (f.k === "patch" ? 0 : f.k === "river" ? 2 : 1);
    feats.sort((p, q) => ord(p) - ord(q));
    secs.push({ y0: bnd[gi], y1: bnd[gi + 1] ?? root.clientHeight, fog: goalIsl < 0 || areaOf[gi] <= areaOf[goalIsl] ? 0 : 2, tex: area.tex, deco, sign, edge, feats, fx, fusen, area: ia === 0 ? area.key : undefined, nazo });
  });
  const g = rows.find((r) => r.goal);
  const goalAt = g ? rows.indexOf(g) : -1;
  // のっぴーは いまの 丸の 外がわ(ふだの 反対)に 立つ
  const noppy = g ? { x: g.cx < W / 2 ? Math.max(30, g.nl - 22) : Math.min(W - 30, g.nr + 22), y: g.cy + 6 } : undefined;
  // 道の 線: 丸を ぜんぶ 通る 1本。できた 丸から 次への 区間は 教科の 色
  // 道の 線が 先に あり、丸は その 上に のる(丸の よこの ずれは この 線の その 高さの 所 = useMeander)
  const ol = rows[0].li.parentElement!;
  const c = rel(ol.getBoundingClientRect()).l + ol.clientWidth / 2;
  const first = rows[0].cy;
  const lastY = rows[rows.length - 1].cy;
  const road: Road = {
    all: roadD(c, first, lastY),
    lit: rows.flatMap((r, i) => (i + 1 < rows.length && r.li.classList.contains("done") ? [roadD(c, r.cy, rows[i + 1].cy)] : [])),
  };
  const ky = rows.filter((r) => !r.li.classList.contains("up-bamen")).map((r) => Math.round(r.cy));
  // scrollHeight は じぶんの 描いた 背景の はみ出しを ふくみ、はかり直す たびに のびるので 使わない
  return { w: W, h: root.clientHeight, secs, noppy, goalAt, obis, pads, road, ky };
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

/** 3本ゆびの 足あと(きょうりゅう) */
const ASHI = (
  <>
    <ellipse cx={0} cy={3} rx={6.5} ry={5.5} />
    <ellipse cx={-6} cy={-5} rx={2.4} ry={3.4} transform="rotate(-25 -6 -5)" />
    <ellipse cx={0} cy={-7.5} rx={2.4} ry={3.6} />
    <ellipse cx={6} cy={-5} rx={2.4} ry={3.4} transform="rotate(25 6 -5)" />
  </>
);
/** 4つ かどの 星 */
const HOSHI = "M0 -6 L1.4 -1.4 L6 0 L1.4 1.4 L0 6 L-1.4 1.4 L-6 0 L-1.4 -1.4Z";

/**
 * エリアの 入口の 地面の しるし。境目を こえて まえの エリアへ 少し はみ出す(雪が ちらつき はじめる・足あとが 先へ つづく…)。
 * up は 境目の 高さ、u は 0〜1 の ばらつき
 */
function Shirushi({ f, w, up, tex }: { f: Fx; w: number; up: number; tex: string }) {
  // となりの 番号どうしが 線に ならばない ように、よく まぜた ばらつきを 使う
  const u = (n: number) => {
    const v = Math.sin(n * 12.9898 + f.seed * 78.233) * 43758.5453;
    return v - Math.floor(v);
  };
  const N = (n: number) => [...Array(n)].map((_, j) => j);
  // 下(新しい エリア)ほど こく、上(まえの エリア)ほど まばら
  const ys = (j: number, span: number) => up + 120 - span * Math.pow(u(j), 1.7);
  switch (f.k) {
    case "yuki":
      return (
        <g>
          {N(70).map((j) => (
            <circle key={j} cx={u(j + 300) * w} cy={ys(j, 300)} r={1.5 + u(j + 600) * 3} fill="#fff" opacity={0.9} />
          ))}
          {N(4).map((j) => (
            <path key={`p${j}`} d={blob(u(j + 900) * (w - 60), up - 40 - u(j + 950) * 60, 40 + u(j + 990) * 30, 14, j)} fill="#fff" opacity={0.75} />
          ))}
        </g>
      );
    case "hoshi":
      return (
        <g>
          {N(40).map((j) => (
            <path key={j} d={HOSHI} transform={`translate(${(u(j + 300) * w).toFixed(1)} ${ys(j, 280).toFixed(1)}) scale(${(0.5 + u(j + 600) * 0.8).toFixed(2)})`} fill="#fff3c4" opacity={0.85} />
          ))}
        </g>
      );
    case "awa":
      // あわが 入口から まえの エリアへ のぼって いく
      return (
        <g>
          {N(16).map((j) => {
            const t = j / 16;
            const r = 4 + (1 - t) * 9 * (0.6 + u(j) * 0.4);
            return <circle key={j} cx={f.gx + Math.sin(j * 1.3 + f.seed) * 22 + (u(j + 50) - 0.5) * 30} cy={f.gy - 60 - t * (f.gy - (up - 130))} r={r} fill="rgba(255,255,255,0.25)" stroke="rgba(255,255,255,0.85)" strokeWidth={1.5} />;
          })}
        </g>
      );
    case "ashiato": {
      // 大きな 足あとが まえの エリアから 境目を こえて、すの ところまで つづく
      // 道を ふまない ように、入口の 物と 同じ がわの 外から 来る
      const sx = f.gx > f.x ? Math.min(w - 30, f.gx + 120) : Math.max(30, f.gx - 120);
      const sy = up - 120;
      const n = 9;
      return (
        <g fill="#8f6f48" opacity={0.6}>
          {N(n).map((j) => {
            const t = j / (n - 1);
            const x = sx + (f.gx - sx) * t;
            const y = sy + (f.gy - 30 - sy) * t;
            const a = (Math.atan2(f.gy - 30 - sy, f.gx - sx) * 180) / Math.PI + 90;
            const side = j % 2 ? 9 : -9;
            return (
              <g key={j} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(0)}) translate(${side} 0) scale(1.5)`}>
                {ASHI}
              </g>
            );
          })}
        </g>
      );
    }
    case "suna":
      // 砂が まえの エリアへ しのびこむ
      return (
        <g>
          {N(4).map((j) => {
            const cx = ((j + 0.3 + u(j) * 0.4) / 4) * w;
            const hw = 50 + u(j + 20) * 40;
            const hh = 50 + u(j + 40) * 50;
            return (
              <g key={j}>
                <path d={blob(cx - hw, up - hh, hw * 2, hh * 2, j + f.seed)} fill="rgba(80,60,30,0.12)" transform="translate(0 4)" />
                <path d={blob(cx - hw, up - hh, hw * 2, hh * 2, j + f.seed)} fill={`url(#mw-tex-${tex})`} />
              </g>
            );
          })}
        </g>
      );
    case "pixel": {
      // 境目が 四角い 点に くずれる(でんしの せかい)
      const cs = ["#8fdde6", "#a7c4f2", "#c9b6f0", "#b9ecd9"];
      return (
        <g>
          {N(90).map((j) => {
            const x = Math.floor((u(j + 300) * w) / 12) * 12;
            const y = Math.floor((up + 40 - 170 * Math.pow(u(j), 1.6)) / 12) * 12;
            return <rect key={j} x={x} y={y} width={12} height={12} fill={cs[j % 4]} opacity={0.75} />;
          })}
        </g>
      );
    }
    case "yami":
      // 洞くつの 口から 先は うす暗く、光る 石が ぽつぽつ
      return (
        <g>
          <rect x={0} y={up} width={w} height={220} fill="url(#mw-yami)" />
          {N(14).map((j) => (
            <circle key={j} cx={u(j + 300) * w} cy={up + 30 + u(j + 500) * 180} r={2 + u(j + 700) * 2} fill="#d9c4ff" opacity={0.8} />
          ))}
        </g>
      );
    case "happa": {
      // 木の葉が 境目の まわりに ちる
      const cs = ["#7fae5a", "#9cbf62", "#c9a64a", "#6f9c4c"];
      return (
        <g>
          {N(40).map((j) => (
            <ellipse key={j} cx={0} cy={0} rx={5} ry={2.6} fill={cs[j % 4]} opacity={0.9} transform={`translate(${(u(j + 300) * w).toFixed(1)} ${ys(j, 260).toFixed(1)}) rotate(${(u(j + 800) * 180).toFixed(0)})`} />
          ))}
        </g>
      );
    }
  }
}

/** 風船: ひもの 先が 足もと(x,y)。はじめの はらっぱでは くいに むすんで ある */
function Balloon({ b, top }: { b: Fusen; top: number }) {
  return (
    <svg className={`mw-fusen${b.tied ? "" : " fuwa"}`} width={40} height={80} viewBox="-20 -76 40 80" style={{ left: b.x - 20, top: top - 76 }}>
      {b.tied && <rect x={-3} y={-10} width={6} height={14} rx={2} fill="#9c7650" />}
      <path d="M0 -8 C-6 -20 6 -30 0 -44" fill="none" stroke="#8c7a66" strokeWidth={1.2} />
      <ellipse cx={1} cy={-58} rx={13} ry={16} fill="rgba(60,40,30,0.12)" transform="translate(3 4)" />
      <ellipse cx={0} cy={-60} rx={13} ry={16} fill={FUSEN} />
      <path d="M-3 -43 L3 -43 L0 -46Z" fill={FUSEN} />
      <ellipse cx={-5} cy={-66} rx={3.5} ry={5.5} fill="rgba(255,255,255,0.55)" transform="rotate(20 -5 -66)" />
    </svg>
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
    <div className={`mw-sec fog${s.fog}`} data-area={s.area} style={{ top: s.y0 - up, height: h }}>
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
        {s.nazo && (
          // ミステリーサークル(稲を たおした あと)
          <g fill="none" stroke="rgba(120, 100, 40, 0.35)">
            {[1, 0.66, 0.33].map((k) => (
              <ellipse key={k} cx={s.nazo!.x} cy={Y(s.nazo!.y)} rx={s.nazo!.r * k} ry={s.nazo!.r * k * 0.5} strokeWidth={5 * k + 2} />
            ))}
          </g>
        )}
        {s.fx && <Shirushi f={{ ...s.fx, gy: Y(s.fx.gy) }} w={w} up={up} tex={s.tex} />}
      </svg>
      {s.deco.map(
        (d, j) =>
          !d.pet &&
          !d.ugoki && (
            // eslint-disable-next-line @next/next/no-img-element -- 小さな 飾りを たくさん 置く。next/image の 包みは 位置計算の じゃま
            <img key={j} className={`mw-deco ${d.w < 100 ? "far" : "near"}`} src={d.src} data-y={Math.round(d.y)} alt="" loading="lazy" decoding="async" style={{ left: d.x - d.w / 2, top: Y(d.y) - d.w * d.asp * d.foot, width: d.w, height: d.w * d.asp }} />
          ),
      )}
      {s.fusen && <Balloon b={s.fusen} top={Y(s.fusen.y)} />}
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

/** まえに ひらいた ときの 丸の 高さ(道ごと)。もどって きた とき、はじめから ほぼ 合った 場所に 置ける */
const kyMemo = new globalThis.Map<string, number[]>();
/** 地図の 形が 前と 同じか くらべる ための 文字(要素は のぞく) */
const sigOf = (m: ReturnType<typeof measure>) => (m ? JSON.stringify(m, (k, v) => (k === "el" ? undefined : v)) : "");
/** はかり直しの 上限(ここまでに 落ちつかなければ、そのまま 見せる) */
const MAX_PASS = 8;

export default function MichiWorld({ road, kukiri, tobi = false, children }: { road: string; /** エリアの 区切り(学期の まとまり、みちの 順) */ kukiri?: readonly Kukiri[]; /** 先の エリアに「ここへ とびこす?」を 出す */ tobi?: boolean; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const smogB = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<Map | null>(null);
  const [walk, setWalk] = useState<Pt | null>(null);
  // 丸の 高さ。はかり直して 4px より 動いた ときだけ かえる(丸を よこに 動かすと 高さも 少し かわるので、ゆれ続けない ように)
  const [ky, setKy] = useState<number[] | null>(() => kyMemo.get(road) ?? null);
  // 地図の 形が 落ちつくまで 見せない(12/23 たか「一回動いた後に ガグガグって 調整が入る」)。落ちついてから 1回だけ ふわっと 出す
  const [ready, setReady] = useState(false);
  const settled = useRef(false);
  // 丸を 道の 線に のせたら(丸が よこに 動いたら)、小物の 置き場所を はかり直す
  const rerun = useRef<() => void>(() => {});
  // (丸の よこの 動きには 0.2秒の transition が ある ので、動き おわってから もう 一度)
  useLayoutEffect(() => {
    if (!settled.current) return; // 落ちつくまでは transition が なく、run が 自分で くり返す
    rerun.current();
    const t = window.setTimeout(() => rerun.current(), 260);
    return () => window.clearTimeout(t);
  }, [ky]);
  const sway = (k: number) => (ky && ky[k] !== undefined ? Math.round(roadX(ky[k])) : meander(k));

  useLayoutEffect(() => {
    const el = root.current;
    const b = body.current;
    if (!el || !b) return;
    let raf = 0;
    let sig: string | null = null;
    let pass = 0;
    let shown = false;
    let geo = "";
    let put: Pad[] = [];
    // 地図を 描く 前に、すき間だけ 先に あけて はかる(描き直しは 重いので、場所が 決まってから 1回に する)
    const putPads = (ps: Pad[]) => {
      put.forEach((p) => { p.el.style[p.k] = ""; });
      ps.forEach((p) => { p.el.style[p.k] = `${p.px}px`; });
      put = ps;
    };
    const show = () => {
      shown = true;
      settled.current = true;
      // つぎの 丸が 画面の 外なら、見せる 前に そこへ 合わせる(UnitPath が しるしを つける)
      const goal = el.querySelector<HTMLElement>("li[data-go]");
      if (goal) {
        delete goal.dataset.go;
        const r = goal.getBoundingClientRect();
        if (r.top <= 120 || r.bottom >= window.innerHeight) goal.scrollIntoView({ block: "center" });
      }
      setReady(true);
    };
    const run = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(once);
    };
    // かくして いる 間の はかり直しは、1コマの 中で 続けて する(1回ごとに 画面へ 描くと、そのぶん 待たせる)
    const once = () => {
      const m = measure(el, road, routeOf(road), termRouteOf(road), kukiri, tobi);
      const now = sigOf(m);
      const same = now === sig;
      // みちが 出て いなかった(はじめの 問い・一覧)所から 地図に なる ときも、落ちつくまで かくす
      if (m && !sig && shown) {
        shown = false;
        settled.current = false;
        pass = 0;
        geo = "";
        setReady(false);
      }
      if (m && !shown && pass < MAX_PASS) {
        const g = JSON.stringify([m.ky.map(Math.round), m.pads.map((p) => p.px)]);
        if (g !== geo) {
          geo = g;
          pass++;
          // 地図の ときの 余白・字の 形で はかる(あとから つけると、また 場所が かわる)
          el.classList.add("on");
          if (m.obis.length > 1) el.classList.add("bar");
          putPads(m.pads);
          // すき間を あける 前の 高さは 使わない(前に ひらいた ときの 場所を くずさない)
          if (pass > 1) {
            kyMemo.set(road, m.ky);
            // つぎに はかる 前に 画面へ 反映して おく
            flushSync(() => setKy((p) => (p && p.length === m.ky.length && p.every((v, i) => Math.abs(v - m.ky[i]) <= 1) ? p : m.ky)));
          }
          once();
          return;
        }
      }
      sig = now;
      if (!same) {
        if (shown) setMap(m);
        else flushSync(() => setMap(m));
        const y = m?.ky;
        if (y) {
          kyMemo.set(road, y);
          setKy((p) => (p && p.length === y.length && p.every((v, i) => Math.abs(v - y[i]) <= (shown ? 4 : 1)) ? p : y));
        }
      }
      if (shown) return;
      if (!m || same || ++pass >= MAX_PASS) show();
      else once();
    };
    run();
    rerun.current = run;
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
    // eslint-disable-next-line react-hooks/exhaustive-deps -- kukiri は 道ごとに きまって いる
  }, [road]);

  // 帯の ぶんの すき間を あける(丸の 並びの 部品は かえずに、外から 1つだけ)
  const pads = map?.pads;
  useLayoutEffect(() => {
    if (!pads) return;
    pads.forEach((p) => { if (p.el.style[p.k] !== `${p.px}px`) p.el.style[p.k] = `${p.px}px`; });
    return () => pads.forEach((p) => { p.el.style[p.k] = ""; });
  }, [pads]);

  // のっぴーが 歩く: まえに 見た ときの 丸より 先に 進んで いたら、そこから 歩いて くる
  const goalAt = map?.goalAt ?? -1;
  useEffect(() => {
    if (!ready || goalAt < 0 || !root.current) return;
    let prev: { at: number; x: number; y: number } | null = null;
    try {
      prev = JSON.parse(sessionStorage.getItem(`${KEY}:${road}`) ?? "null");
    } catch {
      /* なくても 立つだけ */
    }
    const now = map?.noppy;
    if (now) {
      try {
        sessionStorage.setItem(`${KEY}:${road}`, JSON.stringify({ at: goalAt, ...now }));
      } catch {
        /* のこせなくても よい */
      }
    }
    if (!prev || prev.at >= goalAt || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setWalk({ x: prev.x, y: prev.y });
    const t = window.setTimeout(() => setWalk(null), 450);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- 丸が かわった ときだけ 歩く
  }, [goalAt, ready]);

  // 下の もやは スマホでは 画面に 固定(sticky の bottom は iOS Safari で ツールバーが かくれる とき ついて こず、カクッと ずれる)。地図の 下の はしが 画面より 下に ある 間だけ 出す
  const hasMap = !!map;
  useEffect(() => {
    const el = root.current;
    const sm = smogB.current;
    if (!el || !sm) return;
    // 地図の 下の はしが 画面より 下に ある 間だけ(地図の 下の ページの 字には かけない)
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const h = window.innerHeight;
        sm.classList.toggle("in", r.top < h && r.bottom > h + 40);
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [hasMap]);
  const np = walk ?? map?.noppy;
  return (
    <div className="mw-pc">
    <div ref={root} className={`mw${map ? " on" : ""}${ready ? " ready" : ""}`}>
      {/* 上下の うすい もや: 画面の まん中(いま 見て いる 所)に 目が いき、上と 下は 奥へ つづいて 見える(たか 12/20「道の 画面 上下に 微妙な スモッグ」。Apple の scroll edge effect の soft と 同じ 考え) */}
      {map && <div className="mw-smog top" aria-hidden="true" />}
      {/* 題は もやの あと(同じ 段なので、あとに 置いた ほうが 上に なる) */}
      {map && map.obis.length > 1 && <Course obis={map.obis} root={root} />}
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
              <linearGradient id="mw-yami" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#2a2238" stopOpacity="0.28" />
                <stop offset="1" stopColor="#2a2238" stopOpacity="0" />
              </linearGradient>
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
      {map && (
        <svg className="mw-road" width={map.w} height={map.h} aria-hidden="true">
          <path d={map.road.all} />
          {map.road.lit.map((d, i) => (
            <path key={i} className="lit" d={d} />
          ))}
        </svg>
      )}
      <div ref={body} className="mw-body">
        <SwayCtx.Provider value={sway}>{children}</SwayCtx.Provider>
      </div>
      {map && (
        // どうぶつ と めずらしい もの は 丸・ふだを よけて 置いて あるので、押せる ように みちの 上に 重ねる(押すと ぴょんと 動く だけ)
        <div className="mw-pets" aria-hidden="true">
          {map.secs.flatMap((s, i) =>
            s.deco.map(
              (d, j) =>
                (d.pet || d.ugoki) && (
                  <button
                    key={`${i}-${j}`}
                    type="button"
                    tabIndex={-1}
                    className={`mw-pet ${d.pet ?? `ugoki ${d.ugoki}`}${d.peek ? ` peek ${d.peek > 0 ? "r" : "l"}` : ""} fog${s.fog}`}
                    onClick={hop}
                    style={{ left: d.x - d.w / 2, top: d.y - d.w * d.asp * d.foot, width: d.w, height: d.w * d.asp, animationDelay: d.peek ? `${(i % 5) * 1.3}s` : undefined }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element -- 小さな 飾り */}
                    <img src={d.src} alt="" loading="lazy" decoding="async" />
                  </button>
                ),
            ),
          )}
        </div>
      )}
      {map && map.obis.some((o) => o.h > 0) && (
        // エリアの かんばん: その エリアで 学ぶ 単元の 名前だけ(docs/manabi-chizu.md)。先の エリアは グレーで 見せ、「まだ さき」の 字は 出さない(たか 12/20「テキスト最適化して」)
        <div className="mw-obis">
          {map.obis.map((o) =>
            o.h > 0 ? (
              <div key={o.n} className={`mw-obi${o.mada ? " mada" : ""}`} style={{ top: o.y, height: o.h }}>
                <ul>
                  {o.nenHead && o.nen && (
                    <li className="nen">
                      <span>{nenOf(o.nen)}</span>
                    </li>
                  )}
                  <li>
                    <span>{nameOf(o, 16)}</span>
                  </li>
                </ul>
                {/* 飛び級(Duolingo の「ここに 飛び級する?」、たか 12/19): いちばん 手前の グレーの エリアだけ。たしかめの 問題は tobikyu ページ */}
                {o.tobi && o.head && (
                  <a className="mw-tobi" href={`/manabi/michi/${road}/tobikyu/${o.head}`}><span>{bun("もう わかる? 5問{もん}で とばす")}</span></a>
                )}
              </div>
            ) : null,
          )}
        </div>
      )}
      {map && <div ref={smogB} className="mw-smog bottom" aria-hidden="true" />}
      {np && (
        // eslint-disable-next-line @next/next/no-img-element -- 位置を 動かす ので ふつうの img
        <img className={`mw-noppy${walk ? " from" : ""}`} src="/manabi/nakama/noppy-e.webp" alt="" aria-hidden="true" style={{ left: np.x - 24, top: np.y + 30 }} />
      )}
    </div>
      {map && map.obis.length > 1 && <Side obis={map.obis} root={root} />}
    </div>
  );
}

/** 学年の しるし(学校の 何年生 相当か)。地図の 帯・上の 題・もくじで 同じ 形 */
const nenOf = (g: number) => ruby(`${g}年{ねん}生{せい}`);

/** エリアの 名前: こみちの 題か、単元の 名前を「・」で つないだ もの(まとまり だと わかる ように) */
const nameOf = (o: Obi, max: number) => {
  if (o.html) return <b dangerouslySetInnerHTML={{ __html: o.html }} />;
  // 1行に 入る 分だけ つなぐ(CSS で 切ると 読みが 半分 かくれる)
  let t = o.names[0] ?? "";
  for (const n of o.names.slice(1)) {
    if (plain(`${t}・${n}`).length > max) return <b>{ruby(`${t} など`)}</b>;
    t = `${t}・${n}`;
  }
  return <b>{ruby(t)}</b>;
};

/**
 * 地図の 上だけに はりつく 帯(ヘッダーの すぐ下、はば いっぱい、1本だけ)。いま 見て いる エリアの 単元と「もくじ」。
 * もくじを 押すと エリアの 一覧(いま すすんで いる・できた 数)が 出て、そこへ とべる(Speak の コースが 手本、たか 12/19)
 */
/** いま 見て いる エリア(画面の 4わりの 高さに ある 帯)。上の 題と、PC の よこの もくじで 同じ ものを 使う */
function useSee(obis: Obi[], root: React.RefObject<HTMLDivElement | null>) {
  const [see, setSee] = useState(0);
  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = root.current;
        if (!el) return;
        const at = window.innerHeight * 0.4 - el.getBoundingClientRect().top;
        let k = 0;
        obis.forEach((o, i) => { if (o.y <= at) k = i; });
        setSee(k);
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [obis, root]);
  return see;
}

/** エリアの 帯へ とぶ(上に はりつく 題の 下に 見える ように) */
function goTo(root: React.RefObject<HTMLDivElement | null>, o: Obi) {
  const el = root.current;
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY + o.y - 64 - BAR_H - 16;
  window.scrollTo({ top: y, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}

/** もくじの 中み(エリアの 一覧。学年が かわる 所に 見出し)。スマホは 下から 出る 面、PC は 地図の よこに いつも */
function Mokuji({ obis, see, onGo }: { obis: Obi[]; see: number; onGo: (o: Obi) => void }) {
  return (
    <ol>
      {obis.map((q) => (
        <li key={q.n}>
          {q.nenHead && q.nen && <h3 className="mw-ar-nen">{nenOf(q.nen)}</h3>}
          <button type="button" className={`mw-ar${q.here ? " here" : ""}${q.mada ? " mada" : ""}`} onClick={() => onGo(q)} aria-current={q.n === obis[see]?.n ? "location" : undefined}>
            <span className="t">
              {/* 「つぎに やる ところ」「まだ さき」「いま 見て いる」の 字は 出さない(たか 12/20「こんな 説明 いらない」)。つぎは 教科の 色の わく、先は グレー、いま 見て いる 所は うすい 色で 見せる */}
              {nameOf(q, 16)}
              <span className="s">{q.done ? `${q.all}つの うち ${q.done}つ できた` : `ぜんぶで ${q.all}つ`}</span>
            </span>
          </button>
        </li>
      ))}
    </ol>
  );
}

/** PC(はば 1100px〜): 地図の よこに もくじを いつも 出す(押さなくても ほかの エリアと 学年が 見える) */
function Side({ obis, root }: { obis: Obi[]; root: React.RefObject<HTMLDivElement | null> }) {
  const see = useSee(obis, root);
  const box = useRef<HTMLElement>(null);
  // いま 見て いる エリアが もくじの 見える 所に ある ように(もくじの 中だけ うごかす。ページは うごかさない)
  useEffect(() => {
    const el = box.current;
    const it = el?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!el || !it || el.scrollHeight <= el.clientHeight) return;
    const top = it.getBoundingClientRect().top - el.getBoundingClientRect().top + el.scrollTop - el.clientHeight / 3;
    el.scrollTo({ top, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [see]);
  return (
    <aside ref={box} className="mw-side" aria-label="もくじ">
      <b className="h">もくじ</b>
      <Mokuji obis={obis} see={see} onGo={(o) => goTo(root, o)} />
    </aside>
  );
}

function Course({ obis, root }: { obis: Obi[]; root: React.RefObject<HTMLDivElement | null> }) {
  const [open, setOpen] = useState(false);
  const [sheet, sheetOut] = useLeave(open);
  const see = useSee(obis, root);
  const go = (o: Obi) => {
    setOpen(false);
    goTo(root, o);
  };
  const o = obis[see];
  return (
    <>
      <div className="mw-bar">
        <span className="t">
          {o.nen && <em className="nen">{nenOf(o.nen)}</em>}
          {nameOf(o, 12 - (o.nen ? 4 : 0))}
        </span>
        <button type="button" onClick={() => setOpen(true)} aria-haspopup="dialog">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M9 4.5C7.5 3.3 5 3 2.5 3.4v10.4C5 13.4 7.5 13.7 9 15c1.5-1.3 4-1.6 6.5-1.2V3.4C13 3 10.5 3.3 9 4.5zM9 4.5V15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg>
          もくじ
        </button>
      </div>
      {sheet && (
        <div className={`mw-sheet-bg${sheetOut ? " is-leaving" : ""}`} onClick={() => setOpen(false)}>
          <div className="mw-sheet" role="dialog" aria-modal="true" aria-label="もくじ" onClick={(e) => e.stopPropagation()}>
            <div className="mw-sheet-top">
              <b>もくじ</b>
              <button type="button" className="x" onClick={() => setOpen(false)} aria-label="とじる">
                <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>
              </button>
            </div>
            <Mokuji obis={obis} see={see} onGo={go} />
          </div>
        </div>
      )}
    </>
  );
}
