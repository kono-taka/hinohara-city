/*
 * ひのぽんと なかまたち の絵(SVG)。ここが唯一の原本です。
 *
 * - 48×48 の格子に描く。線の太さは 1.45 前後(描くときは 2.2 で書き、LINE_SCALE で細くする)。角と線の端は丸。
 * - 輪郭の線は黒にせず、キャラクターごとの色を深くした色(LINE)。目と口だけ EYE。どのサイトでも同じ色。
 * - React でも、静的な .svg ファイルでも同じ絵になるよう、文字列で組み立てる(依存なし)。
 * - 見本とルール: /hinopon
 */

export type CharacterId = "hinopon" | "noppy" | "harasensei" | "kurumisensei" | "pokosensei";
export type Face =
  | "normal" | "happy" | "laugh" | "wink" | "proud" | "shy"
  | "surprise" | "think" | "worried" | "sad" | "angry" | "sleepy";

export const CHARACTER_IDS: CharacterId[] = ["hinopon", "noppy", "harasensei", "kurumisensei", "pokosensei"];
export const FACES: Face[] = ["normal", "happy", "laugh", "wink", "proud", "shy", "surprise", "think", "worried", "sad", "angry", "sleepy"];

/** 漫符(まんぷ)。顔の左上に そえる記号。表情ごとの きまった組み合わせは FACE_MARK */
export type Mark = "question" | "exclaim" | "sweat" | "sparkle" | "heart" | "anger" | "zzz" | "note";
export const MARKS: Mark[] = ["question", "exclaim", "sweat", "sparkle", "heart", "anger", "zzz", "note"];
export const FACE_MARK: Partial<Record<Face, Mark>> = {
  laugh: "note", proud: "sparkle", shy: "heart", surprise: "exclaim", think: "question", worried: "sweat", angry: "anger", sleepy: "zzz",
};

/**
 * 線の色。黒は暗く重く見えるので使わない。
 * 輪郭は、そのキャラクターの色を深くした色(色トレス)。目・口だけ やわらかい こげ茶でしめる。
 */
export const LINE: Record<CharacterId, string> = {
  hinopon: "#a2581c",
  noppy: "#2f7d58",
  harasensei: "#71502f",
  kurumisensei: "#56637c",
  pokosensei: "#6e4c30",
};
export const EYE = "#3d302b";

/** キャラクターごとの色。ページの色見本と絵の両方がここを使う。 */
export const PALETTE = {
  hinopon: { body: "#f6a532", leaf: "#5aa83a", leafVein: "#3e8a2a", stem: "#9b6436", pants: "#7a4a26", pattern: "#eab768", scarf: "#5aa83a" },
  noppy: { body: "#9be6bb", leaf: "#4ade80", stem: "#16a34a", overall: "#6b9bd8", button: "#ffd23f", shoe: "#c76b4a", belly: "#effbe6" },
  harasensei: { body: "#b98559", ear: "#9a6a44", face: "#ffe9c7", feather: "#c99a6a", beak: "#ff9f1c" },
  kurumisensei: { body: "#8e9bb0", tail: "#7a879d", tailTip: "#c5cedb", belly: "#f3ebdd", innerEar: "#f2b8b0", bow: "#167060" },
  pokosensei: { body: "#c99d70", dark: "#6a4b35", mask: "#7d5a40", muzzle: "#fbf0df", belly: "#f3e2c8", lens: "#dff1fb", rim: "#2f6f9f", ribbon: "#e0798a", ribbonDark: "#b9566a", frame: "#a8475b", pants: "#46557a", pantsDark: "#2f3b58" },
  common: { cheek: "#ff8a6a", mouth: "#e8574a", highlight: "#ffffff" },
} as const;

type Opt = { ink: string; eye: string };

