-- =============================================================
-- Culture01 · Harta Kulturore e Prishtinës
-- Supabase / PostgreSQL schema
-- Ekzekutoje në Supabase → SQL Editor (ose `supabase db push`)
-- =============================================================

create extension if not exists "pgcrypto";

-- ---------- Helpers ------------------------------------------------
-- Tekstet shumëgjuhëshe ruhen si JSONB: {"sq": "...", "en": "...", "de": "..."}

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

-- ---------- Profiles / admin --------------------------------------
create table if not exists public.profiles (
  id         uuid primary key references auth.users (id) on delete cascade,
  full_name  text,
  role       text not null default 'editor' check (role in ('admin', 'editor')),
  created_at timestamptz not null default now()
);

create or replace function public.is_staff()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles p where p.id = auth.uid());
$$;

-- ---------- Categories --------------------------------------------
create table if not exists public.categories (
  id         serial primary key,
  slug       text not null unique,
  name       jsonb not null,               -- {"sq": "Monumente", "en": "Monuments"}
  color      text not null default '#C8102E',
  icon       text,                         -- emoji ose emër ikone
  sort_order int  not null default 0
);

-- ---------- Places (objektet, monumentet, parqet…) -----------------
create table if not exists public.places (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique,
  catalog_no    int unique,                -- numri në katalog: Nr. 001
  name          text not null,             -- emri i përveçëm (shqip)
  subtitle      jsonb not null default '{}'::jsonb,
  summary       jsonb not null default '{}'::jsonb,
  description   jsonb not null default '{}'::jsonb,
  address       text,
  lat           double precision,
  lng           double precision,
  images        text[] not null default '{}', -- e para është kopertina
  legacy_url    text,                      -- adresa në faqen e vjetër (për redirect)
  year_built    text,
  opening_hours text,
  website       text,
  featured      boolean not null default false,
  published     boolean not null default true,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
create index if not exists places_published_idx on public.places (published);
create trigger places_updated_at before update on public.places
  for each row execute function public.set_updated_at();

create table if not exists public.place_categories (
  place_id    uuid references public.places (id) on delete cascade,
  category_id int  references public.categories (id) on delete cascade,
  primary key (place_id, category_id)
);

-- ---------- Events (kalendari i ngjarjeve) -------------------------
create table if not exists public.events (
  id           uuid primary key default gen_random_uuid(),
  slug         text not null unique,
  title        jsonb not null,
  description  jsonb not null default '{}'::jsonb,
  type         text not null default 'tjeter'
               check (type in ('ekspozite', 'teater', 'koncert', 'festival', 'film', 'tjeter')),
  starts_at    timestamptz not null,
  ends_at      timestamptz,
  place_id     uuid references public.places (id) on delete set null,
  venue_name   text,
  image_url    text,
  ticket_url   text,
  price        text,
  published    boolean not null default true,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);
create index if not exists events_starts_at_idx on public.events (starts_at);
create trigger events_updated_at before update on public.events
  for each row execute function public.set_updated_at();

-- ---------- Tours (itineraret këmbësore) ------------------------
create table if not exists public.tours (
  id          serial primary key,
  slug        text not null unique,
  name        jsonb not null,
  description jsonb not null default '{}'::jsonb,
  color       text not null default '#FFC72C',
  sort_order  int not null default 0,
  published   boolean not null default true
);

create table if not exists public.tour_stops (
  tour_id  int  references public.tours (id) on delete cascade,
  place_id uuid references public.places (id) on delete cascade,
  position int  not null,
  primary key (tour_id, place_id)
);

-- ---------- Partners ----------------------------------------------
create table if not exists public.partners (
  id         serial primary key,
  role       jsonb not null,            -- {"sq": "Partner i platformës", ...}
  name       text not null,
  logo_url   text,
  website    text,
  sort_order int not null default 0
);

-- ---------- Contact messages --------------------------------------
create table if not exists public.contact_messages (
  id         uuid primary key default gen_random_uuid(),
  name       text not null check (char_length(name) between 2 and 120),
  email      text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  subject    text,
  message    text not null check (char_length(message) between 5 and 5000),
  handled    boolean not null default false,
  created_at timestamptz not null default now()
);

-- ---------- Newsletter --------------------------------------------
create table if not exists public.subscribers (
  id         uuid primary key default gen_random_uuid(),
  email      text not null unique check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  lang       text not null default 'sq',
  created_at timestamptz not null default now()
);

-- =============================================================
-- Row Level Security
-- Publiku lexon vetëm përmbajtjen e publikuar.
-- Shkrimet bëhen nga serveri Node (service_role e anashkalon RLS)
-- ose nga stafi i loguar (profiles).
-- =============================================================
alter table public.profiles         enable row level security;
alter table public.categories       enable row level security;
alter table public.places           enable row level security;
alter table public.place_categories enable row level security;
alter table public.events           enable row level security;
alter table public.partners         enable row level security;
alter table public.tours            enable row level security;
alter table public.tour_stops       enable row level security;
alter table public.contact_messages enable row level security;
alter table public.subscribers      enable row level security;

create policy "public read categories" on public.categories for select using (true);
create policy "public read place_categories" on public.place_categories for select using (true);
create policy "public read partners" on public.partners for select using (true);
create policy "public read tours" on public.tours for select using (published or public.is_staff());
create policy "public read tour_stops" on public.tour_stops for select using (true);
create policy "staff write tours" on public.tours for all using (public.is_staff()) with check (public.is_staff());
create policy "staff write tour_stops" on public.tour_stops for all using (public.is_staff()) with check (public.is_staff());
create policy "public read places" on public.places for select using (published or public.is_staff());
create policy "public read events" on public.events for select using (published or public.is_staff());

create policy "staff write categories" on public.categories for all using (public.is_staff()) with check (public.is_staff());
create policy "staff write places" on public.places for all using (public.is_staff()) with check (public.is_staff());
create policy "staff write place_categories" on public.place_categories for all using (public.is_staff()) with check (public.is_staff());
create policy "staff write events" on public.events for all using (public.is_staff()) with check (public.is_staff());
create policy "staff write partners" on public.partners for all using (public.is_staff()) with check (public.is_staff());
create policy "staff read messages" on public.contact_messages for select using (public.is_staff());
create policy "staff update messages" on public.contact_messages for update using (public.is_staff());
create policy "own profile" on public.profiles for select using (id = auth.uid());

-- ---------- View: places me kategoritë ----------------------------
create or replace view public.places_with_categories
with (security_invoker = true) as
select p.*,
       coalesce(
         jsonb_agg(jsonb_build_object('slug', c.slug, 'name', c.name, 'color', c.color, 'icon', c.icon, 'sort_order', c.sort_order)
                   order by c.sort_order) filter (where c.id is not null),
         '[]'::jsonb) as categories
from public.places p
left join public.place_categories pc on pc.place_id = p.id
left join public.categories c on c.id = pc.category_id
group by p.id;

-- ---------- View: itineraret me ndalesat ----------------------------
create or replace view public.tours_with_stops
with (security_invoker = true) as
select t.*,
       coalesce(jsonb_agg(jsonb_build_object('slug', p.slug, 'name', p.name, 'lat', p.lat, 'lng', p.lng,
                                             'images', p.images, 'catalog_no', p.catalog_no)
                          order by ts.position) filter (where p.id is not null), '[]'::jsonb) as stops
from public.tours t
left join public.tour_stops ts on ts.tour_id = t.id
left join public.places p on p.id = ts.place_id and p.published
group by t.id;
