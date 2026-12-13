import type { Maker } from "./kit";
import { MAKERS2 } from "./sansu2-gen";

/*
 * 2年生から の 算数の 問題づくり。教科(sansu2 など)→ 単元 → つくりかた。
 * 学年ごとの ファイルで つくり、ここに あつめる。
 */
export const UPPER: Record<string, Record<string, Maker[]>> = { sansu2: MAKERS2 };
