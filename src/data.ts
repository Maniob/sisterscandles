const CAT = import.meta.glob("/src/assets/catalog/*.jpg", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;
const c = (k: string) => CAT[`/src/assets/catalog/${k}.jpg`];

import careImg from "@/assets/sections/care.jpg";
import contactImg from "@/assets/sections/contact.jpg";
import whyImg from "@/assets/sections/why.jpg";
import aboutMain from "@/assets/about/main.jpg";
import aboutSmall from "@/assets/about/small.jpg";

export const IMG = {
  hero: c("cover_flowerbox"),
  aboutMain: aboutMain,
  aboutSmall: aboutSmall,
  care: careImg,
  contact: contactImg,
  why: whyImg,
};

/* ───────────── OFERTA (z katalogu SistersCandles) ───────────── */

export type Option = { label: string; price: number };

export type Item = {
  id: string;
  name: string;
  sub?: string; // podtytuł (kolor, wersja, zapach…)
  desc: string;
  price?: number; // gdy brak — cena z `options` lub wycena indywidualna
  options?: Option[]; // warianty cenowe (np. duży / mały)
  priceLabel?: string; // etykieta zamiast liczby (np. "20 zł / 15 zł")
  img: string;
};

export type Category = {
  id: string;
  title: string;
  note: string;
  items: Item[];
};

export const GLASS: Item[] = [
  { id: "flowerbox", name: "Świąteczny Flowerbox w gablotce", sub: "Edycja Premium • woskowe kwiaty, jelonek i choinka", desc: "Efektowna kompozycja w przezroczystym pudełku ekspozycyjnym — gotowy, luksusowy prezent.", price: 150, img: c("glass1") },
  { id: "misa", name: "Misa szklana „Wesołych Świąt”", sub: "430 g • zapach: Spacer po lesie", desc: "Duża misa z ręcznie układaną zimową scenką z choinek, domków, gwiazdek i prezentów.", price: 65, img: c("glass2") },
  { id: "puzderko", name: "Świeca w karbowanym puzderku", sub: "Szklane puzderko z pokrywką i kokardką", desc: "Ryflowane puzderko wielokrotnego użytku z kompozycją pierniczków i laski cukrowej.", price: 50, img: c("glass3") },
  { id: "rozowe-szklo", name: "Świeca w różowym szkle", sub: "Karbowana miseczka szklana", desc: "Różowe szkło zdobione czerwoną gwiazdą betlejemską i biało-złotymi laskami cukrowymi.", price: 50, img: c("glass4") },
  { id: "mini-box", name: "Świąteczny mini box / bukiecik", sub: "Bukiet ze świec • woskowe kwiaty i pierniczek", desc: "Koralowo-kremowe kwiaty sojowe, biały pierniczek, śnieżynka i oszronione gałązki.", price: 50, img: c("glass5") },
  { id: "swiateczna-magia", name: "Świeca „Świąteczna Magia”", sub: "350 g • zapach: Świąteczna Magia", desc: "Duża świeca sojowa w szkle zwieńczona woskowymi figurkami Mikołaja, domków i choinki.", price: 45, img: c("glass6") },
  { id: "bombka-szklo", name: "Świeca „Bombka” w szkle", sub: "180 g • 32 h palenia • Spacer po lesie", desc: "Woskowa bombka z kokardką zatopiona w szkle lub podana na eleganckiej nóżce.", price: 40, img: c("glass7") },
  { id: "swiateczny-prezent", name: "Świeca „Świąteczny Prezent”", sub: "130 g • 26 h palenia • Spacer po lesie", desc: "Szklana świeca kryjąca wewnątrz woskowy prezencik z czerwoną, złotą lub zieloną wstążką.", price: 35, img: c("glass8") },
  { id: "szklo-3-wzory", name: "Świece w szkle (3 wzory)", sub: "Płatek Śniegu 160 g (30 h) • Choinka 145 g (28 h) • Zimowa Magia 95 g (20 h)", desc: "Trzy świąteczne warianty w niskim szkle o leśnym zapachu „Spacer po lesie”.", price: 30, img: c("glass9") },
];

export const FIGURES: Item[] = [
  { id: "zestaw-choinek-spiralnych", name: "Zestaw świątecznych choinek", sub: "Spiralne choinki w komplecie", desc: "Komplet eleganckich, skręcanych choinek w odcieniach karmelu i śmietanki.", price: 60, img: c("fig1") },
  { id: "zolnierz", name: "Żołnierz (Dziadek do Orzechów)", sub: "Złote detale i wstążeczka", desc: "Ręcznie zdobiona złotem świeca wolnostojąca o imponującej formie.", price: 40, img: c("fig2") },
  { id: "balwan", name: "Bałwan", sub: "Kremowy lub beżowy", desc: "Urocza świeca w kształcie bałwanka w dzianinowej czapce i szaliku.", price: 40, img: c("fig3") },
  { id: "zestaw-choinek-mala-duza", name: "Zestaw choinek: mała + duża", sub: "Dwie choinki warstwowe", desc: "Klasyczne plisowane choinki zwieńczone czerwonymi kokardkami.", price: 35, img: c("fig4") },
  { id: "walec", name: "Świeca walec: Jelonek / Merry", sub: "Wersja kremowa lub brązowa", desc: "Walec z bogatym reliefem leśnego jelonka lub zimowego napisu.", price: 25, img: c("fig5") },
  { id: "bombka-ryflowana", name: "Bombka ryflowana", sub: "Z kokardką i dzwoneczkiem", desc: "Dekoracyjna kula o skośnym żłobieniu, przewiązana czerwoną wstążką.", price: 25, img: c("fig6") },
  { id: "renifer-stojacy", name: "Renifer stojący", sub: "Złote rogi i dzwoneczek", desc: "Świąteczny renifer ze złotym noskiem, porożem i czerwoną obróżką.", price: 25, img: c("fig7") },
  { id: "mikolaj-stojacy", name: "Mikołaj stojący", sub: "Złoty lub srebrny pasek", desc: "Tradycyjna figurka św. Mikołaja z workiem prezentów i kokardką.", price: 20, img: c("fig8") },
  { id: "mikolaj-merry", name: "Mikołaj „Merry Christmas!”", sub: "Czapeczka w kilku kolorach", desc: "Siedzący Mikołaj trzymający serduszko ze świątecznym życzeniem.", price: 20, img: c("fig9") },
];

export const MINIS: Item[] = [
  { id: "duza-choinka", name: "Duża choinka warstwowa", sub: "Kokardka czerwona lub złota", desc: "Plisowana choinka w ciepłym, naturalnym odcieniu wosku sojowego.", price: 20, img: c("mini1") },
  { id: "bombka-kokardka", name: "Bombka kokardka", sub: "Zdobiona śnieżynkami", desc: "Wolnostojąca bombka z woskowymi gwiazdkami i brokatową kokardką.", price: 20, img: c("mini2") },
  { id: "aniolek", name: "Aniołek z dzwoneczkiem", sub: "Duży 20 zł • Mały 15 zł", desc: "Klasyczny aniołek z czerwoną lub złotą wstążeczką i dzwoneczkiem.", priceLabel: "20 zł / 15 zł", options: [{ label: "Duży", price: 20 }, { label: "Mały", price: 15 }], img: c("mini3") },
  { id: "mala-choinka", name: "Mała choinka warstwowa", sub: "Idealna na stół lub do paczki", desc: "Mniejsza wersja plisowanej choinki z satynową wstążeczką.", price: 15, img: c("mini4") },
  { id: "krasnal", name: "Krasnal w celofanie", sub: "Gotowy do wręczenia", desc: "Skrzat w zdobionej czapce, zapakowany w celofan ze wstążką.", price: 13, img: c("mini5") },
  { id: "reniferka", name: "Reniferka siedząca", sub: "Złoty szaliczek i kokardka", desc: "Drobna świeca figurkowa idealna jako dodatek do prezentu.", price: 13, img: c("mini6") },
  { id: "prezent", name: "Świeca Prezent / Prezencik", sub: "Duży 13 zł • Mały 5 zł", desc: "Kostki prezentowe przewiązane czerwoną, złotą, białą lub zieloną wstążką.", priceLabel: "13 zł / 5 zł", options: [{ label: "Duży", price: 13 }, { label: "Mały", price: 5 }], img: c("mini7") },
  { id: "ciastek", name: "Ciastek (nasz bestseller)", sub: "Klasyczny lub w czapeczce", desc: "Bestsellerowy ludzik piernikowy z kolorową muszką i złotymi detalami.", price: 12, img: c("mini8") },
  { id: "sniezka", name: "Śnieżka (płatek śniegu)", sub: "Drobny upominek", desc: "Misternie rzeźbiona śnieżynka — idealna na mikołajki i spotkania firmowe.", price: 5, img: c("mini9") },
];

export const BOXES_PREMIUM: Item[] = [
  { id: "box-duzy", name: "Duży Zestaw „Wesołych Świąt” (5 świec)", sub: "Czerwona satynowa wstążka", desc: "Krasnal, choinka warstwowa, mały prezencik, Mikołaj „Merry Christmas”, walec choinkowy.", price: 85, img: c("boxA1") },
  { id: "box-3-choinki", name: "Zestaw 3 Bordowych Choinek Spiralnych", sub: "Pudełko w śnieżynki • zielona wstążka", desc: "Trzy skręcane choinki sojowe w głębokim odcieniu bordo.", price: 65, img: c("boxA2") },
  { id: "box-zolnierz", name: "Zestaw Żołnierz, Pierniczek i Prezencik", sub: "Pudełko w śnieżynki • czerwona wstążka", desc: "Żołnierz ze złotymi zdobieniami, pierniczek w czapeczce, prezencik ze złotą kokardą.", price: 65, img: c("boxA3") },
  { id: "box-renifer-aniolek", name: "Zestaw Reniferek, Aniołek i Dzwoneczek", sub: "Pudełko w śnieżynki • czerwona wstążka", desc: "Leżący reniferek ze złotym porożem, aniołek z dzwoneczkiem, dzwoneczek „Merry Christmas”.", price: 65, img: c("boxA4") },
  { id: "box-mikolaj", name: "Zestaw Mikołaj, Bombka i Reniferek", sub: "Czerwona wstążka", desc: "Mikołaj stojący, bombka ze złotymi gwiazdkami, siedzący reniferek ze złotym szalikiem.", price: 60, img: c("boxA5") },
  { id: "box-2-choinki", name: "Zestaw 2 Bordowe Choinki i Aniołek", sub: "Pudełko w śnieżynki • złota wstążka", desc: "Duża i mała bordowa choinka warstwowa, aniołek z czerwoną wstążeczką.", price: 50, img: c("boxA6") },
];

export const BOXES_SMALL: Item[] = [
  { id: "box-aniolek-prezenciki", name: "Zestaw Aniołek z sercem i 2 Prezenciki", sub: "Zielona wstążka „Wesołych Świąt!”", desc: "Aniołek z wyciętym serduszkiem oraz dwa prezenciki ze złotą kokardą.", price: 38, img: c("boxB1") },
  { id: "box-dwa-aniolki", name: "Zestaw Dwa Aniołki", sub: "Złota wstążka", desc: "Duży i mały gładki aniołek ze złotymi kokardkami.", price: 35, img: c("boxB2") },
  { id: "box-aniolek-pierniczek", name: "Zestaw Aniołek z sercem i Pierniczek", sub: "Złota wstążka", desc: "Aniołek z wyciętym serduszkiem i brązowy pierniczek z zieloną muszką.", price: 35, img: c("boxB3") },
  { id: "box-pierniczek-choinka", name: "Zestaw Pierniczek, Choinka i Prezencik", sub: "Zielona wstążka „Wesołych Świąt!”", desc: "Biały pierniczek z czerwoną muszką, spiralna choinka, mini prezencik.", price: 30, img: c("boxB4") },
  { id: "box-renifer-sniezka", name: "Zestaw Renifer, Śnieżka i Prezencik", sub: "Czerwona wstążka „Wesołych Świąt!”", desc: "Biały reniferek ze złotymi akcentami, płatek śniegu, biały prezencik.", price: 28, img: c("boxB5") },
  { id: "box-dwa-aniolki-serce", name: "Zestaw Dwa Aniołki z serduszkiem", sub: "Czerwona wstążka „Wesołych Świąt!”", desc: "Duży i mały aniołek z wyciętym sercem i wstążeczkami.", price: 28, img: c("boxB6") },
  { id: "box-aniolek-renifer", name: "Zestaw Aniołek i Brązowy Reniferek", sub: "Czerwona wstążka „Wesołych Świąt!”", desc: "Aniołek z czerwoną kokardką oraz brązowy reniferek w zielonym szaliczku.", price: 25, img: c("boxB7") },
];

export type YearRound = {
  id: string;
  title: string;
  desc: string;
  img: string;
  prices: string;
};

export const YEAR_ROUND: YearRound[] = [
  { id: "candleboxy", title: "Candleboxy", desc: "Kompozycje ze świec sojowych w eleganckich boxach.", img: c("off_candlebox"), prices: "Mały 90 zł • Średni 120 zł • Duży 150 zł" },
  { id: "torebka", title: "Candlebox w torebce prezentowej", desc: "Idealny na wyjątkowe okazje!", img: c("off_torebka"), prices: "130 zł" },
  { id: "bukiety", title: "Bukiety ze świec", desc: "Wyjątkowe bukiety wykonane w całości ze świec sojowych.", img: c("off_bukiety"), prices: "Mały 60 zł • Średni 90 zł • Duży 120 zł" },
  { id: "zalewane", title: "Świece zalewane w pojemnikach", desc: "Eleganckie świece sojowe w różnych pojemnikach i stylach.", img: c("off_zalewane"), prices: "np. Świeca Klasyczna 170 g — 25 zł" },
  { id: "wolnostojace", title: "Świece wolnostojące", desc: "Unikatowe kształty w różnych wzorach, rozmiarach, kolorach i stylach.", img: c("off_wolnostojace"), prices: "Wycena wg modelu (od 5 zł)" },
  { id: "upominki", title: "Upominki dla gości", desc: "Drobne, personalizowane upominki: śluby, chrzciny, komunie, urodziny, firmowe wydarzenia.", img: c("off_upominki"), prices: "Indywidualna wycena" },
];

export const KLASYCZNA: Item = {
  id: "klasyczna",
  name: "Świeca Klasyczna",
  sub: "170 g • naturalny wosk sojowy",
  desc: "Ponadczasowa świeca zalewana w eleganckim, matowo-złotym naczyniu z autorską etykietą SistersCandles.",
  price: 25,
  img: c("off_klasyczna"),
};

export const OFFER_NOTES = [
  { title: "Na indywidualne zamówienie", text: "Masz własny pomysł? Chętnie go zrealizujemy! Tworzymy świece dopasowane do Twoich potrzeb — na wyjątkowe okazje i bez okazji." },
  { title: "Różne okazje", text: "Śluby i chrzciny • Komunie i urodziny • Upominki firmowe i wiele innych" },
  { title: "Świece i woski", text: "W naszych kompozycjach znajdziesz zarówno świece sojowe, jak i dekoracyjne woski do kominka. Ręcznie tworzone z miłością do detali." },
];

export const CELLO = {
  title: "Pakowanie na prezent w celofan",
  text: "Każdą z naszych świec możemy zapakować w celofan ze wstążką i dekoracją (np. suszona pomarańcza, gałązka iglasta), tworząc gotowy do wręczenia prezencik. Idealne rozwiązanie na Mikołajki, Wigilię firmową oraz pod choinkę.",
  imgs: [c("cello1"), c("cello2")],
};

export const CUSTOM_SET = {
  title: "Komponowanie własnych zestawów",
  sub: "Cena zależna od wybranego zestawu",
  text: "Wszystkie boxy prezentowe pakujemy w pudełka z okienkiem na dekoracyjnym wypełnieniu i przewiązujemy satynową wstążką. Chcesz dopasować zawartość zestawu lub zamówić większą liczbę paczek? Napisz do nas w wiadomości prywatnej.",
  img: c("custom"),
};

export const COVER = {
  klasyczna: c("cover_klasyczna"),
  box: c("cover_box"),
};

export const RULES = [
  { n: "1", title: "Zamówienia", text: "Zamówienia przyjmujemy poprzez wiadomość prywatną. W wiadomości prosimy o podanie produktu, ilości oraz wszystkich szczegółów — wszystko ustalamy indywidualnie." },
  { n: "2", title: "Płatność", text: "Dostępne formy płatności: przelew tradycyjny lub BLIK. Zamówienie realizujemy po zaksięgowaniu wpłaty." },
  { n: "3", title: "Czas realizacji", text: "Standardowy czas realizacji zamówienia wynosi od 3 do 5 dni roboczych. Na bieżąco informujemy, które produkty są dostępne od ręki — w takim przypadku czas wysyłki jest krótszy i staramy się nadać paczkę jak najszybciej." },
  { n: "4", title: "Wysyłka", text: "Wysyłka realizowana jest wyłącznie za pośrednictwem InPost." },
  { n: "5", title: "Charakter produktów", text: "Nasze produkty są wykonywane ręcznie z naturalnego wosku sojowego. Każdy egzemplarz jest unikatowy, dlatego mogą występować niewielkie różnice w kolorze, kształcie czy detalach, co stanowi ich wyjątkowy charakter." },
  { n: "6", title: "Zwroty i reklamacje", text: "Ze względu na indywidualne wykonanie produktów nie przyjmujemy zwrotów. Reklamacje rozpatrujemy w przypadku uszkodzeń powstałych podczas transportu — prosimy o zgłoszenie wraz ze zdjęciem produktu." },
  { n: "7", title: "Odpowiedzialność za przesyłkę", text: "Po nadaniu paczki odpowiedzialność za jej dostarczenie przejmuje przewoźnik. W razie problemów prosimy o kontakt z InPost. Zawsze staramy się pomóc i wspólnie znaleźć rozwiązanie." },
  { n: "8", title: "Kontakt", text: "W razie pytań lub wątpliwości zapraszamy do kontaktu poprzez wiadomość prywatną. Zawsze chętnie doradzimy i pomożemy!" },
];

export const BENEFITS = [
  {
    title: "Pali się nawet 2× dłużej",
    desc: "Naturalny wosk sojowy ma niższą temperaturę topnienia — jedna świeca to nawet do 80 godzin palenia.",
    icon: "clock",
  },
  {
    title: "Czyste spalanie",
    desc: "Świece sojowe nie kopcą i nie wydzielają szkodliwych substancji podczas palenia.",
    icon: "leaf",
  },
  {
    title: "90% mniej CO₂",
    desc: "W porównaniu ze świecami parafinowymi, sojowe emitują nawet o 90% mniej dwutlenku węgla.",
    icon: "cloud",
  },
  {
    title: "100% wegańskie",
    desc: "Żadnych produktów pochodzenia zwierzęcego — tylko wosk roślinny, zapach i bawełniany lub drewniany knot.",
    icon: "heart",
  },
  {
    title: "Bezpieczne dla wszystkich",
    desc: "Można palić je przy dzieciach, alergikach, astmatykach i zwierzętach domowych.",
    icon: "shield",
  },
  {
    title: "Zero waste",
    desc: "Wosk sojowy jest biodegradowalny, a szklany słoik po świecy z łatwością wykorzystasz ponownie.",
    icon: "recycle",
  },
];

export const CARE_STEPS = [
  {
    n: "01",
    title: "Pierwsze palenie",
    desc: "Przy pierwszym zapaleniu pozwól, aby stopiła się cała górna warstwa wosku (min. 2 h). Dzięki temu unikniesz „tunelowania”.",
  },
  {
    n: "02",
    title: "Przycinaj knot",
    desc: "Przed każdym paleniem skróć knot do ok. 5 mm. Świeca będzie palić się czysto, równomiernie i dłużej.",
  },
  {
    n: "03",
    title: "Sesje 2–4 godziny",
    desc: "Jednorazowo pal świecę od 2 do 4 godzin. Dłuższe palenie może spowodować przechylenie knota.",
  },
  {
    n: "04",
    title: "Bezpieczeństwo",
    desc: "Trzymaj świecę z dala od przeciągów i materiałów łatwopalnych. Nigdy nie zostawiaj zapalonej świecy bez nadzoru.",
  },
];

export const TESTIMONIALS = [
  {
    text: "Świeca Lawendowy Len to mój wieczorny rytuał. Pali się idealnie równomiernie, a zapach roznosi się po całym mieszkaniu. Jestem zachwycona!",
    name: "Kasia M.",
    city: "Warszawa",
  },
  {
    text: "Zamówiłam candlebox na komunię córki — przepiękne wykonanie, każda świeczka osobno zapakowana, a goście byli zachwyceni. Polecam z całego serca!",
    name: "Ania K.",
    city: "Kraków",
  },
  {
    text: "W końcu świece, które nie kopcą i są bezpieczne przy psie. Wanilia Burbon to absolutny hit — kupiłam już trzy sztuki.",
    name: "Magda P.",
    city: "Wrocław",
  },
];

export const INSTAGRAM_POSTS = [
  c("fig2"),
  c("glass8"),
  c("mini8"),
  c("boxA3"),
  c("fig6"),
  c("mini7"),
];

export const SOCIALS = {
  instagram: "https://www.instagram.com/sisterscandles__/",
  facebook:
    "https://www.facebook.com/p/SistersCandles-%C5%9Awiece-Sojowe-61586812634659/",
  handle: "@sisterscandles__",
  tiktok: "https://www.tiktok.com/@sisterscandles__",
  email: "sisters.candles@interia.pl",
  phone: "797 868 534",
  phoneHref: "+48797868534",
};

export const HERO_SLIDES: { src: string; alt: string }[] = [
  { src: c("cover_flowerbox"), alt: "Świąteczny Flowerbox w gablotce — SistersCandles" },
  { src: c("glass2"), alt: "Misa szklana „Wesołych Świąt” — SistersCandles" },
  { src: c("boxA3"), alt: "Zestaw Żołnierz, Pierniczek i Prezencik — SistersCandles" },
  { src: c("glass5"), alt: "Świąteczny mini box / bukiecik — SistersCandles" },
  { src: c("fig1"), alt: "Zestaw świątecznych choinek spiralnych — SistersCandles" },
  { src: c("boxA2"), alt: "Zestaw 3 Bordowych Choinek Spiralnych — SistersCandles" },
  { src: c("boxA1"), alt: "Duży Zestaw „Wesołych Świąt” — SistersCandles" },
];
