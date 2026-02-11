import type { Metadata } from "next";
import { Orbitron, Rajdhani } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const rajdhani = Rajdhani({
  subsets: ["latin"],
  variable: "--font-rajdhani",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Ferrari LaFerrari | The Definitive Hypercar",
  description:
    "Experience the Ferrari LaFerrari — a masterpiece of Italian engineering, aerodynamic perfection, and raw hybrid power. 950 horsepower. Limited to 499 units worldwide.",
  keywords: [
    "Ferrari",
    "LaFerrari",
    "hypercar",
    "luxury",
    "supercar",
    "V12",
    "hybrid",
  ],
  openGraph: {
    title: "Ferrari LaFerrari | The Definitive Hypercar",
    description:
      "950 HP hybrid V12 hypercar. The pinnacle of Ferrari engineering.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${orbitron.variable} ${rajdhani.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
