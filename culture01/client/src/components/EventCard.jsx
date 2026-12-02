import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext.jsx';
import { fmtDate, fmtTime } from '../lib/format.js';
import PlaceImage from './PlaceImage.jsx';

export default function EventCard({ event, variant = 'row' }) {
  const { tr, t, path, locale } = useI18n();
  const place = event.place || {};
  const venue = place.name || event.venue_name;

  if (variant === 'tile') {
    return (
      <Link to={path(`ngjarjet/${event.slug}`)} className="etile">
        <div className="etile__media">
          {event.image_url ? <img src={event.image_url} alt="" loading="lazy" /> : <PlaceImage place={{ ...place, categories: [] }} />}
          <span className="etile__date">
            <b>{fmtDate(event.starts_at, locale, { day: '2-digit' })}</b>
            {fmtDate(event.starts_at, locale, { month: 'short' })}
          </span>
        </div>
        <div className="etile__body">
          <span className={`tag tag--${event.type}`}>{t(`events.types.${event.type}`)}</span>
          <h3>{tr(event.title)}</h3>
          <p>{fmtTime(event.starts_at, locale)}{venue && ` · ${venue}`}</p>
        </div>
      </Link>
    );
  }

  return (
    <Link to={path(`ngjarjet/${event.slug}`)} className="erow">
      <time className="erow__time" dateTime={event.starts_at}>{fmtTime(event.starts_at, locale)}</time>
      <div className="erow__body">
        <h3>{tr(event.title)}</h3>
        <p>
          <span className={`tag tag--${event.type}`}>{t(`events.types.${event.type}`)}</span>
          {venue && <span>{venue}</span>}
          {event.ends_at && <span>{t('events.until')} {fmtDate(event.ends_at, locale, { day: 'numeric', month: 'short' })}</span>}
          {event.price && <span>{event.price}</span>}
        </p>
      </div>
      <div className="erow__thumb"><PlaceImage place={{ ...place, categories: [] }} /></div>
    </Link>
  );
}
