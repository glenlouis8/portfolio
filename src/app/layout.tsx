import type { Metadata } from "next";
import { Geist, Geist_Mono, Oswald, Instrument_Serif } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/ui/smooth-scroll";
import { Analytics } from "@vercel/analytics/react";
import { ChatWidget } from "@/components/ui/chat-widget";
import { ThemeProvider } from "@/components/ui/theme-provider";
import { AmbientBackdrop } from "@/components/ui/ambient-backdrop";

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

const serif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.glenlouis.com"),
  alternates: { canonical: "/" },
  title: "Marian Glen Louis | Software Engineer, AI Products & Data Systems",
  description: "Marian Glen Louis is a software engineer who builds AI products and data systems end to end: agents, evals, fine-tuning, Next.js and FastAPI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${serif.variable}`}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${oswald.variable} ${serif.variable} antialiased`}
      >
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <AmbientBackdrop />
          <SmoothScroll>
            {children}
          </SmoothScroll>
          <ChatWidget />
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
