"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { useProgress } from "@/lib/manabi/progress";
import { bun } from "./bun";
import { Fragment } from "react";
import { Dekita } from "./Marks";

/*
 * 教科の もくじの「みち」。単元を くねくねの 1本道に ならべる(Speak・Duolingo を 参考に)。
 * - できた 単元は 丸も 名前の ふだも 教科の 色で ぬる(2026-12-16 たか「カード自体に色をつける方がわかりやすい」)
 * - まだの 単元は はい色。つぎに やる 単元だけ 大きく して、その 場で「はじめる」の カードを 出す
 * - 道の 線は、できた ところまで 教科の 色、その 先は はい色
 * - 丸も ふだも そのまま 単元へ 行く(えらんでから 押す、の 2だんかいに しない)
 * むかしの「ちず」の 教科ごとの 丸の 列と 同じ 役なので、ちずからは 外した(ちずは まちだけ)。
 */
/** みちの とちゅうに 置く「ばめん」(習った ことを くらしで 使う 場面。単元の すぐ あとに 出す) */
export type PathBamen = { /** 単元の まえに 置く(学期の はじめ) */ before?: boolean; slug: string; title: string; kisetsu: string; photo?: string };
export type PathUnit = { slug: string; no: number; title: string; label: string; photo?: string; tags: string[]; bamen?: PathBamen[] };
export type PathTerm = { name: string; units: PathUnit[] };

/** 丸の よこの ずれ(px)。左右 かわりばんこ。名前の ふだは 丸の よこの ひろい がわに おく */
const SWAY = [-52, 52];

const Check = ({ size = 30 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth={3.6} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function UnitPath({ course, terms, grade }: { course: string; terms: PathTerm[]; /** 3年から 分数で 数える(0 は 学年なし) */ grade?: number }) {
  const { units, last, lastDone } = useProgress();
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
  const bamenLi = (b: PathBamen, lineLit: boolean, off: number) => {
                    const bDone = !!units[`bamen/${b.slug}`]?.done;
                    return (
                      <li key={b.slug} className={`up-bamen${bDone ? " done" : ""}${lineLit ? " lit" : ""}`} style={{ ["--off" as string]: `${off}px` }}>
                        <Link href={`/manabi/bamen/${b.slug}`} className="up-bamen-card">
                          {b.photo && <Image src={b.photo} alt="" width={320} height={240} quality={75} sizes="120px" className="up-bamen-ph" />}
                          <span className="tx">
                            <small>{bDone ? "できた" : `ばめん・${b.kisetsu}`}</small>
                            <span className="t">{bun(b.title)}</span>
                            <span className="s">ならった ことを つかう ばめん</span>
                          </span>
                        </Link>
                      </li>
                    );
  };
  let i = 0;

  return (
    <div className="up">
      {/* きろくが ない ときは 出さない(はじめての 子には「0こ できた」を 見せない) */}
      {started && <p className="up-sum" aria-live="polite">
        <span className="up-bar" aria-hidden="true"><i style={{ width: `${all.length ? (got / all.length) * 100 : 0}%` }} /></span>
        <span>{(grade ?? 0) >= 3 ? <Dekita got={got} all={all.length} grade={grade} /> : <><b>{got}</b>こ できた(ぜんぶで {all.length}こ)</>}</span>
      </p>}
      {terms.map((t) => {
        const tGot = t.units.filter(done).length;
        return (
          <section key={t.name} className="up-term" aria-label={t.name}>
            <header className="up-band">
              <h2>{t.name}</h2>
              <span><Dekita got={tGot} all={t.units.length} grade={grade} /></span>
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
                // ゴールから もどって きた とき、いま おえた 丸を はねさせる
                const just = st === "done" && lastDone?.path === href(u);
                const word = st === "done" ? "できた" : st === "goal" ? (u === now ? "いま やって いる" : "つぎに やる") : "";
                return (
                  <Fragment key={u.slug}>
                  {u.bamen?.filter((b) => b.before).map((b) => bamenLi(b, lit, prevOff ?? off))}
                  <li ref={st === "goal" ? goalRef : undefined} className={`up-u ${st}${just ? " just" : ""}`} style={{ ["--off" as string]: `${off}px` }}>
                    {prevOff !== null && (
                      <svg className={`up-curve${lit ? " lit" : ""}`} viewBox="-100 0 200 40" width={200} height={40} aria-hidden="true">
                        <path d={`M${prevOff} 0 C${prevOff} 22 ${off} 18 ${off} 40`} />
                      </svg>
                    )}
                    {j < t.units.length - 1 && <span className={`up-line${nextLit ? " lit" : ""}`} aria-hidden="true" />}
                    <Link href={href(u)} className={`up-node${u.photo ? " ph" : ""}`} aria-label={`${u.no}. ${u.label}${word ? `(${word})` : ""}`}>
                      {u.photo ? (
                        <>
                          {/* 単元の 写真(Speak の 顔の 丸のように、どんな 単元かを 絵で)。まだの 単元は うすく */}
                          <Image src={u.photo} alt="" fill sizes="96px" quality={75} className="up-photo" />
                          {st === "done" ? <b className="up-badge"><Check size={18} /></b> : st !== "goal" && <b className="up-badge no">{u.no}</b>}
                        </>
                      ) : st === "done" ? <Check /> : <span>{u.no}</span>}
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
                  {u.bamen?.filter((b) => !b.before).map((b) => bamenLi(b, nextLit, off))}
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

