import type { Metadata } from "next";
import { Inter, Instrument_Serif, Montserrat } from "next/font/google";
import "./globals.css";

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
      <body className="font-sans">{children}</body>
    </html>
  );
}
