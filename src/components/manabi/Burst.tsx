/*
 * せいかいの ときの きらきら。輪がひろがり、12この かけら(まる・ほし・ほそながい かみふぶき)が
 * ぽんっと ふくらんで まわりに とびちり、ふわっと おちて きえる(動きを減らす設定では出ない)
 */
const COLORS = ["#ffd23f", "#3a5bff", "#ff5a4e", "#14b8a6", "#8b5cf6", "#ff9f1c", "#ec4899", "#16a34a", "#ffd23f", "#3a5bff", "#ff5a4e", "#14b8a6"];

export default function Burst() {
  return (
    <span className="mx-burst" aria-hidden="true">
      {COLORS.map((c, i) => {
        const a = (i / COLORS.length) * Math.PI * 2 + 0.2;
        const d = 40 + (i % 3) * 14;
        const shape = i % 3; /* 0 まる / 1 ほし / 2 かみふぶき */
        return (
          <i
            key={i}
            className={shape === 1 ? "star" : undefined}
            style={{
              background: c,
              width: shape === 2 ? 5 : shape === 1 ? 15 : 10,
              height: shape === 2 ? 14 : shape === 1 ? 15 : 10,
              borderRadius: shape === 0 ? "50%" : shape === 2 ? 3 : 0,
              animationDelay: `${(i % 4) * 20}ms`,
              ["--dx" as string]: `${Math.round(Math.cos(a) * d)}px`,
              ["--dy" as string]: `${Math.round(Math.sin(a) * d)}px`,
              ["--r" as string]: `${(i % 2 ? 1 : -1) * (120 + i * 15)}deg`,
            }}
          />
        );
      })}
    </span>
  );
}
