import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext.jsx';
import { useFetch } from '../lib/useFetch.js';
import { fmtDate, monthName } from '../lib/format.js';
import EventCard from '../components/EventCard.jsx';
import Icon from '../components/Icon.jsx';
import { Loading, ErrorBox } from '../components/Status.jsx';

const TYPES = ['ekspozite', 'teater', 'koncert', 'festival', 'film', 'tjeter'];
const dayKey = (d) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;

export default function Events() {
  const { t, locale } = useI18n();
  const [params, setParams] = useSearchParams();
  const now = new Date();
  const month = Number(params.get('muaji')) || now.getMonth() + 1;
  const year = Number(params.get('viti')) || now.getFullYear();
  const [type, setType] = useState('');
  const [day, setDay] = useState(null);
  const { data, loading, error } = useFetch(`/events?month=${month}&year=${year}`);

  const go = (delta) => {
    const d = new Date(year, month - 1 + delta, 1);
    setDay(null);
    setParams({ muaji: d.getMonth() + 1, viti: d.getFullYear() });
  };

  const events = (data || []).filter((e) => !type || e.type === type);

  // Për çdo ditë të muajit: cilat ngjarje zhvillohen (përfshirë ato shumëditore)
  const startsOn = useMemo(() => {
    const m = {};
    events.forEach((e) => { (m[dayKey(new Date(e.starts_at))] ||= []).push(e); });
    return m;
  }, [events]);

  const byDay = useMemo(() => {
    const m = {};
    events.forEach((e) => {
      const s = new Date(e.starts_at);
      const end = e.ends_at ? new Date(e.ends_at) : s;
      for (let d = new Date(s.getFullYear(), s.getMonth(), s.getDate()); d <= end; d.setDate(d.getDate() + 1)) {
        if (d.getMonth() === month - 1 && d.getFullYear() === year) (m[dayKey(d)] ||= []).push(e);
      }
    });
    return m;
  }, [events, month, year]);

  const first = new Date(year, month - 1, 1);
  const offset = (first.getDay() + 6) % 7; // e hëna e para
  const days = new Date(year, month, 0).getDate();
  const cells = [...Array(offset).fill(null), ...Array.from({ length: days }, (_, i) => new Date(year, month - 1, i + 1))];
  const weekdays = Array.from({ length: 7 }, (_, i) => fmtDate(new Date(2024, 0, 1 + i), locale, { weekday: 'short' }));

  const list = day ? (byDay[dayKey(day)] || []) : events;
  const groups = list.reduce((acc, e) => {
    const key = fmtDate(day || e.starts_at, locale, { weekday: 'long', day: 'numeric', month: 'long' });
    (acc[key] ||= []).push(e);
    return acc;
  }, {});

  return (
    <>
      <section className="pagehead">
        <div className="wrap">
          <span className="mono kicker">{t('events.kicker')}</span>
          <h1>{t('events.title')}</h1>
          <p className="lead">{t('events.text')}</p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap cal-layout">
          <div className="cal">
            <div className="cal__nav">
              <button type="button" className="iconbtn" onClick={() => go(-1)} aria-label={t('events.prev')}><Icon name="arrowLeft" /></button>
              <h2>{monthName(month, year, locale)}</h2>
              <button type="button" className="iconbtn" onClick={() => go(1)} aria-label={t('events.next')}><Icon name="arrow" /></button>
            </div>
            <div className="cal__grid">
              {weekdays.map((w) => <span key={w} className="cal__wd mono">{w}</span>)}
              {cells.map((d, i) => {
                if (!d) return <span key={`x${i}`} />;
                const evs = byDay[dayKey(d)] || [];
                const starts = startsOn[dayKey(d)] || [];
                const isToday = dayKey(d) === dayKey(now);
                const isSel = day && dayKey(d) === dayKey(day);
                return (
                  <button
                    type="button"
                    key={i}
                    disabled={!evs.length}
                    className={`cal__day${isToday ? ' is-today' : ''}${isSel ? ' is-selected' : ''}${evs.length ? ' has-events' : ''}${starts.length ? ' has-starts' : ''}`}
                    onClick={() => setDay(isSel ? null : d)}
                    aria-label={`${fmtDate(d, locale)}: ${evs.length}`}
                  >
                    <span>{d.getDate()}</span>
                    <i>{starts.slice(0, 3).map((e) => <b key={e.slug} className={`dot dot--${e.type}`} />)}</i>
                  </button>
                );
              })}
            </div>
            <div className="chips chips--types">
              <button type="button" className={`chip ${!type ? 'is-active' : ''}`} onClick={() => setType('')}>{t('common.all')}</button>
              {TYPES.map((x) => (
                <button type="button" key={x} className={`chip chip--${x} ${type === x ? 'is-active' : ''}`} onClick={() => setType(type === x ? '' : x)}>
                  <b className={`dot dot--${x}`} /> {t(`events.types.${x}`)}
                </button>
              ))}
            </div>
          </div>

          <div className="agenda">
            {day && <button type="button" className="link-btn" onClick={() => setDay(null)}>{t('events.showMonth')}</button>}
            {loading && <Loading />}
            {error && <ErrorBox error={error} />}
            {!loading && list.length === 0 && <p className="empty">{t('events.none')}</p>}
            {Object.entries(groups).map(([label, evs]) => (
              <div key={label} className="agenda__day">
                <h3 className="agenda__date">{label}</h3>
                <div className="elist">{evs.map((e) => <EventCard key={e.slug} event={e} />)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
