import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext.jsx';
import { useFetch } from '../lib/useFetch.js';
import { catalogNo, fmtDistance, routeLength, walkMeters, walkMinutes } from '../lib/geo.js';
import CityMap from '../components/CityMap.jsx';
import CategoryFilter from '../components/CategoryFilter.jsx';
import PlaceImage from '../components/PlaceImage.jsx';
import Icon from '../components/Icon.jsx';

const normalize = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

export default function MapPage() {
  const { t, tr, path } = useI18n();
  const [params, setParams] = useSearchParams();
  const places = useFetch('/places');
  const categories = useFetch('/categories');
  const tours = useFetch('/tours');

  const tab = params.get('itinerari') ? 'tours' : (params.get('tab') || 'places');
  const tourSlug = params.get('itinerari');
  const [category, setCategory] = useState('');
  const [q, setQ] = useState('');
  const [selected, setSelected] = useState(null);

  const all = places.data || [];
  const tour = tours.data?.find((x) => x.slug === tourSlug) || null;

  useEffect(() => {
    const slug = params.get('vendi');
    if (slug && all.length) setSelected(all.find((p) => p.slug === slug) || null);
  }, [params, all]);

  const counts = useMemo(() => {
    const c = { all: all.length };
    all.forEach((p) => p.categories.forEach((x) => { c[x.slug] = (c[x.slug] || 0) + 1; }));
    return c;
  }, [all]);

  const filtered = useMemo(() => all.filter((p) =>
    (!category || p.categories.some((c) => c.slug === category))
    && (!q || normalize(p.name).includes(normalize(q)))), [all, category, q]);

  const tourPlaces = tour ? tour.stops.map((s) => all.find((p) => p.slug === s.slug)).filter(Boolean) : [];
  const setTab = (v) => { setSelected(null); setParams(v === 'tours' ? { tab: 'tours' } : {}, { replace: true }); };
  const openTour = (slug) => { setSelected(null); setParams(slug ? { itinerari: slug } : { tab: 'tours' }, { replace: true }); };

  return (
    <section className="mapapp">
      <aside className="mapapp__side">
        <div className="tabs" role="tablist">
          <button type="button" role="tab" aria-selected={tab === 'places'} className={tab === 'places' ? 'is-active' : ''} onClick={() => setTab('places')}>
            <Icon name="pin" size={18} /> {t('nav.places')} <small>{all.length}</small>
          </button>
          <button type="button" role="tab" aria-selected={tab === 'tours'} className={tab === 'tours' ? 'is-active' : ''} onClick={() => setTab('tours')}>
            <Icon name="route" size={18} /> {t('tours.title')} <small>{tours.data?.length || 0}</small>
          </button>
        </div>

        {tab === 'places' && (
          <>
            <label className="search search--dark">
              <Icon name="search" />
              <input type="search" placeholder={t('common.search')} value={q} onChange={(e) => setQ(e.target.value)} aria-label={t('common.search')} />
            </label>
            <CategoryFilter categories={categories.data || []} value={category} counts={counts} dark onChange={(v) => { setCategory(v); setSelected(null); }} />
            <ul className="mlist">
              {filtered.map((p) => (
                <li key={p.slug}>
                  <button type="button" className={selected?.slug === p.slug ? 'is-active' : ''} onClick={() => setSelected(p)}>
                    <PlaceImage place={p} className="mlist__thumb" />
                    <span className="mlist__text">
                      <span className="mono">{catalogNo(p.catalog_no)}</span>
                      <b>{p.name}</b>
                      <small style={{ '--c': p.categories[0]?.color }}>{tr(p.categories[0]?.name)}</small>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}

        {tab === 'tours' && !tour && (
          <ul className="tlist">
            {tours.data?.map((x) => {
              const m = routeLength(x.stops);
              return (
                <li key={x.slug}>
                  <button type="button" onClick={() => openTour(x.slug)} style={{ '--c': x.color }}>
                    <b>{tr(x.name)}</b>
                    <span>{tr(x.description)}</span>
                    <small className="mono">{x.stops.length} {t('tours.stops')} · {fmtDistance(m)} · ~{walkMinutes(m)} min</small>
                  </button>
                </li>
              );
            })}
          </ul>
        )}

        {tour && (
          <div className="tdetail" style={{ '--c': tour.color }}>
            <button type="button" className="back back--light" onClick={() => openTour(null)}><Icon name="arrowLeft" size={18} /> {t('tours.title')}</button>
            <h2>{tr(tour.name)}</h2>
            <p>{tr(tour.description)}</p>
            <p className="mono tdetail__meta">{tour.stops.length} {t('tours.stops')} · {fmtDistance(routeLength(tour.stops))} · ~{walkMinutes(routeLength(tour.stops))} min</p>
            <ol className="stops">
              {tourPlaces.map((p, i) => (
                <li key={p.slug}>
                  {i > 0 && <span className="stops__leg mono"><Icon name="walk" size={14} /> {fmtDistance(walkMeters(tourPlaces[i - 1], p))}</span>}
                  <button type="button" className={selected?.slug === p.slug ? 'is-active' : ''} onClick={() => setSelected(p)}>
                    <span className="stops__n">{i + 1}</span>
                    <PlaceImage place={p} className="mlist__thumb" />
                    <b>{p.name}</b>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        )}
      </aside>

      <div className="mapapp__map">
        <CityMap
          places={tour ? tourPlaces : filtered}
          tour={tour ? { ...tour, stops: tourPlaces } : null}
          selected={selected}
          onSelect={setSelected}
          height="100%"
          zoom={15}
        />
        {selected && (
          <div className="mapcard">
            <button type="button" className="mapcard__close" onClick={() => setSelected(null)} aria-label={t('common.close')}><Icon name="close" size={18} /></button>
            <PlaceImage place={selected} className="mapcard__img" />
            <div className="mapcard__body">
              <span className="mono">{catalogNo(selected.catalog_no)} · {tr(selected.categories[0]?.name)}</span>
              <h3>{selected.name}</h3>
              <p>{tr(selected.summary)}</p>
              <div className="mapcard__actions">
                <Link to={path(`vendet/${selected.slug}`)} className="btn btn--gold btn--sm">{t('common.readMore')} <Icon name="arrow" size={16} /></Link>
                <a className="btn btn--ghost-light btn--sm" target="_blank" rel="noreferrer"
                   href={`https://www.google.com/maps/dir/?api=1&destination=${selected.lat},${selected.lng}&travelmode=walking`}>
                  <Icon name="compass" size={16} /> {t('common.directions')}
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
