import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PRIZMA — Yapay Zeka Destekli Adaptif Öğrenme Platformu",
  description:
    "PRIZMA, her öğrencinin bireysel öğrenme ihtiyaçlarına uyum sağlayan, yapay zeka destekli adaptif bir eğitim platformudur. Sokratik rehberlik, düşük riskli odak sinyalleri ve öğretmen görünürlüğü ile öğrenmeyi dönüştürür.",
  keywords: [
    "adaptif öğrenme",
    "yapay zeka eğitim",
    "K-12",
    "PRIZMA",
    "sokratik rehberlik",
    "kişiselleştirilmiş eğitim",
  ],
  authors: [{ name: "PRIZMA" }],
  openGraph: {
    title: "PRIZMA — Adaptif Öğrenme Platformu",
    description:
      "Her öğrenciye özel, yapay zeka destekli öğrenme deneyimi.",
    type: "website",
    locale: "tr_TR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
