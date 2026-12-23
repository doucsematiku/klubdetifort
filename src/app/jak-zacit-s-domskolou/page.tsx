import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import StickyCta from "@/components/design/StickyCta";
import Maskot from "@/components/maskot/Maskot";
import {
  DalsiStranky,
  Hlavicka,
  Kroky,
  Oddil,
  Odkaz,
  Odrazky,
  Otazky,
  Vyzva,
} from "@/components/TextovaStranka";
import { STRANKA, ZAPIS, type Otazka } from "@/lib/klub";
import { metadataStranky, OG_OBRAZEK } from "@/lib/metadata-stranky";
import { clanekLd, drobeckyLd, otazkyLd } from "@/lib/strukturovana-data";

/**
 * Průvodce začátkem domškoly. Fakta jsou ze školského zákona (§ 34b, § 36
 * a § 41), ověřená ve znění účinném od 1. 1. 2027. Při změně zákona opravit
 * text i datum UPRAVENO.
 */
const NADPIS = "Jak začít s domškolou";
const POPIS =
  "Domškola je hovorový název pro individuální vzdělávání. Co patří do žádosti, kdo o ní rozhoduje, kdo může dítě vzdělávat, jak je to s přezkoušením a jaké jsou termíny pro rok 2027.";
const CESTA = "/jak-zacit-s-domskolou";
const VYDANO = "2026-12-24";
const UPRAVENO = "2026-12-24";
const ZAKON = "https://www.zakonyprolidi.cz/cs/2004-561";

export const metadata = metadataStranky({
  titulek: "Jak začít s domškolou: postup krok za krokem | Klub dětí Fořt",
  popis: POPIS,
  cesta: CESTA,
});

const OTAZKY: Otazka[] = [
  {
    q: "Jaký je rozdíl mezi domškolou, domácím a individuálním vzděláváním?",
    a: "Žádný, mluví se o tomtéž. Školský zákon používá název individuální vzdělávání, domškola a domácí vzdělávání jsou jeho hovorová označení.",
  },
  {
    q: "Dá se s domškolou začít i během školního roku?",
    a: "Ano. V žádosti uvádíte ročník, případně pololetí, na které o individuální vzdělávání žádáte. Začít se tedy dá třeba od druhého pololetí, termín si domluvte s ředitelem školy.",
  },
  {
    q: "Může domškolák chodit do klubu nebo komunitní skupiny?",
    a: "Ano. Za vzdělávání dál odpovídají rodiče a dítě zůstává zapsané ve své škole. Klub mu přidává kamarády, prostředí a společný program.",
    odkaz: { href: "/domskolaci-krkonose", text: "Klub pro domškoláky v Krkonoších" },
  },
  {
    q: "Potřebujeme k žádosti vyjádření poradny?",
    a: "Školský zákon ho mezi přílohami žádosti uvádí. Zeptejte se proto ředitele školy, v jaké podobě ho chce, a do poradny se objednejte s předstihem.",
  },
  {
    q: "Kdo smí dítě na prvním stupni vzdělávat?",
    a: "Rodič nebo jiný člověk, který má aspoň střední vzdělání s maturitou. Na druhém stupni zákon vyžaduje vysokoškolské vzdělání.",
  },
];

