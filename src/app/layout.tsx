import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "KargoClub — Oplaadbare binnenverlichting voor élke bakfiets",
  description:
    "Zie je kinderen én word gezien in het donker. Universele, oplaadbare LED-binnenverlichting voor Urban Arrow, Lovens, Babboe, Cube Cargo, Riese & Müller en meer. Binnen 5 minuten gemonteerd, zonder boren.",
  openGraph: {
    title: "KargoClub — RIDE • CARRY • ENJOY",
    description: "Universele, oplaadbare binnenverlichting voor élke bakfiets.",
    images: ["/images/hero-comparison.jpg"],
    locale: "nl_BE",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#3B4335",
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