const stroke = (ink: string, w = 2.2) => `stroke="${ink}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

/* ---------- 顔のパーツ(全員で共通のきまり) ---------- */

type FaceAt = { lx: number; rx: number; y: number; r: number; mx: number; my: number; browGap?: number };

/** 目。漫画のように大げさに、ひと目で気持ちがわかる形にする */
function eyes(face: Face, ink: string, f: FaceAt) {
  const { lx, rx, y, r } = f;
  const s = (w: number) => stroke(ink, w);
  const up = (x: number) => `<path d="M${x - 2.5} ${y + 0.9}Q${x} ${y - 2.8} ${x + 2.5} ${y + 0.9}" fill="none" ${s(2.4)}/>`; // ^
  const down = (x: number) => `<path d="M${x - 2.5} ${y - 0.6}Q${x} ${y + 2.2} ${x + 2.5} ${y - 0.6}" fill="none" ${s(2.4)}/>`; // ‿
  const flat = (x: number) => `<path d="M${x - 2.5} ${y + 0.6}Q${x} ${y + 1.4} ${x + 2.5} ${y + 0.6}" fill="none" ${s(2.2)}/>`;
  const dot = (x: number, rr = r, ox = 0, oy = 0) =>
    `<circle cx="${x + ox}" cy="${y + oy}" r="${rr}" fill="${ink}"/><circle cx="${x + ox + rr * 0.36}" cy="${y + oy - rr * 0.38}" r="${rr * 0.38}" fill="#fff"/>`;
  const big = (x: number) => `<circle cx="${x}" cy="${y}" r="${r * 1.55}" fill="#fff" ${s(1.8)}/><circle cx="${x}" cy="${y}" r="${r * 0.45}" fill="${ink}"/>`; // O_O
  switch (face) {
    case "happy":
      return up(lx) + up(rx);
    case "laugh": { // ∩∩ 大きく つむった笑い目(><は泣きにも見えるので使わない)
      const arc = (x: number) => `<path d="M${x - 3} ${y + 1.4}C${x - 2.4} ${y - 3.2} ${x + 2.4} ${y - 3.2} ${x + 3} ${y + 1.4}" fill="none" ${s(2.6)}/>`;
      return arc(lx) + arc(rx);
    }
    case "wink":
      return `<g class="hp-eyes">${dot(lx, r * 1.1)}</g>` + up(rx);
    case "proud":
      return down(lx) + down(rx);
    case "sleepy":
      return flat(lx) + flat(rx);
    case "surprise":
      return big(lx) + big(rx);
    case "think":
      return `<g class="hp-eyes">${dot(lx, r, 0.8, -0.9)}${dot(rx, r, 0.8, -0.9)}</g>`;
    case "shy":
      return `<g class="hp-eyes">${dot(lx, r * 0.85, -0.8, 0.6)}${dot(rx, r * 0.85, -0.8, 0.6)}</g>`;
    case "worried":
      return `<g class="hp-eyes">${dot(lx, r * 0.7)}${dot(rx, r * 0.7)}</g>`;
    case "sad": { // T T(ぎゅっと閉じた目。下から なみだが流れる)
      const t = (x: number) => `<path d="M${x - 2.7} ${y - 0.6}L${x + 2.7} ${y + 0.4}" fill="none" ${s(2.4)}/>`;
      return t(lx) + t(rx).replace(`${y - 0.6}L`, `${y + 0.4}L`).replace(`${y + 0.4}" fill`, `${y - 0.6}" fill`);
    }
    case "angry":
      return `<g class="hp-eyes">${dot(lx, r * 0.85, 0, 0.5)}${dot(rx, r * 0.85, 0, 0.5)}</g>`;
    default:
      return `<g class="hp-eyes">${dot(lx)}${dot(rx)}</g>`;
  }
}

/** まゆ。強い気持ちのときは太く、大きく角度をつける */
function brows(face: Face, ink: string, f: FaceAt) {
  const by = f.y - (f.browGap ?? 4.6);
  const s = (w = 2) => stroke(ink, w);
  const pair = (l: string, r: string, w = 2) => `<path d="${l}" fill="none" ${s(w)}/><path d="${r}" fill="none" ${s(w)}/>`;
  switch (face) {
    case "think":
      return `<path d="M${f.rx - 2.4} ${by - 0.6}q2.4 -2 4.8 -0.2" fill="none" ${s()}/><path d="M${f.lx - 2.2} ${by + 0.8}h4.2" fill="none" ${s(1.8)}/>`;
    case "worried":
    case "sad": // 八の字
      return pair(`M${f.lx - 2.6} ${by + 1.4}L${f.lx + 2.2} ${by - 1}`, `M${f.rx + 2.6} ${by + 1.4}L${f.rx - 2.2} ${by - 1}`);
    case "angry": // 逆八の字(太く)
      return pair(`M${f.lx - 2.8} ${by - 1.2}L${f.lx + 2.4} ${by + 1.6}`, `M${f.rx + 2.8} ${by - 1.2}L${f.rx - 2.4} ${by + 1.6}`, 2.6);
    case "surprise":
      return pair(`M${f.lx - 2.2} ${by - 1.8}q2.2 -1.6 4.4 0`, `M${f.rx - 2.2} ${by - 1.8}q2.2 -1.6 4.4 0`, 1.8);
    case "proud":
      return pair(`M${f.lx - 2.4} ${by - 0.4}q2.4 -1.6 4.8 0`, `M${f.rx - 2.4} ${by - 0.4}q2.4 -1.6 4.8 0`);
    default:
      return "";
  }
}

function mouth(face: Face, ink: string, cx: number, y: number) {
  const red = PALETTE.common.mouth;
  const tongue = "#ffb3a8";
  const sm = (w: number) => stroke(ink, w);
  switch (face) {
    case "happy":
      return `<path d="M${cx - 3.4} ${y - 0.6}C${cx - 2.4} ${y + 4} ${cx + 2.4} ${y + 4} ${cx + 3.4} ${y - 0.6}Z" fill="${red}" ${sm(1.8)}/><path d="M${cx - 1.6} ${y + 2.4}q1.6 -1.2 3.2 0" fill="${tongue}"/>`;
    case "laugh":
      return `<path d="M${cx - 4.6} ${y - 1.2}C${cx - 3.4} ${y + 6} ${cx + 3.4} ${y + 6} ${cx + 4.6} ${y - 1.2}Z" fill="${red}" ${sm(1.8)}/><path d="M${cx - 2.4} ${y + 3.6}q2.4 -2 4.8 0" fill="${tongue}"/>`;
    case "wink": // てへっ(舌を ちょっと出す)
      return `<path d="M${cx - 3} ${y}Q${cx} ${y + 2.6} ${cx + 3} ${y}" fill="none" ${sm(2)}/><path d="M${cx + 0.2} ${y + 1.4}q0.2 2.6 1.8 2.6t1.6 -2.8" fill="${tongue}" ${sm(1.4)}/>`;
    case "proud": // ニッ(歯を見せる)
      return `<path d="M${cx - 3.8} ${y - 0.4}H${cx + 3.8}C${cx + 3.4} ${y + 3.2} ${cx - 3.4} ${y + 3.2} ${cx - 3.8} ${y - 0.4}Z" fill="#fff" ${sm(1.8)}/><path d="M${cx - 3.2} ${y + 0.9}H${cx + 3.2}" stroke="${ink}" stroke-width="0.9"/>`;
    case "think": // くちを横に
      return `<path d="M${cx - 0.6} ${y + 1}q1.4 -0.8 2.8 0" fill="none" ${sm(1.8)}/>`;
    case "shy":
      return `<path d="M${cx - 2.4} ${y + 0.8}q1.2 -1.4 2.4 0t2.4 0" fill="none" ${sm(1.8)}/>`;
    case "worried": // ギザギザ
      return `<path d="M${cx - 3.4} ${y + 1}l1.1 -1.2 1.1 1.2 1.1 -1.2 1.1 1.2 1.1 -1.2 1.1 1.2" fill="none" ${sm(1.6)}/>`;
    case "surprise":
      return `<ellipse cx="${cx}" cy="${y + 1.6}" rx="2.4" ry="3" fill="${red}" ${sm(1.8)}/>`;
    case "sad": // うわーん
      return `<path d="M${cx - 3.4} ${y + 3}C${cx - 3} ${y - 1} ${cx + 3} ${y - 1} ${cx + 3.4} ${y + 3}Q${cx} ${y + 1.8} ${cx - 3.4} ${y + 3}Z" fill="${red}" ${sm(1.8)}/>`;
    case "angry": // がーっ
      return `<path d="M${cx - 3.6} ${y - 0.2}H${cx + 3.6}L${cx + 2.4} ${y + 3.6}H${cx - 2.4}Z" fill="${red}" ${sm(1.8)}/><path d="M${cx - 3} ${y + 0.8}H${cx + 3}" stroke="#fff" stroke-width="1.4"/>`;
    case "sleepy":
      return `<ellipse cx="${cx}" cy="${y + 0.8}" rx="1.1" ry="1.3" fill="${red}" ${sm(1.4)}/>`;
    default:
      return `<path d="M${cx - 2.3} ${y}Q${cx} ${y + 2.5} ${cx + 2.3} ${y}" fill="none" ${sm(2)}/>`;
  }
}

/** 顔の上に のせる漫画の記号(滝なみだ・あせ・怒りマーク・鼻ちょうちん など) */
function faceExtras(face: Face, f: FaceAt) {
  const tear = (x: number) =>
    `<path d="M${x - 1.2} ${f.y + 1}V${f.y + 9.6}Q${x} ${f.y + 11} ${x + 1.2} ${f.y + 9.6}V${f.y + 1}Z" fill="#9fdcff" stroke="#4a90c8" stroke-width="0.9" stroke-linejoin="round" opacity="0.95"/>`;
  switch (face) {
    case "sad":
      return tear(f.lx) + tear(f.rx);
    case "laugh": { // 顔の横に 笑いの線(なみだに見えないよう、あたたかい色の短い線)
      const c = "#f08a3c";
      return `<path d="M${f.lx - 7} ${f.y - 7.4}l-2 -2.2M${f.lx - 8.2} ${f.y - 3.6}l-2.8 -0.6M${f.rx + 7} ${f.y - 7.4}l2 -2.2M${f.rx + 8.2} ${f.y - 3.6}l2.8 -0.6" fill="none" stroke="${c}" stroke-width="1.4" stroke-linecap="round"/>`;
    }
    case "shy": {
      const hatch = (x: number) => `<path d="M${x - 2.2} ${f.y + 5}l1.2 -1.8M${x} ${f.y + 5}l1.2 -1.8M${x + 2.2} ${f.y + 5}l1.2 -1.8" fill="none" stroke="#e8574a" stroke-width="1" stroke-linecap="round"/>`;
      return hatch(f.lx - 4.2) + hatch(f.rx + 3.4);
    }
    case "worried": // 大きな あせ
      return `<path d="M${f.rx + 7} ${f.y - 8}c0 0 -2.6 3.4 -2.6 5a2.6 2.6 0 0 0 5.2 0c0 -1.6 -2.6 -5 -2.6 -5z" fill="#bfe6ff" stroke="#4a90c8" stroke-width="1.1"/>`;
    case "angry": // おでこの怒りマーク
      return `<g transform="translate(${f.rx + 1.6} ${f.y - 12}) scale(0.62)">${markSvg("anger")}</g>`;
    case "sleepy": // 鼻ちょうちん
      return `<circle cx="${f.rx + 1.4}" cy="${f.y + 5.6}" r="2.8" fill="#d8f0ff" stroke="#6fb2e0" stroke-width="0.9" opacity="0.9"/><path d="M${f.rx + 0.4} ${f.y + 4.4}a1.4 1.4 0 0 1 1.4 -1" fill="none" stroke="#fff" stroke-width="0.8" stroke-linecap="round"/>`;
    case "surprise": // 頭の横に ショックの線
      return `<path d="M${f.lx - 7.4} ${f.y - 6}l-2.4 -1.6M${f.lx - 7.8} ${f.y - 2.6}l-2.8 0M${f.rx + 7.4} ${f.y - 6}l2.4 -1.6M${f.rx + 7.8} ${f.y - 2.6}l2.8 0" fill="none" stroke="${EYE}" stroke-width="1.3" stroke-linecap="round"/>`;
    default:
      return "";
  }
}

/** 漫符。どのキャラクターでも左上(2〜11, 0〜11)に置く */
export function markSvg(m: Mark): string {
  const ink = EYE;
  switch (m) {
    case "question":
      return `<path d="M4.4 4.6C4.4 2.4 6 1 8 1S11.4 2.4 11.4 4.2C11.4 6.4 8.2 6.6 8.2 8.8" fill="none" stroke="#4a83e6" stroke-width="2" stroke-linecap="round"/><circle cx="8.2" cy="11.4" r="1.2" fill="#4a83e6"/>`;
    case "exclaim":
      return `<path d="M7 1.2V7.8" stroke="#e8574a" stroke-width="2.4" stroke-linecap="round"/><circle cx="7" cy="11" r="1.3" fill="#e8574a"/><path d="M2.6 3.4l1.6 1.6M11.4 3.4l-1.6 1.6" stroke="#e8574a" stroke-width="1.4" stroke-linecap="round"/>`;
    case "sweat":
      return `<path d="M8 1.6c0 0 -3.2 4.2 -3.2 6.2a3.2 3.2 0 0 0 6.4 0c0 -2 -3.2 -6.2 -3.2 -6.2z" fill="#bfe6ff" stroke="#4a90c8" stroke-width="1.2"/><path d="M6.6 7.6a1.6 1.6 0 0 0 1 1.6" fill="none" stroke="#fff" stroke-width="1" stroke-linecap="round"/>`;
    case "sparkle":
      return `<path d="M7 0.6L8.2 4.4L12 5.6L8.2 6.8L7 10.6L5.8 6.8L2 5.6L5.8 4.4Z" fill="#ffd23f" stroke="#e0a400" stroke-width="1" stroke-linejoin="round"/><circle cx="11.6" cy="10.4" r="1.1" fill="#ffd23f"/>`;
    case "heart":
      return `<path d="M7.4 11C3.2 8.2 2 6.2 2 4.4A2.8 2.8 0 0 1 7.4 3.2A2.8 2.8 0 0 1 12.8 4.4C12.8 6.2 11.6 8.2 7.4 11Z" fill="#ff8fa8" stroke="#d9506e" stroke-width="1.1" stroke-linejoin="round"/>`;
    case "anger":
      return `<g fill="none" stroke="#e8574a" stroke-width="1.8" stroke-linecap="round"><path d="M3 5.4Q5.4 5.4 5.4 3"/><path d="M8.6 3Q8.6 5.4 11 5.4"/><path d="M3 8.6Q5.4 8.6 5.4 11"/><path d="M8.6 11Q8.6 8.6 11 8.6"/></g>`;
    case "zzz":
      return `<g fill="none" stroke="#7a8db8" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2.4 6.6h3.6l-3.6 4h3.6"/><path d="M8 1.6h3l-3 3.2h3"/></g>`;
    case "note":
      return `<path d="M5 9.6V2.4L11 1V8.2" fill="none" stroke="${ink}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="3.8" cy="9.8" rx="1.8" ry="1.4" fill="${ink}"/><ellipse cx="9.8" cy="8.4" rx="1.8" ry="1.4" fill="${ink}"/>`;
  }
}

