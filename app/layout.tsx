
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";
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
    default: "Tayyib BASBUNAR | Développeur Front-End",
    template: "%s | Tayyib BASBUNAR",
  },
  description:
    "Découvrez le portfolio de Tayyib BASBUNAR, développeur Front-End Junior basé à Paris. Projets, compétences et parcours en développement web.",
  keywords: [
    "Tayyib BASBUNAR",
    "Développeur Front-End",
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Portfolio développeur",
    "Paris",
  ],
  authors: [{ name: "Tayyib BASBUNAR" }],
  creator: "Tayyib BASBUNAR",
  metadataBase: new URL("https://tayyib-portfolio-roan.vercel.app"),
  openGraph: {
    title: "Tayyib BASBUNAR | Développeur Front-End",
    description:
      "Portfolio professionnel de Tayyib BASBUNAR, développeur Front-End Junior à Paris.",
    type: "website",
    locale: "fr_FR",
    siteName: "Tayyib BASBUNAR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-black font-sans text-white antialiased`}
      >
        <div className="flex min-h-screen flex-col">
          <Suspense fallback={<div className="h-20 bg-black" />}>
            <SiteHeader />
          </Suspense>

          <div className="flex-1">{children}</div>

          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
