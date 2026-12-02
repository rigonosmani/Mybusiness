import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext.jsx';
import { useFetch } from '../lib/useFetch.js';
import { catalogNo, fmtCoord } from '../lib/geo.js';
import CityMap from '../components/CityMap.jsx';
import CategoryFilter from '../components/CategoryFilter.jsx';
import PlaceCard from '../components/PlaceCard.jsx';
import PlaceImage from '../components/PlaceImage.jsx';
import EventCard from '../components/EventCard.jsx';
import TourCard from '../components/TourCard.jsx';
import Newsletter from '../components/Newsletter.jsx';
import Icon from '../components/Icon.jsx';

const normalize = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

function Spotlight({ place, onClose }) {
  const { tr, t, path } = useI18n();
  if (!place) return null;
  return (
    <aside className="spotlight" aria-live="polite">
      <button type="button" className="spotlight__close" onClick={onClose} aria-label={t('common.close')}><Icon name="close" size={18} /></button>
      <PlaceImage place={place} className="spotlight__img" />
      <div className="spotlight__body">
        <span className="mono">{catalogNo(place.catalog_no)} · {tr(place.categories?.[0]?.name)}</span>
        <h3>{place.name}</h3>
        <p>{tr(place.summary)}</p>
        <Link to={path(`vendet/${place.slug}`)} className="btn btn--gold btn--sm">{t('common.readMore')} <Icon name="arrow" size={16} /></Link>
      </div>
    </aside>
  );
}

export default function Home() {
  const { t, tr, path } = useI18n();
  const navigate = useNavigate();
  const places = useFetch('/places');
  const categories = useFetch('/categories');
  const events = useFetch('/events?upcoming=true&limit=8');
  const tours = useFetch('/tours');
  const partners = useFetch('/partners');

  const [category, setCategory] = useState('');
  const [selected, setSelected] = useState(null);
  const [q, setQ] = useState('');

  const all = places.data || [];
  const shown = useMemo(() => all.filter((p) => !category || p.categories.some((c) => c.slug === category)), [all, category]);
  const featured = all.filter((p) => p.featured);
  const counts = useMemo(() => {
    const c = { all: all.length };
    all.forEach((p) => p.categories.forEach((x) => { c[x.slug] = (c[x.slug] || 0) + 1; }));
    return c;
  }, [all]);
  const matches = q.trim() ? all.filter((p) => normalize(`${p.name} ${tr(p.subtitle)}`).includes(normalize(q))).slice(0, 6) : [];

  return (
    <>
      <section className="hero">
        <CityMap places={shown} selected={selected} onSelect={setSelected} height="100%" zoom={15} center={[42.6628, 21.1555]} className="hero__map" />
        <div className="hero__veil" aria-hidden="true" />
        <div className="hero__panel">
          <span className="mono hero__coord">{fmtCoord(42.6629, 21.1655)}</span>
          <h1>
            {t('hero.titleA')}
            <em>{t('hero.titleB')}</em>
          </h1>
          <p className="hero__lead">{t('hero.text')}</p>

          <div className="search">
            <Icon name="search" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t('hero.search')}
              aria-label={t('hero.search')}
              onKeyDown={(e) => { if (e.key === 'Enter' && matches[0]) navigate(path(`vendet/${matches[0].slug}`)); }}
            />
            {matches.length > 0 && (
              <ul className="search__results">
                {matches.map((p) => (
                  <li key={p.slug}>
                    <button type="button" onClick={() => { setSelected(p); setQ(''); }}>
                      <PlaceImage place={p} className="search__thumb" />
                      <span><b>{p.name}</b><small>{tr(p.categories[0]?.name)}</small></span>
                      <span className="mono">{catalogNo(p.catalog_no)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <CategoryFilter categories={categories.data || []} value={category} onChange={(v) => { setCategory(v); setSelected(null); }} counts={counts} dark />
        </div>
        <Spotlight place={selected} onClose={() => setSelected(null)} />
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="ticker__track">
          {[...all, ...all].map((p, i) => (
            <span key={`${p.slug}-${i}`}><b>{catalogNo(p.catalog_no)}</b> {p.name}</span>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="wrap">
          <header className="section__head">
            <div>
              <span className="mono kicker">{t('home.collectionKicker')}</span>
              <h2>{t('home.featured')}</h2>
            </div>
            <Link to={path('vendet')} className="link-arrow">{t('home.allPlaces', { n: all.length })} <Icon name="arrow" size={18} /></Link>
          </header>
          <div className="mosaic">
            {featured.map((p, i) => <PlaceCard key={p.slug} place={p} size={i === 0 ? 'lg' : 'md'} />)}
          </div>
        </div>
      </section>

      {tours.data?.length > 0 && (
        <section className="section section--night">
          <div className="wrap">
            <header className="section__head">
              <div>
                <span className="mono kicker">{t('tours.kicker')}</span>
                <h2>{t('tours.title')}</h2>
              </div>
              <p className="section__aside">{t('tours.text')}</p>
            </header>
            <div className="tours">{tours.data.map((tour) => <TourCard key={tour.slug} tour={tour} />)}</div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="wrap">
          <header className="section__head">
            <div>
              <span className="mono kicker">{t('home.indexKicker')}</span>
              <h2>{t('home.categories')}</h2>
            </div>
          </header>
          <ol className="index">
            {categories.data?.map((c) => {
              const sample = all.find((p) => p.categories[0]?.slug === c.slug && p.images?.length);
              return (
                <li key={c.slug} style={{ '--c': c.color }}>
                  <Link to={path(`vendet?kategoria=${c.slug}`)}>
                    <span className="index__icon"><Icon name={c.icon} size={22} /></span>
                    <span className="index__name">{tr(c.name)}</span>
                    <span className="index__count mono">{String(counts[c.slug] || 0).padStart(2, '0')}</span>
                    {sample && <PlaceImage place={sample} className="index__peek" />}
                    <Icon name="arrow" className="index__arrow" />
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="section section--stone">
        <div className="wrap">
          <header className="section__head">
            <div>
              <span className="mono kicker">{t('home.eventsKicker')}</span>
              <h2>{t('home.upcoming')}</h2>
            </div>
            <Link to={path('ngjarjet')} className="link-arrow">{t('home.calendar')} <Icon name="arrow" size={18} /></Link>
          </header>
          {events.data?.length === 0 && <p className="muted">{t('home.noUpcoming')}</p>}
          <div className="rail">{events.data?.map((e) => <EventCard key={e.slug} event={e} variant="tile" />)}</div>
        </div>
      </section>

      <section className="section">
        <div className="wrap about">
          <div>
            <span className="mono kicker">{t('nav.project')}</span>
            <h2>{t('project.title')}</h2>
            <p className="lead">{t('project.lead')}</p>
            <Link to={path('projekti')} className="link-arrow">{t('home.aboutMore')} <Icon name="arrow" size={18} /></Link>
          </div>
          <dl className="credits">
            {partners.data?.map((p) => (
              <div key={p.id}>
                <dt>{tr(p.role)}</dt>
                <dd><a href={p.website} target="_blank" rel="noreferrer">{p.name}</a></dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
