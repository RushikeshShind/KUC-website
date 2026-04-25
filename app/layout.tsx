import type { Metadata } from "next";
import { Inria_Serif, Roboto, Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const inriaSerif = Inria_Serif({
  weight: ['300', '400', '700'],
  subsets: ['latin'],
  variable: '--font-inria',
  display: 'swap',
});

const roboto = Roboto({
  weight: ['400', '700', '800'],
  subsets: ['latin'],
  variable: '--font-roboto',
  display: 'swap',
});

const playfair = Playfair_Display({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const inter = Inter({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Karishma Chhatrapati",
  description: "From ancient mythology to modern self-discovery — courage, resilience, and choosing your path.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inriaSerif.variable} ${roboto.variable} ${playfair.variable} ${inter.variable}`}>
      <body style={{ backgroundColor: '#FFF9EE', margin: 0, padding: 0 }}>
        {children}
      </body>
    </html>
  );
}
