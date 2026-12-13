import Link from "next/link";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Who, { charName } from "@/components/manabi/Who";
import { bun, plain } from "@/components/manabi/bun";
import Play from "@/components/manabi/Play";
import Figure from "@/components/manabi/Figure";
import Practice from "@/components/manabi/Practice";
import Diagram from "@/components/manabi/Diagram";
import GameBox from "@/components/manabi/Games";
import Steps from "@/components/manabi/Steps";
import UnitEnd from "@/components/manabi/UnitEnd";
import { Illust, type IllustName } from "@/components/manabi/Illust";
import { AdultBlock, AdultMore, AdultZone } from "@/components/manabi/AdultZone";
import { HOOKS } from "@/lib/manabi/hooks";
import { WAKES } from "@/lib/manabi/wakes";
import { Speak, Chars } from "@/components/manabi/Speak";
import { courses, findCourseUnit } from "@/lib/manabi/courses";
import { findMichiUnit, michiOf } from "@/lib/manabi/michi";
import { scaffoldList } from "@/lib/manabi/gen";
import type { Block } from "@/lib/manabi/types";

export const dynamicParams = false;

export function generateStaticParams() {
  return courses.flatMap((c) => c.units.map((u) => ({ course: c.slug, unit: u.slug })));
}

type Params = Promise<{ course: string; unit: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { course, unit } = await params;
  const f = findCourseUnit(course, unit);
  if (!f) return {};
  return { title: f.c.extra ? `${f.u.title}(${f.c.subjectKana})` : `${f.u.title}(${f.c.grade}ねん ${f.c.subjectKana} ${f.u.no})`, description: f.u.aim };
}

function FigItem({ b }: { b: Extract<Block, { t: "fig" }> }) {
  return (
    <div className="mn-fig-item">
      <div className="mn-fig"><Figure fig={b.fig} /></div>
      {b.caption && <p className="mn-cap">{bun(b.caption)}</p>}
    </div>
  );
}

/* 文の 中の ● の 色は bun() が 図に あわせる */
function Dot({ text }: { text: string }) {
  return <>{bun(text)}</>;
}

/* となりあう 図は よこに ならべて、くらべやすく する */
function Blocks({ blocks }: { blocks: Block[] }) {
  const out: ReactNode[] = [];
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    if (b.t === "fig") {
      const run: Extract<Block, { t: "fig" }>[] = [];
      while (i < blocks.length && blocks[i].t === "fig") run.push(blocks[i++] as Extract<Block, { t: "fig" }>);
      i--;
      out.push(
        <div key={`f${i}`} className="mn-fig-row mx-reveal">
          {run.map((f, j) => <FigItem key={j} b={f} />)}
        </div>,
      );
    } else if (b.t === "p") out.push(<p key={i}><Dot text={b.text} /></p>);
    else if (b.t === "diagram") out.push(<Diagram key={i} d={b.d} caption={b.caption} />);
    else if (b.t === "key") out.push(<div key={i} className="mn-key mx-reveal"><Dot text={b.text} /></div>);
    else if (b.t === "eq") out.push(<div key={i}><span className="mn-eq">{b.text}</span></div>);
    else if (b.t === "say")
      out.push(
        <div key={i} className="mn-say mx-reveal">
          <span className="who"><Who name={b.who} face={b.face} />{(b.name ?? charName(b.who)) && <small>{bun(b.name ?? charName(b.who))}</small>}</span>
          <p><Dot text={b.text} /></p>
        </div>,
      );
    else if (b.t === "play")
      out.push(
        <figure key={i} className="mn-play mx-reveal">
          <Play w={b.w} />
          {b.caption && <figcaption className="mn-cap">{bun(b.caption)}</figcaption>}
        </figure>,
      );
    else if (b.t === "story")
      out.push(
        <article key={i} className="mn-story mx-reveal">
          <header>
            {b.title && <h3>{bun(b.title)}</h3>}
            <Speak text={plain([b.title, ...b.lines].filter(Boolean).join("。"))} />
          </header>
          {b.lines.map((l, j) => <p key={j}>{bun(l)}</p>)}
          {b.by && <p className="by">{bun(b.by)}</p>}
        </article>,
      );
    else if (b.t === "chars")
      out.push(
        <div key={i} className="mx-reveal">
          <Chars chars={b.chars} />
          {b.caption && <p className="mn-cap">{bun(b.caption)}</p>}
        </div>,
      );
    else if (b.t === "try")
      out.push(
        <ol key={i} className="mn-try mx-reveal">
          {b.steps.map((st, j) => <li key={j}>{st}</li>)}
        </ol>,
      );
  }
  return <>{out}</>;
}

