import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Figure from "@/components/manabi/Figure";
import Practice from "@/components/manabi/Practice";
import GameBox from "@/components/manabi/Games";
import { Illust, type IllustName } from "@/components/manabi/Illust";
import { sansu1, findUnit } from "@/lib/manabi/sansu1";
import type { Block } from "@/lib/manabi/types";

export function generateStaticParams() {
  return sansu1.units.map((u) => ({ unit: u.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ unit: string }> }): Promise<Metadata> {
  const { unit } = await params;
  const u = findUnit(unit);
  if (!u) return {};
  return { title: `${u.title}(1ねん さんすう ${u.no})`, description: u.aim };
}

function FigItem({ b }: { b: Extract<Block, { t: "fig" }> }) {
  return (
    <div className="mn-fig-item">
      <div className="mn-fig"><Figure fig={b.fig} /></div>
      {b.caption && <p className="mn-cap">{b.caption}</p>}
    </div>
  );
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
    } else if (b.t === "p") out.push(<p key={i}>{b.text}</p>);
    else if (b.t === "key") out.push(<div key={i} className="mn-key mx-reveal">{b.text}</div>);
    else if (b.t === "eq") out.push(<div key={i}><span className="mn-eq">{b.text}</span></div>);
  }
  return <>{out}</>;
}

function SecHead({ id, icon, title }: { id: string; icon: IllustName; title: string }) {
  return (
    <div className="mx-sec-h mx-reveal" id={id}>
      <span className="ic"><Illust name={icon} size={34} /></span>
      <h2>{title}</h2>
    </div>
  );
}

export default async function UnitPage({ params }: { params: Promise<{ unit: string }> }) {
  const { unit } = await params;
  const u = findUnit(unit);
  if (!u) notFound();
  const units = sansu1.units;
  const idx = units.indexOf(u);
  const prev = units[idx - 1];
  const next = units[idx + 1];

  const steps: [string, string][] = [
    ["intro", "かんがえよう"],
    ["learn", "わかったこと"],
    ...(u.game ? ([["game", "あそんで まなぶ"]] as [string, string][]) : []),
    ["practice", "れんしゅう"],
    ...(u.think ? ([["think", "なぜ?"]] as [string, string][]) : []),
  ];

  return (
    <main className="mx-s-sansu">
      <section className="mx-hero mx-unit-hero">
        <div className="mx-hero-shape a" />
        <div className="mx-hero-shape b" />
        <div className="mx-wrap">
          <nav className="mx-crumb">
            <Link href="/manabi">まなび</Link><span>›</span>
            <Link href="/manabi/sansu1">1ねん さんすう</Link><span>›</span>
            <span>{u.no}</span>
          </nav>
          <span className="mx-chip glass mx-in">たんげん {u.no}</span>
          <h1 className="mx-in" style={{ ["--i" as string]: 1 }}>{u.title}</h1>
          <nav className="mx-steps mx-in" style={{ ["--i" as string]: 2 }} aria-label="この ページの なかみ">
            {steps.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
        </div>
      </section>

      <div className="mx-wrap">
        <section className="mx-sec mx-kids">
          <SecHead id="intro" icon="idea" title="かんがえよう" />
          <Blocks blocks={u.intro} />
        </section>

        <section className="mx-sec mx-kids">
          <SecHead id="learn" icon="book" title="わかったこと" />
          <Blocks blocks={u.learn} />
        </section>

        {u.game && (
          <section className="mx-sec mx-kids">
            <SecHead id="game" icon="play" title={`あそんで まなぶ: ${u.game.title}`} />
            <GameBox game={u.game.game} />
          </section>
        )}

        <section className="mx-sec mx-kids">
          <SecHead id="practice" icon="practice" title="れんしゅう" />
          <Practice items={u.practice} figs={u.practice.map((ex, i) => (ex.fig ? <Figure key={i} fig={ex.fig} /> : null))} />
        </section>

        {u.think && (
          <section className="mx-sec mx-kids">
            <SecHead id="think" icon="think" title="なぜ? を かんがえよう" />
            <ul className="mn-think">
              {u.think.map((q, i) => <li key={i}>{q}</li>)}
            </ul>
            <p className="mn-cap">こたえは 1つじゃ ないよ。おうちの ひとや ともだちと はなして みよう。</p>
          </section>
        )}

        {u.kurashi && (
          <section className="mx-sec mx-kids">
            <SecHead id="kurashi" icon="home" title="くらしと つながる" />
            <div className="mn-kurashi">{u.kurashi}</div>
          </section>
        )}

        <section className="mx-sec">
          <SecHead id="adult" icon="parent" title="おうちのかたへ" />
          <div className="mx-adult">
            <p>{u.home}</p>
            <h3>この単元のねらい</h3>
            <p>{u.aim}</p>
            <h3>学習指導要領との対応(平成29年告示 算数 第1学年)</h3>
            <ul>
              {u.cs.map((code) => <li key={code}>{sansu1.cs[code]}</li>)}
            </ul>
            <p style={{ margin: "8px 0 0", color: "var(--mx-ink-2)" }}>授業時数のめやす: {u.hours}単位時間</p>
          </div>
        </section>

        <nav className="mx-nav" aria-label="たんげんの いどう">
          {prev ? <Link className="mx-card flat" href={`/manabi/sansu1/${prev.slug}`}><small>← まえ</small>{prev.no}. {prev.title}</Link> : <span />}
          <Link className="mx-btn ghost mx-toc" href="/manabi/sansu1">もくじ</Link>
          {next ? <Link className="mx-card next" href={`/manabi/sansu1/${next.slug}`}><small>つぎ →</small>{next.no}. {next.title}</Link> : <span />}
        </nav>
      </div>
    </main>
  );
}
