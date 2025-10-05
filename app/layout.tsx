import type { Metadata } from "next";
import "./globals.css";
import { Inter, Lexend } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const lexend = Lexend({ subsets: ["latin"], variable: "--font-lexend" });

export const metadata: Metadata = {
  title: "Ava Morgan — Personal Website",
  description: "Product designer and developer crafting delightful digital experiences.",
  openGraph: {
    title: "Ava Morgan — Personal Website",
    description: "Product designer and developer crafting delightful digital experiences.",
    url: "https://agentic-25bc0c9f.vercel.app",
    siteName: "Ava Morgan",
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Ava Morgan — Personal Website",
    description: "Product designer and developer crafting delightful digital experiences."
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${lexend.variable}`}>
      <body className="antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
