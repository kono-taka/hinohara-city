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
/** 道の よこの ずれの はば(390px でも 丸と ふだが はみ出ない) */
const FAR = 78;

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
  // 道の ずれ: 地形の 反対がわへ。地形の はじめと おわりは ゆるく
  const want: number[] = Array.from({ length: n }, (_, i) => FAR * 0.35 * Math.sin(i * 0.9));
  for (const zn of zones)
    for (let i = zn.k0; i <= zn.k1; i++) {
      const edge = i === zn.k0 || i === zn.k1 ? 0.6 : 1;
      want[i] = -zn.side * FAR * edge * (0.85 + 0.15 * r(i * 3));
    }
  // 川は まっすぐ わたる(前と 後の 丸を そろえる)
  for (const rv of rivers) if (rv + 1 < n) want[rv + 1] = want[rv];
  // となりとの 差を 46px までに して、なめらかに
  const sway = want.slice();
  for (let i = 1; i < n; i++) sway[i] = sway[i - 1] + Math.max(-46, Math.min(46, sway[i] - sway[i - 1]));
  return { zones, rivers, sway: sway.map((v) => Math.round(v)) };
}

/** みち(丸 600こ まで)の 地形。道の ずれ と 地図の 地形は これを 共有する */
export const CHIKEI = chikei(600);
export const meander = (k: number) => CHIKEI.sway[k] ?? 0;
