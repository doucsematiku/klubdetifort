import { KLUB, WEB, type Otazka } from "@/lib/klub";

/**
 * Data pro vyhledávače a AI asistenty (schema.org, JSON-LD). Říkají strojům
 * totéž, co čte člověk na stránce: kdo jsme, kde jsme a na co odpovídáme.
 *
 * Klubík schválně neoznačujeme jako školu ani dětskou skupinu, protože jí není.
 */
export type JsonLdObjekt = Record<string, unknown>;

const ID_KLUBU = `${WEB}/#klub`;
const ID_WEBU = `${WEB}/#web`;

export function klubLd(): JsonLdObjekt {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": ID_KLUBU,
    name: KLUB.nazev,
    alternateName: [...KLUB.dalsiNazvy],
    description:
      "Klub pro děti na individuálním vzdělávání (domškoláky) od předškoláků do 5. třídy na BIO farmě Fořt v Krkonoších, 12 minut od Vrchlabí a Hostinného a 25 minut od Trutnova. Nejvýš 10 dětí, 1 až 3 dny v týdnu. Není školou ani dětskou skupinou.",
    url: WEB,
    logo: `${WEB}/images/logo_fort.png`,
    image: [`${WEB}/images/og-klubik.jpg`, `${WEB}/images/klubik/klubik-03.jpg`],
    telephone: KLUB.telefon,
    email: KLUB.email,
    priceRange: KLUB.cenaOd,
    address: {
      "@type": "PostalAddress",
      streetAddress: KLUB.ulice,
      postalCode: KLUB.psc,
      addressLocality: KLUB.obec,
      addressRegion: "Královéhradecký kraj",
      addressCountry: "CZ",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: KLUB.gps.lat,
      longitude: KLUB.gps.lon,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday"],
      opens: "08:00",
      closes: "16:00",
    },
    areaServed: [
      "Vrchlabí",
      "Hostinné",
      "Trutnov",
      "Jilemnice",
      "Černý Důl",
      "Rudník",
      "Lánov",
      "Svoboda nad Úpou",
      "Janské Lázně",
      "Krkonoše",
    ].map((name) => ({ "@type": "Place", name })),
    knowsAbout: [
      "individuální vzdělávání",
      "domácí vzdělávání",
      "domškoláci",
      "vzdělávání v přírodě",
    ],
    sameAs: [KLUB.facebook, KLUB.instagram],
    parentOrganization: {
      "@type": "Organization",
      name: KLUB.provozovatel,
      url: "https://www.doucse.cz",
      identifier: { "@type": "PropertyValue", propertyID: "IČO", value: KLUB.ico },
    },
  };
}

export function webLd(): JsonLdObjekt {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": ID_WEBU,
    url: WEB,
    name: KLUB.nazev,
    alternateName: [...KLUB.dalsiNazvy],
    inLanguage: "cs",
    publisher: { "@id": ID_KLUBU },
  };
}

/** Jen pro otázky, které jsou na stránce opravdu vidět. */
export function otazkyLd(otazky: Otazka[]): JsonLdObjekt {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: "cs",
    mainEntity: otazky.map((o) => ({
      "@type": "Question",
      name: o.q,
      acceptedAnswer: { "@type": "Answer", text: o.a },
    })),
  };
}

/** Cesta webem: Klub dětí Fořt › název stránky. */
export function drobeckyLd(nazev: string, cesta: string): JsonLdObjekt {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: KLUB.nazev, item: WEB },
      { "@type": "ListItem", position: 2, name: nazev, item: `${WEB}${cesta}` },
    ],
  };
}

export function clanekLd(clanek: {
  nadpis: string;
  popis: string;
  cesta: string;
  obrazek: string;
  vydano: string;
  upraveno: string;
}): JsonLdObjekt {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: clanek.nadpis,
    description: clanek.popis,
    inLanguage: "cs",
    image: `${WEB}${clanek.obrazek}`,
    datePublished: clanek.vydano,
    dateModified: clanek.upraveno,
    mainEntityOfPage: `${WEB}${clanek.cesta}`,
    author: { "@id": ID_KLUBU, "@type": "Organization", name: KLUB.nazev, url: WEB },
    publisher: { "@id": ID_KLUBU, "@type": "Organization", name: KLUB.nazev, url: WEB },
  };
}
