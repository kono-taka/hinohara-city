/*
 * まなびの 総点検(2026-12-23)で 足した 観点の 機械点検。観点の 番号は docs/manabi-kanten.md。
 *
 * - npm run tenken が よぶ。型ごとの 件数の 上限は scripts/kijun.json の "kanten"。上限を こえたら 公開を 止める
 *   (まだ 直して いない 型が 残って いるので、いまの 件数を 上限に し、ふやさない。直したら 下げる。上げては いけない)。
 * - npm run kanten で 全部の 場所を 出す。--only sansu3,okane で 範囲、--rule B7 で 型を しぼる。
 *
 * ここで 見るのは 「機械で まちがいなく 言える こと」と「目で 見る 所の 候補」。候補(level: "me")は 件数を 止めずに、数だけ 出す。
 */
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { createJiti } from "jiti";

const ROOT = new URL("..", import.meta.url).pathname;

/** 子どもの 画面に 出ない 欄(大人向け・裏の 定義・ファイルの 場所など) */
const HIDDEN = new Set(["aim", "home", "teach", "refs", "cs", "csTitle", "imi", "src", "slug", "k", "t", "kind", "icon", "img", "alt", "who", "face", "tags", "chikara", "units", "yaku", "kara", "key", "kurashi", "noun"]);

const plain = (s) => String(s).replace(/\{[^}]*\}/g, "");
const tight = (s) => plain(s).replace(/\s+/g, "");
const KANJI = /[\u4e00-\u9fff々]/;

/**
 * 観点の 表。level: "tomeru"=上限を こえたら 止める / "me"=目で 見る 候補
 * 名前の はじめの 記号が docs/manabi-kanten.md の 観点の 番号
 */
export const RULES = {
  "A3 ほかの 単元を 番号で 思い出させる(たんげん3を おもいだそう)": "tomeru",
  "A4 人数は ひとり・ふたり": "tomeru",
  "A8 地の文が 1まとまりで 3文より 多い": "me",
  "A10 「大人は みんな」の 決めつけ": "tomeru",
  "A12 図鑑・辞書だけで 調べさせる": "me",
  "A13 日野原市を 実在の 県の 中に 置く": "tomeru",
  "A15 絵文字": "tomeru",
  "A17 今の 子が 見ない 物の たとえ(新聞の ちらし など)": "me",
  "B7 問題の 図が 答えの 数を 見せて いる": "tomeru",
  "B9 「Nは Mと いくつ?」の 問い": "tomeru",
  "B10 同じ えらびが 2つ ある・こたえが えらびに ない": "tomeru",
  "B10 単元の えらぶ 問題が ぜんぶ 2択": "me",
  "B10 画面の こたえの 場所が いつも 同じ": "me",
  "B10 「いちばん」を 聞く 図に 同じ 数が ある": "tomeru",
  "B12 ヒントが 答えを 言って いる": "me",
  "C2 図形の 問題に 図が ない": "me",
  "C4 ハートの 図の 矢印の 字が 9字を こえて 重なる": "tomeru",
  "C5 同じ 写真を 3つより 多い 単元で 使いまわす": "tomeru",
  "C10 写真の ファイルが 画面より 小さい(よこ 640px 未満)": "tomeru",
  "D15 まだ 習わない 漢字に ふりがなが ない": "tomeru",
  "E3 ふきだしの 文の 頭に 話す 人の 名前": "tomeru",
  "F2 はじめの ひとことが ほかの 単元と 同じ": "tomeru",
  "F4 読むだけの 画面が 4つ より 多く つづく": "me",
  "G2 同じ 問いが 1つの 単元に 2回 出る": "tomeru",
  "G3 まとめが 文だけで 図が ない": "me",
};

