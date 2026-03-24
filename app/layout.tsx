import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: {
    default: "Эхо-Чернушки — городская платформа",
    template: "%s | Эхо-Чернушки",
  },
  description:
    "Афиша событий, городские сообщества и обратная связь для жителей Чернушек. Голос твоего города.",
  keywords: [
    "Чернушки",
    "Эхо-Чернушки",
    "афиша",
    "мероприятия",
    "сообщества",
    "обращение",
    "город",
  ],
  authors: [{ name: "Эхо-Чернушки" }],
  openGraph: {
    title: "Эхо-Чернушки",
    description: "Голос твоего города — афиша, сообщества, обратная связь",
    locale: "ru_RU",
    type: "website",
    siteName: "Эхо-Чернушки",
  },
  twitter: {
    card: "summary_large_image",
    title: "Эхо-Чернушки",
    description: "Голос твоего города",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={inter.variable}>
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
