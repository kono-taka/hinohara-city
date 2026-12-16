import Image from "next/image";
import { CharacterIcon } from "@/components/hinopon/Character";
import type { UnitCardData } from "@/lib/manabi/unit-card";
import { bun } from "./bun";
import "./unit-card.css";

/*
 * 単元カード 1まい。上は 単元の 写真、下は 題と なかまの ひとこと(「どこで つかう?」の さいごの ことば)。
 * まだ ゴールして いない 単元は、写真を ぼかして「ゴールすると もらえる」。
 */
export default function UnitCard({ card, got, isNew = false, short = false }: { card: UnitCardData; got: boolean; isNew?: boolean; /** ひとことを 出さない(ならべて 見る とき) */ short?: boolean }) {
  return (
    <div className={`uc mx-s-${card.subj} ${got ? "got" : "lock"} ${isNew ? "new" : ""}`}>
      <div className="uc-ph">
        {card.photo ? <Image src={card.photo} alt="" fill sizes="(max-width: 640px) 50vw, 240px" quality={75} /> : <span className="uc-noph" />}
        <b className="uc-no">{card.no}</b>
        {!got && <span className="uc-q" aria-hidden="true">?</span>}
      </div>
      <div className="uc-body">
        <span className="uc-t">{bun(card.title)}</span>
        {got && !short && card.line && (
          <p className="uc-say">
            <CharacterIcon id={card.who} face="happy" size={40} label="" />
            <span>{bun(card.line)}</span>
          </p>
        )}
        {!got && <small className="uc-hint">ゴールすると もらえる</small>}
        <span className="mx-sr">{got ? "(もらった)" : "(まだ)"}</span>
      </div>
    </div>
  );
}