/** WebP / PNG / JPEG の よこ幅(px)。読めない ときは undefined */
function imageWidth(file) {
  const b = readFileSync(file);
  if (b.toString("latin1", 0, 4) === "RIFF") {
    const f = b.toString("latin1", 12, 16);
    if (f === "VP8X") return 1 + b.readUIntLE(24, 3);
    if (f === "VP8L") return 1 + (b.readUInt16LE(21) & 0x3fff);
    if (f === "VP8 ") return b.readUInt16LE(26) & 0x3fff;
  }
  if (b[0] === 0x89) return b.readUInt32BE(16);
  if (b[0] === 0xff) for (let i = 2; i < b.length - 9; ) {
    if (b[i] !== 0xff) return undefined;
    const m = b[i + 1];
    if (m >= 0xc0 && m <= 0xc3) return b.readUInt16BE(i + 7);
    i += 2 + b.readUInt16BE(i + 2);
  }
  return undefined;
}

/** 図が そのまま 見せて いる 数(数えれば 出る もの)。わからない 図は 空 */
function shownNumbers(f) {
  if (!f) return [];
  switch (f.k) {
    case "parts": return f.cover ? [] : [f.n - f.show];
    default: return [];
  }
}

/** くらべる 図の 数(グラフ・テープ・かさ・ひろさ) */
function figValues(f) {
  if (!f) return [];
  switch (f.k) {
    case "graph": case "bargraph": return f.cols.map((c) => c.n);
    case "bars": return f.items.map((x) => x.len);
    case "cups": return f.items.map((x) => x.level);
    case "grid": return f.items.map((x) => x.w * x.h);
    case "linegraph": return f.points.map((x) => x.v);
    case "pie": case "band": return f.parts.map((x) => x.pct);
    default: return [];
  }
}

/** 画面で ならぶ じゅん。src/components/manabi/Practice.tsx の orderChoices と 同じ(あちらを かえたら ここも かえる) */
function shownOrder(ex) {
  const cs = ex.choices;
  if (cs.length < 2 || ex.open) return cs;
  if (cs.every((c) => /^[0-9]+(\.[0-9]+)?$/.test(c))) return [...cs].sort((a, b) => Number(a) - Number(b));
  let h = 0;
  for (const ch of ex.q + cs.join("")) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const k = h % cs.length;
  return [...cs.slice(k), ...cs.slice(0, k)];
}

const isEx = (o) => o && typeof o === "object" && typeof o.q === "string" && typeof o.a === "string";

export async function checkKanten() {
  const jiti = createJiti(import.meta.url, { alias: { "@": join(ROOT, "src") } });
  const { courses } = await jiti.import("../src/lib/manabi/courses.ts");
  const { BAMEN } = await jiti.import("../src/lib/manabi/bamen.ts");
  const { HOOKS } = await jiti.import("../src/lib/manabi/hooks.ts");
  const { WAKES } = await jiti.import("../src/lib/manabi/wakes.ts");
  const { kanjiGrade } = await jiti.import("../src/lib/manabi/kanji-grade-map.ts");
  const { gameMainOf } = await jiti.import("../src/lib/manabi/koma.ts");
  return checkData({ courses, BAMEN, HOOKS, WAKES, kanjiGrade, gameMainOf });
}

