import { Fragment, type ReactNode } from "react";
import { wordGrade } from "@/lib/manabi/kanji-grade-map";

/*
 * 分かち書きの 文を、空白と 句読点・かぎかっこの ところでだけ 折り返す。
 * keep-all だけだと Safari で「(」や「、」の あとなど、へんな 所で 折れる(2026-12 iPhone で確認)。
 * 文節(空白で 区切った かたまり)を、さらに 句読点の あと・かぎかっこの 前で 小さく 分け、
 * 1つずつ 折り返さない span に する。かたまりの あいだ(空白・<wbr>)でだけ 折れる。
 * かっこ(「」『』())の 中は ひとかたまりに して、中では 折らない(ながい ときだけ 空白で 折る)。
 * 3年生からの 文(.mx-kanji)と 大人向け(.mx-adult)は CSS で ふつうに 折る。
 */
const MAX = 14;

/** 「位{くらい}」のように 書いた ふりがな。まだ ならって いない 漢字に つける */
const RUBY = /([\u4e00-\u9fff々]+)\{([^}]+)\}/g;

/** よみあげ・aria 用に、ふりがなの しるしを とった 文(漢字の 読みを つかう) */
export function plain(text: string): string {
  return text.replace(RUBY, "$2");
}

/**
 * 文の 中の ● は、図の ● と おなじ 色で 出す(文は 黒い ●、図は 青い ●、と ずれないように)。
 * 「あかい ●」「赤{あか}い ●」は 赤、ほかは 図の きほんの 青。
 */
const FRAC = /(?<![\d/.])(\d{1,3})\/(\d{1,3})(?![\d/])/;
const FRAC_G = new RegExp(FRAC.source, "g");

function dots(text: string, red: boolean, key: string | number): ReactNode {
  if (FRAC.test(text)) {
    // 分数「2/5」は たての 形(分子が 上、分母が 下)で 出す。「下の 数を 分母」と 教える ときに、ななめ線だと 上も 下も ない(2026-12-16 子ども役レビュー)
    const out: ReactNode[] = [];
    let last = 0;
    for (const m of text.matchAll(FRAC_G)) {
      if (m.index > last) out.push(dots(text.slice(last, m.index), red, `${key}f${m.index}`));
      out.push(
        <span key={`${key}F${m.index}`} className="mn-frac" aria-label={`${m[2]}ぶんの${m[1]}`}>
          <span>{m[1]}</span>
          <span>{m[2]}</span>
        </span>,
      );
      last = m.index + m[0].length;
    }
    if (last < text.length) out.push(dots(text.slice(last), red, `${key}fz`));
    return out;
  }
  if (!text.includes("●")) return text;
  return text.split("●").flatMap((t, i) => (i === 0 ? [t] : [<span key={`${key}-${i}`} className={red ? "mn-dot r" : "mn-dot b"}>●</span>, t]));
}

/** 漢字{よみ} を ふりがなに する だけ(折り目を 入れない。1行に おさめる 札など) */
export function ruby(text: string, red = false): ReactNode {
  if (!text.includes("{")) return dots(text, red, "d");
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(RUBY)) {
    if (m.index > last) out.push(dots(text.slice(last, m.index), red, `d${m.index}`));
    // 読みは 漢字の 上に うかせる(note.css DS #furigana)ので、読みが 漢字より 長い ときは その ぶん 左右を あける(となりの 読みと かさならない)
    // 0.2 は 読みどうしの すきま(フォントで かなの はばが すこし ちがっても くっつかない)
    const over = Math.max(0, [...m[2]].length * 0.5 + 0.2 - [...m[1]].length) / 2;
    out.push(<ruby key={m.index} className="mx-rb" data-k={wordGrade(m[1])} data-r={m[2]} style={over ? { marginInline: `${over}em` } : undefined}>{m[1]}<rt>{m[2]}</rt></ruby>);
    // 日野原市は 架空の まち。小さな ※ を つけ、押すと ページの 下の 注へ うごく(たか 12/17。RubyTap が うけもつ)
    if (/^日野原市?$/.test(m[1])) out.push(<sup key={`k${m.index}`} className="mx-kome" aria-label="ちゅうい: 日野原市は 架空の まち">※</sup>);
    last = m.index + m[0].length;
  }
  out.push(dots(text.slice(last), red, "dz"));
  return out;
} // これより 長い かたまりは 1行に おさまらないことが あるので ふつうに 折る

