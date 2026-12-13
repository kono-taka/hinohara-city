"use client";
// ツールで共通に使う入力部品（万円の入力・人数の増減・はい/いいえ）と、端末への保存
import { useEffect, useState } from "react";
import Icon from "@/components/commons/Icon";

/** 入力をこの端末のブラウザだけに保存する（市には送らない）。読み込みは表示のあとで一度だけ */
export function useStored<T>(key: string, initial: T): [T, (v: T | ((p: T) => T)) => void, boolean] {
  const [value, setValue] = useState<T>(initial);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (raw) setValue({ ...initial, ...JSON.parse(raw) });
    } catch {
      // 読めないときは初めの値のまま
    }
    setLoaded(true);
    // 初めの値は最初の1回だけ使う
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  useEffect(() => {
    if (!loaded) return;
    try { window.localStorage.setItem(key, JSON.stringify(value)); } catch { /* 保存できなくても計算は続けられる */ }
  }, [key, value, loaded]);
  return [value, setValue, loaded];
}

export function ManField({ label, note, value, onChange, placeholder = "0", unit = "万円" }: {
  label: string; note?: string; value: string; onChange: (v: string) => void; placeholder?: string; unit?: string;
}) {
  return (
    <label className="cm-field">
      <span className="cm-field__label">{label}</span>
      <span className="cm-input-wrap">
        <input className="cm-input cm-input--num" inputMode="decimal" value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
        <span className="cm-input-wrap__unit">{unit}</span>
      </span>
      {note !== undefined && <span className="cm-field__note">{note}</span>}
    </label>
  );
}

export function Stepper({ label, value, onChange, min = 0, max = 10, note }: {
  label: string; value: number; onChange: (v: number) => void; min?: number; max?: number; note?: string;
}) {
  return (
    <div className="cm-field">
      <span className="cm-field__label">{label}</span>
      <div className="cm-stepper" role="group" aria-label={label}>
        <button type="button" className="cm-stepper__btn" aria-label="1人へらす" disabled={value <= min} onClick={() => onChange(Math.max(min, value - 1))}>
          <svg viewBox="0 0 24 24" className="cm-icon" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true"><path d="M6 12h12" /></svg>
        </button>
        <output key={value} className="cm-stepper__value cm-tick" aria-live="polite">{value}<small>人</small></output>
        <button type="button" className="cm-stepper__btn" aria-label="1人ふやす" disabled={value >= max} onClick={() => onChange(Math.min(max, value + 1))}>
          <Icon name="plus" />
        </button>
      </div>
      {note && <span className="cm-field__note">{note}</span>}
    </div>
  );
}

export function Choice<T extends string>({ label, value, options, onChange }: {
  label: string; value: T; options: [T, string][]; onChange: (v: T) => void;
}) {
  return (
    <div className="cm-field">
      <span className="cm-field__label">{label}</span>
      <div className="cm-choice" role="radiogroup" aria-label={label}>
        {options.map(([k, text]) => (
          <button key={k} type="button" role="radio" aria-checked={value === k} className="cm-choice__opt" onClick={() => onChange(k)}>{text}</button>
        ))}
      </div>
    </div>
  );
}

/** 金額を「393万1,000円」のように読みやすく */
export function man(n: number): string {
  const sign = n < 0 ? "−" : "";
  const a = Math.abs(Math.round(n));
  if (a < 10_000) return `${sign}${a.toLocaleString("ja-JP")}円`;
  const m = Math.floor(a / 10_000);
  const r = a % 10_000;
  return `${sign}${m.toLocaleString("ja-JP")}万${r ? r.toLocaleString("ja-JP") : ""}円`;
}

export const yen = (n: number) => `${Math.round(n).toLocaleString("ja-JP")}円`;
