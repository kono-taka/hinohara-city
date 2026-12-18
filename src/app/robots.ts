import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // /_next/ は ふさがない。CSS・JS・画像(/_next/image)が 読めないと、
        // Google が ページを 正しく 描けず、画像も 検索に 出ない。
        disallow: ["/api/"],
      },
    ],
    sitemap: "https://hinohara.city/sitemap.xml",
    host: "https://hinohara.city",
  };
}
