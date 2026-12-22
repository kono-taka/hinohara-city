import { toiOf } from "@/lib/manabi/toi";
import Link from "next/link";
import { taiouPath } from "@/lib/manabi/taiou";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { parentOf } from "@/lib/manabi/sitemap";
import { siteCtx } from "@/lib/manabi/sitemap-data";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Who, { charName } from "@/components/manabi/Who";
import { bun, plain } from "@/components/manabi/bun";
import { gk, gkPlain } from "@/lib/manabi/gakunen-ji";
import Figure from "@/components/manabi/Figure";
import Practice from "@/components/manabi/Practice";
import GameBox from "@/components/manabi/Games";
import Steps from "@/components/manabi/Steps";
import { unitCard } from "@/lib/manabi/unit-card";
import UnitEnd from "@/components/manabi/UnitEnd";
import KomaEnd from "@/components/manabi/KomaEnd";
import { gameMainOf, komaLabel, komaOf, usesKoma } from "@/lib/manabi/koma";
import UnitFlow, { type Stage } from "@/components/manabi/UnitFlow";
import { Illust, type IllustName } from "@/components/manabi/Illust";
import { AdultBlock, AdultMore, AdultZone } from "@/components/manabi/AdultZone";
import { HOOKS } from "@/lib/manabi/hooks";
import { hookShown as hookShownOf } from "@/lib/manabi/kaiwa";
import { WAKES } from "@/lib/manabi/wakes";
import { ZUKAN_UNITS } from "@/lib/manabi/zukan";
import { CHIZUCHO_UNITS } from "@/lib/manabi/chizucho";
import { bamenForUnit } from "@/lib/manabi/bamen";
import BackToBamen from "@/components/manabi/BackToBamen";
import "@/components/manabi/bamen.css";
import { courses, findCourseUnit } from "@/lib/manabi/courses";
import { findMichiUnit, michiOf } from "@/lib/manabi/michi";
import { scaffoldList } from "@/lib/manabi/gen";
import { SANSU_MAE } from "@/lib/manabi/michi-mae";
import Nazo from "@/components/manabi/Nazo";
import "@/components/manabi/nazo.css";
import Blocks from "@/components/manabi/Blocks";
import type { Block } from "@/lib/manabi/types";
import Image from "next/image";
import { breadcrumbLd, courseLabel, ldJson, manabiMeta, plainText, unitDescription, unitLd, unitTitle } from "@/lib/manabi/seo";


/** 学年の ない みちの「もと」の なぞ(つまずいた ときに れんしゅうで 見せる。michi-mae.ts) */
function maeOf(id: string): { href: string; toi: string } | undefined {
  const m = SANSU_MAE[id];
  if (!m) return undefined;
  const [mc, mu] = m.split("/");
  const hit = findCourseUnit(mc, mu);
  return hit ? { href: `/manabi/${m}`, toi: toiOf(hit.u) } : undefined;
}

export const dynamicParams = false;

/*
 * ステップの 中を 上から じゅんに 出す ための 分け方(DS: /manabi/design#susumu、docs/manabi-hensan.md 4.6)。
 * 子どもが 手を うごかす もの(やって みる・写真で かぞえる・絵を タッチ・さがす)の あとで 切る。
 * こたえの 図や まとめの ことばは、やって みた あとの まとまりに 入り、「つぎへ」で はじめて 出る。
 */
const HANDS_ON = new Set<Block["t"]>(["play", "photocount", "picquiz", "sagasu"]);
/* おわった ことを しらせる「やって みる」(useStepPartDone)。おわるまで「つぎへ」を 光らせない */
const WAIT_PLAY = new Set<string>(["kubaru", "hissan", "mul", "make10", "break10", "hide", "fill", "split"]);
function stepParts(blocks: Block[]): Block[][] {
  const out: Block[][] = [[]];
  blocks.forEach((b, i) => {
    out[out.length - 1].push(b);
    if (HANDS_ON.has(b.t) && i < blocks.length - 1) out.push([]);
  });
  return out;
}