export default function JakZacitPage() {
  return (
    <>
      <JsonLd
        data={clanekLd({
          nadpis: `${NADPIS}: postup krok za krokem`,
          popis: POPIS,
          cesta: CESTA,
          obrazek: OG_OBRAZEK.url,
          vydano: VYDANO,
          upraveno: UPRAVENO,
        })}
      />
      <JsonLd data={drobeckyLd(NADPIS, CESTA)} />
      <JsonLd data={otazkyLd(OTAZKY)} />
      <Header />

      <main className="flex-1 bg-cream">
        <Hlavicka
          stitek="Průvodce pro rodiče"
          nadpis={
            <>
              Jak začít <span className="text-orange">s&nbsp;domškolou</span>
            </>
          }
        >
          <p>
            Domškola je hovorový název pro individuální vzdělávání. Dítě zůstává
            zapsané ve škole, vzděláváte ho doma nebo třeba s&nbsp;pomocí klubu
            a&nbsp;jednou za pololetí jde na přezkoušení. Povoluje ji ředitel školy na
            základě vaší žádosti.
          </p>
        </Hlavicka>

        <div className="relative grain">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-28 sm:pt-16 sm:pb-40 space-y-14 sm:space-y-20">
            <Oddil nadpis="Čtyři kroky k domškole" id="postup">
              <Kroky
                kroky={[
                  {
                    nazev: "Vyberte kmenovou školu",
                    text: "Může to být škola, kam dítě už chodí, nebo jiná, která má s domškoláky zkušenosti. Nemusí být ve vašem městě, dítě do ní ale musí být přijaté.",
                  },
                  {
                    nazev: "Podejte žádost řediteli",
                    text: "Podává ji písemně rodič nebo jiný zákonný zástupce. Pevný termín zákon neurčuje, proto se ředitele zeptejte, kdy ji potřebuje mít.",
                  },
                  {
                    nazev: "Počkejte na rozhodnutí",
                    text: "Ředitel posuzuje důvody, podmínky doma, vzdělání toho, kdo bude dítě vzdělávat, a učebnice. Než rozhodne, chodí dítě do školy jako dosud.",
                  },
                  {
                    nazev: "Domluvte si přezkoušení",
                    text: "Hned na začátku se zeptejte, jak bude ve vaší škole vypadat, z čeho se bude zkoušet a jestli chtějí vidět portfolio. Budete vědět, co si během pololetí schovávat.",
                  },
                ]}
              />
            </Oddil>

            <Oddil nadpis="Co patří do žádosti" id="zadost">
              <p>Podle §&nbsp;41 školského zákona v&nbsp;ní má být:</p>
              <Odrazky
                body={[
                  "jméno, příjmení, rodné číslo a místo trvalého pobytu dítěte,",
                  "ročník, případně pololetí, na které o individuální vzdělávání žádáte,",
                  "důvody, proč o něj žádáte,",
                  "popis prostoru, pomůcek a podmínek, ve kterých se dítě bude vzdělávat,",
                  "doklad o vzdělání toho, kdo bude dítě vzdělávat,",
                  "seznam učebnic, pokud nechcete používat ty schválené ministerstvem,",
                  "další okolnosti, které můžou mít na vzdělávání vliv,",
                  "vyjádření školského poradenského zařízení (pedagogicko-psychologické poradny).",
                ]}
              />
              <p>
                Některé školy mají na žádost vlastní formulář. Vyplatí se zavolat tam
                dřív, než začnete psát.
              </p>
            </Oddil>

            <Oddil nadpis="Jak probíhá přezkoušení" id="prezkouseni">
              <p>
                Dítě skládá zkoušky za každé pololetí ve škole, kde je zapsané. Když
                se to v&nbsp;řádném termínu nepodaří, škola určí náhradní, nejpozději
                do dvou měsíců po konci pololetí.
              </p>
              <p>
                Povolení může i&nbsp;skončit, například když dítě na konci pololetí
                neprospěje nebo když o&nbsp;to sami požádáte. Pak se vrací do běžné
                výuky.
              </p>
            </Oddil>

            <Oddil nadpis="Předškoláci a zápis do 1. třídy" id="terminy-2027">
              <Odrazky
                body={[
                  <>
                    <strong className="text-dark">Povinný předškolní rok doma.</strong>{" "}
                    Tady se nežádá, ale oznamuje. Oznámení dostává ředitel školky, kam je
                    dítě přijaté, nejpozději tři měsíce před začátkem školního roku. Pro
                    rok {ZAPIS.rok} je to {ZAPIS.oznameniSkolce}. Na podzim si pak školka
                    ověří, jak se dítěti daří.
                  </>,
                  <>
                    <strong className="text-dark">Zápis do 1. třídy.</strong> V&nbsp;dubnu
                    už není. Pro děti, které jdou do školy v&nbsp;září 2027, probíhá{" "}
                    {ZAPIS.zapisDoSkol}. O&nbsp;individuální vzdělávání požádáte ředitele
                    školy, kam dítě přijali.
                  </>,
                  <>
                    <strong className="text-dark">Odklad.</strong> Pokud o&nbsp;něm
                    uvažujete, žádá se o&nbsp;něj v&nbsp;době zápisu.
                  </>,
                ]}
              />
            </Oddil>

            <Oddil nadpis="Co domškola stojí" id="naklady">
              <p>
                Učebnice má domškolák od školy stejně jako spolužáci, prvňáci k&nbsp;nim
                dostávají i&nbsp;základní školní potřeby. Ostatní výdaje platí rodina:
                pomůcky, výlety, kroužky nebo klub, kam dítě jezdí.
              </p>
            </Oddil>

            <Oddil nadpis="Domškola není jen doma" id="klub">
              <p>
                K&nbsp;domškole patří i&nbsp;kamarádi. Proto vznikají kluby
                a&nbsp;skupiny, kde se domškoláci pravidelně potkávají. Jedna taková parta jezdí i&nbsp;k&nbsp;nám na{" "}
                <Odkaz href="/domskolaci-krkonose">BIO farmu Fořt v Krkonoších</Odkaz>,
                od předškoláků do 5.&nbsp;třídy, jeden až tři dny v&nbsp;týdnu.
              </p>
            </Oddil>

            <Oddil nadpis="Časté otázky">
              <Otazky otazky={OTAZKY} />
            </Oddil>

            <section className="reveal relative overflow-hidden rounded-[1.75rem] bg-forest-pale p-6 text-[0.95rem] leading-relaxed text-brown ring-1 ring-forest/10 sm:p-8">
              <h2 className="mb-2 font-display text-lg font-bold text-dark">Odkud to víme</h2>
              <p>
                Vycházíme ze{" "}
                <Odkaz href={ZAKON}>školského zákona č. 561/2004 Sb.</Odkaz>, §&nbsp;34b
                (předškoláci), §&nbsp;36 (zápis) a&nbsp;§&nbsp;41 (individuální vzdělávání),
                ve znění účinném od 1.&nbsp;ledna 2027. Text jsme naposledy zkontrolovali
                24.&nbsp;prosince 2026.
              </p>
              <p className="mt-3">
                Nejsme škola ani právní poradna. Co přesně bude chtít vaše škola, vám
                řekne její ředitel.
              </p>
            </section>

            <Oddil nadpis="Kam dál">
              <DalsiStranky stranky={[STRANKA.krkonose, STRANKA.zapis]} />
            </Oddil>

            <Vyzva nadpis="Hledáte domškolákovi partu?">
              <p>
                Přijeďte se podívat, jak to u&nbsp;nás na farmě chodí. Každou rodinu
                provedeme zvlášť a&nbsp;termíny navrhujete vy.
              </p>
            </Vyzva>
          </div>
        </div>
      </main>

      <Footer />
      <Maskot />
      <StickyCta
        akce={[
          { label: "Domluvit prohlídku", href: "/prohlidky" },
          { label: "Mám zájem", href: "/#kontakt", hlavni: true },
        ]}
      />
    </>
  );
}
