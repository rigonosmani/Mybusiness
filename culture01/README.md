# Culture01 · Harta Kulturore e Prishtinës (rebrand)

Rindërtim i plotë i [culture01.net](https://culture01.net/sq/) me **React (Vite)**, **Node.js (Express)** dhe **Supabase (PostgreSQL)**.

```
culture01/
├── client/     React 18 + Vite + React Router + Leaflet (harta)
├── server/     Node.js + Express API (Supabase service role, Zod, Helmet, rate-limit)
└── supabase/   migrations/001_schema.sql (tabelat + RLS) · 002_seed.sql (të dhënat fillestare)
```

## Çfarë përmban
- **6 gjuhë** në URL: `/sq`, `/en`, `/de`, `/it`, `/tr`, `/sr`. Shqip dhe anglisht janë të plota. Në gjuhët e tjera janë përkthyer vetëm menyja dhe titujt kryesorë; pjesa tjetër shfaqet në anglisht.
- **Ballina**: hero, kategoritë, vendet e zgjedhura, ngjarjet e ardhshme, harta, partnerët, newsletter.
- **Harta interaktive** (`/sq/harta`): të gjitha vendet me shenja me ngjyra sipas kategorisë, filtër dhe listë anësore.
- **Vendet** (`/sq/vendet`): kërkim, filtër sipas kategorisë dhe pamje si listë ose hartë. Çdo vend ka faqen e vet me hartë, udhëzime (Google Maps) dhe ngjarjet që mbahen aty.
- **Kalendari i ngjarjeve** (`/sq/ngjarjet`): navigim muaj pas muaji, ngjarjet e grupuara sipas ditës, faqe detaje për çdo ngjarje.
- **Projekti**, **Kontakt** (formular që ruhet në databazë, me honeypot kundër spam-it), **Privatësia**, banner për cookies.
- **Paneli i adminit** (`/admin`): login me Supabase Auth; shto/fshih/fshij ngjarje, publiko ose fshih vende, lexo mesazhet e kontaktit.

## Konfigurimi

### 1. Supabase
1. Krijo një projekt në [supabase.com](https://supabase.com).
2. Te **SQL Editor** ekzekuto me radhë `supabase/migrations/001_schema.sql` dhe pastaj `002_seed.sql`.
3. Krijo përdoruesin admin te **Authentication → Users → Add user**, pastaj:
   ```sql
   insert into public.profiles (id, full_name, role)
   select id, 'Admin', 'admin' from auth.users where email = 'EMAILI-YT';
   ```

### 2. Serveri (API)
```bash
cd server
cp .env.example .env      # vendos SUPABASE_URL dhe SUPABASE_SERVICE_ROLE_KEY
npm install
npm run dev               # http://localhost:4000/api/health
```

### 3. Klienti (React)
```bash
cd client
cp .env.example .env      # VITE_SUPABASE_URL + VITE_SUPABASE_ANON_KEY (për /admin)
npm install
npm run dev               # http://localhost:5173  (/api kalon te porta 4000 përmes proxy-t)
```

## API
| Metoda | Rruga | Përshkrimi |
|---|---|---|
| GET | `/api/categories` | Kategoritë |
| GET | `/api/places?category=&q=&featured=` | Vendet |
| GET | `/api/places/:slug` | Një vend + ngjarjet e ardhshme aty |
| GET | `/api/events?month=&year=` · `?upcoming=true` | Ngjarjet |
| GET | `/api/events/:slug` | Një ngjarje |
| GET | `/api/partners` | Partnerët |
| POST | `/api/contact` | Mesazh kontakti |
| POST | `/api/subscribe` | Abonim në newsletter |
| * | `/api/admin/...` | CRUD për vendet, ngjarjet dhe mesazhet (kërkon `Authorization: Bearer <supabase jwt>`) |

## Demo pa server
`npm run build:demo` (te `client/`) ndërton një version që punon pa API dhe pa Supabase. Të dhënat lexohen nga `002_seed.sql` dhe ngjarjet janë shembuj. Rezultati është `dist-demo/culture01-demo.html`. Harta pret pllakat në `tiles/{z}/{x}/{y}.png` pranë faqes.

## Deploy
- **Client**: Netlify ose Vercel (`npm run build` → `dist/`). Vendos `VITE_API_URL=https://api.domeni-yt` dhe shto rregullin SPA `/* → /index.html 200`.
- **Server**: Render, Railway ose Fly.io. Vendos `CLIENT_ORIGIN=https://domeni-yt`.

## Para publikimit
- Koordinatat në `002_seed.sql` janë **të përafërta**: verifikoji.
- Shto foto (`image_url`) dhe përshkrime të plota për vendet. Pa foto, shfaqet një poster me ngjyrën e kategorisë.
- Ngjarjet në seed janë shembuj: fshiji.
- Teksti i privatësisë është shabllon.
- Harta përdor tile-t publike të OpenStreetMap. Për trafik të madh, përdor një ofrues me çelës (MapTiler, Stadia etj.).
