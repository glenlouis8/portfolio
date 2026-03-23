import type { Metadata } from "next";
import { Geist, Geist_Mono, Oswald } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/ui/smooth-scroll";
import { Analytics } from "@vercel/analytics/react";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { Terminal } from "@/components/ui/terminal";
import { ChatWidget } from "@/components/ui/chat-widget";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Marian Glen Louis | AI & MLOps Engineer",
  description: "Portfolio of Marian Glen Louis - AI, MLOps, and Agentic Systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${oswald.variable} antialiased`}
      >
        <div className="noise" />
        <CustomCursor />
        <Terminal />
        <SmoothScroll>
          {children}
        </SmoothScroll>
        <ChatWidget />
        <Analytics />
      </body>
    </html>
  );
}
