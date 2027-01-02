/**
 * Medailonky průvodkyň — zatím ve stavu NÁVRH.
 * Stránka /pruvodkyne je schovaná pod kódem, dokud návrh neschválí
 * ředitel a pak samy průvodkyně (formulář na stránce).
 */

export const MEDAILONEK_KOD = "4321";
/** Jméno cookie, do které si prohlížeč uloží zadaný kód. */
export const MEDAILONEK_COOKIE = "medailonky_kod";

/**
 * popis = alt text pro čtečky, na stránce se nevypisuje.
 * pozice = kam se má ořez v rámečku dívat (CSS object-position), když
 * je obličej mimo horní třetinu fotky.
 */
export type Fotka = { src: string; popis: string; pozice?: string };

/** Krátký údaj s ikonou — to, co rodiče zajímá nejdřív. */
export type Fakt = {
  ikona: "vzdelani" | "praxe" | "bavi" | "pravidla";
  nadpis: string;
  text: string;
};

/** Pevná mezera za jednopísmennou předložkou a za „1.“, ať nezůstanou samy na konci řádku. */
const bezSirotku = (s: string) => s.replace(/(?<=^|\s)([kvszouaiKVSZOUAI]|\d\.) /g, "$1\u00A0");

export type Pruvodkyne = {
  /** klíč do formuláře souhlasu */
  id: string;
  jmeno: string;
  /** akademický titul před jménem (Nela 31. 10. 2026: Lence „Mgr.“) */
  titul?: string;
  role: string;
  /** jedna věta pod jméno — nic, co se mění podle rozpisu služeb */
  podtitul: string;
  odstavce: string[];
  /** čtyři krátké údaje, vypíšou se za druhým odstavcem */
  fakta?: Fakt[];
  /** portréty — z nich se po schválení vybere jeden */
  fotky: Fotka[];
  /** dvě fotky z klubíku pod text, ať karta není jen portrét a písmo */
  zeZivota: Fotka[];
  /** poznámka pro ni samotnou, na veřejný web se nedostane */
  otazka?: string;
};

