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
  nav: { home: 'Ballina', map: 'Harta', places: 'Vendet', events: 'Ngjarjet', project: 'Projekti', contact: 'Kontakt' },
  hero: {
    eyebrow: 'Prishtina · Kosovë',
    title: 'Zbulo shpirtin kulturor të Prishtinës',
    text: 'Monumente, muze, teatro, murale dhe ngjarje – të gjitha në një hartë interaktive, për vizitorët dhe banorët e qytetit.',
    ctaMap: 'Hap hartën interaktive',
    ctaEvents: 'Shiko ngjarjet',
  },
  stats: { places: 'vende kulturore', categories: 'kategori', languages: 'gjuhë' },
  home: {
    featured: 'Vende që duhet t’i shohësh',
    featuredText: 'Një përzgjedhje e pikave më ikonike të qytetit.',
    categories: 'Eksploro sipas kategorisë',
    upcoming: 'Ngjarjet e ardhshme',
    noUpcoming: 'Nuk ka ngjarje të planifikuara për momentin.',
    mapTitle: 'Qyteti në një hartë',
    mapText: 'Gjej çdo vend kulturor me një klikim dhe planifiko shëtitjen tënde nëpër Prishtinë.',
    partners: 'Partnerët e projektit',
    newsletterTitle: 'Mos humb asnjë ngjarje',
    newsletterText: 'Merr çdo javë axhendën kulturore të Prishtinës në email.',
  },
  common: {
    seeAll: 'Shiko të gjitha', readMore: 'Më shumë', loading: 'Duke u ngarkuar…', error: 'Diçka shkoi keq. Provo përsëri.',
    back: 'Kthehu', search: 'Kërko vende…', all: 'Të gjitha', directions: 'Merr udhëzimet', free: 'Falas',
    notFound: 'Faqja nuk u gjet', goHome: 'Kthehu në ballinë', approx: 'Vendndodhja e përafërt', list: 'Lista', mapView: 'Harta',
    results: 'rezultate', noResults: 'Asnjë rezultat.',
  },
  places: { title: 'Vendet kulturore', text: 'Objekte, monumente, institucione dhe parqe të Prishtinës.', upcomingHere: 'Ngjarje këtu', about: 'Rreth vendit', hours: 'Orari', built: 'Viti', address: 'Adresa', website: 'Faqja' },
  events: {
    title: 'Kalendari i ngjarjeve', text: 'Ekspozita, teatër, koncerte, festivale dhe më shumë.',
    prev: 'Muaji i kaluar', next: 'Muaji tjetër', today: 'Sot', none: 'Nuk ka ngjarje për këtë periudhë.',
    tickets: 'Bileta', when: 'Kur', where: 'Ku', price: 'Çmimi',
    types: { ekspozite: 'Ekspozitë', teater: 'Teatër', koncert: 'Koncert', festival: 'Festival', film: 'Film', tjeter: 'Tjetër' },
  },
  project: {
    title: 'Harta Kulturore e Prishtinës',
    lead: 'Një platformë digjitale gjithëpërfshirëse që shërben si udhërrëfyes kulturor për Prishtinën.',
    p1: 'Platforma përfshin një hartë interaktive të vendeve më të rëndësishme kulturore, monumenteve historike dhe ngjarjeve kulturore – ekspozita, shfaqje teatrale, koncerte e festivale – si dhe një kalendar të detajuar të ngjarjeve të ardhshme.',
    p2: 'Qëllimi është të promovojë trashëgiminë dhe turizmin kulturor, të rrisë pjesëmarrjen e qytetarëve në jetën kulturore dhe të ofrojë një burim të vetëm, të centralizuar dhe të lehtë për t’u përdorur.',
    goals: 'Rezultatet e pritura',
    g1: 'Pjesëmarrje më e madhe në ngjarjet kulturore',
    g2: 'Angazhim dhe edukim i komunitetit',
    g3: 'Dukshmëri më e mirë për hapësirat kulturore',
    g4: 'Një burim i centralizuar, i përditësuar në kohë reale',
  },
  contact: {
    title: 'Na kontaktoni', text: 'Keni një ngjarje për ta shtuar, një sugjerim apo pyetje? Na shkruani.',
    name: 'Emri', email: 'Email', subject: 'Tema', message: 'Mesazhi', send: 'Dërgo mesazhin', sending: 'Duke dërguar…',
    success: 'Faleminderit! Mesazhi u dërgua me sukses.', subscribe: 'Abonohu', subscribed: 'Faleminderit për abonimin!',
  },
  footer: { tagline: 'Udhërrëfyesi kulturor i Prishtinës.', explore: 'Eksploro', legal: 'Ligjore', privacy: 'Privatësia', cookies: 'Cookies', rights: 'Të gjitha të drejtat e rezervuara.' },
  cookie: { text: 'Përdorim cookies funksionale për ta bërë faqen të funksionojë mirë.', accept: 'Prano', deny: 'Refuzo' },
};

