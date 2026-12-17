/*
 * まなびの 効果音(12/17 たか「子どもが好みそうな効果音・アニメーションと、大人にも通用する洗練さ」)。
 * 音は 端末の 中で つくる(Web Audio、ファイルも 通信も なし)。短く・小さく・やわらかい 音だけ。
 * メニューで けせる(localStorage「manabi:oto」= "off")。
 */
export type Oto = "tap" | "next" | "ok" | "ng" | "goal";

const KEY = "manabi:oto";
let ctx: AudioContext | null = null;

export function otoOn(): boolean {
  try {
    return window.localStorage.getItem(KEY) !== "off";
  } catch {
    return true;
  }
}

export function setOto(on: boolean) {
  try {
    window.localStorage.setItem(KEY, on ? "on" : "off");
    window.dispatchEvent(new Event(KEY));
  } catch {
    /* けせなくても 学習は つづけられる */
  }
}

function note(a: AudioContext, freq: number, at: number, dur: number, vol: number, type: OscillatorType = "sine", slide = 0) {
  const t = a.currentTime + at;
  const o = a.createOscillator();
  const g = a.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(freq * slide, t + dur);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
  o.connect(g).connect(a.destination);
  o.start(t);
  o.stop(t + dur + 0.03);
}

export function oto(kind: Oto) {
  if (typeof window === "undefined" || !otoOn()) return;
  try {
    if (!ctx) ctx = new AudioContext();
    if (ctx.state === "suspended") void ctx.resume();
    const a = ctx;
    switch (kind) {
      case "tap": // ぽっ(水の しずく)
        note(a, 880, 0, 0.07, 0.05, "sine", 1.5);
        break;
      case "next": // ぽん↑
        note(a, 660, 0, 0.09, 0.06, "sine", 1.35);
        note(a, 990, 0.06, 0.1, 0.04, "sine");
        break;
      case "ok": // ぴんぽん(ド・ミ・ソ を すばやく)
        note(a, 1047, 0, 0.16, 0.07, "triangle");
        note(a, 1319, 0.08, 0.16, 0.07, "triangle");
        note(a, 1568, 0.16, 0.28, 0.07, "triangle");
        break;
      case "ng": // ぽよん(ひくく やさしく。責めない 音)
        note(a, 392, 0, 0.18, 0.06, "sine", 0.8);
        break;
      case "goal": // ファンファーレ(みじかく)
        [1047, 1319, 1568, 2093].forEach((f, i) => note(a, f, i * 0.09, 0.3, 0.06, "triangle"));
        note(a, 2093, 0.4, 0.5, 0.05, "sine");
        break;
    }
  } catch {
    /* 音が 出せない 端末でも そのまま */
  }
}
