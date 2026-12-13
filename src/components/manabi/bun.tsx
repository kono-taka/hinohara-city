import { Fragment, type ReactNode } from "react";

/*
 * 分かち書きの 文を、空白と 句読点・かぎかっこの ところでだけ 折り返す。
 * keep-all だけだと Safari で「(」や「、」の あとなど、へんな 所で 折れる(2026-12 iPhone で確認)。
 * 文節(空白で 区切った かたまり)を、さらに 句読点の あと・かぎかっこの 前で 小さく 分け、
 * 1つずつ 折り返さない span に する。かたまりの あいだ(空白・<wbr>)でだけ 折れる。
 * 3年生からの 文(.mx-kanji)と 大人向け(.mx-adult)は CSS で ふつうに 折る。
 */
const MAX = 14; // これより 長い かたまりは 1行に おさまらないことが あるので ふつうに 折る

function pieces(chunk: string): string[] {
  return chunk
    .replace(/([、。!?])(?![」』)、。!?])/g, "$1\u0000")
    .replace(/(.)([「『(])/g, (m, a: string, b: string) => (/[「『(]/.test(a) ? m : `${a}\u0000${b}`))
    .split("\u0000")
    .filter(Boolean);
}

export function bun(text: string): ReactNode {
  if (!/[ 、。「]/.test(text)) return text;
  return text.split(/( +)/).map((chunk, i) => {
    if (chunk.trim() === "") return chunk;
    const ps = pieces(chunk);
    return (
      <Fragment key={i}>
        {ps.map((p, j) => (
          <Fragment key={j}>
            {j > 0 && <wbr />}
            <span className={p.length > MAX ? "mx-bun long" : "mx-bun"}>{p}</span>
          </Fragment>
        ))}
      </Fragment>
    );
  });
}
