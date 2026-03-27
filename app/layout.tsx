import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin", "cyrillic"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: { default: "Эхо Чернушки — городская платформа", template: "%s | Эхо Чернушки" },
  description: "Эхо Чернушки: события, клубы, помощь, ярмарка и голос города.",
  keywords: ["Чернушки", "Эхо Чернушки", "афиша", "обращения", "волонтёры"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className={inter.variable}>
      <body className="min-h-screen font-sans bg-stone-50 text-stone-900">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
