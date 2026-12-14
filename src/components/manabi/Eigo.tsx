"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { EigoLine, EigoScene } from "@/lib/manabi/eigo";
import Burst from "./Burst";
import { bun } from "./bun";
import { Illust } from "./Illust";
import TalkIcon from "./TalkIcon";
import { useFlow } from "./UnitFlow";
import { CheerAnim } from "./Cheer";

/*
 * えいごで はなそう の 3つの ばめん(きく・いってみよう・はなそう)。
 * - 英語の 声は 端末の よみあげ(speechSynthesis)。声は どこにも 送らない
 * - 子どもの 声は ブラウザの 文字おこし(SpeechRecognition)。端末の 中で できる ときは そちらを 使う(processLocally)
 * - 文字おこしが ない ときは、じぶんの 声を 録って 聞きくらべる(録音は 端末の 中だけ)。マイクが なければ ボタンで こたえる
 * - はなそう は、市の サーバーの AI と 話す。AI が 使えない ときは 台本で 話す
 */

/* ---------- 英語の よみあげ ---------- */
const noop = () => () => {};
const useCan = (key: "speechSynthesis" | "SpeechRecognition") =>
  useSyncExternalStore(
    noop,
    () => typeof window !== "undefined" && (key === "speechSynthesis" ? "speechSynthesis" in window : "SpeechRecognition" in window || "webkitSpeechRecognition" in window),
    () => false,
  );

/*
 * 英語の 声を えらぶ。
 * - 声の 一覧は あとから とどく(Chrome・iPhone は さいしょ 空)。とどくのを まってから えらぶ
 * - 声を 決めないと、端末の きほんの 声(日本語)が 英語を よみ、日本語の 発音に なる(2026-12 たか「日本語すぎる」)
 * - 自然な 声(Premium・Enhanced・Natural・Google)を 先に、おもしろ声(Albert・Zarvox など)は つかわない
 */
const NOVELTY = /Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Good News|Jester|Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Deranged|Hysterical|Pipe Organ|Fred|Junior|Ralph|Kathy|Princess|Eddy|Flo|Grandma|Grandpa|Reed|Rocko|Sandy|Shelley/i;

function score(v: SpeechSynthesisVoice): number {
  if (!v.lang.toLowerCase().replace("_", "-").startsWith("en")) return -1;
  if (NOVELTY.test(v.name)) return -1;
  let n = 0;
  const lang = v.lang.replace("_", "-");
  if (lang === "en-US") n += 30;
  else if (lang === "en-GB" || lang === "en-AU" || lang === "en-CA") n += 20;
  else n += 10;
  if (/Premium|Enhanced|Natural|Neural|Online/i.test(v.name)) n += 40;
  if (/Google US English|Google UK English Female/i.test(v.name)) n += 35;
  if (/Samantha|Ava|Allison|Susan|Zoe|Nicky|Aria|Jenny|Emma|Ana|Michelle|Serena|Karen|Daniel|Moira|Tessa/i.test(v.name)) n += 20;
  return n;
}

let best: SpeechSynthesisVoice | null | undefined;
function pick(): SpeechSynthesisVoice | null | undefined {
  const vs = window.speechSynthesis.getVoices();
  if (vs.length === 0) return undefined;
  const ranked = vs.map((v) => ({ v, n: score(v) })).filter((x) => x.n >= 0).sort((a, b) => b.n - a.n);
  return ranked[0]?.v ?? null;
}

/** 声の 一覧が とどくまで まつ(さいだい 1.5秒) */
function voiceReady(): Promise<SpeechSynthesisVoice | null> {
  if (best !== undefined) return Promise.resolve(best);
  best = pick();
  if (best !== undefined) return Promise.resolve(best);
  return new Promise((done) => {
    const s = window.speechSynthesis;
    const fin = () => {
      s.removeEventListener("voiceschanged", on);
      const v = pick();
      if (v !== undefined) best = v;
      done(v ?? null);
    };
    const on = () => {
      if (pick() !== undefined) fin();
    };
    s.addEventListener("voiceschanged", on);
    window.setTimeout(fin, 1500);
  });
}

