"use client";

import { useState, useSyncExternalStore } from "react";

/*
 * よみあげ。端末に入っている声(Web Speech API)で読む。
 * 声はどこにも送らない。よみあげが使えない端末では ボタンを出さない。
 */

const noop = () => () => {};
export function useCanSpeak() {
  return useSyncExternalStore(
    noop,
    () => typeof window !== "undefined" && "speechSynthesis" in window,
    () => false,
  );
}

/**
 * 日本語の 声を えらぶ。iPhone には ロボットのような 声(Eddy・Grandma など Eloquence の 声)も 日本語として ならび、
 * 先頭を とると 1字が 別の 音に 聞こえる(2026-12-18 たか「あ が ぱ に きこえた」)。ふつうの 声を 先に えらぶ。
 */
const ROBOT = /eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|bad news|albert|fred|junior|ralph|kathy/i;
const YOI = [/kyoko/i, /o-ren/i, /otoya/i, /hattori/i, /nanami/i, /google/i, /haruka|ayumi|ichiro|sayaka/i];
export function jaVoice(vs: SpeechSynthesisVoice[]) {
  const ja = vs.filter((x) => x.lang.replace("_", "-").startsWith("ja") && !ROBOT.test(x.name));
  const rank = (x: SpeechSynthesisVoice) => {
    const i = YOI.findIndex((re) => re.test(x.name));
    return (i < 0 ? YOI.length : i) - (/premium|enhanced|拡張|プレミアム/i.test(x.name) ? 0.5 : 0);
  };
  return ja.sort((a, b) => rank(a) - rank(b))[0];
}

export function say(text: string, rate = 0.9, onEnd?: () => void) {
  const s = window.speechSynthesis;
  s.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "ja-JP";
  u.rate = rate;
  const v = jaVoice(s.getVoices());
  if (v) u.voice = v;
  if (onEnd) u.onend = onEnd;
  s.speak(u);
}

/** mini は 絵だけの 小さな ボタン(問題文・ふきだしの よこに おく) */
export function Speak({ text, mini }: { text: string; mini?: boolean }) {
  const can = useCanSpeak();
  const [on, setOn] = useState(false);
  if (!can) return null;
  return (
    <button
      type="button"
      className={`mn-speak ${mini ? "mini" : ""} ${on ? "on" : ""}`}
      aria-label={mini ? (on ? "よみあげを とめる" : "よみあげる") : undefined}
      onClick={() => {
        if (on) {
          window.speechSynthesis.cancel();
          setOn(false);
          return;
        }
        setOn(true);
        say(text, 0.85, () => setOn(false));
      }}
    >
      <svg viewBox="0 0 24 24" width={20} height={20} aria-hidden="true">
        <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" />
        {on ? <path d="M16 9v6M19 7v10" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" /> : <path d="M16 8.5c1.5 2 1.5 5 0 7M18.8 6c3 3.5 3 8.5 0 12" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" />}
      </svg>
      {!mini && (on ? "とめる" : "よみあげ")}
    </button>
  );
}

/** 大きな もじの カード。おすと その もじを よむ */
export function Chars({ chars }: { chars: string[] }) {
  const can = useCanSpeak();
  const [hit, setHit] = useState<number | null>(null);
  return (
    <div className="mn-chars" role="list">
      {chars.map((ch, i) => (
        <button
          key={`${ch}${i}`}
          type="button"
          role="listitem"
          className={`mn-char ${hit === i ? "hit" : ""}`}
          style={{ ["--i" as string]: i }}
          onClick={() => {
            setHit(i);
            if (can) say(ch, 0.8);
          }}
          onAnimationEnd={() => setHit(null)}
          aria-label={ch}
        >
          {ch}
        </button>
      ))}
    </div>
  );
}
