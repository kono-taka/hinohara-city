/*
 * ひのぽんと なかまたち の絵(SVG)。ここが唯一の原本です。
 *
 * - 48×48 の格子に描く。線の太さ 2.2、角と線の端は丸。
 * - 輪郭の線は黒にせず、キャラクターごとの色を深くした色(LINE)。目と口だけ EYE。どのサイトでも同じ色。
 * - React でも、静的な .svg ファイルでも同じ絵になるよう、文字列で組み立てる(依存なし)。
 * - 見本とルール: /hinopon
 */

export type CharacterId = "hinopon" | "noppy" | "harasensei" | "kurumisensei";
export type Face = "normal" | "happy" | "think" | "surprise";

export const CHARACTER_IDS: CharacterId[] = ["hinopon", "noppy", "harasensei", "kurumisensei"];
export const FACES: Face[] = ["normal", "happy", "think", "surprise"];

/**
 * 線の色。黒は暗く重く見えるので使わない。
 * 輪郭は、そのキャラクターの色を深くした色(色トレス)。目・口だけ やわらかい こげ茶でしめる。
 */
export const LINE: Record<CharacterId, string> = {
  hinopon: "#a2581c",
  noppy: "#2f7d58",
  harasensei: "#71502f",
  kurumisensei: "#56637c",
};
export const EYE = "#3d302b";

/** キャラクターごとの色。ページの色見本と絵の両方がここを使う。 */
export const PALETTE = {
  hinopon: { body: "#f6a532", leaf: "#5aa83a", leafVein: "#3e8a2a", stem: "#9b6436", pants: "#7a4a26", pattern: "#eab768", scarf: "#5aa83a" },
  noppy: { body: "#9be6bb", leaf: "#4ade80", stem: "#16a34a", overall: "#6b9bd8", button: "#ffd23f", shoe: "#c76b4a", belly: "#effbe6" },
  harasensei: { body: "#b98559", ear: "#9a6a44", face: "#ffe9c7", feather: "#c99a6a", beak: "#ff9f1c" },
  kurumisensei: { body: "#8e9bb0", tail: "#7a879d", tailTip: "#c5cedb", belly: "#f3ebdd", innerEar: "#f2b8b0", bow: "#167060" },
  common: { cheek: "#ff8a6a", mouth: "#e8574a", highlight: "#ffffff" },
} as const;

type Opt = { ink: string; eye: string };

const stroke = (ink: string, w = 2.2) => `stroke="${ink}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

/* ---------- 顔のパーツ(全員で共通のきまり) ---------- */

function eyes(face: Face, ink: string, lx: number, rx: number, y: number, r = 2.3) {
  if (face === "happy") {
    const arc = (x: number) => `<path d="M${x - 2.3} ${y + 0.7}Q${x} ${y - 2.4} ${x + 2.3} ${y + 0.7}" fill="none" ${stroke(ink, 2.2)}/>`;
    return `<g class="hp-eyes-happy">${arc(lx)}${arc(rx)}</g>`;
  }
  const rr = face === "surprise" ? r * 1.18 : r;
  const ox = face === "think" ? 0.7 : 0;
  const oy = face === "think" ? -0.7 : 0;
  const one = (x: number) =>
    `<circle cx="${x + ox}" cy="${y + oy}" r="${rr}" fill="${ink}"/>` +
    `<circle cx="${x + ox + rr * 0.36}" cy="${y + oy - rr * 0.38}" r="${rr * 0.36}" fill="#fff"/>`;
  const brow = face === "think" ? `<path d="M${rx - 2.2} ${y - 4.4}q2.2 -1.6 4.4 -0.2" fill="none" ${stroke(ink, 1.8)}/>` : "";
  return `<g class="hp-eyes">${one(lx)}${one(rx)}</g>${brow}`;
}

function mouth(face: Face, ink: string, cx: number, y: number) {
  switch (face) {
    case "happy":
      return `<path d="M${cx - 3} ${y - 0.4}C${cx - 2} ${y + 3.4} ${cx + 2} ${y + 3.4} ${cx + 3} ${y - 0.4}Z" fill="${PALETTE.common.mouth}" ${stroke(ink, 1.8)}/>`;
    case "think":
      return `<path d="M${cx - 2.4} ${y + 0.8}q1.2 -1.4 2.4 0t2.4 0" fill="none" ${stroke(ink, 1.8)}/>`;
    case "surprise":
      return `<ellipse cx="${cx}" cy="${y + 1}" rx="1.4" ry="1.8" fill="${PALETTE.common.mouth}" ${stroke(ink, 1.6)}/>`;
    default:
      return `<path d="M${cx - 2.3} ${y}Q${cx} ${y + 2.5} ${cx + 2.3} ${y}" fill="none" ${stroke(ink, 2)}/>`;
  }
}

const cheeks = (lx: number, rx: number, y: number) =>
  `<ellipse cx="${lx}" cy="${y}" rx="2.9" ry="1.8" fill="${PALETTE.common.cheek}" opacity="0.55"/>` +
  `<ellipse cx="${rx}" cy="${y}" rx="2.9" ry="1.8" fill="${PALETTE.common.cheek}" opacity="0.55"/>`;

/** 左上の白い弧(光)。全員1本だけ。 */
const shine = (d: string) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity="0.75"/>`;

