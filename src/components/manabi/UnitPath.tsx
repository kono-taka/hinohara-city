"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { idOfPath, useProgress } from "@/lib/manabi/progress";
import { komaHref } from "@/lib/manabi/michi-next";
import { MICHI_TITLE } from "@/lib/manabi/koma";
import { bun, plain } from "./bun";
import { fuda } from "./fuda";
import { Fragment } from "react";
import { Dekita } from "./Marks";
import NazoZu from "./NazoZu";
import type { NazoZu as Zu } from "@/lib/manabi/types";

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
/** 単元を こま(数分の まとまり)に 分けた ときの 1つ(koma.ts) */
export type PathKoma = { kind: "hajime" | "steps" | "matome" | "renshu"; label: string };
export type PathUnit = { /** 学年の ない みちで、単元の 教科(なければ course) */ course?: string; slug: string; no: number; title: string; label: string; photo?: string; tags: string[]; bamen?: PathBamen[]; /** こまに 分けた 単元。丸は こまごとに 1つ */ koma?: PathKoma[];
  /** 学年の ない みち: 単元の 入口の なぞ(つぎの カードに 絵と 1行で 出す) */ nazo?: { zu: Zu; imi: string; line: string };
  /** 学年の ない みち: この 単元の あとに おく ふりかえりの 丸(furikaeri.ts) */ furi?: PathFuri };
/** ふりかえりの 丸(前の なぞを まぜて とく) */
export type PathFuri = { id: string; href: string };
/** みちの 丸 1つ(単元 まるごと、または 単元の 中の 1こま) */
type Node = { u: PathUnit; ki?: number; first: boolean; last: boolean; /** ふりかえりの 丸 */ f?: PathFuri };
export type PathTerm = { name: string; /** 区切りの ひとこと(柱の 道) */ lead?: string; units: PathUnit[] };

/** 丸の よこの ずれ(px)。左右 かわりばんこ。名前の ふだは 丸の よこの ひろい がわに おく */
const SWAY = [-52, 52];

