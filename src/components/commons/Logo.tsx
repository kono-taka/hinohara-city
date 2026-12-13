// ひのはらコモンズのロゴ。日野原の「朝日がのぼる原っぱ」を、角の丸い四角の中に描く。
// 朝日は表示されたときに、少し弾んでのぼる（動きを減らす設定では動かない）。
import Link from "next/link";

export function LogoMark({ size = 34, title, id = "a" }: { size?: number; title?: string; id?: string }) {
  const clip = `cm-mark-clip-${id}`;
  const sky = `cm-mark-sky-${id}`;
  return (
    <svg className="cm-brand__mark" width={size} height={size} viewBox="0 0 40 40" role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <defs>
        <clipPath id={clip}><rect width="40" height="40" rx="11" /></clipPath>
        <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1f8a72" />
          <stop offset="1" stopColor="#11594a" />
        </linearGradient>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <rect width="40" height="40" fill={`url(#${sky})`} />
        <circle className="cm-mark-sun" cx="20" cy="18" r="7" fill="#f4a62a" />
        <path d="M-2 29c7-6 14-6 21-2s14 3 23-2v17H-2z" fill="#8bcbb7" />
        <path d="M-2 33c8-3 15-2 22 0s14 1 22-2v11H-2z" fill="#dcf0e8" />
      </g>
    </svg>
  );
}

export default function Brand({ href = "/commons", id = "head" }: { href?: string; id?: string }) {
  return (
    <Link href={href} className="cm-brand" aria-label="ひのはらコモンズ トップ">
      <LogoMark id={id} />
      <span className="cm-brand__text">
        <span className="cm-brand__name">ひのはらコモンズ</span>
        <span className="cm-brand__sub">HINOHARA COMMONS</span>
      </span>
    </Link>
  );
}