/** この 端末に 英語の 声が あるか(null=まだ わからない) */
export function useHasEnVoice(): boolean | null {
  const [has, setHas] = useState<boolean | null>(null);
  useEffect(() => {
    if (!("speechSynthesis" in window)) return;
    let off = false;
    void voiceReady().then((v) => !off && setHas(!!v));
    return () => {
      off = true;
    };
  }, []);
  return has;
}

/** 英語を よむ。slow は ききとりやすい はやさ */
export function sayEn(text: string, slow = false, onEnd?: () => void) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    onEnd?.();
    return;
  }
  const s = window.speechSynthesis;
  s.cancel();
  const go = (v: SpeechSynthesisVoice | null | undefined) => {
    const u = new SpeechSynthesisUtterance(text.replace(/\.\.\./g, ","));
    u.lang = v?.lang ?? "en-US";
    if (v) u.voice = v;
    u.rate = slow ? 0.7 : 0.92;
    if (onEnd) {
      u.onend = onEnd;
      u.onerror = onEnd;
    }
    s.speak(u);
  };
  // 声が もう 決まって いれば すぐ よむ(iPhone は タップの すぐ あとで ないと よまない ことが ある)
  if (best !== undefined) go(best);
  else void voiceReady().then(go);
}

/** 英語の 声が ない 端末への 案内(大人向けの ことばで 1行) */
export function NoVoiceNote() {
  const has = useHasEnVoice();
  if (has !== false) return null;
  return (
    <p className="eg-novoice" role="note">
      この端末には英語の読み上げ音声が入っていないため、日本語の声で読まれます。iPhone・iPadは「設定 → アクセシビリティ → 読み上げコンテンツ → 声 → 英語」、Macは「システム設定 → アクセシビリティ → 読み上げコンテンツ」から英語の声(Samantha など)を追加してください。
    </p>
  );
}

/* ---------- 英語の 文字を 見せるか(1・2年の 場面は はじめ かくす) ---------- */
const TextCtx = createContext(true);

/* ---------- 聞きとり(文字おこし) ---------- */
type Rec = {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  processLocally?: boolean;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};
type RecCtor = (new () => Rec) & { available?: (o: { langs: string[]; processLocally: boolean }) => Promise<string> };

/** 端末の 中で 文字おこし できるか(できなければ ブラウザの きまった やり方) */
async function makeRec(): Promise<Rec | null> {
  const w = window as unknown as { SpeechRecognition?: RecCtor; webkitSpeechRecognition?: RecCtor };
  const C = w.SpeechRecognition ?? w.webkitSpeechRecognition;
  if (!C) return null;
  const r = new C();
  r.lang = "en-US";
  r.interimResults = false;
  r.maxAlternatives = 3;
  r.continuous = false;
  try {
    if (C.available && (await C.available({ langs: ["en-US"], processLocally: true })) === "available") r.processLocally = true;
  } catch {
    /* 端末の 中で できなくても 進める */
  }
  return r;
}

type Hear = { state: "idle" | "on" | "done" | "error"; heard: string[] };

