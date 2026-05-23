import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "李嘉悦 | 个人简历网站",
  description:
    "中国人民大学商学院 MPAcc，商业分析、战略行研、财务分析与 AI 工作流提效方向个人简历网站。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
