import { existsSync } from "node:fs";
import { join } from "node:path";

// public/ の中に、そのファイルが実在するかを、ビルドのときに調べる。
// 写真・音源がまだ届いていない所で、壊れた画像や鳴らないプレーヤーを出さないために使う。
// ファイルを public/ に置いて公開し直すと、枠は自動で戻る。
export function publicFileExists(urlPath: string): boolean {
  return existsSync(join(process.cwd(), "public", urlPath));
}
