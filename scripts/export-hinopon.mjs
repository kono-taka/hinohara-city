// ひのぽんと なかまたち の素材を public/hinopon/ に書き出す。
// 絵の原本 src/lib/hinopon/art.ts を直したら、もう一度実行する。
// 実行: npm run hinopon:export
import { mkdir, writeFile } from "node:fs/promises";
import sharp from "sharp";
import { CHARACTER_IDS, FACES, characterIconSvgFile, characterSvgFile } from "../src/lib/hinopon/art.ts";

const out = new URL("../public/hinopon/", import.meta.url);
await mkdir(new URL("icons/", out), { recursive: true });
for (const id of CHARACTER_IDS) {
  for (const face of FACES) {
    const svg = characterSvgFile(id, face);
    await writeFile(new URL(`${id}-${face}.svg`, out), svg);
    await writeFile(new URL(`icons/${id}-${face}.svg`, out), characterIconSvgFile(id, face));
    if (face === "normal") {
      await sharp(Buffer.from(characterSvgFile(id, face, 512))).png().toFile(new URL(`${id}-normal.png`, out).pathname);
    }
  }
}
console.log("public/hinopon/ に書き出しました");
