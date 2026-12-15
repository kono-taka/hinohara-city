"use client";
import { useEffect, useState } from "react";
import { isNoticeActive } from "@/lib/notice-period";

/**
 * トップページ上部の「お知らせ」帯。掲載終了日（until）を過ぎると自動で隠れる。
 * 期限切れの案内を、公開し直さなくても出し続けないための仕組み。
 */
export default function TimedNotice({
  until, href, children,
}: { until: string; href: string; children: React.ReactNode }) {
  const [active, setActive] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- 端末だけで分かる値(日付・保存した設定・URL)を、読み込みのあとに反映する
  useEffect(() => { setActive(isNoticeActive(until)); }, [until]);
  if (!active) return null;
  return (
    <div className="notice-bar">
      <span className="notice-label">お知らせ</span>
      <a href={href}>{children}</a>
    </div>
  );
}
