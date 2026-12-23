import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import JsonLd from "@/components/JsonLd";
import StickyCta from "@/components/design/StickyCta";
import Maskot from "@/components/maskot/Maskot";
import { Fakta, Hlavicka, Kroky, Oddil, Odkaz, Odrazky, Otazky } from "@/components/TextovaStranka";
import { KLUB, ZAPIS, type Otazka } from "@/lib/klub";
import { metadataStranky } from "@/lib/metadata-stranky";
import { drobeckyLd, otazkyLd } from "@/lib/strukturovana-data";

/**
 * Zápis na další školní rok. Rok a termíny jsou v src/lib/klub.ts (ZAPIS),
 * adresa /zapis zůstává každý rok stejná.
 */
export const metadata = metadataStranky({
  titulek: `Zápis na školní rok ${ZAPIS.rok} | Klub dětí Fořt pro domškoláky`,
  popis: `Zápis do klubu pro domškoláky na školní rok ${ZAPIS.rok} je otevřený. Počet míst je omezený, ve skupince máme nejvýš 10 dětí. BIO farma Fořt mezi Vrchlabím a Trutnovem.`,
  cesta: "/zapis",
});

const OTAZKY: Otazka[] = [
  {
    q: "Je vyplnění formuláře závazné?",
    a: "Ne. Jen nám dáte vědět, že o místo máte zájem. Ozveme se vám, domluvíme prohlídku a místo potvrdíme až smlouvou.",
  },
  {
    q: "Můžeme začít dřív než v září 2027?",
    a: "Ano, děti přijímáme i během letošního školního roku, dokud je ve skupince volné místo. Napište nám do zprávy, od kdy byste chtěli jezdit.",
  },
  {
    q: "Musí být dítě na individuálním vzdělávání už teď?",
    a: "Nemusí. Důležité je, aby ho mělo povolené na dobu, kdy k nám bude jezdit. O individuálním vzdělávání rozhoduje ředitel školy, kde je dítě zapsané.",
    odkaz: { href: "/jak-zacit-s-domskolou", text: "Jak začít s domškolou" },
  },
  {
    q: "Musíme v Krkonoších bydlet celý týden?",
    a: "Nemusíte. Stačí jeden pevný den v týdnu, a tak k nám jezdí i rodiny, které žijí napůl v Praze a napůl v Krkonoších.",
    odkaz: { href: "/domskolaci-praha-krkonose", text: "Napůl v Praze, napůl v Krkonoších" },
  },
];