function useHear(onHeard?: (text: string) => void) {
  const [h, setH] = useState<Hear>({ state: "idle", heard: [] });
  const rec = useRef<Rec | null>(null);
  const cb = useRef(onHeard);
  useEffect(() => {
    cb.current = onHeard;
  });
  const start = useCallback(async () => {
    window.speechSynthesis?.cancel();
    const r = await makeRec();
    if (!r) {
      setH({ state: "error", heard: [] });
      return;
    }
    rec.current = r;
    let got: string[] = [];
    r.onresult = (e) => {
      const res = e.results[0];
      got = Array.from({ length: res.length }, (_, i) => res[i].transcript);
    };
    r.onerror = () => setH({ state: "error", heard: [] });
    r.onend = () => {
      setH((x) => (x.state === "error" ? x : { state: got.length ? "done" : "error", heard: got }));
      if (got[0]) cb.current?.(got[0]);
    };
    setH({ state: "on", heard: [] });
    try {
      r.start();
    } catch {
      setH({ state: "error", heard: [] });
    }
  }, []);
  const stop = useCallback(() => rec.current?.stop(), []);
  const reset = useCallback(() => setH({ state: "idle", heard: [] }), []);
  useEffect(() => () => rec.current?.stop(), []);
  return { ...h, start, stop, reset };
}

