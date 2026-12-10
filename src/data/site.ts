// Dane wspólne dla całej witryny. Zmiana tutaj = zmiana wszędzie.
import { u } from '../lib/url';
export const site = {
  name: 'Konstruktor Marzeń KM',
  person: 'Karol Mazurek',
  url: 'https://konstruktormarzenkm.pl',
  description:
    'Karol Mazurek — instruktor teatralny, reżyser i aktor. Warsztaty teatralne dla domów kultury, szkół i klubów seniora, zajęcia teatralne i monodramy. Lubelszczyzna i cała Polska.',
  phone: '663 351 091',
  phoneHref: 'tel:+48663351091',
  phoneHours: 'pon.–pt., 9:00–17:00',
  email: 'konstruktormarzenkm@gmail.com',
  address: { street: 'ul. C.K. Norwida 5/6', postal: '21-040', city: 'Świdnik', region: 'lubelskie' },
  nip: '7123497651',
  regon: '542398359',
  bank: 'mBank: 34 1140 2004 0000 3802 8599 1443',
  social: [
    { name: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61580153463062' },
    { name: 'Instagram', href: 'https://www.instagram.com/konstruktor_marzen_km/' },
    { name: 'YouTube', href: 'https://www.youtube.com/@konstruktormarzenkm' },
  ],
};

export const mailto = (subject: string) => `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;

export const nav = [
  { href: u('/warsztaty-i-projekty-edukacyjne/'), label: 'Warsztaty' },
  { href: u('/zajecia-teatralne/'), label: 'Zajęcia' },
  { href: u('/teatr-jednego-karola/'), label: 'Spektakle' },
  { href: u('/aktualnosci/'), label: 'Aktualności' },
  { href: u('/galeria-multimedia/'), label: 'Galeria' },
  { href: u('/o-mnie/'), label: 'O mnie' },
];

// Grupy teatralne — źródło: /zajecia-teatralne/ (stan na 2026-11-26, 6 grup).
export const groups: { name: string; place: string; who: string; when: string; signup: string; open: boolean; note?: string }[] = [
  {
    name: 'Teatr „Odlot”',
    place: 'Centrum Kultury w Łęcznej',
    who: 'dzieci 7–12 lat',
    when: 'wtorki, 17:00–19:00 (Piwnica Artystyczna CK)',
    signup: 'Zapisy przez Centrum Kultury w Łęcznej.',
    open: true,
  },
  {
    name: 'Teatr „Gagatki”',
    place: 'Gminny Ośrodek Kultury w Milejowie',
    who: 'dzieci 7–13 lat',
    when: 'środy, 16:00–18:00 (Sala Kinowa GOK)',
    signup: 'Zapisy przez GOK w Milejowie.',
    open: true,
  },
  {
    name: 'Teatr „Za Kulisami”',
    place: 'Centrum Kultury Gminy Mełgiew',
    who: 'dzieci 10–13 lat',
    when: 'czwartki, 17:40–19:10',
    signup: 'Zapisy przez Centrum Kultury Gminy Mełgiew.',
    open: true,
  },
  {
    name: 'Teatr „Retro”',
    place: 'Klub Senior+ w Milejowie',
    who: 'seniorzy',
    when: 'środy, 8:00–10:00',
    signup: 'Dla uczestników Klubu Senior+.',
    open: false,
  },
  {
    name: 'Teatr DDS – „Dojrzałość Daje Siłę”',
    place: 'Dzienny Dom Seniora w Jaszczowie',
    who: 'seniorzy',
    when: 'środy, 10:30–12:30',
    signup: 'Dostępne wyłącznie dla uczestników DDS w Jaszczowie.',
    open: false,
  },
  {
    name: 'Teatr „Horyzont”',
    place: 'Środowiskowy Dom Samopomocy w Łęcznej',
    who: 'osoby z niepełnosprawnościami',
    when: 'wtorki i czwartki, 11:00–16:00',
    signup: 'Dla uczestników ŚDS w Łęcznej.',
    open: false,
  },
  {
    name: 'Teatr „Echo”',
    place: 'Dzienny Dom Pomocy w Jastkowie',
    who: 'seniorzy',
    when: 'wtorki, 11:00–13:00',
    signup: 'Dla uczestników DDP w Jastkowie.',
    note: 'Grupa funkcjonowała od września 2025 r. do października 2026 r.',
    open: false,
  },
];

export const testimonials: { text: string; author?: string }[] = [
  { text: '„Karol jest osobą twórczą, kreatywną i odpowiedzialną. Doskonale rozumie zasady reżyserii oraz posiada obszerną wiedzę na temat realizacji projektów teatralnych. Wyróżnia się kulturą osobistą, zaangażowaniem i profesjonalnym podejściem do pracy z grupami artystycznymi.”', author: 'Katarzyna Marjasiewicz' },
  { text: '„Monodram „Kawa w Locie” to nie tylko historia o lotnictwie, kawie i modzie – to poruszająca opowieść o rodzinie z Lublina, pełna pasji, tajemnic i życiowych dylematów. Karol Mazurek po mistrzowsku przeniósł nas w świat wzlotów i upadków.”', author: 'Agata Flisiak' },
  { text: '„Artysta młodego pokolenia, który swoją wrażliwością i sceniczną dojrzałością potrafi poruszyć każdego widza.”' },
];

export const stats = [
  { value: '150+', label: 'zagranych spektakli' },
  { value: '30', label: 'premier' },
  { value: '6', label: 'prowadzonych grup teatralnych' },
  { value: '12+', label: 'lat na scenie' },
];
