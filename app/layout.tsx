import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JSEF | 日本学生エンジニア連盟",
  description:
    "日本学生エンジニア連盟（JSEF）は、世界学生エンジニア連盟（GSEF）の日本地域連盟です。年齢や肩書きを越え、日本の学生エンジニアが世界とつながる場所。OSS開発・ハッカソン・技術交流を推進します。",
  openGraph: {
    title: "JSEF | 日本学生エンジニア連盟",
    description:
      "GSEF 日本地域連盟。学生主体の技術連盟。OSS開発・ハッカソン・技術交流を推進。",
    type: "website",
    locale: "ja_JP",
    siteName: "JSEF",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
