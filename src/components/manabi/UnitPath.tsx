"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useProgress } from "@/lib/manabi/progress";
import { bun } from "./bun";
import { MachiPiece, landmarkArt } from "./Machi";
import NakamaCard from "./NakamaCard";
import { cardsOf } from "@/lib/manabi/nakama-card";
import { Fragment } from "react";
import { DISTRICTS, PIECE_NAME, pieceOf as pieceKind } from "@/lib/manabi/machi";

/*
 * 教科の もくじの「みち」。単元を くねくねの 1本道に ならべる(Speak・Duolingo を 参考に)。
 * - できた 単元は 丸も 名前の ふだも 教科の 色で ぬる(2026-12-16 たか「カード自体に色をつける方がわかりやすい」)
 * - まだの 単元は はい色。つぎに やる 単元だけ 大きく して、その 場で「はじめる」の カードを 出す
 * - 道の 線は、できた ところまで 教科の 色、その 先は はい色
 * - 丸も ふだも そのまま 単元へ 行く(えらんでから 押す、の 2だんかいに しない)
 * むかしの「ちず」の 教科ごとの 丸の 列と 同じ 役なので、ちずからは 外した(ちずは まちだけ)。
 */
export type PathUnit = { slug: string; no: number; title: string; label: string; tags: string[] };
export type PathTerm = { name: string; units: PathUnit[] };

/** 丸の よこの ずれ(px)。左右 かわりばんこ。名前の ふだは 丸の よこの ひろい がわ、まちの ものは せまい がわに おく */
const SWAY = [-52, 52];

