import { useSearchParams } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext.jsx';
import { useFetch } from '../lib/useFetch.js';
import { fmtDate, monthName } from '../lib/format.js';
import EventCard from '../components/EventCard.jsx';
import { Loading, ErrorBox } from '../components/Status.jsx';

export default function Events() {
  const { t, locale } = useI18n();
  const [params, setParams] = useSearchParams();
  const now = new Date();
  const month = Number(params.get('muaji')) || now.getMonth() + 1;
  const year = Number(params.get('viti')) || now.getFullYear();
  const { data, loading, error } = useFetch(`/events?month=${month}&year=${year}`);

  const go = (delta) => {
    const d = new Date(year, month - 1 + delta, 1);
    setParams({ muaji: d.getMonth() + 1, viti: d.getFullYear() });
  };

  // grupo sipas ditës
  const groups = (data || []).reduce((acc, e) => {
    const key = fmtDate(e.starts_at, locale, { weekday: 'long', day: 'numeric', month: 'long' });
    (acc[key] ||= []).push(e);
    return acc;
  }, {});

  return (
    <>
      <section className="page-head">
        <div className="container">
          <h1>{t('events.title')}</h1>
          <p className="lead">{t('events.text')}</p>
        </div>
      </section>
      <section className="section">
        <div className="container narrow">
          <div className="month-nav">
            <button className="btn btn--ghost btn--sm" onClick={() => go(-1)} aria-label={t('events.prev')}>←</button>
            <h2>{monthName(month, year, locale)}</h2>
            <button className="btn btn--ghost btn--sm" onClick={() => go(1)} aria-label={t('events.next')}>→</button>
          </div>
          <div className="center">
            <button className="link-btn" onClick={() => setParams({})}>{t('events.today')}</button>
          </div>
          {loading && <Loading />}
          {error && <ErrorBox error={error} />}
          {data?.length === 0 && <p className="empty">{t('events.none')}</p>}
          {Object.entries(groups).map(([day, list]) => (
            <div key={day} className="day-group">
              <h3 className="day-group__title">{day}</h3>
              <div className="event-list">{list.map((e) => <EventCard key={e.slug} event={e} />)}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
