import type { Metadata, Viewport } from "next";
import { Golos_Text, IBM_Plex_Mono, Unbounded } from "next/font/google";
import "./globals.css";

const bodyFont = Golos_Text({
  variable: "--font-body",
  subsets: ["cyrillic", "latin"],
  display: "swap",
});

const displayFont = Unbounded({
  variable: "--font-display",
  subsets: ["cyrillic", "latin"],
  display: "swap",
});

const monoFont = IBM_Plex_Mono({
  variable: "--font-mono",
  weight: ["400", "500", "600"],
  subsets: ["cyrillic", "latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ПИКОЛАБ — промышленное LED-освещение и АСУО Pi",
  description:
    "Проектирование, производство, монтаж и сервис промышленного LED-освещения под ключ. Собственная система управления АСУО Pi.",
  keywords: [
    "промышленное освещение",
    "LED светильники",
    "система управления освещением",
    "АСУО Pi",
    "ПИКОЛАБ",
  ],
  icons: { icon: "/icon.png" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f1efe8",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className={`${bodyFont.variable} ${displayFont.variable} ${monoFont.variable}`}>
      <body>{children}</body>
    </html>
  );
}
