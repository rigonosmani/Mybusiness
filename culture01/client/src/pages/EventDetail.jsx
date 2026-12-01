import { Link, useParams } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext.jsx';
import { useFetch } from '../lib/useFetch.js';
import { fmtDate, fmtTime } from '../lib/format.js';
import PlacesMap from '../components/PlacesMap.jsx';
import { Loading, ErrorBox } from '../components/Status.jsx';

export default function EventDetail() {
  const { slug } = useParams();
  const { t, tr, path, locale } = useI18n();
  const { data: ev, loading, error } = useFetch(`/events/${slug}`);

  if (loading) return <div className="container section"><Loading /></div>;
  if (error) return <div className="container section"><ErrorBox error={error} /></div>;

  return (
    <article>
      <section className="page-head">
        <div className="container">
          <Link to={path('ngjarjet')} className="back">← {t('common.back')}</Link>
          <span className={`pill pill--${ev.type}`}>{t(`events.types.${ev.type}`)}</span>
          <h1>{tr(ev.title)}</h1>
        </div>
      </section>
      <div className="container detail">
        <div className="detail__main">
          {ev.image_url && <img className="detail__cover" src={ev.image_url} alt={tr(ev.title)} />}
          {tr(ev.description).split(/\n{2,}/).map((p, i) => <p key={i}>{p}</p>)}
        </div>
        <aside className="detail__aside">
          <dl className="facts">
            <dt>{t('events.when')}</dt>
            <dd>
              {fmtDate(ev.starts_at, locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}, {fmtTime(ev.starts_at, locale)}
              {ev.ends_at && <> – {fmtDate(ev.ends_at, locale)}</>}
            </dd>
            {(ev.place || ev.venue_name) && (
              <>
                <dt>{t('events.where')}</dt>
                <dd>{ev.place ? <Link to={path(`vendet/${ev.place.slug}`)}>{ev.place.name}</Link> : ev.venue_name}</dd>
              </>
            )}
            {ev.price && <><dt>{t('events.price')}</dt><dd>{ev.price}</dd></>}
          </dl>
          {ev.ticket_url && <a className="btn btn--block" href={ev.ticket_url} target="_blank" rel="noreferrer">{t('events.tickets')} ↗</a>}
          {ev.place?.lat && <PlacesMap places={[{ ...ev.place, categories: [] }]} height={220} />}
        </aside>
      </div>
    </article>
  );
}
