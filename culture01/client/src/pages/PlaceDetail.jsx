import { Link, useParams } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext.jsx';
import { useFetch } from '../lib/useFetch.js';
import { catalogNo, fmtCoord, fmtDistance, nearest, walkMinutes } from '../lib/geo.js';
import PlaceImage from '../components/PlaceImage.jsx';
import CityMap from '../components/CityMap.jsx';
import EventCard from '../components/EventCard.jsx';
import Icon from '../components/Icon.jsx';
import { Loading, ErrorBox } from '../components/Status.jsx';

export default function PlaceDetail() {
  const { slug } = useParams();
  const { t, tr, path } = useI18n();
  const { data: place, loading, error } = useFetch(`/places/${slug}`);
  const all = useFetch('/places');
  const tours = useFetch('/tours');

  if (loading) return <div className="wrap section"><Loading /></div>;
  if (error) return <div className="wrap section"><ErrorBox error={error} /></div>;

  const description = tr(place.description) || tr(place.summary);
  const near = all.data ? nearest(place, all.data, 4) : [];
  const inTours = (tours.data || []).filter((tour) => tour.stops.some((s) => s.slug === place.slug));
  const cat = place.categories[0];

  return (
    <article className="place">
      <div className={`place__gallery place__gallery--${Math.min(place.images?.length || 1, 3)}`}>
        {(place.images?.length ? place.images.slice(0, 3) : [null]).map((_, i) => (
          <PlaceImage key={i} place={place} index={i} className={`place__photo place__photo--${i}`} />
        ))}
      </div>

      <header className="wrap place__head">
        <Link to={path('vendet')} className="back"><Icon name="arrowLeft" size={18} /> {t('places.title')}</Link>
        <span className="mono kicker" style={{ '--c': cat?.color }}>{catalogNo(place.catalog_no)} · {place.categories.map((c) => tr(c.name)).join(' / ')}</span>
        <h1>{place.name}</h1>
        {tr(place.subtitle) && tr(place.subtitle) !== place.name && <p className="place__subtitle">{tr(place.subtitle)}</p>}
      </header>

      <div className="wrap place__body">
        <div className="prose place__text">
          {description.split(/\n{2,}/).map((para, i) => <p key={i}>{para}</p>)}

          {place.events?.length > 0 && (
            <section className="place__block">
              <h2>{t('places.upcomingHere')}</h2>
              <div className="elist">{place.events.map((e) => <EventCard key={e.slug} event={{ ...e, place }} />)}</div>
            </section>
          )}
        </div>

        <aside className="label">
          <div className="label__head">
            <span className="mono">{catalogNo(place.catalog_no)}</span>
            <span className="label__icon" style={{ '--c': cat?.color }}><Icon name={cat?.icon} size={22} /></span>
          </div>
          <dl>
            <dt>{t('places.coords')}</dt><dd className="mono">{fmtCoord(place.lat, place.lng)}</dd>
            <dt>{t('places.category')}</dt><dd>{place.categories.map((c) => tr(c.name)).join(', ')}</dd>
            {place.year_built && <><dt>{t('places.built')}</dt><dd>{place.year_built}</dd></>}
            {place.opening_hours && <><dt>{t('places.hours')}</dt><dd>{place.opening_hours}</dd></>}
            {place.address && <><dt>{t('places.address')}</dt><dd>{place.address}</dd></>}
            {inTours.length > 0 && (
              <>
                <dt>{t('tours.partOf')}</dt>
                <dd>{inTours.map((tour) => (
                  <Link key={tour.slug} to={path(`harta?itinerari=${tour.slug}`)} className="label__tour" style={{ '--c': tour.color }}>
                    <Icon name="route" size={16} /> {tr(tour.name)}
                  </Link>
                ))}</dd>
              </>
            )}
          </dl>
          <CityMap places={[place, ...near]} selected={null} height={240} zoom={16} center={[place.lat, place.lng]} interactive={false} labels={false} className="label__map" />
          <a className="btn btn--gold btn--block" target="_blank" rel="noreferrer"
             href={`https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}&travelmode=walking`}>
            <Icon name="compass" size={18} /> {t('common.directions')}
          </a>
          <Link to={path(`harta?vendi=${place.slug}`)} className="btn btn--ghost btn--block"><Icon name="map" size={18} /> {t('places.onMap')}</Link>
        </aside>
      </div>

      {near.length > 0 && (
        <section className="section section--stone">
          <div className="wrap">
            <header className="section__head">
              <div>
                <span className="mono kicker">{t('places.nearKicker')}</span>
                <h2>{t('places.near')}</h2>
              </div>
            </header>
            <div className="near">
              {near.map((p) => (
                <Link key={p.slug} to={path(`vendet/${p.slug}`)} className="near__item">
                  <PlaceImage place={p} />
                  <div>
                    <span className="mono">{catalogNo(p.catalog_no)}</span>
                    <h3>{p.name}</h3>
                    <p className="near__walk"><Icon name="walk" size={16} /> {fmtDistance(p.meters)} · {walkMinutes(p.meters)} min</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
