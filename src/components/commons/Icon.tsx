// ひのはらコモンズの専用アイコン（24pxの格子、線の太さ1.75、角は丸）
// 絵文字は使わず、すべてここのアイコンで表す。見本: /commons/design
import type { SVGProps } from "react";

const PATHS = {
  invoice: (
    <>
      <path d="M7 3h7l5 5v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
      <path d="M14 3v5h5" />
      <path d="M9.5 11l2.5 3 2.5-3M12 14v5M10 15.5h4M10 17.5h4" />
    </>
  ),
  wallet: (
    <>
      <path d="M17 8V6a1 1 0 0 0-1-1H6.5A2.5 2.5 0 0 0 4 7.5" />
      <path d="M4 7.5V17a2 2 0 0 0 2 2h13a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1H6.5A2.5 2.5 0 0 1 4 7.5z" />
      <path d="M16 13.5h.01" strokeWidth={2.6} />
    </>
  ),
  growth: (
    <>
      <path d="M4 19h16" />
      <path d="M5 15l4.5-4.5 3.5 3L19 7" />
      <path d="M15 7h4v4" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="10.5" width="14" height="10" rx="2.5" />
      <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
      <path d="M12 14.5v2" />
    </>
  ),
  tag: (
    <>
      <path d="M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.3 7.3a1 1 0 0 1-1.4 0z" />
      <path d="M8 8h.01" strokeWidth={2.6} />
    </>
  ),
  bolt: <path d="M13 3L5 13.5h6L10.5 21 19 10.5h-6z" />,
  shield: (
    <>
      <path d="M12 3l7 3v5.5c0 4.4-2.9 7.9-7 9.5-4.1-1.6-7-5.1-7-9.5V6z" />
      <path d="M9 12l2 2 4-4.2" />
    </>
  ),
  hall: (
    <>
      <path d="M3 20.5h18" />
      <path d="M3.5 9.5L12 4l8.5 5.5" />
      <path d="M6 10v10.5M18 10v10.5M10 20.5v-5h4v5" />
    </>
  ),
  people: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3.5 19.5c.4-3.2 2.7-5.3 5.5-5.3s5.1 2.1 5.5 5.3" />
      <path d="M15.5 5a3 3 0 0 1 0 6M17 14.4c2 .6 3.3 2.4 3.6 5.1" />
    </>
  ),
  device: (
    <>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
      <path d="M10.5 18.5h3" />
    </>
  ),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  external: (
    <>
      <path d="M14 4h6v6M20 4l-8.5 8.5" />
      <path d="M18 14v4.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10" />
    </>
  ),
  print: (
    <>
      <path d="M7 8.5V3.5h10v5" />
      <rect x="3.5" y="8.5" width="17" height="8" rx="2" />
      <path d="M7 14h10v6.5H7z" />
    </>
  ),
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  plus: <path d="M12 5v14M5 12h14" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  info: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 11v5.5M12 7.8h.01" />
    </>
  ),
  reset: (
    <>
      <path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4.5 9" />
      <path d="M4.5 4.5V9H9" />
    </>
  ),
  sparkle: <path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9-1.9 5.1-1.9-5.1L5 10.5l5.1-1.9zM18.5 16l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z" />,
  book: (
    <>
      <path d="M12 6.5C10.5 5 8.3 4.5 4.5 4.5v14c3.8 0 6 .5 7.5 2 1.5-1.5 3.7-2 7.5-2v-14c-3.8 0-6 .5-7.5 2z" />
      <path d="M12 6.5v14" />
    </>
  ),
  chat: (
    <>
      <path d="M5 5h14a1.5 1.5 0 0 1 1.5 1.5v8.5a1.5 1.5 0 0 1-1.5 1.5h-7l-4.5 3.5V16.5H5A1.5 1.5 0 0 1 3.5 15V6.5A1.5 1.5 0 0 1 5 5z" />
      <path d="M8 10.5h8M8 13h5" />
    </>
  ),
  layers: (
    <>
      <path d="M12 3.5l8.5 4.5-8.5 4.5L3.5 8z" />
      <path d="M3.5 12l8.5 4.5 8.5-4.5M3.5 16l8.5 4.5 8.5-4.5" />
    </>
  ),
  gauge: (
    <>
      <path d="M4 16a8 8 0 1 1 16 0" />
      <path d="M12 16l4-5" />
      <path d="M3.5 19.5h17" />
    </>
  ),
  coin: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M9.5 8l2.5 3.2L14.5 8M12 11.2V16.5M10 12.5h4M10 14.5h4" />
    </>
  ),
  photo: (
    <>
      <rect x="3.5" y="5" width="17" height="14" rx="2.5" />
      <circle cx="9" cy="10" r="1.6" />
      <path d="M4 17l4.5-4.5 3.5 3.5 2.5-2.5L20 18" />
    </>
  ),
  download: (
    <>
      <path d="M12 4v11M7.5 10.5 12 15l4.5-4.5" />
      <path d="M5 19.5h14" />
    </>
  ),
  qr: (
    <>
      <rect x="4" y="4" width="6" height="6" rx="1.2" />
      <rect x="14" y="4" width="6" height="6" rx="1.2" />
      <rect x="4" y="14" width="6" height="6" rx="1.2" />
      <path d="M14 14h2.5v2.5H14zM17.5 17.5H20V20h-2.5zM14 20h1M20 14v1" />
    </>
  ),
  convert: (
    <>
      <path d="M5 9h12.5M14 5.5 17.5 9 14 12.5" />
      <path d="M19 15H6.5M10 11.5 6.5 15l3.5 3.5" />
    </>
  ),
  pdf: (
    <>
      <path d="M6.5 3.5h7.5l4.5 4.5v11a1.5 1.5 0 0 1-1.5 1.5h-10.5a1.5 1.5 0 0 1-1.5-1.5v-14a1.5 1.5 0 0 1 1.5-1.5z" />
      <path d="M13.5 3.5V8h4.5M8.5 13h7M8.5 16.5h5" />
    </>
  ),
  crop: (
    <>
      <path d="M7 3.5V17h13.5" />
      <path d="M3.5 7H17v13.5" />
    </>
  ),
  eraser: (
    <>
      <path d="M14.5 4.5l5 5-8.5 8.5H6.5l-2-2a1.5 1.5 0 0 1 0-2.1z" />
      <path d="M9.5 9.5l5 5M11 19.5h8.5" />
    </>
  ),
  gift: (
    <>
      <rect x="4" y="9" width="16" height="4" rx="1" />
      <path d="M5.5 13v6.5a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V13M12 9v11.5" />
      <path d="M12 9C10.4 5.8 7 5.4 7 7.3S10 9 12 9zM12 9c1.6-3.2 5-3.6 5-1.7S14 9 12 9z" />
    </>
  ),
  home: (
    <>
      <path d="M3.5 11L12 4l8.5 7" />
      <path d="M6 9.5v10a1 1 0 0 0 1 1h3.5V15h3v5.5H17a1 1 0 0 0 1-1v-10" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3.5" y="7.5" width="17" height="12" rx="2" />
      <path d="M9 7.5V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v1.5M3.5 12.5h17" />
    </>
  ),
  eye: (
    <>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
} as const;

export type IconName = keyof typeof PATHS;
export const ICON_NAMES = Object.keys(PATHS) as IconName[];

export default function Icon({ name, className, ...rest }: { name: IconName } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true" focusable="false" className={className ? `cm-icon ${className}` : "cm-icon"} {...rest}
    >
      {PATHS[name]}
    </svg>
  );
}
