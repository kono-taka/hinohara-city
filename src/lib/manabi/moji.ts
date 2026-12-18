/*
 * ひらがな ドリル(/manabi/moji)。こくご1年の ひらがなを、読めなくても すすめる ドリルで おぼえる。
 * 2026-12-18 たか「問題文を 読めない 子が 問題。ボタンを ぽちぽちして 字や 文を 作る ドリルを いっぱい」
 * 「1年生は 話せる。字に するのが むずかしいだけ。クイズ形式で バンバン」。
 * 案: https://claude.ai/artifact/KM8wZBZQU2VCq9PTcnmS5S
 *
 * きまり
 * - 1レッスン = 50音の 1行。ならった 字(この 行 + 前の 行)だけで 問題を 作る。
 * - 1回 10もん(ROUND)。まちがえた 問題は つぎの 回に 先に 出る(drill.ts の きろくを つかう)。
 * - 問題の 型: kiku(声を きいて 字を タッチ)・e(字を 読んで 絵を タッチ)・narabe(絵を 見て 字を ならべる)・nazoru(かきじゅんを 見て なぞる)。
 * - ことばの 絵は、字の ない 絵(Illust)か 写真。答えを 問題に 書かない(絵が 問題、字が 答え)。
 * - cs は 学習指導要領(平成29年告示)国語 第1学年及び第2学年 の コード(kokugo1.ts の cs と おなじ)。
 *   ここを 通ると、保護者の 一覧で その 項目に 印が つく(道の 設計案 4.8)。
 */
import type { IllustName } from "@/components/manabi/Illust";
import { ROUND, shuffle, type Rng } from "./drill";

/** ことば。読みは w(ひらがな)。絵は icon か img の どちらか */
export type MojiWord = { w: string; icon?: IllustName; img?: string };

export type MojiLesson = {
  id: string;
  /** 行の 名前(子どもに 見せる) */
  title: string;
  /** この 行で ふえる 字 */
  chars: string;
  words: MojiWord[];
  cs: string[];
};

