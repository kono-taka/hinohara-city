import type { NextConfig } from "next";
import { CLOSED } from "./src/lib/manabi/taiken";
import { MATOME, MATOME_RENAME, matomeCourse } from "./src/lib/manabi/matome";
import { COURSE_REDIRECTS } from "./src/lib/manabi/michi-road";

const securityHeaders = [
  { key: "X-Content-Type-Options",      value: "nosniff" },
  { key: "X-Frame-Options",             value: "SAMEORIGIN" },
  { key: "X-XSS-Protection",           value: "1; mode=block" },
  { key: "Referrer-Policy",             value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy",          value: "camera=(), microphone=(), geolocation=()" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  // public/ の写真・音源(約480MB)は CDN からそのまま配るので、サーバーの関数には入れない。
  // ビルドのときに「ファイルがあるか」を調べる所(src/lib/public-file.ts など)があると、
  // public/ が丸ごと関数に入り、Vercel の関数の大きさの上限(250MB)をこえて公開が止まる(2026-12-21)。
  // 点検: npm run check:trace(ビルドのあとに自動)
  outputFileTracingExcludes: {
    "/*": ["public/**/*"],
  },
  // まなびの ページの 切りかわり(src/components/manabi/PageMove.tsx)
  experimental: { viewTransition: true },
  images: {
    // 写真の教材は 90 で出す(75 だと ぼやける。たか 12/14)
    qualities: [75, 90],
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  // 市の無料ツールは特設サイト「ひのはらコモンズ」（/commons）に移した。前のURLからも開けるように転送する
  async redirects() {
    return [
      { source: "/tools", destination: "/commons", permanent: true },
      { source: "/tools/:slug", destination: "/commons/:slug", permanent: true },
      // 防災のページは「くらし」の下に1つ
      { source: "/bousai", destination: "/kurashi/bousai", permanent: true },
      { source: "/kenko/kenshin", destination: "/kenko/yobosesshu", permanent: true },
      // コモンズのカテゴリーを8つから2つにまとめた(2026-12-13)。前のカテゴリーのURLは、まとめた先へ
      ...[["mitoshi", "okane"], ["zeikin", "okane"], ["kazoku", "okane"], ["sumai", "okane"], ["shisan", "okane"], ["shigoto", "shorui"]]
        .map(([from, to]) => ({ source: `/commons/category/${from}`, destination: `/commons/category/${to}`, permanent: true })),
      // 公開中のツールがまだないカテゴリーは、入口へ
      { source: "/commons/category/anshin", destination: "/commons#tools", permanent: false },
      // まなび おかねは 学年で 区切らない 道すじに した(2026-12)
      { source: "/manabi/okane3", destination: "/manabi/okane", permanent: true },
      { source: "/manabi/okane3/:unit", destination: "/manabi/okane/:unit", permanent: true },
      // まなび: 体験で 学ぶ 単元を 閉じた(2026-12-14)。前の URL は 教科の ページへ(また 開く かもしれないので 一時的な 転送)
      ...Object.entries(CLOSED).flatMap(([course, units]) =>
        units.map((u) => ({ source: `/manabi/${course}/${u}`, destination: `/manabi/${matomeCourse(course)}`, permanent: false })),
      ),
      // まなび: 学年の 教科の もくじは 学年またぎの みちに なった(2026-12-19 サイトマップ)。もくじの URL は みちの その学年の ところへ
      ...COURSE_REDIRECTS.map(({ course, to }) => ({ source: `/manabi/${course}`, destination: to, permanent: false })),
      { source: "/manabi/doutoku", destination: "/manabi/michi/doutoku", permanent: false },
      // まなび じょうほう: やり方(検索の 言葉の 選び方)の 単元と、コミュニケーションの 単元を 外した(2026-12-20 たか)。前の URL は じょうほうの みちへ
      ...["kensaku-kotoba", "kotoba-wo-kaeru", "moji-dake"].map((u) => ({ source: `/manabi/joho/${u}`, destination: "/manabi/joho", permanent: false })),
      // まなび: 単元の 少ない 教科を まとめた(2026-12-18、matome.ts)。元の 教科の URL は まとめた 先へ(名前を かえた 単元は 先に)
      ...Object.entries(MATOME_RENAME).map(([id, to]) => ({ source: `/manabi/${id}`, destination: `/manabi/${matomeCourse(id.split("/")[0])}/${to}`, permanent: true })),
      ...MATOME.flatMap((m) =>
        m.from.filter((c) => c !== m.into).flatMap((c) => [
          { source: `/manabi/${c}`, destination: `/manabi/${m.into}`, permanent: true },
          { source: `/manabi/${c}/:unit`, destination: `/manabi/${m.into}/:unit`, permanent: true },
        ]),
      ),
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      {
        // まなび「えいごで はなそう」だけ、マイク(声に出す練習)を使えるようにする。ほかのページは使わない
        source: "/manabi/eigo/:path*",
        headers: [{ key: "Permissions-Policy", value: "camera=(), microphone=(self), geolocation=()" }],
      },
      {
        // 背景を消すAIモデル（約46MB）。名前を変えない限り中身は変わらないので、長く使い回してもらう
        source: "/commons/models/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
