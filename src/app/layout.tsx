import type { Metadata } from "next";
import { Jua, Gowun_Dodum, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Snowfall from "@/components/Snowfall";
import "./globals.css";

const jua = Jua({
  variable: "--font-jua",
  weight: "400",
  subsets: ["latin"],
});

const gowunDodum = Gowun_Dodum({
  variable: "--font-gowun",
  weight: "400",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "크리스마스 편지 트리",
  description: "친구들이 몰래 편지를 달아주는 나만의 크리스마스 트리",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${jua.variable} ${gowunDodum.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="relative min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)] font-body">
        <Snowfall />
        <div className="relative z-10 flex flex-1 flex-col animate-fade-in">
          {children}
        </div>
        <Analytics />
      </body>
    </html>
  );
}
