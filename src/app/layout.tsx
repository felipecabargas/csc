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
  metadataBase: new URL("https://cabargas.consulting"),
  title: "Gobernanza de IA para empresas en Chile | Cabargas Solutions & Consulting",
  description: "Ordeno el uso de IA en tu empresa en 4 semanas: qué herramientas usar, con qué datos y quién responde. Preparado para la Ley 21.719.",
  openGraph: {
    title: "Ordeno el uso de IA en tu empresa en 4 semanas",
    description: "Qué herramientas usar, con qué datos y quién responde. Sin frenar a tu equipo.",
    url: "/",
    siteName: "Cabargas Solutions & Consulting",
    locale: "es_CL",
    type: "website",
  },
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
