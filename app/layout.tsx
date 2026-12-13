import type { Metadata } from "next";
import { Press_Start_2P, Inter } from "next/font/google";
import "./globals.css";
// import "nes.css/css/nes.min.css";
import "@/app/styles/nes.css";
import "@/app/styles/nes-extension.css";
import "@/app/styles/cloud.css";
import "@/app/styles/font.css";
import "@/app/styles/theme.css";
import "@/app/styles/night.css";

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
  title: "The Yusuf Adventures | Full-stack developer",
  description:
    "The portfolio and quest log of Yusuf Qisthi, a full-stack developer from Indonesia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Apply the saved palette before the first paint, even on a slow connection. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try {
              if (localStorage.getItem("portfolio-theme") === "night") {
                document.documentElement.dataset.theme = "night";
              }
            } catch {}`,
          }}
        />
      </head>
      <body className={`${pressStart2P.variable} ${inter.variable}`}>
        {children}
      </body>
    </html>
  );
}
