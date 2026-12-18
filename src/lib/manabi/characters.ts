import type { IllustName } from "@/components/manabi/Illust";

/*
 * まなびのはらっぱ の なかまたち。名前は「日・野・原」から 1もじずつ。
 *  じょうほうの力の ぽこ先生(山の たぬき、12/18 たか)も 紹介に 入れる。
 *  日 → ひのぽん(市の公式マスコット。ぽんなわびわの ようせい)/ 野 → のっぴー(のはらの ふたばの こ)/ 原 → はら先生(ふくろうの せんせい)
 * 設定・絵・ことばのきまりは /hinopon(src/lib/hinopon/)が原本。ここは まなび向けの短い紹介文だけ。
 */
export const characters: { icon: IllustName; name: string; kanji: string; role: string; text: string }[] = [
  { icon: "hinopon", name: "ひのぽん", kanji: "日", role: "1ねんせい", text: "日野原の ぽんなわびわから うまれた ようせい。みんなと いっしょに まなぶ。「なんでぽん?」が くちぐせ。" },
  { icon: "noppy", name: "のっぴー", kanji: "野", role: "ひのぽんの クラスメイト", text: "のはらで めを だした ふたばの こ。じっくり かんがえるのが とくい。にんげんの おとこのこや おんなのこにも へんしん できるよ。" },
  { icon: "harasensei", name: "はら先生", kanji: "原", role: "ふたりの せんせい", text: "ものしりな ふくろうの せんせい。こたえの かわりに、ヒントを くれる。「ほうほう」が くちぐせ。" },
  { icon: "pokosensei", name: "ぽこ先生", kanji: "山", role: "じょうほうの せんせい", text: "日野原の 山の たぬきの 女の せんせい。むしめがねで よく 見て、うっかり しそうな ときに「ちょっと まった!」と とめて くれる。" },
];
