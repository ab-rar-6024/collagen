import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Realis Nutrition — Structural Nutrition",
  description:
    "30% of your body is collagen. Modern diets barely replace any of it. Realis delivers hydrolyzed bovine collagen peptides — biologically necessary, scientifically validated, sourced from Nitta Gelatin.",
  keywords: [
    "collagen peptides", "hydrolyzed collagen", "structural nutrition",
    "bovine collagen", "Realis Nutrition", "India supplements", "Nitta Gelatin"
  ],
  openGraph: {
    title: "Realis Nutrition — Structural Nutrition",
    description:
      "India's first structural nutrition brand. Hydrolyzed bovine collagen peptides — not a beauty supplement, a biological necessity.",
    type: "website",
    url: "https://realis.in",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="font-sans antialiased bg-bone text-charcoal relative grain overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
