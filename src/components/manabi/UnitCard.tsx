import Image from "next/image";
import { CharacterIcon } from "@/components/hinopon/Character";
import type { UnitCardData } from "@/lib/manabi/unit-card";
import { bun } from "./bun";
import "./unit-card.css";

/*
 * 単元カード 1まい。どの カードも 同じ 形(たて長 5:7)に そろえる(2026-12-16 たか「カードって からには 全部 同じ サイズの フォーマット」)。
 * 上から 写真・題(2行まで)・下の おび(教科と なかまの 顔)。長い ことばは カードに 入れない(ゴールでは カードの 外に ふきだしで 出す)。
 * もらった カードの 写真には「よくできました」の はんこ(たか「終わった感が出る」)。新しく もらった ときは ぽんと 押す。
 * まだ ゴールして いない 単元は、写真を ぼかして「?」。
 */
export default function UnitCard({ card, got, isNew = false, subjName }: { card: UnitCardData; got: boolean; isNew?: boolean; /** おびに 出す 教科の 名前 */ subjName?: string }) {
  return (
    <div className={`uc mx-s-${card.subj} ${got ? "got" : "lock"} ${isNew ? "new" : ""}`}>
      <div className="uc-ph">
        {card.photo ? <Image src={card.photo} alt="" fill sizes="(max-width: 640px) 50vw, 260px" quality={75} /> : <span className="uc-noph" />}
        <b className="uc-no">{card.no}</b>
        {!got && <span className="uc-q" aria-hidden="true">?</span>}
        {got && (
          <span className="uc-stamp" aria-hidden="true">
            <span>よく</span>
            <span>できました</span>
          </span>
        )}
      </div>
      <div className="uc-t">{bun(card.title)}</div>
      <div className="uc-foot">
        {/* まだの カードに「ゴールで もらえる」と 毎まい 書かない。かぎの しるしだけ(たか 12/17「見ればわかる、アイコン化」) */}
        {got ? <span>{subjName && bun(subjName)}</span> : (
          <svg className="uc-lock" viewBox="0 0 24 24" width={20} height={20} aria-hidden="true">
            <rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor" />
            <path d="M8.2 10.5V8a3.8 3.8 0 0 1 7.6 0v2.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        )}
        {got && <CharacterIcon id={card.who} face="happy" size={28} label="" />}
      </div>
      <span className="mx-sr">{got ? "(もらった)" : "(まだ)"}</span>
    </div>
  );
}
