import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const newsreader = localFont({
  src: "./fonts/newsreader-latin.woff2",
  variable: "--font-newsreader",
  display: "swap",
  weight: "400 500",
  preload: true,
  fallback: ["Georgia", "Times New Roman", "serif"],
  adjustFontFallback: "Times New Roman",
});

const manrope = localFont({
  src: "./fonts/manrope-latin.woff2",
  variable: "--font-manrope",
  display: "swap",
  weight: "400 600",
  preload: true,
  fallback: ["Arial", "Helvetica", "sans-serif"],
  adjustFontFallback: "Arial",
});

export const metadata: Metadata = {
  title: { default: "Dalisara — Fictional coastal resort concept", template: "%s — Dalisara" },
  description: "Dalisara is a fictional coastal-resort portfolio concept with a static stay-discovery experience.",
  applicationName: "Dalisara",
  robots: { index: false, follow: true },
  openGraph: {
    title: "Dalisara — Fictional coastal resort concept",
    description: "A fictional resort and portfolio demonstration inspired by the San Vicente coast.",
    type: "website",
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, colorScheme: "light" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-PH" className={`${newsreader.variable} ${manrope.variable}`}><body>{children}</body></html>;
}
