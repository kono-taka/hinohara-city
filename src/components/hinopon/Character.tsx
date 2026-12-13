import { characterInner, DEFAULT_INK, type CharacterId, type Face } from "@/lib/hinopon/art";
import { byId } from "@/lib/hinopon/characters";
import "./hinopon.css";

export type Motion = "none" | "idle" | "hop" | "tilt";

/**
 * ひのぽんと なかまたち。どのサイトでもこの部品で出す。
 * ink はそのサイトの文字色。motion は hinopon.css のきまり(動きを減らす設定では止まる)。
 */
export default function Character({
  id,
  face = "normal",
  size = 96,
  ink = DEFAULT_INK,
  motion = "idle",
  label,
  className = "",
}: {
  id: CharacterId;
  face?: Face;
  size?: number;
  ink?: string;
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
      dangerouslySetInnerHTML={{ __html: characterInner(id, face, ink) }}
    />
  );
}