const en = {
  nav: { home: 'Home', map: 'Map', places: 'Places', events: 'Events', project: 'Project', contact: 'Contact' },
  hero: {
    eyebrow: 'Prishtina · Kosovo',
    title: 'Discover the cultural soul of Prishtina',
    text: 'Monuments, museums, theatres, murals and events – all on one interactive map, for visitors and residents alike.',
    ctaMap: 'Open the interactive map',
    ctaEvents: 'See events',
  },
  stats: { places: 'cultural places', categories: 'categories', languages: 'languages' },
  home: {
    featured: 'Places you must see', featuredText: 'A selection of the city’s most iconic spots.',
    categories: 'Explore by category', upcoming: 'Upcoming events', noUpcoming: 'No events scheduled right now.',
    mapTitle: 'The city on one map', mapText: 'Find every cultural place in one click and plan your walk through Prishtina.',
    partners: 'Project partners', newsletterTitle: 'Never miss an event', newsletterText: 'Get Prishtina’s weekly cultural agenda by email.',
  },
  common: {
    seeAll: 'See all', readMore: 'Read more', loading: 'Loading…', error: 'Something went wrong. Please try again.',
    back: 'Back', search: 'Search places…', all: 'All', directions: 'Get directions', free: 'Free',
    notFound: 'Page not found', goHome: 'Back to home', approx: 'Approximate location', list: 'List', mapView: 'Map',
    results: 'results', noResults: 'No results.',
  },
  places: { title: 'Cultural places', text: 'Landmarks, monuments, institutions and parks of Prishtina.', upcomingHere: 'Events here', about: 'About', hours: 'Opening hours', built: 'Year', address: 'Address', website: 'Website' },
  events: {
    title: 'Events calendar', text: 'Exhibitions, theatre, concerts, festivals and more.',
    prev: 'Previous month', next: 'Next month', today: 'Today', none: 'No events found for this period.',
    tickets: 'Tickets', when: 'When', where: 'Where', price: 'Price',
    types: { ekspozite: 'Exhibition', teater: 'Theatre', koncert: 'Concert', festival: 'Festival', film: 'Film', tjeter: 'Other' },
  },
  project: {
    title: 'The Cultural Map of Prishtina',
    lead: 'A comprehensive digital platform serving as a cultural guide to Prishtina.',
    p1: 'The platform includes an interactive map of the most important cultural sites, historic monuments and cultural events – exhibitions, theatre, concerts and festivals – along with a detailed calendar of upcoming events.',
    p2: 'Its aim is to promote heritage and cultural tourism, increase citizens’ participation in cultural life and provide one centralised, easy-to-use resource.',
    goals: 'Expected results', g1: 'Greater participation in cultural events', g2: 'Community engagement and education',
    g3: 'Better visibility for cultural spaces', g4: 'One centralised resource, updated in real time',
  },
  contact: {
    title: 'Contact us', text: 'Have an event to add, a suggestion or a question? Write to us.',
    name: 'Name', email: 'Email', subject: 'Subject', message: 'Message', send: 'Send message', sending: 'Sending…',
    success: 'Thank you! Your message has been sent.', subscribe: 'Subscribe', subscribed: 'Thanks for subscribing!',
  },
  footer: { tagline: 'The cultural guide to Prishtina.', explore: 'Explore', legal: 'Legal', privacy: 'Privacy', cookies: 'Cookies', rights: 'All rights reserved.' },
  cookie: { text: 'We use functional cookies to make this site work properly.', accept: 'Accept', deny: 'Decline' },
};