/* ---------- 一人ずつ ---------- */

function hinopon(face: Face, { ink, eye }: Opt) {
  const c = PALETTE.hinopon;
  const s = stroke(ink);
  return [
    // あし
    `<ellipse cx="18.6" cy="43.4" rx="3.4" ry="2.2" fill="${c.body}" ${s}/>`,
    `<ellipse cx="29.4" cy="43.4" rx="3.4" ry="2.2" fill="${c.body}" ${s}/>`,
    // うで(左はあいさつで少し上げる)
    `<path class="hp-arm-l" d="M12.6 30.4C9.6 29.4 7.2 31.6 8.2 34.2C9 36 11.4 36 12.6 34.6Z" fill="${c.body}" ${s}/>`,
    `<path class="hp-arm-r" d="M35.4 30.4C38.4 29.4 40.8 31.6 39.8 34.2C39 36 36.6 36 35.4 34.6Z" fill="${c.body}" ${s}/>`,
    // からだ(ぽんなわびわ。頭とからだがひとつづき)
    `<path d="M24 7.4C33.2 7.4 38.8 13 38.8 20.6C38.8 25.4 37 28.4 35.8 30.6C36.8 32.4 37 35.6 36.4 38.6C35.8 41.6 31.6 42.6 24 42.6S12.2 41.6 11.6 38.6C11 35.6 11.2 32.4 12.2 30.6C11 28.4 9.2 25.4 9.2 20.6C9.2 13 14.8 7.4 24 7.4Z" fill="${c.body}" ${s}/>`,
    // パンツ(もよう入り)
    `<path d="M11.7 36C18 37.8 30 37.8 36.3 36C36.5 37 36.5 37.8 36.4 38.6C35.8 41.6 31.6 42.6 24 42.6S12.2 41.6 11.6 38.6C11.5 37.8 11.5 37 11.7 36Z" fill="${c.pants}" ${s}/>`,
    `<path d="M15.6 40.4l2.1 -1.7 2.1 1.7 2.1 -1.7 2.1 1.7 2.1 -1.7 2.1 1.7 2.1 -1.7 2.1 1.7" fill="none" stroke="${c.pattern}" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>`,
    // スカーフ(太めの帯と、前の結び目)
    `<path d="M11.6 26.6C17.6 30 30.4 30 36.4 26.6L35.6 31C29.8 34 18.2 34 12.4 31Z" fill="${c.scarf}" ${stroke(ink, 1.8)}/>`,
    `<path d="M23.2 32.4L19.4 36.6L23.8 35.4ZM24.8 32.4L28.6 36.6L24.2 35.4Z" fill="${c.scarf}" ${stroke(ink, 1.6)}/>`,
    `<circle cx="24" cy="32.2" r="2" fill="${c.scarf}" ${stroke(ink, 1.6)}/>`,
    // へたと葉っぱ
    `<path d="M22.9 8.6L24 2.8L26.4 3.2L25.6 8.8Z" fill="${c.stem}" ${stroke(ink, 1.8)}/>`,
    `<g class="hp-leaf"><path d="M25.6 4.2C28.6 0 35.6 -0.4 39.4 3.4C36.6 8.6 29.6 9.4 25.6 4.2Z" fill="${c.leaf}" ${stroke(ink, 2)}/><path d="M27.6 4.4C31 4.2 34.4 3.6 37.6 3.2" fill="none" stroke="${c.leafVein}" stroke-width="1" stroke-linecap="round"/></g>`,
    shine("M13.6 17C14.6 13.2 17.4 10.6 20.6 10"),
    // かお
    cheeks(14.4, 33.6, 23.2),
    eyes(face, eye, 18.8, 29.2, 19.4),
    mouth(face, eye, 24, 22.8),
  ].join("");
}

