import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Topbar } from "@/components/topbar";
import { CardFx } from "@/components/card-fx";
import { Footer } from "@/components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://atikasoft.net"),
  title: {
    default: "Atika Soft — Custom Web Applications & Mobile Apps",
    template: "%s | Atika Soft",
  },
  description:
    "Atika Soft is a software development company building custom web applications and mobile apps for growing businesses.",
  openGraph: {
    title: "Atika Soft — Custom Web Applications & Mobile Apps",
    description:
      "We design and build custom web applications and mobile apps that help businesses grow.",
    siteName: "Atika Soft",
    images: ["/logo.png"],
    type: "website",
  },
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
        <CardFx />
      </body>
    </html>
  );
}
