"use client";

import { useEffect, useState } from "react";
import { bun } from "./bun";

/*
 * ばめんの「わからない ときは たんげんで」から 来た ときだけ、もとの ばめんへ もどる ボタンを 出す。
 * #step-N で もとの コマを ひらくので、ふつうの a で ページを 読みなおす。単元の ページは 静的に 作るので、?from=〈ばめん〉&step=〈コマ〉 は 画面で 読む。
 */
export default function BackToBamen({ bamen }: { bamen: { slug: string; title: string }[] }) {
  const [to, setTo] = useState<{ href: string; title: string } | null>(null);
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const b = bamen.find((x) => x.slug === sp.get("from"));
    if (!b) return;
    const step = Number(sp.get("step"));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- 端末だけで分かる値(日付・保存した設定・URL)を、読み込みのあとに反映する
    setTo({ href: `/manabi/bamen/${b.slug}${step > 0 ? `#step-${step}` : ""}`, title: b.title });
  }, [bamen]);
  if (!to) return null;
  return (
    <a href={to.href} className="bm-back">
      <span aria-hidden="true">←</span>
      {bun(`「${to.title}」に もどる`)}
    </a>
  );
}
