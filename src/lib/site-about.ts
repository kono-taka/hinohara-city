// 「日野原市は架空のまち」と運営者を、どのサイト(市サイト・コモンズ・まなび・ひのぽん)でも同じ言い方で示すための文。
// 12/16 たか決定: 本文の物語(市の行政として話す書き方)はそのまま、フッターと「このサイトについて」で正直に明かす。
import { ADVISOR } from "@/lib/advisor";

export const SITE_ABOUT = {
  path: "/about",
  operator: ADVISOR.name,
  operatorUrl: ADVISOR.url,
  // フッターに置く1文
  short: `日野原市は架空のまちです。このサイトは ${ADVISOR.name} が運営しています。ツールと教材は実際にお使いいただけます。`,
} as const;
