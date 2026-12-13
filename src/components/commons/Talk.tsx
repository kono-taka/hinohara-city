// ひのぽん(質問する人)とくるみ先生(説明する人)の会話。コモンズのトップと各ツールで使う
import type { CSSProperties } from "react";
import Character from "@/components/hinopon/Character";
import { byId } from "@/lib/hinopon/characters";
import { TALKS } from "@/lib/commons-talk";


export default function Talk({ id, title = "ひのぽんと、くるみ先生のひとこと" }: { id: keyof typeof TALKS | string; title?: string }) {
  const lines = TALKS[id];
  if (!lines) return null;
  return (
    <section className="cm-talk" aria-label={title}>
      <div className="cm-talk__title" data-reveal>{title}</div>
      <ol className="cm-talk__list">
        {lines.map((l, i) => {
          const c = byId(l.who);
          return (
            <li key={i} className={`cm-talk__line cm-talk__line--${l.who === "kurumisensei" ? "teacher" : "asker"}`} data-reveal style={{ "--i": i } as CSSProperties}>
              <span className="cm-talk__who">
                <Character id={l.who} face={l.face} size={64} motion={i === 0 ? "tilt" : "idle"} label="" className="cm-talk__avatar" />
                <span className="cm-talk__name">{c.name}</span>
              </span>
              <div className="cm-talk__bubble">
                <p>{l.text}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
