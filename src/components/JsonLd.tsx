import type { JsonLdObjekt } from "@/lib/strukturovana-data";

/** Vloží do stránky data pro vyhledávače (viz src/lib/strukturovana-data.ts). */
export default function JsonLd({ data }: { data: JsonLdObjekt }) {
  return (
    <script
      type="application/ld+json"
      // „<" se musí zakódovat, aby text nemohl ukončit značku script
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
