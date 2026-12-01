// Lexon 002_seed.sql dhe ndërton të njëjtat të dhëna që do të kthente API.
// Përdoret vetëm në versionin demo (VITE_DEMO=true), pa server dhe pa Supabase.
const unq = (s) => s.replace(/''/g, "'");

export function parseSeed(sql) {
  const catBlock = sql.split('insert into public.categories')[1].split(';')[0];
  const categories = [...catBlock.matchAll(/\('([a-z]+)',\s*'(\{.*?\})',\s*'(#\w+)',\s*'([^']+)',\s*(\d+)\)/g)]
    .map((m) => ({ slug: m[1], name: JSON.parse(unq(m[2])), color: m[3], icon: m[4], sort_order: +m[5] }));

  const placeBlock = sql.split('insert into public.places')[1].split('on conflict')[0];
  const rows = [...placeBlock.matchAll(/\('([a-z0-9-]+)',\s*'((?:[^']|'')+)',\s*'(\{(?:[^']|'')*\})',\s*([\d.]+),\s*([\d.]+),\s*(true|false)\)/g)];

  const linkBlock = sql.split('insert into public.place_categories')[1].split('on conflict')[0];
  const links = [...linkBlock.matchAll(/\('([a-z0-9-]+)','([a-z]+)'\)/g)].map((m) => [m[1], m[2]]);

  const places = rows.map((m) => ({
    id: m[1], slug: m[1], name: unq(m[2]), summary: JSON.parse(unq(m[3])), description: {},
    lat: +m[4], lng: +m[5], featured: m[6] === 'true', published: true, gallery: [],
    image_url: null, address: null, year_built: null, opening_hours: null, website: null,
    categories: links.filter(([p]) => p === m[1])
      .map(([, c]) => categories.find((x) => x.slug === c)).filter(Boolean)
      .sort((a, b) => a.sort_order - b.sort_order),
  }));

  const partnerBlock = sql.split('insert into public.partners')[1].split(';')[0];
  const partners = [...partnerBlock.matchAll(/\('(\{.*?\})',\s*'([^']+)',\s*'([^']+)',\s*(\d+)\)/g)]
    .map((m) => ({ id: +m[4], role: JSON.parse(m[1]), name: m[2], website: m[3], logo_url: null, sort_order: +m[4] }));

  return { categories, places, partners };
}