function SecHead({ id, icon, title }: { id: string; icon: IllustName; title: ReactNode }) {
  return (
    <div className="mx-sec-h mx-reveal" id={id}>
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
  const name = c.extra ? c.subjectKana : `${c.grade}ねん ${c.subjectKana}`;
  // 3つの力は 学年で 区切らない。文の 書き方は 単元の めやすの 学年に 合わせる
  const level = u.meyasu ?? c.grade;
  const michi = c.extra ? michiOf(c.slug, u.slug) : undefined;
  const mae = michi ? michi.x.mae.map((code) => findMichiUnit(code)).filter((x) => x !== undefined) : [];
  const L = {
    intro: c.labels?.intro ?? "かんがえよう",
    learn: c.labels?.learn ?? "わかったこと",
    practice: c.labels?.practice ?? "れんしゅう",
  };
  const idx = units.indexOf(u);
  const prev = units[idx - 1];
  const next = units[idx + 1];

  // さんすうは かんたんな じゅんに、図 → かずの せん → かずだけ と だんかいを つける
  const practice = c.key === "sansu" ? scaffoldList(u.practice) : u.practice;

  // うごき・おとの 教科は 読むより さきに やって みる(アニメで しめす コーチ・リズムゲーム)
  const gameFirst = !!u.game && (u.game.game.kind === "beatgame" || u.game.game.kind === "coach");

  const wake = u.wake ?? WAKES[`${c.slug}/${u.slug}`];
  const steps: [string, string][] = [
    ...(gameFirst ? ([["game", u.game!.game.kind === "coach" ? "アニメで みる" : "リズムゲーム"]] as [string, string][]) : []),
    ["intro", L.intro],
    ...(u.steps?.length ? ([["steps", "ステップ"]] as [string, string][]) : []),
    ["learn", L.learn],
    ...(wake ? ([["wake", "どこで つかう?"]] as [string, string][]) : []),
    ...(u.game && !gameFirst ? ([["game", "あそんで まなぶ"]] as [string, string][]) : []),
    ...(u.practice.length ? ([["practice", L.practice]] as [string, string][]) : []),
    ...(u.think ? ([["think", "なぜ?"]] as [string, string][]) : []),
  ];

  const hook = HOOKS[`${c.slug}/${u.slug}`];

  return (
    <main className={`mx-s-${c.key}${level >= 3 ? " mx-kanji" : ""}`} data-g={level}>
      <section className="mx-hero mx-unit-hero">
        <div className="mx-hero-shape a" />
        <div className="mx-hero-shape b" />
        <div className="mx-wrap">
          <nav className="mx-crumb">
            <Link href="/manabi">まなび</Link><span>›</span>
            {!c.extra && <><Link href={`/manabi/nen/${c.grade}`}>{c.grade}ねんせい</Link><span>›</span></>}
            <Link href={`/manabi/${c.slug}`}>{c.subjectKana}</Link><span>›</span>
            <span>{c.extra ? u.title : u.no}</span>
          </nav>
          {michi ? (
            <span className="mx-chip glass mx-in">{michi.m.title} ・ めやす {michi.x.meyasu}ねん〜</span>
          ) : (
            <span className="mx-chip glass mx-in">たんげん {u.no}</span>
          )}
          <h1 className="mx-in" style={{ ["--i" as string]: 1 }}>{bun(u.title)}</h1>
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
          <nav className="mx-steps mx-in" style={{ ["--i" as string]: 2 }} aria-label="この ページの なかみ">
            {steps.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
        </div>
      </section>

      <div className="mx-wrap">
        {u.game && gameFirst && (
          <section className="mx-sec mx-kids">
            <SecHead id="game" icon="play" title={bun(`まずは やって みよう「${u.game.title}」`)} />
            <GameBox game={u.game.game} />
          </section>
        )}

        <section className="mx-sec mx-kids">
          <SecHead id="intro" icon="idea" title={L.intro} />
          {hook && u.intro[0]?.t !== "say" && u.intro[0]?.t !== "story" && (
            <div className="mn-say mn-guide">
              <span className="who"><Who name={hook.who} face={hook.face} /><small>{hook.who === "hinopon" ? "ひのぽん" : "のっぴー"}</small></span>
              <p>{bun(hook.text)}</p>
            </div>
          )}
          <Blocks blocks={u.intro} />
        </section>

        {u.steps && u.steps.length > 0 && (
          <section className="mx-sec mx-kids">
            <SecHead id="steps" icon="practice" title="すこしずつ やって みよう" />
            {/* 進め方の 案内は、その 教科の さいしょの 単元だけ(毎回は いらない) */}
            {u.no === 1 && <p className="mn-lead">{bun("1つずつ すすもう。わからなく なったら、まえの ステップに もどって いいよ。")}</p>}
            <Steps id={`${c.slug}/${u.slug}`} steps={u.steps.map((st) => ({ title: st.title, body: <Blocks blocks={st.body} />, check: st.check }))} />
          </section>
        )}

        <section className="mx-sec mx-kids">
          <SecHead id="learn" icon="book" title={u.steps?.length ? "まとめ" : L.learn} />
          <Blocks blocks={u.learn} />
        </section>

        {wake && (
          <section className="mx-sec mx-kids">
            <SecHead id="wake" icon="idea" title="どこで つかう?" />
            <ul className="mn-wake">
              {wake.scenes.map((s, i) => (
                <li key={i} className="mx-reveal" style={{ ["--i" as string]: i }}>
                  <span className="ic"><Illust name={s.icon} size={56} /></span>
                  <span>{bun(s.text)}</span>
                </li>
              ))}
            </ul>
            <div className="mn-say mn-wow">
              <span className="who"><Who name={wake.who ?? "harasensei"} face="happy" /><small>{bun(charName(wake.who ?? "harasensei"))}</small></span>
              <p>{bun(wake.wow)}</p>
            </div>
          </section>
        )}

        {u.game && !gameFirst && (
          <section className="mx-sec mx-kids">
            <SecHead id="game" icon="play" title={bun(`あそんで まなぶ「${u.game.title}」`)} />
            <GameBox game={u.game.game} />
          </section>
        )}

        {u.practice.length > 0 && (
          <section className="mx-sec mx-kids">
            <SecHead id="practice" icon="practice" title={L.practice} />
            <Practice course={course} unit={unit} items={practice} figs={practice.map((ex, i) => (ex.fig ? <Figure key={i} fig={ex.fig} /> : null))} />
          </section>
        )}

        {u.think && (
          <section className="mx-sec mx-kids">
            <SecHead id="think" icon="think" title="なぜ? を かんがえよう" />
            <ul className="mn-think">
              {u.think.map((q, i) => <li key={i}>{bun(q)}</li>)}
            </ul>
            <div className="mn-say">
              <span className="who"><Who name="harasensei" face="think" size={64} /><small>{bun("はら先生{せんせい}")}</small></span>
              <p>こたえは 1つじゃ ないよ。どうして そう おもったのか、おうちの ひとや ともだちと はなして みよう。</p>
            </div>
          </section>
        )}

        {u.kurashi && (
          <section className="mx-sec mx-kids">
            <SecHead id="kurashi" icon="home" title="くらしと つながる" />
            <div className="mn-kurashi">{bun(u.kurashi)}</div>
          </section>
        )}

        <UnitEnd
          id={`${c.slug}/${u.slug}`}
          path={`/manabi/${c.slug}/${u.slug}`}
          label={`${name} ${c.extra ? "" : `${u.no}. `}${plain(u.title)}`}
          hasPractice={u.practice.length > 0}
          toc={`/manabi/${c.slug}`}
          prev={prev ? { href: `/manabi/${c.slug}/${prev.slug}`, title: <>{!c.extra && `${prev.no}. `}{bun(prev.title)}</> } : undefined}
          up={c.extra ? undefined : { href: `/manabi/nen/${c.grade}`, title: `${c.grade}ねんせいの きょうかへ` }}
          drill={!c.extra && (c.key === "sansu" || c.key === "kokugo") && existsSync(join(process.cwd(), "src/app/manabi/drill")) ? `/manabi/drill/${c.grade}` : undefined}
          next={next ? { href: `/manabi/${c.slug}/${next.slug}`, title: <>{!c.extra && `${next.no}. `}{bun(next.title)}</> } : undefined}
        />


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
