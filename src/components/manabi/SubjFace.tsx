import Image from "next/image";
import fs from "node:fs";
import path from "node:path";
import { Illust, type IllustName } from "./Illust";

/**
 * 教科の 顔(サーバーで 書く)。Gemini で 作った 静物写真(public/manabi/photo/kyouka-<教科>.webp、注文 K)が
 * あれば それ、なければ これまでの アイコン。学年ページの 教科カードと 教科の もくじの 頭で 使う。
 */
export default function SubjFace({ k, big = false }: { k: string; big?: boolean }) {
  const src = `/manabi/photo/kyouka-${k}.webp`;
  if (fs.existsSync(path.join(process.cwd(), "public", src)))
    return (
      <span className={`mx-subject-face${big ? " big" : ""}`} aria-hidden="true">
        <Image src={src} alt="" width={320} height={320} quality={90} sizes={big ? "96px" : "(max-width: 480px) 45vw, 240px"} />
      </span>
    );
  return <span className="icon mx-wiggle"><Illust name={`s-${k}` as IllustName} size={36} /></span>;
}
