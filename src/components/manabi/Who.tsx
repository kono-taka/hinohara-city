import { CharacterIcon } from "@/components/hinopon/Character";
import type { CharacterId, Face } from "@/lib/hinopon/art";
import { Illust, type IllustName } from "./Illust";

const CHARS = ["hinopon", "noppy", "harasensei", "kurumisensei"] as const;
const NAMES: Record<string, string> = { hinopon: "ひのぽん", noppy: "のっぴー", harasensei: "はら先生{せんせい}", kurumisensei: "くるみ先生{せんせい}" };
/** なかまなら その なまえ(ふきだしの 下に 出す) */
export const charName = (name: string) => NAMES[name];

/** ふきだしの 話し手。なかまは 顔アップの会話アイコン(表情つき)、それ以外は ふつうの絵 */
export default function Who({ name, face = "normal", size = 56 }: { name: IllustName | CharacterId; face?: Face; size?: number }) {
  if ((CHARS as readonly string[]).includes(name)) return <CharacterIcon id={name as CharacterId} face={face} size={size} label="" />;
  return <Illust name={name as IllustName} size={size} />;
}
