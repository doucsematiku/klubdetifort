/**
 * Údaje o klubíku na jednom místě. Berou si je stránky pro domškoláky, zápis
 * i data pro vyhledávače (src/lib/strukturovana-data.ts).
 *
 * Patří sem jen to, co platí i jinde na webu. Když se změní cena, dny nebo
 * počet dětí, stačí to opravit tady a na hlavní stránce (sekce Program).
 */
export const WEB = "https://klubdetifort.cz";

export const KLUB = {
  nazev: "Klub dětí Fořt",
  dalsiNazvy: [
    "Klubík Fořt",
    "Klub dětí Farma Fořt",
    "Vzdělávací klub na BIO farmě Fořt",
  ],
  provozovatel: "Vzdělávací centrum Doučse z.s.",
  ico: "22201581",
  ulice: "Fořt 29",
  psc: "543 44",
  obec: "Černý Důl",
  adresa: "Fořt 29, 543 44 Černý Důl – Rudník u Vrchlabí",
  gps: { lat: 50.5975765, lon: 15.6930419 },
  telefon: "+420775917363",
  telefonText: "775 917 363",
  email: "reditel@doucse.cz",
  facebook: "https://facebook.com/klubdetifarmafort",
  instagram: "https://www.instagram.com/klub_deti_farma_fort/",
  cenaOd: "od 2 133 Kč měsíčně",
  obed: "60–80 Kč podle věku dítěte",
  nejvicDeti: 10,
} as const;

/**
 * Školní rok, na který běží zápis (stránka /zapis, menu, hlavní stránka).
 * Pro další rok stačí přepsat tyhle řádky.
 */
export const ZAPIS = {
  rok: "2027/2028",
  od: "od září 2027",
  /** zápis do základních škol — § 36 odst. 4 školského zákona */
  zapisDoSkol: "od 15. ledna do 15. února 2027",
  /** § 34b: oznámení mateřské škole nejpozději 3 měsíce před školním rokem */
  oznameniSkolce: "do konce května 2027",
} as const;

export type Stranka = { href: string; nazev: string; popis: string };

/** Stránky pro domškoláky: menu, patička a kartičky „Kam dál". */
export const STRANKA = {
  zapis: {
    href: "/zapis",
    nazev: `Zápis na školní rok ${ZAPIS.rok}`,
    popis: "Počet míst je omezený, zájem nám můžete dát vědět už teď.",
  },
  krkonose: {
    href: "/domskolaci-krkonose",
    nazev: "Klub pro domškoláky v Krkonoších",
    popis: "Jak to u nás chodí, co děti čeká a odkud se dobře dojíždí.",
  },
  praha: {
    href: "/domskolaci-praha-krkonose",
    nazev: "Napůl v Praze, napůl v Krkonoších",
    popis: "Pro rodiny, které jsou na horách jen část týdne.",
  },
  jakZacit: {
    href: "/jak-zacit-s-domskolou",
    nazev: "Jak začít s domškolou",
    popis: "Žádost, přezkoušení a termíny podle zákona, krok za krokem.",
  },
} satisfies Record<string, Stranka>;

/** Dojezd autem do Fořtu. */
export const DOJEZDY: { odkud: string; cas: string }[] = [
  { odkud: "Černý Důl, Lánov, Rudník", cas: "do 10 minut" },
  { odkud: "Vrchlabí", cas: "12 minut" },
  { odkud: "Hostinné", cas: "12 minut" },
  { odkud: "Jilemnice", cas: "20 minut" },
  { odkud: "Janské Lázně, Svoboda nad Úpou", cas: "asi 20 minut" },
  { odkud: "Trutnov", cas: "25 minut" },
  {
    odkud: "Špindlerův Mlýn, Pec pod Sněžkou, Dvůr Králové nad Labem, Nová Paka",
    cas: "do 40 minut",
  },
  { odkud: "Hradec Králové", cas: "něco přes hodinu" },
  { odkud: "Praha", cas: "zhruba 2 hodiny" },
];

export type Otazka = {
  q: string;
  a: string;
  odkaz?: { href: string; text: string };
};

/** Otázky v sekci „Pro rodiče" na hlavní stránce. */
export const OTAZKY_HLAVNI: Otazka[] = [
  {
    q: "Pro koho klubík je?",
    a: "Pro děti na individuálním vzdělávání (domškoláky), od předškoláků do 5. třídy. Jezdí k nám 1 až 3 dny v týdnu, od pondělí do středy, a ve skupince je nejvýš deset dětí.",
  },
  {
    q: "Jak funguje individuální vzdělávání?",
    a: "Vaše dítě zůstává zapsáno na kmenové škole a absolvuje pravidelná pololetní přezkoušení. Vy jako rodiče zůstáváte hlavními garanty vzdělávání. My poskytujeme inspirativní prostředí, zázemí a metodickou podporu.",
    odkaz: { href: "/jak-zacit-s-domskolou", text: "Jak začít s domškolou krok za krokem" },
  },
  {
    q: "Odkud se k vám dá dojíždět?",
    a: "Z Vrchlabí i z Hostinného jste u nás autem za 12 minut, z Jilemnice za 20 a z Trutnova za 25. Jezdí k nám i rodiny, které žijí napůl v Krkonoších a napůl v Praze.",
    odkaz: { href: "/domskolaci-krkonose", text: "Domškoláci z Vrchlabí, Trutnova a okolí" },
  },
  {
    q: "Stačí jeden den v týdnu?",
    a: "Ano. Vybíráte si jeden, dva nebo tři pevné dny v týdnu, od pondělí do středy. Jeden den se hodí i rodinám, které jsou v Krkonoších jen část týdne a pak se vracejí do Prahy.",
    odkaz: { href: "/domskolaci-praha-krkonose", text: "Napůl v Praze, napůl v Krkonoších" },
  },
  {
    q: "Přijímáte už na školní rok 2027/2028?",
    a: "Ano, zápis na školní rok 2027/2028 je otevřený a počet míst je omezený. Kdo má zájem o místo od září 2027, může nám nechat kontakt už teď.",
    odkaz: { href: "/zapis", text: "Zápis na školní rok 2027/2028" },
  },
  {
    q: "Kdo jsou průvodci?",
    a: "Naši průvodci nejsou učiteli ve smyslu školského zákona. Jsou to mentoři, kteří dětem pomáhají s jejich individuálními plány a rozvojem. Provází je na cestě poznáním s laskavostí a respektem.",
    odkaz: { href: "/pruvodkyne", text: "Poznejte naši průvodkyni" },
  },
  {
    q: "Nemáme ještě schválené IV. Pomůžete nám?",
    a: "Ano. Pomůžeme vám s procesem přihlášení k individuálnímu vzdělávání i s hledáním vhodné kmenové školy. Stačí se nám ozvat.",
  },
  {
    q: "Jste komunitní škola nebo lesní školka?",
    a: "Ani jedno. Jsme klub pro domškoláky na BIO farmě: školu nenahrazujeme a dítě zůstává zapsané ve své kmenové škole. Hodně času ale trávíme venku a držíme se v malé skupince.",
  },
  {
    q: "Jaký je právní rámec?",
    a: "Jsme komunitní vzdělávací program spolku Vzdělávací centrum Doučse z.s. Nejsme školou, mateřskou školou ani registrovanou dětskou skupinou. Účast probíhá na základě soukromoprávní smlouvy.",
  },
  {
    q: "Kde se to nachází?",
    a: "BIO farma Fořt leží v Černém Dole u Rudníku, nedaleko Vrchlabí, přímo v srdci Krkonoš. Adresa: Fořt 29, 543 44.",
  },
];
