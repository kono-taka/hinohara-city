"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { useProgress } from "@/lib/manabi/progress";
import { gkPage } from "@/lib/manabi/gakunen-ji";
import { Illust, type IllustName } from "./Illust";
import { bun } from "./bun";
import { MICHI_GROUPS, MONO } from "@/lib/manabi/sitemap";
import { closeSoft } from "@/lib/manabi/kirikae";
import { otoOn, setOto } from "@/lib/manabi/oto";

/*
 * ヘッダーの「メニュー」(ハンバーガー。≡ だけで 字は 書かない。たか 12/16「子どもの 方が リテラシー 高い」)。どの ページからでも、同じ 場所で ひらける。
 * 2026-12 たか「なかまカードは いいけど、どこから 見るのか わかりづらい。メニューに 入れたら」。
 * 中みは トップと 同じ ならび(学びの みち・はらっぱに ある もの)。学年は さがす ときの しぼりこみで 下に(12/19 サイトマップ)。
 * カード(単元を ゴールすると 1まい)は あつめた 数を 出して、つづけたく なるように する。
 * <dialog> の showModal で ひらく(Esc・フォーカスは ブラウザまかせ)。ヘッダーの nav の きまりが かからないように、
 * dialog は .mx の すぐ 下に 出す(portal)。
 */
export type MenuArea = { key: string; total: number; ids: string[] };

const GRADES = [1, 2, 3, 4, 5, 6] as const;
const MONO_ICON: Record<string, IllustName> = { kanji: "notebook", kotoba: "book", zukan: "flower", chizucho: "map" };

const noop = () => () => {};
/** dialog を 出す 先(.mx)。サーバーと さいしょの 描画では まだ ない */
function useHost(): Element | null {
  return useSyncExternalStore(noop, () => document.querySelector(".mx"), () => null);
}

function Item({ href, here, icon, title, sub, badge }: { href: string; here: boolean; icon: ReactNode; title: ReactNode; sub?: ReactNode; badge?: string }) {
  return (
    <li>
      <Link href={href} className="mx-menu-item" aria-current={here ? "page" : undefined}>
        <span className="ic">{icon}</span>
        <span className="tx">
          <b>{title}</b>
          {sub && <small>{sub}</small>}
        </span>
        {here && <span className="now">いま ここ</span>}
        {badge && <span className="new">{badge}</span>}
        <span className="ar" aria-hidden="true">→</span>
      </Link>
    </li>
  );
}