export const PRUVODKYNE: Pruvodkyne[] = [
  {
    id: "lenka",
    jmeno: "Lenka Formánková",
    titul: "Mgr.",
    role: "průvodkyně",
    podtitul: "sociální pedagožka, maminka domškolačky",
    odstavce: [
      "Vystudovala jsem sociální pedagogiku. Opravdové studium ale popravdě začalo až po škole. Ne všechno se dá popsat pár odstavci v knihách a ne každé dítě se dá definovat zkratkou. A přesně to mě na pobývání s dětmi baví nejvíc — pestrost, vzájemné obohacování, ta neustálá bdělost k sobě, ke které nás děti svým bezprostředním žitím vedou.",
      "Prošla jsem kurzy koučinku, rétoriky a improvizace. Mám dlouhodobé zkušenosti s domškoláckými skupinkami, vedu zážitkové a tvořivé kurzy pro děti i veřejné dílničky a navrhuji a vyrábím tvořivé sady pro děti.",
      "Jsem maminkou osmileté domškolačky. Domškoláctví vidím jako jednu z možností, kterou tu děti i rodiče mají — nám se do života hodila nejvíc. S dcerkou díky němu trávíme spoustu času spolu, jsme spojené s každodenním děním, s praktickými radostmi i starostmi. A to je z mého pohledu do života to nejcennější, zvlášť v době AI technologií.",
      "S dětmi jsem ráda venku. Poznáváme spolu to, co k nám bezprostředně promlouvá, co máme na dosah ruky. Reaguji na to, co děti zajímá, a v tom je pak podporuji. Ráda je inspiruji k tvorbě z přírodních materiálů, ráda s nimi jen tak pobývám. Cennější než vědomosti jsou pro mě živé interakce, cennější než vysvětlování je zážitek.",
      "Vedu děti ke kreativitě, ke kritickému myšlení, k odvaze vyjádřit se a ukázat se ve své plné kráse. Děti jsou pro mě plnohodnotné bytosti a parťáci — a i já jsem v jejich přítomnosti autentická a transparentní. V prostoru, který spolu vytváříme, může být každý sám za sebe, a přesto to jako celek ladí.",
    ],
    fotky: [
      { src: "/images/pruvodkyne/lenka-1.jpg", popis: "portrét" },
      {
        src: "/images/pruvodkyne/lenka-2.jpg",
        popis: "portrét v přírodě",
        pozice: "32% 35%",
      },
    ],
    zeZivota: [
      { src: "/images/klubik/klubik-16.jpg", popis: "společné dílo dětí rozvěšené v parku" },
      { src: "/images/klubik/klubik-03.jpg", popis: "děti na kamenném stole v parku" },
      { src: "/images/klubik/klubik-50.jpg", popis: "brouzdání v potoce" },
    ],
    otazka:
      "Text vychází z vašeho dokumentu, jen je učesaný do odstavců a s opravenými překlepy. Obě profilovky jsme nechali vedle sebe.",
  },
  {
    // text i fotky schválila Lilly 29. 12. 2026
    id: "lilly",
    jmeno: "Lilly Beranová",
    titul: "Mgr.",
    role: "průvodkyně",
    podtitul: "vystudovaná učitelka, maminka sedmiletého synka",
    odstavce: [
      "Jsem vystudovaná učitelka a teď průvodkyně v klubíku. S dětmi jsem ráda venku a záleží mi na tom, aby věcem rozuměly a mohly je samy objevovat.",
      "Děti jsou pro mě malí přátelé. Hledala jsem místo, kde je jim dobře, kde mohou svobodně objevovat svět a být samy sebou.",
      "Mám ráda přírodu a zvířata. Při studiu jsem se starala o papoušky šedé a pomáhala zkoumat, jak přemýšlejí. Doma máme dvě kočky, králíka a morče. Se synkem rádi poznáváme okolí Jilemnice.",
      "Chovejme se k sobě hezky. Lilly",
    ].map(bezSirotku),
    fakta: [
      {
        ikona: "vzdelani" as const,
        nadpis: "Vzdělání",
        text: "Dějepis a společenské vědy jsem vystudovala na pedagogické fakultě v Liberci, předtím na Univerzitě Karlově.",
      },
      {
        ikona: "praxe" as const,
        nadpis: "Praxe s dětmi",
        text: "Učila jsem na gymnáziu v Jilemnici a byla třídní v primě. Vedla jsem kroužky Věda nás baví pro 1. stupeň a děti na příměstských táborech.",
      },
      {
        ikona: "bavi" as const,
        nadpis: "Co mě baví",
        text: "Zpěv, hra na ukulele, tvoření a projekty, ve kterých si děti zkusí věci z běžného života. A procházky s dětmi, třeba za kozlíky a krávami.",
      },
      {
        ikona: "pravidla" as const,
        nadpis: "Volnost a ohleduplnost",
        text: "Děti potřebují prostor objevovat a postupně se osamostatnit. Svoboda ale jde ruku v ruce s ohleduplností k ostatním.",
      },
    ].map((f) => ({ ...f, text: bezSirotku(f.text) })),
    fotky: [
      { src: "/images/pruvodkyne/lilly-1.jpg", popis: "portrét" },
      { src: "/images/pruvodkyne/lilly-2.jpg", popis: "v přírodě" },
    ],
    zeZivota: [
      { src: "/images/klubik/klubik-47.jpg", popis: "děti u potoka" },
      { src: "/images/klubik/klubik-31.jpg", popis: "opékání těsta nad ohněm" },
      { src: "/images/klubik/klubik-38.jpg", popis: "malování na dece" },
    ],
  },
  {
    // text schválila Lucie 1. 1. 2027
    id: "lucie",
    jmeno: "Lucie Frantová",
    titul: "Ing.",
    role: "průvodkyně",
    podtitul: "vystudovaná krajinná inženýrka, chovatelka koz",
    odstavce: [
      "Ekologické výchově jsem se věnovala už při škole a potom jako lektorka. Miluji dlouhé procházky krkonošskou přírodou.",
      "Narodila jsem se v Praze, ale už 25 let žiji s rodinou v Krkonoších. Zajímá mě ekologie, zdravé životní prostředí, zdravé jídlo a lokální soběstačnost.",
      "Těším se na vaše děti. Lucie",
    ].map(bezSirotku),
    fakta: [
      {
        ikona: "vzdelani" as const,
        nadpis: "Vzdělání",
        text: "Krajinné inženýrství jsem vystudovala na Lesnické fakultě v Praze na Suchdole.",
      },
      {
        ikona: "praxe" as const,
        nadpis: "Praxe s dětmi",
        text: "Pracovala jsem jako lektorka ve středisku ekologické výchovy SEVER v Horním Maršově. Ve Vrchlabí jsem doučovala matematiku k přijímačkám.",
      },
      {
        ikona: "bavi" as const,
        nadpis: "Co mě baví",
        text: "Tvoření z přírodních materiálů, nejraději z vlny. Ráda pracuji i s drátem a korálky.",
      },
      {
        ikona: "pravidla" as const,
        nadpis: "Kozy a domácí sýr",
        text: "S mužem chováme kozy, které spásají louky národního parku. Z jejich mléka vyrábíme v sezóně čerstvý sýr.",
      },
    ].map((f) => ({ ...f, text: bezSirotku(f.text) })),
    fotky: [{ src: "/images/pruvodkyne/lucie-1.jpg", popis: "portrét se psem" }],
    zeZivota: [
      { src: "/images/pruvodkyne/lucie-2.jpg", popis: "Lucie v Krkonoších, v pozadí Sněžka" },
      { src: "/images/klubik/klubik-23.jpg", popis: "ozdoba z drátu a kamínků" },
      { src: "/images/klubik/klubik-51.jpg", popis: "společné zkoumání nálezu na dece" },
    ],
  },
];
