import type { IllustName } from "@/components/manabi/Illust";

/*
 * ひのはら まなび の なかまたち。名前は「日・野・原」から 1もじずつ。
 *  日 → ひのぽん(おひさまの こ)/ 野 → のっぱ(のはらの ふたばの こ)/ 原 → はら先生(ふくろうの せんせい)
 */
export const characters: { icon: IllustName; name: string; kanji: string; role: string; text: string }[] = [
  { icon: "hinopon", name: "ひのぽん", kanji: "日", role: "1ねんせい", text: "おひさまから うまれた げんきな こ。「なんで?」「どうして?」が くちぐせ。" },
  { icon: "noppa", name: "のっぱ", kanji: "野", role: "ひのぽんの クラスメイト", text: "のはらで めを だした ふたばの こ。じっくり かんがえるのが とくい。" },
  { icon: "harasensei", name: "はら先生", kanji: "原", role: "ふたりの せんせい", text: "ものしりな ふくろうの せんせい。こたえの かわりに、ヒントを くれる。" },
];