const OPEN = "「『(";
const CLOSE = "」』)";
const PUNCT = "、。!?・";
/** これより ながい かっこは どうせ 1行に 入らないので、かたまりに せず ふつうに 文節で 折る */
const QMAX = 14;

type Piece = { t: string; sp: boolean; q: number };

/**
 * 文を 折っても よい ところで 切る。sp は「この まえが 空白」、q は かっこの かたまりの ばんごう(-1 は そと)。
 * かっこの 中も 空白・句読点で 切るが、かたまりは .mx-q に まとめて、入りきる ときは 中で 折らない。
 */
function split(text: string): Piece[] {
  const out: Piece[] = [];
  let cur = "";
  let sp = false;
  let depth = 0;
  let q = -1;
  let groups = 0;
  const cut = (nextSp: boolean) => {
    if (cur) out.push({ t: cur, sp, q });
    cur = "";
    sp = nextSp;
    if (depth === 0) q = -1;
  };
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const prev = text[i - 1] ?? "";
    const next = text[i + 1] ?? "";
    if (ch === " ") {
      cut(true);
      continue;
    }
    if (OPEN.includes(ch)) {
      if (depth === 0) {
        if (cur && !OPEN.includes(prev)) cut(false);
        if (q < 0) q = groups++;
      }
      depth++;
      cur += ch;
      continue;
    }
    cur += ch;
    if (CLOSE.includes(ch) && depth > 0) {
      depth--;
      // とじた あとに 2もじ いじょう つづく(「…」だって。)ときは、かたまりを ここで おえる。
      // 1もじ(「…」が)なら いっしょに しておき、行の はじめに「が」が こないように する
      if (depth === 0) {
        const tail = text.slice(i + 1).match(/^[^ 、。!?・「『(」』)]*/)?.[0] ?? "";
        if (tail.length >= 2) cut(false);
      }
      continue;
    }
    if (PUNCT.includes(ch) && next && !CLOSE.includes(next) && !PUNCT.includes(next) && next !== " ") cut(false);
  }
  cut(false);
  // ながい かたまりは、とじかっこの あとで もう 1かい 切る(「…」だって。→「…」/ だって。)
  return out.flatMap((p) => {
    if (plain(p.t).length <= MAX) return [p];
    const m = p.t.match(/^(.*[」』)])([^」』)、。!?・].*)$/);
    return m ? [{ ...p, t: m[1] }, { t: m[2], sp: false, q: -1 }] : [p];
  });
}

const RED = /(あかい|赤\{あか\}い)$/;

function piece(p: Piece, i: number, prev?: string): ReactNode {
  return (
    <Fragment key={i}>
      {i > 0 && (p.sp ? " " : <wbr />)}
      <span className={plain(p.t).length > MAX ? "mx-bun long" : "mx-bun"}>{ruby(p.t, !!prev && RED.test(prev))}</span>
    </Fragment>
  );
}

/**
 * かっこの かたまりは inline-block の .mx-q に 入れる。
 * 行に 入りきらない ときは、中で 折る まえに かたまりごと 次の 行へ うつる(「1ねんの / まとめ」と 切れない)。
 * 1行より ながい ときだけ、中の 空白で 折れる。
 */
export function bun(text: string): ReactNode {
  if (!/[ 、。「『(・]/.test(text)) return ruby(text);
  const ps = split(text);
  const out: ReactNode[] = [];
  for (let i = 0; i < ps.length; ) {
    const q = ps[i].q;
    if (q < 0) {
      out.push(piece(ps[i], i, ps[i - 1]?.t));
      i++;
      continue;
    }
    const start = i;
    const inner: ReactNode[] = [];
    while (i < ps.length && ps[i].q === q) {
      inner.push(piece(i === start ? { ...ps[i], sp: false } : ps[i], i - start, ps[i - 1]?.t));
      i++;
    }
    const len = plain(ps.slice(start, i).map((p) => p.t).join(" ")).replace(/[、。!?]$/, "").length;
    out.push(
      <Fragment key={start}>
        {start > 0 && (ps[start].sp ? " " : <wbr />)}
        {len <= QMAX ? <span className="mx-q">{inner}</span> : inner}
      </Fragment>,
    );
  }
  return out;
}
