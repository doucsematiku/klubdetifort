import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import StickyCta from "@/components/design/StickyCta";
import Maskot from "@/components/maskot/Maskot";
import {
  DalsiStranky,
  Dojezdy,
  Fakta,
  Fotky,
  Hlavicka,
  Oddil,
  Odkaz,
  Odrazky,
  Otazky,
  Vyzva,
} from "@/components/TextovaStranka";
import { DOJEZDY, KLUB, STRANKA, ZAPIS, type Otazka } from "@/lib/klub";
import { metadataStranky } from "@/lib/metadata-stranky";
import { drobeckyLd, klubLd, otazkyLd } from "@/lib/strukturovana-data";

/** Stránka pro rodiny z okolí: Vrchlabí, Hostinné, Trutnov, Jilemnice… */
export const metadata = metadataStranky({
  titulek: "Domškoláci Vrchlabí, Trutnov a okolí | Klub dětí Fořt v Krkonoších",
  popis:
    "Klub pro děti na individuálním (domácím) vzdělávání na BIO farmě Fořt. 12 minut od Vrchlabí a Hostinného, 20 od Jilemnice, 25 od Trutnova. Od předškoláků do 5. třídy, nejvýš 10 dětí.",
  cesta: "/domskolaci-krkonose",
});

const OTAZKY: Otazka[] = [
  {
    q: "Je u Vrchlabí klub nebo skupina pro domškoláky?",
    a: "Ano. Klub dětí Fořt je na BIO farmě Fořt, 12 minut autem od Vrchlabí i Hostinného. Děti na individuálním vzdělávání sem jezdí 1 až 3 dny v týdnu a zůstávají zapsané ve své kmenové škole.",
  },
  {
    q: "Kam můžou jezdit domškoláci z Trutnova?",
    a: "Z Trutnova je to k nám na farmu 25 minut autem. Když se vám nehodí jezdit častěji, stačí jeden den v týdnu.",
  },
  {
    q: "Berete i předškoláky?",
    a: "Ano, předškoláci se přidávají ke skupince na stejný program. Nejsme ale mateřská škola, takže povinný předškolní rok si domlouváte se školkou, kam je dítě přijaté.",
  },
  {
    q: "Dá se přijít i během školního roku?",
    a: "Ano, když je ve skupince volné místo. Ozvěte se nám a přijeďte se podívat, hned vám řekneme, jak to právě vypadá.",
  },
  {
    q: "Musí mít dítě povolené individuální vzdělávání?",
    a: "Školáci ano, protože k nám jezdí ve dnech, kdy je jinak škola. Povoluje ho ředitel školy, kde je dítě zapsané.",
    odkaz: { href: "/jak-zacit-s-domskolou", text: "Jak začít s domškolou krok za krokem" },
  },
];

