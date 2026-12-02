export const LANGS = [
  { code: 'sq', label: 'SQ', name: 'Shqip', locale: 'sq-AL' },
  { code: 'en', label: 'EN', name: 'English', locale: 'en-GB' },
  { code: 'de', label: 'DE', name: 'Deutsch', locale: 'de-DE' },
  { code: 'it', label: 'IT', name: 'Italiano', locale: 'it-IT' },
  { code: 'tr', label: 'TR', name: 'Türkçe', locale: 'tr-TR' },
  { code: 'sr', label: 'SR', name: 'Srpski', locale: 'sr-Latn-RS' },
];

export const DEFAULT_LANG = 'sq';

const sq = {
  nav: { home: 'Ballina', map: 'Harta', places: 'Katalogu', events: 'Ngjarjet', project: 'Projekti', contact: 'Kontakt', openMap: 'Hap hartën' },
  hero: {
    titleA: 'Prishtina, ',
    titleB: 'e lexuar përmes kulturës.',
    text: 'Monumente, xhami e kisha, muze, teatro, murale dhe parqe: 57 vende kulturore në një hartë, me histori, foto dhe itinerare këmbësore.',
    search: 'Kërko: Sahat Kulla, Newborn, Teatri Oda…',
  },
  common: {
    seeAll: 'Shiko të gjitha', readMore: 'Lexo më shumë', loading: 'Duke u ngarkuar…', error: 'Nuk u ngarkua. Kontrollo lidhjen dhe provo përsëri.',
    back: 'Kthehu', search: 'Kërko në katalog…', all: 'Të gjitha', directions: 'Udhëzimet', free: 'Falas',
    notFound: 'Kjo faqe nuk ekziston', goHome: 'Kthehu në ballinë', list: 'Lista', mapView: 'Harta',
    results: 'vende', noResults: 'Asnjë vend nuk përputhet me kërkimin.', close: 'Mbyll', filter: 'Filtro sipas kategorisë',
    skip: 'Kalo te përmbajtja', menu: 'Menyja',
  },
  home: {
    collectionKicker: 'Koleksioni · përzgjedhje',
    featured: 'Tetë vende për të filluar',
    allPlaces: 'Të gjitha {n} vendet',
    indexKicker: 'Indeksi',
    categories: 'Qyteti sipas temave',
    eventsKicker: 'Axhenda',
    upcoming: 'Në skenë së shpejti',
    calendar: 'Kalendari i plotë',
    noUpcoming: 'Nuk ka ngjarje të planifikuara për momentin.',
    aboutMore: 'Rreth projektit',
    newsletterKicker: 'Çdo të enjte',
    newsletterTitle: 'Axhenda kulturore e javës, në email.',
    newsletterText: 'Ekspozita, shfaqje dhe koncerte në Prishtinë. Një email në javë, pa reklama.',
  },
  tours: {
    kicker: 'Itinerare këmbësore',
    title: 'Itineraret',
    text: 'Tri shëtitje të përgatitura nëpër qytet. Zgjidh një, ndiq vijën në hartë dhe lexo historinë e çdo ndalese.',
    stops: 'ndalesa',
    start: 'Fillo shëtitjen',
    partOf: 'Pjesë e itinerarit',
  },
  places: {
    kicker: 'Katalogu · Nr. 001–057',
    title: 'Katalogu i vendeve',
    text: 'Çdo vend ka numrin e vet në katalog, vendndodhjen e saktë dhe historinë e tij.',
    sort: 'Rendit', byNumber: 'Sipas numrit', view: 'Pamja',
    upcomingHere: 'Ngjarje këtu', coords: 'Koordinatat', category: 'Kategoria', hours: 'Orari', built: 'Viti', address: 'Adresa',
    onMap: 'Shih në hartë', nearKicker: 'Në këmbë', near: 'Afër këtij vendi',
  },
  events: {
    kicker: 'Axhenda kulturore', title: 'Kalendari i ngjarjeve', text: 'Ekspozita, teatër, koncerte, festivale dhe film në Prishtinë.',
    prev: 'Muaji i kaluar', next: 'Muaji tjetër', none: 'Nuk ka ngjarje për këtë periudhë.', showMonth: 'Shfaq gjithë muajin',
    until: 'deri më', tickets: 'Bileta', when: 'Kur', where: 'Ku', price: 'Çmimi',
    types: { ekspozite: 'Ekspozitë', teater: 'Teatër', koncert: 'Koncert', festival: 'Festival', film: 'Film', tjeter: 'Tjetër' },
  },
  project: {
    title: 'Harta Kulturore e Prishtinës',
    lead: 'Një platformë digjitale që shërben si udhërrëfyes kulturor për Prishtinën, për vizitorët dhe banorët e saj.',
    p1: 'Platforma përfshin një hartë interaktive të vendeve më të rëndësishme kulturore, monumenteve historike dhe ngjarjeve kulturore (ekspozita, shfaqje teatrale, koncerte e festivale), si dhe një kalendar të detajuar të ngjarjeve të ardhshme.',
    p2: 'Qëllimi është të promovojë trashëgiminë dhe turizmin kulturor, të rrisë pjesëmarrjen e qytetarëve në jetën kulturore dhe të ofrojë një burim të vetëm, të centralizuar dhe të lehtë për t’u përdorur.',
    goals: 'Rezultatet e pritura',
    g1: 'Pjesëmarrje më e madhe në ngjarjet kulturore',
    g2: 'Angazhim dhe edukim i komunitetit',
    g3: 'Dukshmëri më e mirë për hapësirat kulturore',
    g4: 'Një burim i centralizuar, i përditësuar në kohë reale',
  },
  contact: {
    title: 'Na kontaktoni', text: 'Keni një ngjarje për ta shtuar, një vend që mungon ose një pyetje? Na shkruani.',
    name: 'Emri', email: 'Email', subject: 'Tema', message: 'Mesazhi', send: 'Dërgo mesazhin', sending: 'Duke dërguar…',
    success: 'Mesazhi u dërgua. Do t’ju përgjigjemi brenda disa ditësh.', subscribe: 'Abonohu', subscribed: 'U abonuat. Axhenda e parë vjen të enjten.',
  },
  footer: {
    tagline: 'Udhërrëfyesi kulturor i Prishtinës: vende, histori, itinerare dhe ngjarje.',
    explore: 'Eksploro', about: 'Rreth nesh', privacy: 'Privatësia', rights: 'Të gjitha të drejtat e rezervuara.', osm: 'Të dhënat e hartës',
  },
  cookie: { text: 'Përdorim vetëm cookies funksionale, për të mbajtur mend gjuhën dhe zgjedhjen tuaj.', accept: 'Në rregull', deny: 'Refuzo' },
};

