import type { ReactNode } from "react";
import Who, { charName } from "./Who";
import PhotoCount from "./PhotoCount";
import PicQuiz from "./PicQuiz";
import Sagasu from "./Sagasu";
import { bun, plain } from "./bun";
import Play from "./Play";
import Figure from "./Figure";
import Diagram from "./Diagram";
import { Speak, Chars } from "./Speak";
import Image from "next/image";
import type { Block } from "@/lib/manabi/types";

/*
 * 本文の かたまり(Block)を 描く。単元の ページと ばめんの ページで 同じ ものを 使う。
 */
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

/*
 * まとめ(たいせつ)は なかまが 言う(たか 12/16「まとめにも ひのぽん達が 出ると 飽きがこないし 伝わりやすい」)。
 * だれが 言うかは 文で 決める(サーバーと 画面で 同じに なる)。
 */
const KEY_TALK = [
  { who: "hinopon", face: "proud", lead: "ここが たいせつだぽん!" },
  { who: "noppy", face: "happy", lead: "ここ、おぼえて おこうっと!" },
  { who: "harasensei", face: "happy", lead: "ほうほう、ここが たいせつ。" },
] as const;
function KeyTalk({ text }: { text: string }) {
  let h = 0;
  for (const ch of text) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const k = KEY_TALK[h % KEY_TALK.length];
  return (
    <div className="mn-key with-char mx-reveal">
      <div className="mn-key-who">
        <Who name={k.who} face={k.face} size={48} />
        <span><small>{bun(charName(k.who) ?? "")}</small>{k.lead}</span>
      </div>
      <Dot text={text} />
    </div>
  );
}

/* となりあう 図は よこに ならべて、くらべやすく する */
export default function Blocks({ blocks, seen }: { blocks: Block[]; /** この 前に 名前を 出した なかま(ステップを いくつかに 分けて 見せる とき) */ seen?: string[] }) {
  const out: ReactNode[] = [];
  // ふきだしの 名前は、この まとまりで はじめて 出た ときだけ 見せる(2回目からは 読み上げ用に のこす。DS: /manabi/design#yutori)
  const named = new Set<string>(seen);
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
    else if (b.t === "photocount") out.push(<PhotoCount key={i} src={b.src} w={b.w} h={b.h} alt={plain(b.alt)} groups={b.groups} compare={b.compare} />);
    else if (b.t === "sagasu") out.push(<Sagasu key={i} src={b.src} w={b.w} h={b.h} alt={plain(b.alt)} items={b.items} />);
    else if (b.t === "picquiz") out.push(<PicQuiz key={i} img={b.img} w={b.w} h={b.h} alt={plain(b.alt)} spots={b.spots} noun={b.noun} />);
    else if (b.t === "diagram") out.push(<Diagram key={i} d={b.d} caption={b.caption} />);
    else if (b.t === "key") out.push(<KeyTalk key={i} text={b.text} />);
    else if (b.t === "toi")
      out.push(
        <div key={i} className="mn-key mn-toi with-char mx-reveal">
          <div className="mn-key-who">
            <Who name="harasensei" face="think" size={48} />
            <span><small>{bun(charName("harasensei") ?? "")}</small>きみは どう おもう?</span>
          </div>
          <Dot text={b.text} />
        </div>,
      );
    else if (b.t === "eq") out.push(<div key={i}><span className={b.text.length > 12 ? "mn-eq long" : "mn-eq"}>{b.text}</span></div>); // 長い しきは スマホで 折り返さない 大きさに
    else if (b.t === "say") {
      const nm = b.name ?? charName(b.who);
      const again = named.has(b.who);
      named.add(b.who);
      out.push(
        <div key={i} className={`mn-say mx-reveal${again ? " again" : ""}`}>
          <span className="who"><Who name={b.who} face={b.face} />{nm && <small className={again ? "mx-sr" : undefined}>{bun(nm)}</small>}</span>
          <p><Dot text={b.text} /></p>
        </div>,
      );
    }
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
    else if (b.t === "photo")
      out.push(
        <figure key={i} className="mn-photo mx-reveal">
          {b.labels ? (
            <div className="mn-photo-pic">
              <Image src={b.src} alt={plain(b.alt)} width={b.w} height={b.h} sizes="(max-width: 760px) 100vw, 720px" quality={90} />
              {b.labels.map((l, j) => (
                <span key={j} className="mn-photo-lb" style={{ left: `${l.x}%`, top: `${l.y}%` }}>
                  {bun(l.text)}
                </span>
              ))}
            </div>
          ) : (
            <Image src={b.src} alt={plain(b.alt)} width={b.w} height={b.h} sizes="(max-width: 760px) 100vw, 720px" quality={90} />
          )}
          {b.caption && <figcaption className="mn-cap">{bun(b.caption)}</figcaption>}
        </figure>,
      );
    else if (b.t === "try")
      out.push(
        <ol key={i} className="mn-try mx-reveal">
          {b.steps.map((st, j) => <li key={j}>{bun(st)}</li>)}
        </ol>,
      );
  }
  return <>{out}</>;
}