/** 顔ぜんぶ(ほっぺ・目・まゆ・口・のせもの・漫符) */
function face(face: Face, eye: string, f: FaceAt, cheek: [number, number, number], mouthOverride?: string) {
  const mark = FACE_MARK[face];
  return [
    cheeks(cheek[0], cheek[1], cheek[2], face === "shy" || face === "angry" ? 0.95 : 0.55, face === "shy" ? 1.5 : 1),
    eyes(face, eye, f),
    brows(face, eye, f),
    mouthOverride ?? mouth(face, eye, f.mx, f.my),
    faceExtras(face, f),
    mark && face !== "angry" ? `<g transform="translate(${f.lx - 13} ${f.y - 19})"><g class="hp-mark">${markSvg(mark)}</g></g>` : "",
  ].join("");
}

const cheeks = (lx: number, rx: number, y: number, op = 0.55, k = 1) =>
  `<ellipse cx="${lx}" cy="${y}" rx="${2.9 * k}" ry="${1.8 * k}" fill="${PALETTE.common.cheek}" opacity="${op}"/>` +
  `<ellipse cx="${rx}" cy="${y}" rx="${2.9 * k}" ry="${1.8 * k}" fill="${PALETTE.common.cheek}" opacity="${op}"/>`;

/** 左上の白い弧(光)。全員1本だけ。 */
const shine = (d: string) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity="0.75"/>`;

/* ---------- 一人ずつ ---------- */

function hinopon(f: Face, { ink, eye }: Opt) {
  const c = PALETTE.hinopon;
  const s = stroke(ink);
  return [
    // あし
    `<ellipse cx="18.6" cy="43.4" rx="3.4" ry="2.2" fill="${c.body}" ${s}/>`,
    `<ellipse cx="29.4" cy="43.4" rx="3.4" ry="2.2" fill="${c.body}" ${s}/>`,
    // うで(左はあいさつで少し上げる)
    // からだ(ぽんなわびわ。頭とからだがひとつづき)
    `<path d="M24 7.4C33.2 7.4 38.8 13 38.8 20.6C38.8 25.4 37 28.4 35.8 30.6C36.8 32.4 37 35.6 36.4 38.6C35.8 41.6 31.6 42.6 24 42.6S12.2 41.6 11.6 38.6C11 35.6 11.2 32.4 12.2 30.6C11 28.4 9.2 25.4 9.2 20.6C9.2 13 14.8 7.4 24 7.4Z" fill="${c.body}" ${s}/>`,
    // パンツ(もよう入り)
    `<path d="M11.7 36C18 37.8 30 37.8 36.3 36C36.5 37 36.5 37.8 36.4 38.6C35.8 41.6 31.6 42.6 24 42.6S12.2 41.6 11.6 38.6C11.5 37.8 11.5 37 11.7 36Z" fill="${c.pants}" ${s}/>`,
    `<path d="M15.6 40.4l2.1 -1.7 2.1 1.7 2.1 -1.7 2.1 1.7 2.1 -1.7 2.1 1.7 2.1 -1.7 2.1 1.7" fill="none" stroke="${c.pattern}" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>`,
    // スカーフ(太めの帯と、前の結び目)
    `<path d="M11.6 26.6C17.6 30 30.4 30 36.4 26.6L35.6 31C29.8 34 18.2 34 12.4 31Z" fill="${c.scarf}" ${stroke(ink, 1.8)}/>`,
    `<path d="M23.2 32.4L19.4 36.6L23.8 35.4ZM24.8 32.4L28.6 36.6L24.2 35.4Z" fill="${c.scarf}" ${stroke(ink, 1.6)}/>`,
    `<circle cx="24" cy="32.2" r="2" fill="${c.scarf}" ${stroke(ink, 1.6)}/>`,
    `<g class="hp-arm-l"><path d="M13.4 30.2C9.8 29 7.2 31.4 8.2 34.2C9 36.2 11.8 36.4 13.2 34.6" fill="${c.body}" ${s}/></g>`,
    `<g class="hp-arm-r"><path d="M34.6 30.2C38.2 29 40.8 31.4 39.8 34.2C39 36.2 36.2 36.4 34.8 34.6" fill="${c.body}" ${s}/></g>`,
    // へたと葉っぱ
    `<path d="M22.9 8.6L24 2.8L26.4 3.2L25.6 8.8Z" fill="${c.stem}" ${stroke(ink, 1.8)}/>`,
    `<g class="hp-leaf"><path d="M25.6 4.2C28.6 0 35.6 -0.4 39.4 3.4C36.6 8.6 29.6 9.4 25.6 4.2Z" fill="${c.leaf}" ${stroke(ink, 2)}/><path d="M27.6 4.4C31 4.2 34.4 3.6 37.6 3.2" fill="none" stroke="${c.leafVein}" stroke-width="1" stroke-linecap="round"/></g>`,
    shine("M13.6 17C14.6 13.2 17.4 10.6 20.6 10"),
    // かお
    face(f, eye, { lx: 18.8, rx: 29.2, y: 19.4, r: 2.3, mx: 24, my: 22.8 }, [14.4, 33.6, 23.2]),
  ].join("");
}

function noppy(f: Face, { ink, eye }: Opt) {
  const c = PALETTE.noppy;
  const s = stroke(ink);
  return [
    // あし(左右のあいだにすき間をあけて、軽く見せる)
    `<path d="M18.6 37V41.4C18.6 42.8 21.2 42.8 21.2 41.4V37Z" fill="${c.body}" ${s}/>`,
    `<path d="M26.8 37V41.4C26.8 42.8 29.4 42.8 29.4 41.4V37Z" fill="${c.body}" ${s}/>`,
    `<ellipse cx="19.4" cy="43.2" rx="2.7" ry="1.7" fill="${c.shoe}" ${s}/>`,
    `<ellipse cx="28.6" cy="43.2" rx="2.7" ry="1.7" fill="${c.shoe}" ${s}/>`,
    // うで(左は手をふる)
    `<g class="hp-arm-l"><ellipse cx="15" cy="29.8" rx="2" ry="3.4" transform="rotate(-38 15 29.8)" fill="${c.body}" ${s}/></g>`,
    `<g class="hp-arm-r"><ellipse cx="32.6" cy="34.6" rx="2" ry="3.2" transform="rotate(-28 32.6 34.6)" fill="${c.body}" ${s}/></g>`,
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
    face(f, eye, { lx: 18.8, rx: 29.2, y: 20.8, r: 2.4, mx: 24, my: 23.8 }, [14.8, 33.2, 24.2]),
  ].join("");
}

function harasensei(f: Face, { ink, eye }: Opt) {
  const c = PALETTE.harasensei;
  const s = stroke(ink);
  // ふくろうの目は白い円の中に黒目。口のかわりに くちばし
  const open = f === "happy" || f === "laugh" || f === "surprise" || f === "wink";
  const beak = open
    ? `<path d="M22 27h4l-2 3.6z" fill="${c.beak}" ${stroke(ink, 1.6)}/><path d="M22.6 27.3h2.8" stroke="${eye}" stroke-width="1.2" stroke-linecap="round"/>`
    : `<path d="M22 27h4l-2 3z" fill="${c.beak}" ${stroke(ink, 1.6)}/>`;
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
    face(f, eye, { lx: 18.5, rx: 29.5, y: 22.3, r: 2.1, mx: 24, my: 28, browGap: 7.4 }, [12.6, 35.4, 27.4], beak),
    `<g class="hp-arm-l"><path d="M10 30c-2 2-2 6 1 8" fill="none" ${s}/></g>`,
    `<g class="hp-arm-r"><path d="M38 30c2 2 2 6-1 8" fill="none" ${s}/></g>`,
  ].join("");
}

function kurumisensei(f: Face, { ink, eye }: Opt) {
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
    `<g class="hp-arm-l"><ellipse cx="18.2" cy="36" rx="1.9" ry="1.6" fill="${c.body}" ${stroke(ink, 1.8)}/></g>`,
    `<g class="hp-arm-r"><ellipse cx="25.8" cy="36" rx="1.9" ry="1.6" fill="${c.body}" ${stroke(ink, 1.8)}/></g>`,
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
    `<ellipse cx="22" cy="21.9" rx="1.4" ry="1" fill="${eye}"/>`,
    face(f, eye, { lx: 17.4, rx: 26.6, y: 19.2, r: 2.2, mx: 22, my: 23.6, browGap: 4.2 }, [13.6, 30.4, 23.4],
      f === "normal" ? `<path d="M19.8 23.4q1.1 1.4 2.2 0q1.1 1.4 2.2 0" fill="none" ${stroke(eye, 1.6)}/>` : undefined),
  ].join("");
}

function pokosensei(f: Face, { ink, eye }: Opt) {
  const c = PALETTE.pokosensei;
  const s = stroke(ink);
  return [
    // しっぽ(ふさふさ。先が こい茶)
    `<g class="hp-tail"><path d="M30.4 38.6C36.6 41.4 42.6 39.4 43.6 34.6C44.4 30.6 41.2 28.4 38.6 30C36.6 31.4 34.4 33.8 30.6 34.4Z" fill="${c.body}" ${s}/><path d="M43.4 35C42.8 37.8 40.4 39.6 37.4 39.8C39.6 38.4 41.4 36.6 42 33.6Z" fill="${c.dark}"/></g>`,
    // あし(こい茶)
    `<ellipse cx="18.8" cy="43.1" rx="3.1" ry="2" fill="${c.dark}" ${s}/>`,
    `<ellipse cx="29.2" cy="43.1" rx="3.1" ry="2" fill="${c.dark}" ${s}/>`,
    // からだ(まるい おなか)
    `<path d="M24 27.4C30.4 27.4 33.4 31.4 33.4 35.8C33.4 40.2 29.6 42.4 24 42.4S14.6 40.2 14.6 35.8C14.6 31.4 17.6 27.4 24 27.4Z" fill="${c.body}" ${s}/>`,
    // 白い シャツ(12/18 たか「白シャツ着せて」)
    `<path d="M24 27.4C30.4 27.4 33.4 31.4 33.4 35.8L33.1 37.2C30 38.2 18 38.2 14.9 37.2L14.6 35.8C14.6 31.4 17.6 27.4 24 27.4Z" fill="#fff" ${s}/>`,
    // パンツ(12/18 たか「少女に見えるから、パンツルックに」)
    `<path d="M14.9 37.2C18 38.2 30 38.2 33.1 37.2L33.3 41.8C31.4 42.8 26.6 42.8 24.8 42.2L24 39.4L23.2 42.2C21.4 42.8 16.6 42.8 14.7 41.8Z" fill="${c.pants}" ${stroke(ink, 1.5)}/>`,
    `<path d="M16 38.4H32" fill="none" stroke="${c.pantsDark}" stroke-width="1" stroke-linecap="round"/>`,
    // 白い えりと リボン(女性の 先生。12/18 たか「女性にしたい」)
    `<path d="M18.6 29.4L24 32.2L29.4 29.4L28.6 33.4L24 32.2L19.4 33.4Z" fill="#fff" ${stroke(ink, 1.4)}/>`,
    `<path d="M24 32.4L19.6 30.2V34.8ZM24 32.4L28.4 30.2V34.8Z" fill="${c.ribbon}" ${stroke(ink, 1.3)}/>`,
    `<path d="M23.4 33L22.2 37.2M24.6 33L25.8 37.2" fill="none" stroke="${c.ribbon}" stroke-width="1.6" stroke-linecap="round"/>`,
    `<circle cx="24" cy="32.4" r="1.4" fill="${c.ribbonDark}" ${stroke(ink, 1.2)}/>`,
    // 左うで
    `<g class="hp-arm-l"><ellipse cx="14.6" cy="33.2" rx="2.1" ry="3.4" transform="rotate(28 14.6 33.2)" fill="#fff" ${s}/><circle cx="13.1" cy="36.3" r="1.6" fill="${c.dark}" ${stroke(ink, 1.2)}/></g>`,
    // 右うでと 虫めがね(見やぶる 先生の 目じるし)
    `<g class="hp-arm-r"><path d="M35.6 33.6L39.6 37.4" fill="none" ${stroke(ink, 3.6)}/><path d="M35.6 33.6L39.6 37.4" fill="none" stroke="${c.rim}" stroke-width="1.6" stroke-linecap="round"/>` +
      `<circle cx="38.6" cy="28.8" r="4.2" fill="${c.lens}" stroke="${c.rim}" stroke-width="2.2"/><path d="M36.4 27.4C36.8 26.4 37.6 25.8 38.6 25.6" fill="none" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/>` +
      `<ellipse cx="33.6" cy="32.6" rx="2.1" ry="3.2" transform="rotate(-40 33.6 32.6)" fill="#fff" ${s}/><circle cx="35.5" cy="34.2" r="1.6" fill="${c.dark}" ${stroke(ink, 1.2)}/></g>`,
    // みみ(まるく 小さい)
    `<path d="M12.6 14.2C11.2 10.6 12 7.2 14.4 6.6C17 6.2 19.2 8.6 19.8 10.8Z" fill="${c.body}" ${s}/><path d="M14 11.6C13.6 9.8 14.2 8.6 15.2 8.4C16.4 8.4 17.2 9.4 17.6 10.4Z" fill="${c.dark}"/>`,
    `<path d="M35.4 14.2C36.8 10.6 36 7.2 33.6 6.6C31 6.2 28.8 8.6 28.2 10.8Z" fill="${c.body}" ${s}/><path d="M34 11.6C34.4 9.8 33.8 8.6 32.8 8.4C31.6 8.4 30.8 9.4 30.4 10.4Z" fill="${c.dark}"/>`,
    // あたま
    `<ellipse cx="24" cy="19.4" rx="12.8" ry="10.6" fill="${c.body}" ${s}/>`,
    // たぬきの めのまわりの もよう(外がわが 下がる)
    `<path d="M13.4 20.8C13.4 17.4 16.4 16.4 19.4 17.2C21.6 17.8 22.4 19.6 21.8 21.6C21 23.8 17.6 25.2 15.4 24.6C14 24.2 13.4 22.6 13.4 20.8Z" fill="${c.mask}"/>`,
    `<path d="M34.6 20.8C34.6 17.4 31.6 16.4 28.6 17.2C26.4 17.8 25.6 19.6 26.2 21.6C27 23.8 30.4 25.2 32.6 24.6C34 24.2 34.6 22.6 34.6 20.8Z" fill="${c.mask}"/>`,
    `<circle cx="18.4" cy="20.4" r="3" fill="${c.muzzle}"/><circle cx="29.6" cy="20.4" r="3" fill="${c.muzzle}"/>`,
    // はなの まわり
    `<ellipse cx="24" cy="24.6" rx="4.6" ry="3.4" fill="${c.muzzle}"/>`,
    `<ellipse cx="24" cy="22.9" rx="1.5" ry="1.05" fill="${eye}"/>`,
    shine("M13.6 15.6C14.6 12.6 17 10.4 20 9.8"),
    face(f, eye, { lx: 18.4, rx: 29.6, y: 20.4, r: 1.9, mx: 24, my: 25.4, browGap: 5.2 }, [13.4, 34.6, 26]),
    // まつげ(めがねの 外がわ)と、頭の 花かざり
    `<path d="M13.8 18.6L11.6 17.4M14.4 16.8L12.6 15M15.6 15.6L14.6 13.8M34.2 18.6L36.4 17.4M33.6 16.8L35.4 15M32.4 15.6L33.4 13.8" fill="none" stroke="${ink}" stroke-width="1.2" stroke-linecap="round"/>`,
    `<g transform="translate(15 9.4)"><circle cx="0" cy="-2.2" r="1.9" fill="${c.ribbon}" ${stroke(ink, 0.9)}/><circle cx="2.1" cy="-0.7" r="1.9" fill="${c.ribbon}" ${stroke(ink, 0.9)}/><circle cx="1.3" cy="1.8" r="1.9" fill="${c.ribbon}" ${stroke(ink, 0.9)}/><circle cx="-1.3" cy="1.8" r="1.9" fill="${c.ribbon}" ${stroke(ink, 0.9)}/><circle cx="-2.1" cy="-0.7" r="1.9" fill="${c.ribbon}" ${stroke(ink, 0.9)}/><circle r="1.3" fill="#ffe08a" ${stroke(ink, 0.8)}/></g>`,
    // まるい めがね(本を よく 読む 先生)
    `<circle cx="18.4" cy="20.4" r="4.3" fill="none" stroke="${c.frame}" stroke-width="1.3"/><circle cx="29.6" cy="20.4" r="4.3" fill="none" stroke="${c.frame}" stroke-width="1.3"/>`,
    `<path d="M22.7 20.2Q24 19.2 25.3 20.2M14.1 19.6L12.4 18.6M33.9 19.6L35.6 18.6" fill="none" stroke="${c.frame}" stroke-width="1.3" stroke-linecap="round"/>`,
  ].join("");
}

const DRAW: Record<CharacterId, (face: Face, o: Opt) => string> = { hinopon, noppy, harasensei, kurumisensei, pokosensei };

/** <svg> の中身だけ(viewBox 0 0 48 48 に入れて使う) */
/** 線の太さの倍率。全部の線をまとめて細くする(ごちゃごちゃして見えないように) */
export const LINE_SCALE = 0.66;
const thin = (svg: string) =>
  svg.replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${Math.max(0.6, +(Number(w) * LINE_SCALE).toFixed(2))}"`);

