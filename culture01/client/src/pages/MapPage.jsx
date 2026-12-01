import { useMemo, useState } from 'react';
import { useI18n } from '../i18n/I18nContext.jsx';
import { useFetch } from '../lib/useFetch.js';
import PlacesMap from '../components/PlacesMap.jsx';
import CategoryFilter from '../components/CategoryFilter.jsx';
import PlaceImage from '../components/PlaceImage.jsx';

export default function MapPage() {
  const { t, tr } = useI18n();
  const places = useFetch('/places');
  const categories = useFetch('/categories');
  const [category, setCategory] = useState('');
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => (places.data || []).filter((p) =>
    !category || p.categories.some((c) => c.slug === category)), [places.data, category]);

  return (
    <section className="map-page">
      <aside className="map-page__sidebar">
        <h1>{t('nav.map')}</h1>
        <CategoryFilter categories={categories.data || []} value={category} onChange={(v) => { setCategory(v); setSelected(null); }} />
        <ul className="map-list">
          {filtered.map((p) => (
            <li key={p.slug}>
              <button className={selected?.slug === p.slug ? 'is-active' : ''} onClick={() => setSelected(p)}>
                <PlaceImage place={p} className="thumb" />
                <span>
                  <strong>{p.name}</strong>
                  <small>{p.categories.map((c) => tr(c.name)).join(' · ')}</small>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </aside>
      <div className="map-page__map">
        <PlacesMap places={filtered} selected={selected} height="100%" />
      </div>
    </section>
  );
}
