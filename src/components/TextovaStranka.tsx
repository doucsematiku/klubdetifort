import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Check, Plus, TreePine } from "lucide-react";
import Hory from "@/components/design/Hory";
import SnapRadek from "@/components/design/SnapRadek";
import type { Otazka, Stranka } from "@/lib/klub";

/**
 * Stavební kameny textových stránek (zápis, domškoláci, jak začít).
 * Vzhled vychází ze stránek „Ze života klubíku" a „Než podepíšeme smlouvu".
 */

export function Hlavicka({
  stitek,
  nadpis,
  children,
  tlacitka,
}: {
  stitek: string;
  nadpis: ReactNode;
  children: ReactNode;
  tlacitka?: ReactNode;
}) {
  return (
    <header className="relative overflow-hidden bg-forest-deep text-white">
      <div aria-hidden="true" className="dot-grid absolute inset-0" />
      <div aria-hidden="true" className="absolute -top-24 -right-20 h-72 w-72 rounded-full bg-orange/25 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-10 -left-16 h-56 w-56 rounded-full bg-moss/25 blur-3xl" />
      <TreePine aria-hidden="true" className="sway pointer-events-none absolute -right-4 bottom-14 h-40 w-40 text-white/[0.06] sm:right-[8%] sm:h-64 sm:w-64" />
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-40 pb-24 sm:pt-48 sm:pb-32">
        <p className="hero-in eyebrow flex w-fit text-orange">{stitek}</p>
        <h1 className="hero-in [animation-delay:120ms] mt-4 text-[2.5rem] leading-[1.04] sm:text-6xl font-extrabold">
          {nadpis}
        </h1>
        <div className="hero-in [animation-delay:240ms] mt-6 max-w-2xl text-lg sm:text-xl text-white/80 leading-relaxed">
          {children}
        </div>
        {tlacitka && (
          <div className="hero-in [animation-delay:340ms] mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {tlacitka}
          </div>
        )}
      </div>
      <div className="absolute inset-x-0 -bottom-px">
        <Hory className="text-cream" />
      </div>
    </header>
  );
}

/** Oddíl textu s nadpisem; `id` slouží pro odkazy uvnitř stránky. */
export function Oddil({
  nadpis,
  id,
  children,
}: {
  nadpis: string;
  id?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="reveal scroll-mt-32">
      <h2 className="text-[1.8rem] leading-[1.12] sm:text-4xl font-extrabold text-dark mb-5 sm:mb-6">
        {nadpis}
      </h2>
      <div className="space-y-4 text-brown leading-relaxed sm:text-lg">{children}</div>
    </section>
  );
}

