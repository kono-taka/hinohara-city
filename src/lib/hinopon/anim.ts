import type { Face } from "./art";

/*
 * ひのぽんと なかまたち の アニメーション。
 * 体の動き(はねる・ゆれる・うでを上げる)と、表情の切りかえを組み合わせた「パーツ」として持つ。
 * 表情は重ねた絵を時間で切りかえ、体の動きは hinopon-anim.css のキーフレームで動かす(JSなしで動く)。
 * 1つずつ足していく。見本: /hinopon
 */

export type AnimId = "laugh" | "cry" | "fall" | "surprise" | "think" | "joy";

export type Anim = {
  name: string;
  /** いつ使うか */
  use: string;
  /** 1回の長さ(秒) */
  duration: number;
  /** 表情の切りかえ(0〜1の時間で、どの表情を出すか)。layer の番号は CSS の hp-a-<id>-<番号> と対応 */
  faces: Face[];
};

export const ANIMS: Record<AnimId, Anim> = {
  laugh: {
    name: "わらう",
    use: "ぜんぶ正解・おもしろい・たのしい",
    duration: 1.6,
    faces: ["happy", "laugh"],
  },
  cry: {
    name: "なく",
    use: "まちがえた・くやしい・かなしい(はげます場面の前に)",
    duration: 2.4,
    faces: ["worried", "sad"],
  },
  fall: {
    name: "ころぶ",
    use: "うっかりミス・やりなおし(「だいじょうぶ、もう一回」の前に)",
    duration: 3,
    faces: ["normal", "surprise", "worried", "wink"],
  },
  surprise: {
    name: "おどろく",
    use: "ふしぎな答え・意外な事実・「えっ、そうなの!?」",
    duration: 1.8,
    faces: ["normal", "surprise"],
  },
  think: {
    name: "かんがえる",
    use: "問題を出すとき・考える時間・ヒントの前",
    duration: 3.2,
    faces: ["normal", "think"],
  },
  joy: {
    name: "よろこぶ",
    use: "クリア・できた!・ごほうび(大きな達成のときに)",
    duration: 2,
    faces: ["happy", "proud"],
  },
};
export const ANIM_IDS = Object.keys(ANIMS) as AnimId[];

/** アニメーションつきの <svg> の中身(viewBox は -1 -1 50 50)。draw には characterInner を渡す */
export function animInner(anim: AnimId, draw: (face: Face) => string): string {
  const layers = ANIMS[anim].faces.map((f, i) => `<g class="hp-layer hp-a-${anim}-${i}">${draw(f)}</g>`).join("");
  return `<g class="hp-anim-body">${layers}</g>`;
}