export function characterInner(id: CharacterId, face: Face = "normal"): string {
  return thin(DRAW[id](face, { ink: LINE[id], eye: EYE }));
}

/** そのまま保存できる .svg ファイルの中身 */
export function characterSvgFile(id: CharacterId, face: Face = "normal", size = 480): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 50 50" width="${size}" height="${size}">${characterInner(id, face)}</svg>\n`;
}

/* ---------- 顔アップの会話アイコン(RPGの会話ウインドウに出るような顔だけの枠) ---------- */

/** 顔アップで切りとる範囲(48格子の中の x, y, 一辺) */
const ICON_CROP: Record<CharacterId, [number, number, number]> = {
  hinopon: [5, 0, 38],
  noppy: [5, 1, 38],
  harasensei: [5, 4, 38],
  kurumisensei: [3, 1, 38],
  pokosensei: [5, 2, 38],
};
/** 枠の地の色(キャラクターの色を うすくしたもの) */
export const ICON_BG: Record<CharacterId, string> = {
  hinopon: "#fff0d6",
  noppy: "#e3f7ea",
  harasensei: "#f6ead9",
  kurumisensei: "#e8edf4",
  pokosensei: "#f5ead9",
};

/** 顔アップのアイコン(角の丸い四角の枠)。<svg> の中身と viewBox を返す */
/** body を渡すと、顔の絵の代わりにそれを枠に入れる(アニメーションつきの会話アイコン用) */
export function characterIcon(id: CharacterId, face: Face = "normal", uid = `${id}-${face}`, body?: string): { viewBox: string; inner: string } {
  const [x, y, w] = ICON_CROP[id];
  const r = w * 0.24;
  const clip = `hp-ic-${uid}`;
  const inner =
    `<defs><clipPath id="${clip}"><rect x="${x}" y="${y}" width="${w}" height="${w}" rx="${r}"/></clipPath></defs>` +
    `<rect x="${x}" y="${y}" width="${w}" height="${w}" rx="${r}" fill="${ICON_BG[id]}"/>` +
    `<g clip-path="url(#${clip})"><g transform="translate(0 4)">${body ?? characterInner(id, face)}</g></g>` +
    `<rect x="${x}" y="${y}" width="${w}" height="${w}" rx="${r}" fill="none" stroke="${LINE[id]}" stroke-width="1.2"/>`;
  return { viewBox: `${x - 1} ${y - 1} ${w + 2} ${w + 2}`, inner };
}

export function characterIconSvgFile(id: CharacterId, face: Face = "normal", size = 256): string {
  const { viewBox, inner } = characterIcon(id, face);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="${size}" height="${size}">${inner}</svg>\n`;
}
