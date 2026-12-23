"use client";

import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";

/*
 * 窓の 開け閉めと、画面の 中の 切りかわり(つぎへ・もどる)の うごき。
 * 決まりと 根拠は docs/manabi-kirikae.md、長さは src/app/manabi/kirikae.css(OUT は --mx-mado-out と 同じ)。
 */
const OUT = 240;
const IN = 320;
const SHIFT = 10;
const EASE = "cubic-bezier(0.25, 0.6, 0.3, 1)";

const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** <dialog> を、閉じる うごきを 見せてから とじる */
export function closeSoft(d: HTMLDialogElement | null) {
  if (!d?.open || d.classList.contains("is-leaving")) return;
  if (still()) return d.close();
  d.classList.add("is-leaving");
  window.setTimeout(() => {
    d.classList.remove("is-leaving");
    d.close();
  }, OUT);
}

/** なくなった あとも、閉じる うごきの 間だけ 中身を のこす。[出す もの, 閉じて いる ところか] */
export function useLeave<T>(value: T | null | undefined | false): [T | null, boolean] {
  const [kept, setKept] = useState<T | null>(value || null);
  if (value && value !== kept) setKept(value);
  const leaving = !value && kept !== null;
  useEffect(() => {
    if (!leaving) return;
    const t = window.setTimeout(() => setKept(null), still() ? 0 : OUT);
    return () => window.clearTimeout(t);
  }, [leaving]);
  return [value || kept, leaving];
}

/** 動かさない もの: 下の ボタン・番号の 丸・上の バー。position: fixed の 親を 動かすと 位置が くずれるので、これを ふくむ 箱も 動かさず 中へ おりる */
const KEEP = ".mn-pager, .mn-pager-nudge, .mn-trail, .mn-q-bar, .mn-steps-bar, .mn-modoru, .mn-score";

function parts(el: Element, out: HTMLElement[] = []): HTMLElement[] {
  for (const c of el.children) {
    if (!(c instanceof HTMLElement) || c.matches(KEEP) || !c.getClientRects().length) continue;
    if (c.querySelector(KEEP)) parts(c, out);
    else out.push(c);
  }
  return out;
}

/** 中身を 横から 入れる(dir が プラスなら 右から)。中身は もう 入れかわって いるので、うごきの 間も 押せる */
export function slideIn(root: Element | null, dir: number) {
  if (!root || still()) return;
  for (const el of parts(root)) {
    el.animate?.([{ opacity: 0, translate: `${dir > 0 ? SHIFT : -SHIFT}px 0` }, { opacity: 1, translate: "0 0" }], { duration: IN, easing: EASE });
  }
}

/** at が ふえたら 右から、へったら 左から 入れる(つぎへ・もどる) */
export function useSlide(root: RefObject<HTMLElement | null>, at: number) {
  const was = useRef(at);
  useLayoutEffect(() => {
    const from = was.current;
    was.current = at;
    if (from !== at) slideIn(root.current, at - from);
  }, [root, at]);
}

/** 下に 足された まとまりを、ふわっと 出す(スクロールの 位置が ずれない ように 濃さだけ) */
export function fadeIn(el: Element | null | undefined) {
  if (el && !still()) el.animate?.([{ opacity: 0 }, { opacity: 1 }], { duration: IN, easing: "ease-out" });
}
