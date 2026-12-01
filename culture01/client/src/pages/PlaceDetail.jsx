import { Link, useParams } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext.jsx';
import { useFetch } from '../lib/useFetch.js';
import PlaceImage from '../components/PlaceImage.jsx';
import PlacesMap from '../components/PlacesMap.jsx';
import EventCard from '../components/EventCard.jsx';
import { Loading, ErrorBox } from '../components/Status.jsx';

export default function PlaceDetail() {
  const { slug } = useParams();
  const { t, tr, path } = useI18n();
  const { data: place, loading, error } = useFetch(`/places/${slug}`);

  if (loading) return <div className="container section"><Loading /></div>;
  if (error) return <div className="container section"><ErrorBox error={error} /></div>;

  const description = tr(place.description) || tr(place.summary);
  return (
    <article>
      <div className="detail-hero">
        <PlaceImage place={place} className="detail-hero__img" />
        <div className="detail-hero__overlay">
          <div className="container">
            <Link to={path('vendet')} className="back">← {t('common.back')}</Link>
            <div className="tags">
              {place.categories.map((c) => <span key={c.slug} className="tag tag--solid" style={{ '--c': c.color }}>{tr(c.name)}</span>)}
            </div>
            <h1>{place.name}</h1>
          </div>
        </div>
      </div>
      <div className="container detail">
        <div className="detail__main">
          <h2>{t('places.about')}</h2>
          {description.split(/\n{2,}/).map((para, i) => <p key={i}>{para}</p>)}
          {place.gallery?.length > 0 && (
            <div className="gallery">{place.gallery.map((src) => <img key={src} src={src} alt={place.name} loading="lazy" />)}</div>
          )}
          {place.events?.length > 0 && (
            <>
              <h2>{t('places.upcomingHere')}</h2>
              <div className="event-list">{place.events.map((e) => <EventCard key={e.slug} event={e} />)}</div>
            </>
          )}
        </div>
        <aside className="detail__aside">
          <PlacesMap places={[place]} height={260} />
          {(place.address || place.year_built || place.opening_hours || place.website) && (
          <dl className="facts">
            {place.address && <><dt>{t('places.address')}</dt><dd>{place.address}</dd></>}
            {place.year_built && <><dt>{t('places.built')}</dt><dd>{place.year_built}</dd></>}
            {place.opening_hours && <><dt>{t('places.hours')}</dt><dd>{place.opening_hours}</dd></>}
            {place.website && <><dt>{t('places.website')}</dt><dd><a href={place.website} target="_blank" rel="noreferrer">{new URL(place.website).hostname}</a></dd></>}
          </dl>
          )}
          {place.lat && (
            <a className="btn btn--block" target="_blank" rel="noreferrer"
               href={`https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}`}>
              {t('common.directions')} ↗
            </a>
          )}
        </aside>
      </div>
    </article>
  );
}
