/*
 * まなびのはらっぱ の 写真・絵を 入れる 道具。きまり: docs/manabi-gazou.md、注文書: scripts/gazou/chumon.mjs
 *
 *   npm run gazou -- list [A|B|C]          注文の 一覧(C は 1年の「どこで つかう?」場面カード、wakes から 自動)
 *   npm run gazou -- prompt <id>           生成に つかう プロンプト(共通の 前置き つき)
 *   npm run gazou -- batch-okuru <A|B|C|all>   まだの 注文を Batch で 送る(半額。数時間〜24時間で 返る)
 *   npm run gazou -- batch-list            送った Batch の ようす
 *   npm run gazou -- batch-uketoru <batches/…>  おわった Batch を 候補として おろす(gazou-inbox/<id>/)
 *   npm run gazou -- gen <id> [まい数]      すぐに 候補を 作る(ためし用。ふつうは Batch)
 *   npm run gazou -- gen-all <A|B|C> [まい数]  まだ 候補も ない 注文を すぐに まとめて 作る
 *   npm run gazou -- sheet <id>            候補を 1まいに ならべた 下見(/tmp/gazou-<id>-sheet.jpg)
 *   npm run gazou -- ireru <file> <id>     えらんだ 画像を 入れる(元の 大きさの まま WebP q90。WebP は そのまま コピー)
 *   npm run gazou -- models                API で つかえる 画像の モデルを 見る
 *
 * parts が ある 注文(4まい組)は id の 後ろに -1〜-4。
 * 入れた あとに 出る ます目つきの 下見(/tmp/gazou-<id>-grid.jpg)で、タッチする 場所(x,y %)を 決める。
 * 数は かならず 人が 数え直す(AI は 多い 数・時計の 針を まちがえやすい)。
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { CHUMON as BASE, CHUMON_D, MAEOKI, nenOf, SIZE, WAKE_STYLES, HAKKIRI, WAKE_HOSOKU, shuyakuOf } from "./gazou/chumon.mjs";
import { courses } from "../src/lib/manabi/courses";
import { CHUMON_E } from "./gazou/chumon-e.mjs";
import { CHUMON_F } from "./gazou/chumon-f.mjs";
import { CHUMON_G } from "./gazou/chumon-g.mjs";
import { CHUMON_H } from "./gazou/chumon-h.mjs";
import { CHUMON_Z } from "./gazou/chumon-z.mjs";
import { CHUMON_O } from "./gazou/chumon-okane.mjs";
import { CHUMON_K } from "./gazou/chumon-k.mjs";
import { CHUMON_J } from "./gazou/chumon-j.mjs";
import { CHUMON_M } from "./gazou/chumon-m.mjs";
import { CHUMON_I } from "./gazou/chumon-joho.mjs";
import { CHUMON_MJ, CHUMON_MJ2 } from "./gazou/chumon-moji.mjs";
import { WAKES } from "../src/lib/manabi/wakes";

/** C: 1年の「どこで つかう?」場面カード。まだ 写真の ない 場面を 文から 注文に する */
const WAKE_GRADES = (process.env.GAZOU_WAKE_GRADES || "1").split(",").map(Number);
/** GAZOU_WAKE_HAJIME=1 なら 各単元の 1まいめ だけ(2〜6年は まず 1まいめ。たか 12/15) */
const WAKE_HAJIME = process.env.GAZOU_WAKE_HAJIME === "1";
const kanji = (t) => t.replace(/\{[^}]*\}/g, "");
let nth = 0;
let nin = 0; // 主役の 男の子・女の子を 交互に
/** GAZOU_WAKE_OKANE=1 なら おかね・しゃかい(学年で 区切らない)の 1まいめも 足す(注文 O、学年は 単元の めやす) */
const WAKE_OKANE = process.env.GAZOU_WAKE_OKANE === "1";
const WAKE_ORDERS = courses
  .filter((c) => (WAKE_GRADES.includes(c.grade) && !c.extra) || (WAKE_OKANE && c.slug === "okane"))
  .flatMap((c) =>
    c.units.flatMap((u) => {
      const w = u.wake ?? WAKES[`${c.slug}/${u.slug}`];
      const style = WAKE_STYLES[nth++ % WAKE_STYLES.length]; // 単元の 中は 3まい そろえ、単元ごとに かえる
      return (w?.scenes ?? []).map((s, i) =>
        s.photo || (WAKE_HAJIME && i > 0) ? null : {
          id: `wake-${c.slug}-${u.slug}-${i + 1}`, yuusen: c.slug === "okane" ? "O" : "C", page: `/manabi/${c.slug}/${u.slug}`, basho: `どこで つかう? ${i + 1}「${kanji(s.text)}」`,
          kata: "wake", style, size: "4:5", nen: c.slug === "okane" ? u.meyasu ?? c.grade : c.grade,
          prompt: `次の場面を、ひと目でわかる1まいの画像にする: 「${kanji(s.text)}」。場面の主役(人・もの)を画面の中心に大きく。日本の家・学校・まちの日常。コマわりや 写真の ならべは しない(1まいの 場面)。かんばん・本の 表紙・ポスター・ふきだし・カードにも 字を 書かない。${shuyakuOf(nin++)}${WAKE_HOSOKU[`wake-${c.slug}-${u.slug}-${i + 1}`] ?? ""}`,
          kazu: ["場面の 文と 写真が 合って いるか", "字が 写って いないか"],
          alt: "", slot: { key: `${c.slug}/${u.slug}`, i },
        },
      ).filter(Boolean);
    }),
  );