/** Přehled „V kostce" — popisek a hodnota pod sebou, na počítači vedle sebe. */
export function Fakta({ radky }: { radky: { co: string; jak: ReactNode }[] }) {
  return (
    <dl className="card overflow-hidden ring-1 ring-dark/5 text-[0.95rem] sm:text-base">
      {radky.map((r) => (
        <div
          key={r.co}
          className="grid gap-x-6 gap-y-0.5 border-b border-dark/5 px-5 py-3.5 last:border-0 even:bg-cream/70 sm:grid-cols-[10rem_1fr] sm:px-6"
        >
          <dt className="font-semibold text-forest">{r.co}</dt>
          <dd className="text-dark leading-snug">{r.jak}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Odrazky({ body }: { body: ReactNode[] }) {
  return (
    <ul className="space-y-3">
      {body.map((b, i) => (
        <li key={i} className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-forest text-white"
          >
            <Check className="h-3.5 w-3.5" strokeWidth={3} />
          </span>
          <span>{b}</span>
        </li>
      ))}
    </ul>
  );
}

/** Tabulka dojezdů: odkud a jak dlouho autem. */
export function Dojezdy({ radky }: { radky: { odkud: string; cas: string }[] }) {
  return (
    <div className="card overflow-hidden ring-1 ring-dark/5">
      <table className="w-full text-[0.95rem] sm:text-base">
        <caption className="sr-only">Dojezd autem na BIO farmu Fořt</caption>
        <tbody>
          {radky.map((r) => (
            <tr key={r.odkud} className="border-b border-dark/5 last:border-0 even:bg-cream/70">
              <th scope="row" className="py-3.5 pl-5 pr-3 text-left font-medium leading-snug text-dark sm:pl-6">
                {r.odkud}
              </th>
              <td className="whitespace-nowrap py-3.5 pl-3 pr-5 text-right font-display font-extrabold text-forest sm:pr-6">
                {r.cas}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Kroky({
  kroky,
  cislovat = true,
}: {
  kroky: { nazev: string; text: ReactNode }[];
  /** false = nejde o postup, ale o možnosti vedle sebe (místo čísla ikona) */
  cislovat?: boolean;
}) {
  return (
    <ol className="relative space-y-4">
      {kroky.map((k, i) => (
        <li key={k.nazev} className="relative flex gap-4">
          <span
            aria-hidden="true"
            className="relative z-10 flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-forest font-display text-lg font-extrabold text-white shadow-[0_0_0_5px_#FBF8F2]"
          >
            {cislovat ? i + 1 : <CalendarDays className="h-5 w-5" />}
          </span>
          <div className="card flex-1 p-5 ring-1 ring-dark/5">
            <h3 className="font-display text-lg font-bold text-dark">{k.nazev}</h3>
            <div className="mt-1 text-[0.95rem] leading-relaxed text-brown">{k.text}</div>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Otazky({ otazky }: { otazky: Otazka[] }) {
  return (
    <div className="space-y-3">
      {otazky.map((o, i) => (
        <details
          key={o.q}
          open={i === 0}
          className="faq group rounded-3xl bg-white shadow-soft open:shadow-lift transition-shadow"
        >
          <summary className="flex items-center justify-between gap-4 p-5 sm:p-6">
            <h3 className="font-bold text-dark text-[1.05rem] sm:text-lg leading-snug">{o.q}</h3>
            <span
              aria-hidden="true"
              className="faq-chevron flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-forest-pale text-forest group-open:bg-orange group-open:text-dark"
            >
              <Plus className="h-5 w-5" />
            </span>
          </summary>
          <div className="px-5 pb-6 sm:px-6 sm:pb-7 -mt-1 text-[0.95rem] sm:text-base leading-relaxed text-brown">
            <p>{o.a}</p>
            {o.odkaz && <OdkazPilulka href={o.odkaz.href}>{o.odkaz.text}</OdkazPilulka>}
          </div>
        </details>
      ))}
    </div>
  );
}

export function OdkazPilulka({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-forest-pale px-4 py-2 text-sm font-semibold text-forest transition hover:bg-forest hover:text-white"
    >
      {children}
      <ArrowRight aria-hidden="true" className="h-4 w-4 flex-shrink-0" />
    </Link>
  );
}

const NATOCENI = ["-rotate-2", "rotate-1", "-rotate-1"];

/** Tři fotky z klubíku — jen snímky, které už na webu jsou. */
export function Fotky({ fotky }: { fotky: { src: string; alt: string }[] }) {
  return (
    <SnapRadek className="items-start pt-3 sm:grid-cols-3 sm:gap-6 sm:pt-0">
      {fotky.map((f, i) => (
        <div
          key={f.src}
          className={`polaroid group max-sm:basis-[72%] transition duration-500 sm:hover:rotate-0 sm:hover:scale-[1.03] ${
            NATOCENI[i % NATOCENI.length]
          }`}
        >
          <div className="aspect-[4/5] overflow-hidden rounded-[0.35rem] bg-beige">
            <Image
              src={f.src}
              alt={f.alt}
              width={600}
              height={750}
              sizes="(min-width: 640px) 30vw, 72vw"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
        </div>
      ))}
    </SnapRadek>
  );
}

/** Odkaz uvnitř textu. */
export function Odkaz({ href, children }: { href: string; children: ReactNode }) {
  const trida =
    "font-semibold text-forest underline decoration-orange decoration-2 underline-offset-4 hover:text-forest-light";
  return href.startsWith("http") ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={trida}>
      {children}
    </a>
  ) : (
    <Link href={href} className={trida}>
      {children}
    </Link>
  );
}

/** Kartičky na další stránky pro domškoláky. */
export function DalsiStranky({ stranky }: { stranky: Stranka[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {stranky.map((s) => (
        <li key={s.href}>
          <Link
            href={s.href}
            className="group flex h-full items-start justify-between gap-4 rounded-3xl bg-white p-5 shadow-soft ring-1 ring-dark/5 transition hover:-translate-y-0.5 hover:shadow-lift"
          >
            <span>
              <span className="block font-display text-lg font-bold leading-snug text-dark">{s.nazev}</span>
              <span className="mt-1 block text-sm leading-relaxed text-brown">{s.popis}</span>
            </span>
            <ArrowRight aria-hidden="true" className="mt-1 h-5 w-5 flex-shrink-0 text-orange transition-transform group-hover:translate-x-1" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Závěrečná výzva: prohlídka, nebo rovnou zájem o místo. */
export function Vyzva({ nadpis, children }: { nadpis: string; children: ReactNode }) {
  return (
    <section className="reveal relative isolate overflow-hidden rounded-[2rem] bg-forest-deep p-6 text-white shadow-lift sm:p-10">
      <div aria-hidden="true" className="dot-grid absolute inset-0 -z-10" />
      <div aria-hidden="true" className="absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full bg-orange/25 blur-3xl" />
      <h2 className="text-[1.8rem] leading-[1.1] sm:text-4xl font-extrabold">{nadpis}</h2>
      <div className="mt-4 max-w-xl text-white/75 leading-relaxed">{children}</div>
      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Link href="/prohlidky" className="btn btn-sun btn-shine">
          Domluvit prohlídku
        </Link>
        <Link href="/#kontakt" className="btn btn-glass">
          Mám zájem o místo
        </Link>
      </div>
    </section>
  );
}