/** データを 受けて 見る ところ(tests/kanten.test.mjs は わざと まちがえた 単元を わたして、1つずつ 止まるかを 確かめる) */
export function checkData({ courses, BAMEN, HOOKS, WAKES, kanjiGrade, gameMainOf }) {
  const out = [];
  const add = (rule, at, hit) => out.push({ rule, level: RULES[rule], at, hit });

  const photos = new Map(); // src → 使って いる 単元
  const hooks = new Map(); // ひとこと → 単元

  /** 子どもが 読む 文を ぜんぶ たどる */
  function strings(o, fn, path = "") {
    if (typeof o === "string") return fn(o, path);
    if (Array.isArray(o)) return o.forEach((x, i) => strings(x, fn, `${path}[${i}]`));
    if (!o || typeof o !== "object") return;
    for (const [k, v] of Object.entries(o)) if (!HIDDEN.has(k)) strings(v, fn, path ? `${path}.${k}` : k);
  }
  function exercises(o, fn) {
    if (Array.isArray(o)) return o.forEach((x) => exercises(x, fn));
    if (!o || typeof o !== "object") return;
    if (isEx(o)) return fn(o);
    for (const v of Object.values(o)) exercises(v, fn);
  }
  function blocks(o, fn) {
    if (Array.isArray(o)) return o.forEach((x) => blocks(x, fn));
    if (!o || typeof o !== "object") return;
    if (typeof o.t === "string") fn(o);
    for (const v of Object.values(o)) blocks(v, fn);
  }

  function one(at, u, grade, sub) {
    const seen = new Set();
    strings(u, (s) => {
      if (seen.has(s)) return;
      seen.add(s);
      const p = plain(s), w = tight(s);
      if (/(たんげん|単元)\s*[0-9０-９]+/.test(p)) add("A3 ほかの 単元を 番号で 思い出させる(たんげん3を おもいだそう)", at, p);
      if (/(?<![0-9０-９.．/])[12１２]\s*(にん|人\{にん\})(?!(まえ|前|ぶん|分|ぐみ|組|がかり))/.test(s)) add("A4 人数は ひとり・ふたり", at, p);
      if (/(大人|おとな|子ども|こども|男の子|女の子)は、?(みんな|だれでも|かならず|ぜったい)/.test(w)) add("A10 「大人は みんな」の 決めつけ", at, p);
      const old = w.match(/新聞のちらし|カセット|ビデオテープ|公衆電話|電話ボックス|ダイヤル式|フロッピー|ファックス|FAX|電報/)?.[0];
      if (old) add("A17 今の 子が 見ない 物の たとえ(新聞の ちらし など)", at, `${old} ← ${p.slice(0, 60)}`);
      if (/(ずかん|図鑑|じてん|辞典|辞書|じしょ)(で|を)(しらべ|調べ|ひ[いこき]|引[いこき])/.test(w) && !/(タブレット|しゃしん|写真|おうちの人|家の人|ネット|インターネット)/.test(w) && !/kokugo/.test(at)) add("A12 図鑑・辞書だけで 調べさせる", at, p);
      if (/日野原市(は|が)[^。]*(千葉県|東京都|神奈川県|長野県|埼玉県|山梨県|群馬県|房総)|(千葉県|東京都|神奈川県|長野県|埼玉県|山梨県|群馬県|房総)[^。]*日野原市/.test(w)) add("A13 日野原市を 実在の 県の 中に 置く", at, p);
      if (/[\u{1F300}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/u.test(s.replace(/[★☆♪♩♫♬♭♯✓✕✖☀☁☂]/gu, ""))) add("A15 絵文字", at, p);
      // 「漢字{よみ}」の よみは すぐ 前の 漢字の つづきに かかる。残った 漢字で、その学年で まだ 習わない 字
      const bare = s.replace(/[\u4e00-\u9fff々ヶ]+\{[^}]*\}/g, "");
      const miss = [...bare].filter((c) => KANJI.test(c) && c !== "々" && kanjiGrade(c) > grade);
      if (miss.length) add("D15 まだ 習わない 漢字に ふりがなが ない", at, `${[...new Set(miss)].join("")} ← ${p.slice(0, 50)}`);
    });

    const picks = [];
    exercises(u, (ex) => {
      const q = plain(ex.q), a = tight(ex.a);
      if (/^\s*[0-9０-９]+は、?\s*[0-9０-９]+と\s*(いくつ|なに)/.test(q)) add("B9 「Nは Mと いくつ?」の 問い", at, q);
      if (ex.choices?.length) {
        const cs = ex.choices.map(tight);
        if (new Set(cs).size !== cs.length) add("B10 同じ えらびが 2つ ある・こたえが えらびに ない", at, `${q} → ${ex.choices.map(plain).join("/")}`);
        if (!ex.open && !cs.includes(a)) add("B10 同じ えらびが 2つ ある・こたえが えらびに ない", at, `${q} → こたえ ${plain(ex.a)}`);
        if (!ex.open) picks.push({ n: cs.length, i: shownOrder(ex).map(tight).indexOf(a) });
      }
      const vals = figValues(ex.fig);
      const top = /いちばん|一番|最も|もっとも/.test(tight(ex.q)) && vals.length > 1 ? (/(少な|すくな|低|ひく|短|みじか|小さ|ちいさ|せま)/.test(tight(ex.q)) ? Math.min(...vals) : Math.max(...vals)) : undefined;
      if (top !== undefined && vals.filter((v) => v === top).length > 1) add("B10 「いちばん」を 聞く 図に 同じ 数が ある", at, `${q} ${vals.join("・")}`);
      if (!ex.open && ex.lv !== 1 && /^[0-9]+$/.test(a) && shownNumbers(ex.fig).includes(Number(a))) add("B7 問題の 図が 答えの 数を 見せて いる", at, `${q} = ${a}`);
      // 数だけの 答えは ヒントの 途中の 数と 区別できない ので、2字より 長い ことばの 答えだけ 見る。問題や えらびの 全部を 言う ヒントは よい
      if (!ex.open && ex.hint && a.length >= 3 && !/^[0-9０-９+\-×÷=.,()]+$/.test(a)) {
        const h = tight(ex.hint);
        const others = (ex.choices ?? []).map(tight).filter((c) => c !== a && h.includes(c));
        if (h.includes(a) && !tight(ex.q).includes(a) && !others.length) add("B12 ヒントが 答えを 言って いる", at, `${q} → ${plain(ex.a)}|ヒント: ${plain(ex.hint)}`);
      }
      if (sub === "sansu" && !ex.fig && /(面積|体積|たいしょうの|対称の|角度|何度|まわりの長さ|なんど|半径|直径|底辺|円周)/.test(tight(ex.q)) && !/(公式|単位|何という|なんという|気温|温度|体温|cm[²³]は|1m[²³])/.test(tight(ex.q))) add("C2 図形の 問題に 図が ない", at, q);
    });
    // 5問 以上 あって、8わり より 多くが 画面で 同じ 番目
    if (picks.length >= 5) for (const i of new Set(picks.map((x) => x.i))) {
      const n = picks.filter((x) => x.i === i).length;
      if (n / picks.length > 0.8) add("B10 画面の こたえの 場所が いつも 同じ", at, `${picks.length}問の うち ${n}問が ${i + 1}番目`);
    }
    if (picks.length >= 5 && picks.every((x) => x.n === 2)) add("B10 単元の えらぶ 問題が ぜんぶ 2択", at, `${picks.length}問`);

    blocks(u, (b) => {
      if (b.t === "p") {
        const n = plain(b.text).split(/[。!?！？](?![」』)）])/).filter((x) => x.trim()).length;
        if (n > 3) add("A8 地の文が 1まとまりで 3文より 多い", at, `${n}文: ${plain(b.text).slice(0, 40)}…`);
      }
      if (b.t === "say" && /^(はら先生|はらせんせい|のっぴー|ひのぽん|ぽこ先生|ぽこせんせい)\s*[「:：]/.test(plain(b.text))) add("E3 ふきだしの 文の 頭に 話す 人の 名前", at, plain(b.text));
      if (b.t === "diagram" && b.d?.k === "heart" && tight(b.d.act).length > 9) add("C4 ハートの 図の 矢印の 字が 9字を こえて 重なる", at, plain(b.d.act));
      const src = b.t === "picquiz" ? b.img : b.src;
      if (typeof src === "string" && src.startsWith("/")) {
        if (!photos.has(src)) photos.set(src, new Set());
        photos.get(src).add(at);
      }
    });

    // 読むだけ の 画面: ステップに さわる もの(play・sagasu・picquiz・photocount・try)も たしかめも ない
    let run = 0, max = 0;
    for (const s of u.steps ?? []) {
      const active = s.check || s.body?.some((b) => ["play", "sagasu", "picquiz", "photocount", "try"].includes(b.t));
      run = active ? 0 : run + 1;
      max = Math.max(max, run);
    }
    // ゲームが 中心の 単元(koma.ts の gameMainOf)は ステップを 画面に 出さないので、まとめと れんしゅうだけ 見る
    const asked = new Set();
    exercises(gameMainOf?.(u) ? { ...u, steps: undefined, intro: undefined } : u, (ex) => {
      // 問題文・こたえ・図・えらびが ぜんぶ 同じ ものだけ(「いくつ?」の ように 図が ちがう 問題は 別の 問題)
      const same = Object.fromEntries(Object.entries(ex).filter(([k]) => !["hint", "after", "then", "lv"].includes(k)));
      const id = JSON.stringify({ ...same, q: tight(ex.q), a: tight(ex.a), choices: ex.choices?.map(tight).sort() });
      if (asked.has(id)) add("G2 同じ 問いが 1つの 単元に 2回 出る", at, `${plain(ex.q)} = ${plain(ex.a)}`);
      asked.add(id);
    });

    const matome = [];
    blocks(u.learn, (b) => matome.push(b.t));
    if (matome.length && matome.every((t) => ["p", "say", "key"].includes(t))) add("G3 まとめが 文だけで 図が ない", at, matome.join("・"));

    if (max > 4) add("F4 読むだけの 画面が 4つ より 多く つづく", at, `${max}つ`);
  }

  for (const c of courses) for (const u of c.units ?? []) {
    const at = `${c.slug}/${u.slug}`;
    // title は 大人向けの 名前(子どもには toi)
    one(at, { ...u, title: u.toi ? undefined : u.title, hook: HOOKS[at]?.text, wakeText: u.wake ? undefined : WAKES[at] }, u.meyasu ?? c.grade, c.key);
    if (HOOKS[at]) {
      const h = tight(HOOKS[at].text);
      if (hooks.has(h)) add("F2 はじめの ひとことが ほかの 単元と 同じ", at, `${plain(HOOKS[at].text)}(${hooks.get(h)} と 同じ)`);
      else hooks.set(h, at);
    }
  }
  for (const b of BAMEN) one(`bamen/${b.slug}`, b, b.grade, "bamen");

  for (const [src, users] of photos) {
    if (users.size > 3) add("C5 同じ 写真を 3つより 多い 単元で 使いまわす", [...users][0], `${src}: ${[...users].join(" ")}`);
    const f = join(ROOT, "public", src);
    if (!existsSync(f)) continue;
    const w = imageWidth(f);
    if (w && w < 640) add("C10 写真の ファイルが 画面より 小さい(よこ 640px 未満)", [...users][0], `${src} ${w}px`);
  }
  return out;
}

/* npm run kanten: 場所を ぜんぶ 出す */
if (process.argv[1]?.endsWith("kanten.mjs")) {
  const arg = (n) => { const i = process.argv.indexOf(`--${n}`); return i < 0 ? undefined : process.argv[i + 1]; };
  const only = arg("only")?.split(","), rule = arg("rule");
  const found = (await checkKanten()).filter((x) => (!only || only.some((o) => x.at.startsWith(o))) && (!rule || x.rule.startsWith(rule)));
  for (const name of Object.keys(RULES)) {
    const xs = found.filter((x) => x.rule === name);
    if (!xs.length) continue;
    console.log(`\n${RULES[name] === "me" ? "△" : "✗"} ${name}: ${xs.length}件`);
    for (const x of xs) console.log(`  - ${x.at}  ${x.hit}`);
  }
}
