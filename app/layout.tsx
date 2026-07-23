import type { Metadata } from "next";
import localFont from "next/font/local";
import { Syne, Instrument_Serif } from "next/font/google";
import "./globals.css";
import SiteShell from "@/components/site/SiteShell";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});
const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["400", "500", "600", "700", "800"],
});
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: "Dinstack® — Software Studio",
    template: "%s — Dinstack®",
  },
  description:
    "Dinstack is a software studio crafting e-commerce, fintech, AI and cloud products for ambitious teams — from Lagos to the world.",
  keywords: [
    "software studio",
    "web development",
    "e-commerce",
    "fintech",
    "machine learning",
    "Lagos",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${syne.variable} ${instrumentSerif.variable}`}>
      <body className="grain antialiased">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