const norm = (t: string) =>
  t
    .toLowerCase()
    .replace(/i'm/g, "i am")
    .replace(/what's/g, "what is")
    .replace(/it's/g, "it is")
    .replace(/you're/g, "you are")
    .replace(/[^a-z0-9 ]/g, " ")
    .split(/\s+/)
    .filter(Boolean);

/** お手本の ことばの うち、聞きとれた ことばの わりあい(… の ところは 自由) */
export function match(target: string, heard: string[]): number {
  const want = norm(target.replace(/\.\.\./g, " "));
  if (want.length === 0) return 1;
  return Math.max(0, ...heard.map((h) => {
    const got = new Set(norm(h));
    return want.filter((w) => got.has(w)).length / want.length;
  }));
}

/* ---------- 録音(文字おこしが ない とき。端末の 中だけ) ---------- */
function useRecorder() {
  const [url, setUrl] = useState<string | null>(null);
  const [on, setOn] = useState(false);
  const mr = useRef<MediaRecorder | null>(null);
  const can = useSyncExternalStore(noop, () => typeof window.MediaRecorder !== "undefined" && !!navigator.mediaDevices?.getUserMedia, () => false);
  const start = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const m = new MediaRecorder(stream);
      const chunks: Blob[] = [];
      m.ondataavailable = (e) => chunks.push(e.data);
      m.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        setUrl((old) => {
          if (old) URL.revokeObjectURL(old);
          return URL.createObjectURL(new Blob(chunks, { type: m.mimeType }));
        });
        setOn(false);
      };
      mr.current = m;
      m.start();
      setOn(true);
      window.setTimeout(() => m.state === "recording" && m.stop(), 5000);
    } catch {
      setOn(false);
    }
  };
  const stop = () => mr.current?.state === "recording" && mr.current.stop();
  return { can, on, url, start, stop };
}

/* ---------- 部品 ---------- */
const Spk = ({ size = 22 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
    <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" />
    <path d="M16 8.5c1.5 2 1.5 5 0 7M18.8 6c3 3.5 3 8.5 0 12" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" />
  </svg>
);
const Mic = ({ size = 26 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
    <rect x="8.5" y="3" width="7" height="12" rx="3.5" fill="currentColor" />
    <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" />
  </svg>
);
const Turtle = () => (
  <svg viewBox="0 0 24 24" width={22} height={22} aria-hidden="true">
    <path d="M4 15c0-4 3.6-7 8-7s8 3 8 7H4z" fill="currentColor" />
    <path d="M6 15v3M10 15v3M14 15v3M18 15v3M20 13h2" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" />
  </svg>
);

/** 英語の 1文(文字を かくして いる ときは 「…」の 帯) */
function En({ text }: { text: string }) {
  const show = useContext(TextCtx);
  if (show) return <span className="eg-en" lang="en">{text}</span>;
  // 文字を かくして いる ときは、ことばの 数だけ 音の しるしを ならべる(耳で きく)
  const n = Math.min(6, text.split(" ").length);
  return (
    <span className="eg-en hidden" aria-label="えいごの こえ">
      <svg viewBox={`0 0 ${n * 14} 20`} width={n * 14} height={20} aria-hidden="true">
        {Array.from({ length: n }, (_, i) => <rect key={i} x={i * 14 + 2} y={i % 2 ? 5 : 2} width={8} height={i % 2 ? 10 : 16} rx={4} fill="currentColor" />)}
      </svg>
    </span>
  );
}

function Bubble({ line, s }: { line: EigoLine; s: EigoScene }) {
  const me = line.who === "me";
  return (
    <div className={`eg-line ${me ? "me" : "you"}`}>
      <span className="eg-who">{me ? <TalkIcon id="hinopon" face="normal" size={48} /> : <Illust name={s.partner.who} size={48} />}<small>{me ? "きみ" : s.partner.name}</small></span>
      <button type="button" className="eg-bubble" onClick={() => sayEn(line.en)} aria-label={`${line.en} を きく`}>
        <En text={line.en} />
        <span className="eg-ja">{bun(line.ja)}</span>
        <span className="eg-play"><Spk size={18} /></span>
      </button>
    </div>
  );
}

/* ---------- ばめん 1: きく ---------- */
export function Kiku({ s }: { s: EigoScene }) {
  const kids = s.meyasu <= 2;
  const [cur, setCur] = useState(-1);
  const playAll = () => {
    let i = 0;
    const one = () => {
      if (i >= s.model.length) {
        setCur(-1);
        return;
      }
      setCur(i);
      const t = s.model[i].en;
      i += 1;
      sayEn(t, false, () => window.setTimeout(one, 450));
    };
    one();
  };
  return (
    <div className="eg-stage">
      <h2 className="mn-stage-h">きいて みよう</h2>
      <p>{bun(kids ? "ふきだしを おすと、その ことばが きこえるよ。" : "ふきだしをおすと、その言葉{ことば}が聞{き}こえるよ。")}</p>
      <button type="button" className="mx-btn eg-all" onClick={playAll}>
        <Spk /> さいしょから きく
      </button>
      <div className="eg-talk">
        {s.model.map((l, i) => (
          <div key={i} className={cur === i ? "eg-now" : undefined}>
            <Bubble line={l} s={s} />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- ばめん 2: いってみよう(きみの せりふを 1つずつ) ---------- */
export function Mane({ s }: { s: EigoScene }) {
  const kids = s.meyasu <= 2;
  const flow = useFlow();
  const mine = s.model.map((l, i) => ({ l, i })).filter((x) => x.l.who === "me");
  const [k, setK] = useState(0);
  const canHear = useCan("SpeechRecognition");
  const hear = useHear();
  const rec = useRecorder();
  const { l, i } = mine[k];
  const prev = i > 0 ? s.model[i - 1] : undefined;
  const score = hear.state === "done" ? match(l.en, hear.heard) : 0;

  const tried = hear.state === "done" || hear.state === "error";

  const next = () => {
    hear.reset();
    if (k + 1 < mine.length) setK(k + 1);
    else flow.next();
  };

  return (
    <div className="eg-stage">
      <h2 className="mn-stage-h">いって みよう <small>{k + 1} / {mine.length}</small></h2>
      {prev && prev.who === "you" && (
        <div className="eg-talk small">
          <Bubble line={prev} s={s} />
        </div>
      )}
      <div className="eg-card">
        <p className="eg-card-ja">{bun(l.ja)}</p>
        <p className="eg-card-en"><En text={l.en} /></p>
        <div className="eg-row">
          <button type="button" className="mx-btn ghost" onClick={() => sayEn(l.en)}><Spk /> きく</button>
          <button type="button" className="mx-btn ghost" onClick={() => sayEn(l.en, true)}><Turtle /> ゆっくり</button>
        </div>
      </div>

      {canHear ? (
        <div className="eg-mic">
          <button type="button" className={`eg-mic-btn ${hear.state === "on" ? "on" : ""}`} onClick={() => (hear.state === "on" ? hear.stop() : hear.start())} aria-label={hear.state === "on" ? "とめる" : "マイクで いう"}>
            <Mic size={34} />
          </button>
          <p className="eg-mic-say">{bun(hear.state === "on" ? (kids ? "きいて いるよ。いって みて" : "聞{き}いているよ。言{い}ってみて") : kids ? "おして、こえに だして いおう" : "おして、声{こえ}に出{だ}して言{い}おう")}</p>
          {hear.state === "done" && (
            <div className={`eg-result ${score >= 0.6 ? "good" : "again"}`} role="status">
              {score >= 0.6 ? <span className="eg-good-who"><Burst /><CheerAnim size={64} /></span> : null}
              <p>{bun(score >= 0.6 ? (kids ? "つたわったよ!" : "伝{つた}わったよ!") : kids ? "おしい! もう 一度{いちど} きいてから いって みよう。" : "おしい! もう一度{いちど}聞{き}いてから言{い}ってみよう。")}</p>
              <p className="eg-heard">{bun(kids ? "きこえた ことば" : "聞{き}こえた言葉{ことば}")}: <span lang="en">{hear.heard[0]}</span></p>
            </div>
          )}
          {hear.state === "error" && <p className="eg-result again" role="status">{bun(kids ? "うまく きこえなかったよ。マイクを ゆるして いるか、おうちの 人{ひと}に きいて みよう。" : "うまく聞{き}こえなかったよ。マイクを使{つか}ってよいか、おうちの人{ひと}に聞{き}いてみよう。")}</p>}
        </div>
      ) : rec.can ? (
        <div className="eg-mic">
          <button type="button" className={`eg-mic-btn ${rec.on ? "on" : ""}`} onClick={() => (rec.on ? rec.stop() : rec.start())} aria-label={rec.on ? "とめる" : "ろくおん"}>
            <Mic size={34} />
          </button>
          <p className="eg-mic-say">{bun(kids ? "おして いおう。じぶんの こえを きいて、おてほんと くらべよう。" : "おして言{い}おう。自分{じぶん}の声{こえ}を聞{き}いて、お手本{てほん}とくらべよう。")}</p>
          {rec.url && (
            <div className="eg-row">
              <button type="button" className="mx-btn ghost" onClick={() => new Audio(rec.url!).play()}><Spk /> じぶんの こえ</button>
              <button type="button" className="mx-btn ghost" onClick={() => sayEn(l.en)}><Spk /> おてほん</button>
            </div>
          )}
        </div>
      ) : null}

      <div className="mn-pager">
        {k > 0 || !flow.first ? (
          <button type="button" className="mx-btn ghost mn-pager-back" onClick={() => (k > 0 ? (hear.reset(), setK(k - 1)) : flow.back())}>もどる</button>
        ) : <span />}
        <button type="button" className={`mx-btn mn-pager-next ${tried || rec.url || (!canHear && !rec.can) ? "ready" : "wait"}`} onClick={next}>
          {tried || rec.url || (!canHear && !rec.can) ? "つぎへ" : "いえた"}
        </button>
      </div>
    </div>
  );
}

/* ---------- ばめん 3: はなそう ---------- */
type Turn = { role: "you" | "me"; text: string; ja?: string };

export function Hanasu({ s }: { s: EigoScene }) {
  const kids = s.meyasu <= 2;
  const flow = useFlow();
  const canHear = useCan("SpeechRecognition");
  const sendRef = useRef<(t: string) => void>(() => {});
  const hear = useHear((t) => sendRef.current(t));
  const [ai, setAi] = useState<boolean | null>(null);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [replies, setReplies] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [step, setStep] = useState(0);
  const [typed, setTyped] = useState("");
  const [showJa, setShowJa] = useState<number | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const textOn = useContext(TextCtx);

  // AI と 話せるか(市の サーバーに 聞く)
  useEffect(() => {
    let off = false;
    fetch("/api/manabi/eigo")
      .then((r) => r.json())
      .then((j: { ai?: boolean }) => !off && setAi(!!j.ai))
      .catch(() => !off && setAi(false));
    return () => {
      off = true;
    };
  }, []);

  const begin = () => {
    setTurns([{ role: "you", text: s.free.open.en, ja: s.free.open.ja }]);
    setReplies(s.free.open.replies);
    setStep(0);
    setDone(false);
    sayEn(s.free.open.en);
  };

  useEffect(() => {
    box.current?.lastElementChild?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [turns]);

  const scripted = (now: Turn[]) => {
    const st = s.free.steps[step];
    if (st) {
      setTurns([...now, { role: "you", text: st.en, ja: st.ja }]);
      setReplies(st.replies);
      setStep(step + 1);
      sayEn(st.en);
    } else {
      setTurns([...now, { role: "you", text: s.free.end.en, ja: s.free.end.ja }]);
      setReplies([]);
      setDone(true);
      sayEn(s.free.end.en);
    }
  };

  const send = async (text: string) => {
    const t = text.trim();
    if (!t || busy || done) return;
    hear.reset();
    setTyped("");
    const now: Turn[] = [...turns, { role: "me", text: t }];
    setTurns(now);
    setReplies([]);
    if (ai) {
      setBusy(true);
      try {
        const r = await fetch("/api/manabi/eigo", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ scene: s.slug, turns: now.map(({ role, text: x }) => ({ role, text: x })) }),
        });
        if (!r.ok) throw new Error(String(r.status));
        const j = (await r.json()) as { say: string; ja: string; replies: string[]; done: boolean };
        setTurns([...now, { role: "you", text: j.say, ja: j.ja }]);
        setReplies(j.replies);
        setDone(j.done);
        sayEn(j.say);
      } catch {
        // AI に つながらない ときは 台本に きりかえて つづける
        setAi(false);
        scripted(now);
      } finally {
        setBusy(false);
      }
    } else scripted(now);
  };

  useEffect(() => {
    sendRef.current = (t: string) => void send(t);
  });


  return (
    <div className="eg-stage">
      <h2 className="mn-stage-h">はなそう</h2>
      <div className="eg-goal">
        <Illust name={s.partner.who} size={56} />
        <div>
          <p className="eg-goal-who">{s.partner.name}<small>{bun(s.partner.role)}</small></p>
          <p>{bun(s.goal)}</p>
        </div>
      </div>

      {turns.length === 0 ? (
        <div className="eg-start">
          <p className="eg-mode">{ai === null ? "…" : bun(ai ? (kids ? "AIの あいてと、じゆうに はなせるよ。" : "AIの相手{あいて}と、自由{じゆう}に話{はな}せるよ。") : kids ? "あいての ことばに こたえて いこう。" : "相手{あいて}の言葉{ことば}に答{こた}えていこう。")}</p>
          <button type="button" className="mx-btn eg-begin" onClick={begin} disabled={ai === null}>はじめる</button>
        </div>
      ) : (
        <>
          <div className="eg-chat" ref={box} aria-live="polite">
            {turns.map((t, i) => (
              <div key={i} className={`eg-line ${t.role}`}>
                <span className="eg-who">{t.role === "me" ? <TalkIcon id="hinopon" face="happy" size={44} /> : <Illust name={s.partner.who} size={44} />}</span>
                <div className="eg-bubble static">
                  <button type="button" className="eg-bubble-en" onClick={() => sayEn(t.text)} lang="en"><En text={t.text} /> <Spk size={16} /></button>
                  {t.role === "you" && (
                    <span className="eg-tools">
                      <button type="button" className="eg-slow" onClick={() => sayEn(t.text, true)} aria-label="ゆっくり きく"><Turtle /></button>
                      {t.ja && (showJa === i || !textOn ? <span className="eg-ja">{t.ja}</span> : <button type="button" className="eg-ja-btn" onClick={() => setShowJa(i)}>{kids ? "にほんごで みる" : "日本語で見る"}</button>)}
                    </span>
                  )}
                </div>
              </div>
            ))}
            {busy && <div className="eg-line you"><span className="eg-who"><Illust name={s.partner.who} size={44} /></span><div className="eg-bubble static eg-typing"><i /><i /><i /></div></div>}
          </div>

          {!done ? (
            <div className="eg-answer">
              {canHear && (
                <div className="eg-mic">
                  <button type="button" className={`eg-mic-btn ${hear.state === "on" ? "on" : ""}`} onClick={() => (hear.state === "on" ? hear.stop() : hear.start())} disabled={busy} aria-label={hear.state === "on" ? "とめる" : "マイクで いう"}>
                    <Mic size={34} />
                  </button>
                  <p className="eg-mic-say">{bun(hear.state === "on" ? (kids ? "きいて いるよ" : "聞{き}いているよ") : kids ? "おして、えいごで こたえよう" : "おして、英語{えいご}で答{こた}えよう")}</p>
                  {hear.state === "error" && <p className="eg-result again" role="status">{bun(kids ? "うまく きこえなかったよ。もう 一度{いちど} おすか、下{した}の ことばを えらぼう。" : "うまく聞{き}こえなかったよ。もう一度{いちど}おすか、下{した}の言葉{ことば}を選{えら}ぼう。")}</p>}
                </div>
              )}
              {replies.length > 0 && (
                <div className="eg-replies">
                  <p className="eg-replies-h">{bun(canHear ? (kids ? "こまったら、ことばを えらぼう" : "困{こま}ったら、言葉{ことば}を選{えら}ぼう") : kids ? "いいながら、ことばを えらぼう" : "言{い}いながら、言葉{ことば}を選{えら}ぼう")}</p>
                  {replies.map((r) => (
                    <button key={r} type="button" className="eg-reply" lang="en" onClick={() => void send(r)} disabled={busy}>{r}</button>
                  ))}
                </div>
              )}
              {!kids && ai && (
                <form className="eg-type" onSubmit={(e) => { e.preventDefault(); void send(typed); }}>
                  <input value={typed} onChange={(e) => setTyped(e.target.value)} maxLength={160} lang="en" placeholder="Type in English" aria-label="英語で書く" autoComplete="off" />
                  <button type="submit" className="mx-btn sm" disabled={busy || !typed.trim()}>送る</button>
                </form>
              )}
            </div>
          ) : (
            <div className="eg-result good eg-fin" role="status">
              <span className="eg-good-who"><Burst /><CheerAnim size={72} /></span>
              <p>{bun(kids ? "さいごまで はなせたね!" : "最後{さいご}まで話{はな}せたね!")}</p>
              <button type="button" className="mx-btn ghost sm" onClick={begin}>もう いちど はなす</button>
            </div>
          )}
        </>
      )}

      <div className="mn-pager">
        <button type="button" className="mx-btn ghost mn-pager-back" onClick={flow.back}>もどる</button>
        <button type="button" className={`mx-btn mn-pager-next ${done ? "ready" : "wait"}`} onClick={flow.next}>つぎへ</button>
      </div>
    </div>
  );
}

/** 英語の 文字を 出す・かくす(1・2年の 場面は はじめ かくす) */
export function EigoText({ s, children }: { s: EigoScene; children: React.ReactNode }) {
  const [show, setShow] = useState(s.meyasu >= 3);
  return (
    <TextCtx.Provider value={show}>
      <NoVoiceNote />
      <div className="eg-textsw">
        <button type="button" className={`eg-sw ${show ? "on" : ""}`} onClick={() => setShow(!show)} aria-pressed={show}>
          <span className="eg-sw-dot" aria-hidden="true" />
          えいごの もじを だす
        </button>
      </div>
      {children}
    </TextCtx.Provider>
  );
}
