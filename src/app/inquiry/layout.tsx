import type { Metadata } from "next";

export const metadata: Metadata = { title: "お問い合わせ" };

export default function InquiryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
