import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TOPTHAI - พาไทยก้าวไกล ส่งขายทั่วโลก",
  description: "ช่องทางการส่งเสริมการค้าออนไลน์ จากกรมส่งเสริมการค้าระหว่างประเทศ (DITP)",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-line">
        {children}
      </body>
    </html>
  );
}

