import type { MetadataRoute } from "next";
import { WEB } from "@/lib/klub";
import { PRESPAVKY_AKTIVNI } from "@/lib/prespavky";

/**
 * U každé stránky je den, kdy se naposledy opravdu změnil její obsah.
 * Vyhledávače datu věří, jen když sedí: po úpravě stránky ho posuňte,
 * jinak ho nechte být.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: WEB,
      lastModified: "2026-12-24",
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${WEB}/zapis`,
      lastModified: "2026-12-24",
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: `${WEB}/domskolaci-krkonose`,
      lastModified: "2026-12-24",
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: `${WEB}/domskolaci-praha-krkonose`,
      lastModified: "2026-12-24",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${WEB}/jak-zacit-s-domskolou`,
      lastModified: "2026-12-24",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${WEB}/prohlidky`,
      lastModified: "2026-10-30",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    // přespávačky jen se zapnutým vypínačem (src/lib/prespavky.ts)
    ...(PRESPAVKY_AKTIVNI
      ? [
          {
            url: `${WEB}/prespavky`,
            changeFrequency: "weekly" as const,
            priority: 0.9,
          },
        ]
      : []),
    {
      url: `${WEB}/pruvodkyne`,
      lastModified: "2026-11-01",
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${WEB}/ze-zivota-klubiku`,
      lastModified: "2026-10-27",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${WEB}/galerie`,
      lastModified: "2026-10-30",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${WEB}/probehle-akce`,
      lastModified: "2026-10-30",
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];
}