function noppy(face: Face, { ink, eye }: Opt) {
  const c = PALETTE.noppy;
  const s = stroke(ink);
  return [
    // あし(左右のあいだにすき間をあけて、軽く見せる)
    `<path d="M18.6 37V41.4C18.6 42.8 21.2 42.8 21.2 41.4V37Z" fill="${c.body}" ${s}/>`,
    `<path d="M26.8 37V41.4C26.8 42.8 29.4 42.8 29.4 41.4V37Z" fill="${c.body}" ${s}/>`,
    `<ellipse cx="19.4" cy="43.2" rx="2.7" ry="1.7" fill="${c.shoe}" ${s}/>`,
    `<ellipse cx="28.6" cy="43.2" rx="2.7" ry="1.7" fill="${c.shoe}" ${s}/>`,
    // うで(左は手をふる)
    `<ellipse class="hp-arm-l" cx="15" cy="29.8" rx="2" ry="3.4" transform="rotate(-38 15 29.8)" fill="${c.body}" ${s}/>`,
    `<ellipse class="hp-arm-r" cx="32.6" cy="34.6" rx="2" ry="3.2" transform="rotate(-28 32.6 34.6)" fill="${c.body}" ${s}/>`,
    // からだ(頭より ずっと小さい たまご形)
    `<path d="M24 27.6C28.8 27.6 31.2 31 31.2 34.6C31.2 37.8 28.6 39.6 24 39.6S16.8 37.8 16.8 34.6C16.8 31 19.2 27.6 24 27.6Z" fill="${c.body}" ${s}/>`,
    `<ellipse cx="24" cy="35.2" rx="3.6" ry="2.9" fill="${c.belly}"/>`,
    // かたがけの かばん
    `<path d="M29.6 30.2L19.4 36.2" fill="none" ${stroke(ink, 3.4)}/>`,
    `<path d="M29.6 30.2L19.4 36.2" fill="none" stroke="${c.overall}" stroke-width="1.4" stroke-linecap="round"/>`,
    `<path d="M15.2 35.6H20.6V38.6C20.6 39.6 19.8 40.2 18.8 40.2H17C16 40.2 15.2 39.6 15.2 38.6Z" fill="${c.overall}" ${stroke(ink, 1.8)}/>`,
    `<path d="M15.2 35.6H20.6V37.2C20.6 37.8 19.4 38.2 17.9 38.2S15.2 37.8 15.2 37.2Z" fill="${c.overall}" ${stroke(ink, 1.4)}/>`,
    `<circle cx="17.9" cy="38.2" r="0.8" fill="${c.button}" stroke="${ink}" stroke-width="0.8"/>`,
    // くきと ふたば(右の葉を大きく。左右をそろえすぎない)
    `<path d="M24 8.2C24 6.4 24.4 5 25.2 4" fill="none" ${stroke(ink, 4.2)}/>`,
    `<path d="M24 8.2C24 6.4 24.4 5 25.2 4" fill="none" stroke="${c.stem}" stroke-width="1.9" stroke-linecap="round"/>`,
    `<g class="hp-leaf"><path d="M25.2 4C28.2 -0.2 34.6 -0.6 37.2 2.4C34.6 6.6 28.4 6.8 25.2 4Z" fill="${c.leaf}" ${stroke(ink, 2)}/><path d="M24.8 4.4C22.8 1.6 18.6 0.8 16.6 2.6C18.2 5.6 22.2 6.4 24.8 4.4Z" fill="${c.leaf}" ${stroke(ink, 2)}/>` +
      `<path d="M26.8 3.6C29.6 2.6 32.4 2.3 35.2 2.5M23.4 3.8C21.8 3 20.2 2.6 18.6 2.7" fill="none" stroke="${c.stem}" stroke-width="1" stroke-linecap="round"/></g>`,
    // あたま(大きく まるく。目は顔の下のほうに、はなして置く)
    `<ellipse cx="24" cy="18.8" rx="12.6" ry="11" fill="${c.body}" ${s}/>`,
    shine("M14.2 16.2C15.2 12.8 17.6 10.4 20.8 9.8"),
    cheeks(14.8, 33.2, 24.2),
    eyes(face, eye, 18.8, 29.2, 20.8, 2.4),
    mouth(face, eye, 24, 23.8),
  ].join("");
}

