"use client";

import { useEffect, useLayoutEffect, useRef, ViewTransition, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { slideIn } from "@/lib/manabi/kirikae";
import { parentOf, type SiteCtx } from "@/lib/manabi/sitemap";

/*
 * ページの 移動の うごき(docs/manabi-kirikae.md)。進む = 右から、もどる = 左から。
 * 向きは、押した リンクの 行き先が 「1つ 上」を たどった 先に あるかで きめて、<html data-nav> に おく(kirikae.css が 読む)。
 */
const clean = (p: string) => p.replace(/\/+$/, "");

function isUp(from: string, to: string, site: SiteCtx): boolean {
  let p = parentOf(from, site);
  for (let i = 0; p && i < 6; i++) {
    const at = clean(new URL(p.href, window.location.origin).pathname);
    if (at === to) return true;
    p = parentOf(at, site);
  }
  return false;
}

export default function PageMove({ site, children }: { site: SiteCtx; children: ReactNode }) {
  const path = usePathname() ?? "/manabi";
  const popped = useRef(false);
  // ブラウザの もどる では React が ViewTransition を うごかさないので、入って くる 画面だけ 左から 入れる
  useLayoutEffect(() => {
    if (popped.current) slideIn(document.querySelector(".mx > main"), -1);
    popped.current = false;
  }, [path]);
  useEffect(() => {
    const html = document.documentElement;
    const click = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>("a[href]");
      if (!a || a.origin !== window.location.origin) return;
      popped.current = false;
      html.dataset.nav = isUp(clean(window.location.pathname), clean(a.pathname), site) ? "back" : "go";
    };
    // ブラウザの もどる。指で はじから めくった ときは、ブラウザが もう 動かして いるので 重ねない
    const pop = (e: PopStateEvent) => {
      const ua = (e as PopStateEvent & { hasUAVisualTransition?: boolean }).hasUAVisualTransition;
      html.dataset.nav = ua ? "none" : "back";
      popped.current = !ua;
    };
    document.addEventListener("click", click, true);
    window.addEventListener("popstate", pop, true);
    return () => {
      document.removeEventListener("click", click, true);
      window.removeEventListener("popstate", pop, true);
      delete html.dataset.nav;
    };
  }, [site]);
  return (
    <ViewTransition key={path} enter="mx-page" exit="mx-page" default="none">
      {children}
    </ViewTransition>
  );
}
