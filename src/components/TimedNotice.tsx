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
  useEffect(() => { setActive(isNoticeActive(until)); }, [until]);
  if (!active) return null;
  return (
    <div className="notice-bar">
      <span className="notice-label">お知らせ</span>
      <a href={href}>{children}</a>
    </div>
  );
}