function harasensei(face: Face, { ink, eye }: Opt) {
  const c = PALETTE.harasensei;
  const s = stroke(ink);
  // ふくろうの目は白い円の中に黒目
  let pupils: string;
  if (face === "happy") {
    const arc = (x: number) => `<path d="M${x - 2.4} 23Q${x} 20 ${x + 2.4} 23" fill="none" ${stroke(eye, 2.2)}/>`;
    pupils = arc(18.5) + arc(29.5);
  } else {
    const r = face === "surprise" ? 1.6 : 2.1;
    const ox = face === "think" ? 0.9 : 0;
    const oy = face === "think" ? -1 : 0.5;
    const one = (x: number) =>
      `<circle cx="${x + ox}" cy="${22 + oy}" r="${r}" fill="${eye}"/><circle cx="${x + ox + 0.7}" cy="${21.2 + oy}" r="0.7" fill="#fff"/>`;
    pupils = `<g class="hp-eyes">${one(18.5)}${one(29.5)}</g>`;
  }
  const beak =
    face === "happy" || face === "surprise"
      ? `<path d="M22 27h4l-2 3.4z" fill="${c.beak}" ${stroke(ink, 1.6)}/><path d="M22.6 27.2h2.8" stroke="${eye}" stroke-width="1.2" stroke-linecap="round"/>`
      : `<path d="M22 27h4l-2 3z" fill="${c.beak}" ${stroke(ink, 1.6)}/>`;
  const brow = face === "think" ? `<path d="M26.6 15.6q3 -1.8 5.8 0" fill="none" ${stroke(eye, 1.8)}/>` : "";
  return [
    `<ellipse cx="19" cy="43" rx="2.8" ry="1.7" fill="${c.beak}" ${stroke(ink, 2)}/>`,
    `<ellipse cx="29" cy="43" rx="2.8" ry="1.7" fill="${c.beak}" ${stroke(ink, 2)}/>`,
    `<path d="M13 15l-3-8 8 4M35 15l3-8-8 4" fill="${c.ear}" ${s}/>`,
    `<path d="M10 24c0-10 6-15 14-15s14 5 14 15v8c0 7-6 11-14 11S10 39 10 32z" fill="${c.body}" ${s}/>`,
    `<ellipse cx="24" cy="35" rx="7.5" ry="6" fill="${c.face}"/>`,
    `<path d="M20 33l2 2 2-2 2 2 2-2" fill="none" stroke="${c.feather}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`,
    `<ellipse cx="24" cy="22" rx="12" ry="8.5" fill="${c.face}"/>`,
    `<circle cx="18.5" cy="22" r="5" fill="#fff" ${stroke(ink, 2)}/>`,
    `<circle cx="29.5" cy="22" r="5" fill="#fff" ${stroke(ink, 2)}/>`,
    `<path d="M23.5 21.5h1" ${stroke(ink, 2)}/>`,
    pupils,
    brow,
    beak,
    `<g class="hp-wing"><path d="M10 30c-2 2-2 6 1 8M38 30c2 2 2 6-1 8" fill="none" ${s}/></g>`,
  ].join("");
}

