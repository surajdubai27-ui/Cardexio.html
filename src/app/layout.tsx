import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Cinzel, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://cardexio.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "CARDEXIO 👑 | Premium Learning Academy",
    template: "%s | CARDEXIO",
  },
  description:
    "Discover courses, learn new skills and unlock your learning journey with CARDEXIO.",
  keywords: [
    "CARDEXIO",
    "learning academy",
    "Android learning app",
    "premium courses",
    "skill development",
    "CARDEXIO APK",
  ],
  openGraph: {
    title: "CARDEXIO 👑 | Premium Learning Academy",
    description:
      "Discover courses, learn new skills and unlock your learning journey with CARDEXIO.",
    type: "website",
    locale: "en_US",
    siteName: "CARDEXIO",
    images: [
      {
        url: "/images/og-preview.png",
        width: 1200,
        height: 630,
        alt: "CARDEXIO Royal Learning Academy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CARDEXIO 👑 | Premium Learning Academy",
    description:
      "Discover courses, learn new skills and unlock your learning journey with CARDEXIO.",
    images: ["/images/og-preview.png"],
  },
  icons: {
    icon: [{ url: "/images/cardexio-app-icon.png", type: "image/png" }],
    apple: [{ url: "/images/cardexio-app-icon.png", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#050507",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen overflow-x-hidden bg-[#050507] font-sans text-[#f5f3ff] antialiased selection:bg-[#7c3aed]/40 selection:text-[#fef9c3]">
        {children}
      </body>
    </html>
  );
}