const CHUMON = [...BASE.filter((c) => c.kata !== "wake"), ...CHUMON_D, ...CHUMON_E, ...CHUMON_F, ...CHUMON_G, ...CHUMON_H, ...CHUMON_Z, ...CHUMON_O, ...CHUMON_K, ...CHUMON_J, ...CHUMON_I, ...CHUMON_M, ...CHUMON_MJ, ...CHUMON_MJ2, ...WAKE_ORDERS];
for (const c of CHUMON) {
  if (!MAEOKI[c.style]) throw new Error(`絵柄が ない: ${c.id} ${c.style}`);
  if (c.kata === "photocount" && !HAKKIRI.includes(c.style)) throw new Error(`数える 画像は ${HAKKIRI.join("・")}: ${c.id}`);
}

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const dirOf = (style, id = "") => (style === "zukan" || id.startsWith("zukan-") ? "public/manabi/zukan" : "public/manabi/photo");
const [cmd, ...args] = process.argv.slice(2);

/** id(と parts の 番号)から 注文を さがす。"kokugo-asagao-4-2" のような 書き方も うける */
function find(id, n) {
  let c = CHUMON.find((x) => x.id === id);
  if (!c) {
    const m = id.match(/^(.*)-(\d+)$/);
    if (m) { c = CHUMON.find((x) => x.id === m[1] && x.parts); n = n ?? m[2]; }
  }
  if (!c) throw new Error(`注文が ない: ${id}(npm run gazou -- list で 見る)`);
  if (c.parts && !n) throw new Error(`${c.id} は ${c.parts.length}まい。番号を つけて(例: ${c.id}-1)`);
  const part = c.parts ? Number(n) : undefined;
  if (part && (part < 1 || part > c.parts.length)) throw new Error(`番号は 1〜${c.parts.length}`);
  return { c, part, file: part ? `${c.id}-${part}` : c.id };
}

function promptOf(c, part) {
  const body = part ? `${c.prompt}\nこの1まい: ${c.parts[part - 1]}` : c.prompt;
  return `${nenOf(MAEOKI[c.style], c.nen)}\n${body}\n画面: ${SIZE[c.size]}`;
}

function outPath(c, file) {
  return path.join(ROOT, dirOf(c.style, c.id), `${file}.webp`);
}