function kurumisensei(face: Face, { ink, eye }: Opt) {
  const c = PALETTE.kurumisensei;
  const s = stroke(ink);
  return [
    // しっぽ(ふさふさ。冬にそなえる ニホンリス)
    `<g class="hp-tail"><path d="M30.5 39.5C40.5 41 46.5 33 44.4 24.4C42.8 17.6 36.2 14.8 32.2 18.6C30.4 20.4 31.4 23 33.8 22.8C36.6 22.6 38.6 25.4 37.6 28.8C36.6 32.4 33 34.4 30 35.2Z" fill="${c.tail}" ${s}/><path d="M41.6 23.6C40.4 20.4 37.4 18.8 34.8 19.4" fill="none" stroke="${c.tailTip}" stroke-width="2.2" stroke-linecap="round"/></g>`,
    // あし
    `<ellipse cx="17.6" cy="42.8" rx="3" ry="1.9" fill="${c.body}" ${s}/>`,
    `<ellipse cx="26.4" cy="42.8" rx="3" ry="1.9" fill="${c.body}" ${s}/>`,
    // からだ
    `<path d="M13.6 30.4C14.6 27.4 29.4 27.4 30.4 30.4C31.6 33.6 32 36 31.6 38.6C31.2 41.6 27.4 42.6 22 42.6S12.8 41.6 12.4 38.6C12 36 12.4 33.6 13.6 30.4Z" fill="${c.body}" ${s}/>`,
    `<ellipse cx="22" cy="37.4" rx="5.2" ry="4.4" fill="${c.belly}"/>`,
    // くるみを持つ手
    `<circle cx="22" cy="35.4" r="2.9" fill="#b07a44" ${stroke(ink, 1.8)}/>`,
    `<path d="M22 33v4.8" stroke="${ink}" stroke-width="1.1" stroke-linecap="round"/>`,
    `<ellipse cx="18.2" cy="36" rx="1.9" ry="1.6" fill="${c.body}" ${stroke(ink, 1.8)}/>`,
    `<ellipse cx="25.8" cy="36" rx="1.9" ry="1.6" fill="${c.body}" ${stroke(ink, 1.8)}/>`,
    // みみ
    `<path d="M12.8 13.8C11.2 10.2 11.6 6.6 13.6 5C16.2 5.8 18.6 8.2 19.8 10.6Z" fill="${c.body}" ${s}/><path d="M13.6 5L12.6 2.6M13.6 5L15 2.8" fill="none" ${stroke(ink, 1.6)}/>`,
    `<path d="M31.2 13.8C32.8 10.2 32.4 6.6 30.4 5C27.8 5.8 25.4 8.2 24.2 10.6Z" fill="${c.body}" ${s}/><path d="M30.4 5L31.4 2.6M30.4 5L29 2.8" fill="none" ${stroke(ink, 1.6)}/>`,
    `<path d="M14.4 11.2C13.8 9.4 14 8 14.6 7.4C15.8 8 16.8 9 17.4 10.2Z" fill="${c.innerEar}"/>`,
    `<path d="M29.6 11.2C30.2 9.4 30 8 29.4 7.4C28.2 8 27.2 9 26.6 10.2Z" fill="${c.innerEar}"/>`,
    // あたま
    `<ellipse cx="22" cy="19.6" rx="12" ry="10.4" fill="${c.body}" ${s}/>`,
    `<ellipse cx="22" cy="23.2" rx="7" ry="4.8" fill="${c.belly}"/>`,
    shine("M12.8 17C13.6 13.6 16 11.4 19 10.8"),
    // ちょうネクタイ(コモンズの森の緑)
    `<path d="M22 30.4L17.4 28V32.8ZM22 30.4L26.6 28V32.8Z" fill="${c.bow}" ${stroke(ink, 1.8)}/>`,
    `<circle cx="22" cy="30.4" r="1.5" fill="${c.bow}" ${stroke(ink, 1.6)}/>`,
    // かお
    cheeks(13.6, 30.4, 23.4),
    eyes(face, eye, 17.4, 26.6, 19.2, 2.2),
    `<ellipse cx="22" cy="21.9" rx="1.4" ry="1" fill="${eye}"/>`,
    face === "normal"
      ? `<path d="M19.8 23.4q1.1 1.4 2.2 0q1.1 1.4 2.2 0" fill="none" ${stroke(eye, 1.6)}/>`
      : mouth(face, eye, 22, 23.6),
  ].join("");
}

const DRAW: Record<CharacterId, (face: Face, o: Opt) => string> = { hinopon, noppy, harasensei, kurumisensei };

/** <svg> の中身だけ(viewBox 0 0 48 48 に入れて使う) */
export function characterInner(id: CharacterId, face: Face = "normal"): string {
  return DRAW[id](face, { ink: LINE[id], eye: EYE });
}

/** そのまま保存できる .svg ファイルの中身 */
export function characterSvgFile(id: CharacterId, face: Face = "normal", size = 480): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 50 50" width="${size}" height="${size}">${characterInner(id, face)}</svg>\n`;
}
