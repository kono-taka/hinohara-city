/*
 * 単元の 問い(Unit.toi)。子どもに 見せる 題は 問いの 形に する(docs/manabi-hensan.md 4.10)。
 * 道・単元の 見出し・つぎへ・カードは 問いを 出し、教科の 名前(Unit.title)は 小さく そえる。
 * 検索・パンくず・大人向けの 表は 教科の 名前の まま。
 */
export const toiOf = (u: { title: string; toi?: string }) => u.toi ?? u.title;
