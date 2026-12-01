import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext.jsx';
import { useFetch } from '../lib/useFetch.js';
import PlaceCard from '../components/PlaceCard.jsx';
import EventCard from '../components/EventCard.jsx';
import PlacesMap from '../components/PlacesMap.jsx';
import Newsletter from '../components/Newsletter.jsx';
import { Loading, ErrorBox } from '../components/Status.jsx';
import { LANGS } from '../i18n/translations.js';

export default function Home() {
  const { t, tr, path } = useI18n();
  const places = useFetch('/places');
  const categories = useFetch('/categories');
  const events = useFetch('/events?upcoming=true&limit=4');
  const partners = useFetch('/partners');

  const all = places.data || [];
  const featured = all.filter((p) => p.featured).slice(0, 6);

  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__copy">
            <span className="eyebrow">{t('hero.eyebrow')}</span>
            <h1>{t('hero.title')}</h1>
            <p className="lead">{t('hero.text')}</p>
            <div className="hero__cta">
              <Link to={path('harta')} className="btn btn--lg">{t('hero.ctaMap')}</Link>
              <Link to={path('ngjarjet')} className="btn btn--ghost btn--lg">{t('hero.ctaEvents')}</Link>
            </div>
            <dl className="stats">
              <div><dt>{all.length || '—'}</dt><dd>{t('stats.places')}</dd></div>
              <div><dt>{categories.data?.length || '—'}</dt><dd>{t('stats.categories')}</dd></div>
              <div><dt>{LANGS.length}</dt><dd>{t('stats.languages')}</dd></div>
            </dl>
          </div>
          <div className="hero__art" aria-hidden="true">
            <div className="hero__ring" />
            <div className="hero__tile hero__tile--1">🏛️</div>
            <div className="hero__tile hero__tile--2">🎭</div>
            <div className="hero__tile hero__tile--3">🗿</div>
            <div className="hero__tile hero__tile--4">🎨</div>
            <div className="hero__pin">
              <svg viewBox="0 0 40 48"><path d="M20 2C10.1 2 2 9.8 2 19.5 2 32.6 20 46 20 46s18-13.4 18-26.5C38 9.8 29.9 2 20 2z" fill="#E63946" /><circle cx="20" cy="19" r="7" fill="#F6F1E7" /></svg>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section__title">{t('home.categories')}</h2>
          <div className="cat-grid">
            {categories.data?.map((c) => (
              <Link key={c.slug} to={path(`vendet?kategoria=${c.slug}`)} className="cat-tile" style={{ '--c': c.color }}>
                <span className="cat-tile__icon">{c.icon}</span>
                <span>{tr(c.name)}</span>
                <small>{all.filter((p) => p.categories.some((x) => x.slug === c.slug)).length}</small>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section__head">
            <div>
              <h2 className="section__title">{t('home.featured')}</h2>
              <p className="muted">{t('home.featuredText')}</p>
            </div>
            <Link to={path('vendet')} className="link-arrow">{t('common.seeAll')} →</Link>
          </div>
          {places.loading && <Loading />}
          {places.error && <ErrorBox error={places.error} />}
          <div className="grid">{featured.map((p) => <PlaceCard key={p.slug} place={p} />)}</div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <h2 className="section__title">{t('home.upcoming')}</h2>
            {events.loading && <Loading />}
            {events.data?.length === 0 && <p className="muted">{t('home.noUpcoming')}</p>}
            <div className="event-list">{events.data?.map((e) => <EventCard key={e.slug} event={e} />)}</div>
            <Link to={path('ngjarjet')} className="link-arrow">{t('common.seeAll')} →</Link>
          </div>
          <div className="map-teaser">
            <h2 className="section__title">{t('home.mapTitle')}</h2>
            <p className="muted">{t('home.mapText')}</p>
            <PlacesMap places={all} height={340} interactive={false} />
            <Link to={path('harta')} className="btn">{t('hero.ctaMap')}</Link>
          </div>
        </div>
      </section>

      {partners.data?.length > 0 && (
        <section className="section section--alt">
          <div className="container">
            <h2 className="section__title center">{t('home.partners')}</h2>
            <div className="partners">
              {partners.data.map((p) => (
                <a key={p.id} href={p.website} target="_blank" rel="noreferrer" className="partner">
                  <small>{tr(p.role)}</small>
                  {p.logo_url ? <img src={p.logo_url} alt={p.name} /> : <strong>{p.name}</strong>}
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      <Newsletter />
    </>
  );
}
