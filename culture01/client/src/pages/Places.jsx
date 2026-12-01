import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext.jsx';
import { useFetch } from '../lib/useFetch.js';
import PlaceCard from '../components/PlaceCard.jsx';
import PlacesMap from '../components/PlacesMap.jsx';
import CategoryFilter from '../components/CategoryFilter.jsx';
import { Loading, ErrorBox } from '../components/Status.jsx';

const normalize = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

export default function Places() {
  const { t } = useI18n();
  const [params, setParams] = useSearchParams();
  const category = params.get('kategoria') || '';
  const [q, setQ] = useState('');
  const [view, setView] = useState('list');
  const places = useFetch('/places');
  const categories = useFetch('/categories');

  const filtered = useMemo(() => (places.data || []).filter((p) =>
    (!category || p.categories.some((c) => c.slug === category))
    && (!q || normalize(p.name).includes(normalize(q)))), [places.data, category, q]);

  return (
    <>
      <section className="page-head">
        <div className="container">
          <h1>{t('places.title')}</h1>
          <p className="lead">{t('places.text')}</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="toolbar">
            <input className="search" type="search" placeholder={t('common.search')} value={q} onChange={(e) => setQ(e.target.value)} />
            <div className="segmented">
              <button className={view === 'list' ? 'is-active' : ''} onClick={() => setView('list')}>☷ {t('common.list')}</button>
              <button className={view === 'map' ? 'is-active' : ''} onClick={() => setView('map')}>⌖ {t('common.mapView')}</button>
            </div>
          </div>
          <CategoryFilter
            categories={categories.data || []}
            value={category}
            onChange={(v) => setParams(v ? { kategoria: v } : {}, { replace: true })}
          />
          <p className="muted small">{filtered.length} {t('common.results')}</p>
          {places.loading && <Loading />}
          {places.error && <ErrorBox error={places.error} />}
          {view === 'map'
            ? <PlacesMap places={filtered} height={600} />
            : <div className="grid">{filtered.map((p) => <PlaceCard key={p.slug} place={p} />)}</div>}
          {!places.loading && filtered.length === 0 && <p className="muted">{t('common.noResults')}</p>}
        </div>
      </section>
    </>
  );
}
