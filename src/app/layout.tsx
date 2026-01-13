import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  Bellefair,
  Barlow,
  Barlow_Condensed,
} from "next/font/google";
import "./globals.css";
import Header from "@/components/header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const bellefair = Bellefair({
  variable: "--font-bellefair",
  subsets: ["latin"],
  weight: "400",
});

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Space Tourism | Explore the Universe",
  description:
    "Embark on an extraordinary journey beyond Earth. Discover destinations across the solar system, meet our experienced crew, and learn about cutting-edge space launch technology. Your adventure to space starts here.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${bellefair.variable} ${barlow.variable} ${barlowCondensed.variable} antialiased`}
      >
        <Header />
        {children}
      </body>
    </html>
  );
}
