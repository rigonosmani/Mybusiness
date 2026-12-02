import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext.jsx';
import { useFetch } from '../lib/useFetch.js';
import PlaceCard from '../components/PlaceCard.jsx';
import CityMap from '../components/CityMap.jsx';
import CategoryFilter from '../components/CategoryFilter.jsx';
import Icon from '../components/Icon.jsx';
import { Loading, ErrorBox } from '../components/Status.jsx';

const normalize = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

export default function Places() {
  const { t, tr } = useI18n();
  const [params, setParams] = useSearchParams();
  const category = params.get('kategoria') || '';
  const [q, setQ] = useState('');
  const [view, setView] = useState('grid');
  const [sort, setSort] = useState('az');
  const places = useFetch('/places');
  const categories = useFetch('/categories');

  const all = places.data || [];
  const counts = useMemo(() => {
    const c = { all: all.length };
    all.forEach((p) => p.categories.forEach((x) => { c[x.slug] = (c[x.slug] || 0) + 1; }));
    return c;
  }, [all]);

  const filtered = useMemo(() => {
    const list = all.filter((p) =>
      (!category || p.categories.some((c) => c.slug === category))
      && (!q || normalize(`${p.name} ${tr(p.subtitle)} ${tr(p.summary)}`).includes(normalize(q))));
    return sort === 'az' ? [...list].sort((a, b) => a.name.localeCompare(b.name, 'sq')) : list;
  }, [all, category, q, sort, tr]);

  const active = categories.data?.find((c) => c.slug === category);

  return (
    <>
      <section className="pagehead">
        <div className="wrap">
          <span className="mono kicker">{t('places.kicker')}</span>
          <h1>{active ? tr(active.name) : t('places.title')}</h1>
          <p className="lead">{t('places.text')}</p>
        </div>
      </section>

      <div className="toolbar">
        <div className="wrap toolbar__inner">
          <label className="search search--light">
            <Icon name="search" />
            <input type="search" placeholder={t('common.search')} value={q} onChange={(e) => setQ(e.target.value)} aria-label={t('common.search')} />
          </label>
          <CategoryFilter categories={categories.data || []} value={category} counts={counts}
            onChange={(v) => setParams(v ? { kategoria: v } : {}, { replace: true })} />
          <div className="toolbar__end">
            <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label={t('places.sort')} className="select">
              <option value="az">A–Z</option>
              <option value="nr">{t('places.byNumber')}</option>
            </select>
            <div className="segmented" role="group" aria-label={t('places.view')}>
              <button type="button" className={view === 'grid' ? 'is-active' : ''} aria-pressed={view === 'grid'} onClick={() => setView('grid')}><Icon name="grid" size={18} /> {t('common.list')}</button>
              <button type="button" className={view === 'map' ? 'is-active' : ''} aria-pressed={view === 'map'} onClick={() => setView('map')}><Icon name="map" size={18} /> {t('common.mapView')}</button>
            </div>
          </div>
        </div>
      </div>

      <section className="section section--tight">
        <div className="wrap">
          <p className="mono muted count">{String(filtered.length).padStart(2, '0')} / {all.length} {t('common.results')}</p>
          {places.loading && <Loading />}
          {places.error && <ErrorBox error={places.error} />}
          {view === 'map'
            ? <CityMap places={filtered} height={640} fit className="citymap--framed" />
            : <div className="grid">{filtered.map((p) => <PlaceCard key={p.slug} place={p} />)}</div>}
          {!places.loading && filtered.length === 0 && <p className="empty">{t('common.noResults')}</p>}
        </div>
      </section>
    </>
  );
}
