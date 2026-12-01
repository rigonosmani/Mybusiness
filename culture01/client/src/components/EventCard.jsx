import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext.jsx';
import { fmtDate, fmtTime } from '../lib/format.js';

export default function EventCard({ event }) {
  const { tr, t, path, locale } = useI18n();
  const d = new Date(event.starts_at);
  return (
    <Link to={path(`ngjarjet/${event.slug}`)} className="event-card">
      <div className="event-card__date">
        <span className="event-card__day">{fmtDate(d, locale, { day: '2-digit' })}</span>
        <span className="event-card__month">{fmtDate(d, locale, { month: 'short' })}</span>
      </div>
      <div className="event-card__body">
        <span className={`pill pill--${event.type}`}>{t(`events.types.${event.type}`)}</span>
        <h3>{tr(event.title)}</h3>
        <p className="muted">
          {fmtTime(event.starts_at, locale)}
          {event.ends_at && ` – ${fmtDate(event.ends_at, locale, { day: 'numeric', month: 'short' })}`}
          {(event.place?.name || event.venue_name) && ` · ${event.place?.name || event.venue_name}`}
          {event.price && ` · ${event.price}`}
        </p>
      </div>
      <span className="event-card__arrow" aria-hidden="true">→</span>
    </Link>
  );
}