function list(only) {
  const rows = CHUMON.filter((c) => !only || c.yuusen === only);
  for (const c of rows) {
    const files = c.parts ? c.parts.map((_, i) => `${c.id}-${i + 1}`) : [c.id];
    const have = files.filter((f) => fs.existsSync(outPath(c, f))).length;
    const mark = c.id.includes("<") ? "  " : have === files.length ? "済" : have ? "途" : "  ";
    console.log(`${mark} ${c.yuusen} ${c.id.padEnd(26)} ${c.kata.padEnd(10)} ${c.page}  ${c.basho}${c.parts ? `(${c.parts.length}まい)` : ""}`);
  }
  console.log(`\n${rows.length}件。済=入って いる/途=一部だけ`);
}

async function grid(file, out) {
  const { width: w, height: h } = await sharp(file).metadata();
  const W = 1200, H = Math.round((h / w) * W);
  let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">`;
  for (let i = 1; i < 10; i++) {
    const x = (W * i) / 10, y = (H * i) / 10;
    svg += `<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="#ff0" stroke-opacity=".7"/><line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="#ff0" stroke-opacity=".7"/>`;
    svg += `<text x="${x + 3}" y="16" font-size="15" fill="#000" stroke="#fff" stroke-width="3" paint-order="stroke">${i * 10}</text>`;
    svg += `<text x="3" y="${y - 4}" font-size="15" fill="#000" stroke="#fff" stroke-width="3" paint-order="stroke">${i * 10}</text>`;
  }
  svg += "</svg>";
  await sharp(file).resize(W, H).composite([{ input: Buffer.from(svg) }]).jpeg({ quality: 80 }).toFile(out);
}

function snippet(c, file, w, h) {
  const src = `/${path.relative(path.join(ROOT, "public"), outPath(c, file)).split(path.sep).join("/")}`;
  const alt = JSON.stringify(c.alt);
  switch (c.kata) {
    case "picquiz":
      return `{ t: "picquiz", img: "${src}", w: ${w}, h: ${h}, alt: ${alt}, spots: [/* { x, y, name, a } ます目の 下見で きめる */] }`;
    case "photocount":
      return `{ t: "photocount", src: "${src}", w: ${w}, h: ${h}, alt: ${alt}, groups: [/* { name, unit, verb: "いる"|"ある", spots: [{ x, y }] } 1つずつ 数えて */] }`;
    case "wake":
      return `photo: "${src}"  // Unit.wake.scenes[] の 1つに(場面カードは たて長 4:5)`;
    default:
      return `{ t: "photo", src: "${src}", w: ${w}, h: ${h}, alt: ${alt} }`;
  }
}

