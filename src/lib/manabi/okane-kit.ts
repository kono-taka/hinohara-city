import type { Exercise } from "./types";

/* おかね・しゃかい の 単元データで つかう 小さな 道具(okane*.ts) */

/** 数や ことばで こたえる 問題 */
export const q = (question: string, a: number | string, more: Partial<Exercise> = {}): Exercise => ({ q: question, a: String(a), ...more });
/** えらぶ 問題(こたえの 位置は 問題ごとに かえる。いつも 1ばんが こたえに しない) */
export const ch = (question: string, a: string, choices: string[], more: Partial<Exercise> = {}): Exercise => ({ q: question, a, choices, ...more });
