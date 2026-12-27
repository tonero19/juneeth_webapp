import type { Metadata } from "next";
import { SITE_METADATA } from "@juneeth/core";
import "./globals.css";

export const metadata: Metadata = {
  title: `${SITE_METADATA.brandName} — Software Factory`,
  description: "SAFe® Agile Consulting & Training Academy",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-[#4d4d4d] antialiased">
        {children}
      </body>
    </html>
  );
}
