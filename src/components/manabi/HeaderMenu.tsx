"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { useProgress } from "@/lib/manabi/progress";
import { gk } from "@/lib/manabi/gakunen-ji";
import { Illust, type IllustName } from "./Illust";
import KagiPic from "./KagiPic";
import { bun } from "./bun";
import { otoOn, setOto } from "@/lib/manabi/oto";

/*
 * ヘッダーの「メニュー」(ハンバーガー。≡ だけで 字は 書かない。たか 12/16「子どもの 方が リテラシー 高い」)。どの ページからでも、同じ 場所で ひらける。
 * 2026-12 たか「なかまカードは いいけど、どこから 見るのか わかりづらい。メニューに 入れたら」。
 * 中みは「いまの 学年で いける ところ」を 上に、学年を かえる・おうちのかたへ を 下に。
 * カード(単元を ゴールすると 1まい)は あつめた 数を 出して、つづけたく なるように する。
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

  const nenHref = `/manabi/nen/${g}`;
  const kanjiHref = g === 1 ? "/manabi/kanji" : `/manabi/kanji/${g}`;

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
            <Item href={`/manabi/card/${g}`} here={path === `/manabi/card/${g}`} icon={<Illust name="hinopon" size={36} />} title="カード" sub={cardSub && bun(cardSub)} />
            {g >= 3 && <Item href="/manabi/chizucho" here={path === "/manabi/chizucho"} icon={<Illust name="map" size={36} />} title={bun("地図帳{ちずちょう}")} sub={bun("日本{にほん}の 都道府県{とどうふけん}を しらべよう")} />}
            <Item href="/manabi/zukan" here={path === "/manabi/zukan"} icon={<Illust name="flower" size={36} />} title="くさばなと むしの ずかん" sub="みつけた くさばなや むしを あつめよう" />
            <Item href={`/manabi/drill/${g}`} here={path === `/manabi/drill/${g}`} icon={<Illust name="pencil" size={36} />} title="れんしゅう ドリル" sub={g <= 3 ? "けいさんと かんじの もんだい" : k("かんじの もんだい")} />
            <Item href={kanjiHref} here={path === kanjiHref} icon={<Illust name="notebook" size={36} />} title={k(`${g}ねんせいの かんじ`)} sub={k("かきじゅんと よみかた")} />
            <Item href="/manabi/kiroku" here={path === "/manabi/kiroku"} icon={<KagiPic i={52} size={36} />} title="きろくの かぎ" sub="タブレットや スマホを かえても つづきから" />
          </ul>

          {/* 12/18 たか「お金・社会、情報、英語で話そう、道徳は『現代を生きる力』みたいなまとめ方でも」 */}
          <h2 className="mx-menu-h">{bun("いまを 生{い}きる 力{ちから}")}</h2>
          <ul className="mx-menu-list">
            <Item href="/manabi/joho" here={path.startsWith("/manabi/joho")} icon={<Illust name={"s-joho" as IllustName} size={36} />} title="じょうほう" sub={k("けんさく・ネットの きまり・SNS")} />
            <Item href="/manabi/okane" here={path.startsWith("/manabi/okane")} icon={<Illust name={"s-okane" as IllustName} size={36} />} title="おかね・しゃかい" sub={k("おかねの つかいかたと しごと")} />
            <Item href="/manabi/eigo" here={path === "/manabi/eigo"} icon={<Illust name={"s-gaikoku" as IllustName} size={36} />} title={k("えいごで はなそう")} sub={k("こえで えいごの おしゃべり")} />
            <Item href="/manabi/doutoku" here={path.startsWith("/manabi/doutoku")} icon={<Illust name={"s-doutoku" as IllustName} size={36} />} title="どうとく" sub={bun("こころと くらしの 問{と}い")} />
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

          <button type="button" className="mx-menu-oto" role="switch" aria-checked={oto} onClick={() => setOto(!oto)}>
            <span>おと</span>
            <i aria-hidden="true" />
          </button>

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
