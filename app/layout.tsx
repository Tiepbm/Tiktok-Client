import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CE7 News",
  description: "Tin tức cập nhật nhanh – CE7 News",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