// Gjuhët e tjera: navigimi dhe titujt kryesorë; pjesa tjetër bie mbrapsht në anglisht.
const de = {
  nav: { home: 'Start', map: 'Karte', places: 'Orte', events: 'Veranstaltungen', project: 'Projekt', contact: 'Kontakt' },
  hero: { eyebrow: 'Prishtina · Kosovo', title: 'Entdecke die kulturelle Seele Prishtinas', text: 'Denkmäler, Museen, Theater, Wandbilder und Veranstaltungen – alles auf einer interaktiven Karte.', ctaMap: 'Interaktive Karte öffnen', ctaEvents: 'Veranstaltungen' },
  home: { featured: 'Sehenswürdigkeiten', upcoming: 'Kommende Veranstaltungen', categories: 'Nach Kategorie entdecken', partners: 'Projektpartner' },
  places: { title: 'Kulturelle Orte' }, events: { title: 'Veranstaltungskalender' }, contact: { title: 'Kontakt' },
};
const it = {
  nav: { home: 'Home', map: 'Mappa', places: 'Luoghi', events: 'Eventi', project: 'Progetto', contact: 'Contatti' },
  hero: { eyebrow: 'Prishtina · Kosovo', title: 'Scopri l’anima culturale di Prishtina', text: 'Monumenti, musei, teatri, murales ed eventi – tutto su una mappa interattiva.', ctaMap: 'Apri la mappa interattiva', ctaEvents: 'Vedi gli eventi' },
  home: { featured: 'Luoghi da vedere', upcoming: 'Prossimi eventi', categories: 'Esplora per categoria', partners: 'Partner del progetto' },
  places: { title: 'Luoghi culturali' }, events: { title: 'Calendario eventi' }, contact: { title: 'Contatti' },
};
const tr = {
  nav: { home: 'Ana Sayfa', map: 'Harita', places: 'Mekânlar', events: 'Etkinlikler', project: 'Proje', contact: 'İletişim' },
  hero: { eyebrow: 'Priştine · Kosova', title: 'Priştine’nin kültürel ruhunu keşfedin', text: 'Anıtlar, müzeler, tiyatrolar, duvar resimleri ve etkinlikler – hepsi tek bir interaktif haritada.', ctaMap: 'İnteraktif haritayı aç', ctaEvents: 'Etkinlikler' },
  home: { featured: 'Görülmesi gereken yerler', upcoming: 'Yaklaşan etkinlikler', categories: 'Kategoriye göre keşfet', partners: 'Proje ortakları' },
  places: { title: 'Kültürel mekânlar' }, events: { title: 'Etkinlik takvimi' }, contact: { title: 'İletişim' },
};
const sr = {
  nav: { home: 'Početna', map: 'Mapa', places: 'Mesta', events: 'Događaji', project: 'Projekat', contact: 'Kontakt' },
  hero: { eyebrow: 'Priština · Kosovo', title: 'Otkrijte kulturnu dušu Prištine', text: 'Spomenici, muzeji, pozorišta, murali i događaji – sve na jednoj interaktivnoj mapi.', ctaMap: 'Otvori interaktivnu mapu', ctaEvents: 'Pogledaj događaje' },
  home: { featured: 'Mesta koja morate videti', upcoming: 'Predstojeći događaji', categories: 'Istražite po kategoriji', partners: 'Partneri projekta' },
  places: { title: 'Kulturna mesta' }, events: { title: 'Kalendar događaja' }, contact: { title: 'Kontakt' },
};

export const translations = { sq, en, de, it, tr, sr };
