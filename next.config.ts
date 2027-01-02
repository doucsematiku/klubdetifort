import type { NextConfig } from "next";

/** Bezpečnostní hlavičky — web nesmí jít vložit do cizího rámečku a prohlížeč
 *  si nemá domýšlet typ souboru. */
const SECURITY_HEADERS = [
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
];

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: "/:path*", headers: SECURITY_HEADERS }];
  },
  async redirects() {
    return [
      // web má jednu adresu, bez www (jinak ho vyhledávače berou jako dva weby).
      // Parametry z odkazů v e-mailech zůstávají. Obrázky a formuláře
      // přesměrování vynechává, e-maily si obrázky berou z www.
      {
        source: "/:cesta((?!api/|images/).*)",
        has: [{ type: "host", value: "www.klubdetifort.cz" }],
        destination: "https://klubdetifort.cz/:cesta",
        permanent: true,
      },
      // stránka s medailonky od 2. 1. 2027 na webu není (docs/DESIGN.md) —
      // staré odkazy a výsledky vyhledávání vedou na hlavní stránku
      {
        source: "/pruvodkyne",
        destination: "/",
        permanent: true,
      },
      // letní program skončil a stránka se z něj stala archivem — staré odkazy
      // (letáky, e-maily, výsledky vyhledávání) musí dál fungovat
      {
        source: "/prazdninovy-program",
        destination: "/probehle-akce",
        permanent: true,
      },
      {
        source: "/prazdninovy-program/:path*",
        destination: "/probehle-akce",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
