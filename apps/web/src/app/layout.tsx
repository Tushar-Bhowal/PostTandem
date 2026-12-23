import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter, JetBrains_Mono, Noto_Sans_Devanagari } from "next/font/google";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], axes: ["opsz"], variable: "--font-inter" });
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-bricolage",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  preload: false,
});
const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-noto-devanagari",
  preload: false,
});

export const metadata: Metadata = {
  title: "PostTandem — Focus on creating. We handle everything else.",
  description:
    "Topic research, sourced scripts, multi-platform publishing, and performance reviews in one chat—so you can stay focused on your craft.",
  openGraph: {
    title: "PostTandem",
    description:
      "Focus on creating. PostTandem handles research, scripts, publishing, and performance reviews in one chat.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#100f0c",
  colorScheme: "dark",
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={cn(
        "dark",
        inter.variable,
        bricolage.variable,
        jetbrainsMono.variable,
        notoDevanagari.variable,
      )}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}
