// ビルドのあと、サーバーの関数に public/ のファイルが入っていないかを点検する。
// public/ が入ると関数が Vercel の上限(250MB)をこえ、本番の公開が止まる(2026-12-21)。
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, dirname, relative } from "node:path";

const root = ".next/server";
const bad = [];
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (name.endsWith(".nft.json")) {
      const { files } = JSON.parse(readFileSync(p, "utf8"));
      const pub = files.filter((f) => relative(process.cwd(), join(dirname(p), f)).startsWith("public/"));
      if (pub.length) bad.push(`${p}: public/ のファイル ${pub.length} 件(例: ${pub[0]})`);
    }
  }
}
walk(root);
if (bad.length) {
  console.error("check:trace NG — サーバーの関数に public/ のファイルが入っています。next.config.ts の outputFileTracingExcludes を見てください。");
  for (const b of bad) console.error("  " + b);
  process.exit(1);
}
console.log("check:trace OK — サーバーの関数に public/ のファイルは入っていません");
