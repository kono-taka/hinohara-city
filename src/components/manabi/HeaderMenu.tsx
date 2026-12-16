"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { useProgress } from "@/lib/manabi/progress";
import { cardsOf } from "@/lib/manabi/nakama-card";
import { useCardSeen } from "@/lib/manabi/card-seen";
import { gk } from "@/lib/manabi/gakunen-ji";
import { Illust, type IllustName } from "./Illust";
import { bun } from "./bun";

/*
 * ヘッダーの「メニュー」(ハンバーガー。≡ だけで 字は 書かない。たか 12/16「子どもの 方が リテラシー 高い」)。どの ページからでも、同じ 場所で ひらける。
 * 2026-12 たか「なかまカードは いいけど、どこから 見るのか わかりづらい。メニューに 入れたら」。
 * 中みは「いまの 学年で いける ところ」を 上に、学年を かえる・おうちのかたへ を 下に。
 * なかまカードは あつめた 数を 出して、つづけたく なるように する。
 * <dialog> の showModal で ひらく(Esc・フォーカスは ブラウザまかせ)。ヘッダーの nav の きまりが かからないように、
 * dialog は .mx の すぐ 下に 出す(portal)。
 */
export type MenuArea = { key: string; total: number; ids: string[] };

const GRADES = [1, 2, 3, 4, 5, 6] as const;

const noop = () => () => {};
/** dialog を 出す 先(.mx)。サーバーと さいしょの 描画では まだ ない */
function useHost(): Element | null {
  return useSyncExternalStore(noop, () => document.querySelector(".mx"), () => null);
}

function MapIcon() {
  return (
    <svg viewBox="0 0 48 48" width={36} height={36} aria-hidden="true" style={{ display: "block", flex: "none" }}>
      <path d="M17 9 6 13v27l11-4 14 4 11-4V9l-11 4-14-4Z" fill="#cfe9c4" stroke="#3d7a3a" strokeWidth={2.6} strokeLinejoin="round" />
      <path d="M17 9v27M31 13v27" stroke="#3d7a3a" strokeWidth={2.6} />
      <circle cx="24" cy="22" r="4" fill="#ef6b4a" />
    </svg>
  );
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
  const { units, last } = useProgress();
  const g = grade;
  const host = useHost();
  const k = (s: string) => bun(gk(s, kanjiOk));

  // ページが かわったら とじる
  useEffect(() => {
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

  // なかまカード: いまの 学年で もらった 数(「あと なんこ」は かくごとに ちがうので 言わない)
  const cards = (areas[g] ?? []).flatMap((a) => {
    const done = a.ids.filter((id) => units[id]?.done).length;
    return cardsOf(g, a.key, a.total).map((c) => ({ got: done >= c.need }));
  });
  const got = cards.filter((c) => c.got).length;
  // まだ カードの ページで 見て いない カードが あるか(メニューの ボタンにも しるし)
  const seen = useCardSeen(g);
  const fresh = seen !== null && got > seen ? got - seen : 0;
  const cardSub = !cards.length
    ? undefined
    : got === cards.length
      ? `カードを ぜんぶ もらったよ!`
      : got === 0
        ? "べんきょうを 1つ おわると もらえるよ"
        : `カードを ${got}まい もらったよ`;

  const nenHref = `/manabi/nen/${g}`;
  const kanjiHref = g === 1 ? "/manabi/kanji" : `/manabi/kanji/${g}`;

  return (
    <>
      <button type="button" className="mx-up mx-menu-btn" aria-label="メニュー" aria-haspopup="dialog" aria-expanded={open} onClick={show}>
        <svg viewBox="0 0 24 24" width={24} height={24} aria-hidden="true"><path d="M4 6.5h16M4 12h16M4 17.5h16" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" /></svg>
        {fresh > 0 && <i className="mx-menu-dot" aria-label={`あたらしい カードが ${fresh}まい あるよ`}>{fresh}</i>}
      </button>
      {host && createPortal(
      <dialog
        ref={ref}
        className="mx-menu"
        aria-label="メニュー"
        onClick={(e) => {
          // そとの くらい ところ・中の リンクを おしたら とじる
          if (e.target === e.currentTarget || (e.target as HTMLElement).closest("a")) ref.current?.close();
        }}
      >
        <div className="mx-menu-in">
          <div className="mx-menu-top">
            <b>メニュー</b>
            <button type="button" className="mx-menu-close" onClick={() => ref.current?.close()} autoFocus>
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

          <h2 className="mx-menu-h">{k(`${g}ねんせい`)}</h2>
          <ul className="mx-menu-list">
            <Item href={nenHref} here={path === nenHref} icon={<Illust name="book" size={36} />} title={k(`${g}ねんせいの べんきょう`)} sub={k("こくご・さんすう など")} />
            <Item href={`/manabi/chizu/${g}`} here={path === `/manabi/chizu/${g}`} icon={<MapIcon />} title={k(`${g}ねんせいの ちず`)} sub="べんきょうが おわると、まちに いえや おみせが たつよ" />
            <Item href={`/manabi/card/${g}`} here={path === `/manabi/card/${g}`} icon={<Illust name="hinopon" size={36} />} title="なかまカード" sub={cardSub && bun(cardSub)} badge={fresh > 0 ? "あたらしい カード!" : undefined} />
            <Item href="/manabi/zukan" here={path === "/manabi/zukan"} icon={<Illust name="flower" size={36} />} title="くさばなと むしの ずかん" sub="みつけた くさばなや むしを あつめよう" />
            <Item href={`/manabi/drill/${g}`} here={path === `/manabi/drill/${g}`} icon={<Illust name="pencil" size={36} />} title="れんしゅう ドリル" sub={g <= 3 ? "けいさんと かんじの もんだい" : k("かんじの もんだい")} />
            <Item href={kanjiHref} here={path === kanjiHref} icon={<Illust name="notebook" size={36} />} title={k(`${g}ねんせいの かんじ`)} sub={k("かきじゅんと よみかた")} />
            <Item href="/manabi/eigo" here={path === "/manabi/eigo"} icon={<Illust name={"s-gaikoku" as IllustName} size={36} />} title={k("えいごで はなそう")} sub={k("こえで えいごの おしゃべり")} />
          </ul>

          <h2 className="mx-menu-h">ほかの がくねんを みる</h2>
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

          <ul className="mx-menu-sub">
            <li><Link href="/manabi">いちばん さいしょの ページ</Link></li>
            <li><Link href="/manabi/about">{bun("おうちのかた・先生{せんせい}へ")}</Link></li>
          </ul>
        </div>
      </dialog>,
      host,
      )}
    </>
  );
}
