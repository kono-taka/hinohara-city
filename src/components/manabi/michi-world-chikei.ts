/**
 * みちの 地形を 先に 決めて、道は その 上を 通す(2026-12-19 たか「地形が まず あり、その 上に 小道が ある」)。
 * 丸の 番号 k ごとに、左か 右に 湖・丘・森 などの 地形を おき、道は その 反対がわへ よける。地形の あいだの 川は 道が まっすぐ わたる。
 * 値は 丸の 番号で 決まる(いつも 同じ 形。くじに しない)。
 */
export type ZoneKind = "lake" | "hill" | "mori" | "iwa";
export type Zone = { k0: number; k1: number; side: -1 | 1; kind: ZoneKind; seed: number };
export type Chikei = { zones: Zone[]; rivers: number[]; sway: number[] };

const r = (i: number) => (((i + 1) * 2654435761) >>> 0) / 4294967296;
const KINDS: ZoneKind[] = ["lake", "hill", "mori", "iwa", "hill", "lake", "mori"];
/** 道の よこの ずれの はば(390px でも 丸と ふだが はみ出ない。れんしゅうの ふだを 出さない ので 広げた、たか 12/20「もう すこし 蛇行して いい」) */
const FAR = 100;

export function chikei(n: number): Chikei {
  const zones: Zone[] = [];
  const rivers: number[] = [];
  // はじめの 丸の まわりは あける(上の 帯に かくれて 何か わからない 形に なる)
  let k = 5;
  let side: -1 | 1 = -1;
  let z = 0;
  while (k < n) {
    const len = 4 + Math.floor(r(z * 7 + 1) * 4);
    zones.push({ k0: k, k1: Math.min(n - 1, k + len - 1), side, kind: KINDS[z % KINDS.length], seed: z * 1.7 + 0.3 });
    k += len;
    // 地形の あいだ: 1〜3この 丸。ときどき 川を わたる
    const gap = 1 + Math.floor(r(z * 7 + 2) * 3);
    if (gap >= 2 && r(z * 7 + 3) < 0.5) rivers.push(k);
    k += gap;
    // 同じ がわが 2回 つづく ことも ある(左右 交互だけだと 単調)
    side = r(z * 7 + 4) < 0.75 ? (side === -1 ? 1 : -1) : side;
    z++;
  }
  // 道の ずれ: 長い 波と 短い 波を かさねた、川の ような ゆるい 蛇行(たか 12/20「自然に もっと 蛇行」)。
  // 地形の 絵は 出さない(白地)ので、地形には 合わせない。1つの 曲がりは 丸 4〜5こ ぶん
  const sway = Array.from({ length: n }, (_, i) => FAR * (0.78 * Math.sin(i * 0.72) + 0.22 * Math.sin(i * 0.27 + 1.3)));
  return { zones, rivers, sway: sway.map((v) => Math.round(v)) };
}

/** みち(丸 600こ まで)の 地形。道の ずれ と 地図の 地形は これを 共有する */
export const CHIKEI = chikei(600);
export const meander = (k: number) => CHIKEI.sway[k] ?? 0;

/**
 * 道の 線(たか 12/20「丸と 丸を つなぐ 描き方でなく、なめらかな 道が まず あって そこに 丸が 置かれて いる」、Speak の 道)。
 * 地図の 上からの 高さ y(px)で きまる よこの ずれ。丸は この 線の 上の、じぶんの 高さの 所に のる。
 * 長い 波(1000px で 1往復)と 短い 波を かさねて、同じ 曲がりが くり返さない ように
 */
export const roadX = (y: number) => FAR * (0.78 * Math.sin((y / 1000) * 2 * Math.PI) + 0.22 * Math.sin((y / 2700) * 2 * Math.PI + 1.3));
