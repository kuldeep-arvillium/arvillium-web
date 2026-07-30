import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { GoogleAnalytics } from '@next/third-parties/google'
import { RevealObserver } from "@/components/RevealObserver";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Arvillium — AI Services Engineered with IP-Driven Differentiation",
    template: "%s | Arvillium",
  },
  description:
    "Arvillium is an AI services company delivering enterprise-grade AI, data engineering, and product engineering solutions for BFSI, Manufacturing, and Pharma.",
  keywords: ["AI services", "GenAI", "enterprise AI", "agentic AI", "data engineering", "RAG", "ArviMind", "ArviFlow"],
  icons: { icon: "/favicon.svg" },
  openGraph: {
    type: "website",
    siteName: "Arvillium",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${inter.className} antialiased`}>
        <RevealObserver />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
	<GoogleAnalytics gaId="G-M4D1KC4B75" />
    </html>
  );
}
