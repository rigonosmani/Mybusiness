import { Router } from 'express';
import { z } from 'zod';
import { supabase } from '../lib/supabase.js';
import { asyncHandler, httpError } from '../middleware/errors.js';
import { requireStaff } from '../middleware/auth.js';

const router = Router();
router.use(requireStaff);

const unwrap = ({ data, error }) => {
  if (error) throw error;
  return data;
};

const i18n = z.record(z.enum(['sq', 'en', 'de', 'it', 'tr', 'sr']), z.string().max(10000));
const slug = z.string().regex(/^[a-z0-9-]+$/).max(120);

const placeBody = z.object({
  slug,
  name: z.string().min(2).max(200),
  catalog_no: z.number().int().positive().nullish(),
  subtitle: i18n.optional(),
  summary: i18n.optional(),
  description: i18n.optional(),
  address: z.string().max(300).nullish(),
  lat: z.number().min(-90).max(90).nullish(),
  lng: z.number().min(-180).max(180).nullish(),
  images: z.array(z.string().max(500)).max(20).optional(), // e para = kopertina
  legacy_url: z.string().url().nullish(),
  year_built: z.string().max(50).nullish(),
  opening_hours: z.string().max(300).nullish(),
  website: z.string().url().nullish(),
  featured: z.boolean().optional(),
  published: z.boolean().optional(),
  categories: z.array(z.string()).optional(), // slug-et e kategorive
});

async function setPlaceCategories(placeId, categorySlugs) {
  if (!categorySlugs) return;
  unwrap(await supabase.from('place_categories').delete().eq('place_id', placeId));
  if (!categorySlugs.length) return;
  const cats = unwrap(await supabase.from('categories').select('id').in('slug', categorySlugs));
  unwrap(await supabase.from('place_categories')
    .insert(cats.map((c) => ({ place_id: placeId, category_id: c.id }))));
}

router.get('/me', (req, res) => res.json({ id: req.user.id, email: req.user.email, profile: req.user.profile }));

router.get('/places', asyncHandler(async (_req, res) => {
  res.json(unwrap(await supabase.from('places_with_categories').select('*').order('catalog_no')));
}));

router.post('/places', asyncHandler(async (req, res) => {
  const { categories, ...body } = placeBody.parse(req.body);
  const place = unwrap(await supabase.from('places').insert(body).select().single());
  await setPlaceCategories(place.id, categories);
  res.status(201).json(place);
}));

router.patch('/places/:id', asyncHandler(async (req, res) => {
  const { categories, ...body } = placeBody.partial().parse(req.body);
  const place = unwrap(await supabase.from('places').update(body).eq('id', req.params.id).select().maybeSingle());
  if (!place) throw httpError(404, 'Vendi nuk u gjet');
  await setPlaceCategories(place.id, categories);
  res.json(place);
}));

router.delete('/places/:id', asyncHandler(async (req, res) => {
  unwrap(await supabase.from('places').delete().eq('id', req.params.id));
  res.status(204).end();
}));

const eventBody = z.object({
  slug,
  title: i18n,
  description: i18n.optional(),
  type: z.enum(['ekspozite', 'teater', 'koncert', 'festival', 'film', 'tjeter']).optional(),
  starts_at: z.string().datetime({ offset: true }),
  ends_at: z.string().datetime({ offset: true }).nullish(),
  place_id: z.string().uuid().nullish(),
  venue_name: z.string().max(200).nullish(),
  image_url: z.string().url().nullish(),
  ticket_url: z.string().url().nullish(),
  price: z.string().max(50).nullish(),
  published: z.boolean().optional(),
});

router.get('/events', asyncHandler(async (_req, res) => {
  res.json(unwrap(await supabase.from('events').select('*, place:places(slug, name)').order('starts_at', { ascending: false })));
}));

router.post('/events', asyncHandler(async (req, res) => {
  const body = eventBody.parse(req.body);
  res.status(201).json(unwrap(await supabase.from('events').insert(body).select().single()));
}));

router.patch('/events/:id', asyncHandler(async (req, res) => {
  const body = eventBody.partial().parse(req.body);
  const event = unwrap(await supabase.from('events').update(body).eq('id', req.params.id).select().maybeSingle());
  if (!event) throw httpError(404, 'Ngjarja nuk u gjet');
  res.json(event);
}));

router.delete('/events/:id', asyncHandler(async (req, res) => {
  unwrap(await supabase.from('events').delete().eq('id', req.params.id));
  res.status(204).end();
}));

router.get('/messages', asyncHandler(async (_req, res) => {
  res.json(unwrap(await supabase.from('contact_messages').select('*').order('created_at', { ascending: false }).limit(200)));
}));

router.patch('/messages/:id', asyncHandler(async (req, res) => {
  const { handled } = z.object({ handled: z.boolean() }).parse(req.body);
  res.json(unwrap(await supabase.from('contact_messages').update({ handled }).eq('id', req.params.id).select().maybeSingle()));
}));

export default router;