export default function HeaderMenu({ grade, kanjiOk, areas }: { /** いまの 学年 */ grade: number; /** 見出しを 漢字に して よい 学年(0 は かなのまま) */ kanjiOk: number; areas: Record<number, MenuArea[]> }) {
  const path = (usePathname() ?? "/manabi").replace(/\/+$/, "");
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const oto = useSyncExternalStore(
    (f) => (window.addEventListener("manabi:oto", f), () => window.removeEventListener("manabi:oto", f)),
    otoOn,
    () => true,
  );
  const { units, last } = useProgress();
  const g = grade;
  const host = useHost();
  const k = (s: string) => bun(gkPage(s, kanjiOk));

  // ページが かわったら とじる
  // (ページの うごきが はじまる 前に。メニューが 右へ 帰る うごきは kirikae.css の mx-menu)
  useLayoutEffect(() => {
    ref.current?.close();
  }, [path]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const onClose = () => {
      setOpen(false);
      document.documentElement.classList.remove("mx-menu-open");
    };
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
  }, [host]);

  const show = () => {
    const d = ref.current;
    if (!d) return;
    if (typeof d.showModal === "function") d.showModal();
    else d.setAttribute("open", "");
    setOpen(true);
    document.documentElement.classList.add("mx-menu-open");
  };

  // 単元カード: いまの 学年で ゴールした 単元の 数(1単元 1まい)
  const cards = (areas[g] ?? []).flatMap((a) => a.ids);
  const got = cards.filter((id) => units[id]?.done).length;
  const cardSub = !cards.length
    ? undefined
    : got === cards.length
      ? `カードを ぜんぶ もらったよ!`
      : got === 0
        ? "たんげんを 1つ ゴールすると もらえるよ"
        : `カードを ${got}まい もらったよ`;


  return (
    <>
      <button type="button" className="mx-up mx-menu-btn" aria-label="メニュー" aria-haspopup="dialog" aria-expanded={open} onClick={show}>
        <svg viewBox="0 0 24 24" width={24} height={24} aria-hidden="true"><path d="M4 6.5h16M4 12h16M4 17.5h16" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" /></svg>
      </button>
      {host && createPortal(
      <dialog
        ref={ref}
        className="mx-menu"
        aria-label="メニュー"
        onCancel={(e) => {
          e.preventDefault();
          closeSoft(e.currentTarget);
        }}
        onClick={(e) => {
          // そとの くらい ところ・中の リンクを おしたら とじる
          if (e.target === e.currentTarget) closeSoft(ref.current);
          // リンクは ページが かわる ときに 一緒に とじる。いまの ページの リンクや、読みこみが おそい ときは 先に とじる
          else if ((e.target as HTMLElement).closest("a")) window.setTimeout(() => closeSoft(ref.current), 300);
        }}
      >
        <div className="mx-menu-in">
          <div className="mx-menu-top">
            <b>メニュー</b>
            <button type="button" className="mx-menu-close" onClick={() => closeSoft(ref.current)} autoFocus>
              <svg viewBox="0 0 24 24" width={18} height={18} aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" /></svg>
              とじる
            </button>
          </div>

          {last && !path.startsWith(last.path.replace(/\/+$/, "")) && (
            <Link href={last.path} className="mx-menu-resume">
              <span className="tx">
                <small>つづきから やる</small>
                <span>{bun(last.label)}</span>
              </span>
              <span className="ar" aria-hidden="true">→</span>
            </Link>
          )}

          {/* ならびは トップと 同じ(サイトマップの 正本 sitemap.ts。12/19 たか「どうせんが ばらばら」) */}
          {MICHI_GROUPS.map((gr) => (
            <div key={gr.key}>
              <h2 className="mx-menu-h">{bun(gr.name)}</h2>
              <ul className="mx-menu-list">
                {gr.items.map((x) => (
                  <Item key={x.key} href={x.href} here={path === x.href || path.startsWith(`${x.href}/`)} icon={<Illust name={`s-${x.subj}` as IllustName} size={36} />} title={bun(x.name)} sub={bun(x.span)} />
                ))}
              </ul>
            </div>
          ))}

          <h2 className="mx-menu-h">{bun("はらっぱに ある もの")}</h2>
          <ul className="mx-menu-list">
            {MONO.map((x) => (
              <Item key={x.key} href={x.href} here={path === x.href || path.startsWith(`${x.href}/`)} icon={<Illust name={MONO_ICON[x.key] ?? "book"} size={36} />} title={bun(x.name)} sub={bun(x.sub)} />
            ))}
            <Item href={`/manabi/card/${g}`} here={path.startsWith("/manabi/card/")} icon={<Illust name="hinopon" size={36} />} title={k(`${g}ねんせいの カード`)} sub={cardSub && k(cardSub)} />
            <Item href={`/manabi/drill/${g}`} here={path.startsWith("/manabi/drill/")} icon={<Illust name="pencil" size={36} />} title={k(`${g}ねんせいの ドリル`)} sub={k(g <= 3 ? "けいさんと かんじの もんだい" : "かんじの もんだい")} />
          </ul>

          <h2 className="mx-menu-h">{bun("学年{がくねん}で さがす")}</h2>
          <ul className="mx-menu-grades">
            {GRADES.map((x) => (
              <li key={x}>
                <Link href={`/manabi/nen/${x}`} aria-current={x === g ? "true" : undefined} aria-label={`${x}ねんせい`}>
                  <b>{x}</b>
                  <small>ねん</small>
                </Link>
              </li>
            ))}
          </ul>

          <button type="button" className="mx-menu-oto" role="switch" aria-checked={oto} onClick={() => setOto(!oto)}>
            <span>おと</span>
            <i aria-hidden="true" />
          </button>

          <ul className="mx-menu-sub">
            <li><Link href="/manabi">ホーム</Link></li>
            <li><Link href="/manabi/kiroku">きろくの かぎ</Link></li>
            <li><Link href="/manabi/about">{bun("おうちのかた・先生{せんせい}へ")}</Link></li>
          </ul>
        </div>
      </dialog>,
      host,
      )}
    </>
  );
}