const en = {
  nav: { home: 'Home', map: 'Map', places: 'Catalogue', events: 'Events', project: 'Project', contact: 'Contact', openMap: 'Open map' },
  hero: {
    titleA: 'Prishtina, ',
    titleB: 'read through its culture.',
    text: 'Monuments, mosques and churches, museums, theatres, murals and parks: 57 cultural places on one map, with their stories, photos and walking routes.',
    search: 'Search: Clock Tower, Newborn, Oda Theatre…',
  },
  common: {
    seeAll: 'See all', readMore: 'Read more', loading: 'Loading…', error: 'Couldn’t load. Check your connection and try again.',
    back: 'Back', search: 'Search the catalogue…', all: 'All', directions: 'Directions', free: 'Free',
    notFound: 'This page doesn’t exist', goHome: 'Back to home', list: 'List', mapView: 'Map',
    results: 'places', noResults: 'No place matches your search.', close: 'Close', filter: 'Filter by category',
    skip: 'Skip to content', menu: 'Menu',
  },
  home: {
    collectionKicker: 'The collection · a selection',
    featured: 'Eight places to start with',
    allPlaces: 'All {n} places',
    indexKicker: 'Index',
    categories: 'The city by theme',
    eventsKicker: 'Agenda',
    upcoming: 'Coming up on stage',
    calendar: 'Full calendar',
    noUpcoming: 'No events scheduled right now.',
    aboutMore: 'About the project',
    newsletterKicker: 'Every Thursday',
    newsletterTitle: 'The week’s cultural agenda, by email.',
    newsletterText: 'Exhibitions, plays and concerts in Prishtina. One email a week, no ads.',
  },
  tours: {
    kicker: 'Walking routes',
    title: 'Walking routes',
    text: 'Three prepared walks through the city. Pick one, follow the line on the map and read the story of each stop.',
    stops: 'stops',
    start: 'Start the walk',
    partOf: 'Part of the route',
  },
  places: {
    kicker: 'Catalogue · No. 001–057',
    title: 'The catalogue',
    text: 'Every place has its own catalogue number, exact location and story.',
    sort: 'Sort', byNumber: 'By number', view: 'View',
    upcomingHere: 'Events here', coords: 'Coordinates', category: 'Category', hours: 'Opening hours', built: 'Year', address: 'Address',
    onMap: 'Show on map', nearKicker: 'On foot', near: 'Nearby',
  },
  events: {
    kicker: 'Cultural agenda', title: 'Events calendar', text: 'Exhibitions, theatre, concerts, festivals and film in Prishtina.',
    prev: 'Previous month', next: 'Next month', none: 'No events found for this period.', showMonth: 'Show the whole month',
    until: 'until', tickets: 'Tickets', when: 'When', where: 'Where', price: 'Price',
    types: { ekspozite: 'Exhibition', teater: 'Theatre', koncert: 'Concert', festival: 'Festival', film: 'Film', tjeter: 'Other' },
  },
  project: {
    title: 'The Cultural Map of Prishtina',
    lead: 'A digital platform serving as a cultural guide to Prishtina, for visitors and residents alike.',
    p1: 'The platform includes an interactive map of the most important cultural sites, historic monuments and cultural events (exhibitions, theatre, concerts and festivals) along with a detailed calendar of upcoming events.',
    p2: 'Its aim is to promote heritage and cultural tourism, increase citizens’ participation in cultural life and provide one centralised, easy-to-use resource.',
    goals: 'Expected results', g1: 'Greater participation in cultural events', g2: 'Community engagement and education',
    g3: 'Better visibility for cultural spaces', g4: 'One centralised resource, updated in real time',
  },
  contact: {
    title: 'Contact us', text: 'Have an event to add, a missing place or a question? Write to us.',
    name: 'Name', email: 'Email', subject: 'Subject', message: 'Message', send: 'Send message', sending: 'Sending…',
    success: 'Message sent. We’ll reply within a few days.', subscribe: 'Subscribe', subscribed: 'You’re subscribed. The first agenda arrives on Thursday.',
  },
  footer: {
    tagline: 'The cultural guide to Prishtina: places, stories, walking routes and events.',
    explore: 'Explore', about: 'About', privacy: 'Privacy', rights: 'All rights reserved.', osm: 'Map data',
  },
  cookie: { text: 'We only use functional cookies, to remember your language and choices.', accept: 'OK', deny: 'Decline' },
};

