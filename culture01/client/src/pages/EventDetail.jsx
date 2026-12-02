import { Link, useParams } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext.jsx';
import { useFetch } from '../lib/useFetch.js';
import { fmtDate, fmtTime } from '../lib/format.js';
import CityMap from '../components/CityMap.jsx';
import PlaceImage from '../components/PlaceImage.jsx';
import Icon from '../components/Icon.jsx';
import { Loading, ErrorBox } from '../components/Status.jsx';

export default function EventDetail() {
  const { slug } = useParams();
  const { t, tr, path, locale } = useI18n();
  const { data: ev, loading, error } = useFetch(`/events/${slug}`);

  if (loading) return <div className="wrap section"><Loading /></div>;
  if (error) return <div className="wrap section"><ErrorBox error={error} /></div>;
  const place = ev.place;

  return (
    <article className="event">
      <section className="pagehead pagehead--event">
        <div className="wrap event__head">
          <div>
            <Link to={path('ngjarjet')} className="back back--light"><Icon name="arrowLeft" size={18} /> {t('events.title')}</Link>
            <span className={`tag tag--${ev.type}`}>{t(`events.types.${ev.type}`)}</span>
            <h1>{tr(ev.title)}</h1>
            <p className="lead">{fmtDate(ev.starts_at, locale, { weekday: 'long', day: 'numeric', month: 'long' })} · {fmtTime(ev.starts_at, locale)}{place && ` · ${place.name}`}</p>
          </div>
          <div className="event__date">
            <b>{fmtDate(ev.starts_at, locale, { day: '2-digit' })}</b>
            <span>{fmtDate(ev.starts_at, locale, { month: 'long' })}</span>
          </div>
        </div>
      </section>
      <div className="wrap place__body">
        <div className="prose">
          {ev.image_url ? <img className="event__cover" src={ev.image_url} alt="" /> : place && <PlaceImage place={{ ...place, categories: [] }} className="event__cover" />}
          {tr(ev.description).split(/\n{2,}/).map((p, i) => <p key={i}>{p}</p>)}
        </div>
        <aside className="label">
          <dl>
            <dt>{t('events.when')}</dt>
            <dd>{fmtDate(ev.starts_at, locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}, {fmtTime(ev.starts_at, locale)}{ev.ends_at && <> – {fmtDate(ev.ends_at, locale)}</>}</dd>
            {(place || ev.venue_name) && <><dt>{t('events.where')}</dt><dd>{place ? <Link to={path(`vendet/${place.slug}`)}>{place.name}</Link> : ev.venue_name}</dd></>}
            {ev.price && <><dt>{t('events.price')}</dt><dd>{ev.price}</dd></>}
          </dl>
          {place?.lat && <CityMap places={[{ ...place, categories: [] }]} height={220} interactive={false} labels={false} className="label__map" />}
          {ev.ticket_url && <a className="btn btn--gold btn--block" href={ev.ticket_url} target="_blank" rel="noreferrer"><Icon name="ticket" size={18} /> {t('events.tickets')}</a>}
        </aside>
      </div>
    </article>
  );
}
