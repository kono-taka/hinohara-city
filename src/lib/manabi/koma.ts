/*
 * 単元を「こま」(数分で おわる 小さな まとまり)に 分ける。
 * 2026-12-17 たか「道の ◯1つが 結構 長い」。学校では 1単元に 10時間ほど かけるので、
 * 1単元を 道の 丸1つに すると 1回が 長すぎる。Duolingo・Speak のように、丸1つ = 数分(1こま)に する。
 * 単元は 道の 上の 区切り(見出し)、丸は こま。
 *
 * 分け方(データは そのまま、ここで きめる):
 * - 1こめ: (さきに やる ゲーム)+ かんがえよう + ステップの はじめ 2つ(ステップが 3つ以下なら ぜんぶ)
 * - なかの こま: のこりの ステップを 3つずつ(へんに あまらない ように ならす)
 * - さいご: まとめ + どこで つかう? + ゲーム + れんしゅう + なぜ? + ゴール。
 *   れんしゅうと ゲームが 多い(おもさ 6より 上)ときは「まとめ」と「れんしゅう」の 2こまに 分ける
 * - ステップの ない 単元: 1こめ = かんがえよう + まとめ。そのあとは 上と 同じ
 */
import type { Unit } from "./types";

export type KomaKind = "hajime" | "steps" | "matome" | "renshu";
export type Koma = {
  kind: KomaKind;
  /** この こまで やる ステップ [はじめ, おわり)(0はじまり) */
  steps?: [number, number];
  /** この こまで 見せる ばめんの id(UnitFlow の Stage.id) */
  stages: string[];
};

/** n こを、1つ あたり 3つまでで ならして 分ける(7 → 3,2,2 ではなく 3,2 … と 前を 多めに) */
function chunks(from: number, to: number, size = 3): [number, number][] {
  const n = to - from;
  if (n <= 0) return [];
  const k = Math.ceil(n / size);
  const out: [number, number][] = [];
  let at = from;
  for (let i = 0; i < k; i++) {
    const len = Math.floor(n / k) + (i < n % k ? 1 : 0);
    out.push([at, at + len]);
    at += len;
  }
  return out;
}

const gameFirstOf = (u: Unit) => !!u.game && (u.game.game.kind === "beatgame" || u.game.game.kind === "coach");

/** 1年さんすうの「かずで あそぼう」ゲーム。単元の なかみが ゲームで、説明の はなしと ステップは 出さない */
export const KAZU_GAMES = new Set<string>(["sugoroku", "tsumiki", "bus", "juu", "patto", "nagasa", "katachi", "tokei", "narabu", "wake", "mizu", "hirosa", "tower", "narande", "kazumix", "yomu"]);
export const gameMainOf = (u: Unit) => !!u.game && (!!u.game.main || KAZU_GAMES.has(u.game.game.kind));

export function komaOf(u: Unit, opts: { wake?: boolean } = {}): Koma[] {
  if (gameMainOf(u)) {
    // 1こめ = なぞ + あそぶ。2こめ = まとめ(1行)+ たしかめ + なぞの こたえ
    const tail = [...(u.practice.length > 0 ? ["practice"] : []), ...(u.think ? ["think"] : []), ...(u.nazo ? ["kotae"] : []), "owari"];
    return [
      { kind: "hajime", stages: [...(u.nazo ? ["nazo"] : []), "game"] },
      { kind: "renshu", stages: ["learn", ...(opts.wake || u.kurashi ? [opts.wake ? "wake" : "kurashi"] : []), ...tail] },
    ];
  }
  const nSteps = u.steps?.length ?? 0;
  const gameFirst = gameFirstOf(u);
  const head = [...(u.nazo ? ["nazo"] : []), ...(gameFirst ? ["game"] : []), "intro"];
  const out: Koma[] = [];
  if (nSteps > 0) {
    const first = nSteps <= 3 ? nSteps : 2;
    out.push({ kind: "hajime", steps: [0, first], stages: [...head, "steps"] });
    for (const c of chunks(first, nSteps)) out.push({ kind: "steps", steps: c, stages: ["steps"] });
  }
  const after = [
    ...(nSteps > 0 ? [] : head),
    "learn",
    ...(opts.wake || u.kurashi ? [opts.wake ? "wake" : "kurashi"] : []),
    ...(u.game && !gameFirst ? ["game"] : []),
  ];
  const tail = [...(u.practice.length > 0 ? ["practice"] : []), ...(u.think ? ["think"] : []), ...(u.nazo ? ["kotae"] : []), "owari"];
  // れんしゅうと ゲームの おもさ(れんしゅう 1もん = 1、ゲーム = 2)
  const heavy = u.practice.length + (u.game && !gameFirst ? 2 : 0) > 6;
  if (heavy || (nSteps === 0 && u.practice.length > 3)) {
    out.push({ kind: nSteps > 0 ? "matome" : "hajime", stages: after });
    out.push({ kind: "renshu", stages: tail });
  } else {
    out.push({ kind: nSteps > 0 ? "matome" : "hajime", stages: [...after, ...tail] });
  }
  return out;
}

/** こまの 名前(道の カードと こまの おわりに 出す)。ステップは その こまの はじめの ステップの 題 */
export function komaLabel(k: Koma, u: Unit): string {
  if (k.kind === "renshu") return "れんしゅう";
  if (k.kind === "matome") return "まとめ";
  if (k.steps && u.steps) return u.steps[k.steps[0]].title;
  return "はじめよう";
}

/**
 * こまに 分けて 見せる 単元。もくじが こみち(UnitPath)の 教科は ぜんぶ(2026-12-17 たか「他の 教科にも 適用して」)。
 * 3つの力(柱)も 教科と 同じ こみちで こまに 分ける(12/18 たか「これも こみちに」)。ステップの ない 単元は 1こまの まま
 */
export const usesKoma = (_course: string, u: Unit) => komaOf(u).length > 1;

/** みちの 呼び名。ページの 題は「算数の みち」なので、おわりの ボタンも「みちに もどる」(1つの 所に 呼び名は 1つ。2026-12-20 たか) */
export const MICHI_NAME = "みち";
/** もくじの 見出しに 出す 名前(はらっぱに かける。たか 12/17) */
export const MICHI_TITLE = "はらっぱの こみち";
