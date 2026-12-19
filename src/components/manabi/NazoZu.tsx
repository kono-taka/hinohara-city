import { bun } from "./bun";
import type { NazoZu as Zu } from "@/lib/manabi/types";
import Figure from "./Figure";
import Flash from "./Flash";

/** なぞの 絵。文で 説明しない ぶん、絵だけで「何が どう なったか」が わかるように かく(設計案 4.11) */
export default function NazoZu({ zu, imi, done }: { zu: Zu; imi: string; /** こたえが 出たら ぱっと見の ふたを とる */ done?: boolean }) {
  if (zu.k === "sara") {
    const n = zu.n + 1;
    const gap = 64;
    const w = n * gap;
    const apples = (cx: number, faint: boolean) =>
      (zu.per >= 4 ? [[-11, 46], [3, 46], [-7, 34], [7, 34]] : [[-10, 46], [4, 46], [-3, 34]]).slice(0, Math.min(zu.per, 4)).map(([dx, y], i) => <circle key={i} cx={cx + dx} cy={y} r={7} fill="#f2574a" opacity={faint ? 1 : 1} />);
    return (
      <svg className="nz-zu" viewBox={`0 0 ${w} 112`} role="img" aria-label={imi}>
        {Array.from({ length: n }, (_, i) => {
          const cx = 32 + i * gap;
          const plus = i === zu.n;
          return (
            <g key={i}>
              <ellipse cx={cx} cy={52} rx={28} ry={13} fill={plus ? "#e8f0fe" : "#eef1f5"} stroke={plus ? "#2f7cf6" : "none"} strokeWidth={2} />
              {apples(cx, plus)}
            </g>
          );
        })}
        <path d={`M8 76 v8 h${zu.n * gap - 16} v-8`} fill="none" stroke="#9aa1ad" strokeWidth={2} />
        <text x={(zu.n * gap) / 2} y={106} textAnchor="middle" fontSize={22} fontWeight={700} fill="#1f2430">{zu.total}</text>
        <text x={32 + zu.n * gap} y={20} textAnchor="middle" fontSize={16} fontWeight={700} fill="#1d5fd0">+1</text>
        <text x={32 + zu.n * gap} y={106} textAnchor="middle" fontSize={24} fontWeight={700} fill="#1d5fd0">?</text>
      </svg>
    );
  }
  if (zu.k === "fig") return (
    <div className="nz-fig" role="img" aria-label={imi}>
      <Flash on={!!zu.flash} done={done}><Figure fig={zu.fig} /></Flash>
      {zu.note && <p className="nz-note">{bun(zu.note)}</p>}
    </div>
  );
  if (zu.k === "figs") return (
    <div className="nz-fig" role="img" aria-label={imi}>
      <div className="nz-figs">{zu.figs.map((f, i) => <Figure key={i} fig={f} />)}</div>
      {zu.note && <p className="nz-note">{bun(zu.note)}</p>}
    </div>
  );
  if (zu.k === "shiki") return <p className="nz-shiki-zu" role="img" aria-label={imi}>{zu.text}</p>;
  return null;
}
