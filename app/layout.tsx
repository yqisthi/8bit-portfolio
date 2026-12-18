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
  title: "The Yusuf Adventures | Software Engineer",
  description:
    "Explore Yusuf Qisthi’s portfolio and quest log. Yusuf is a software engineer based in Indonesia with experience in banking software, observability, and IT service management.",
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