async function ireru(input, id) {
  const { c, file } = find(id);
  if (!fs.existsSync(input)) throw new Error(`ファイルが ない: ${input}`);
  const meta = await sharp(input).metadata();
  const out = outPath(c, file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  if (meta.format === "webp") {
    fs.copyFileSync(input, out); // もう WebP なら 再圧縮しない(画質を 落とさない)
  } else {
    await sharp(input).rotate().webp({ quality: 90 }).toFile(out); // 縮めない。q90
  }
  const { width: w, height: h } = await sharp(out).metadata();
  const want = c.size === "4:5" ? 4 / 5 : 4 / 3;
  const kb = Math.round(fs.statSync(out).size / 1024);
  const g = `/tmp/gazou-${file}-grid.jpg`;
  await grid(out, g);
  console.log(`入れた: ${path.relative(ROOT, out)}  ${w}×${h}  ${kb}KB(元: ${meta.format} ${meta.width}×${meta.height})`);
  if (Math.abs(w / h - want) > 0.08) console.log(`! 形が 注文(${c.size})と ちがう。トリミングは しないので、ブロックの w/h は この ままで よいか 見る`);
  if (w < 800) console.log("! 横が 800px より 小さい。元の 大きい 画像が あれば そちらを");
  console.log(`ます目つきの 下見: ${g}`);
  if (c.kazu?.length) console.log(`\n数え直す こと:\n${c.kazu.map((k) => `  - ${k}`).join("\n")}`);
  if (c.slot && wakeInsert(c, file)) return;
  console.log(`\nはる ブロック(${c.page} の ${c.basho}):\n${snippet(c, file, w, h)}`);
}

/** 場面カードは wakes.ts / wakes-kyouiku.ts の その 場面に photo を 書きこむ */
function wakeInsert(c, file) {
  const src = `/manabi/photo/${file}.webp`;
  for (const f of ["src/lib/manabi/wakes.ts", "src/lib/manabi/wakes-kyouiku.ts"]) {
    const p = path.join(ROOT, f);
    const t = fs.readFileSync(p, "utf8");
    const at = t.indexOf(`"${c.slot.key}":`);
    if (at < 0) continue;
    // 場面は「{ icon:」か、もう 写真が 入った「{ photo: …, icon:」で はじまる(どちらも 1つと 数える)
    const re = /\{ (photo: "[^"]*", )?icon:/g;
    re.lastIndex = at;
    let m;
    for (let n = 0; n <= c.slot.i; n++) { m = re.exec(t); if (!m) return false; }
    const i = m.index;
    const end = t.indexOf("}", i);
    if (t.slice(i, end).includes("photo:")) { console.log(`\n${f} の その 場面には もう photo が ある`); return true; }
    fs.writeFileSync(p, `${t.slice(0, i)}{ photo: "${src}", ${t.slice(i + 2)}`);
    console.log(`\n${f} の ${c.slot.key} 場面${c.slot.i + 1} に photo を 書きこんだ`);
    return true;
  }
  return false;
}

async function api(pathname, body) {
  // キーは 環境変数 GEMINI_API_KEY か、クラウド環境の Network secrets(通信の 途中で つく)。どちらも なければ 401/403 に なる
  const key = process.env.GEMINI_API_KEY;
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/${pathname}`, {
    method: body ? "POST" : "GET",
    headers: { ...(key ? { "x-goog-api-key": key } : {}), "content-type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const j = await res.json();
  if (res.status === 401 || res.status === 403) throw new Error(`API ${res.status}: キーが 通って いない(docs/manabi-gazou.md の「API で つくる」)`);
  if (!res.ok) throw new Error(`API ${res.status}: ${JSON.stringify(j.error ?? j).slice(0, 400)}`);
  return j;
}

/** ふだんは 安い 2.1(たか 12/14「これでいいよ」)。NB2 は 2倍、Batch でない gen は さらに 2倍 かかる */
const MODEL = process.env.GEMINI_IMAGE_MODEL || "gemini-nano-banana-2.1";
/** 挿絵なので 1K で 足りる(たか 12/14「2K にする必要は全然ない」) */
const SIZE_PX = process.env.GEMINI_IMAGE_SIZE || "1K";
const inbox = (file) => path.join(ROOT, "gazou-inbox", file);
const candidates = (file) => (fs.existsSync(inbox(file)) ? fs.readdirSync(inbox(file)).filter((f) => /\.(png|jpe?g|webp)$/.test(f)).map((f) => path.join(inbox(file), f)) : []);

/** 候補を k まい すぐに 作る(ためしに 1つ 見る とき。まとめて 作るのは batch で 半額) */
async function gen(id, k = 1) {
  const { c, part, file } = find(id);
  fs.mkdirSync(inbox(file), { recursive: true });
  for (let i = 0; i < Number(k); i++) {
    const j = await api(`models/${MODEL}:generateContent`, requestOf(c, part));
    const img = j.candidates?.[0]?.content?.parts?.find((p) => p.inlineData)?.inlineData;
    if (!img) { console.log(`! ${file}: 画像が かえって こなかった ${JSON.stringify(j).slice(0, 300)}`); continue; }
    const raw = path.join(inbox(file), `${Date.now()}.${img.mimeType.split("/")[1] || "png"}`);
    fs.writeFileSync(raw, Buffer.from(img.data, "base64"));
    console.log(`候補: ${path.relative(ROOT, raw)}`);
  }
}

/** まだ 入って いなくて、候補も ない 注文(parts は 1まいずつ に ひらく) */
function todoOf(yuusen) {
  return CHUMON.filter((c) => (yuusen === "all" || c.yuusen === yuusen) && !c.id.includes("<"))
    .flatMap((c) => (c.parts ? c.parts.map((_, i) => ({ c, part: i + 1, file: `${c.id}-${i + 1}` })) : [{ c, file: c.id }]))
    .filter(({ c, file }) => !fs.existsSync(outPath(c, file)) && candidates(file).length === 0);
}

const requestOf = (c, part) => ({
  contents: [{ parts: [{ text: promptOf(c, part) }] }],
  generationConfig: { responseModalities: ["IMAGE"], imageConfig: { aspectRatio: c.size, imageSize: SIZE_PX } },
});

/**
 * Batch(半額。返って くるまで 数時間〜24時間、48時間 こえると 失効)。
 * まだの 注文を JSONL に して 送る。key は 注文の id(parts は -1〜)。
 */
async function batchOkuru(yuusen = "A") {
  const todo = todoOf(yuusen);
  if (!todo.length) return console.log("送る ものが ない(もう 入って いるか、候補が ある)");
  const jsonl = todo.map(({ c, part, file }) => JSON.stringify({ key: file, request: requestOf(c, part) })).join("\n") + "\n";
  const bytes = Buffer.byteLength(jsonl);
  const key = process.env.GEMINI_API_KEY;
  const auth = key ? { "x-goog-api-key": key } : {};
  const start = await fetch("https://generativelanguage.googleapis.com/upload/v1beta/files", {
    method: "POST",
    headers: { ...auth, "X-Goog-Upload-Protocol": "resumable", "X-Goog-Upload-Command": "start", "X-Goog-Upload-Header-Content-Length": String(bytes), "X-Goog-Upload-Header-Content-Type": "application/jsonl", "content-type": "application/json" },
    body: JSON.stringify({ file: { display_name: `manabi-gazou-${yuusen}-${Date.now()}` } }),
  });
  const url = start.headers.get("x-goog-upload-url");
  if (!url) throw new Error(`アップロードを はじめられない: ${start.status} ${(await start.text()).slice(0, 300)}`);
  const up = await fetch(url, { method: "POST", headers: { ...auth, "Content-Length": String(bytes), "X-Goog-Upload-Offset": "0", "X-Goog-Upload-Command": "upload, finalize" }, body: jsonl });
  const f = await up.json();
  const name = f.file?.name;
  if (!name) throw new Error(`アップロード しっぱい: ${JSON.stringify(f).slice(0, 300)}`);
  const job = await api(`models/${MODEL}:batchGenerateContent`, { batch: { display_name: `manabi-gazou-${yuusen}`, input_config: { file_name: name } } });
  console.log(`送った: ${job.name}(${todo.length}まい、${MODEL}、${SIZE_PX})\nうけとる: npm run gazou -- batch-uketoru ${job.name}`);
}

async function batchList() {
  const j = await api("batches?pageSize=50");
  for (const b of j.batches ?? j.operations ?? []) {
    const m = b.metadata ?? b;
    console.log(`${b.name}  ${m.state ?? ""}  ${m.displayName ?? m.display_name ?? ""}  ${m.createTime ?? ""}`);
  }
}

/** おわった Batch の 結果を gazou-inbox/<id>/ に 候補として おろす */
async function batchUketoru(name) {
  const b = await api(name);
  const m = b.metadata ?? b;
  const state = m.state ?? b.state;
  if (state !== "JOB_STATE_SUCCEEDED" && state !== "BATCH_STATE_SUCCEEDED") return console.log(`まだ: ${state}`);
  const file = b.response?.responsesFile ?? m.output?.responsesFile ?? b.dest?.fileName ?? m.dest?.fileName;
  if (!file) throw new Error(`結果の ファイルが 見つからない: ${JSON.stringify(b).slice(0, 400)}`);
  const key = process.env.GEMINI_API_KEY;
  const res = await fetch(`https://generativelanguage.googleapis.com/download/v1beta/${file}:download?alt=media`, { headers: key ? { "x-goog-api-key": key } : {} });
  if (!res.ok) throw new Error(`おろせない: ${res.status}`);
  // 200まい だと 結果が 500MB を こえ、1つの 文字列に できない → 1行ずつ 読む
  const { Readable } = await import("node:stream");
  const readline = await import("node:readline");
  const lines = readline.createInterface({ input: Readable.fromWeb(res.body), crlfDelay: Infinity });
  let ok = 0;
  const ng = [];
  for await (const line of lines) {
    if (!line.trim()) continue;
    const r = JSON.parse(line);
    const img = r.response?.candidates?.[0]?.content?.parts?.find((p) => p.inlineData)?.inlineData;
    if (!img) { ng.push(`${r.key}: ${JSON.stringify(r.error ?? r.response?.candidates?.[0]?.finishReason ?? "画像なし").slice(0, 120)}`); continue; }
    fs.mkdirSync(inbox(r.key), { recursive: true });
    fs.writeFileSync(path.join(inbox(r.key), `${Date.now()}-${ok}.${img.mimeType.split("/")[1] || "png"}`), Buffer.from(img.data, "base64"));
    ok++;
  }
  console.log(`おろした: ${ok}まい → gazou-inbox/<id>/`);
  if (ng.length) console.log(`できなかった ${ng.length}件(もう一度 batch-okuru で 送られる):\n${ng.join("\n")}`);
}

async function genAll(yuusen, k = 1) {
  const todo = todoOf(yuusen);
  console.log(`${todo.length}件 × ${k}まい を 作る(${MODEL})`);
  const queue = [...todo];
  const worker = async () => { for (let t; (t = queue.shift()); ) await gen(t.file, k).catch((e) => console.log(`! ${t.file}: ${e.message}`)); };
  await Promise.all([worker(), worker(), worker()]);
}

/** 候補を ならべて 1まいに(見くらべて えらぶ 用) */
async function sheet(id) {
  const { file } = find(id);
  const list = candidates(file);
  if (!list.length) throw new Error(`候補が ない: ${file}`);
  const W = 900;
  const tiles = await Promise.all(list.map((f) => sharp(f).resize(W).jpeg({ quality: 80 }).toBuffer({ resolveWithObject: true })));
  const H = Math.max(...tiles.map((t) => t.info.height));
  const out = `/tmp/gazou-${file}-sheet.jpg`;
  await sharp({ create: { width: W * tiles.length + 20 * (tiles.length - 1), height: H, channels: 3, background: "#fff" } })
    .composite(tiles.map((t, i) => ({ input: t.data, left: i * (W + 20), top: 0 })))
    .jpeg({ quality: 80 }).toFile(out);
  console.log(`${out}\n${list.map((f, i) => `${i + 1}: ${path.relative(ROOT, f)}`).join("\n")}`);
}

async function models() {
  const j = await api("models?pageSize=1000");
  for (const m of j.models ?? []) if (/image|banana|imagen/i.test(m.name)) console.log(m.name, "-", m.displayName);
}

try {
  if (cmd === "list") list(args[0]);
  else if (cmd === "prompt") { const { c, part } = find(args[0]); console.log(promptOf(c, part)); }
  else if (cmd === "ireru" && args.length === 2) await ireru(args[0], args[1]);
  else if (cmd === "gen") await gen(args[0], args[1]);
  else if (cmd === "gen-all") await genAll(args[0], args[1]);
  else if (cmd === "sheet") await sheet(args[0]);
  else if (cmd === "batch-okuru") await batchOkuru(args[0]);
  else if (cmd === "batch-list") await batchList();
  else if (cmd === "batch-uketoru") await batchUketoru(args[0]);
  else if (cmd === "models") await models();
  else console.log(fs.readFileSync(new URL(import.meta.url), "utf8").split("\n").slice(2, 20).join("\n"));
} catch (e) {
  console.error(e.message);
  process.exit(1);
}
