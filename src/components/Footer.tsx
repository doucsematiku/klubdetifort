import Image from "next/image";
import Link from "next/link";
import { ZmenitSouhlas } from "@/components/CookieConsent";
import Hory from "@/components/design/Hory";
import { HLEDAME_PRUVODKYNI, ODKAZ_PRUVODKYNE } from "@/lib/hledame-pruvodkyni";
import { STRANKA } from "@/lib/klub";

export default function Footer() {
  return (
    <footer className="relative bg-forest-deep text-white/80">
      {/* hřeben Krkonoš nad patičkou */}
      <div className="absolute inset-x-0 bottom-full -mb-px">
        <Hory className="text-forest-deep" />
      </div>
      <div className="dot-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-28 sm:py-16 lg:pb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Image
                  src="/images/logo_fort.png"
                  alt="Vzdělávací klub Farma Fořt"
                  width={56}
                  height={56}
                  className="rounded-2xl bg-white p-1 shadow-lg -rotate-3"
                />
                <span className="font-display text-white font-extrabold text-2xl tracking-tight">
                  Farma Fořt
                </span>
              </div>
              <p className="text-sm leading-relaxed text-white/60 max-w-xs">
                Komunitní vzdělávací klub na BIO farmě v Krkonoších.
                Pod záštitou Vzdělávacího centra Doučse z.s.
              </p>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-orange font-bold mb-4 text-sm uppercase tracking-[0.14em]">Kontakt</h3>
              <div className="space-y-2 text-sm">
                <p>
                  <a
                    href="tel:+420775917363"
                    className="font-display text-xl font-bold text-white hover:text-orange transition-colors"
                  >
                    775 917 363
                  </a>
                </p>
                <p>
                  <a
                    href="tel:+420732934956"
                    className="font-display text-xl font-bold text-white hover:text-orange transition-colors"
                  >
                    732 934 956
                  </a>
                </p>
                <p>
                  <a
                    href="mailto:reditel@doucse.cz"
                    className="text-white hover:text-orange transition-colors"
                  >
                    reditel@doucse.cz
                  </a>
                </p>
                <p>
                  <a
                    href="mailto:nela@doucse.cz"
                    className="text-white hover:text-orange transition-colors"
                  >
                    nela@doucse.cz
                  </a>
                </p>
                <p className="text-white/60">
                  Fořt 29, 543 44<br />
                  Černý Důl – Rudník u Vrchlabí
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-3">
                  <a
                    href="https://facebook.com/klubdetifarmafort"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 hover:bg-orange hover:text-dark transition-colors"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                    Facebook
                  </a>
                  <a
                    href="https://www.instagram.com/klub_deti_farma_fort/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 hover:bg-orange hover:text-dark transition-colors"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                    </svg>
                    Instagram
                  </a>
                </div>
              </div>
            </div>

            {/* Links */}
            <div>
              <h3 className="text-orange font-bold mb-4 text-sm uppercase tracking-[0.14em]">O klubíku</h3>
              <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm md:grid-cols-1">
                <p><a href="/#o-nas" className="hover:text-orange transition-colors">O nás</a></p>
                <p><a href="/#program" className="hover:text-orange transition-colors">Program</a></p>
                <p><a href="/#zazemi" className="hover:text-orange transition-colors">Zázemí</a></p>
                <p><Link href="/prohlidky" className="hover:text-orange transition-colors">Prohlídky</Link></p>
                <p><a href="/#spoluprace" className="hover:text-orange transition-colors">Spolupráce</a></p>
                {HLEDAME_PRUVODKYNI && (
                  <p><a href={ODKAZ_PRUVODKYNE} className="hover:text-orange transition-colors">Hledáme průvodce/průvodkyni</a></p>
                )}
                <p><a href="/#kontakt" className="hover:text-orange transition-colors">Kontakt</a></p>
              </div>
            </div>

            {/* Stránky pro domškoláky (src/lib/klub.ts) */}
            <div>
              <h3 className="text-orange font-bold mb-4 text-sm uppercase tracking-[0.14em]">Pro domškoláky</h3>
              <div className="grid gap-y-2 text-sm">
                {Object.values(STRANKA).map((s) => (
                  <p key={s.href}>
                    <Link href={s.href} className="hover:text-orange transition-colors">{s.nazev}</Link>
                  </p>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
            <p className="text-xs text-white/40">
              Vzdělávací centrum Doučse z.s. | IČO: 22201581
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-white/40">
              <Link href="/ochrana-osobnich-udaju" className="hover:text-white/70 transition-colors underline">
                Ochrana osobních údajů
              </Link>
              <span>|</span>
              <ZmenitSouhlas className="hover:text-white/70 transition-colors underline" />
              <span>|</span>
              <span>Nejsme školou ani registrovanou dětskou skupinou.</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
