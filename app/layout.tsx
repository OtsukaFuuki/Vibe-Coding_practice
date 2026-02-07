import type { Metadata } from "next";
import "./globals.css";
import "@/styles/animations.css";

export const metadata: Metadata = {
  title: "ハンター×ハンター クイズアプリ",
  description: "ハンター×ハンターのファン向けエンターテイメントクイズアプリ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>
        {children}
      </body>
    </html>
  );
}