export default function ZapisPage() {
  return (
    <>
      <JsonLd data={drobeckyLd(`Zápis na školní rok ${ZAPIS.rok}`, "/zapis")} />
      <JsonLd data={otazkyLd(OTAZKY)} />
      <Header />

      <main className="flex-1 bg-cream">
        <Hlavicka
          stitek="Klub pro domškoláky na BIO farmě Fořt"
          nadpis={
            <>
              Zápis na školní rok <span className="text-orange whitespace-nowrap">{ZAPIS.rok}</span>
            </>
          }
          tlacitka={
            <>
              <a href="#kontakt" className="btn btn-sun btn-shine">
                Mám zájem o místo
              </a>
              <Link href="/prohlidky" className="btn btn-glass">
                Domluvit prohlídku
              </Link>
            </>
          }
        >
          <p>
            Přemýšlíte o klubíku {ZAPIS.od}? Dejte nám o sobě vědět už teď. Jsme
            malá parta, nejvýš deset dětí, a&nbsp;proto je počet míst omezený.
          </p>
        </Hlavicka>

        <div className="relative grain">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 space-y-14 sm:space-y-20">
            <Oddil nadpis="V kostce">
              <Fakta
                radky={[
                  {
                    co: "Pro koho",
                    jak: "Děti na individuálním vzdělávání (domškoláci), od předškoláků do 5. třídy",
                  },
                  { co: "Začátek", jak: "Září 2027" },
                  { co: "Počet míst", jak: `Omezený, ve skupince máme nejvýš ${KLUB.nejvicDeti} dětí` },
                  {
                    co: "Kde",
                    jak: "BIO farma Fořt v Krkonoších, 12 minut od Vrchlabí a Hostinného, 25 minut od Trutnova",
                  },
                  {
                    co: "Dny",
                    jak: "Letos k nám děti jezdí 1 až 3 dny v týdnu, od pondělí do středy 8–16 hodin",
                  },
                  {
                    co: "Cena",
                    jak: `Letos ${KLUB.cenaOd} za jeden den v týdnu. Cenu pro rok ${ZAPIS.rok} vám potvrdíme před podpisem smlouvy.`,
                  },
                ]}
              />
            </Oddil>

            <Oddil nadpis="Jak to bude probíhat">
              <Kroky
                kroky={[
                  {
                    nazev: "Necháte nám kontakt",
                    text: "Vyplníte krátký formulář dole na stránce. K ničemu vás nezavazuje.",
                  },
                  {
                    nazev: "Přijedete se podívat",
                    text: "Každou rodinu provedeme zvlášť, klidně i s dětmi. Termíny prohlídky navrhujete vy.",
                  },
                  {
                    nazev: "Domluvíme dny a podepíšeme smlouvu",
                    text: "Smlouvu, provozní řád i ceník dostanete předem, abyste si je mohli v klidu projít.",
                  },
                ]}
              />
            </Oddil>

            <Oddil nadpis="Co mezitím zařídit se školou">
              <p>
                Zápis do klubíku není zápis do školy. Dítě zůstává zapsané ve své
                kmenové škole a&nbsp;individuální vzdělávání povoluje její ředitel.
              </p>
              <Odrazky
                body={[
                  <>
                    <strong className="text-dark">Jde v září 2027 do 1. třídy?</strong>{" "}
                    Zápis do základních škol probíhá {ZAPIS.zapisDoSkol}. O&nbsp;individuální
                    vzdělávání pak požádáte ředitele školy, kam dítě přijali.
                  </>,
                  <>
                    <strong className="text-dark">Čeká ho poslední rok před školou?</strong>{" "}
                    Individuální vzdělávání oznamujete mateřské škole nejpozději tři
                    měsíce před začátkem školního roku, tedy {ZAPIS.oznameniSkolce}.
                  </>,
                  <>
                    <strong className="text-dark">Už do školy chodí?</strong>{" "}
                    Žádost podáváte řediteli jeho školy. Nejlepší je mít ji hotovou
                    ještě před prázdninami.
                  </>,
                ]}
              />
              <p>
                Celý postup najdete na stránce{" "}
                <Odkaz href="/jak-zacit-s-domskolou">Jak začít s domškolou</Odkaz>.
              </p>
            </Oddil>

            <Oddil nadpis="Časté otázky k zápisu">
              <Otazky otazky={OTAZKY} />
            </Oddil>
          </div>

          <section id="kontakt" className="relative scroll-mt-28 pt-16 pb-28 sm:pt-24 sm:pb-40">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-[2.1rem] leading-[1.05] sm:text-5xl font-extrabold text-dark mb-4">
                Mám zájem o <span className="text-forest squiggle">místo</span>
              </h2>
              <p className="text-brown leading-relaxed mb-8 text-lg">
                Napište nám pár řádků, my se vám ozveme a&nbsp;domluvíme se na
                prohlídce. Raději po telefonu? Volejte{" "}
                <a href={`tel:${KLUB.telefon}`} className="font-bold text-forest hover:text-forest-light whitespace-nowrap">
                  {KLUB.telefonText}
                </a>
                .
              </p>
              <div className="relative bg-white rounded-[2rem] p-6 sm:p-10 shadow-lift">
                <ContactForm
                  vychoziZprava={`Máme zájem o místo ${ZAPIS.od} (školní rok ${ZAPIS.rok}).`}
                  popisekRocniku={`Ročník ${ZAPIS.od}`}
                />
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
      <Maskot />
      <StickyCta
        akce={[
          { label: "Domluvit prohlídku", href: "/prohlidky" },
          { label: "Mám zájem o místo", href: "#kontakt", hlavni: true },
        ]}
        schovatU={["kontakt"]}
      />
    </>
  );
}
