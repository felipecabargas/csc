import type { Metadata } from "next";
import { Playfair_Display, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cabargas Solutions & Consulting",
  description: "Business strategy and integrated technology solutions for sustainable growth.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${playfair.variable} ${sourceSerif.variable} font-serif bg-white text-gray-800 antialiased`}>
        {children}
        <script src="/js/analytics.js" data-ga="G-LJBR3NCC0H" data-privacy="/privacy" defer />
      </body>
    </html>
  );
}