const Check = ({ size = 30 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth={3.6} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function UnitPath({ course, grade, terms, town }: { course: string; grade: number; terms: PathTerm[]; /** 学年の まちの かく(教科の key)。みちばたに まちの ものが ふえる */ town?: string }) {
  const d = town ? DISTRICTS[town] : undefined;
  const { units, last } = useProgress();
  const all = terms.flatMap((t) => t.units);
  const done = (u: PathUnit) => !!units[`${course}/${u.slug}`]?.done;
  const href = (u: PathUnit) => `/manabi/${course}/${u.slug}`;
  // とちゅうで さいごに ひらいた 単元が あれば それ、なければ まだの 1つめ
  const now = all.find((u) => !done(u) && units[`${course}/${u.slug}`] && last?.path === href(u));
  const goal = now ?? all.find((u) => !done(u));
  const started = all.some((u) => units[`${course}/${u.slug}`]);
  const got = all.filter(done).length;
  // とちゅうから ひらいた ときは、つぎの 丸まで みちを すすめて 見せる(さわって 下へ うごかさなくても「つづける」が 見える)
  const goalRef = useRef<HTMLLIElement>(null);
  const goalSlug = goal?.slug;
  useEffect(() => {
    if (!started || !goalSlug || !goalRef.current) return;
    const r = goalRef.current.getBoundingClientRect();
    if (r.top > 120 && r.bottom < window.innerHeight) return;
    goalRef.current.scrollIntoView({ block: "center", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [started, goalSlug]);
  // なかまカードは みちの ふしめ(はじめの 1こ・はんぶん・ぜんぶ)に おく。もらえる 数は できた 単元の 数
  const cards = d ? cardsOf(grade, d.key, all.length) : [];
  let i = 0;

  return (
    <div className="up">
      {/* きろくが ない ときは 出さない(はじめての 子には「0こ できた」を 見せない) */}
      {started && <p className="up-sum" aria-live="polite">
        <span className="up-bar" aria-hidden="true"><i style={{ width: `${all.length ? (got / all.length) * 100 : 0}%` }} /></span>
        <span><b>{got}</b>こ できた(ぜんぶで {all.length}こ)</span>
      </p>}
      {d && (
        <div className="up-town">
          <svg viewBox="-40 -54 80 58" width={112} height={81} aria-hidden="true">{landmarkArt(d.landmark, d)}</svg>
          <p><b>{d.place}</b>{bun("たんげんを おえると、みちばたに まちの ものが 1つ たつよ。")}</p>
        </div>
      )}
      {terms.map((t) => {
        const tGot = t.units.filter(done).length;
        return (
          <section key={t.name} className="up-term" aria-label={t.name}>
            <header className="up-band">
              <h2>{t.name}</h2>
              <span>{tGot}こ できた(ぜんぶで {t.units.length}こ)</span>
            </header>
            <ol className="up-path">
              {t.units.map((u, j) => {
                const k = i++;
                const off = SWAY[k % SWAY.length];
                const prevOff = j === 0 ? null : SWAY[(k - 1) % SWAY.length];
                const st = done(u) ? "done" : u === goal ? "goal" : "";
                // ここまでの 線: まえの 単元が できて いれば 色を つける
                const lit = j > 0 && done(t.units[j - 1]);
                const nextLit = st === "done" && j < t.units.length - 1;
                // 名前の ふだを 丸の どちらに 出すか(丸が 左なら 右)。ふだの 下や 丸の あいだに 置くと、どの 丸の 名前か わからない(2026-12-16 たか)
                const side = off < 0 ? "r" : "l";
                const word = st === "done" ? "できた" : st === "goal" ? (u === now ? "いま やって いる" : "つぎに やる") : "";
                const card = cards.find((c) => c.need === k + 1);
                return (
                  <Fragment key={u.slug}>
                  <li ref={st === "goal" ? goalRef : undefined} className={`up-u ${st}`} style={{ ["--off" as string]: `${off}px` }}>
                    {prevOff !== null && (
                      <svg className={`up-curve${lit ? " lit" : ""}`} viewBox="-100 0 200 40" width={200} height={40} aria-hidden="true">
                        <path d={`M${prevOff} 0 C${prevOff} 22 ${off} 18 ${off} 40`} />
                      </svg>
                    )}
                    {j < t.units.length - 1 && <span className={`up-line${nextLit ? " lit" : ""}`} aria-hidden="true" />}
                    {d && st !== "goal" && (
                      <span className={`up-spot ${side === "r" ? "l" : "r"}`} aria-hidden={st !== "done"}>
                        {st === "done" ? <MachiPiece k={d.key} i={u.no - 1} size={64} /> : <i />}
                        {st === "done" && <span className="mx-sr">{bun(PIECE_NAME[pieceKind(d.key, u.no - 1)])}が たった</span>}
                      </span>
                    )}
                    <Link href={href(u)} className="up-node" aria-label={`${u.no}. ${u.label}${word ? `(${word})` : ""}`}>
                      {st === "done" ? <Check /> : <span>{u.no}</span>}
                    </Link>
                    {st === "goal" ? (
                      <div className="up-card">
                        <small>{now ? "つづきから" : started ? "つぎは これ" : "ここから はじめよう"}</small>
                        <span className="t">{bun(u.title)}</span>
                        {/* 中みは ボタンに 見えない ように、ふつうの 文字で */}
                        {u.tags.length > 0 && <span className="tags">{u.tags.join("・")}</span>}
                        <Link href={href(u)} className="up-go">{now ? "つづける" : "はじめる"}</Link>
                      </div>
                    ) : (
                      <Link href={href(u)} className={`up-tag ${side}`} tabIndex={-1} aria-hidden="true">
                        {st === "done" && <em>できた</em>}
                        <span>{bun(u.title)}</span>
                      </Link>
                    )}
                  </li>
                  {card && (
                    <li className="up-stop" style={{ ["--off" as string]: `${off}px` }}>
                      {j < t.units.length - 1 && <span className={`up-line${nextLit ? " lit" : ""}`} aria-hidden="true" />}
                      <Link href={`/manabi/card/${grade}`} className="up-stop-card" aria-label={got >= card.need ? "なかまカードを もらった" : `あと ${card.need - got}こ おえると なかまカードが もらえる`}>
                        <small>{got >= card.need ? "もらった カード" : `あと ${card.need - got}こで カード`}</small>
                        <NakamaCard card={card} got={got >= card.need} />
                      </Link>
                    </li>
                  )}
                  </Fragment>
                );
              })}
            </ol>
          </section>
        );
      })}
      {got === all.length && all.length > 0 && <p className="up-all">ぜんぶ できたね。すきな たんげんを もう いちど やっても いいよ。</p>}
      <p className="up-note">いろが ついた ところは、さいごまで できた たんげん。しるしは この たんまつの 中だけに のこるよ。</p>
    </div>
  );
}