const Check = ({ size = 30 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth={3.6} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** ふりかえりの 丸の しるし(まわる 矢じるし) */
const FuriGlyph = () => (
  <svg viewBox="0 0 24 24" width={30} height={30} aria-hidden="true">
    <path d="M19 12a7 7 0 1 1-2.1-5M19 4.5V8h-3.5" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** こまの 丸の しるし(白ぬき)。はじめは 写真、まとめ=本、れんしゅう=えんぴつ、ステップ=ほし */
const KomaGlyph = ({ kind }: { kind: PathKoma["kind"] }) => (
  <svg viewBox="0 0 24 24" width={26} height={26} aria-hidden="true">
    {kind === "matome" ? (
      <path d="M4 5.5c2.6-1 5.3-1 8 .8 2.7-1.8 5.4-1.8 8-.8v13c-2.6-1-5.3-1-8 .8-2.7-1.8-5.4-1.8-8-.8z M12 6.3v13" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinejoin="round" />
    ) : kind === "renshu" ? (
      <path d="M15.5 4.5l4 4L9 19l-5 1 1-5z M13.5 6.5l4 4" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinejoin="round" strokeLinecap="round" />
    ) : (
      <path d="M12 3.5l2.5 5.2 5.7.8-4.1 4 1 5.6-5.1-2.7-5.1 2.7 1-5.6-4.1-4 5.7-.8z" fill="currentColor" />
    )}
  </svg>
);

export default function UnitPath({ course, terms, grade, startAt, jump, tobi, sway, name = MICHI_TITLE }: { /** 学年を えらんで 来た とき: その 学年の 1つめの 単元(id)。進みぐあいより 先に、そこから 先の まだの 丸を「つぎ」に する */ jump?: string; /** 丸の よこの ずれ(k 番目の 丸)。ない ときは 左右 かわりばんこ(ワールドマップの みちは 大きく まがる 形、MichiWorld.tsx) */ sway?: (k: number) => number; /** 上の 呼び名(null で 出さない) */ name?: string | null; course: string; terms: PathTerm[]; /** 3年から 分数で 数える(0 は 学年なし) */ grade?: number; /** 学年の ない みち: はじめに こたえた 学年の 1つめの 単元(id)。そこから 先の まだの 丸を「つぎ」に する */ startAt?: string; /** 学年の ない みち: 「もう わかる」の たしかめの ページ */ tobi?: (u: PathUnit) => string | undefined }) {
  const { units, last, lastDone } = useProgress();
  const all = terms.flatMap((t) => t.units);
  const uid = (u: PathUnit) => `${u.course ?? course}/${u.slug}`;
  const done = (u: PathUnit) => !!units[uid(u)]?.done;
  const href = (u: PathUnit) => `/manabi/${u.course ?? course}/${u.slug}`;
  // 丸の ならび。こまに 分けた 単元は こまごとに 丸を 1つ
  const nodesOf = (u: PathUnit): Node[] => [
    ...(u.koma ? u.koma.map((_, ki) => ({ u, ki, first: ki === 0, last: ki === u.koma!.length - 1 })) : [{ u, first: true, last: true }]),
    ...(u.furi ? [{ u, f: u.furi, first: false, last: true }] : []),
  ];
  const nodes = all.flatMap(nodesOf);
  const nDone = (x: Node) => (x.f ? !!units[x.f.id]?.done : done(x.u)) || (x.ki !== undefined && !!units[uid(x.u)]?.koma?.includes(x.ki));
  const nHref = (x: Node) => (x.f ? x.f.href : komaHref(href(x.u), x.ki ?? 0));
  // とちゅうで さいごに ひらいた 単元が あれば その つぎの 丸、なければ まだの 1つめ
  const nowUnit = all.find((u) => !done(u) && units[uid(u)] && last && idOfPath(last.path) === uid(u));
  const now = nowUnit && nodes.find((x) => x.u === nowUnit && !x.f && !nDone(x));
  const started = all.some((u) => units[uid(u)]);
  // 学年の ない みち: はじめは こたえた 学年の 頭から、そのあとは いちばん 先の できた 丸の つぎから(とびこえた 先へ 進む)
  const lastDoneAt = nodes.reduce((m, x, k) => (nDone(x) ? k : m), -1);
  const from = !tobi ? 0 : started ? lastDoneAt + 1 : startAt ? Math.max(0, nodes.findIndex((x) => uid(x.u) === startAt)) : 0;
  // いま おえた 単元が あれば その つぎから(先の 単元を 先に おえて いても、もどって といた 所の つぎへ。たか 12/19「1→6→2 と やると 7に 飛ばされる」)
  const justId = lastDone ? idOfPath(lastDone.path) : undefined;
  const justAt = justId ? nodes.reduce((m, x, k) => (uid(x.u) === justId ? k : m), -1) : -1;
  const afterJust = justAt >= 0 ? nodes.slice(justAt + 1).find((x) => !nDone(x)) : undefined;
  const jumpAt = jump ? nodes.findIndex((x) => uid(x.u) === jump) : -1;
  const jumpGoal = jumpAt >= 0 ? nodes.slice(jumpAt).find((x) => !nDone(x)) : undefined;
  const goal = jumpGoal ?? now ?? afterJust ?? nodes.slice(from).find((x) => !nDone(x)) ?? nodes.find((x) => !nDone(x));
  const got = all.filter(done).length;
  const nazoZu = (x: Node) => !!x.u.nazo && x.first && !(x.u.nazo.zu.k === "fig" && x.u.nazo.zu.flash);
  // とちゅうから ひらいた ときは、つぎの 丸まで みちを すすめて 見せる(さわって 下へ うごかさなくても「つづける」が 見える)
  const goalRef = useRef<HTMLLIElement>(null);
  const moved = useRef(false);
  const goalSlug = goal ? nHref(goal) : undefined;
  useEffect(() => {
    if ((!started && !startAt && !jump) || !goalSlug || !goalRef.current) return;
    // 開いた ときは すぐ その 場所に(ページが 入って きた あとに 画面が 動きだすと 落ちつかない)。地図が 落ちついた ときに もう 一度 合わせる(MichiWorld)
    const first = !moved.current;
    moved.current = true;
    if (first) goalRef.current.dataset.go = "";
    const r = goalRef.current.getBoundingClientRect();
    if (r.top > 120 && r.bottom < window.innerHeight) return;
    goalRef.current.scrollIntoView({ block: "center", behavior: first || window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [started, startAt, jump, goalSlug]);
  const bamenLi = (b: PathBamen, lineLit: boolean, off: number) => {
                    const bDone = !!units[`bamen/${b.slug}`]?.done;
                    return (
                      <li key={b.slug} className={`up-bamen${bDone ? " done" : ""}${lineLit ? " lit" : ""}`} style={{ ["--off" as string]: `${off}px` }}>
                        <Link href={`/manabi/bamen/${b.slug}`} className="up-bamen-card">
                          {b.photo && <Image src={b.photo} alt="" width={320} height={240} quality={75} sizes="120px" className="up-bamen-ph" />}
                          <span className="tx">
                            <small>{`ばめん・${b.kisetsu}`}</small>
                            <span className="t">{bun(b.title)}</span>
                            <span className="s">{bun("習{なら}った ことを 使{つか}う ばめん")}</span>
                          </span>
                        </Link>
                      </li>
                    );
  };
  let i = 0;

  return (
    <div className="up">
      {/* 道の 呼び名を もくじにも 出す(子ども役レビュー「みちに もどるの みちが どこか わからない」) */}
      {name && <p className="up-name">{name}</p>}
      {/* きろくが ない ときは 出さない(はじめての 子には「0こ できた」を 見せない)。学年の ない みち(name=null)は 上の「とけた」の 数と 同じ ことに なるので 出さない(子ども役レビュー 12/19) */}
      {/* 地図の 上(sway あり)は トップの みちカードと 同じ 形: 細い バー+「とけた 数/ぜんぶ」(たか 12/20「進捗は 進捗で べつの インジケータ」) */}
      {started && name !== null && <p className={`up-sum${sway ? " prog" : ""}`} aria-live="polite" aria-label={sway ? `${all.length}この うち ${got}こ できた` : undefined}>
        <span className="up-bar" aria-hidden="true"><i style={{ width: `${all.length ? (got / all.length) * 100 : 0}%` }} /></span>
        <span>{sway ? <>{got}/{all.length}</> : (grade ?? 0) >= 3 ? <Dekita got={got} all={all.length} grade={grade} /> : <><b>{got}</b>こ できた(ぜんぶで {all.length}こ)</>}</span>
      </p>}
      {terms.map((t) => {
        const tGot = t.units.filter(done).length;
        return (
          <section key={t.name || "michi"} className="up-term" aria-label={t.name ? plain(t.name) : undefined}>
            {/* 学年の ない みちは 看板を 出さない(学年は 大人の 区切り。2026-12-19 設計案「さんすうの みちを作り直す」) */}
            {t.name && (
              <header className="up-band">
                <h2>{bun(t.name)}</h2>
                {!tobi && <span><Dekita got={tGot} all={t.units.length} grade={grade} /></span>}
              </header>
            )}
            {t.lead && <p className="up-lead">{bun(t.lead)}</p>}
            <ol className="up-path">
              {t.units.flatMap(nodesOf).map((x, j, list) => {
                const u = x.u;
                const k = i++;
                const swayOf = (q: number) => (sway ? sway(q) : SWAY[q % SWAY.length]);
                const off = swayOf(k);
                const prevOff = j === 0 ? null : swayOf(k - 1);
                const st = nDone(x) ? "done" : goal && nHref(x) === nHref(goal) ? "goal" : "";
                // ここまでの 線: まえの 丸が できて いれば 色を つける
                const lit = j > 0 && nDone(list[j - 1]);
                const nextLit = st === "done" && j < list.length - 1;
                // 名前の ふだを 丸の どちらに 出すか(丸が 左なら 右)。ふだの 下や 丸の あいだに 置くと、どの 丸の 名前か わからない(2026-12-16 たか)
                const side = off < 0 ? "r" : "l";
                // ゴール・こまの おわりから もどって きた とき、いま おえた 丸を はねさせる
                const just = st === "done" && (lastDone?.path === nHref(x) || (x.ki !== undefined && last?.path === nHref(x)));
                const word = st === "done" ? "できた" : st === "goal" ? (now ? "いま やって いる" : "つぎに やる") : "";
                // こまの 2つめから あとは 小さな 丸(写真は 単元の はじめの 丸だけ。名前の ふだも はじめの 丸だけ)
                const sub = !x.first;
                const kn = u.koma?.length ?? 1;
                if (x.f) {
                  return (
                    <li key={nHref(x)} ref={st === "goal" ? goalRef : undefined} className={`up-u up-furi ${st}${just ? " just" : ""}`} style={{ ["--off" as string]: `${off}px` }}>
                      <svg className={`up-curve${lit ? " lit" : ""}`} viewBox="-100 0 200 40" width={200} height={40} aria-hidden="true">
                        <path d={`M${prevOff ?? off} 0 C${prevOff ?? off} 22 ${off} 18 ${off} 40`} />
                      </svg>
                      {j < list.length - 1 && <span className={`up-line${nextLit ? " lit" : ""}`} aria-hidden="true" />}
                      <Link href={nHref(x)} className="up-node" aria-label={`ふりかえり${word ? `(${word})` : ""}`}>
                        {st === "done" ? <Check size={28} /> : <FuriGlyph />}
                      </Link>
                      {st === "goal" ? (
                        <div className="up-card">
                          <small>ふりかえり</small>
                          <span className="t">{bun("前{まえ}に といた 問題{もんだい}を 3つ、もう 一度{いちど} とくよ")}</span>
                          <Link href={nHref(x)} className="up-go">はじめる</Link>
                        </div>
                      ) : (
                        <Link href={nHref(x)} className={`up-tag ${side}`} tabIndex={-1} aria-hidden="true">
                          <span>ふりかえり</span>
                        </Link>
                      )}
                    </li>
                  );
                }
                return (
                  <Fragment key={nHref(x)}>
                  {x.first && u.bamen?.filter((b) => b.before).map((b) => bamenLi(b, lit, prevOff ?? off))}
                  <li ref={st === "goal" ? goalRef : undefined} className={`up-u ${st}${just ? " just" : ""}${sub ? " sub" : ""}${x.first && j > 0 && u.koma ? " head" : ""}`} style={{ ["--off" as string]: `${off}px` }}>
                    {prevOff !== null && (
                      <svg className={`up-curve${lit ? " lit" : ""}`} viewBox="-100 0 200 40" width={200} height={40} aria-hidden="true">
                        <path d={`M${prevOff} 0 C${prevOff} 22 ${off} 18 ${off} 40`} />
                      </svg>
                    )}
                    {j < list.length - 1 && <span className={`up-line${nextLit ? " lit" : ""}${!x.last ? " in" : ""}`} aria-hidden="true" />}
                    <Link href={nHref(x)} className={`up-node${u.photo && !sub ? " ph" : ""}`} aria-label={`${u.no}. ${u.label}${x.ki !== undefined ? ` その${x.ki + 1}(ぜんぶで ${kn}つ)` : ""}${word ? `(${word})` : ""}`}>
                      {u.photo && !sub ? (
                        <>
                          {/* 単元の 写真(Speak の 顔の 丸のように、どんな 単元かを 絵で)。まだの 単元は うすく */}
                          <Image src={u.photo} alt="" fill sizes="96px" quality={75} className="up-photo" />
                          {/* こまに 分けた 単元の 写真の 丸は、単元ぜんぶ できた ときだけ チェック(1こめだけで チェックに しない) */}
                          {(u.koma ? done(u) : st === "done") ? <b className="up-badge"><Check size={18} /></b> : st !== "goal" && <b className="up-badge no">{u.no}</b>}
                        </>
                      ) : st === "done" ? <Check size={sub ? 26 : 30} /> : sub && u.koma ? <KomaGlyph kind={u.koma[x.ki!].kind} /> : <span>{u.no}</span>}
                    </Link>
                    {st === "goal" ? (
                      <div className="up-card">
                        {/* 「つぎは これ」などの 字は 出さない。いまの 丸は 大きさ・光・のっぴー・カードで わかる(たか 12/19「UIで わかるように」) */}
                        {/* なぞの ある 単元は、なぞの 絵と 1行(ぱっと見の 絵は ここでは 出さない。数える ひまが できて しまう) */}
                        {/* 1行は 絵と セットの ときだけ(絵なしの「いくつ?」は なにの ことか わからない) */}
                        {nazoZu(x) && <div className="up-nazo"><NazoZu zu={u.nazo!.zu} imi={u.nazo!.imi} /></div>}
                        {/* こまの 2つめ から(れんしゅう・まとめ など)は、こまの 名前だけ 大きく。単元の 問いは 上の 丸の ふだに 出て いるので くり返さない(たか 12/19「上と下で 同じ 文字が 出て 不思議。練習なら 練習だけで いい」) */}
                        <span className="t">{bun(nazoZu(x) ? u.nazo!.line : u.koma && !x.first ? u.koma[x.ki!].label : u.title)}</span>
                        {u.koma ? (
                          // こまの どこか: 点の ならびと、その こまの 名前(2つめ からは 上に 大きく 出して いる)
                          <span className="up-koma">
                            <span className="dots" aria-hidden="true">{u.koma.map((_, q) => <i key={q} className={done(u) || units[uid(u)]?.koma?.includes(q) ? "on" : q === x.ki ? "cur" : ""} />)}</span>
                            {x.first && <span className="tags">{bun(u.koma[x.ki!].label)}</span>}
                          </span>
                        ) : u.tags.length > 0 && <span className="tags">{u.tags.join("・")}</span>}
                        <Link href={nHref(x)} className="up-go">{now ? "つづける" : "はじめる"}</Link>
                        {/* 学年の ない みち: なぞが もう わかるなら、たしかめて とびこえる(単元を はじめる 前だけ) */}
                        {x.first && !units[uid(u)] && tobi?.(u) && <Link href={tobi(u)!} className="up-tobi"><span>{bun("もう わかる? 3問{もん}で とばす")}</span></Link>}
                      </div>
                    ) : x.first ? (
                      <Link href={nHref(x)} className={`up-tag ${side}`} tabIndex={-1} aria-hidden="true">
                        <span>{fuda(u.title)}</span>
                      </Link>
                    ) : u.koma ? (
                      // こまの 丸にも 小さな ふだ(★・本・えんぴつだけでは「同じのを 3回?」と 迷う。子ども役レビュー 12/19)
                      <Link href={nHref(x)} className={`up-tag mini k-${u.koma[x.ki!].kind} ${side}`} tabIndex={-1} aria-hidden="true">
                        <span>{fuda(u.koma[x.ki!].label)}</span>
                      </Link>
                    ) : null}
                  </li>
                  {x.last && u.bamen?.filter((b) => !b.before).map((b) => bamenLi(b, nextLit, off))}
                  </Fragment>
                );
              })}
            </ol>
          </section>
        );
      })}
      {got === all.length && all.length > 0 && <p className="up-all">{bun("ぜんぶ できたね。好{す}きな 所{ところ}を もう 一度{いちど} やっても いいよ。")}</p>}
    </div>
  );
}

