import seedSql from '../../../supabase/migrations/002_seed.sql?raw';
import { parseSeed } from './demoData.js';

const { categories, places, partners } = parseSeed(seedSql);

// Ngjarje shembull, të vendosura në javët e ardhshme që kalendari të ketë përmbajtje.
const today = new Date();
const at = (days, hour, min = 0) => {
  const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + days, hour, min);
  return d.toISOString();
};
const sample = [
  [1, 19, 'koncert', 'Koncert i fundvitit', 'Year-end concert', 'teatri-kombetar-i-kosoves', 'Falas'],
  [3, 10, 'ekspozite', 'Ekspozitë dimri: fotografia e qytetit', 'Winter exhibition: photographing the city', 'galeria-kombetare', 'Falas', 40],
  [4, 17, 'teater', 'Shfaqje për fëmijë', 'Children’s play', 'teatri-dodona', '3 €'],
  [6, 20, 'film', 'Natë filmi kosovar', 'Kosovar film night', 'kino-armata', '4 €'],
  [8, 11, 'tjeter', 'Shëtitje e guiduar në qytetin e vjetër', 'Guided walk through the old town', 'sahat-kulla', 'Falas'],
  [10, 20, 'teater', 'Premierë teatrore', 'Theatre premiere', 'teatri-oda', '5 €'],
  [13, 18, 'tjeter', 'Mbrëmje leximi në bibliotekë', 'Evening reading at the library', 'biblioteka-kombetare', 'Falas'],
  [15, 19, 'koncert', 'Koncert jazz', 'Jazz concert', 'pallati-i-rinise', '10 €'],
  [18, 12, 'festival', 'Festivali i dimrit', 'Winter festival', 'bulevardi-nene-tereza', 'Falas', 3],
  [24, 10, 'ekspozite', 'Ekspozitë arkeologjike', 'Archaeology exhibition', 'muzeu-i-kosoves', '2 €', 30],
  [33, 19, 'koncert', 'Koncert i Vitit të Ri', 'New Year concert', 'sheshi-zahir-pajaziti', 'Falas'],
];
const events = sample.map(([d, h, type, sq, en, placeSlug, price, len], i) => {
  const place = places.find((p) => p.slug === placeSlug);
  return {
    id: `demo-${i}`, slug: `demo-${i}-${placeSlug}`, type, price, published: true,
    title: { sq, en },
    description: {
      sq: `Ky është një shembull ngjarjeje për versionin demo të Culture01. Në versionin e plotë, ngjarjet shtohen nga paneli i administrimit dhe ruhen në Supabase.\n\nVendi: ${place.name}.`,
      en: `This is a sample event for the Culture01 demo. In the full version, events are added from the admin panel and stored in Supabase.\n\nVenue: ${place.name}.`,
    },
    starts_at: at(d, h), ends_at: len ? at(d + len, 18) : null,
    venue_name: null, image_url: null, ticket_url: null,
    place: { slug: place.slug, name: place.name, address: null, lat: place.lat, lng: place.lng },
    place_id: place.id,
  };
}).sort((a, b) => a.starts_at.localeCompare(b.starts_at));

const notFound = () => Promise.reject(Object.assign(new Error('Nuk u gjet'), { status: 404 }));
const ok = (data) => new Promise((r) => setTimeout(() => r(structuredClone(data)), 120));

export function demoApi(path, { method = 'GET' } = {}) {
  const url = new URL(path, 'http://demo');
  const p = url.pathname;
  const q = Object.fromEntries(url.searchParams);

  if (method === 'POST' && (p === '/contact' || p === '/subscribe')) return ok({ ok: true });
  if (p === '/categories') return ok(categories);
  if (p === '/partners') return ok(partners);
  if (p === '/places') {
    let list = [...places].sort((a, b) => a.name.localeCompare(b.name, 'sq'));
    if (q.featured === 'true') list = list.filter((x) => x.featured);
    if (q.category) list = list.filter((x) => x.categories.some((c) => c.slug === q.category));
    return ok(list);
  }
  if (p.startsWith('/places/')) {
    const place = places.find((x) => x.slug === p.slice(8));
    if (!place) return notFound();
    const now = new Date().toISOString();
    return ok({ ...place, events: events.filter((e) => e.place.slug === place.slug && e.starts_at >= now).slice(0, 6) });
  }
  if (p === '/events') {
    let list = events;
    if (q.month && q.year) {
      const from = new Date(Date.UTC(+q.year, +q.month - 1, 1)).toISOString();
      const to = new Date(Date.UTC(+q.year, +q.month, 1)).toISOString();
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
