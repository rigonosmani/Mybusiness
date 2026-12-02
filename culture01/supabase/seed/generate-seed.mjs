// Gjeneron supabase/migrations/002_seed.sql nga places.json dhe tours.json.
// Përdorimi:  node supabase/seed/generate-seed.mjs
//
// places.json përmban tekstet origjinale (SQ + EN), koordinatat dhe fotot
// e marra nga culture01.net. Fotot ndodhen në client/public/images/places/.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const places = JSON.parse(readFileSync(join(here, 'places.json'), 'utf8'));
const tours = JSON.parse(readFileSync(join(here, 'tours.json'), 'utf8'));

import { categories, partners } from './constants.mjs';

const q = (v) => (v == null ? 'null' : `'${String(v).replace(/'/g, "''")}'`);
const j = (v) => `${q(JSON.stringify(v))}::jsonb`;
const arr = (a) => (a.length ? `array[${a.map(q).join(', ')}]::text[]` : `'{}'::text[]`);

let sql = `-- =============================================================
-- Të dhënat fillestare. MOS E NDRYSHO DORAZI.
-- Gjenerohet nga supabase/seed/generate-seed.mjs (places.json, tours.json).
-- Tekstet, koordinatat dhe fotot janë marrë nga culture01.net.
-- =============================================================

`;

sql += `insert into public.categories (slug, name, color, icon, sort_order) values\n${categories
  .map((c, i) => `  (${q(c.slug)}, ${j(c.name)}, ${q(c.color)}, ${q(c.icon)}, ${i + 1})`).join(',\n')}\non conflict (slug) do update set name = excluded.name, color = excluded.color, icon = excluded.icon, sort_order = excluded.sort_order;\n\n`;

sql += `insert into public.places (slug, catalog_no, name, subtitle, summary, description, lat, lng, images, featured, legacy_url) values\n${places
  .map((p) => `  (${q(p.slug)}, ${p.catalog_no}, ${q(p.name)}, ${j(p.subtitle)}, ${j(p.summary)}, ${j(p.description)}, ${p.lat}, ${p.lng}, ${arr(p.images)}, ${p.featured}, ${q(p.legacy_url)})`)
  .join(',\n')}\non conflict (slug) do nothing;\n\n`;

sql += `insert into public.place_categories (place_id, category_id)
select p.id, c.id
from (values\n${places.flatMap((p) => p.categories.map((c) => `  (${q(p.slug)}, ${q(c)})`)).join(',\n')}
) as m(place_slug, cat_slug)
join public.places p on p.slug = m.place_slug
join public.categories c on c.slug = m.cat_slug
on conflict do nothing;\n\n`;

sql += `insert into public.tours (slug, name, description, color, sort_order) values\n${tours
  .map((t, i) => `  (${q(t.slug)}, ${j(t.name)}, ${j(t.description)}, ${q(t.color)}, ${i + 1})`).join(',\n')}\non conflict (slug) do nothing;\n\n`;

sql += `insert into public.tour_stops (tour_id, place_id, position)
select t.id, p.id, m.pos
from (values\n${tours.flatMap((t) => t.stops.map((s, i) => `  (${q(t.slug)}, ${q(s)}, ${i + 1})`)).join(',\n')}
) as m(tour_slug, place_slug, pos)
join public.tours t on t.slug = m.tour_slug
join public.places p on p.slug = m.place_slug
on conflict do nothing;\n\n`;

sql += `insert into public.partners (role, name, website, sort_order) values\n${partners
  .map((p, i) => `  (${j(p.role)}, ${q(p.name)}, ${q(p.website)}, ${i + 1})`).join(',\n')};\n\n`;

sql += `-- Ngjarje shembull (fshiji kur të shtosh ngjarjet reale nga paneli /admin)
insert into public.events (slug, title, description, type, starts_at, ends_at, place_id, price)
select v.slug, v.title::jsonb, v.description::jsonb, v.type, v.starts_at::timestamptz, v.ends_at::timestamptz,
       (select id from public.places where slug = v.place_slug), v.price
from (values
  ('koncert-fundviti', '{"sq":"Koncert i fundvitit","en":"Year-end concert"}', '{"sq":"Ngjarje shembull.","en":"Sample event."}', 'koncert', (date_trunc('day', now()) + interval '3 days 19 hours')::text, null, 'teatri-kombetar-i-kosoves', 'Falas'),
  ('ekspozite-dimri', '{"sq":"Ekspozitë dimri","en":"Winter exhibition"}', '{"sq":"Ngjarje shembull.","en":"Sample event."}', 'ekspozite', (date_trunc('day', now()) + interval '5 days 10 hours')::text, (date_trunc('day', now()) + interval '40 days 18 hours')::text, 'galeria-kombetare-e-kosoves', 'Falas')
) as v(slug, title, description, type, starts_at, ends_at, place_slug, price)
on conflict (slug) do nothing;
`;

writeFileSync(join(here, '..', 'migrations', '002_seed.sql'), sql);
console.log(`002_seed.sql: ${places.length} vende, ${tours.length} itinerare`);
