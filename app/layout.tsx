import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GSEF | Global Student Engineers Federation",
  description:
    "Global Student Engineers Federation (GSEF) is the world headquarters of the student engineers federation. Its first official regional chapter is JSEF (Japan Student Engineers Federation / https://jsef.ryopc.org). Connecting student engineers worldwide through OSS development, hackathons, and technical exchange.",
  icons: { icon: [{ url: "/icon.jpg" }], apple: [{ url: "/icon.jpg" }] },
  openGraph: {
    title: "GSEF | Global Student Engineers Federation",
    description:
      "GSEF Global Headquarters. Student-led engineering federation. OSS development, hackathons, and technical exchange worldwide.",
    type: "website",
    locale: "en_US",
    siteName: "GSEF",
    images: [{ url: "/logo.jpg" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
          crossOrigin="anonymous"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,400;0,500;0,600;1,400&family=Source+Sans+3:ital,wght@0,400;0,500;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
