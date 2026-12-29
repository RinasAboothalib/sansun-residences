import type { Metadata } from "next";
import { Manrope, Pinyon_Script } from "next/font/google";
import "./globals.css";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });
const pinyon = Pinyon_Script({ variable: "--font-pinyon", weight: "400", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "The Sansun Residences — Tangalle, Sri Lanka",
  description: "Thirty private homes on a river-mouth peninsula in Tangalle, Sri Lanka.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${manrope.variable} ${pinyon.variable} antialiased`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
