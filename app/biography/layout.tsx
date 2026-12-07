// app/biography/layout.tsx
import React from "react";
import { Cormorant_Garamond, Inter, Noto_Sans_Devanagari } from "next/font/google";
import "./biography.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-bio-serif",
  display: "swap",
});

const interSans = Inter({
  subsets: ["latin"],
  variable: "--font-bio-sans",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bio-devanagari",
  display: "swap",
});

export default function BiographyLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`bio-shell bio-sans ${cormorant.variable} ${interSans.variable} ${notoDevanagari.variable}`}
    >
      {children}
    </div>
  );
}
