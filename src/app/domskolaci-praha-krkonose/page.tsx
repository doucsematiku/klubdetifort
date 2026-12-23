import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import StickyCta from "@/components/design/StickyCta";
import Maskot from "@/components/maskot/Maskot";
import {
  DalsiStranky,
  Fakta,
  Hlavicka,
  Kroky,
  Oddil,
  Odkaz,
  Otazky,
  Vyzva,
} from "@/components/TextovaStranka";
import { KLUB, STRANKA, ZAPIS, type Otazka } from "@/lib/klub";
import { metadataStranky } from "@/lib/metadata-stranky";
import { drobeckyLd, otazkyLd } from "@/lib/strukturovana-data";

/** Stránka pro rodiny, které žijí část týdne v Praze a část na horách. */
export const metadata = metadataStranky({
  titulek: "Domškoláci mezi Prahou a Krkonošemi | Klub dětí Fořt",
  popis:
    "Pracujete v Praze a část týdne trávíte v Krkonoších? Děti na individuálním vzdělávání k nám můžou jezdit třeba jen v pondělí. Dítě zůstává zapsané na své škole, klidně v Praze.",
  cesta: "/domskolaci-praha-krkonose",
});

const OTAZKY: Otazka[] = [
  {
    q: "Může být dítě zapsané na škole v Praze a jezdit do klubu v Krkonoších?",
    a: "Ano. Důležité je, aby mu ředitel pražské školy povolil individuální vzdělávání. Přezkoušení pak probíhá v té škole, kde je dítě zapsané, tedy v Praze.",
    odkaz: { href: "/jak-zacit-s-domskolou", text: "Jak začít s domškolou" },
  },
  {
    q: "Stačí opravdu jeden den v týdnu?",
    a: "Ano. Můžete jezdit jeden, dva nebo tři dny v týdnu, od pondělí do středy.",
  },
  {
    q: "Který den se hodí, když jezdíme na hory na víkend?",
    a: "Nejspíš pondělí, protože navazuje na víkend. Děti jsou u nás od osmi do čtyř a večer můžete být zpátky v Praze.",
  },
  {
    q: "Jak dlouho se k vám jede z Prahy?",
    a: "Autem zhruba dvě hodiny, je to asi 140 kilometrů. Z Vrchlabí jste pak u nás za 12 minut.",
  },
];

export default function DomskolaciPrahaKrkonosePage() {
  return (
    <>
      <JsonLd data={drobeckyLd("Napůl v Praze, napůl v Krkonoších", "/domskolaci-praha-krkonose")} />
      <JsonLd data={otazkyLd(OTAZKY)} />
      <Header />

      <main className="flex-1 bg-cream">
        <Hlavicka
          stitek="Pro domškoláky z Prahy"
          nadpis={
            <>
              Napůl v&nbsp;Praze, <span className="text-orange">napůl v&nbsp;Krkonoších</span>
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
            Pracujete v&nbsp;Praze a&nbsp;pár dní v&nbsp;týdnu trávíte na horách? Děti na
            individuálním vzdělávání k&nbsp;nám můžou jezdit třeba jen jednou týdně.
            Budou tu mít partu kamarádů, zvířata a&nbsp;celou farmu na objevování.
          </p>
        </Hlavicka>

        <div className="relative grain">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-28 sm:pt-16 sm:pb-40 space-y-14 sm:space-y-20">
            <Oddil nadpis="Jak může vypadat váš týden">
              <p>
                Klubík je otevřený od pondělí do středy, vždycky od 8 do 16 hodin. Kolik
                dní z&nbsp;toho využijete, je na vás.
              </p>
              <Kroky
                cislovat={false}
                kroky={[
                  {
                    nazev: "Prodloužený víkend",
                    text: "V neděli zůstanete na horách, v pondělí jsou děti v klubíku a večer jedete zpátky do Prahy.",
                  },
                  {
                    nazev: "Začátek týdne tady, zbytek v Praze",
                    text: "Děti jsou u nás dva nebo tři dny, vy mezitím pracujete na dálku. Od čtvrtka jste zase v Praze.",
                  },
                  {
                    nazev: "Hory jako domov, Praha kvůli práci",
                    text: "Jeden z vás dojíždí za prací a děti mají v Krkonoších svoje kamarády a pravidelný program.",
                  },
                ]}
              />
            </Oddil>

            <Oddil nadpis="A co škola v Praze?">
              <p>
                Dítě může zůstat zapsané na své škole, i&nbsp;když je v&nbsp;Praze.
                Individuální vzdělávání mu povoluje ředitel této školy a&nbsp;jednou za
                pololetí tam jde na přezkoušení. S&nbsp;klubíkem uzavíráte vlastní
                smlouvu, na zápisu ve škole se tím nic nemění.
              </p>
              <p>
                Celý postup jsme sepsali na stránce{" "}
                <Odkaz href="/jak-zacit-s-domskolou">Jak začít s domškolou</Odkaz>.
              </p>
            </Oddil>

            <Oddil nadpis="Kdy to smysl nedává">
              <p>
                Řekneme to rovnou: jezdit kvůli jednomu dni z&nbsp;Prahy a&nbsp;zase zpátky
                se nevyplatí, cesta trvá zhruba dvě hodiny tam a&nbsp;dvě zpět. Klubík je
                pro rodiny, které v&nbsp;Krkonoších část týdne opravdu jsou. Mají tu
                chalupu, byt nebo třeba babičku.
              </p>
            </Oddil>

            <Oddil nadpis="V kostce">
              <Fakta
                radky={[
                  {
                    co: "Pro koho",
                    jak: "Děti na individuálním vzdělávání (domškoláci), od předškoláků do 5. třídy",
                  },
                  { co: "Kdy", jak: "Pondělí až středa, 8–16 hodin, stačí jeden den v týdnu" },
                  { co: "Z Prahy", jak: "Zhruba 2 hodiny autem, asi 140 km" },
                  { co: "Kolik dětí", jak: `Nejvýš ${KLUB.nejvicDeti} ve skupince` },
                  { co: "Cena", jak: `${KLUB.cenaOd}, oběd ${KLUB.obed}` },
                  { co: "Kde", jak: `BIO farma Fořt, ${KLUB.adresa}` },
                ]}
              />
            </Oddil>

            <Oddil nadpis="Časté otázky rodin z Prahy">
              <Otazky otazky={OTAZKY} />
            </Oddil>

            <Oddil nadpis="Kam dál">
              <DalsiStranky stranky={[STRANKA.zapis, STRANKA.krkonose]} />
            </Oddil>

            <Vyzva nadpis="Zastavte se, až tu budete">
              <p>
                Chystáte se na hory? Domluvte si prohlídku na den, kdy tu stejně
                budete. Provedeme vás farmou i&nbsp;klubíkem.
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
