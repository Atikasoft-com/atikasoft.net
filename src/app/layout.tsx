import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { siteUrl } from "@/lib/seo";
import { Header } from "@/components/header";
import { Topbar } from "@/components/topbar";
import { SmoothScroll } from "@/components/smooth-scroll";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { GoogleTagManager } from "@/components/google-tag-manager";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Atika Soft | Professional Website & Software Development Company",
    template: "%s | Atika Soft",
  },
  description:
    "Atika Soft builds custom websites, web applications, mobile apps and business software for growing businesses.",
  applicationName: "Atika Soft",
  keywords: [
    "Atika Soft",
    "software development company",
    "website development",
    "web application development",
    "mobile app development",
    "ERP software",
    "POS software",
    "inventory management software",
    "hospital management software",
    "Rangpur",
    "Bangladesh",
  ],
  robots: { index: true, follow: true },
  verification: { google: "dkaqk2e87syZxZMHVT8mbiWgaHFsYsPE1w2FB-4aGo8" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <Topbar />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
        <SmoothScroll />
        <GoogleTagManager />
      </body>
    </html>
  );
}