export function generateStaticParams() {
  return courses.flatMap((c) => c.units.map((u) => ({ course: c.slug, unit: u.slug })));
}

type Params = Promise<{ course: string; unit: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { course, unit } = await params;
  const f = findCourseUnit(course, unit);
  if (!f) return {};
  // 見出しは 子ども向けの ひらがな。検索に 出す 題と 説明は 大人向けに 漢字で(seo.ts)
  return manabiMeta({ title: unitTitle(f.c, f.u), description: unitDescription(f.c, f.u), path: `/manabi/${f.c.slug}/${f.u.slug}` });
}

function SecHead({ icon, title }: { icon: IllustName; title: ReactNode }) {
  return (
    <div className="mx-sec-h mx-reveal">
      <span className="ic"><Illust name={icon} size={34} /></span>
      <h2>{title}</h2>
    </div>
  );
}

export default async function UnitPage({ params }: { params: Params }) {
  const { course, unit } = await params;
  const f = findCourseUnit(course, unit);
  if (!f) notFound();
  const { c, u } = f;
  const units = c.units;
  const name = c.extra ? plain(c.subjectKana) : gkPlain(`${c.grade}ねん ${c.subjectKana}`, c.grade);
  // 3つの力は 学年で 区切らない。文の 書き方は 単元の めやすの 学年に 合わせる
  const level = u.meyasu ?? c.grade;
  const michi = c.extra ? michiOf(c.slug, u.slug) : undefined;
  const mae = michi ? michi.x.mae.map((code) => findMichiUnit(code)).filter((x) => x !== undefined) : [];
  const L = {
    intro: c.labels?.intro ?? "かんがえよう",
    learn: c.labels?.learn ?? "まなぼう",
    practice: c.labels?.practice ?? "れんしゅう",
  };
  const idx = units.indexOf(u);
  const prev = units[idx - 1];
  const next = units[idx + 1];

  // さんすうは かんたんな じゅんに、図 → かずの せん → かずだけ と だんかいを つける
  const practice = c.key === "sansu" ? scaffoldList(u.practice) : u.practice;

  // うごき・おとの 教科は 読むより さきに やって みる(アニメで しめす コーチ・リズムゲーム)
  const gameFirst = !!u.game && (u.game.game.kind === "beatgame" || u.game.game.kind === "coach");
  // 1年さんすうの「かずで あそぼう」: 単元の なかみが ゲーム。なぞ → あそぶ → まとめ(説明の はなしと ステップは 出さない)
  const gameMain = gameMainOf(u);

  const wake = u.wake ?? WAKES[`${c.slug}/${u.slug}`];
  const zukan = ZUKAN_UNITS[`${c.slug}/${u.slug}`];
  // 地図帳(ずかんと 同じ 場所に 出す。ずかんの ある 単元は ずかんを さき)
  const chizucho = zukan ? undefined : CHIZUCHO_UNITS[`${c.slug}/${u.slug}`];

  const hook = HOOKS[`${c.slug}/${u.slug}`];
  const wakeHook = wake?.scenes.find((s) => s.photo);
  // はじめに なかまが こまって いた こと(おしまいで「かいけつ」に する)。ひとことが なければ はじめの のっぴーの ふきだし
  const firstSay = u.intro.find((b): b is Extract<typeof b, { t: "say" }> => b.t === "say" && (b.who === "noppy" || b.who === "hinopon"));
  const trouble = hook ? { who: hook.who, text: hook.text } : firstSay?.who === "noppy" ? { who: "noppy" as const, text: firstSay.text } : undefined;
  const scenes = bamenForUnit(`${c.slug}/${u.slug}`);

  // 単元の 1本道。1ばめんずつ 見せて、「つぎへ」で すすむ(UnitFlow)
  const stages: Stage[] = [];
  if (u.game && gameFirst) stages.push({ id: "game", label: "やって みる", node: (
          <section className="mx-sec mx-kids">
            <SecHead icon="play" title={bun(`まずは やって みよう「${u.game.title}」`)} />
            <GameBox game={u.game.game} />
          </section>
  ) });
  // 入口の なぞ(設計案 4.6)。さいごに もう一度 こたえる(kotae)
  if (u.nazo) stages.push({ id: "nazo", label: "よそう", node: <Nazo nazo={u.nazo} id={`${c.slug}/${u.slug}`} mode="toi" /> });
  if (u.game && gameMain) stages.push({ id: "game", label: "あそぼう", node: (
          <section className="mx-sec mx-kids">
            <SecHead icon="play" title={bun(u.game.title)} />
            {/* 1年こくごの はじめ: のっぴーの こまりごと → はら先生が それに こたえて あそびへ(2つの ふきだしだけ) */}
            {(u.game.main || u.game.game.kind === "yomu") && (
              <>
                {hook && hookShownOf(u, hook) && (
                  <div className="mn-say mn-guide">
                    <span className="who"><Who name={hook.who} face={hook.face} /><small>{hook.who === "hinopon" ? "ひのぽん" : "のっぴー"}</small></span>
                    <p>{bun(hook.text)}</p>
                  </div>
                )}
                <Blocks blocks={u.intro} />
              </>
            )}
            <GameBox game={u.game.game} />
          </section>
  ) });
  if (!gameMain) stages.push({ id: "intro", label: L.intro, node: (
        <section className="mx-sec mx-kids">
          <SecHead icon="idea" title={L.intro} />
          {/* さいしょに「どこで つかう?」を 1まいだけ 見せる(たか 12/14「最初にも あった方が いい」)。ぜんぶは さいごの ばめんで */}
          {wakeHook?.photo && (
            <figure className="mn-wake-hook">
              <Image src={wakeHook.photo} alt="" width={836} height={1056} sizes="(max-width: 600px) 100vw, 240px" quality={90} />
              <figcaption>
                <small>こんな ときに つかうよ</small>
                <span>{bun(wakeHook.text)}</span>
              </figcaption>
            </figure>
          )}
          {hook && !(u.intro[0]?.t === "say" && u.intro[0].who !== "harasensei") && u.intro[0]?.t !== "story" && (
            <div className="mn-say mn-guide">
              <span className="who"><Who name={hook.who} face={hook.face} /><small>{hook.who === "hinopon" ? "ひのぽん" : "のっぴー"}</small></span>
              <p>{bun(hook.text)}</p>
            </div>
          )}
          <Blocks blocks={u.intro} />
        </section>
  ) });
  // ステップ [from, to) の ばめん(こまに 分ける ときは こまごとに 1つ)
  const stepsStage = (from: number, to: number, sid: string): Stage => ({ id: sid, label: "やって みよう", own: true, node: (
          <section className="mx-sec mx-kids">
            <SecHead icon="practice" title="すこしずつ やって みよう" />
            <Steps
              id={`${c.slug}/${u.slug}`}
              base={from}
              lead={from === 0 && u.stepsLead && <Blocks blocks={u.stepsLead} />}
              steps={(u.steps ?? []).slice(from, to).map((st) => {
                const parts = stepParts(st.body);
                return {
                  title: st.title,
                  body: parts.map((p, k) => <Blocks key={k} blocks={p} seen={parts.slice(0, k).flat().flatMap((b) => (b.t === "say" ? [b.who] : []))} />),
                  wait: parts.map((p) => p.some((b) => (b.t === "play" && WAIT_PLAY.has(b.w.k)) || b.t === "photocount")),
                  check: st.check,
                  more: st.more,
                };
              })}
            />
          </section>
  ) });
  if (u.steps && u.steps.length > 0 && !gameMain) stages.push(stepsStage(0, u.steps.length, "steps"));
  stages.push({ id: "learn", label: u.steps?.length ? "まとめ" : L.learn, node: (
        <section className="mx-sec mx-kids">
          <SecHead icon="book" title={u.steps?.length ? "まとめ" : L.learn} />
          <Blocks blocks={u.learn} />
        </section>
  ) });
  if (wake || u.kurashi) stages.push({ id: wake ? "wake" : "kurashi", label: wake ? "どこで つかう?" : "くらし", node: (
    <>
      {wake && (
          <section className="mx-sec mx-kids">
            <SecHead icon="idea" title="どこで つかう?" />
            {/* 3まいは 同じ かたちの カードに そろえる。写真が ぜんぶ あるときだけ 大きな 写真の カード(DS #wake) */}
            <ul className={`mn-wake${wake.scenes.every((s) => s.photo) ? " all-photo" : ""}`}>
              {wake.scenes.map((s, i) => (
                <li key={i} className="mx-reveal" style={{ ["--i" as string]: i }}>
                  {s.photo ? (
                    <Image className="ph" src={s.photo} alt="" width={836} height={1056} sizes="(max-width: 760px) 100vw, 360px" quality={90} />
                  ) : (
                    <span className="ic"><Illust name={s.icon} size={56} /></span>
                  )}
                  <span>{bun(s.text)}</span>
                </li>
              ))}
            </ul>
            {wake.photo && (
              <figure className="mn-photo mx-reveal">
                <Image src={wake.photo.src} alt={plain(wake.photo.alt)} width={wake.photo.w} height={wake.photo.h} sizes="(max-width: 760px) 100vw, 720px" quality={90} />
              </figure>
            )}
            {/* 道徳は、れんしゅうの 前に 先生の 結論を 出さない(docs/manabi-hensan.md 4.12) */}
            {c.key !== "doutoku" && (
              <div className="mn-say mn-wow">
                <span className="who"><Who name={wake.who ?? "harasensei"} face="happy" /><small>{bun(charName(wake.who ?? "harasensei"))}</small></span>
                <p>{bun(wake.wow)}</p>
              </div>
            )}
          </section>
      )}
      {u.kurashi && (
          <section className="mx-sec mx-kids">
            <SecHead icon="home" title="くらしと つながる" />
            <div className="mn-kurashi">{bun(u.kurashi)}</div>
          </section>
      )}
    </>
  ) });
  if (u.game && !gameFirst && !gameMain) stages.push({ id: "game", label: "あそぶ", node: (
          <section className="mx-sec mx-kids">
            <SecHead icon="play" title={bun(`あそんで まなぶ「${u.game.title}」`)} />
            <GameBox game={u.game.game} />
          </section>
  ) });
  if (u.practice.length > 0) stages.push({ id: "practice", label: L.practice, own: true, node: (
          <section className="mx-sec mx-kids">
            <SecHead icon="practice" title={L.practice} />
            <Practice course={course} unit={unit} mae={maeOf(`${c.slug}/${u.slug}`)} items={practice} figs={practice.map((ex, i) => (ex.fig ? <Figure key={i} fig={ex.fig} /> : null))} />
          </section>
  ) });
  if (u.think) stages.push({ id: "think", label: "なぜ?", node: (
          <section className="mx-sec mx-kids">
            <SecHead icon="think" title="なぜ? を かんがえよう" />
            <ul className="mn-think">
              {u.think.map((q, i) => <li key={i}>{bun(q)}</li>)}
            </ul>
            {/* 型で入れる なかまの台詞は つくらない(design.ts flow)。ここは 地の文の 1行だけ */}
            <p className="mn-cap">{level >= 3 ? bun("自分{じぶん}のことばで わけを言{い}えたら、家{いえ}の人{ひと}や友{とも}だちに話{はな}してみよう。") : bun("わけが いえたら、おうちの 人{ひと}や ともだちに はなして みよう。")}</p>
          </section>
  ) });
  const komas = usesKoma(c.slug, u) ? komaOf(u, { wake: !!wake }) : undefined;
  const unitPath = `/manabi/${c.slug}/${u.slug}`;
  // 単元の おわりの「もどる」は、ヘッダーの × と 同じ 1つ上(サイトマップの 正本 sitemap.ts)
  const upTo = parentOf(unitPath, siteCtx()) ?? { href: `/manabi/${c.slug}`, label: c.subjectKana };
  const toc = upTo.href;
  const unitLabel = `${name} ${c.extra ? "" : `${u.no}. `}${plain(u.title)}`;
  if (u.nazo) stages.push({ id: "kotae", label: "こたえ", node: <Nazo nazo={u.nazo} id={`${c.slug}/${u.slug}`} mode="kotae" /> });
  stages.push({ id: "owari", label: "ゴール", end: true, node: (
    <>
        <UnitEnd
          id={`${c.slug}/${u.slug}`}
          path={komas ? `${unitPath}?k=${komas.length}` : unitPath}
          label={unitLabel}
          hasPractice={u.practice.length > 0}
          toc={toc}
          prev={prev ? { href: `/manabi/${c.slug}/${prev.slug}`, title: <>{!c.extra && `${prev.no}. `}{bun(toiOf(prev))}</> } : undefined}
          up={c.extra ? undefined : { href: `/manabi/nen/${c.grade}`, title: bun(gk(`${c.grade}ねんせいの きょうかへ`, c.grade)) }}
          trouble={trouble}
          card={c.extra ? undefined : unitCard(c.slug, c.key, u)}
          cards={c.extra ? undefined : `/manabi/card/${c.grade}`}
          michi={!c.extra}
          drill={!c.extra && (c.key === "sansu" || c.key === "kokugo") && existsSync(join(process.cwd(), "src/app/manabi/drill")) ? `/manabi/drill/${c.grade}` : undefined}
          zukan={zukan ? { href: `/manabi/zukan?from=${c.slug}/${u.slug}#${zukan}`, label: bun(zukan === "kusa" ? "草{くさ}花{ばな}の ずかん" : "虫{むし}の ずかん") } : chizucho ? { href: `/manabi/chizucho?from=${c.slug}/${u.slug}${chizucho.length ? `&ken=${chizucho[0]}` : ""}`, label: bun("地図帳{ちずちょう}で しらべる") } : undefined}
          next={next ? { href: `/manabi/${c.slug}/${next.slug}`, title: <>{!c.extra && `${next.no}. `}{bun(toiOf(next))}</> } : undefined}
        />
      {scenes.length > 0 && (
          <section className="mx-sec mx-kids mx-s-seikatsu">
            <SecHead icon="home" title="ものがたりで つかって みる" />
            <div className="bm-list">
              {scenes.map((b) => (
                <Link key={b.slug} href={`/manabi/bamen/${b.slug}`} className="mx-card bm-card">
                  <span className="ic"><Illust name={b.icon} size={44} /></span>
                  <span>
                    <small>{b.kisetsu}</small>
                    <span className="t">{b.title}</span>
                  </span>
                </Link>
              ))}
            </div>
          </section>
      )}
    </>
  ) });

  // こまに 分ける 単元(koma.ts)。こまごとの ばめんの ならびを つくる。こまの さいごは KomaEnd、さいごの こまは ゴール
  const byId = new Map(stages.map((x) => [x.id, x]));
  const komaStages = komas?.map((km, ki) => {
    const list = km.stages.flatMap((sid) => (sid === "steps" && km.steps ? [stepsStage(km.steps[0], km.steps[1], ki === 0 ? "steps" : `steps-${ki + 1}`)] : byId.has(sid) ? [byId.get(sid)!] : []));
    if (ki < komas.length - 1) list.push({ id: `koma-${ki + 1}`, label: "できた", end: true, node: <KomaEnd id={`${c.slug}/${u.slug}`} k={ki} n={komas.length} path={`${unitPath}?k=${ki + 1}`} label={unitLabel} toc={toc} title={bun(toiOf(u))} next={komaLabel(komas[ki + 1], u)} grade={level} /> });
    return list;
  });

  return (
    <main className={`mx-s-${c.key}${level >= 3 ? " mx-kanji" : ""}`} data-g={level}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: ldJson(
            unitLd(c, u),
            breadcrumbLd([
              { name: "まなびのはらっぱ", path: "/manabi" },
              // サイトマップの 1つ上(みち)を そのまま
              { name: c.extra ? courseLabel(c) : `${plain(upTo.label)}(小学1〜6年)`, path: upTo.href },
              { name: plainText(u.title) },
            ]),
          ),
        }}
      />
      <section className="mx-hero mx-unit-hero">
        <div className="mx-hero-shape a" />
        <div className="mx-hero-shape b" />
        <div className="mx-wrap">
          <nav className="mx-crumb">
            <Link href="/manabi">まなび</Link><span>›</span>
            <Link href={upTo.href}>{bun(upTo.label)}</Link><span>›</span>
            <span>{c.extra ? u.title : u.no}</span>
          </nav>
          {michi ? (
            <span className="mx-chip glass mx-in">{bun(michi.m.title)} ・ めやす {michi.x.meyasu}ねん〜{u.toi && <> ・ {bun(u.title)}</>}</span>
          ) : (
            <span className="mx-chip glass mx-in">{bun(gk("たんげん", c.grade))} {u.no}{u.toi && <> ・ {bun(u.title)}</>}</span>
          )}
          <h1 className="mx-in" style={{ ["--i" as string]: 1 }}>{bun(toiOf(u))}</h1>
          {mae.length > 0 && (
            <p className="mx-in mx-mae" style={{ ["--i" as string]: 2 }}>
              {bun("先{さき}にやっておくといい単元{たんげん}: ")}
              {mae.map((x, i) => (
                <span key={x.code}>
                  {i > 0 && "・"}
                  {x.slug ? <Link href={`/manabi/${c.slug}/${x.slug}`}>{x.title}</Link> : x.title}
                </span>
              ))}
            </p>
          )}
        </div>
      </section>

      <div className="mx-wrap">
        <BackToBamen bamen={scenes.map((b) => ({ slug: b.slug, title: b.title }))} />
        {komaStages ? <UnitFlow komas={komaStages} grade={level} /> : <UnitFlow stages={stages} grade={level} />}
        <BackToBamen bamen={scenes.map((b) => ({ slug: b.slug, title: b.title }))} />

        <AdultZone>
          <AdultBlock title="この単元のポイント">
            <p>{u.home}</p>
            <p className="mx-adult-aim"><b>ねらい</b>{u.aim}</p>
          </AdultBlock>
          {u.teach && (
            <AdultBlock id="teach" title="教え方" className="mn-teach">
              <p className="mx-adult-note">この順に進めます。子どもが止まったら、ひとつ前のステップに戻ってください。</p>
              <ol>
                {u.teach.flow.map((t, i) => <li key={i}>{t}</li>)}
              </ol>
              {u.teach.stuck.length > 0 && (
                <AdultMore title={`つまずきやすいところと手だて(${u.teach.stuck.length})`}>
                  <dl>
                    {u.teach.stuck.map(([k, v], i) => (
                      <div key={i}>
                        <dt>{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                </AdultMore>
              )}
            </AdultBlock>
          )}
          <AdultMore title={`${c.extra ? "単元表とのつながり" : "学習指導要領との対応"}・授業時数${u.refs?.length ? "・よりどころ" : ""}`}>
            <h3>{c.extra ? `単元表と土台の教科とのつながり(${c.csTitle})` : `学習指導要領との対応(平成29年告示 ${c.csTitle})`}</h3>
            <ul>
              {u.cs.map((code) => <li key={code}>{c.cs[code]}</li>)}
            </ul>
            <p>授業時数のめやす: {u.hours}単位時間</p>
            {!c.extra && <p><Link href={taiouPath(c)} prefetch={false}>{c.grade}年 {c.subject}の対応表</Link></p>}
            {u.refs && u.refs.length > 0 && (
              <>
                <h3>よりどころ(参考にした研究・資料)</h3>
                <ul className="mn-refs">
                  {u.refs.map((r, i) => (
                    <li key={i}>
                      {r.by}「{r.url ? <a href={r.url} target="_blank" rel="noopener noreferrer">{r.title}</a> : r.title}」
                      <span>{r.use}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </AdultMore>
        </AdultZone>

      </div>
    </main>
  );
}
