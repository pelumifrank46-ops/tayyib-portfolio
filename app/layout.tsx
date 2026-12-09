
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tayyib BASBUNAR | Développeur Front-End Junior",
  description:
    "Portfolio de Tayyib BASBUNAR, développeur Front-End Junior à Paris. Découvrez ses compétences, ses projets et contactez-le.",
  metadataBase: new URL("https://tayyib-portfolio-roan.vercel.app"),
  openGraph: {
    title: "Tayyib BASBUNAR | Développeur Front-End Junior",
    description: "Portfolio professionnel de Tayyib BASBUNAR.",
    type: "website",
    locale: "fr_FR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}