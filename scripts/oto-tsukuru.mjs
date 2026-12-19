/*
 * ひらがな ドリルの 声(public/manabi/oto/<id>.mp3)を Gemini の 読み上げで 作る。
 * 2026-12-18 たか カード「作る(約20円)」。端末の 読み上げは iPhone で 1字が 別の 音に 聞こえたため。
 *
 *   GEMINI_API_KEY=... node scripts/oto-tsukuru.mjs            ない ものだけ 作る
 *   node scripts/oto-tsukuru.mjs --kiku                         できた 声を 書き起こして、字と あうか たしかめる
 *   node scripts/oto-tsukuru.mjs --redo w-nekko,w-ike           えらんだ ものを 作りなおす
 *
 * 読み上げモデルに 指示文を そえると 指示文まで 読むので、ことばだけを わたす(声は Kore)。
 * 前後の 無音を けずり、ゆっくりめ(0.9倍)に して 48kbps の mp3 に する。
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { createJiti } from "jiti";

const jiti = createJiti(import.meta.url);
const { allOto } = await jiti.import("../src/lib/manabi/yomu.ts");

const KEY = process.env.GEMINI_API_KEY;
const MODEL = process.env.GEMINI_TTS_MODEL || "gemini-3.8-flash-tts";
const CHECK = process.env.GEMINI_CHECK_MODEL || "gemini-3.8-flash";
const OUT = path.resolve("public/manabi/oto");
const TMP = "/tmp/oto-tsukuru";
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(TMP, { recursive: true });

const api = async (model, body) => {
  for (let t = 0; t < 4; t++) {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      },
    );
    if (res.ok) return res.json();
    const msg = await res.text();
    if (res.status < 500 && res.status !== 429)
      throw new Error(`${res.status} ${msg.slice(0, 200)}`);
    console.log(`  ${res.status} ${msg.slice(0, 120).replace(/\s+/g, " ")}`);
    if (msg.includes("per_day")) throw new Error("1日の 上限");
    await new Promise((r) => setTimeout(r, 15000 * (t + 1)));
  }
  throw new Error("4回 失敗");
};

// かなだけだと読みがゆれる語は、声を作るときだけ漢字で渡す(画面の字はかなのまま)
const KANJI = {
  "w-kako": "過去",
  "w-jiyuu": "自由",
  "w-biyouin": "美容院",
  "w-byouin": "病院",
  "w-juu": "十",
  "w-kixyaku": "客",
  "w-hixyaku": "百",
};

async function tsukuru({ id, text }) {
  const r = await api(MODEL, {
    contents: [{ parts: [{ text: KANJI[id] ?? text }] }],
    generationConfig: {
      responseModalities: ["AUDIO"],
      speechConfig: {
        voiceConfig: { prebuiltVoiceConfig: { voiceName: "Kore" } },
      },
    },
  });
  const d = r.candidates[0].content.parts[0].inlineData;
  const wav = path.join(TMP, `${id}.wav`);
  fs.writeFileSync(wav, Buffer.from(d.data, "base64"));
  const af =
    "silenceremove=start_periods=1:start_threshold=-60dB,areverse,silenceremove=start_periods=1:start_threshold=-55dB,areverse,atempo=0.9,adelay=80,apad=pad_dur=0.12";
  execFileSync("ffmpeg", [
    "-y",
    "-loglevel",
    "error",
    "-i",
    wav,
    "-af",
    af,
    "-ac",
    "1",
    "-ar",
    "24000",
    "-c:a",
    "libmp3lame",
    "-b:a",
    "48k",
    path.join(OUT, `${id}.mp3`),
  ]);
}

const norm = (s) => s.replace(/[\s、。!?!?「」・ー〜]/g, "");

async function kiku({ id, text }) {
  const f = path.join(OUT, `${id}.mp3`);
  const r = await api(CHECK, {
    contents: [
      {
        parts: [
          {
            inlineData: {
              mimeType: "audio/mp3",
              data: fs.readFileSync(f).toString("base64"),
            },
          },
          {
            text: "この音声で話されている日本語を、聞こえたとおりにひらがなで書き起こしてください。小さい「っ」、のばす音、小さい「ゃゅょ」は聞こえたとおりに書き、本物のことばに直さないでください。数字はひらがなで。書き起こしだけを出力。",
          },
        ],
      },
    ],
  });
  const got = r.candidates[0].content.parts
    .map((p) => p.text ?? "")
    .join("")
    .trim();
  return { id, text, got, ok: norm(got) === norm(text.replace(/1/g, "いっ")) };
}

const list = allOto();
const args = process.argv.slice(2);
const pool = async (xs, n, fn) => {
  const out = [];
  let i = 0;
  await Promise.all(
    Array.from({ length: n }, async () => {
      while (i < xs.length) {
        const x = xs[i++];
        try {
          out.push(await fn(x));
        } catch (e) {
          console.log(`✗ ${x.id}: ${e.message}`);
        }
      }
    }),
  );
  return out;
};

if (args[0] === "--kiku") {
  // --kiku id,id で一部だけ
  const only = args[1] ? new Set(args[1].split(",")) : null;
  const res = await pool(
    only ? list.filter((x) => only.has(x.id)) : list,
    2,
    kiku,
  );
  for (const x of res.filter((x) => !x.ok))
    console.log(`△ ${x.id}「${x.text}」→ 聞こえた「${x.got}」`);
  console.log(
    `たしかめた ${res.length} / あわない ${res.filter((x) => !x.ok).length}`,
  );
} else {
  const redo = args[0] === "--redo" ? new Set(args[1].split(",")) : null;
  const todo = list.filter((x) =>
    redo ? redo.has(x.id) : !fs.existsSync(path.join(OUT, `${x.id}.mp3`)),
  );
  console.log(`作る: ${todo.length}こ(ぜんぶで ${list.length}こ)`);
  await pool(todo, 1, async (x) => {
    await tsukuru(x);
    process.stdout.write(".");
  });
  console.log("\nできた");
}
