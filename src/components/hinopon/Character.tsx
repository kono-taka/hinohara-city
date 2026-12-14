import { characterIcon, characterInner, type CharacterId, type Face } from "@/lib/hinopon/art";
import { byId } from "@/lib/hinopon/characters";
import { ANIMS, animInner, type AnimId } from "@/lib/hinopon/anim";
import "./hinopon.css";
import "./hinopon-anim.css";

export type Motion = "none" | "idle" | "hop" | "tilt";

/**
 * ひのぽんと なかまたち。どのサイトでもこの部品で出す。
 * 線の色はキャラクターごとに決まっている(art.ts の LINE)。motion は hinopon.css のきまり(動きを減らす設定では止まる)。
 */
export default function Character({
  id,
  face = "normal",
  size = 96,
  motion = "idle",
  label,
  className = "",
}: {
  id: CharacterId;
  face?: Face;
  size?: number;
  motion?: Motion;
  /** 読み上げ用。飾りとして使うときは "" を渡す */
  label?: string;
  className?: string;
}) {
  const name = label ?? byId(id).name;
  return (
    <svg
      viewBox="-1 -1 50 50"
      width={size}
      height={size}
      className={`hp-char hp-char--${id} hp-motion-${motion} ${className}`}
      role={name ? "img" : undefined}
      aria-label={name || undefined}
      aria-hidden={name ? undefined : true}
      dangerouslySetInnerHTML={{ __html: characterInner(id, face) }}
    />
  );
}

/** 顔アップの会話アイコン(RPGの会話ウインドウのような枠つき) */
export function CharacterIcon({ id, face = "normal", size = 64, label, className = "" }: { id: CharacterId; face?: Face; size?: number; label?: string; className?: string }) {
  const name = label ?? byId(id).name;
  const { viewBox, inner } = characterIcon(id, face, `${id}-${face}-${size}`);
  return (
    <svg
      viewBox={viewBox}
      width={size}
      height={size}
      className={`hp-icon hp-char--${id} ${className}`}
      role={name ? "img" : undefined}
      aria-label={name || undefined}
      aria-hidden={name ? undefined : true}
      dangerouslySetInnerHTML={{ __html: inner }}
    />
  );
}

/** アニメーションのパーツ(体の動き+表情の切りかえ)。種類は src/lib/hinopon/anim.ts */
export function CharacterAnim({ id, anim, size = 120, label, className = "", headroom = 0 }: { id: CharacterId; anim: AnimId; size?: number; label?: string; className?: string; headroom?: number }) {
  const name = label ?? `${byId(id).name} ${ANIMS[anim].name}`;
  // headroom: ジャンプや漫符が上にはみ出す分の余白(絵の単位)。Safari は動いている絵を svg の枠で切るので、枠そのものを上に広げる(下をそろえて置くのは使う側)
  return (
    <svg
      viewBox={`-1 ${-1 - headroom} 50 ${50 + headroom}`}
      width={size}
      height={(size * (50 + headroom)) / 50}
      className={`hp-anim hp-anim--${anim} hp-char--${id} ${className}`}
      style={{ "--hp-dur": `${ANIMS[anim].duration}s` } as React.CSSProperties}
      role={name ? "img" : undefined}
      aria-label={name || undefined}
      aria-hidden={name ? undefined : true}
      dangerouslySetInnerHTML={{ __html: animInner(anim, (f) => characterInner(id, f)) }}
    />
  );
}

/** 会話アイコンの枠のまま、体の動き+表情の切りかえを見せる。once なら1回だけ動く */
export function CharacterIconAnim({ id, anim, size = 64, label, once = false, className = "" }: { id: CharacterId; anim: AnimId; size?: number; label?: string; once?: boolean; className?: string }) {
  const name = label ?? `${byId(id).name} ${ANIMS[anim].name}`;
  const { viewBox, inner } = characterIcon(id, "normal", `${id}-a-${anim}-${size}`, animInner(anim, (f) => characterInner(id, f)));
  return (
    <svg
      viewBox={viewBox}
      width={size}
      height={size}
      className={`hp-icon hp-anim hp-anim--${anim} hp-char--${id}${once ? " hp-once" : ""} ${className}`}
      style={{ "--hp-dur": `${ANIMS[anim].duration}s` } as React.CSSProperties}
      role={name ? "img" : undefined}
      aria-label={name || undefined}
      aria-hidden={name ? undefined : true}
      dangerouslySetInnerHTML={{ __html: inner }}
    />
  );
}
