
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Tayyib BASBUNAR | Front-End Developer",
    template: "%s | Tayyib BASBUNAR",
  },
  description:
    "Discover the portfolio of Tayyib BASBUNAR, a Front-End Developer based in Paris, France, passionate about React, Next.js, TypeScript and modern web development.",
  keywords: [
    "Tayyib BASBUNAR",
    "Front-End Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript",
    "Web Development",
    "Paris Developer",
    "Developer Portfolio",
  ],
  authors: [{ name: "Tayyib BASBUNAR" }],
  creator: "Tayyib BASBUNAR",
  openGraph: {
    title: "Tayyib BASBUNAR | Front-End Developer",
    description:
      "Explore the professional portfolio of Tayyib BASBUNAR, showcasing web development skills, technologies and projects.",
    type: "website",
    locale: "fr_FR",
    alternateLocale: ["en_US"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tayyib BASBUNAR | Front-End Developer",
    description:
      "Explore the portfolio, technical skills and projects of Tayyib BASBUNAR.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Suspense
          fallback={
            <header className="h-[73px] border-b border-white/10 bg-[#080d19]" />
          }
        >
          <SiteHeader />
        </Suspense>

        <div className="flex-1">{children}</div>

        <SiteFooter />
      </body>
    </html>
  );
}