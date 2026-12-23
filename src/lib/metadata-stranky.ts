import type { Metadata } from "next";
import { KLUB, WEB } from "@/lib/klub";

/** Obrázek, který se ukáže při sdílení odkazu (Facebook, WhatsApp, Messenger…). */
export const OG_OBRAZEK = {
  url: "/images/og-klubik.jpg",
  width: 1200,
  height: 630,
  alt: "Klub dětí Fořt pro domškoláky na BIO farmě v Krkonoších",
};

/**
 * Titulek, popis, kanonická adresa a náhled pro sdílení jedné stránky.
 *
 * Každá stránka je musí mít vlastní: co chybí, to Next.js zdědí z layoutu,
 * a zděděná kanonická adresa by vyhledávačům říkala, že jde o kopii úvodní
 * stránky.
 */
export function metadataStranky({
  titulek,
  popis,
  cesta,
}: {
  titulek: string;
  popis: string;
  /** „/zapis", úvodní stránka má prázdný řetězec */
  cesta: string;
}): Metadata {
  const url = `${WEB}${cesta}`;
  return {
    title: titulek,
    description: popis,
    alternates: { canonical: url },
    openGraph: {
      title: titulek,
      description: popis,
      url,
      siteName: KLUB.nazev,
      locale: "cs_CZ",
      type: "website",
      images: [OG_OBRAZEK],
    },
  };
}
