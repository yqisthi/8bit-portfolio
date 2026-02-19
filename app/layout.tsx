import type { Metadata } from "next";
import { Press_Start_2P, Inter } from "next/font/google";
import "./globals.css";
// import "nes.css/css/nes.min.css";
import "@/app/styles/nes.css";
import "@/app/styles/nes-extension.css";
import "@/app/styles/cloud.css";
import "@/app/styles/font.css";

const pressStart2P = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-press",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "The Yusuf Chronicles",
  description: "Yusuf Qisthi Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${pressStart2P.variable} ${inter.variable}`}>
        {children}
      </body>
    </html>
  );
}
