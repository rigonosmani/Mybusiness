import { Router } from 'express';
import { z } from 'zod';
import { supabase } from '../lib/supabase.js';
import { asyncHandler, httpError } from '../middleware/errors.js';

const router = Router();

const unwrap = ({ data, error }) => {
  if (error) throw error;
  return data;
};

router.get('/categories', asyncHandler(async (_req, res) => {
  res.json(unwrap(await supabase.from('categories').select('*').order('sort_order')));
}));

router.get('/partners', asyncHandler(async (_req, res) => {
  res.json(unwrap(await supabase.from('partners').select('*').order('sort_order')));
}));

router.get('/tours', asyncHandler(async (_req, res) => {
  res.json(unwrap(await supabase.from('tours_with_stops').select('*').eq('published', true).order('sort_order')));
}));

const placesQuery = z.object({
  category: z.string().max(50).optional(),
  q: z.string().max(100).optional(),
  featured: z.enum(['true', 'false']).optional(),
});

router.get('/places', asyncHandler(async (req, res) => {
  const { category, q, featured } = placesQuery.parse(req.query);
  let query = supabase
    .from('places_with_categories')
    .select('id, slug, catalog_no, name, subtitle, summary, lat, lng, images, featured, categories')
    .eq('published', true)
    .order('catalog_no');
  if (featured === 'true') query = query.eq('featured', true);
  if (q) query = query.ilike('name', `%${q.replace(/[%_,()]/g, '')}%`);
  let places = unwrap(await query);
  if (category) places = places.filter((p) => p.categories.some((c) => c.slug === category));
  res.json(places);
}));

router.get('/places/:slug', asyncHandler(async (req, res) => {
  const place = unwrap(await supabase
    .from('places_with_categories').select('*')
    .eq('slug', req.params.slug).eq('published', true).maybeSingle());
  if (!place) throw httpError(404, 'Vendi nuk u gjet');

  const events = unwrap(await supabase
    .from('events').select('slug, title, type, starts_at, ends_at, price')
    .eq('place_id', place.id).eq('published', true)
    .gte('starts_at', new Date().toISOString())
    .order('starts_at').limit(6));
  res.json({ ...place, events });
}));

const eventsQuery = z.object({
  month: z.coerce.number().int().min(1).max(12).optional(),
  year: z.coerce.number().int().min(2000).max(2100).optional(),
  type: z.string().max(30).optional(),
  upcoming: z.enum(['true', 'false']).optional(),
  limit: z.coerce.number().int().min(1).max(200).default(100),
});

router.get('/events', asyncHandler(async (req, res) => {
  const { month, year, type, upcoming, limit } = eventsQuery.parse(req.query);
  let query = supabase
    .from('events')
    .select('id, slug, title, type, starts_at, ends_at, venue_name, image_url, price, place:places(slug, name, images)')
    .eq('published', true)
    .order('starts_at')
    .limit(limit);

  if (month && year) {
    const from = new Date(Date.UTC(year, month - 1, 1)).toISOString();
    const to = new Date(Date.UTC(year, month, 1)).toISOString();
    // ngjarjet që mbivendosen me muajin
    query = query.lt('starts_at', to).or(`ends_at.gte.${from},and(ends_at.is.null,starts_at.gte.${from})`);
  } else if (upcoming === 'true') {
    const now = new Date().toISOString();
    query = query.or(`starts_at.gte.${now},ends_at.gte.${now}`);
  }
  if (type) query = query.eq('type', type);
  res.json(unwrap(await query));
}));

router.get('/events/:slug', asyncHandler(async (req, res) => {
  const event = unwrap(await supabase
    .from('events').select('*, place:places(slug, name, subtitle, address, lat, lng, images)')
    .eq('slug', req.params.slug).eq('published', true).maybeSingle());
  if (!event) throw httpError(404, 'Ngjarja nuk u gjet');
  res.json(event);
}));

const contactBody = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  subject: z.string().trim().max(200).optional().default(''),
  message: z.string().trim().min(5).max(5000),
  website: z.string().max(0).optional(), // honeypot – boteve
});

router.post('/contact', asyncHandler(async (req, res) => {
  const { website, ...body } = contactBody.parse(req.body);
  unwrap(await supabase.from('contact_messages').insert(body));
  res.status(201).json({ ok: true });
}));

const subscribeBody = z.object({
  email: z.string().trim().toLowerCase().email().max(200),
  lang: z.enum(['sq', 'en', 'de', 'it', 'tr', 'sr']).default('sq'),
});

router.post('/subscribe', asyncHandler(async (req, res) => {
  const body = subscribeBody.parse(req.body);
  unwrap(await supabase.from('subscribers').upsert(body, { onConflict: 'email', ignoreDuplicates: true }));
  res.status(201).json({ ok: true });
}));

export default router;
