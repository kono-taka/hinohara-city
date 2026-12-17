import type { CharacterId, Face } from "@/lib/hinopon/art";
import { Illust, type IllustName } from "./Illust";
import TalkIcon from "./TalkIcon";

const CHARS = ["hinopon", "noppy", "harasensei", "kurumisensei", "pokosensei"] as const;
const NAMES: Record<string, string> = { hinopon: "ひのぽん", noppy: "のっぴー", harasensei: "はら先生{せんせい}", kurumisensei: "くるみ先生{せんせい}", pokosensei: "ぽこ先生{せんせい}" };
/** なかまなら その なまえ(ふきだしの 下に 出す) */
export const charName = (name: string) => NAMES[name];

/** ふきだしの 話し手。なかまは 顔アップの会話アイコン(表情つき。見えたら表情に合わせて1回うごく)、それ以外は ふつうの絵 */
export default function Who({ name, face = "normal", size = 56 }: { name: IllustName | CharacterId; face?: Face; size?: number }) {
  if ((CHARS as readonly string[]).includes(name)) return <TalkIcon id={name as CharacterId} face={face} size={size} />;
  return <Illust name={name as IllustName} size={size} />;
}