export const MOJI: MojiLesson[] = [
  { id: "moji-a", title: "あいうえお", chars: "あいうえお", cs: ["K1c", "K3c"], words: [{ w: "いえ", img: "/manabi/photo/moji-ie.webp" }] },
  { id: "moji-ka", title: "かきくけこ", chars: "かきくけこ", cs: ["K1c", "K3c"], words: [{ w: "かお", img: "/manabi/photo/moji-kao.webp" }, { w: "いか", img: "/manabi/photo/moji-ika.webp" }, { w: "こい", img: "/manabi/photo/moji-koi.webp" }, { w: "かき", img: "/manabi/photo/moji-kaki.webp" }, { w: "えき", img: "/manabi/photo/moji-eki.webp" }, { w: "き", img: "/manabi/photo/moji-ki.webp" }] },
  { id: "moji-sa", title: "さしすせそ", chars: "さしすせそ", cs: ["K1c", "K3c"], words: [{ w: "すいか", img: "/manabi/photo/moji-suika.webp" }, { w: "しか", img: "/manabi/photo/moji-shika.webp" }, { w: "かさ", img: "/manabi/photo/moji-kasa.webp" }, { w: "すし", img: "/manabi/photo/moji-sushi.webp" }, { w: "うし", img: "/manabi/photo/moji-ushi.webp" }, { w: "あし", img: "/manabi/photo/moji-ashi.webp" }, { w: "いす", img: "/manabi/photo/moji-isu.webp" }] },
  { id: "moji-ta", title: "たちつてと", chars: "たちつてと", cs: ["K1c", "K3c"], words: [{ w: "たこ", img: "/manabi/photo/moji-tako.webp" }, { w: "つき", img: "/manabi/photo/moji-tsuki.webp" }, { w: "くつ", img: "/manabi/photo/moji-kutsu.webp" }, { w: "て", img: "/manabi/photo/moji-te.webp" }, { w: "たいこ", img: "/manabi/photo/moji-taiko.webp" }, { w: "とけい", img: "/manabi/photo/moji-tokei.webp" }, { w: "くち", img: "/manabi/photo/moji-kuchi.webp" }, { w: "いと", img: "/manabi/photo/moji-ito.webp" }] },
  { id: "moji-na", title: "なにぬねの", chars: "なにぬねの", cs: ["K1c", "K3c"], words: [{ w: "いぬ", img: "/manabi/photo/moji-inu.webp" }, { w: "ねこ", img: "/manabi/photo/moji-neko.webp" }, { w: "なす", img: "/manabi/photo/moji-nasu.webp" }, { w: "きのこ", img: "/manabi/photo/moji-kinoko.webp" }, { w: "さかな", img: "/manabi/photo/moji-sakana.webp" }, { w: "かに", img: "/manabi/photo/moji-kani.webp" }, { w: "きつね", img: "/manabi/photo/moji-kitsune.webp" }] },
  { id: "moji-ha", title: "はひふへほ", chars: "はひふへほ", cs: ["K1c", "K3c"], words: [{ w: "はな", img: "/manabi/photo/moji-hana.webp" }, { w: "ひこうき", img: "/manabi/photo/moji-hikouki.webp" }, { w: "ふね", img: "/manabi/photo/moji-fune.webp" }, { w: "ほし", img: "/manabi/photo/moji-hoshi.webp" }, { w: "はと", img: "/manabi/photo/moji-hato.webp" }] },
  { id: "moji-ma", title: "まみむめも", chars: "まみむめも", cs: ["K1c", "K3c"], words: [{ w: "みみ", img: "/manabi/photo/moji-mimi.webp" }, { w: "むし", img: "/manabi/photo/moji-mushi.webp" }, { w: "め", img: "/manabi/photo/moji-me.webp" }, { w: "もも", img: "/manabi/photo/moji-momo.webp" }, { w: "くま", img: "/manabi/photo/moji-kuma.webp" }, { w: "かめ", img: "/manabi/photo/moji-kame.webp" }, { w: "うま", img: "/manabi/photo/moji-uma.webp" }] },
  { id: "moji-ya", title: "やゆよ", chars: "やゆよ", cs: ["K1c", "K3c"], words: [{ w: "やま", img: "/manabi/photo/moji-yama.webp" }, { w: "ゆき", img: "/manabi/photo/moji-yuki.webp" }, { w: "ひよこ", img: "/manabi/photo/moji-hiyoko.webp" }, { w: "やきいも", img: "/manabi/photo/moji-yakiimo.webp" }] },
  { id: "moji-ra", title: "らりるれろ", chars: "らりるれろ", cs: ["K1c", "K3c"], words: [{ w: "りす", img: "/manabi/photo/moji-risu.webp" }, { w: "からす", img: "/manabi/photo/moji-karasu.webp" }, { w: "とら", img: "/manabi/photo/moji-tora.webp" }, { w: "くるま", img: "/manabi/photo/moji-kuruma.webp" }, { w: "さる", img: "/manabi/photo/moji-saru.webp" }, { w: "ろうそく", img: "/manabi/photo/moji-rousoku.webp" }] },
  { id: "moji-wa", title: "わをん", chars: "わをん", cs: ["K1c", "K3c"], words: [{ w: "わに", img: "/manabi/photo/moji-wani.webp" }, { w: "にわとり", img: "/manabi/photo/moji-niwatori.webp" }, { w: "みかん", img: "/manabi/photo/moji-mikan.webp" }, { w: "ほん", img: "/manabi/photo/moji-hon.webp" }, { w: "きりん", img: "/manabi/photo/moji-kirin.webp" }, { w: "らいおん", img: "/manabi/photo/moji-raion.webp" }] },
];

export const mojiLesson = (id: string) => MOJI.find((l) => l.id === id);

/** その レッスンまでに ならった 字 */
export function knownChars(id: string): string[] {
  const i = MOJI.findIndex((l) => l.id === id);
  return MOJI.slice(0, i + 1).flatMap((l) => [...l.chars]);
}

/** その レッスンまでに 出せる ことば(ならった 字だけで できて いる もの) */
export function knownWords(id: string): MojiWord[] {
  const i = MOJI.findIndex((l) => l.id === id);
  const known = new Set(knownChars(id));
  return MOJI.slice(0, i + 1)
    .flatMap((l) => l.words)
    .filter((x) => [...x.w].every((c) => known.has(c)));
}

export type MojiQ =
  /** 声を きいて、その 字を タッチ */
  | { kind: "kiku"; key: string; ans: string; choices: string[] }
  /** 字(ことば)を 読んで、あう 絵を タッチ */
  | { kind: "e"; key: string; word: MojiWord; choices: MojiWord[] }
  /** 絵を 見て、字の タイルを じゅんに ならべる(だみーの 字が まざる) */
  | { kind: "narabe"; key: string; word: MojiWord; tiles: string[] }
  /** かきじゅんを 見て、なぞる */
  | { kind: "nazoru"; key: string; ch: string };

/** 字の 問題の えらびに まぜる、にた 字(形が にて いて まちがえやすい もの) */
const NITA: Record<string, string> = {
  あ: "おめ", い: "こり", う: "つ", え: "ん", お: "あ", き: "さ", く: "へ", け: "は", こ: "い", さ: "きち", す: "む", ち: "さら", つ: "う", ぬ: "め", ね: "れわ", の: "め",
  は: "ほけ", ほ: "は", ふ: "ぶ", ま: "も", み: "の", め: "ぬあ", も: "ま", や: "か", ゆ: "よ", よ: "ゆ", ら: "ち", り: "い", る: "ろ", れ: "わね", ろ: "る", わ: "ねれ", ん: "そ",
};

