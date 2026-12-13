"use client";
// 万円以外の数（%・年・円）を入れる欄。全角数字も読む
export function parseNum(input: string): number {
  const s = (input ?? "")
    .replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
    .replace(/[．]/g, ".")
    .replace(/[,，\s%％年円]/g, "");
  if (!/^\d+(\.\d+)?$/.test(s)) return 0;
  return Number(s);
}

export function NumField({ label, note, value, onChange, unit, placeholder = "0" }: {
  label: string; note?: string; value: string; onChange: (v: string) => void; unit: string; placeholder?: string;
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
