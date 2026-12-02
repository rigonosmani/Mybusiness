// API "false" për versionin demo (VITE_DEMO=true): të njëjtat të dhëna si seed-i i Supabase,
// lexuar nga supabase/seed/*.json, pa server dhe pa databazë.
import placesJson from '../../../supabase/seed/places.json';
import toursJson from '../../../supabase/seed/tours.json';
import { categories as cats, partners as partnersJson } from './demo-constants.js';

const categories = cats.map((c, i) => ({ ...c, sort_order: i + 1 }));
const catBySlug = Object.fromEntries(categories.map((c) => [c.slug, c]));
const places = placesJson.map((p) => ({ ...p, id: p.slug, published: true, categories: p.categories.map((s) => catBySlug[s]) }));
const placeBySlug = Object.fromEntries(places.map((p) => [p.slug, p]));
const tours = toursJson.map((t, i) => ({
  ...t, id: i + 1, sort_order: i + 1, published: true,
  stops: t.stops.map((s) => placeBySlug[s]).filter(Boolean)
    .map((p) => ({ slug: p.slug, name: p.name, lat: p.lat, lng: p.lng, images: p.images, catalog_no: p.catalog_no })),
}));
const partners = partnersJson.map((p, i) => ({ ...p, id: i + 1, sort_order: i + 1 }));

// Ngjarje shembull në javët e ardhshme, në vende reale të katalogut
const today = new Date();
const at = (days, hour) => new Date(today.getFullYear(), today.getMonth(), today.getDate() + days, hour).toISOString();
const sample = [
  [1, 19, 'koncert', 'Koncert i fundvitit', 'Year-end concert', 'teatri-kombetar-i-kosoves', 'Falas'],
  [3, 10, 'ekspozite', 'Ekspozitë dimri: fotografia e qytetit', 'Winter exhibition: photographing the city', 'galeria-kombetare-e-kosoves', 'Falas', 40],
  [4, 17, 'teater', 'Shfaqje për fëmijë', 'Children’s play', 'teatri-dodona', '3 €'],
  [6, 20, 'film', 'Natë filmi kosovar', 'Kosovar film night', 'kino-armata', '4 €'],
  [8, 11, 'tjeter', 'Shëtitje e guiduar në qytetin e vjetër', 'Guided walk through the old town', 'sahat-kulla', 'Falas'],
  [10, 20, 'teater', 'Premierë teatrore', 'Theatre premiere', 'teatri-oda', '5 €'],
  [13, 18, 'tjeter', 'Mbrëmje leximi', 'An evening of readings', 'biblioteka-kombetare-e-kosoves', 'Falas'],
  [15, 19, 'koncert', 'Koncert jazz', 'Jazz concert', 'pallati-i-rinise-dhe-sportit', '10 €'],
  [18, 12, 'festival', 'Festivali i dimrit', 'Winter festival', 'bulevardi-nene-tereza', 'Falas', 3],
  [22, 18, 'ekspozite', 'Hapja e ekspozitës: art bashkëkohor', 'Opening: contemporary art', 'stacioni-kulturor', 'Falas', 25],
  [24, 10, 'ekspozite', 'Ekspozitë arkeologjike', 'Archaeology exhibition', 'muzeu-i-kosoves', '2 €', 30],
  [33, 19, 'koncert', 'Koncert i Vitit të Ri', 'New Year concert', 'sheshi-zahir-pajaziti', 'Falas'],
];
const events = sample.map(([d, h, type, sq, en, slug, price, len], i) => {
  const p = placeBySlug[slug];
  return {
    id: `demo-${i}`, slug: `demo-${i}-${slug}`, type, price, published: true,
    title: { sq, en },
    description: {
      sq: `Kjo është një ngjarje shembull për versionin demo. Në platformën e plotë, ngjarjet shtohen nga paneli i administrimit dhe ruhen në Supabase.\n\nVendi: ${p.name}. ${p.summary.sq}`,
      en: `This is a sample event for the demo. In the full platform, events are added from the admin panel and stored in Supabase.\n\nVenue: ${p.name}. ${p.summary.en}`,
    },
    starts_at: at(d, h), ends_at: len ? at(d + len, 18) : null,
    venue_name: null, image_url: null, ticket_url: null, place_id: p.id,
    place: { slug: p.slug, name: p.name, subtitle: p.subtitle, address: null, lat: p.lat, lng: p.lng, images: p.images },
  };
}).sort((a, b) => a.starts_at.localeCompare(b.starts_at));

const notFound = () => Promise.reject(Object.assign(new Error('Nuk u gjet'), { status: 404 }));
const ok = (data) => new Promise((r) => setTimeout(() => r(structuredClone(data)), 60));

export function demoApi(path, { method = 'GET' } = {}) {
  const url = new URL(path, 'http://demo');
  const p = url.pathname;
  const q = Object.fromEntries(url.searchParams);

  if (method === 'POST' && (p === '/contact' || p === '/subscribe')) return ok({ ok: true });
  if (p === '/categories') return ok(categories);
  if (p === '/partners') return ok(partners);
  if (p === '/tours') return ok(tours);
  if (p === '/places') {
    let list = places;
    if (q.featured === 'true') list = list.filter((x) => x.featured);
    if (q.category) list = list.filter((x) => x.categories.some((c) => c.slug === q.category));
    return ok(list);
  }
  if (p.startsWith('/places/')) {
    const place = placeBySlug[p.slice(8)];
    if (!place) return notFound();
    const now = new Date().toISOString();
    return ok({ ...place, events: events.filter((e) => e.place.slug === place.slug && (e.ends_at || e.starts_at) >= now).slice(0, 6) });
  }
  if (p === '/events') {
    let list = events;
    if (q.month && q.year) {
      const from = new Date(+q.year, +q.month - 1, 1).toISOString();
      const to = new Date(+q.year, +q.month, 1).toISOString();
      list = list.filter((e) => e.starts_at < to && (e.ends_at || e.starts_at) >= from);
    } else if (q.upcoming === 'true') {
      const now = new Date().toISOString();
      list = list.filter((e) => (e.ends_at || e.starts_at) >= now);
    }
    return ok(list.slice(0, Number(q.limit) || 100));
  }
  if (p.startsWith('/events/')) {
    const ev = events.find((e) => e.slug === p.slice(8));
    return ev ? ok(ev) : notFound();
  }
  return notFound();
}