export default function DomskolaciKrkonosePage() {
  return (
    <>
      <JsonLd data={klubLd()} />
      <JsonLd data={drobeckyLd("Klub pro domškoláky v Krkonoších", "/domskolaci-krkonose")} />
      <JsonLd data={otazkyLd(OTAZKY)} />
      <Header />

      <main className="flex-1 bg-cream">
        <Hlavicka
          stitek="Vrchlabí · Hostinné · Trutnov · Jilemnice"
          nadpis={
            <>
              Klub pro <span className="text-orange">domškoláky</span> v&nbsp;Krkonoších
            </>
          }
          tlacitka={
            <>
              <Link href="/prohlidky" className="btn btn-sun btn-shine">
                Domluvit prohlídku
              </Link>
              <Link href="/zapis" className="btn btn-glass">
                Zápis na {ZAPIS.rok}
              </Link>
            </>
          }
        >
          <p>
            Vzděláváte děti doma a&nbsp;hledáte pro ně partu? Na BIO farmě Fořt mezi
            Vrchlabím a&nbsp;Trutnovem se scházejí děti na individuálním vzdělávání,
            od předškoláků do 5.&nbsp;třídy. Jezdí k&nbsp;nám jeden až tři dny v&nbsp;týdnu.
          </p>
        </Hlavicka>

        <div className="relative grain">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-28 sm:pt-16 sm:pb-40 space-y-14 sm:space-y-20">
            <Oddil nadpis="V kostce">
              <Fakta
                radky={[
                  {
                    co: "Pro koho",
                    jak: "Děti na individuálním vzdělávání (domškoláci), od předškoláků do 5. třídy",
                  },
                  {
                    co: "Kdy",
                    jak: "Pondělí až středa, 8–16 hodin. Vybíráte si jeden, dva nebo tři dny v týdnu.",
                  },
                  { co: "Kolik dětí", jak: `Nejvýš ${KLUB.nejvicDeti} ve skupince` },
                  { co: "Kde", jak: `BIO farma Fořt, ${KLUB.adresa}` },
                  { co: "Cena", jak: `${KLUB.cenaOd}, oběd ${KLUB.obed}` },
                  {
                    co: "Volná místa",
                    jak: (
                      <>
                        Letos podle volného místa ve skupince. Na další školní rok běží{" "}
                        <Odkaz href="/zapis">zápis {ZAPIS.rok}</Odkaz>.
                      </>
                    ),
                  },
                ]}
              />
            </Oddil>

            <Oddil nadpis="Odkud se k nám dobře dojíždí" id="dojezd">
              <p>
                Farma je ve Fořtu, části Černého Dolu, mezi Vrchlabím a&nbsp;Rudníkem.
                Autem to k&nbsp;nám trvá přibližně:
              </p>
              <Dojezdy radky={DOJEZDY} />
              <p>
                Jezdíte na hory z&nbsp;Prahy jen na část týdne? I&nbsp;to se dá skloubit,
                podívejte se na stránku{" "}
                <Odkaz href="/domskolaci-praha-krkonose">Napůl v Praze, napůl v Krkonoších</Odkaz>.
              </p>
            </Oddil>

            <Oddil nadpis="Co tu děti čeká">
              <p>
                Doma se dá naučit spousta věcí, jen parta kamarádů se tam shání hůř.
                Tady ji děti najdou, a&nbsp;k&nbsp;ní celou farmu na objevování.
              </p>
              <Odrazky
                body={[
                  <>
                    <strong className="text-dark">Farma kolem dokola.</strong> Krávy, koně,
                    slepice, prasátka… a&nbsp;vlastní záhon, o&nbsp;který se děti starají.
                  </>,
                  <>
                    <strong className="text-dark">Bádání.</strong> Pokusy, měření, mapy
                    i&nbsp;divadlo. V&nbsp;září děti třeba poznávaly houby a&nbsp;sledovaly,
                    jak klíčí semínka.{" "}
                    <Odkaz href="/ze-zivota-klubiku">Podívejte se, jak to vypadalo</Odkaz>.
                  </>,
                  <>
                    <strong className="text-dark">Hodně času venku.</strong> Park se starými
                    stromy, les, louky, rybníky a&nbsp;potůčky máme kousek od dveří.
                  </>,
                  <>
                    <strong className="text-dark">Společný oběd z&nbsp;farmy.</strong>{" "}
                    V&nbsp;Demeter kvalitě a&nbsp;u&nbsp;jednoho stolu.
                  </>,
                  <>
                    <strong className="text-dark">Teplo, když je venku zima.</strong>{" "}
                    Badatelská místnost, společenská místnost s&nbsp;kamny a&nbsp;velkým
                    stolem a&nbsp;hala na pohyb.
                  </>,
                ]}
              />
              <div className="pt-4">
                <Fotky
                  fotky={[
                    {
                      src: "/images/klubik/klubik-38.jpg",
                      alt: "Děti kreslí a zapisují si vlastní pozorování venku",
                    },
                    {
                      src: "/images/klubik/klubik-27.jpg",
                      alt: "Děti krájí jablka na svačinu u venkovního stolu",
                    },
                    {
                      src: "/images/klubik/klubik-51.jpg",
                      alt: "Děti zkoumají nález venku v parku",
                    },
                  ]}
                />
              </div>
            </Oddil>

            <Oddil nadpis="Jak to funguje se školou">
              <p>
                Nejsme škola a&nbsp;žádnou nenahrazujeme. Dítě zůstává zapsané ve své
                kmenové škole, za jeho vzdělávání odpovídáte vy a&nbsp;jednou za pololetí
                jde ve škole na přezkoušení. My přidáváme místo, partu a&nbsp;průvodce,
                který děti celým dnem provází.
              </p>
              <p>
                Kmenovou školu si vybíráte sami a&nbsp;nemusí být ve vašem městě.
                S&nbsp;domškolou teprve začínáte? Pomůže vám náš{" "}
                <Odkaz href="/jak-zacit-s-domskolou">přehled krok za krokem</Odkaz>.
              </p>
            </Oddil>

            <Oddil nadpis="Časté otázky">
              <Otazky otazky={OTAZKY} />
            </Oddil>

            <Oddil nadpis="Kam dál">
              <DalsiStranky
                stranky={[
                  STRANKA.zapis,
                  STRANKA.jakZacit,
                  {
                    href: "/ze-zivota-klubiku",
                    nazev: "Ze života klubíku",
                    popis: "Co děti v klubu dělají, i s fotkami.",
                  },
                  {
                    href: "/galerie",
                    nazev: "Galerie",
                    popis: "Podívejte se na farmu, park a naše místnosti.",
                  },
                ]}
              />
            </Oddil>

            <Vyzva nadpis="Přijeďte se podívat">
              <p>
                Nejvíc vám řekne návštěva. Farmou vás provedeme osobně, každou rodinu
                zvlášť, a&nbsp;termíny navrhujete vy.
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
