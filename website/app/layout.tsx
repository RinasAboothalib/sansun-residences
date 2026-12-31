import type { Metadata } from "next";
import { Inter, Instrument_Serif, Montserrat } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const wide = Montserrat({ variable: "--font-wide", weight: "600", subsets: ["latin"] });
const serif = Instrument_Serif({ variable: "--font-instrument", weight: "400", style: ["normal", "italic"], subsets: ["latin"] });

export const metadata: Metadata = {
  title: "The Sansun Residences — Tangalle, Sri Lanka",
  description: "Thirty private homes on a river-mouth peninsula in Tangalle, Sri Lanka.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${serif.variable} ${wide.variable} antialiased`}>
      <body className="font-sans">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-shell focus:px-4 focus:py-2 focus:text-night">Skip to content</a>
        <Nav />
        {children}
      </body>
    </html>
  );
}
