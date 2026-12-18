"use client";

import { useEffect, useState } from "react";

/** ぱっと見の 時間。数えきる 前に かくれる 長さ(5〜10こを 1つずつ 数えると 3秒 ほど かかる) */
export const FLASH_MS = 1500;

/**
 * ぱっと見(Exercise.flash)。図を 少しの あいだ 見せて、ふたを する。
 * 「もういちど みる」で また 見せる。こたえが あったら ふたを とる(図で たしかめられる)。
 */
export default function Flash({ on, hidden, done, children }: { on: boolean; hidden?: boolean; done?: boolean; children: React.ReactNode }) {
  const [shut, setShut] = useState(false);
  const [round, setRound] = useState(0);
  useEffect(() => {
    if (!on || hidden || done) return;
    const t = window.setTimeout(() => setShut(true), FLASH_MS);
    return () => window.clearTimeout(t);
  }, [on, hidden, done, round]);
  if (!on) return <>{children}</>;
  const covered = shut && !done;
  return (
    <div className={`mn-flash ${covered ? "shut" : ""}`}>
      {!covered && !done && <p className="mn-flash-cap" aria-hidden="true">ぱっと 見て!</p>}
      <div className="mn-flash-body" aria-hidden={covered}>{children}</div>
      {covered && (
        <button type="button" className="mn-flash-again" onClick={() => { setShut(false); setRound((r) => r + 1); }}>
          もういちど みる
        </button>
      )}
    </div>
  );
}

