import type { Metadata } from "next";
import { SITE_METADATA } from "@juneeth/core";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { CartDrawer } from "@/components/CartDrawer";
import { CookieBanner } from "@/components/CookieBanner";
import { SearchModal } from "@/components/SearchModal";
import { ShellProvider } from "@/components/ShellContext";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

export const metadata: Metadata = {
  title: `${SITE_METADATA.brandName} — SAFe® Training & Agile Consultancy`,
  description:
    "Live virtual SAFe® 6.0 certification courses, placement assessments, and enterprise Agile transformation coaching.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-[#4d4d4d] antialiased">
        <ShellProvider>
          <AnnouncementBar />
          <SiteHeader />
          {children}
          <SiteFooter />
          <SearchModal />
          <CartDrawer />
          <CookieBanner />
        </ShellProvider>
      </body>
    </html>
  );
}
