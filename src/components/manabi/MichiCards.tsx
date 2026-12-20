import Link from "next/link";
import Image from "next/image";
import { bun } from "./bun";
import { MICHI_GROUPS, MONO, type MichiItem } from "@/lib/manabi/sitemap";
import { findRoad } from "@/lib/manabi/michi-road";
import { roadCourses } from "@/lib/manabi/michi-units";
import MichiProg from "./MichiProg";
import "./ooui.css";

/*
 * みちカード・ものカード(デザインシステムの「もの」の 一覧での 見え方。設計書 6.1)。
 * トップと 学年の ページで 同じ 部品を つかう(同じ ものは どこでも 同じ 見え方)。
 * 形: 絵 1まい(教科の 顔、注文 K の 静物) + 題(学ぶ もの の 名前) + 学年の 丸 ①〜⑥(その みちに ある 学年だけ こく)。
 * 12/20 たか「各道に3画像あってごちゃごちゃ、以前作ったシンプルな画像に」「『1年生から』ではなく ①②③④⑤⑥ みたいなデザインに」
 */

/** 教科の 顔(public/manabi/photo/kyouka-<face>.webp)。英語の みちと 英語で 話そうは 別の 顔 */
const faceOf = (m: MichiItem) => `/manabi/photo/kyouka-${m.key === "hanasou" ? "hanasou" : m.subj}.webp`;

/**
 * 学年の しるし。その みちで 学べる 学年の 数字を「年生」の 札に ならべる(ない 学年は うすく)。
 * 12/20 たか「①〜⑥が 進捗に みえる。進捗に 見えない ように」→ ぬった 丸を ならべると 段の 進み(ステッパー)に 見える ので、
 * ぬりの ない 数字の 札に した。進みぐあいは 別の バー(MichiProg)
 */
export function NenDots({ grades, now }: { grades: number[]; /** 学年の ページ: いま 見て いる 学年 */ now?: number }) {
  const lo = Math.min(...grades), hi = Math.max(...grades);
  return (
    <span className="ob-nen" role="img" aria-label={lo === hi ? `${lo}年生` : `${lo}年生から ${hi}年生`}>
      <span aria-hidden="true">
        {[1, 2, 3, 4, 5, 6].map((g) => (
          <i key={g} className={`${grades.includes(g) ? "on" : ""}${g === now ? " now" : ""}`}>
            {g}
          </i>
        ))}
      </span>
      <small aria-hidden="true">{bun("年生{ねんせい}")}</small>
    </span>
  );
}

/** みちの 単元(きろくの 鍵)。進みぐあいの バーに つかう。おかね・じょうほう・えいごで はなそう は みちの 形が ちがう ので なし */
const unitIds = (m: MichiItem) => {
  const r = m.road && findRoad(m.road);
  return r ? roadCourses(r).flatMap((c) => c.units.map((u) => `${c.slug}/${u.slug}`)) : [];
};

/** みちの 一覧(まとまりごと)。grade を わたすと、その 学年が ある みちだけ、その 学年の ところから */
export function MichiList({ grade, kara }: { grade?: number; /** みちの key → ?kara= の 教科(学年の ページ) */ kara?: Record<string, string> }) {
  const groups = MICHI_GROUPS.map((g) => ({ ...g, items: g.items.filter((x) => !grade || x.grades.includes(grade)) })).filter((g) => g.items.length);
  const href = (x: MichiItem) => (kara?.[x.key] ? `${x.href}?kara=${kara[x.key]}` : x.href);
  return (
    <>
      {groups.map((g) => (
        <section key={g.key} className="ob-group" aria-label={g.name.replace(/\{[^}]*\}/g, "")}>
          <h3 className="ob-group-h mx-reveal">{bun(g.name)}</h3>
          <ul className="ob-mono">
            {g.items.map((m) => (
              <li key={m.key} className={`mx-reveal mx-s-${m.subj}`}>
                <Link href={href(m)}>
                  <span className="face" aria-hidden="true">
                    <Image src={faceOf(m)} alt="" width={320} height={320} sizes="(max-width: 720px) 45vw, 240px" quality={85} />
                  </span>
                  <b>{bun(m.name)}</b>
                  <NenDots grades={m.grades} now={grade} />
                  <MichiProg ids={unitIds(m)} />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}

/** ものの 顔: 絵 1まい か、字 1つ。漢字・ひらがなも ほかの カードと 同じ 静物写真に そろえた(たか 12/20「この二つの画像もつくってね」、字は 写さない) */
const MONO_FACE: Record<string, string> = {
  kanji: "/manabi/photo/kyouka-kanji.webp",
  kotoba: "/manabi/photo/kyouka-kotoba.webp",
  zukan: "/manabi/zukan/zukan-hotokenoza.webp",
  chizucho: "/manabi/photo/chizucho-13.webp",
};

/** はらっぱに ある もの(漢字・ひらがな・草花と虫・地図) */
export function MonoList() {
  return (
    <ul className="ob-mono">
      {MONO.map((m) => (
        <li key={m.key} className="mx-reveal">
          <Link href={m.href}>
            <span className="face" aria-hidden="true">
              {MONO_FACE[m.key]?.startsWith("/") ? <Image src={MONO_FACE[m.key]} alt="" width={320} height={320} sizes="(max-width: 720px) 45vw, 240px" quality={85} /> : <span className="ji">{MONO_FACE[m.key]}</span>}
            </span>
            <b>{bun(m.name)}</b>
            <small>{bun(m.sub)}</small>
          </Link>
        </li>
      ))}
    </ul>
  );
}