/** 声に すると おなじ 音に なる 字(を と お)は、おなじ えらびに 入れない */
const ONAJI_OTO: Record<string, string> = { を: "お", お: "を" };

/** 声だけで 当てられない 字(を は お と おなじ 音)。きく 問題には 出さず、なぞる 問題で おぼえる */
const KIKANAI = "を";

function kikuQ(r: Rng, ch: string, all: string[]): MojiQ | null {
  if (KIKANAI.includes(ch)) return null;
  const known = all.filter((c) => c !== ONAJI_OTO[ch] && !KIKANAI.includes(c));
  const near = [...(NITA[ch] ?? "")].filter((c) => known.includes(c));
  const rest = shuffle(r, known.filter((c) => c !== ch && !near.includes(c)));
  const wrong = [...near, ...rest].slice(0, 2);
  return { kind: "kiku", key: `kiku:${ch}`, ans: ch, choices: shuffle(r, [ch, ...wrong]) };
}

function narabeQ(r: Rng, word: MojiWord, known: string[]): MojiQ {
  const extra = shuffle(r, known.filter((c) => !word.w.includes(c))).slice(0, word.w.length >= 3 ? 1 : 2);
  return { kind: "narabe", key: `narabe:${word.w}`, word, tiles: shuffle(r, [...word.w, ...extra]) };
}

function eQ(r: Rng, word: MojiWord, words: MojiWord[]): MojiQ | null {
  const others = shuffle(r, words.filter((x) => x.w !== word.w)).slice(0, 2);
  if (others.length < 2) return null;
  return { kind: "e", key: `e:${word.w}`, word, choices: shuffle(r, [word, ...others]) };
}

/** key から 問題を 作りなおす(まちがえた 問題を つぎの 回に 先に 出す) */
function fromKey(r: Rng, key: string, known: string[], words: MojiWord[]): MojiQ | null {
  const [kind, v] = key.split(":");
  const word = words.find((x) => x.w === v);
  if (kind === "kiku" && known.includes(v)) return kikuQ(r, v, known);
  if (kind === "nazoru" && known.includes(v)) return { kind: "nazoru", key, ch: v };
  if (kind === "narabe" && word) return narabeQ(r, word, known);
  if (kind === "e" && word) return eQ(r, word, words);
  return null;
}

/**
 * 1回ぶんの 問題。
 * この 行の 字を きく(5)→ なぞる(1〜2)→ ことば(ならべる・絵を えらぶ)。前の 行の 字も ときどき まぜる。
 * まちがえた 問題(miss)は 先に 入れる。
 */
export function mojiRound(id: string, r: Rng, miss: string[]): MojiQ[] {
  const lesson = mojiLesson(id);
  if (!lesson) return [];
  const known = knownChars(id);
  const words = knownWords(id);
  const fresh = [...lesson.chars];
  const old = known.filter((c) => !fresh.includes(c));
  const out: MojiQ[] = [];
  const has = (k: string) => out.some((q) => q.key === k);
  const push = (q: MojiQ | null) => {
    if (q && !has(q.key) && out.length < ROUND) out.push(q);
  };

  for (const k of miss) push(fromKey(r, k, known, words));
  for (const c of shuffle(r, fresh)) push(kikuQ(r, c, known));
  // ことば: この 行の 字が 入って いる ものを 先に
  const mine = shuffle(r, words.filter((x) => [...x.w].some((c) => fresh.includes(c))));
  const before = shuffle(r, words.filter((x) => !mine.includes(x)));
  for (const w of [...mine, ...before].slice(0, 2)) push(narabeQ(r, w, known));
  for (const w of mine.slice(0, 2)) push(eQ(r, w, words));
  const naz = [...fresh.filter((c) => KIKANAI.includes(c)), ...shuffle(r, fresh.filter((c) => !KIKANAI.includes(c)))];
  for (const c of naz.slice(0, 2)) push({ kind: "nazoru", key: `nazoru:${c}`, ch: c });
  for (const c of shuffle(r, old)) push(kikuQ(r, c, known));
  for (const c of shuffle(r, fresh)) push(kikuQ(r, c, known)); // たりない ときは おなじ 字を もう一度(key が おなじなので 入らない)
  // はじめの 3もんは かならず「きく」(いちばん やさしい)にして、のこりを まぜる
  const kiku = out.filter((q) => q.kind === "kiku" && !miss.includes(q.key));
  const head = kiku.slice(0, 3);
  const tail = shuffle(r, out.filter((q) => !head.includes(q)));
  return [...head, ...tail];
}
