// ひのぽんの活動アイコン(絵文字の代わり)。ひのぽんファミリーと同じ描き方:
// 48マスの方眼、まるい形、黒を使わない色トレス(線は面の色を深くした色)、細めの線。

export type ActivityIconId = "event" | "iju" | "gakko" | "sns" | "furusato" | "kankyo";

const W = 1.5; // 線のはば(キャラクターの線とそろえる)
const ln = (c: string) => ({ stroke: c, strokeWidth: W, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });

const ICONS: Record<ActivityIconId, () => React.ReactNode> = {
  // イベント: しまもようのテントと旗
  event: () => (
    <>
      <path d="M24 6V12" {...ln("#a2581c")} />
      <path d="M24 6.4L31 8.6L24 10.8Z" fill="#5aa83a" {...ln("#3e7a2a")} />
      <path d="M24 12L8 27H40Z" fill="#fff3df" {...ln("#a2581c")} />
      <path d="M24 12L14.4 27H19.6ZM24 12L28.4 27H33.6Z" fill="#ff8a6a" />
      <path d="M24 12L8 27H40Z" fill="none" {...ln("#a2581c")} />
      <path d="M10 27H38V41H10Z" fill="#fff3df" {...ln("#a2581c")} />
      <path d="M10 27Q13.5 31 17 27Q20.5 31 24 27Q27.5 31 31 27Q34.5 31 38 27" fill="#f6a532" {...ln("#a2581c")} />
      <path d="M20.4 41V35.4Q24 31.6 27.6 35.4V41Z" fill="#c9673f" {...ln("#a2581c")} />
    </>
  ),
  // 移住: 赤い屋根の家と、びわの木
  iju: () => (
    <>
      <path d="M36.4 41V30" {...ln("#7a4a26")} />
      <circle cx="36.4" cy="24.6" r="7" fill="#7cc35a" {...ln("#3e7a2a")} />
      <circle cx="34.2" cy="24.4" r="1.6" fill="#f6a532" />
      <circle cx="38.6" cy="26.4" r="1.6" fill="#f6a532" />
      <circle cx="37" cy="21.8" r="1.4" fill="#f6a532" />
      <path d="M9 23.4V41H29V23.4" fill="#fff3df" {...ln("#a2581c")} />
      <path d="M5.6 25L19 13L32.4 25" fill="none" {...ln("#a2581c")} />
      <path d="M6.6 24.2L19 13.2L31.4 24.2L29 24.4L19 15.6L9 24.4Z" fill="#e8674a" {...ln("#a2581c")} />
      <path d="M16 41V32.6Q19 30.6 22 32.6V41Z" fill="#c9673f" {...ln("#a2581c")} />
      <path d="M11.6 28H14.6V31H11.6Z" fill="#bfe6ff" {...ln("#a2581c")} />
      <path d="M4 41H44" {...ln("#7a4a26")} />
    </>
  ),
  // 学校訪問: 時計のある校舎
  gakko: () => (
    <>
      <path d="M6 41V22H42V41" fill="#fff3df" {...ln("#a2581c")} />
      <path d="M16 22V13L24 7L32 13V22" fill="#fff3df" {...ln("#a2581c")} />
      <path d="M15 13.6L24 6.6L33 13.6" fill="none" stroke="#e8674a" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="24" cy="15.4" r="3.6" fill="#fff" {...ln("#a2581c")} />
      <path d="M24 13.4V15.4L25.4 16.4" fill="none" stroke="#a2581c" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M9.6 26.4H13.6V30.4H9.6ZM9.6 33.4H13.6V37.4H9.6ZM34.4 26.4H38.4V30.4H34.4ZM34.4 33.4H38.4V37.4H34.4Z" fill="#bfe6ff" {...ln("#a2581c")} />
      <path d="M19.4 41V29.6H28.6V41" fill="#6b9bd8" {...ln("#2f5c8f")} />
      <path d="M24 29.6V41" {...ln("#2f5c8f")} />
      <path d="M4 41H44" {...ln("#7a4a26")} />
    </>
  ),
  // SNS発信: まるいカメラ
  sns: () => (
    <>
      <path d="M16.4 14.4L18.6 10.4H29.4L31.6 14.4" fill="#8e9bb0" {...ln("#56637c")} />
      <rect x="6" y="14.4" width="36" height="24" rx="6" fill="#f6a532" {...ln("#a2581c")} />
      <path d="M6 21H42" {...ln("#a2581c")} />
      <circle cx="24" cy="26.6" r="8.4" fill="#fff3df" {...ln("#a2581c")} />
      <circle cx="24" cy="26.6" r="5.2" fill="#56637c" {...ln("#3d4658")} />
      <circle cx="22.2" cy="24.8" r="1.6" fill="#fff" />
      <circle cx="36.4" cy="17.8" r="1.6" fill="#fff3df" />
      <path d="M38.6 6.4L39.4 8.6L41.6 9.4L39.4 10.2L38.6 12.4L37.8 10.2L35.6 9.4L37.8 8.6Z" fill="#ffd23f" stroke="#c9952a" strokeWidth="0.9" strokeLinejoin="round" />
    </>
  ),
  // ふるさと納税: ぽんなわびわの入った贈りもの箱
  furusato: () => (
    <>
      <circle cx="18.6" cy="14.4" r="5" fill="#f6a532" {...ln("#a2581c")} />
      <circle cx="28.6" cy="14.4" r="5" fill="#f6a532" {...ln("#a2581c")} />
      <path d="M18.6 9.4V7.6M28.6 9.4V7.6" {...ln("#7a4a26")} />
      <path d="M28.6 8.2Q31.6 5.4 34.2 7.6Q31.4 10 28.6 8.2Z" fill="#5aa83a" {...ln("#3e7a2a")} />
      <path d="M8 19.4H40V25H8Z" fill="#ff8a6a" {...ln("#b5503a")} />
      <path d="M10 25H38V41H10Z" fill="#ffb59e" {...ln("#b5503a")} />
      <path d="M21 19.4H27V41H21Z" fill="#5aa83a" {...ln("#3e7a2a")} />
    </>
  ),
  // 環境活動: 手のひらで そだつ ふたば
  kankyo: () => (
    <>
      <path d="M24 30V19" {...ln("#2f7d58")} />
      <path d="M24 21.4C23 14.6 16.4 11.6 10.6 13.6C11.8 19.8 18 23.4 24 21.4Z" fill="#7cc35a" {...ln("#2f7d58")} />
      <path d="M24 19C25.6 11.4 32.6 8.2 38.6 10.6C37 17.6 30.4 21 24 19Z" fill="#9bde6e" {...ln("#2f7d58")} />
      <path d="M16.6 17.2Q19.8 18.6 22.4 20.2M31.4 14.4Q28 16.4 25.4 18" fill="none" stroke="#2f7d58" strokeWidth="1" strokeLinecap="round" />
      <path d="M6 31.6Q10.6 29 15.4 31.6L22 33.4Q24.6 34.4 23.6 36.4Q22.8 37.6 20.6 37L15.6 36M6 31.6V41.4H18L33 37.2Q41.4 34.6 42.6 30.6Q42.8 28.8 40.6 29.2L30.6 32.8" fill="#ffe0c2" {...ln("#a2581c")} />
    </>
  ),
};

export const ACTIVITY_ICON_NAMES: Record<ActivityIconId, string> = {
  event: "イベント", iju: "移住", gakko: "学校", sns: "カメラ", furusato: "贈りもの", kankyo: "ふたば",
};

export default function ActivityIcon({ id, size = 44 }: { id: ActivityIconId; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true" focusable="false">
      {ICONS[id]()}
    </svg>
  );
}
