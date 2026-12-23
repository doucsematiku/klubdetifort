import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Caveat, Inter } from "next/font/google";
import CookieConsent from "@/components/CookieConsent";
import { KLUB, WEB } from "@/lib/klub";
import { OG_OBRAZEK } from "@/lib/metadata-stranky";
import "./globals.css";

const GA_ID = "G-CPMW5HK86C";
const AW_ID = "AW-18058635917";
// Meta Pixel — sdílený s doucsematiku.cz (stejná cílovka: klienti / rodiče).
// Dataset: „Pixel firmy Doučování", Conversions API aktivní v Meta Events Manageru.
const META_PIXEL_ID = "5663334577022716";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
});

// Nadpisy — moderní groteska s charakterem; osa opsz dělá velké titulky
// sevřenější a drobné nadpisy čitelnější.
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin", "latin-ext"],
  axes: ["opsz"],
  display: "swap",
});

// Ručně psaný akcent — jen pro motto a drobné popisky, nikdy pro delší text.
const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  // barva lišty prohlížeče na telefonu ladí s hlavičkou
  themeColor: "#FBF8F2",
};

export const metadata: Metadata = {
  title: "Klub dětí Fořt | Klub pro domškoláky na BIO farmě v Krkonoších",
  description:
    "Vzdělávací klub pro děti na individuálním vzdělávání (domškoláky) na BIO farmě Fořt u Vrchlabí. Příroda, vzdělávání a malá parta dětí.",
  keywords: [
    "individuální vzdělávání",
    "domácí vzdělávání",
    "domškola",
    "domškoláci",
    "bio farma",
    "Krkonoše",
    "vzdělávací klub",
    "komunitní vzdělávání",
    "Fořt",
    "Vrchlabí",
    "Trutnov",
    "Hostinné",
    "Jilemnice",
    "Černý Důl",
  ],
  metadataBase: new URL(WEB),
  icons: {
    icon: [
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Klub dětí Fořt | Klub pro domškoláky na BIO farmě v Krkonoších",
    description:
      "Vzdělávací klub pro děti na individuálním vzdělávání (domškoláky) na BIO farmě Fořt u Vrchlabí.",
    siteName: KLUB.nazev,
    locale: "cs_CZ",
    type: "website",
    images: [OG_OBRAZEK],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "LPpW2qBwkAd86nZsJdsKC0X-6Wr8d88HV1K33ZRDGZg",
  },
  // Kanonickou adresu má každá stránka svoji (metadataStranky). Tady být nesmí:
  // podstránky by ji zdědily a tvářily se jako kopie úvodní stránky.
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="cs"
      className={`${inter.variable} ${bricolage.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        {/* Měření návštěvnosti a reklamy se načte teprve po souhlasu návštěvníka. */}
        <CookieConsent gaId={GA_ID} awId={AW_ID} metaPixelId={META_PIXEL_ID} />
      </body>
    </html>
  );
}