// Gjuhët e tjera: navigimi dhe titujt kryesorë; pjesa tjetër shfaqet në anglisht.
const de = {
  nav: { home: 'Start', map: 'Karte', places: 'Katalog', events: 'Veranstaltungen', project: 'Projekt', contact: 'Kontakt', openMap: 'Karte öffnen' },
  hero: { titleA: 'Prishtina, ', titleB: 'gelesen durch ihre Kultur.', text: 'Denkmäler, Moscheen und Kirchen, Museen, Theater, Wandbilder und Parks: 57 Kulturorte auf einer Karte.', search: 'Suche: Uhrturm, Newborn…' },
  home: { featured: 'Acht Orte für den Anfang', categories: 'Die Stadt nach Themen', upcoming: 'Demnächst', allPlaces: 'Alle {n} Orte' },
  tours: { title: 'Spaziergänge', stops: 'Stationen', start: 'Spaziergang starten' },
  places: { title: 'Der Katalog', near: 'In der Nähe' }, events: { title: 'Veranstaltungskalender' }, contact: { title: 'Kontakt' },
};
const it = {
  nav: { home: 'Home', map: 'Mappa', places: 'Catalogo', events: 'Eventi', project: 'Progetto', contact: 'Contatti', openMap: 'Apri la mappa' },
  hero: { titleA: 'Prishtina, ', titleB: 'letta attraverso la sua cultura.', text: 'Monumenti, moschee e chiese, musei, teatri, murales e parchi: 57 luoghi culturali su una mappa.', search: 'Cerca: Torre dell’orologio, Newborn…' },
  home: { featured: 'Otto luoghi per iniziare', categories: 'La città per temi', upcoming: 'Prossimamente', allPlaces: 'Tutti i {n} luoghi' },
  tours: { title: 'Passeggiate', stops: 'tappe', start: 'Inizia la passeggiata' },
  places: { title: 'Il catalogo', near: 'Nelle vicinanze' }, events: { title: 'Calendario eventi' }, contact: { title: 'Contatti' },
};
const tr = {
  nav: { home: 'Ana Sayfa', map: 'Harita', places: 'Katalog', events: 'Etkinlikler', project: 'Proje', contact: 'İletişim', openMap: 'Haritayı aç' },
  hero: { titleA: 'Priştine, ', titleB: 'kültürüyle okunan şehir.', text: 'Anıtlar, camiler ve kiliseler, müzeler, tiyatrolar, duvar resimleri ve parklar: tek haritada 57 kültürel mekân.', search: 'Ara: Saat Kulesi, Newborn…' },
  home: { featured: 'Başlamak için sekiz yer', categories: 'Temalara göre şehir', upcoming: 'Yakında sahnede', allPlaces: 'Tüm {n} mekân' },
  tours: { title: 'Yürüyüş rotaları', stops: 'durak', start: 'Yürüyüşe başla' },
  places: { title: 'Katalog', near: 'Yakındakiler' }, events: { title: 'Etkinlik takvimi' }, contact: { title: 'İletişim' },
};
const sr = {
  nav: { home: 'Početna', map: 'Mapa', places: 'Katalog', events: 'Događaji', project: 'Projekat', contact: 'Kontakt', openMap: 'Otvori mapu' },
  hero: { titleA: 'Priština, ', titleB: 'čitana kroz kulturu.', text: 'Spomenici, džamije i crkve, muzeji, pozorišta, murali i parkovi: 57 kulturnih mesta na jednoj mapi.', search: 'Pretraga: Sahat kula, Newborn…' },
  home: { featured: 'Osam mesta za početak', categories: 'Grad po temama', upcoming: 'Uskoro na sceni', allPlaces: 'Svih {n} mesta' },
  tours: { title: 'Pešačke ture', stops: 'stanica', start: 'Započni šetnju' },
  places: { title: 'Katalog', near: 'U blizini' }, events: { title: 'Kalendar događaja' }, contact: { title: 'Kontakt' },
};

export const translations = { sq, en, de, it, tr, sr };
